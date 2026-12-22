'use strict';
// Set to the HTTPS origin of a protected gateway only after plan review.
// No credentials, API keys, server tokens or secret inputs belong here.
const gateway='';
const ttCredit='https://docs.traveltime.com/api/overview/introduction';
const trcaCredit='Contains information made available under the Toronto and Region Conservation Authority (TRCA)’s Open Data Licence v 1.0';
const trcaLines=trcaService.replace('Polygon/FeatureServer/1','Line/FeatureServer/0');
const trcaNotes='https://www.arcgis.com/home/item.html?id=50ee80b4a2dc4d3ebfb71a2fc33d597a';
const devLink='https://open.toronto.ca/dataset/development-applications/',aic='https://www.toronto.ca/city-government/planning-development/application-information-centre/';
const libs=arcBase+'cot_geospatial28/MapServer/28',families=arcBase+'cot_geospatial22/MapServer/4';
const sliceDate='2026-12-19';
const cityPlaces=[
 [-79.342737,43.702947,'Thorncliffe','48 Thorncliffe Park Dr','thorncliffe'],
 [-79.432159,43.720733,'Barbara Frum','20 Covington Rd','barbarafrum'],
 [-79.421918,43.739446,'Armour Heights','2140 Avenue Rd','armourheights'],
 [-79.420790,43.702264,'Forest Hill','700 Eglinton Ave W','foresthill'],
 [-79.401729,43.724886,'Locke','3083 Yonge St','locke'],
 [-79.400064,43.708270,'Northern District','40 Orchard View Blvd','northerndistrict'],
 [-79.388042,43.703958,'Mount Pleasant','599 Mount Pleasant Rd','mountpleasant'],
 [-79.377875,43.721938,'Sunnybrook Hospital','2075 Bayview Ave','hospital-service'],
 [-79.367560,43.706461,'Leaside','165 McRae Dr','leaside'],
 [-79.349270,43.691784,'Todmorden Room','1081 1/2 Pape Ave','todmorden'],
 [-79.347476,43.736620,'Don Mills','888 Lawrence Ave E','donmills'],
 [-79.342737,43.702947,'Jenner Jean Marie','48 Thorncliffe Park Dr'],
 [-79.346256,43.705538,'TNO','45 Overlea Blvd'],
 [-79.343551,43.705578,'Fraser Mustard','82 Thorncliffe Park Dr'],
 [-79.347385,43.738864,'Donway Covenant United Church','230 The Donway W'],
 [-79.396549,43.690217,'Mothercraft Main Site','32 Heath St W'],
 [-79.436309,43.694955,'J.R. Wilcox','231 Ava Rd'],
 [-79.393692,43.708036,'Yonge Eglinton','160 Eglinton Ave E'],
 [-79.431699,43.716370,'Our Lady of Assumption','125 Glenmount Ave'],
 [-79.432159,43.720733,'Barbara Frum Library','20 Covington Rd'],
 [-79.380523,43.734741,'The Rumball','2395 Bayview Ave']
].map(([lng,lat,name,address,slug])=>({...project(lng,lat),name:name+(slug?' Library':' EarlyON'),address,category:slug?'library':'family',url:slug?'https://www.tpl.ca/'+slug:''}));
// One representative address per file. Descriptions condensed from the City.
const devExamples=[
 ['26 275574 STE 12 SA','58 Brownlow Ave','2026-11-26',313536.724,4840572.764,'36-storey residential tower with 224 new homes.','Application Received'],
 ['26 272921 NNY 15 OZ','8 Hyde Park Crcl','2026-11-20',314344.164,4843896.458,'Request to lift a holding symbol.'],
 ['26 271874 STE 12 OZ','1421–1425 Yonge St','2026-11-18',313362.071,4838406.507,'43-storey mixed-use building.'],
 ['26 268205 NNY 15 OZ','2 Valleyanna Dr','2026-11-10',314494.946,4842537.156,'Nine-storey seniors’ residence.'],
 ['26 260338 STE 12 OZ','466–468 Winona Dr','2026-10-26',309953.467,4838603.364,'11-storey purpose-built rental building.'],
 ['26 255672 NNY 15 SA','195 Valley Rd','2026-10-16',314134.081,4844861.478,'Six-storey residential building.'],
 ['26 253544 NNY 15 OZ','60 Overlea Blvd','2026-10-13',317315.663,4840653.634,'50-storey mixed-use building.'],
 ['26 244360 STE 12 SA','1564 Yonge St','2026-09-25',313233.989,4838670.376,'Four-storey community centre.'],
 ['26 242484 NNY 15 OZ','235 Wicksteed Ave','2026-09-23',317194.473,4841260.148,'Concrete batching plant and office.'],
 ['26 218963 NNY 15 SA','1 The Bridle Path','2026-08-13',314281.554,4844051.065,'Six-storey residential building.']
].map(([id,name,submitted,x,y,description,status='Under Review'])=>({...project(...mtm(x,y)),name,id,submitted,description,status})).filter(inWindow);
const fields='APPLICATION_TYPE,APPLICATION#,STREET_NUM,STREET_NAME,STREET_TYPE,STREET_DIRECTION,DATE_SUBMITTED,STATUS,X,Y,DESCRIPTION,WARD_NUMBER,APPLICATION_URL';
const devQuery=id=>cityRoot+'datastore_search?resource_id='+id+'&fields='+encodeURIComponent(fields)+'&filters='+encodeURIComponent(JSON.stringify({WARD_NUMBER:['08','12','15']}))+'&sort=DATE_SUBMITTED%20desc&limit=500';
function safeLink(raw,host){
 try{const u=new URL(raw);if(u.hostname===host&&!u.username&&!u.password&&!u.port&&/^https?:$/.test(u.protocol)){u.protocol='https:';return u.href}}catch{}return ''
}
// Older GIS links point to the app.toronto.ca viewer. Carry only its
// opaque file identifier to the current Toronto AIC viewer, never another URL.
function cityFileLink(raw){
 const old=safeLink(raw,'app.toronto.ca')||safeLink(raw,'www.toronto.ca');
 if(!old)return '';
 const url=new URL(old),id=url.searchParams.get('folderRsn');
 if(!id||!/^[A-Za-z0-9+/=_-]{1,180}$/.test(id)||!/^\/(AIC\/index\.do|city-government\/planning-development\/application-information-centre\/?)$/i.test(url.pathname))return '';
 return aic+'?'+new URLSearchParams({action:'init',folderRsn:id})
}
function devRecords(records){
 const seen=new Map();let rejected=0;
 for(const r of records){
  const id=String(r['APPLICATION#']||'').trim();
  if(!id||seen.has(id)||!['08','12','15'].includes(String(r.WARD_NUMBER)))continue;
  let coords;try{coords=mtm(+r.X,+r.Y)}catch{rejected++;continue}
  const p=project(...coords);if(!inWindow(p))continue;
  const name=[r.STREET_NUM,r.STREET_NAME,r.STREET_TYPE,r.STREET_DIRECTION].map(i=>String(i||'').trim()).filter(Boolean).join(' ');
  if(!name)continue;
  seen.set(id,{...p,id,name,submitted:String(r.DATE_SUBMITTED||'Unknown').slice(0,10),description:String(r.DESCRIPTION||'Details unavailable').slice(0,750),status:String(r.STATUS||'Status unknown').trim(),url:cityFileLink(r.APPLICATION_URL)});
 }
 return {items:[...seen.values()],rejected}
}
let release=null;
async function loadRelease(){
 try{
  const archive=validateArchive(await fetchData('./applications.json'+releaseTag));
  if(archive.day<sliceDate||release?.fetchedAt>=archive.capturedAt)return;
  const data=cleanAIC(archive.features);
  data.rejected+=archive.omitted;
  for(const file of data.items)file.description='Description omitted from this snapshot. Check the City file.';
  release={...data,status:'Snapshot',date:torontoDate(archive.capturedAt),fetchedAt:archive.capturedAt,
   detail:'Saved City GIS excerpt · '+planningBatchDetail(data,archive.since)+' · Open the City file for the description.'};
  const prior=layersData.dev;
  if(prior.status==='Snapshot'){
   layersData.dev={...release,...(prior.failed?{failed:true,detail:'Refresh unavailable · '+release.detail}:{})};
   syncResult('dev')
  }
 }catch{/* Keep the dated emergency sample. Never replace a successful query. */}
}
async function readApplications(){
 let result;
 try{
  const meta=(await fetchData(cityRoot+'package_show?id=development-applications')).result;
  if(meta?.license_id!=='open-government-licence-toronto'||meta.is_retired)throw Error();
  const id=meta.resources.find(r=>r.datastore_active&&r.name==='Development Applications')?.id;
  if(!/^[a-f0-9-]{36}$/.test(id))throw Error();
  const payload=await fetchData(devQuery(id));result={records:payload.result?.records,date:meta.last_refreshed}
 }catch{if(!gateway)throw Error('City inaccessible');result=await viaGateway('applications',{})}
 const {records,date}=result;
 if(!Array.isArray(records)||!records.length||!/^20\d\d-\d\d-\d\d/.test(date))throw Error('Source unavailable');
 const {items,rejected}=devRecords(records);
 if(!items.length||rejected>records.length*.9)throw Error('Check application coordinates');
 return {date:date.slice(0,10),items,detail:records.length+' recent address rows · '+rejected+' missing or unusable coordinates · '+items.length+' local files'}
}
const box='/query?where=1%3D1&geometry=-79.44%2C43.69%2C-79.34%2C43.74&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects&outSR=4326&f=geojson&outFields=';
async function featuresAt(url,fields,offset=''){
 const data=await fetchData(url+box+fields+offset);
 if(data.type!=='FeatureCollection'||!data.features?.length||data.exceededTransferLimit||data.properties?.exceededTransferLimit||data.error)throw Error('Incomplete data');
 return data.features
}
async function readPlaces(category){
 const family=category==='family';
 const features=await (family?featuresAt(families,'PROGRAM_NAME,ADDRESS,LANGUAGES'):featuresAt(libs,'LIBRARY_NAME,ADDRESS_FULL,LIBRARY_WEBSITE'));
 const items=features.map(({geometry:g,properties:r})=>{
  const name=trimField(family?r?.PROGRAM_NAME:r?.LIBRARY_NAME);
  if(g?.type!=='Point'||!pointInBox(g.coordinates)||!name)throw Error('No location');
  return {...project(...g.coordinates),category,name:family?name:name+' Library',address:family?r.ADDRESS:r.ADDRESS_FULL,languages:r.LANGUAGES,url:safeLink(r.LIBRARY_WEBSITE,'www.tpl.ca')}
 });
 return {items,detail:items.length+' City locations · Publication date unknown'}
}
async function readFlood(){
 const offset='&maxAllowableOffset=0.00003';
 const [polys,rawLines,meta]=await Promise.all([featuresAt(trcaService,'FloodPlainSource,Watershed',offset),featuresAt(trcaLines,'Layer',offset),fetchData(trcaService+'?f=json').catch(()=>null)]);
 const shapes=polys.map(f=>({source:String(f.properties.FloodPlainSource||'Unknown'),watershed:String(f.properties.Watershed||''),parts:polygons(f.geometry)}));
 const lines=rawLines.flatMap(({properties:r,geometry:g})=>{
  const list=g.type==='MultiLineString'?g.coordinates:g.type==='LineString'?[g.coordinates]:[];
  if(!list.length||!r.Layer)throw Error('Invalid companion lines');
  return list.map(line=>({type:r.Layer,line:linePoints(line)}))
 });
 const date=meta?.editingInfo?.dataLastEditDate;
 return {shapes,lines,date:date?new Date(date).toISOString().slice(0,10):'',detail:shapes.length+' polygons · '+rawLines.length+' line records · Study dates vary'}
}
function today(){return new Date().toLocaleDateString('en-CA',{timeZone:'America/Toronto'})}
async function viaGateway(path,body){
 if(!gateway)throw Error('Unavailable');
 const response=await fetch(gateway+'/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(16000)});
 if(!response.ok)throw Error('Unavailable');
 return response.json()
}
async function readTravel(){
 const response=await viaGateway('reach',{dests:prefs.dests.map(({point,mode,minutes})=>({point,mode,minutes})),direction:prefs.direction,date:prefs.date,time:prefs.time});
 if(response.direction!==prefs.direction||response.arrival!==prefs.date+' '+prefs.time)throw Error('Time mismatch');
 if(response.uncovered)return {status:'Out of coverage',shapes:[],detail:'Provider has no coverage here.'};
 if(response.shapes?.length!==prefs.dests.length)throw Error('Incomplete search');
 return {shapes:response.shapes.map(polygons),date:today(),detail:(prefs.direction==='arrival'?'Arrive ':'Depart ')+response.arrival+' Toronto time · Modelled routes'}
}
