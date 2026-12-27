'use strict';
const familyKeys=['school','care','rail','bus','park'];
const catalogue={
 school:[28,17,'NAME,SCHOOL_LEVEL,SCHOOL_TYPE,BOARD_NAME,ADDRESS_FULL,SCHOOL_TYPE_DESC,ADDRESS_POINT_ID','school-locations-all-types','School locations','Confirm the address, board, program and year. A point cannot establish assignment, admission or enrolment.'],
 care:[22,1,'NAME,LOC_ID,ADDRESS_FULL,AGES_SERVED,LOCSTAT','licensed-child-care-centres','Child care','Check ages, spaces and waiting lists with the centre.'],
 rail:[7,8,'PT_NAME,PT_TYPE,ADDRESS_FULL,PT_CONN_ROUTE','ttc-routes-and-schedules','Subway','Station points may differ from entrances. Service, accessibility and routes can change.'],
 bus:[7,1,'STOP_ID,STOP_NAME,STOP_CODE,TRIP_HEADSIGNS,WHEELCHAIR_BOARDING','ttc-routes-and-schedules','TTC stops','The City lists street stops and station platforms. Check route, direction, schedule and accessibility with TTC.'],
 park:[13,77,'LOCATIONID,ASSET_NAME,TYPE,ADDRESS,AMENITIES,URL','parks-and-recreation-facilities','Parks & recreation','These are facility points, not verified entrances. Check access, opening times and paths.']
};
const cityEndpoint=t=>arcBase+'cot_geospatial'+catalogue[t][0]+'/MapServer/'+catalogue[t][1];
const cityCatalogue=t=>'https://open.toronto.ca/dataset/'+catalogue[t][3]+'/';
const isFamily=t=>familyKeys.includes(t);
async function queryCity(endpoint,fields,where='1=1',extra={}){
 return cityBatch(await fetchData(cityQueryUrl(endpoint,fields,where,extra)))
}
async function readPlanning(){
 const {url,since}=planningQuery(today());
 const data=cleanAIC(cityBatch(await fetchData(url)));
 return {...data,date:today(),detail:planningBatchDetail(data,since)}
}
function decodeFamily(t,rows){
 const items=[];
 for(const {geometry:g,properties:r} of rows){
  if(!r||g?.type!=='Point'||!Array.isArray(g.coordinates)||!pointInBox(g.coordinates))continue;
  if(t==='rail'&&!/subway/i.test(r.PT_TYPE))continue;
  const name=trimField(t==='rail'?r.PT_NAME:t==='bus'?r.STOP_NAME:r.NAME||r.ASSET_NAME);
  if(!name)continue;
  let value={...project(...g.coordinates),name,address:trimField(r.ADDRESS_FULL||r.ADDRESS),sourceId:r.OBJECTID};
  if(t==='school')Object.assign(value,{addressId:Number(r.ADDRESS_POINT_ID)||null,typeCode:trimField(r.SCHOOL_TYPE),board:trimField(r.BOARD_NAME),level:trimField(r.SCHOOL_LEVEL),kind:trimField(r.SCHOOL_TYPE_DESC)});
  if(t==='care')Object.assign(value,{ages:trimField(r.AGES_SERVED),id:Number(r.LOC_ID)});
  if(t==='rail')Object.assign(value,{connections:trimField(r.PT_CONN_ROUTE)});
  if(t==='bus')Object.assign(value,{stop:Number(r.STOP_ID),code:String(r.STOP_CODE||''),heads:trimField(r.TRIP_HEADSIGNS,360)});
  if(t==='park')Object.assign(value,{amenities:trimField(r.AMENITIES,310),url:safeLink(r.URL,'www.toronto.ca'),kind:trimField(r.TYPE)});
  items.push(value)
 }
 if(!items.length||(t!=='rail'&&items.length<.85*rows.length))throw Error('Unusable City point data');
 return items
}
async function readFamily(t){
 const [features,panels]=await Promise.all([
  queryCity(cityEndpoint(t),'OBJECTID,'+catalogue[t][2]),
  t==='school'?queryCity(schoolPanelEndpoint(),'OBJECTID,SCH_NAME,ADDRESS_POINT_ID,MET_PANEL_ID').catch(()=>null):null
 ]);
 const items=decodeFamily(t,features);
 const result={items,date:today(),detail:items.length+' City locations · Publication date unknown'};
 if(t==='school'){
  result.panelCount=matchPanels(items,panels);
  result.panelAvailable=!!panels?.length;
  if(features.length!==items.length)result.detail+=' · '+(features.length-items.length)+' omitted during point validation';
  result.detail+=' · '+(result.panelAvailable?result.panelCount+' TDSB levels linked by unique address ID and school identity':'TDSB levels unavailable')+' · '+items.filter(p=>!p.panel).length+' without a verified level'
 }
 if(t==='care'){
  const sample=fromData(citySnapshot),inside=items;
  const matched=sample.filter(p=>inside.some(q=>p.id===q.id&&len(p,q)*units<=100)).length;
  result.detail+=' · '+matched+' of '+sample.length+' sample IDs within 100 m · Others may fall outside coverage or differ';
  for(const p of items){const prev=sample.find(v=>v.id===p.id);if(prev&&len(prev,p)*units>100)p.match=false}
 }
 return result
}
function familyFallback(t){
 if(t==='care')return {status:'Snapshot',items:fromData(citySnapshot),date:'2026-12-18',detail:'46 licensed centres · Smaller four-ward excerpt'};
 if(t==='rail')return {status:'Snapshot',items:train,date:'2026-12-14',detail:'OSM station points and schematic connection'};
 return {status:'Simulated',items:({school:schools,park:parks,bus:busStops})[t],date:sliceDate,detail:'Illustrative examples only'}
}
function registerFamily(){
 for(const t of familyKeys){
  const old=config[t];
  config[t]={label:catalogue[t][4],icon:old.icon,color:old.color,get short(){return this.label+' · '+stateText(t)},get items(){const rows=layersData[t]?.items||[];return t==='school'?schoolList(rows):rows},get src(){return sourceInfo(t)},gap:catalogue[t][5],link:old.link,url:old.url};
 }
}
function familyResult(h,t){
 const data=layersData[t],q=quality(t,data);
 if(outsideLayer(t,h))return {name:'Out of coverage',value:'Unknown',note:'Outside the mapped excerpt'};
 if(!data.items?.length)return {name:stateText(t),value:'Unknown',note:'No current result'};
 if(t==='bus')return stopResult(h,data.items,q);
 const nearby=nearbyPoints(h,t);
 const rows=t==='school'?nearby.filter(row=>schoolScope(row.p)==='match'):nearby;
 if(!rows.length&&nearby.length)return {name:'School type unverified nearby',value:'Unknown',note:nearby.length+' unresolved in radius. Verify with the board.'};
 if(!rows.length)return {name:'None mapped within '+radiusLabel(h),value:'Unknown',note:'Coverage may be incomplete'};
 const {p,d}=rows[0];
 const note={school:schoolDescription(p)+' · '+(p.board||'Board unconfirmed')+(rows.length<nearby.length?' · '+(nearby.length-rows.length)+' unresolved nearby':''),bus:'Service unconfirmed',rail:'Station point only',care:'Availability unknown',park:'Entrance unknown'}[t];
 return {p,name:p.name,value:d<25?'<25 m':Math.round(d/10)*10+' m',note:'Location · '+q+' · '+escapeHTML(note),count:rows.length}
}
function familyCard(t,p,h){
 const d=config[t],data=layersData[t];
 const row=(a,v)=>v?`<p><b>${a}</b> ${escapeHTML(v)}</p>`:'';
 const f=!!p&&quality(t,data)==='Live';
 return `${p?pointQuality(t,p):qualityCard(t)}
 ${p?row('Address',p.address):''}
 ${h&&!p?row(h.addr,p?Math.round(len(h,p)*units)+' m straight line':measure(h,t).name):''}
 ${t==='school'&&p?row('Board',p.board||'Unknown')+row('Level',p.panel||'Unknown')+row('Level source',p.levelSource)+row('Type',p.kind||'Unknown')+(schoolScope(p)==='unknown'?'<p>Unknown for the selected filters. Excluded from filtered distances.</p>':''):''}
 ${f&&t==='care'?row('Ages listed',p.ages||'Not supplied')+row('City ID',p.id)+(p.match===false?'<p>Location differs from the dated sample. Confirm the address.</p>':''):''}
 ${f&&t==='park'?row('Type',p.kind)+row('Facilities',p.amenities)+(p.url?ref(escapeHTML(p.url),'Facility details'):''):''}
 ${f&&t==='bus'?row('Stop',p.code)+row('Destinations',p.heads)+(Number.isSafeInteger(p.stop)?'<div id="timetable">'+btn('timetable:'+p.stop,'Check published timetable','outline')+'</div>':''):''}
 ${f&&t==='rail'?row('Listed connections',p.connections):''}
 ${!f&&p?.grade?row('Illustrative grades',p.grade):''}
 ${p?pointTrip(t,p,h):''}
 <p class="warning">${d.gap}</p><p>${referenceLinks(t)}</p>
 <small>${t==='park'?' Confirm facility-layer reuse rights before publication.':''}</small>${refreshButton(t)}`
}
async function timetable(stop){
 const target=$('#timetable');if(!Number.isSafeInteger(stop)||!target)return;
 target.textContent='Loading schedule…';
 try{
  const row=(await queryCity(cityEndpoint('bus'),'OBJECTID,STOP_ID,ARRIVAL_TIMES','STOP_ID = '+stop))[0]?.properties;
  if(Number(row?.STOP_ID)!==stop)throw Error();
  const times=String(row.ARRIVAL_TIMES||'').match(/\b(?:[0-9]|[01][0-9]|2[0-9]):[0-5]\d:[0-5]\d\b/g);
  if(!times?.length)throw Error();
  target.textContent='City timetable sample · Checked '+checkedAt(new Date().toISOString())+' · '+times.slice(0,5).map(x=>x.slice(0,-3)).join(', ')+'. Service date unknown. Scheduled times only. Confirm with TTC.'
 }catch{target.textContent='Timetable unavailable. Check the TTC service link.'}
}

