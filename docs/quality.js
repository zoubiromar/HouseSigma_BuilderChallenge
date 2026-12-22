'use strict';
// "Live" means a successful, recent retrieval. It does not date a study,
// confirm a facility is operating, or guarantee scheduled service.
const refreshMinutes={reach:15,dev:30,bus:30,rail:30,flood:60};
const snapshotDays={dev:7,care:30,places:60,rail:60};
function isCalendarDay(str){
 return typeof str==='string'&&/^\d{4}-\d\d-\d\d$/.test(str)&&!isNaN(Date.parse(str))&&new Date(str).toISOString().slice(0,10)===str
}
function quality(t,data,clock=Date.now()){
 if(!data)return 'Unavailable';
 if(data.status==='Checking')return 'Loading';
 if(data.status==='Live'){
  // A file date or a shared reference isn't evidence of a successful fetch.
  if(data.failed||!isCalendarDay(data.fetchedAt?.slice?.(0,10))||
   !/^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/.test(data.fetchedAt))return 'Stale';
  const age=clock-Date.parse(data.fetchedAt);
  if(!Number.isFinite(age)||age<0||age>(refreshMinutes[t]||60)*60000)return 'Stale';
 }
 if(data.status==='Snapshot'){
  const age=clock-Date.parse(data.fetchedAt||data.date);
  if(!isCalendarDay(data.date)||!Number.isFinite(age)||age<(data.fetchedAt?0:-86400000)||age>(snapshotDays[t]||30)*86400000)return 'Stale'
 }
 return ['Live','Loading','Snapshot','Simulated','Mock','Stale','Unavailable','Out of coverage','Off'].includes(data.status)?data.status:'Unavailable'
}
// Never infer freshness from area, row counts, settings or successful rendering.
// Always aggregate the constituent sources, never the text of another badge.
function provenance(parts){
 const states=[...new Set(parts.map(p=>p.state))];
 if(!states.length)return 'Off';
 if(states.length===1)return states[0];
 return states.includes('Live')?'Partially live':'Mixed'
}
function placeData(category){
 if(Object.hasOwn(retail,category))return shopData;
 const d=layersData.places;
 return d.byCategory?(d.byCategory[category]||{status:'Off',items:[]}):d
}
const sourceHealth=new Map();
function monitor(t,outcome){
 const old=sourceHealth.get(t)||{failures:0,checks:0};
 const success=outcome==='Live'||outcome==='Retrieved';
 sourceHealth.set(t,{checks:old.checks+1,failures:old.failures+Number(!success),last:outcome,at:new Date().toISOString(),lastSuccess:success?new Date().toISOString():old.lastSuccess});
}
function pointInBox([lng,lat]){
 return Number.isFinite(lng)&&Number.isFinite(lat)&&lng>=-79.44&&lng<=-79.34&&lat>=43.69&&lat<=43.74
}
const torontoDay=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',year:'numeric',month:'2-digit',day:'2-digit'});
function torontoDate(v){
 if(v===null||v===undefined||v==='')return '';
 if(typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v))return isCalendarDay(v)?v:'';
 const d=new Date(v);
 if(!Number.isFinite(+d)||d.getFullYear()<1900||d.getFullYear()>2100)return '';
 return torontoDay.format(d);
}
function safeDate(date,time){
 if(!isCalendarDay(date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return false;
 const fmt=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',hourCycle:'h23',hour:'2-digit',minute:'2-digit'});
 return [4,5].filter(n=>fmt.format(new Date(date+'T'+time+':00-0'+n+':00'))===time).length===1
}
const trimField=(s,max=180)=>typeof s==='string'?s.trim().slice(0,max):'';
const devService='https://gis.toronto.ca/arcgis/rest/services/cot_geospatial11/MapServer/60';
const planningFields='OBJECTID,APPLICATION_TYPE,APPLICATION_NUMBER,FOLDERTYPE,STATUS_DESC,STATUS_GROUP,FULL_ADDRESS,AIC_URL,SUBMIT_DATE,INDATE,LAST_MODIFIED_DATE,LONGITUDE,LATITUDE,WARD_NUMBER,FOLDERDESCRIPTION';
// The browser and the optional Pages build fetch the same bounded City layer.
function cityQueryUrl(endpoint,fields,where='1=1',extra={}){
 const params=new URLSearchParams({geometry:'-79.44,43.69,-79.34,43.74',geometryType:'esriGeometryEnvelope',inSR:'4326',outSR:'4326',spatialRel:'esriSpatialRelIntersects',outFields:fields,where,orderByFields:'OBJECTID ASC',resultRecordCount:'2000',f:'geojson',...extra});
 return endpoint+'/query?'+params
}
function cityBatch(data){
 if(data.error)throw Error('City service error '+Number(data.error.code));
 if(data.type!=='FeatureCollection'||!Array.isArray(data.features)||data.exceededTransferLimit||data.properties?.exceededTransferLimit||data.features.length>=2000)throw Error('Incomplete GIS batch');
 return data.features
}
function planningQuery(day){
 const since=new Date(Date.parse(day)-730*86400000).toISOString().slice(0,10);
 const where="APPLICATION_TYPE = 'Community planning' AND (SUBMIT_DATE >= DATE '"+since+"' OR INDATE >= DATE '"+since+"')";
 return {since,url:cityQueryUrl(devService,planningFields,where)}
}
function validPlanningRow(row){
 const g=row?.geometry,r=row?.properties;
 if(!r||g?.type!=='Point'||!Array.isArray(g.coordinates)||!pointInBox(g.coordinates))return false;
 const [x,y]=g.coordinates;
 return !!trimField(r.APPLICATION_NUMBER,60)&&!!trimField(r.FULL_ADDRESS)&&pointInBox([r.LONGITUDE,r.LATITUDE])&&
  Math.hypot((r.LONGITUDE-x)*80500,(r.LATITUDE-y)*111100)<=40
}
// Allow only the public file metadata used by the map. Omit free-text
// descriptions, contacts, submission documents and unused response fields.
function archivePlanning(payload,capturedAt,day,now=Date.now()){
 if(typeof capturedAt!=='string'||!isCalendarDay(day)||!Number.isFinite(Date.parse(capturedAt))||
    new Date(capturedAt).toISOString()!==capturedAt||Date.parse(capturedAt)>now||
    ![torontoDate(capturedAt),torontoDate(Date.parse(capturedAt)-30000)].includes(day))throw Error('Invalid capture date');
 const {since}=planningQuery(day),rows=cityBatch(payload),features=[];
 const ids=new Set();
 for(const row of rows){
  if(!validPlanningRow(row))continue;
  const r=row.properties;
  if(trimField(r.APPLICATION_TYPE).toLowerCase()!=='community planning'||![r.SUBMIT_DATE,r.INDATE].some(d=>torontoDate(d)>=since))continue;
  const properties={};
  for(const k of ['APPLICATION_TYPE','APPLICATION_NUMBER','STATUS_DESC','STATUS_GROUP','FULL_ADDRESS','SUBMIT_DATE','INDATE','LAST_MODIFIED_DATE','LONGITUDE','LATITUDE','WARD_NUMBER']){
   const value=r[k];
   properties[k]=Number.isFinite(value)?value:trimField(value,180)
  }
  try{
   const u=new URL(r.AIC_URL),id=u.searchParams.get('folderRsn');
   if(['app.toronto.ca','www.toronto.ca'].includes(u.host)&&/^https?:$/.test(u.protocol)&&
    /^\/(AIC\/index\.do|city-government\/planning-development\/application-information-centre\/?)$/i.test(u.pathname)&&
    id&&/^[A-Za-z0-9+/=_-]{1,180}$/.test(id))properties.AIC_URL='https://www.toronto.ca/city-government/planning-development/application-information-centre/?'+new URLSearchParams({action:'init',folderRsn:id})
  }catch{}
  ids.add(properties.APPLICATION_NUMBER.replace(/\s+/g,'').toUpperCase());
  features.push({geometry:{type:'Point',coordinates:row.geometry.coordinates.slice(0,2)},properties})
 }
 // Reject unusually small or truncated snapshots instead of replacing a usable one.
 if(ids.size<20||features.length<rows.length*.8)throw Error('Incomplete Midtown archive');
 return {format:'midtown-gis-v1',source:devService,capturedAt,day,since,omitted:rows.length-features.length,files:ids.size,features}
}
function validateArchive(data,now=Date.now()){
 if(data?.format!=='midtown-gis-v1'||data.source!==devService||!Array.isArray(data.features)||
  !Number.isInteger(data.omitted)||data.omitted<0||data.omitted>data.features.length/4||data.omitted+data.features.length>=2000)throw Error('Invalid planning archive');
 const clean=archivePlanning({type:'FeatureCollection',features:data.features},data.capturedAt,data.day,now);
 if(clean.omitted||clean.files!==data.files||clean.since!==data.since)throw Error('Invalid archive coverage');
 return {...clean,omitted:data.omitted}
}
if(typeof module!=='undefined'&&module.exports)module.exports={archivePlanning,validateArchive,planningQuery,torontoDate};
function planningBatchDetail(data,since){
 return data.items.length+' files · '+data.wardCount+' wards · Since '+since+' · '+data.duplicates+' extra address rows grouped · '+data.rejected+' omitted · '+data.dateIssues+' rows with inconsistent edit dates. Latest consistent edit '+(data.modified||'unknown')
}
function cleanAIC(rows){
 const seen=new Map(),wards=new Set();
 let rejected=0,duplicates=0,modified='',dateIssues=0;
 for(const {geometry:g,properties:r} of rows){
  if(!validPlanningRow({geometry:g,properties:r})){rejected++;continue}
  const id=trimField(r.APPLICATION_NUMBER,60),name=trimField(r.FULL_ADDRESS);
  const [x,y]=g.coordinates;
  const key=id.replace(/\s+/g,'').toUpperCase();
  const submitted=torontoDate(r.SUBMIT_DATE),entered=torontoDate(r.INDATE);
  const reported=torontoDate(r.LAST_MODIFIED_DATE);
  const conflict=!!reported&&(reported<(submitted||entered)||reported>torontoDate(Date.now()));
  const updated=conflict?'':reported;if(conflict)dateIssues++;
  const previous=seen.get(key);
  const ward=String(r.WARD_NUMBER||'').trim();if(ward)wards.add(ward);
  const point={...project(x,y),name,ward},addresses=previous?.addresses||[];
  addresses.push(point);
  if(previous){duplicates++;if(previous.updated>=updated)continue}
  const p={...point,id,addresses,updated,submitted,entered,conflict,reported,
   description:trimField(r.FOLDERDESCRIPTION,600)||'No description supplied.',
   status:trimField(r.STATUS_DESC)||'Status unknown',group:trimField(r.STATUS_GROUP),
   type:trimField(r.APPLICATION_TYPE),url:cityFileLink(r.AIC_URL)};
  seen.set(key,p);if(updated>modified)modified=updated
 }
 if(!seen.size||rejected>rows.length*.2)throw Error('Poor coordinate coverage');
 return {items:[...seen.values()],duplicates,rejected,wardCount:wards.size,modified,dateIssues}
}
function endOfLife(t,data,asOf){
 return data?.status==='Live'&&quality(t,data,asOf)==='Stale'
}

// Keep calendar dates separate from instants. The UTC equivalent is available
// in the source detail, with Toronto time used consistently for check labels.
const localClock=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',hourCycle:'h23',hour:'2-digit',minute:'2-digit',timeZoneName:'short'});
function checkedAt(instant){
 if(!instant||!Number.isFinite(Date.parse(instant)))return 'unknown';
 return torontoDate(instant)+' '+localClock.format(new Date(instant))+' (Toronto)'
}
function utcCheck(instant){
 return instant&&Number.isFinite(Date.parse(instant))?new Date(instant).toISOString().slice(0,16).replace('T',' ')+' UTC':''
}
function planningStatus(p){
 if(!p.group)return p.status||'Status unknown';
 return p.group===p.status?p.group:p.group+' / '+p.status
}
function planningFacts(p){
 return [planningStatus(p),p.submitted?'Submitted '+p.submitted:'Submission date unknown',
  p.entered&&'Entered '+p.entered,p.conflict?'Edit date conflicts with timeline':p.updated&&'Edited '+p.updated,
  p.addresses?.length>1?'Nearest of '+p.addresses.length+' mapped address rows':p.addresses?'One mapped address':'Approximate sample point',
  p.id==='26268205NNY15OZ'&&'Viewer discrepancy · Verify with City'].filter(Boolean).join(' · ')
}
// Keep the file order stable for map/directory actions. Resolve distance
// for the particular home, even if the other home is on the same file.
function fileAt(file,origin){
 if(!file.addresses?.length)return file;
 // With no distance origin, anchor the application to one actual row
 // independently of camera position and response order.
 if(!origin){
  const point=file.addresses.reduce((a,b)=>a.name<b.name||a.name===b.name&&(a.x<b.x||a.x===b.x&&a.y<=b.y)?a:b);
  return {...file,...point}
 }
 let closest=file.addresses[0],distance=Infinity;
 for(const point of file.addresses){
  const d=(point.x-origin.x)**2+(point.y-origin.y)**2;
  if(d<distance){distance=d;closest=point}
 }
 return {...file,...closest}
}
function planningPoints(origin){return layersData.dev.items.map(file=>fileAt(file,origin))}
