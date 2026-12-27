'use strict';
let networkWorker=null,sharedDates={},lastFacts=null,healthTimer=0;
const secureGateway=()=>!!gateway&&/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(gateway);
function streetCompatible(){return prefs.dests.every(d=>['walking','cycling'].includes(d.mode))}
function ensureNetwork(){
  if(!networkWorker){
   const worker=networkWorker=new Worker('./network.js'+releaseTag);
   worker.onmessage=({data})=>{
    if(worker!==networkWorker)return;
    if(data.kind==='walkLine'){receiveWalk(data);return}
    if(data.kind==='route'){if(typeof receiveRoute==='function')receiveRoute(data);return}
    if(data.id!==generation.reach)return;
    if(data.error){stopRouting(data.id,data.error);return}
    clearTimeout(healthTimer);
    const shapes=data.zones.map(z=>[z.rings]);
    layersData.reach={status:'Snapshot',network:true,shapes,zones:data.zones,date:'2026-12-14',detail:'Street estimate · '+data.zones.map((z,i)=>letters[i]+' '+z.speed+' km/h, '+z.snap+' m to network').join(' · ')};
    reachCache.clear();syncResult('reach')
   };
   worker.onerror=worker.onmessageerror=()=>{
    if(worker!==networkWorker)return;
    worker.terminate();networkWorker=null;
    failWalks();
    if(typeof failRoutes==='function')failRoutes();
    if(layersData.reach?.status==='Checking'&&prefs.engine==='street')stopRouting(generation.reach,'Unavailable')
   }
  }
  return networkWorker
}
// Retry a stalled worker without cancelling unrelated place/area lookups.
// The caller resubmits outstanding directions with fresh job IDs.
function releaseStalledWorker(){
 if(!networkWorker||layersData.reach?.status==='Checking'||(typeof pendingWalks!=='undefined'&&pendingWalks.size))return false;
 networkWorker.terminate();networkWorker=null;
 return true
}
function setNetwork(){
 if(!streetCompatible()){setSimulation();return}
 const id=++generation.reach;clearTimeout(healthTimer);reachCache.clear();
 layersData.reach={status:'Checking',shapes:[],detail:'Measuring the local street network…'};
 try{
  ensureNetwork();
  networkWorker.postMessage({id,direction:prefs.direction,dests:prefs.dests.map(d=>({centre:project(...d.point),minutes:d.minutes,mode:d.mode}))});
  healthTimer=setTimeout(()=>stopRouting(id,'Unavailable'),16000);
 }catch{stopRouting(id,'Unavailable')}
}
function stopRouting(id,status){
 if(id!==generation.reach)return;
 clearTimeout(healthTimer);generation.reach++;prefs.limit=false;reachCache.clear();
 layersData.reach={status,shapes:[],detail:'No reliable travel area · Filter off. Choose a fallback explicitly.'};
 syncResult('reach')
}
function setEstimate(){
 if(!active('reach')){generation.reach++;layersData.reach={status:'Off',shapes:[],detail:'Choose travel time to calculate areas.'};return}
 if(typeof travelZoneShown==='function'&&!travelZoneShown()){
  generation.reach++;prefs.limit=false;
  layersData.reach={status:'Snapshot',network:true,shapes:[],date:'2026-12-14',detail:'Directions · street estimate · no traffic'};
  if(typeof refreshDirections==='function')refreshDirections();
  return
 }
 if(prefs.engine==='live'){
  generation.reach++;prefs.limit=false;reachCache.clear();
  layersData.reach={status:'Unavailable',shapes:[],detail:'Run a new search for these settings. Nothing sent automatically.'};
 }else if(prefs.engine==='street'&&streetCompatible())setNetwork();
 else {if(prefs.engine!=='sim'){prefs.limit=false;prefs.engine='sim'}setSimulation()}
}
// Each part describes the feed actually used, never its geographic reach.
// Grouped rows share this model with the map, home cards and copied recaps.
const citySelections=()=>prefs.categories.filter(k=>k==='library'||k==='family');
function layerParts(t){
 if(t==='transit')return ['rail','bus'].filter(active).flatMap(layerParts);
 const part=(id,name,data)=>({id,name,data,state:quality(t,data)});
 if(t==='places'){
  const parts=citySelections().map(k=>part(k,placeTypes[k],placeData(k)));
  if(wantsShops())parts.push(part('shops','Shops',shopData));
  return parts
 }
 const d=layersData[t]||{status:'Off'};
 const parts=[part(t,t==='school'?'Locations':config[t].label,d)];
 if(t==='school'&&d.panelAvailable!==undefined){
  const levels=d.panelAvailable&&d.panelCount>0?d:{status:'Unavailable',detail:d.panelAvailable?'No verified level matches':'Supplemental level lookup unavailable'};
  parts.push(part('levels','TDSB levels',levels))
 }
 return parts
}
function currentLayer(t){return layerParts(t)[0]?.data||{status:'Off'}}
function conciseDate(t,d){
 if(d.fetchedAt)return (d.status==='Snapshot'?'Captured ':'Checked ')+torontoDate(d.fetchedAt)+' ET';
 return d.date?(t==='flood'?'File edit ':'')+d.date:''
}
function shortDate(t,p){
 if(t==='places'&&p)return conciseDate(t,placeData(p.category));
 const dates=[...new Set(layerParts(t).map(({data})=>conciseDate(t,data)).filter(Boolean))];
 return dates.length>1?'Dates by source':dates[0]||''
}
function partLabel(part){
 const {state,data}=part;
 return (state==='Stale'&&data.status==='Snapshot'?'Stale snapshot':state)+
  (data.failed?' · Refresh unavailable':'')+(data.dateIssues?' · Verify dates':'')
}
function breakdown(parts){
 return parts.map(p=>p.name+' '+partLabel(p)).join(' / ')
}
function provenanceNote(parts){
 return new Set(parts.map(partLabel)).size>1?breakdown(parts):''
}
function stateText(t){
 const parts=layerParts(t),note=provenanceNote(parts);
 return note?provenance(parts)+' · '+note:parts.length?partLabel(parts[0]):'Off'
}
function statePill(label,tone=label){
 return '<span class="state '+tone.toLowerCase().replaceAll(' ','-')+'">'+escapeHTML(label)+'</span>'
}
function statusBadge(t){
 const parts=layerParts(t),state=provenance(parts);
 if(!parts.length||provenanceNote(parts))return statePill(state);
 const d=parts[0].data;
 return statePill(partLabel(parts[0]),d.failed?'failed':d.dateIssues&&state==='Live'?'verify':state)
}
function layerRollup(){
 const parts=ordered().flatMap(layerParts),state=provenance(parts);
 if(parts.length<2||!['Live','Partially live'].includes(state))return '';
 return '<div class="layerRollup">Layer sources '+statePill(state)+'<span>'+parts.filter(p=>p.state==='Live').length+' of '+parts.length+' live</span></div>'
}
function outsideLayer(t,h){
 if(!h||t==='reach')return false;
 if(!inWindow(h))return true;
 if(t==='places')return !wantsCity()&&!shopBounds(h);
 const d=layersData[t];
 return isFamily(t)&&['Snapshot','Simulated'].includes(d.status)&&!covered(h,t)
}
function sourceInfo(t){
 const d=currentLayer(t),stamp=r=>r.fetchedAt?(r.status==='Snapshot'?'Captured ':'Checked ')+checkedAt(r.fetchedAt):'';
 const origin={
  reach:d.network||prefs.engine==='street'?'OSM street estimate':d.status==='Simulated'||prefs.engine==='sim'?'Illustrative speeds':'TravelTime',
  dev:d.fetchedAt?'Toronto planning GIS':'Toronto Development Applications',
  flood:'TRCA Polygon + Line',school:'City school locations',care:'Toronto licensed child care',park:'Toronto facilities',bus:'Toronto TTC stops',rail:d.status==='Snapshot'?'OpenStreetMap':'Toronto subway points'
 };
 if(t==='places'){
  const parts=layerParts(t);
  return [provenance(parts),...parts.map(p=>{
   const r=p.data;
   if(p.id==='shops')return prefs.categories.filter(k=>Object.hasOwn(retail,k)).map(k=>placeTypes[k]).join(', ')+' · '+shopSummary()+(r.failed?' · Refresh unavailable':'');
   return [p.name,partLabel(p),'City of Toronto',stamp(r)||r.date,r.fetchedAt&&'Publication date unknown'].filter(Boolean).join(' · ')
  }),'Partial Midtown coverage'].join(' / ')
 }
 const extent=t==='school'&&d.status!=='Simulated'&&d.panelAvailable!==undefined?'Midtown excerpt · '+(d.panelAvailable?d.panelCount+' TDSB levels linked':'TDSB levels unavailable'):t==='reach'?travelDescription()+(d.network?' · Constant speeds · No traffic or timetable':d.status==='Simulated'?' · No route or timetable':''):t==='dev'?(d.fetchedAt?'Midtown · Two-year window':'Selected files · Wards 8, 12, 15 · Approximate coordinates'):d.status==='Simulated'?'Demo locations':t==='care'&&d.status==='Snapshot'?'46-centre sample · Wards 8, 11, 12, 15':'Midtown excerpt';
 const date=t==='flood'&&d.fetchedAt?'File edit '+(d.date||'unknown'):d.date&&!d.fetchedAt?'Dated '+d.date:'';
 return [stateText(t),d.status==='Simulated'&&isFamily(t)?'Illustrative points':origin[t],date,stamp(d),extent,d.modified&&'Latest consistent edit '+d.modified,!!d.dateIssues&&'Conflicting City edit dates on '+d.dateIssues+' address rows. Verify file status.'].filter(Boolean).join(' · ')
}
function pointQuality(t,p){
 const parts=layerParts(t);
 const part=t==='places'?parts.find(x=>x.id===(Object.hasOwn(retail,p.category)?'shops':p.category)):parts[0];
 const title=t==='places'?placeTypes[p.category]:config[t].label;
 const stamp=part.data.fetchedAt?(part.data.status==='Snapshot'?'Captured ':'Checked ')+checkedAt(part.data.fetchedAt):part.data.date;
 const origin=t==='places'?(part.id==='shops'?'OpenStreetMap':'City of Toronto'):
  part.state==='Simulated'?'Illustrative point':t==='rail'&&part.data.status==='Snapshot'?'OpenStreetMap':'City of Toronto';
 const note=[origin,stamp,provenanceNote(parts)].filter(Boolean).join(' · ');
 const icon=t==='places'?legendSymbol(placeGlyph(p.category),typeof placeColors==='undefined'?'#067769':placeColors[p.category]):keyIcon(t,16);
 const badge=t==='places'?statePill(partLabel(part),part.state):statusBadge(t);
 return '<details class="pointSource"><summary>'+icon+'<b>'+escapeHTML(title)+'</b><span>Sources & dates</span></summary>'+
  '<div class="row"><b>'+escapeHTML(title)+'</b>'+badge+'</div>'+
  (note?'<small class="pointStamp">'+escapeHTML(note)+'</small>':'')+qualityCard(t)+'</details>'
}
function qualityCard(t){
 const parts=layerParts(t),seen=new Set();
 const detail=parts.map(({id,name,data})=>{
  if(seen.has(data))return '';
  seen.add(data);
  const h=sourceHealth.get(id),prefix=parts.length>1?name+' · ':'';
  return (data.detail?'<p>'+escapeHTML((parts.length>1&&data!==layersData.places?prefix:'')+data.detail)+'</p>':'')+
   (h?'<small>'+escapeHTML(prefix)+h.checks+(h.checks===1?' check':' checks')+' · '+h.failures+' failed · Last attempt '+checkedAt(h.at)+'</small>':'')+
   (data.fetchedAt?'<small>'+escapeHTML(prefix)+(data.status==='Snapshot'?'Snapshot captured in UTC':'Successful check in UTC')+' · '+utcCheck(data.fetchedAt)+'</small>':'')
 }).join('');
 return '<div class="qualityCard"><div class="row">'+keyIcon(t)+'<b>'+config[t].label+'</b>'+statusBadge(t)+'</div><small>'+escapeHTML(sourceInfo(t))+'</small>'+detail+dateChange(t)+'</div>'
}
function refreshButton(t){
 if(document.documentElement?.dataset?.localDrive)return '';
 if(!active(t))return '';const busy=layerParts(t).some(p=>p.state==='Loading');
 return btn('load:'+t,ic('reset',14)+(busy?'Loading…':'Refresh'),'link','Refresh '+config[t].label,busy?'disabled':'')
}
function syncResult(t){
 if(!active(t)&&!modal.open)return;
 const v=modal.dataset.view;
 const focus=document.activeElement;
 const key=focus?.dataset?.act;
 const position=$('.detail')?.scrollTop;
 render();
 if(position&&$('.detail'))$('.detail').scrollTop=position;
 if(modal.open){
  const y=modal.scrollTop;
  if(v==='compare'){
   compare()
  }
  else if(v==='distances')showDistances();
  else if(v==='summary'&&lastFacts){
   const msg=$('#copyresult')?.textContent,previous=factText;
   const expanded=$('.sourceDetails')?.open;summary(lastFacts);if(expanded&&$('.sourceDetails'))$('.sourceDetails').open=true;
   if(msg?.startsWith('Copied'))$('#copyresult').textContent=previous===factText?msg:'Copied the previous check. Copy again for the latest results.'
  }
  else if(v==='sources')sources();
  else if(v==='locks')manageLocks();
  else if(v==='travelPoint'&&t==='reach')showTravelSpot(modalContext.p);
  else if(v==='savedSpot')viewSpot(modalContext.id);
  else if(v===t){
   const old=modalContext?.p;
   const item=old&&(t==='dev'?planningPoints(modalContext?.h||(directoryReturn?.t==='dev'?s:null)):config[t].items)?.find(p=>rowIdentity(t,p)===rowIdentity(t,old));
   showInfo(t,item||null,modalContext?.h)
  }
  else if(v==='directory'&&modal.dataset.layer===t)directory(t);
  else if(v==='placeGroup')refreshPlaceGroup();
  if(key)modal.querySelector('[data-act="'+CSS.escape(key)+'"]')?.focus({preventScroll:true});
  modal.scrollTop=y
 }
 announce(config[t].label+' · '+stateText(t)+'. '+visible.length+' matches.')
}
function startLayers(){
 selectionReady=false;chosenStops.clear();
 for(const t of keys)generation[t]=(generation[t]||0)+1;
 for(const t of familyKeys)layersData[t]={status:'Off',items:[],detail:'City data loads when enabled.'};
 layersData.dev={status:'Snapshot',items:devExamples,date:sliceDate,detail:'Selected City files · Approximate sample points',...release};
 layersData.places={status:'Snapshot',items:cityPlaces,date:sliceDate,detail:'21 City locations · Hours unverified'};
 layersData.flood={status:'Off',shapes:[],lines:[],detail:'TRCA polygons and line annotations'};
 setEstimate();
 for(const t of [...familyKeys,'flood','dev','places'])if(active(t)&&(t!=='places'||wantsCity()))requestLayer(t);
 if(active('places')&&wantsShops()&&quality('places',shopData)!=='Snapshot')getShops();
 selectionReady=true
}
function toggleFeatures(a,t){
 if(a==='off'||t==='bus'&&!active('bus'))chosenStops.clear();
 if(a==='radius')return;
 if(a==='off'||!active(t)){
  endPicking();if(a==='off')prefs.limit=false;
  if((a==='off'||t==='places')&&shopData.status==='Checking'){shopVersion++;shopData={status:'Off',items:[]}}
  for(const x of (a==='off'?keys:[t])){generation[x]++;if(layersData[x]?.status==='Checking')layersData[x]={status:'Off',items:[],shapes:[],detail:'Paused'}}
  return
 }
 if(t==='reach'){setEstimate();return}
 if(t==='places'&&wantsShops()&&quality(t,shopData)!=='Snapshot')getShops();
 if(t==='places'?citySelections().some(k=>quality(t,placeData(k))!=='Live'):quality(t,layersData[t])!=='Live')requestLayer(t)
}
function bundledLayer(t){
 if(t==='places')return {items:cityPlaces,date:sliceDate,status:'Snapshot',detail:'City excerpt · Hours unverified'};
 if(t==='dev')return {items:devExamples,date:sliceDate,status:'Snapshot',detail:'Selected files · Approximate points',...release};
 return isFamily(t)?familyFallback(t):null
}
// A partial response must not lend its timestamp to a different category.
// Keep successful categories usable even when the other request fails.
async function requestCityPlaces(id){
 const categories=citySelections();
 const prior=Object.fromEntries(categories.map(k=>[k,placeData(k)]));
 const byCategory=Object.fromEntries(categories.map(k=>[k,{status:'Checking',items:[]}]));
 function publish(){
  layersData.places={byCategory,items:Object.values(byCategory).flatMap(d=>d.items)};
  if(document.querySelector('#startup')===null)syncResult('places')
 }
 publish();
 await Promise.all(categories.map(async k=>{
  let result;
  try{
   const data=await readPlaces(k);
   if(data.status||data.failed||!data.items?.length||data.items.some(p=>p.category!==k||!inWindow(p)))throw Error('Unusable City point data');
   result={...data,status:'Live',fetchedAt:new Date().toISOString()}
  }catch{
   const old=prior[k];
   result=old?.fetchedAt?{...old,status:'Stale',failed:true,detail:'Refresh failed. Previous locations may be outdated.'}:
    {status:'Snapshot',date:sliceDate,items:cityPlaces.filter(p=>p.category===k),failed:true,detail:'Refresh unavailable · City excerpt · Hours unverified'}
  }
  if(id!==generation.places)return;
  byCategory[k]=result;monitor(k,result.status);publish()
 }))
}
async function requestLayer(t){
 const id=++generation[t],before=layersData[t],wanted=prefs.limit;
 const local=document.documentElement?.dataset?.localDrive;
 if(t==='places'&&!local)return requestCityPlaces(id);
 if(t==='reach'){clearTimeout(healthTimer);prefs.limit=false;reachCache.clear()}
 layersData[t]={status:'Checking',items:[],shapes:[],lines:[],detail:'Loading source…'};
 if(document.querySelector('#startup')===null)syncResult(t);
 // In the isolated driving previews there is no failed City/TRCA check.
 // Use the bundled layers deliberately, without marking them as live.
 if(local){
  await Promise.resolve();
  if(generation[t]!==id)return;
  layersData[t]=bundledLayer(t)||{status:'Unavailable',shapes:[],lines:[],items:[],detail:t==='flood'?'Local preview · No river data. Check TRCA directly.':'Local preview · No provider search.'};
  syncResult(t);return
 }
 let result;
 try{
  const data=isFamily(t)?await readFamily(t):await ({flood:readFlood,dev:readPlanning,reach:readTravel})[t]();
  if(data.status!=='Out of coverage'){
   const valid=t==='flood'?data.shapes?.length&&data.lines?.length:t==='reach'?data.shapes?.length:data.items?.length;
   if(!valid||data.status||data.failed)throw Error('Incomplete data')
  }
  result=data.status?data:{...data,status:'Live',fetchedAt:new Date().toISOString()};
 }catch(error){
  const why=/^(?:HTTP [0-9]{3}|City service error [0-9]+|Poor coordinate coverage|Incomplete GIS batch|Unusable City point data|Incomplete data|Unexpected CRS|Incomplete search|Time mismatch)$/.test(error?.message)?error.message:({TypeError:'Connection or data error',AbortError:'Timed out',TimeoutError:'Timed out',ReferenceError:'Integration error',SyntaxError:'Unreadable response'})[error?.name]||'Check failed';
  const fallback=bundledLayer(t);
  result=fallback?{...fallback,failed:true,detail:'Refresh unavailable · '+(fallback.detail||'Showing dated excerpt')}:{status:'Unavailable',shapes:[],lines:[],items:[],detail:t==='flood'?'No river data. Check TRCA directly.':'No live result · Filter off. Choose a fallback.'};
  if(before?.status==='Live'&&t!=='reach'&&t!=='flood')result={...before,status:'Stale',failed:true,detail:'Refresh failed. Previous results may be outdated.'};
  result.detail=why+' · '+result.detail
 }
 if(generation[t]!==id)return;
 layersData[t]=result;monitor(t,result.status);
 if(t==='reach'){prefs.limit=result.status==='Live'&&wanted;reachCache.clear()}
 syncResult(t)
}
function ageSources(){
 for(const t of keys){
  const d=layersData[t];
  if(d?.byCategory){
   let changed=false;
   for(const item of Object.values(d.byCategory)){
    if(endOfLife(t,item,Date.now())){item.status='Stale';changed=true}
    if(item.status==='Snapshot'&&!item.ageFlag&&quality(t,item)==='Stale'){item.ageFlag=true;changed=true}
   }
   if(changed)syncResult(t);
   continue
  }
  if(d?.status==='Snapshot'&&quality(t,d)==='Stale'&&!d.ageFlag){d.ageFlag=true;syncResult(t)}
  if(!endOfLife(t,d,Date.now()))continue;
  d.status='Stale';d.detail='Refresh needed. '+d.detail;
  if(t==='reach'||t==='flood'){d.shapes=[];d.lines=[]}
  if(t==='reach'){prefs.limit=false;reachCache.clear()}
  syncResult(t)
 }
 if(quality('places',shopData)==='Stale'&&!shopData.ageFlag){shopData.ageFlag=true;syncResult('places')}
}
function travelDescription(){
 const timing=prefs.engine==='live'?prefs.date+' '+prefs.time+' Toronto · ':'';
 return (prefs.direction==='departure'?'From each location':'To each location')+' · '+timing+timeSummary()
}
function travelFields(simulatedTransit=false){
 const d=layersData.reach,sim=d.status==='Simulated';
 return '<div class="engineRow">'+(streetCompatible()?btn('network','Street estimate',d.network?'selectedEngine':'','Street estimate','aria-pressed="'+!!d.network+'"'):'')+
 btn('simulate','Simulation',sim?'selectedEngine':'','Simulation','aria-pressed="'+sim+'"')+
 btn('info:reach',ic('info',16),'','Travel assumptions and source')+'</div>'+
 (sim&&!simulatedTransit?'<small class="modeHint">Simulation · No traffic or timetables</small>':'')+
 (d.status==='Unavailable'?'<small>Route unavailable. Choose a model.</small>':'')+
 (secureGateway()&&prefs.dests.length<=2?btn('load:reach','Send destinations to TravelTime','outline block'):'')
}
