'use strict';
const letters=['A','B'],modes={walking:'Walk',cycling:'Bike',public_transport:'Transit',driving:'Drive'};
const extraKeys=['reach','places','flood','dev'],keys=[...extraKeys,...Object.keys(config)];
const presets=areas.slice(1,14).map(([name,x,y])=>({name,point:lonLat({x,y})}));
const newPrefs=()=>({dests:[{...presets[0],mode:'walking',minutes:20}],limit:false,arrival:9,categories:['library','family']});
let prefs=newPrefs(),pickPoint=-1;
const layersData={},generation={};
const calendar='Next weekday · Toronto';
const timeSummary=()=>prefs.dests.map((d,i)=>letters[i]+' '+d.name+' · '+modes[d.mode]+' '+d.minutes+' min').join(' / ');
const placeTypes={library:'Libraries',family:'EarlyON',...retail};
const cityNotice='Contains information licensed under the Open Government Licence – Toronto.';
const trcaLicense='https://trca.ca/about/open-data-licence/';
const ttLink='https://docs.traveltime.com/api/reference/isochrones';
function restorePrefs(p){
 if(!p||![1,2].includes(p.dests?.length)||!p.dests.every(d=>inToronto(d.point)&&typeof d.name==='string'&&Object.hasOwn(modes,d.mode)&&[5,10,15,20,25,30,45,60].includes(d.minutes))||!p.categories?.length||!p.categories.every(c=>Object.hasOwn(placeTypes,c))||![8,9,12,17,18].includes(p.arrival))return;
 prefs=p;
}
function initializeLayers(){
 for(const t of extraKeys)generation[t]=(generation[t]||0)+1;
 layersData.dev={status:'Snapshot',items:devExamples,date:sliceDate,detail:'Selected City files · Addresses grouped by application number',...release};
 layersData.places={status:'Snapshot',items:cityPlaces,date:sliceDate,detail:'21 City locations · Hours unverified'};
 layersData.flood={status:'Off',shapes:[],lines:[],detail:'TRCA polygons and line annotations'};
 setSimulation();
 if(active('flood'))requestLayer('flood');
 if(active('places')&&wantsShops()&&shopData.status!=='Live')getShops()
}
function setSimulation(){
 generation.reach++;reachCache.clear();
 layersData.reach={status:'Simulated',date:sliceDate,shapes:prefs.dests.map(simulate),detail:'Illustrative areas · No route or timetable data'};
}
function toggleFeatures(a,t){
 if(t==='places'&&active(t)&&wantsShops()&&shopData.status==='Off')getShops();
 if(a==='toggle'&&t==='flood'&&active(t)&&layersData.flood.status!=='Live')requestLayer('flood');
 if(a==='off'||a==='toggle'&&!active(t)){if(a==='off')prefs.limit=false;endPicking()}
 if(a==='toggle'&&t==='reach'&&active(t)&&!layersData.reach.shapes?.length)setSimulation()
}
async function requestLayer(t){
 const id=++generation[t];
 if(t==='reach'){prefs.limit=false;reachCache.clear()}
 layersData[t]={status:'Checking',items:[],shapes:[],lines:[],detail:'Checking source…'};render();
 let result;
 try{
  const read={flood:readFlood,places:readPlaces,dev:readApplications,reach:readTravel}[t];
  result={status:'Live',...await read()};
 }catch{
  const fallback=t==='places'?cityPlaces:t==='dev'?(release?.items||devExamples):null;
  result={status:'Unavailable',items:fallback||[],date:fallback?(t==='dev'&&release?release.date:sliceDate):'',shapes:[],lines:[],detail:fallback?'Refresh unavailable · Showing dated snapshot':t==='reach'?'No live result · Reach filter off':'No flood data loaded · Check TRCA directly'};
 }
 if(id!==generation[t])return;
 layersData[t]=result;reachCache.clear();render();
 if(modal.open&&modal.dataset.view==='compare')compare();
 if(modal.open&&modal.dataset.view===t)showInfo(t);
 if(modal.open&&modal.dataset.view==='summary')modal.close();
}
const stateText=t=>{
 const d=layersData[t];
 if(t==='places'&&wantsShops()&&(!wantsCity()||shopData.status!==d.status))return (wantsCity()?'City '+d.status+' / ':'')+'OSM '+shopData.status;
 return d.status==='Unavailable'&&d.items?.length?'Snapshot · Live unavailable':d.status
};
const sourceLine=(t,provider)=>stateText(t)+' · '+provider+(layersData[t].date?' · '+layersData[t].date:'');
Object.assign(paths,{clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',build:'M3 21h18M5 21V4h9v17m0-12h5v12M8 8h3M8 12h3M8 16h3',book:'M4 20V4h5v16H4Zm8 0V4h3l5 15-4 1-4-16',family:'M3 12l9-9 9 9M5 11v10h14V11M12 17s-5-3-3-5q2-2 3 0 1-2 3 0 2 2-3 5Z'});
Object.assign(config,{
 reach:{label:'Travel time',icon:'clock',color:'#5744c5',get short(){return 'Reach · '+stateText('reach')},get src(){return sourceLine('reach',layersData.reach.status==='Live'?'TravelTime':'Travel areas')+' · '+escapeHTML(timeSummary())+' · '+layersData.reach.detail},gap:'Areas estimate reach toward the destinations. Simulations use illustrative speeds. No journey or arrival is guaranteed.',url:ttLink,link:'TravelTime assumptions'},
 places:{label:'Nearby places',icon:'pin',color:'#087d74',get short(){return 'Places · '+stateText('places')},get items(){return [...layersData.places.items,...shopData.items].filter(r=>prefs.categories.includes(r.category))},get src(){return (wantsCity()?'City of Toronto · '+layersData.places.status+' · '+layersData.places.date+' · ':'')+(wantsShops()?shopSummary()+' · ':'')+prefs.categories.map(c=>placeTypes[c]).join(', ')},gap:'Selected categories only. Business points use a smaller central area, so nearer options may be missing. Check access, programs and opening hours before visiting.',url:libs,link:'City library locations'},
 flood:{label:'River flooding',icon:'water',color:'#1464a4',get short(){return 'TRCA · '+stateText('flood')},get src(){return sourceLine('flood','TRCA Floodline Polygon + Line')},gap:'Generalized river limits only. Unshaded land can flood. Excludes urban drainage, sewer backups and basement flooding. Verify with TRCA before relying on a boundary. No safety or insurance conclusion.',url:floodLink,link:'TRCA flood map'},
 dev:{label:'Development proposals',icon:'build',color:'#a65015',get short(){return 'Proposals · '+stateText('dev')},get items(){return layersData.dev.items},get src(){return sourceLine('dev','Toronto Development Applications')},gap:'A proposal is not necessarily approved or built. Recent sample from wards 8, 12 and 15. One point per file. Missing coordinates, other addresses and older applications may be omitted.',url:devLink,link:'City applications'}
});
function featureMeasure(h,t){
 const data=layersData[t],unknown=(name,note='No conclusion')=>({name,value:'Unknown',note});
 if(t!=='reach'&&!inWindow(h))return unknown('Out of coverage','Outside Midtown excerpt');
 if(t==='reach'){
  if(!data.shapes?.length)return unknown(data.status);
  const flags=outcomes(h);
  return {name:flags.map((v,i)=>letters[i]+(v?' inside':' outside')+' · '+prefs.dests[i].minutes+' min').join(' / '),value:flags.every(Boolean)?flags.length===2?'Both':'Inside':flags.some(Boolean)?'One':'Outside',note:data.status+' · '+(data.status==='Live'?'Arrive by '+prefs.arrival+':00 Toronto':'No routing')}
 }
 if(t==='flood'){
  if(data.status!=='Live')return unknown('TRCA · '+data.status,'No risk inference');
  const hits=data.shapes.filter(f=>inShape(h,f.parts));
  return {name:hits.length?'Within shading · '+[...new Set(hits.map(f=>f.source))].join(', '):'No polygon at pin',value:'Verify',note:'River only · Safety unknown'}
 }
 if(t==='places'&&wantsShops()&&!wantsCity()&&!shopBounds(h))return unknown('Out of coverage','Central Midtown shops only');
 const near=nearbyPoints(h,t);
 if(!near.length){
  if(t==='places'&&wantsShops()&&!shopBounds(h))return unknown('Shops out of coverage','No selected City points nearby');
  if(t==='places'&&wantsShops()&&['Unavailable','Checking'].includes(shopData.status))return unknown('Shops · '+shopData.status,'Partial coverage');
  return unknown(data.status==='Checking'?'Checking…':'None mapped within '+radiusLabel(),stateText(t)+' · Partial coverage')
 }
 const {p,d}=near[0];
 return {p,name:p.name,value:d<25?'<25 m':Math.round(d/10)*10+' m',note:escapeHTML((Object.hasOwn(retail,p.category)?'OSM · '+shopData.status:t==='places'&&wantsShops()&&!shopBounds(h)?'City only · Shops out of coverage':stateText(t))+' · '+(t==='dev'?p.status+' · Proposal only':placeTypes[p.category])+' · '+near.length+' in range')}
}
function nearbyPoints(h,t){return config[t].items.filter(p=>!Object.hasOwn(retail,p.category)||shopBounds(h)).map(p=>({p,d:len(h,p)*units})).filter(o=>o.d<=s.radius).sort((a,b)=>a.d-b.d)}
function featureInfo(t,p,h){
 const d=config[t],r=layersData[t];
 let html=`<div class="row">${keyIcon(t)}<div><b>${d.label}</b><small>${d.src}</small></div></div><p>${escapeHTML(r.detail)}</p>`;
 if(h)html+=`<p><b>${h.addr}</b> · ${escapeHTML(measure(h,t).name)} · ${p?Math.round(len(p,h)*units)+' m straight line':measure(h,t).value}</p>`;
 if(p){
  html+='<h3>'+escapeHTML(p.name)+'</h3>';
  if(Object.hasOwn(retail,p.category)){const [lng,lat]=lonLat(p);html+=`<p>${retail[p.category]} · ${shopSummary()}</p>${ref('https://www.openstreetmap.org/?mlat='+lat+'&mlon='+lng+'#map=18/'+lat+'/'+lng,'Check location in OpenStreetMap')}`}
  else if(t==='dev')html+=`<p>${escapeHTML(p.id)} · ${escapeHTML(p.status)}<br>Submitted ${escapeHTML(p.submitted)}</p><p>${escapeHTML(p.description)}</p>${ref(p.url||aic,p.url?'City application':'Look up the file at Toronto AIC')}`;
  else html+=`<p>${escapeHTML(placeTypes[p.category])} · ${escapeHTML(p.address||'Address unavailable')}</p>${p.languages?'<p>Listed languages · '+escapeHTML(p.languages)+'</p>':''}${p.url?ref(p.url,'Branch details'):ref(families,'City EarlyON locations')}`;
 }
 if(t==='places'||t==='dev'){
  if(h&&inWindow(h)){
   const other=nearbyPoints(h,t).filter(row=>row.p!==p);
   if(other.length)html+='<h3>Also within '+radiusLabel()+'</h3>'+other.map(({p,d:dist})=>btn('point:'+t+':'+d.items.indexOf(p),escapeHTML(p.name)+' · '+Math.round(dist)+' m','otherPoint')).join('');
  }
  html+='<p>'+ref(license,cityNotice)+'</p>';
  if(t==='places'&&wantsShops())html+='<p>'+shopSummary()+'. Six OpenFreeMap tiles. Some names, locations and categories may be missing or outdated. '+ref(osmLink,'© OpenStreetMap contributors · ODbL 1.0')+'</p>'+(shopData.items.length?btn('shopFile','Save adapted place data','link'):'');
  if(t==='places')html+='<p>'+ref(families,'EarlyON locations')+' · '+ref('https://developers.google.com/maps/documentation/places/web-service/policies','Google display rules')+'. Google results are kept off this map.</p>';
  else html+='<p>City files include open and closed applications. Refresh checks the latest 500 address records in three wards. The dated sample is a selection. Zoom in or open the directory to see files hidden by other markers. MTM zone 10 coordinates are approximate.</p>';
 }
 if(t==='reach')html+=`<p>Blue A and purple B show individual areas. Dark violet marks overlap. The optional filter requires every active destination. A close miss is within 250 m of one boundary, with no other failure.</p><p>Simulation uses walking at 4.8, cycling at 14, transit at 18 or driving at 25 km/h, reduced by a variable distance factor. It ignores roads, schedules, barriers and traffic. Live requests target the next Monday–Friday at ${prefs.arrival}:00 Toronto time. Holidays can affect service.</p><p>${gateway?'Live routing requires a configured service.':'TravelTime unavailable on this host. No private key is stored in this page.'} Mapbox outbound contours require a Mapbox map.</p>`;
 if(t==='flood')html+=`<p>Blue shading shows generalized river polygons. Solid lines are engineered and dashed lines estimated. Amber marks other annotations, including unmapped spills. Study dates vary. A dataset edit does not date a particular study. Boundaries are simplified and clipped.</p><p>${ref(trcaService,'Polygon API')} · ${ref(trcaLines,'Line API')} · ${ref(trcaNotes,'Publisher limitations')}</p><small>${ref(trcaLicense,trcaCredit)}</small>`;
 return html+`<div class="warning spaced">${d.gap}</div><p>${ref(d.url,d.link)}</p>`
}
const opts=(items,value)=>Object.entries(items).map(([i,label])=>`<option value="${i}" ${String(value)===i?'selected':''}>${escapeHTML(label)}</option>`).join('');
function travelForm(){
 let data=layersData.reach;
 return prefs.dests.map((d,i)=>`<div class="target"><div class="row"><span class="letter c${i}">${letters[i]}</span><select aria-label="Destination ${letters[i]}" data-choice="dest" data-index="${i}">${opts({...presets.map(o=>o.name),...(d.custom?{pin:d.name}:{})},d.custom?'pin':presets.findIndex(p=>p.name===d.name))}</select>${btn('pin:'+i,ic('pin',18),'outline','Pick '+letters[i]+' on map')}</div>
 <div class="row modes"><select aria-label="Mode ${letters[i]}" data-choice="mode" data-index="${i}">${opts(modes,d.mode)}</select><select aria-label="Minutes ${letters[i]}" data-choice="minutes" data-index="${i}">${opts(Object.fromEntries([5,10,15,20,25,30,45,60].map(v=>[v,v+' min'])),d.minutes)}</select></div></div>`).join('')+
 `<div class="between">${btn('second',prefs.dests.length===1?'+ Add destination B':'Remove B','link')}${btn('centreReach','Fit areas','link')}</div>
 <label class="filterLine"><input type="checkbox" data-choice="limit" ${prefs.limit?'checked':''} ${data.shapes?.length?'':'disabled'}> Only matches inside ${prefs.dests.length>1?'both areas':'A'}</label>
 <small>${escapeHTML(data.detail)} · ${btn('info:reach','Assumptions','link')}</small>
 ${gateway?`<div class="between"><label>Weekday arrival <select aria-label="Arrival Toronto time" data-choice="arrival">${opts({8:'08:00',9:'09:00',12:'12:00',17:'17:00',18:'18:00'},prefs.arrival)}</select></label>${btn('load:reach','Use TravelTime','link')}</div><small>Toronto time · Sends selected points. Edits reset to simulation.</small>`:'<small>Live routing unavailable · TravelTime</small>'}
 ${data.status!=='Simulated'?btn('simulate','Use simulation','link'):''}
 ${gateway?(prefs.dests.some(d=>d.mode==='public_transport')?'<small>No Mapbox transit profile</small>':btn('outbound','Mapbox · Separate outbound map','link')):''}`
}
function layerRow(t){
 const d=config[t],data=layersData[t];
 const desc={reach:'One or two destinations',places:'Libraries & family programs',dev:'Toronto · Recent applications',flood:'TRCA · River limits only'};
 const hint=active(t)?stateText(t)+(data.date?' · '+data.date:''):desc[t];
 let body='';
 if(active(t)){
  if(t==='reach')body=travelForm();
  else{
   if(t==='places')body=`<div class="options">${Object.entries(placeTypes).map(([k,v])=>btn('category:'+k,(prefs.categories.includes(k)?ic('check',14):'')+v,prefs.categories.includes(k)?'on':'outline','',`aria-pressed="${prefs.categories.includes(k)}"`)).join('')}</div>`;
   body+=`<small>${t==='places'&&!wantsCity()?'':escapeHTML(data.detail)}${t==='places'&&wantsShops()?'<br>'+shopSummary():''}${t==='dev'?'. Proposals may never be approved or built.':t==='flood'?' · Blank areas can flood.':''}</small><div class="between">${btn('load:'+t,ic('reset',14)+(data.status==='Checking'?'Checking…':'Refresh '+(t==='flood'?'TRCA':t==='places'?'places':'City data')),'link','',data.status==='Checking'?'disabled':'')}${t!=='flood'?btn('directory:'+t,'See '+d.items.length+' locations','link'):btn('info:flood','Read limits','link')}</div>`;
   if(t==='places')body+=gateway?btn('google','Find shops with Google Maps','outline block'):'<small>Google Places unavailable on this host</small>';
  }
 }
 return `<div class="layerRow">${btn('toggle:'+t,keyIcon(t)+'<span class="fill"><b>'+d.label+'</b><small>'+escapeHTML(hint)+'</small></span><span class="switch"></span>','',d.label,`role="switch" aria-checked="${active(t)}"`)}${btn('info:'+t,ic('info',17),'iconBtn',d.label+' source and limits')}</div>${body?'<div class="layerBody">'+body+'</div>':''}`
}
function drawLine(ctx,points,closed){
 points.forEach((p,i)=>i?ctx.lineTo(cx(p.x),cy(p.y)):ctx.moveTo(cx(p.x),cy(p.y)));
 if(closed)ctx.closePath()
}
function paintPolygon(ctx,parts,fill,stroke){
 for(const poly of parts){
  ctx.beginPath();poly.forEach(r=>drawLine(ctx,r,true));ctx.fillStyle=fill;ctx.fill('evenodd');
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2.1;ctx.stroke()}
 }
}
const reachColors=['#166abe','#8c39aa'];
const buffers=[document.createElement('canvas'),document.createElement('canvas')];
function drawFeatures(){
 if(!over.width||!over.height)return;
 if(active('reach')){
  const r=layersData.reach;
  if(r.shapes.length===2){
   // Intersect each full multipolygon mask, retaining holes and disjoint islands.
   const ctx=buffers.map((canvas,i)=>{
    if(canvas.width!==over.width)canvas.width=over.width;if(canvas.height!==over.height)canvas.height=over.height;
    const dest=canvas.getContext('2d');dest.globalCompositeOperation='source-over';dest.setTransform(dpr,0,0,dpr,0,0);dest.clearRect(0,0,W,H);
    paintPolygon(dest,r.shapes[i],'#39229c');return dest
   });
   ctx[0].globalCompositeOperation='destination-in';ctx[0].drawImage(buffers[1],0,0,W,H);
   C.save();C.globalAlpha=.32;C.drawImage(buffers[0],0,0,W,H);C.restore();
  }
  r.shapes.forEach((shape,i)=>paintPolygon(C,shape,reachColors[i]+'26',reachColors[i]));
 }
 const data=layersData.flood;
 if(!active('flood')||data.status!=='Live')return;
 C.save();
 const nw=project(-79.44,43.74),se=project(-79.34,43.69);
 C.beginPath();C.rect(cx(nw.x),cy(nw.y),(se.x-nw.x)*k,(se.y-nw.y)*k);C.clip();
 for(const f of data.shapes)paintPolygon(C,f.parts,'#009fe85c');
 for(const {type,line} of data.lines){
  const alarm=!['FLOODLINE-ENGINEERED','FLOODLINE-ESTIMATED'].includes(type);
  C.beginPath();drawLine(C,line,false);C.lineWidth=alarm?3:1.6;C.setLineDash(type==='FLOODLINE-ENGINEERED'?[]:[5,4]);C.strokeStyle=alarm?'#b35800':'#07588b';C.stroke()
 }
 C.restore()
}
function featurePins(put){
 if(active('reach'))prefs.dests.forEach((d,i)=>{
  const p=project(...d.point);
  put('info:reach',letters[i],letters[i]+' · '+d.name+' · '+modes[d.mode]+' '+d.minutes+' min',cx(p.x),cy(p.y),'poi toPin c'+i,20,18,true)
 });
 for(const t of ['places','dev']){
  if(!active(t))continue;
  const nearest=home()?measure(home(),t).p:null;
  const items=config[t].items;
  const indices=items.map((_,i)=>i).sort((a,b)=>Number(items[b]===nearest)-Number(items[a]===nearest));
  indices.forEach(i=>{
   const p=items[i];
   const icon=t==='dev'?'build':Object.hasOwn(retail,p.category)?'pin':p.category==='library'?'book':'family';
   put('point:'+t+':'+i,ic(icon,17),p.name+' · '+(p.status||placeTypes[p.category]),cx(p.x),cy(p.y),'poi symbol '+icon+' '+(p.category||''),16,16,false)
  })
 }
}
function mapKey(){
 if(pickPoint>=0)return '<div class="comparebar">Tap map for '+letters[pickPoint]+btn('cancelPin','Cancel','link')+'</div>';
 let pieces=[];
 if(active('reach')){
  pieces.push(...prefs.dests.map((d,i)=>`<span><i class="swatch c${i}"></i>${letters[i]} · ${modes[d.mode]} ${d.minutes} min</span>`));
  if(layersData.reach.shapes?.length===2)pieces.push('<span><i class="swatch overlap"></i>Both</span>');
  pieces.push('<strong>'+stateText('reach')+(reachOn()?' · Filter on':'')+'</strong>');
 }
 if(active('flood'))pieces.push('<span><i class="swatch river"></i>TRCA · '+stateText('flood')+' · No safety inference</span>');
 return pieces.length?btn('editLayers',pieces.join(''),'mapKey','Edit active layers'):''
}
function updateCredit(){
 const parts=[];
 if(active('flood')&&layersData.flood.status==='Live')parts.push(ref(trcaLicense,'TRCA'));
 if(active('reach')&&layersData.reach.status==='Live')parts.push(ref(ttCredit,'TravelTime'));
 if(active('places')||active('dev')||active('care'))parts.push(ref(license,'City of Toronto'));
 $('#extendedCredit').innerHTML=parts.length?parts.join(' · ')+' · ':''
}
function endPicking(){pickPoint=-1;map.classList.remove('picking')}
function choosePoint(e){
 if(pickPoint<0||e.type!=='pointerup')return false;
 const rect=map.getBoundingClientRect(),point=lonLat({x:s.x+(e.clientX-rect.left-W/2)/k,y:s.y+(e.clientY-rect.top-H/2)/k});
 Object.assign(prefs.dests[pickPoint],{point,name:point[1].toFixed(4)+', '+point[0].toFixed(4),custom:true});
 setSimulation();endPicking();s.layerPanel=true;render();return true
}
function centreReach(){
 const points=layersData.reach.shapes.flat(2);
 if(!points.length)return;
 const xs=points.map(p=>p.x),ys=points.map(p=>p.y),minX=Math.min(...xs),minY=Math.min(...ys),maxX=Math.max(...xs),maxY=Math.max(...ys);
 s.layerPanel=false;
 const allowed=Math.min((W-(s.left&&W>900?380:55))/(maxX-minX||1),(H-120)/(maxY-minY||1));
 s.z=clamp(Math.floor(Math.log(allowed/setDefault())/Math.log(1.45)),-1,5);dimensions();
 s.x=(minX+maxX)/2-(s.left&&W>900?170/k:0);s.y=(minY+maxY)/2+40/k;
 if(k>allowed)toast('Large areas extend beyond this Midtown map.');
 render(true)
}
$('#right').addEventListener('change',e=>{
 const el=e.target,choice=el.dataset.choice,d=prefs.dests[+el.dataset.index];
 if(!choice)return;
 if(choice==='limit')prefs.limit=el.checked;
 else{
  if(choice==='dest'&&el.value!=='pin')Object.assign(d,presets[+el.value],{custom:false});
  if(choice==='minutes')d.minutes=+el.value;
  if(choice==='mode')d.mode=el.value;
  if(choice==='arrival')prefs.arrival=+el.value;
  setSimulation();
 }
 render();$('#right').querySelector('[data-choice="'+choice+'"]'+(d?'[data-index="'+el.dataset.index+'"]':''))?.focus({preventScroll:true})
});
function directory(t){
 const d=config[t],p=home()||s;
 modal.className='';modal.dataset.view='directory';
 const rows=d.items.map((o,i)=>({o,i,dist:len(o,p)*units})).sort((a,b)=>a.dist-b.dist);
 dialog(d.label,`<small>${d.src}</small><p>From ${home()?escapeHTML(p.addr):'map centre'} · Straight line</p><p>${d.gap}</p>`+rows.map(({o,i,dist})=>btn('point:'+t+':'+i,`<span class="fill"><b>${escapeHTML(o.name)}</b><small>${escapeHTML(o.status||o.address||retail[o.category]||'')}</small></span>${Math.round(dist/10)*10} m${ic('arrow',16)}`,'otherPoint')).join(''))
}
function featureAction(a,b){
 if(a==='share'){shareView();return true}
 if(a==='copyLink'){copyLink();return true}
 if(a==='shopFile'){saveShopData();return true}
 if(a==='reset'){if(location.hash)history.replaceState(null,'',location.pathname);shopVersion++;shopData={status:'Off',items:[]};prefs=newPrefs();endPicking();s.layers=[];initializeLayers();return false}
 if(a==='misses'){s.left='misses';s.focus=null;render();return true}
 if(a==='second'){if(prefs.dests.length>1)prefs.dests.pop();else prefs.dests.push({...presets[1],mode:'walking',minutes:20});setSimulation();render();return true}
 if(a==='pin'){s.layerPanel=false;pickPoint=+b;map.classList.add('picking');render();return true}
 if(a==='cancelPin'){endPicking();s.layerPanel=true;render();return true}
 if(a==='centreReach'){centreReach();return true}
 if(a==='simulate'){setSimulation();render();return true}
 if(a==='load'){if(b==='places'&&wantsShops())getShops();if(b!=='places'||wantsCity())requestLayer(b);return true}
 if(a==='directory'){directory(b);return true}
 if(a==='category'){
  const cats=prefs.categories;
  if(cats.includes(b)&&cats.length===1){toast('Select another category first, or turn off Nearby places.');return true}
  prefs.categories=cats.includes(b)?cats.filter(c=>c!==b):[...cats,b];if(wantsShops()&&['Off','Unavailable'].includes(shopData.status))getShops();render();return true
 }
 if(a==='outbound'){outbound();return true}
 if(a==='google'){googlePanel();return true}
 if(a==='lookup'){googleLookup(b);return true}
 if(['layers','editLayers','baseline','map','hide','centre','clear'].includes(a))endPicking();
 return false
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pickPoint>=0){endPicking();s.layerPanel=true;render()}});
function googlePanel(){
 if(!gateway)return;
 modal.className='mapFree';modal.dataset.view='google';
 dialog('Nearby businesses',`<p>Find businesses within ${radiusLabel()} of ${home()?home().addr:'the map centre'}. Choosing a category sends these coordinates and radius to Google through the configured service.</p><div class="options">${['supermarket','pharmacy','cafe'].map((t,i)=>btn('lookup:'+t,['Groceries','Pharmacies','Cafés'][i],'outline')).join('')}</div><div id="googleResults"></div><p>${ref('./privacy.html','Privacy and terms')}</p>`);
}
let googleSequence=0;
async function googleLookup(category){
 const slot=$('#googleResults'),id=++googleSequence;
 if(!gateway||!slot)return;
 slot.textContent='Checking Google Maps…';
 try{
  const data=await viaGateway('places',{category,point:lonLat(home()||s),radius:s.radius});
  if(id!==googleSequence||!slot.isConnected||!modal.open)return;
  slot.innerHTML='<div class="gmark" translate="no">Google Maps</div>'+ (data.places.map(p=>{
   const url=safeLink(p.googleMapsUri,'maps.google.com')||safeLink(p.googleMapsUri,'www.google.com');
   const notes=(p.attributions||[]).map(a=>{const name=escapeHTML(a.provider||'Provider');let dest;try{dest=new URL(a.providerUri)}catch{}return dest?.protocol==='https:'?ref(escapeHTML(dest.href),name):name}).join(' · ');
   return `<article><b>${escapeHTML(p.displayName?.text||'Place')}</b><p>${escapeHTML(p.formattedAddress||'Address unavailable')}</p>${url?ref(url,'Details in Google Maps'):''} ${notes}</article>`
  }).join('')||'No results returned.');
 }catch{slot.textContent='Google Places unavailable. No results shown.'}
}
modal.addEventListener('close',()=>{if(modal.dataset.view==='google'){googleSequence++;modal.innerHTML='';modal.className=''}});

