'use strict';
const letters=['A','B','C','D'],modes={walking:'Walk',cycling:'Bike',public_transport:'Transit',driving:'Drive'};
const extraKeys=['reach','places','flood','dev'],keys=[...extraKeys,...Object.keys(config)];
const presets=areas.slice(1,14).map(([name,x,y])=>({name,point:lonLat({x,y})}));
const newPrefs=()=>({dests:[{...presets[0],mode:'walking',minutes:20}],limit:false,arrival:9,engine:'street',direction:'arrival',date:torontoDate(Date.now()+86400000),time:'09:00',categories:['library','family'],schoolFilters:[],closest:false});
let prefs=newPrefs(),pickPoint=-1;
const layersData={},generation={};
const calendar='Next weekday · Toronto';
const timeSummary=()=>prefs.dests.map((d,i)=>(prefs.dests.length>1?letters[i]+' ':'')+(d.custom?'custom point':d.name)+' · '+modes[d.mode]+' '+d.minutes+' min').join(' / ');
// The parser recognises older POIs, but only these four categories are offered.
const placeTypes={library:'Libraries',family:'EarlyON',supermarket:retail.supermarket,pharmacy:retail.pharmacy};
const placeColors={library:'#08776c',family:'#36712f',supermarket:'#854473',pharmacy:'#41639c'};
const cityNotice='Contains information licensed under the Open Government Licence – Toronto.';
const trcaLicense='https://trca.ca/about/open-data-licence/';
const ttLink='https://docs.traveltime.com/api/reference/isochrones';
function setSimulation(){
 clearTimeout(healthTimer);generation.reach++;reachCache.clear();
 layersData.reach={status:'Simulated',date:sliceDate,shapes:prefs.dests.map(simulate),detail:'Illustrative areas · No route or timetable data'};
}
Object.assign(paths,{clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',build:'M3 21h18M5 21V4h9v17m0-12h5v12M8 8h3M8 12h3M8 16h3',book:'M4 20V4h5v16H4Zm8 0V4h3l5 15-4 1-4-16',family:'M3 12l9-9 9 9M5 11v10h14V11M12 17s-5-3-3-5q2-2 3 0 1-2 3 0 2 2-3 5Z'});
Object.assign(config,{
 reach:{label:'Directions',icon:'clock',color:'#5744c5',get short(){return 'Directions · '+stateText('reach')},get src(){return sourceInfo('reach')},gap:'Street estimates omit turn penalties, closures and traffic. Drive is 30 km/h with no traffic, plus 5 minutes to park. Bike adds 2 minutes to lock up. No arrival is guaranteed.',url:ttLink,link:'TravelTime assumptions'},
 places:{label:'Services & shops',icon:'pin',color:'#087d74',get short(){return 'Places · '+stateText('places')},get items(){return [...(layersData.places.items||[]),...shopData.items].filter(r=>prefs.categories.includes(r.category))},get src(){return sourceInfo('places')},gap:'Partial coverage. Check hours and services before visiting.',url:libs,link:'City library locations'},
 flood:{label:'River flooding',icon:'water',color:'#1464a4',get short(){return 'TRCA · '+stateText('flood')},get src(){return sourceInfo('flood')},gap:'Generalized river limits only. Unshaded land can flood. Excludes urban drainage, sewer backups and basement flooding. Verify with TRCA before relying on a boundary. No safety or insurance conclusion.',url:floodLink,link:'TRCA flood map'},
 dev:{label:'Development proposals',icon:'build',color:'#a65015',get short(){return 'Proposals · '+stateText('dev')},get items(){return planningPoints(home())},get src(){return sourceInfo('dev')},gap:'A proposal is not necessarily approved or built. Approval and file closure do not establish completion. Each file counts once. Distance uses the nearest mapped address in this window. The site boundary, other addresses and older proposals may be missing. Check the City file.',url:devLink,link:'City applications'}
});
function featureMeasure(h,t){
 const data=layersData[t],unknown=(name,note='No conclusion')=>({name,value:'Unknown',note});
 if(t!=='reach'&&!inWindow(h))return unknown('Out of coverage','Outside Midtown excerpt');
 if(t==='reach'){
  if(typeof travelZoneShown==='function'&&!travelZoneShown()){
   const rec=typeof workRoute==='function'&&directionsOn()?workRoute(h):null;
   if(!rec)return {name:'Checking streets',value:'…',note:'Street estimate'};
   if(rec.minutes==null)return {name:rec.label,value:'—',note:rec.label};
   const km=typeof formatKm==='function'?formatKm(rec.metres):'';
   return {name:commuteLine(true,rec,directions.mode).text,value:km||rec.minutes+' min',note:rec.label}
  }
  if(!data.shapes?.length)return unknown(stateText(t));
  const flags=outcomes(h);
  if(flags.includes(null))return unknown(flags.map((v,i)=>letters[i]+(v===null?' access unknown':v?' inside':' outside')).join(' / '),'Street extent or access gap');
  return {name:flags.map((v,i)=>letters[i]+(v?' inside':' outside')+' · '+prefs.dests[i].minutes+' min').join(' / '),value:flags.every(Boolean)?flags.length===1?'Inside':flags.length===2?'Both':'All':flags.some(Boolean)?flags.length===2?'One':flags.filter(Boolean).length+' of '+flags.length:'Outside',note:stateText(t)+' · '+(data.status==='Live'?prefs.date+' '+prefs.time+' Toronto':data.network?'Street estimate':'No routing')}
 }
 if(t==='flood'){
  if(quality(t,data)!=='Live')return unknown('TRCA · '+stateText(t),'No risk inference');
  const hits=data.shapes.filter(f=>inShape(h,f.parts));
  return {name:hits.length?'Within shading · '+[...new Set(hits.map(f=>f.source))].join(', '):'No mapped polygon · Exposure unknown',value:'Verify',note:'River only · Safety unknown'}
 }
 if(t==='places'&&wantsShops()&&!wantsCity()&&!shopBounds(h))return unknown('Out of coverage','Outside the shop excerpt');
 if(t==='dev'&&['Unavailable','Checking'].includes(data.status))return unknown(stateText(t),'Application coverage unknown');
 const near=nearbyPoints(h,t);
 if(!near.length){
  if(t==='places'&&wantsShops()&&!shopBounds(h))return unknown('Shops out of coverage','No selected City points nearby');
  if(t==='places'&&layerParts(t).some(p=>p.state==='Loading'))return unknown('Loading…',stateText(t));
  if(t==='places'&&layerParts(t).every(p=>p.state==='Unavailable'))return unknown('Unavailable','Partial coverage');
  return unknown(data.status==='Checking'?'Loading…':'None mapped within '+radiusLabel(h),stateText(t)+' · Partial coverage')
 }
 const {p,d}=near[0];
 return {p,name:p.name,value:d<25?'<25 m':Math.round(d/10)*10+' m',note:escapeHTML((Object.hasOwn(retail,p.category)?'OSM · '+quality('places',shopData):t==='places'&&wantsShops()&&!shopBounds(h)?'City only · Shops out of coverage':stateText(t))+' · '+(t==='dev'?planningFacts(p)+' · Proposal only':placeTypes[p.category])+' · '+near.length+' in range')}
}
function nearbyPoints(h,t){return (t==='dev'?planningPoints(h):config[t].items).filter(p=>!Object.hasOwn(retail,p.category)||shopBounds(h)).map(p=>({p,d:len(h,p)*units})).filter(o=>o.d<=radiusFor(h)).sort((a,b)=>a.d-b.d)}
function planningDetail(p,h,fromList=false){
 const line=(name,value)=>'<div><b>'+name+'</b> '+escapeHTML(value||'Unknown')+'</div>';
 const dates=line('Submitted',p.submitted)+line('Entered',p.entered)+line('Last edit',p.conflict?'Unverified':p.updated);
 const status=p.group?line('Status group',p.group)+line('Status description',p.status):line('Reported status',p.status);
 const viewer=p.id==='26268205NNY15OZ'?'<p class="warning">On 19 Dec 2026 the City viewer was reported to show 23 Nov and Open / Application Submitted. The GIS feed showed 24 Nov and Open / Under Review. The cause is unresolved. Check the file before relying on either.</p>':'';
 const addresses=p.addresses?.length>1?'<details><summary>All '+p.addresses.length+' mapped address rows</summary>'+p.addresses.map(a=>'<div>'+escapeHTML(a.name)+'</div>').join('')+'</details>':'';
 const nearest=h&&fileAt(p,h);
 const addressNote=h?(nearest.x===p.x&&nearest.y===p.y?'Nearest mapped address to this home':'Distance to this specific mapped address'):
  fromList?'Nearest mapped address to the map centre':'One representative address per file';
 return '<p>City file '+escapeHTML(p.id)+'</p><div class="sourceFields">'+status+dates+'</div>'+
  '<small>'+(p.addresses?'City GIS · Toronto calendar dates · '+addressNote:'Dated excerpt · Approximate coordinates · Other addresses may be missing')+'</small>'+addresses+
  (p.conflict?'<p class="warning">Reported edit '+escapeHTML(p.reported)+' conflicts with the timeline. Its freshness is unknown.</p>':'')+viewer+
  '<p>'+escapeHTML(p.description)+'</p>'+(p.url?ref(escapeHTML(p.url),'Open City viewer'):'')
}
function featureInfo(t,p,h){
 const d=config[t],r=layersData[t];
 let html=p?pointQuality(t,p):qualityCard(t);
 if(t==='reach'&&r.network)html+='<p>'+ref('./network.bin'+releaseTag,'Download street data')+'</p>';
 if(h&&!p)html+=`<p><b>${h.addr}</b> · ${escapeHTML(p?.name||measure(h,t).name)} · ${p?Math.round(len(p,h)*units)+' m straight line':measure(h,t).value}</p>`;
 if(p){
  html+=pointTrip(t,p,h);
  if(Object.hasOwn(retail,p.category)){const [lng,lat]=lonLat(p);html+=`<p>${retail[p.category]} · Check hours before visiting.</p>${ref('https://www.openstreetmap.org/?mlat='+lat+'&mlon='+lng+'#map=18/'+lat+'/'+lng,'Check location in OpenStreetMap')}`}
  else if(t==='dev')html+=planningDetail(p,h,directoryReturn?.t==='dev');
  else html+=`<p>${escapeHTML(placeTypes[p.category])} · ${escapeHTML(p.address||'Address unavailable')}</p>${p.languages?'<p>Listed languages · '+escapeHTML(p.languages)+'</p>':''}${p.url?ref(p.url,'Branch details'):p.category==='library'?ref(libs,'City libraries'):ref(families,'City EarlyON locations')}`;
 }
 if(t==='places'||t==='dev'){
  if((showExtras||!p)&&h&&inWindow(h)){
   const other=nearbyPoints(h,t).filter(row=>t==='dev'?row.p.id!==p?.id:row.p!==p);
   if(other.length)html+='<h3>Also within '+radiusLabel(h)+'</h3>'+other.map(({p,d:dist})=>btn('point:'+t+':'+(t==='dev'?layersData.dev.items.findIndex(o=>o.id===p.id):d.items.indexOf(p)),escapeHTML(p.name)+' · '+Math.round(dist)+' m','otherPoint')).join('');
  }

  if(t==='places'&&wantsShops()&&!p)html+='<p>'+shopSummary()+'. Twelve fixed OpenFreeMap tiles. Some names, locations and categories may be missing or outdated.</p>'+(shopData.items.length?btn('shopFile','Save adapted place data','link'):'');
  if(t==='dev')html+='<p>City files include open and closed applications. If the viewer opens on the search screen, enter the file number above. Some closed files may be absent. The source has conflicting dates. A recent check does not verify how current any status is. Live queries cover two years across the Midtown window. The feed separates status group from description. Dates are shown in Toronto time. The public viewer may differ. Each marker uses the file address nearest the selected home or, with no selection, the map centre. The saved GIS excerpt covers the same window at capture. If unavailable, the small emergency sample covers three wards. Zoom in or open the directory to see files hidden by other markers. GIS points are checked against City longitude and latitude. Only the emergency sample uses approximate coordinates.</p>';
 }
 if(t==='reach'&&typeof travelZoneShown==='function'&&!travelZoneShown())html+='<p>Directions follow mapped streets. Walk assumes 4.8 km/h. Bike assumes 14 km/h plus 2 minutes to lock up. Drive assumes 30 km/h with no traffic, plus 5 minutes to park. If a walking route is missing, its estimate is marked Mock.</p>';
 if(t==='reach'&&(typeof travelZoneShown!=='function'||travelZoneShown()))html+=`<p>Each colour shows one travel area. Dark violet marks where all selected areas overlap. The optional filter requires every active destination. A close miss is within 250 m of one boundary, with no other failure.</p><p>Simulation uses walking at 4.8, cycling at 14, transit at 18 or driving at 25 km/h, reduced by a variable distance factor. It ignores roads, schedules, barriers and traffic. Street estimates follow an adapted OpenStreetMap network. Costs reverse for arrival searches. About 41 m cells and access links up to 75 m can miss barriers and crossings. Homes beyond mapped street access are unknown and excluded from the travel filter and close misses. Connections, one-way rules and accessible paths may be incomplete. Times affect live searches only.</p><p>${gateway?'Live routing requires a configured service.':'TravelTime unavailable on this host. No private key is stored in this page.'} Mapbox outbound contours require a Mapbox map.</p>`;
 if(t==='flood')html+=`<p>Blue shading shows generalized river polygons. Solid lines are engineered and dashed lines estimated. Amber marks other annotations, including unmapped spills. Study dates vary. A dataset edit does not date a particular study. Boundaries are simplified and clipped.</p>`;
 return html+`<div class="warning spaced">${d.gap}</div><p>${referenceLinks(t)}</p>`
}
const opts=(items,value)=>Object.entries(items).map(([i,label])=>`<option value="${i}" ${String(value)===i?'selected':''}>${escapeHTML(label)}</option>`).join('');
function travelForm(){
 const data=layersData.reach,n=prefs.dests.length;
 const stops=prefs.dests.map((d,i)=>{
  const id=letters[i],modesList=opts(modes,d.mode);
  const places=opts({...presets.map(o=>o.name),...(d.custom?{pin:d.name}:{})},d.custom?'pin':presets.findIndex(p=>p.name===d.name));
  const durations=opts(Object.fromEntries([5,10,15,20,25,30,45,60].map(v=>[v,v+' min'])),d.minutes);
  return '<div class="travelStop"><div class="stopRow">'+(n>1?'<span class="letter c'+i+'">'+id+'</span>':'')+
   '<select aria-label="Destination '+id+'" data-choice="dest" data-index="'+i+'">'+places+'</select>'+
   btn('pin:'+i,ic('pin',17),'pickStop','Pick '+id+' on map')+(n>1?btn('removeDest:'+i,ic('close',16),'removeStop','Remove destination '+id):'')+'</div>'+
   '<div class="stopRow"><select aria-label="Mode '+id+'" data-choice="mode" data-index="'+i+'">'+modesList+'</select>'+
   '<select aria-label="Minutes '+id+'" data-choice="minutes" data-index="'+i+'">'+durations+'</select></div></div>'
 }).join('');
 const simulatedTransit=data?.status==='Simulated'&&prefs.dests.some(d=>d.mode==='public_transport');
 const label=n===1?'Only homes in this area':n===2?'Only homes in both areas':'Only homes in all areas';
 return stops+'<div class="stopActions">'+(n<letters.length?btn('second',ic('plus',15)+'Add location','link addStop','Add location'):'<small>4 locations</small>')+
 btn('centreReach',ic('locate',15)+'Fit areas','link','Fit areas')+'</div>'+
 '<label class="filterLine"><input type="checkbox" data-choice="limit" '+(simulatedTransit?'aria-describedby="transitAssumption" ':'')+(prefs.limit?'checked ':'')+(data?.shapes?.length?'':'disabled')+'> '+label+'</label>'+
 (simulatedTransit?'<small id="transitAssumption">Transit uses an illustrative speed model ('+speeds.public_transport+' km/h). No route or timetable. This filter can hide reachable homes.</small>':'')+travelFields(simulatedTransit)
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
// Shaded travel areas stay in the code. They draw only when `zone` is listed.
function travelZoneShown(){return typeof shownLayers==='undefined'||shownLayers.includes('zone')}
const reachColors=['#166abe','#8c39aa','#087568','#ac4d16'];
const buffers=[document.createElement('canvas'),document.createElement('canvas')];
function drawFeatures(){
 if(!over.width||!over.height)return;
 if(travelZoneShown()&&s.left!=='trip'){
  const r=layersData.reach;
  if(r.shapes.length>1){
   // Intersect every destination with the accumulated mask, including holes.
   const ctx=buffers.map(canvas=>{
    if(canvas.width!==over.width)canvas.width=over.width;if(canvas.height!==over.height)canvas.height=over.height;
    const dest=canvas.getContext('2d');dest.setTransform(dpr,0,0,dpr,0,0);return dest
   });
   r.shapes.forEach((shape,i)=>{
    const dest=ctx[i?1:0];dest.globalCompositeOperation='source-over';dest.clearRect(0,0,W,H);
    paintPolygon(dest,shape,'#39229c');
    if(i){ctx[0].globalCompositeOperation='destination-in';ctx[0].drawImage(buffers[1],0,0,W,H)}
   });
   C.save();C.globalAlpha=.32;C.drawImage(buffers[0],0,0,W,H);C.restore();
  }
  r.shapes.forEach((shape,i)=>paintPolygon(C,shape,reachColors[i]+'26',reachColors[i]));
 }
 const data=layersData.flood;
 if(!active('flood')||quality('flood',data)!=='Live')return;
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
function featurePins(put,grouped=new Set()){
 if(travelZoneShown()&&s.left!=='trip')prefs.dests.forEach((d,i)=>{
  const p=travelSpot(d),saved=spotFor('reach',p);
  const glyph=prefs.dests.length>1?letters[i]:ic('pin',17);
  put('travelPoint:'+i,glyph+(saved?'<span class="miniLock">'+ic('lock',12)+'</span>':''),
   (saved?'Locked · ':'')+(prefs.dests.length>1?letters[i]+' · ':'')+d.name+' · '+modes[d.mode]+' '+d.minutes+' min',
   cx(p.x),cy(p.y),'poi toPin c'+i+(saved?' lockedPin':''),20,18,true)
 });
 for(const t of ['places','dev']){
  if(!active(t))continue;
  const nearest=home()?measure(home(),t).p:null;
  const items=config[t].items;
  const isClosest=o=>t==='dev'?o.id===nearest?.id:o===nearest;
  const indices=items.map((_,i)=>i).sort((a,b)=>Number(isClosest(items[b]))-Number(isClosest(items[a])));
  // Local spacing replaces the first N visible rows. Crossing an edge
  // cannot evict an unrelated point on the other side of Midtown.
  const spacing=k<.16?85:k<.27?65:k<.5?44:32,shown=[];
  indices.forEach(i=>{
   const p=items[i];
   if(grouped.has(p)||shown.some(q=>len(p,q)*k<spacing))return;
   const icon=t==='dev'?'build':placeGlyph(p.category);
   if(put('point:'+t+':'+i,ic(icon,17),p.name+' · '+(t==='dev'?planningStatus(p)+' · '+stateText(t):placeTypes[p.category]+' · '+placeStatusLabel(quality(t,placeData(p.category)))),cx(p.x),cy(p.y),'poi symbol '+(t==='places'?'serviceIcon ':'')+icon+' '+(p.category||''),16,16,false,p))shown.push(p)
  })
 }
}
function mapKey(){
 if(s.left==='trip')return '';
 if(typeof directionBanner==='function'){const banner=directionBanner();if(banner)return banner}
 if(pickPoint>=0)return '<div class="comparebar">Tap map for '+letters[pickPoint]+btn('cancelPin','Cancel','link')+'</div>';
 let pieces=[];
 if(travelZoneShown()){
  pieces.push(...prefs.dests.map((d,i)=>`<span><i class="swatch c${i}"></i>${prefs.dests.length>1?letters[i]+' · ':''}${modes[d.mode]} ${d.minutes} min</span>`));
  if(layersData.reach.shapes?.length>1)pieces.push('<span><i class="swatch overlap"></i>'+(prefs.dests.length===2?'Both':'All')+'</span>');
  pieces.push('<strong>'+(layersData.reach.network?'Street · ':'')+stateText('reach')+(reachOn()?' · Filter on'+(missingReach()?' · '+missingReach()+' unknown':''):prefs.limit?' · Filter pending':'')+'</strong>');
 }
 if(!travelZoneShown()&&active('reach')&&typeof directionKey==='function'){const bit=directionKey();if(bit)pieces.push(bit)}
 if(active('flood'))pieces.push('<span><i class="swatch river"></i>TRCA · '+stateText('flood')+' · River only</span>');
 return pieces.length?btn('editLayers',pieces.join(''),'mapKey','Edit active layers'):''
}
function updateCredit(){
 const parts=[];
 if(active('flood')&&layersData.flood.status==='Live')parts.push(ref(trcaLicense,'TRCA'));
 if(active('reach')&&layersData.reach.status==='Live')parts.push(ref(ttCredit,'Location data analysis provided by TravelTime'));
 if(ordered().some(t=>layerReferences(t).has(license)))parts.push(ref(license,'City of Toronto'));
 $('#extendedCredit').innerHTML=parts.length?parts.join(' · ')+' · ':''
}
function endPicking(){pickPoint=-1;map.classList.remove('picking')}
function choosePoint(e){
 if(typeof takeDirectionPoint==='function'&&takeDirectionPoint(e))return true;
 if(pickPoint<0||e.type!=='pointerup')return false;
 const rect=map.getBoundingClientRect(),point=lonLat({x:s.x+(e.clientX-rect.left-W/2)/k,y:s.y+(e.clientY-rect.top-H/2)/k});
 Object.assign(prefs.dests[pickPoint],{point,name:point[1].toFixed(4)+', '+point[0].toFixed(4),custom:true});
 const index=pickPoint;setEstimate();endPicking();s.layerPanel=true;render();$('#right [data-choice=dest][data-index="'+index+'"]')?.focus();return true
}
$('#right').addEventListener('change',e=>{
 const el=e.target,choice=el.dataset.choice,d=prefs.dests[+el.dataset.index];
 if(!choice)return;
 if(choice==='limit'){prefs.limit=el.checked;rememberRestriction('limit')}
 else{
  if(choice==='dest'&&el.value!=='pin')Object.assign(d,presets[+el.value],{custom:false});
  if(choice==='minutes')d.minutes=+el.value;
  if(choice==='mode'){const wasCompatible=streetCompatible();d.mode=el.value;if(!wasCompatible&&streetCompatible()&&prefs.engine==='sim')toast('Still simulating. Choose Street estimate to use mapped paths.');if(!streetCompatible()&&prefs.engine==='street'){prefs.engine='sim';prefs.limit=false;toast('Street estimates only support walking and cycling. Simulation shown. Filter off.')}}
  if(prefs.engine==='live')prefs.limit=false;
  setEstimate();
 }
 render();$('#right').querySelector('[data-choice="'+choice+'"]'+(d?'[data-index="'+el.dataset.index+'"]':''))?.focus({preventScroll:true})
});
function directory(t){
 const d=config[t],p=(t==='bus'&&pickerHome())||home()||s;
 modal.className='';modal.dataset.layer=t;
 const rows=(t==='dev'?planningPoints(p):d.items).map((o,i)=>({o,i,dist:len(o,p)*units})).sort((a,b)=>a.dist-b.dist);
 if(t==='school'){
  const list=unknown=>rows.filter(({o})=>(schoolScope(o)==='unknown')===unknown).map(({o,i,dist})=>
   btn('point:school:'+i,'<span class="fill"><b>'+escapeHTML(o.name)+'</b><small>'+escapeHTML(schoolDescription(o)+' · '+(o.board||'Board unknown'))+'</small></span>'+Math.round(dist/10)*10+' m'+ic('arrow',16),'otherPoint')).join('');
  const maybe=list(true);
  dialog(d.label,'<small>'+escapeHTML(d.src)+'</small><p>From '+(home()?escapeHTML(p.addr):'map centre')+' · Straight line</p><p>'+d.gap+'</p><h3>'+escapeHTML(schoolFilterName()||'All locations')+'</h3>'+list(false)+(maybe?'<h3>? Unknown for selected filters</h3><small>Excluded from filtered distances.</small>'+maybe:''));
  modal.dataset.view='directory';return
 }
 if(t==='bus'){
  const origin=pickerHome()||home(),choice=origin&&chosenStops.get(origin.id);
  const about=origin?escapeHTML(origin.addr)+' · '+radiusLabel(origin)+' radius':'map centre';
  const hint=origin?'Select a stop for '+about+'.':'Open a stop to see details'+(paired()?' and choose a home.':'.');
  const stops=rows.map(({o,i,dist})=>{
   const current=choice===stopKey(o);
   const known=Number.isFinite(dist)&&(!origin||!outsideLayer('bus',origin)&&inWindow(o));
   const outside=known&&origin&&dist>radiusFor(origin);
   const distance=known?(dist<25?'&lt;25 m':'≈ '+Math.round(dist/10)*10+' m'):'Unknown';
   const meta=[o.code&&'#'+o.code,o.heads,current&&'Chosen',outside&&'Outside radius'].filter(Boolean).join(' · ');
   const details=btn('point:bus:'+i,'<span class="fill"><b>'+escapeHTML(o.name)+'</b><small>'+escapeHTML(meta)+'</small></span>'+
     '<span class="stopDistance">'+distance+'</span>'+ic('arrow',15),'otherPoint');
   if(!pickerHome())return details;
   const choose=current?'<strong class="chosenStop">Chosen</strong>':known&&!outside?btn('pickStop:'+i,'Choose','outline','Choose '+o.name+(o.code?' #'+o.code:'')+' for '+origin.addr+' · '+distance.replace('&lt;','under ')):'';
   return '<div class="stopOption">'+details+choose+'</div>'
  }).join('');
  const back=pickerHome()?'<div class="pickerToolbar">'+btn('compare','‹ Back to comparison','link')+
   (choice?btn('forgetStop','Clear stop','link','Clear stop for '+origin.addr):'')+'</div>':'';
  dialog(pickerHome()?'TTC stop · '+escapeHTML(origin.addr):d.label,back+'<small>'+escapeHTML(d.src)+'</small><p>'+hint+
   ' Approximate straight-line distances from '+(origin?'this home':'map centre')+'. Check route, direction and service with TTC.</p>'+
   (origin&&outsideLayer('bus',origin)?'<p class="warning">Home outside mapped coverage. Distances unknown.</p>':'')+
   (stops||'<p>'+escapeHTML(stateText('bus'))+' · No stops to choose yet.</p>'));
  modal.dataset.view='directory';return
 }
 dialog(d.label,`<small>${d.src}</small><p>From ${home()?escapeHTML(p.addr):'map centre'} · Straight line</p><p>${d.gap}</p>`+rows.map(({o,i,dist})=>btn('point:'+t+':'+i,`<span class="fill"><b>${escapeHTML(o.name)}</b><small>${escapeHTML(t==='dev'?planningStatus(o)+' · '+o.id:o.address||o.board||retail[o.category]||'')}</small></span>${Math.round(dist/10)*10} m${ic('arrow',16)}`,'otherPoint')).join(''));modal.dataset.view='directory'
}
function featureAction(a,b){
 if(a==='backDirectory'){restoreDirectory();return true}
 if(a==='share'){shareView();return true}
 if(a==='copyLink'){copyLink();return true}
 if(a==='shopFile'){saveShopData();return true}
 if(a==='reset'){if(location.hash)history.replaceState(null,'',location.pathname);shopVersion++;shopData={status:'Off',items:[]};prefs=newPrefs();endPicking();s.layers=[];sharedDates={};return false}
 if(a==='misses'){if(typeof showExtras!=='undefined'&&!showExtras)return true;s.left='misses';s.focus=null;render();return true}
 if(a==='second'||a==='removeDest'){
  const stops=prefs.dests;
  if(a==='second'&&stops.length<letters.length){
   const next=presets.find(p=>!stops.some(d=>p.name===d.name));
   stops.push({...next,mode:'walking',minutes:20})
  }else if(a==='removeDest'&&stops.length>1&&stops[+b])stops.splice(+b,1);
  else return true;
  if(prefs.engine==='live'&&stops.length>2){prefs.engine=streetCompatible()?'street':'sim';prefs.limit=false}
  setEstimate();render();
  const target=$('#right [data-choice=dest][data-index="'+(a==='second'?stops.length-1:Math.max(0,+b-1))+'"]');
  target?.focus();target?.scrollIntoView({block:'nearest'});announce(stops.length+' locations');return true
 }
 if(a==='pin'){s.layerPanel=false;pickPoint=+b;map.classList.add('picking');render();map.focus();announce('Pan with arrows and press Enter to place a pin. Escape cancels.');return true}
 if(a==='cancelPin'){endPicking();s.layerPanel=true;render();return true}
 if(a==='centreReach'){centreReach();return true}
 if(a==='timetable'){timetable(+b);return true}
 if(a==='network'){prefs.engine='street';setEstimate();render();return true}
 if(a==='simulate'){prefs.engine='sim';setEstimate();render();return true}
 if(a==='load'){if(!active(b))return true;if(b==='reach'){if(!secureGateway())return true;prefs.engine='live'}if(b==='places'&&wantsShops())getShops();if(b!=='places'||wantsCity())requestLayer(b);return true}
 if(a==='directory'){directory(b);return true}
 if(a==='category'){
  const cats=prefs.categories;
  if(cats.includes(b)&&cats.length===1){toast('Select another category first, or turn off Services & shops.');return true}
  prefs.categories=cats.includes(b)?cats.filter(c=>c!==b):[...cats,b];
  // Revealing an already bundled category needs no asynchronous refresh.
  const state=quality('places',placeData(b));
  if(citySelections().includes(b)&&(state==='Off'||!document.documentElement.dataset.localDrive&&!['Live','Loading'].includes(state)))requestLayer('places');
  if(wantsShops()&&['Off','Stale','Unavailable'].includes(quality('places',shopData)))getShops();
  render();drawerFocus('category:'+b);return true
 }
 if(['layers','editLayers','baseline','map','hide','centre','clear'].includes(a))endPicking();
 return false
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pickPoint>=0){endPicking();s.layerPanel=true;render()}});