// Stop choices are local to this map session. Key by home, never by slot or
// array index. A refresh cannot silently redirect a choice to another stop.
const chosenStops=new Map();
function stopKey(p){
 return JSON.stringify([p.stop||p.sourceId||'',p.code||'',p.name,p.x,p.y])
}
function stopResult(h,items,q){
 const id=chosenStops.get(h.id);
 const p=id?items.find(item=>stopKey(item)===id):null;
 const note='Check route, direction and service with TTC.';
 if(!p)return {value:'Choose stop',name:id?'Selected stop no longer mapped':'Select a stop for this home',note};
 const d=len(h,p)*units;
 if(d>radiusFor(h))return {value:'Outside radius',name:p.name,note,chosen:p};
 return {p,name:p.name+(p.code?' · #'+p.code:''),value:d<25?'<25 m':Math.round(d/10)*10+' m',note:'Chosen stop · '+q+' · '+note}
}
function originHomes(){
 const group=mapHomes();
 if(!group.length&&picks.length===1)group.push(homes[picks[0]]);
 return group
}
function pointTrip(t,p,h){
 if(!showExtras&&!paired()&&(t!=='bus'||!h)){
  const distance=h?'<p>From '+escapeHTML(h.addr)+' · '+Math.round(len(h,p)*units)+' m direct</p>':'';
  const nearest=nearestTripHome(t,p);
  if(nearest){
   const anchored=!!anchoredTripStop();
   return distance+'<div class="tripDirections">'+btn('directionsFromTrip',anchored?'Directions from this stop':'Directions from nearest stop','primary')+
    '<small>From '+escapeHTML(nearest.addr)+(anchored?' · Selected stop':' · Closest by direct distance')+'</small></div>'
  }
  return distance||'<p>Select a home to see the distance.</p>'
 }
 const group=originHomes();
 if(!group.length)return '<p>Open a home to measure the distance to this '+(t==='bus'?'stop':'place')+'.</p>';
 const controls=(group.length>1||!h)&&!(t==='bus'&&pickerHome())?'<div class="originOptions" role="group" aria-label="Measure from">'+group.map(o=>{
  const i=paired()?picks.indexOf(o.id):-1;
  return btn('measureFrom:'+o.id,(i>=0?homeNumber(i):'')+escapeHTML(o.addr),'outline '+pairStyle(i),'Measure from '+o.addr,'aria-pressed="'+(h===o)+'"')
 }).join('')+'</div>':'';
 let html='<section class="journeyFrom"><b>Measure from</b>'+controls;
 if(!h)return html+'<p>Choose a home to see its distance.</p></section>';
 const name=escapeHTML(h.addr),d=len(h,p)*units;
 if(outsideLayer(t,h)||t==='places'&&Object.hasOwn(retail,p.category)&&!shopBounds(h)||!inWindow(p)||!Number.isFinite(d)){
  return html+'<p>'+name+' · Out of coverage. Distance and routes unknown.</p></section>'
 }
 const limit=d>radiusFor(h)?' · Outside '+radiusLabel(h)+' radius':'';
 html+=(!controls||limit?'<p>'+name+limit+'</p>':'')+'<div id="pointTrip" aria-live="polite"></div>';
 if(t==='bus'){
  const chosen=chosenStops.get(h.id)===stopKey(p);
  if(chosen)html+='<p>Chosen for this home.</p>'+btn('clearStop','Clear stop for this home','outline');
  else if(d<=radiusFor(h))html+=btn('useStop',chosenStops.has(h.id)?'Replace stop for this home':'Use this stop for this home','primary');
  else html+='<small>Choose a stop closer to this home.</small>';
  html+='<p><small>Only chosen stops appear in comparisons. This tab rechecks choices on reload. Turning TTC stops off clears them. Shared links omit them.</small></p>'
 }
 return html+'</section>'
}
function stopAction(use){
 const {p,h}=modalContext||{};
 if(!modal.open||modal.dataset.view!=='bus'||!active('bus')||!h||!p||!originHomes().includes(h))return;
 applyStop(h,p,use)
}
function pickerHome(){
 return stopPicker&&stopPicker.pair===pairKey()&&picks.includes(stopPicker.homeId)?homes[stopPicker.homeId]:null
}
function compareStopButton(h){
 const label=chosenStops.has(h.id)?'Change TTC stop':'Choose TTC stop';
 return btn('chooseStop:'+h.id,label,'outline stopButton',label+' for '+h.addr)
}
function applyStop(h,p,use){
 if(!active('bus')||!originHomes().includes(h))return;
 if(use){
  if(!p||!config.bus.items.includes(p)||outsideLayer('bus',h)||!inWindow(p)||len(h,p)*units>radiusFor(h))return;
  chosenStops.set(h.id,stopKey(p))
 }else chosenStops.delete(h.id);
 const pos=$('.detail')?.scrollTop;
 render();
 if(pos&&$('.detail'))$('.detail').scrollTop=pos;
 if(pickerHome())compare();else modal.close();
 announce((use?'Stop selected for ':'Stop cleared for ')+h.addr)
}

// Treat school level and system as different dimensions. The City school
// layer includes universities and private schools as well as both boards.
const schoolFields=['Elementary','Secondary','Public','Catholic'];
const schoolPanelEndpoint=()=>arcBase+'cot_geospatial28/MapServer/18';
function validSchoolFilters(value){
 return Array.isArray(value)?schoolFields.filter(f=>value.includes(f)):[]
}
function schoolSystem(p){
 const name=p.board||'',code=p.typeCode||'',desc=p.kind||'';
 if(name==='Toronto District School Board'&&code==='EP'&&desc==='English Public')return 'Public';
 if(name==='Toronto Catholic District School Board'&&code==='ES'&&desc==='English Separate')return 'Catholic';
 if(!name&&((code==='PR'&&desc==='Private')||(code==='U'&&desc==='University')))return 'Other';
 return ''
}
// Normalize spelling for identity checks only. Neither the school name nor
// its grade label is used to assign a level or board.
function schoolIdentity(value){
 return trimField(value).toUpperCase().replace(/&/g,' AND ').replace(/\bJR\b/g,'JUNIOR').replace(/\bSR\b/g,'SENIOR')
  .replace(/\bMDL\b/g,'MIDDLE').replace(/[^A-Z0-9]+/g,' ').trim()
}
function matchPanels(items,panels){
 const ids=new Map(),byAddress=new Map();
 for(const p of items)if(p.addressId)ids.set(p.addressId,(ids.get(p.addressId)||0)+1);
 for(const {properties:r} of panels||[]){
  const id=Number(r?.ADDRESS_POINT_ID);
  if(!Number.isSafeInteger(id)||id<=0)continue;
  byAddress.set(id,byAddress.has(id)?null:r)
 }
 let joined=0;
 for(const p of items){
  p.system=schoolSystem(p);
  p.panel='';p.levelSource='';
  const direct=['Elementary','Secondary'].includes(p.level)?p.level:'';
  const r=byAddress.get(p.addressId);
  const code=r&&trimField(r.MET_PANEL_ID);
  const panel=code==='E'?'Elementary':code==='S'?'Secondary':'';
  if(p.system==='Public'&&panel&&ids.get(p.addressId)===1&&schoolIdentity(p.name)&&schoolIdentity(r.SCH_NAME)===schoolIdentity(p.name)){
   if(direct&&direct!==panel){p.levelSource='Conflicting fields';continue}
   p.panel=panel;p.levelSource='City TDSB panel · '+code;joined++
  }else if(direct){p.panel=direct;p.levelSource='City school level'}
 }
 return joined
}
function schoolScope(p,filters=prefs.schoolFilters||[]){
 let unknown=false;
 for(const [value,options] of [[p.panel,schoolFields.slice(0,2)],[p.system,schoolFields.slice(2)]]){
  const selected=options.filter(option=>filters.includes(option));
  if(!selected.length)continue;
  if(!value){
   if(p.system==='Other'&&p.kind==='University')return 'excluded';
   unknown=true
  }else if(!selected.includes(value))return 'excluded'
 }
 return unknown?'unknown':'match'
}
function schoolList(items){
 if(!prefs.schoolFilters?.length)return items;
 const matches=[],unknown=[];
 for(const p of items){
  const status=schoolScope(p);
  if(status==='match')matches.push(p);
  if(status==='unknown')unknown.push(p)
 }
 return matches.concat(unknown)
}
function schoolDescription(p){
 return (p.panel||'Level unknown')+' · '+(p.system==='Other'?p.kind:p.system||'System unknown')
}
function schoolFilterName(){
 const f=prefs.schoolFilters||[];
 return [schoolFields.slice(0,2),schoolFields.slice(2)].map(group=>group.filter(t=>f.includes(t)).join(' or ')).filter(Boolean).join(' + ')
}
function schoolCounts(){
 const rows=config.school.items,unknown=rows.filter(p=>schoolScope(p)==='unknown').length;
 return schoolFilterName()?(rows.length-unknown)+' verified · '+unknown+' unknown':rows.length+' locations · '+rows.filter(p=>!p.panel).length+' without a verified level'
}
