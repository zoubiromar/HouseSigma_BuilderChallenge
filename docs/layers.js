const project=(lng,lat)=>({x:((lng+180)/360*8192-2289)*4096,y:((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*4096-2988)*4096});
const fromData=list=>list.map(([lng,lat,name,id])=>({...project(lng,lat),name,id}));
const routeLink='https://www.ttc.ca/riding-the-ttc/stay-informed',schoolLink='https://www.tdsb.on.ca/Find-your/School/By-Address',floodLink='https://trca.ca/conservation/flood-risk-management/flood-plain-map-viewer/',careLink='https://open.toronto.ca/dataset/licensed-child-care-centres/',license='https://open.toronto.ca/open-data-licence/',osmLink='https://www.openstreetmap.org/copyright';
const ref=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;const shownLayers=['rail','bus','care','places','reach'],showExtras=false;
let checked='',careState='',floodDate='2026-09-21',checking=false,requestId=0,careDate='2026-12-18',carePoints=fromData(citySnapshot);
const train=geo.stations.filter(r=>r[3]==='subway').map(([x,y,name])=>({x,y,name:name+' station'}));
const parks=[[414,25,'Eglinton Park'],[2051,-1207,'Sherwood Park'],[1901,905,'June Rowlands Park'],[810,1301,'Oriole Park'],[3443,-2016,'Sunnybrook Park'],[4823,-1722,'Wilket Creek Park'],[-1165,335,'Memorial parkland'],[-424,879,'Kay Gardner Beltline'],[3890,250,'Trace Manes Park'],[5478,686,'Thorncliffe parkland'],[1600,-2711,'Lawrence parkland'],[-155,-939,'Lytton parkland']].map(([x,y,name])=>({x,y,name}));
const busStops=POINTS.buses.map(([x,y])=>({x,y,name:'Example bus stop'}));
const config={
 school:{label:'Schools',short:'Schools',icon:'school',color:'#b44750',get items(){return schools},hint:'Sample grades only',src:'Illustrative schools · 19 Dec 2026',gap:'Distance cannot establish school assignment or guarantee enrolment. Check the address, program and year with the relevant board.',url:schoolLink,link:'Find a school by address at TDSB'},
 rail:{label:'Subway',short:'Subway',icon:'rail',color:'#153e83',items:train,hint:'Station points only',src:'OpenStreetMap via OpenFreeMap · 14 Dec 2026',gap:'Station points only. Entrances, service, accessibility and walking routes can differ. Check TTC before travelling.',url:routeLink,link:'Check TTC service'},
 bus:{label:'Bus stops',short:'Bus',icon:'bus',color:'#066eb9',items:busStops,hint:'Sample stops',src:'Simulated stops · 19 Dec 2026',gap:'These examples highlight transit proximity. A real search needs current TTC stop and schedule data. No frequency or arrival estimate.',url:'https://open.toronto.ca/dataset/ttc-routes-and-schedules/',link:'TTC routes and schedules'},
 care:{label:'Child care',short:'Child care',icon:'care',color:'#c9660d',get items(){return carePoints},hint:'Locations only · City data',get src(){return 'City of Toronto · '+careDate},gap:'Partial Midtown coverage. The City lists licensed centres. Verify ages, vacancies and waiting lists directly with the centre.',url:'https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/',link:'Check Toronto child care options'},
 park:{label:'Parks',short:'Parks',icon:'park',color:'#25804d',items:parks,hint:'Sample park centres',src:'Illustrative points on OSM parks · 19 Dec 2026',gap:'Selected illustrative park centres only. Access, opening hours and walking distance to an entrance may differ.',url:'https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/parks-gardens-beaches/',link:'Toronto parks and gardens'},
};
const keyIcon=(t,size=18)=>`<span class="keyIcon${t==='bus'?' busKey':''}" style="--color:${config[t].color}">${ic(config[t].icon,size)}</span>`;
const ordered=()=>['school','care','rail','bus','dev','places','flood','reach'].filter(t=>shownLayers.includes(t)&&active(t));
function covered(h,t){return t==='care'?h.x> -1194&&h.x<5143&&h.y> -2502&&h.y<1494:h.x> -3850&&h.x<5310&&h.y> -3160&&h.y<2080}
function measure(h,t){return isFamily(t)?familyResult(h,t):featureMeasure(h,t)}
function rangePicker(){
 if(!showExtras)return '';
 const common=paired()?picks.map(i=>radiusFor(homes[i])):[radiusFor(home())];
 const title=paired()?'Radius for both':'Nearby radius';
 const disabled=prefs.closest?'':' disabled';
 const buttons=[400,800,1500].map(n=>{
  const on=common.every(v=>v===n);
  return btn('radius:'+n,formatRadius(n),on?'chosen':'',title+' · '+formatRadius(n),'aria-pressed="'+on+'"'+disabled)
 }).join('');
 return '<div class="radiusHead"><b>'+title+'</b><div class="range">'+buttons+'</div></div>'+
  (paired()?'<div class="individualRadii">'+picks.map((id,i)=>{
   const h=homes[id];
   return '<label class="'+pairStyle(i)+'">'+homeNumber(i)+'<input type="number" inputmode="numeric" id="editRadius'+id+'" data-home-radius="'+id+'" aria-label="Radius for '+escapeHTML(h.addr)+' in metres" min="'+radiusMin+'" max="'+radiusMax+'" step="1" value="'+radiusFor(h)+'"'+disabled+'> m</label>'
  }).join('')+'</div>':'')
}
// One drawer controls all the visible map layers. Expansion is independent
// of selection, and a partial group has a real mixed checkbox state.
const drawerOrder=['school','care','transit','dev','places','flood','reach'].filter(t=>t==='transit'?shownLayers.includes('rail')||shownLayers.includes('bus'):shownLayers.includes(t));
const drawerTitles={school:'School locations',care:'Child care',transit:'Transit',park:'Parks & recreation',dev:'Development proposals',places:'Services & shops',flood:'River flooding',reach:'Directions'};
let expandedLayer='';
function closestSwitch(compact=false){
 if(!showExtras)return '';
 const text=compact?'Closest places':'Show closest places';
 const hint=!compact&&!prefs.closest?'<small>Turn on to edit</small>':'';
 return btn('closest','<span>'+text+'</span>'+hint+'<span class="switch" aria-hidden="true"></span>',compact?'nearestToggle miniToggle':'nearestToggle','Show closest places, distances and editable radius','role="switch" aria-checked="'+!!prefs.closest+'"')
}
function drawerCheck(action,label,on,partial=false){
 return btn(action,'<span class="boxCheck">'+(partial?ic('minus',14):on?ic('check',15):'')+'</span>','drawerCheck',label,'role="checkbox" aria-checked="'+(partial?'mixed':on)+'"')
}
// Keep detailed feed labels, dates and mixed-source breakdowns in Sources & dates.
function nearbyState(t){
 if(t==='reach')return directionsOn()?'On':'Off';
 const parts=layerParts(t);
 if(parts.some(p=>p.state==='Loading'))return 'Loading…';
 if(parts.some(p=>p.data.failed))return 'Refresh unavailable';
 if(parts.some(p=>p.state==='Unavailable'))return parts.length===1?'Unavailable':'Some unavailable';
 if(parts.some(p=>p.state==='Stale'))return 'Check dates';
 if(parts.some(p=>p.state==='Simulated'))return parts.length===1?'Simulated':'Some simulated';
 if(parts.length&&parts.every(p=>p.state==='Live'))return 'Live';
 return 'On'
}
function nearbyBadge(t){
 const label=nearbyState(t);
 if(label==='On')return '';
 return statePill(label,/unavailable|check dates/i.test(label)?'failed':label)
}
function locationTools(t){
 const d=config[t],n=d.items?.length;
 return '<div class="locationTools">'+(n?btn('directory:'+t,'Browse '+n,'link'):'')+refreshButton(t)+btn('info:'+t,'Sources & dates','link',d.label+' sources and dates')+'</div>'
}
function groupItem(t){
 const on=active(t),d=config[t];
 return '<div class="subType"><button data-act="toggle:'+t+'" aria-label="'+d.label+'" class="subToggle" role="switch" aria-checked="'+on+'">'+symbolForLayer(t)+'<span>'+d.label+'</span>'+(on?nearbyBadge(t):'')+'<span class="switch"></span></button>'+
 (on?locationTools(t):'')+'</div>'
}
function schoolControls(){
 const group=(label,choices)=>'<fieldset><legend>'+label+'</legend><div>'+choices.map(f=>{
  const on=active('school')&&prefs.schoolFilters?.includes(f);
  return btn('schoolFilter:'+f,(on?ic('check',14):'')+f,'schoolOption',f,'aria-pressed="'+!!on+'"')
 }).join('')+'</div></fieldset>';
 const selected=active('school')&&schoolFilterName();
 return '<div id="schoolOptions">'+group('Level',schoolFields.slice(0,2))+group('School system',schoolFields.slice(2))+
 '<div class="between"><span role="status">'+(!active('school')?'Choose a type':layersData.school.status==='Checking'?'Loading…':selected?schoolCounts():'All school types')+'</span>'+
 btn('schoolFilter:clear','Select all','link','Select all school types')+'</div></div>'
}
const publicLayerNote='Prototype layer · public data';
const isPublicLayer=t=>t==='care'||t==='places';
function layerBody(t){
 const on=active(t);
 if(t==='transit')return groupItem('rail')+groupItem('bus')+'<small>Choose a stop to measure. City data includes platforms.</small>';
 if(t==='school')return schoolControls()+(on?locationTools(t):btn('info:'+t,'Sources & dates','link'));
 if(t==='places')return '<div class="serviceTypes">'+Object.entries(placeTypes).map(([k,v])=>{
  const chosen=on&&prefs.categories.includes(k);
  return btn('category:'+k,legendSymbol(placeGlyph(k),placeColors[k])+v+(chosen?ic('check',13):''),'typeChip',v,'aria-pressed="'+chosen+'"')
 }).join('')+'</div>'+(on?locationTools(t):'');
 if(t==='reach')return typeof travelZoneShown==='function'&&travelZoneShown()?travelForm():(typeof directionsForm==='function'?directionsForm():travelForm());
 const hint={care:'Check spaces with the centre.',park:'Facility points. Entrances may differ.',dev:'Proposals may never be approved or built.',flood:'River flooding only. Unshaded homes can flood.'}[t];
 return (hint?'<small>'+hint+'</small>':'')+(on?locationTools(t):btn('info:'+t,'Sources & dates','link',config[t].label+' sources and dates'))
}
function drawerRow(t){
 const isTransit=t==='transit',count=Number(active('rail'))+Number(active('bus'));
 const on=isTransit?!!count:active(t),open=expandedLayer===t;
 const partial=isTransit?count===1:t==='school'&&on&&!!schoolFilterName();
 const note=on&&(isTransit?(count===2?'Subway & TTC stops':config[active('rail')?'rail':'bus'].label):t==='school'?schoolFilterName():t==='places'?prefs.categories.length+' selected':t==='reach'&&typeof directionNote==='function'?directionNote():'');
 const subtitle=isPublicLayer(t)?publicLayerNote:note;
 const title=drawerTitles[t],desc=subtitle?'<span class="drawerNote">'+escapeHTML(subtitle)+'</span>':'';
 const trigger=t==='school'?'schoolExpand':'expand:'+t;
 const summary=on?nearbyBadge(t):'';
 const description=on?' aria-describedby="status-'+t+'"':'';
 const icon=isTransit?symbolForLayer('rail')+symbolForLayer('bus'):symbolForLayer(t);
 const label=isTransit?'Select all transit':t==='school'?'Select all school locations':title;
 return '<section class="drawerRow '+(open?'expanded ':'')+(on?'enabled':'')+'" data-layer="'+t+'">'+
 '<div class="drawerHeading">'+btn(trigger,'<span class="drawerIcon">'+icon+'</span><span class="drawerText"><strong>'+title+'</strong>'+desc+'</span>'+summary+'<span class="chev">'+ic('arrow',15)+'</span>','drawerExpand',t==='school'?'School filters':title+' options','aria-expanded="'+open+'" aria-controls="options-'+t+'"'+description)+
 drawerCheck(isTransit?'transitAll':'toggle:'+t,label,on,partial)+'</div>'+
 (on?'<span class="sr" id="status-'+t+'">'+escapeHTML(nearbyState(t))+'</span>':'')+
 '<div class="drawerBody" id="options-'+t+'"'+(open?'':' hidden')+'>'+layerBody(t)+'</div></section>'
}
function layerPanel(){
 const groupCount=ordered().length; // Count Subway and TTC stops separately, as in the legend.
 const title=backToCompare?'Nearby · Compare':'Nearby';
 return '<section class="panel layersPanel drawer" aria-label="'+title+'"><div class="drawerTop"><h2>'+title+'</h2>'+
 (groupCount?btn('off','Clear all','link','Turn all off'):'')+closeBtn('layers')+'</div>'+
 '<div class="scroll">'+reviewSelections()+(showExtras?'<div class="radiusBox">'+closestSwitch()+rangePicker()+'</div>':'')+'<div class="layerList">'+drawerOrder.map(drawerRow).join('')+'</div></div>'+
 '<div class="drawerBottom">'+'<div>'+btn('sources',ic('info',15)+'Sources & dates','link')+
 (document.documentElement.dataset.localDrive?'<small class="offlineNote">Using saved data</small>':'')+'</div>'+
 btn('layers',backToCompare?'Back to comparison':'Done'+(groupCount?' ('+groupCount+')':''),'primary')+'</div></section>'
}
function setLayer(t,on){
 if(!shownLayers.includes(t)){if(!on)s.layers=s.layers.filter(k=>k!==t);return}
 if(on===active(t))return;
 s.layers=on?[...s.layers,t]:s.layers.filter(k=>k!==t);
 toggleFeatures('toggle',t)
}
function drawerFocus(action,scroll=false){
 const el=$('#right '+actSelector(action));
 el?.focus({preventScroll:true});
 const body=el?.closest('.drawerRow');
 if(scroll&&body){
  const list=body.closest('.scroll'),top=body.getBoundingClientRect().top-list.getBoundingClientRect().top;
  const overflow=top+body.offsetHeight-list.clientHeight;
  if(top<0||overflow>0)list.scrollTop+=Math.min(top,overflow+4)
 }
}
function drawerAction(a,b,button){
 if(a==='toggle'&&button?.closest('.quickLayers')){
  if(!shownLayers.includes(b))return true;
  setLayer(b,true);s.layerPanel=true;expandedLayer=b;render();drawerFocus('expand:'+b,true);return true
 }
 if(a==='closest'){
  if(!showExtras)return true;
  prefs.closest=!prefs.closest;
  const pos=$('.detail')?.scrollTop;
  render();
  if(pos&&$('.detail'))$('.detail').scrollTop=pos;
  if(prefs.closest){if(!s.layerPanel&&(reading()||paired()))frameHomes();else refitAfterLayers=true}
  if(prefs.closest&&!mapHomes().length)toast('Select a home to see distances.');
  else if(prefs.closest&&!hasPoints())toast('Choose a place layer to see distances.');
  drawerFocus('closest');
  announce(prefs.closest?(mapHomes().length?'Radius editing on. Select a line for highlights.':'Select a home to show closest places.'):'Nearby rings and lines hidden. Saved radii unchanged.');
  return true
 }
 if(a==='expand'||a==='schoolExpand'){
  const t=a==='schoolExpand'?'school':b;
  expandedLayer=expandedLayer===t?'':t;
  if(expandedLayer==='reach'&&!active('reach'))setLayer('reach',true);
  render();drawerFocus(button.dataset.act,!!expandedLayer);return true
 }
 if(a==='schoolFilter'){
  const before=active('school')?prefs.schoolFilters||[]:[];
  prefs.schoolFilters=b==='clear'?[]:before.includes(b)?before.filter(f=>f!==b):validSchoolFilters([...before,b]);
  setLayer('school',true);render();drawerFocus(button.dataset.act);
  announce((schoolFilterName()||'All schools')+'. '+schoolCounts());return true
 }
 if(a==='transitAll'){
  const on=!active('rail')||!active('bus');
  setLayer('rail',on);setLayer('bus',on);render();drawerFocus(a);return true
 }
 if(a==='category'&&!Object.hasOwn(placeTypes,b))return true;
 if(a==='category'&&!active('places')){
  prefs.categories=[b];setLayer('places',true);render();drawerFocus(button.dataset.act);return true
 }
 if(a==='off'){expandedLayer='';prefs.closest=false}
 if(a==='reset')expandedLayer='';
 if(a==='toggle'&&button?.closest('.drawer')){
  let on=!active(b);
  if(b==='school'){
   if(schoolFilterName())on=true;
   prefs.schoolFilters=[]
  }
  if(b==='reach'||b==='places')expandedLayer=on?b:expandedLayer===b?'':expandedLayer;
  setLayer(b,on);render();drawerFocus(button.dataset.act,on&&expandedLayer===b);return true
 }
 return false
}
function near(h,t){
 const d=measure(h,t),out=outsideLayer(t,h);
 const category=t==='places'&&d.p?d.p.category:null;
 const status=out?'Out of coverage':nearbyState(t);
 const note=t==='places'&&wantsShops()&&!shopBounds(h)&&!out?'Shops out of coverage':'';
 const meta=[category&&placeTypes[category],note,t==='care'&&d.p?.match===false?'Check the address':''].filter(Boolean).join(' · ');
 const badge=out?statePill(status):nearbyBadge(t);
 const icon=category?legendSymbol(placeGlyph(category),placeColors[category]):symbolForLayer(t);
 return btn('result:'+t,icon+'<span class="fill"><strong>'+config[t].label+'</strong> '+badge+
  '<small class="nearPlace">'+escapeHTML(d.name)+'</small>'+(meta?'<small class="nearMeta">'+escapeHTML(meta)+'</small>':'')+'</span><span class="dist">'+escapeHTML(d.value)+'</span>'+ic('arrow',14),
  '',[config[t].label,status,d.name,meta,d.value].filter(Boolean).join(' · '))
}
let picks=[];
function pickButton(h,listed=false){
 const selected=picks.includes(h.id);
 const label=selected?'Remove from compare':paired()?'Replace a home':'+ Add to compare';
 return (selected?'<span class="addedState">✓ Added to compare</span>':'')+btn('pick:'+h.id,label,
  (listed||selected?'link':'outline fill')+(selected?' removePick':''),
  (selected?'Remove from compare · '+h.addr:label+' · '+h.addr))
}
function nearPanel(h){
 const list=ordered().filter(t=>t!=='reach'||travelZoneShown());
 const enabled=list.length;
 const heading=enabled?'Nearby'+(hasPoints()?' · '+radiusLabel(h):''):'Nearby';
 const guide=hasPoints()?'<div class="nearGuide"><small>Direct distances · Limited coverage</small>'+btn('distances','Distances','link','Distances and travel times')+'</div>':'';
 const actions=btn('layers',ic('layers',16)+(enabled?'Edit':'Show places'),'link','Choose what to show nearby');
 const notes=(active('school')?'<small>'+(schoolFilterName()?schoolFilterName()+' · ':'')+'Assignment and enrolment unconfirmed.</small>':'')+
  (active('flood')?'<div class="warning">River mapping only. No safety conclusion. '+ref(floodLink,'TRCA map')+'</div>':'');
 const add=picks.length===1&&picks[0]===h.id;
 const copyFacts=kind=>showExtras?btn('facts','View &amp; copy nearby summary',kind):'';
 const next=paired()?btn('compare','View comparison (2)','outline fill'):add?btn('chooseHomes','Choose second home','outline fill'):copyFacts('outline fill');
 const progress=!picks.length?'':'<div class="cardCompareProgress">'+'Compare homes '+comparingLabel()+(picks.length===1?'<span>'+escapeHTML(homes[picks[0]].addr)+'</span>':'')+'</div>';
 return '<div class="line near"><div class="between"><h3>'+heading+'</h3>'+actions+'</div>'+lockSection(h)+guide+list.map(t=>near(h,t)).join('')+notes+
  (add||paired()?copyFacts('link'):'')+'</div><div class="line quick">'+progress+'<div class="compareBtns">'+(picks.includes(h.id)?'<div class="addedActions">'+pickButton(h)+'</div>':pickButton(h))+next+'</div></div>'
}
// Keep the same button grid when opening the editor. Only move it sideways
// if it would intersect the panel. Changing the inset never changes its height.
function positionDrawerTools(panel){
 const tools=$('#tools');
 if(panel&&W>=900){
  const box=panel.getBoundingClientRect();
  if(box.bottom+12>tools.getBoundingClientRect().top){
   tools.style.setProperty('--drawer-inset',Math.ceil(main.getBoundingClientRect().right-box.left+12)+'px');
   return
  }
 }
 tools.style.removeProperty('--drawer-inset')
}
// A trip hides the full key. Keep one source cue beside its map controls.
function tripLayerKey(){
 const layers=ordered().filter(t=>t!=='reach');
 if(!layers.length)return '';
 const parts=layers.flatMap(layerParts),status=provenance(parts);
 const title=layers.length===1?config[layers[0]].label:layers.length+' nearby layers';
 const failed=parts.some(p=>p.data.failed||p.state==='Unavailable');
 const saved=parts.some(p=>['Stale','Snapshot'].includes(p.state));
 const label=failed&&status!=='Partially live'?(saved?'Refresh failed · saved data':'Some data unavailable'):
  ({Snapshot:'Saved data',Stale:'Check dates',Mixed:'Mixed sources',Off:'Unavailable'})[status]||status;
 return btn('sources','<b>'+escapeHTML(title)+'</b><span>'+escapeHTML(label)+'</span>','tripLayerKey',title+' · '+label+' · Sources & dates')
}
function controls(){
 const r=$('#right'),l=$('#legend');main.classList.toggle('pairOn',paired());
 if(schoolSpot&&(!active('school')||layersData.school.status!=='Checking'&&!config.school.items.some(p=>spotKey('school',p)===spotKey('school',schoolSpot))))schoolSpot=null;main.classList.toggle('detailOpen',!!s.left);main.classList.toggle('layersOpen',s.layerPanel);
 if(baseline){main.classList.remove('reading','noLayers','measuring','wideRadius','compactTools');positionDrawerTools(null);$('#sourceTray').innerHTML='';$('#extendedCredit').innerHTML='';r.innerHTML=btn('baseline','Show improvement','floating');l.innerHTML='';return}
 lineGroups=mapHomes().map(h=>({h,number:paired()?picks.indexOf(h.id):-1,rows:[...lineRows(h),...lockedRows(h)]}));
 const scroll=r.querySelector('.scroll')?.scrollTop||0,distances=r.querySelector('.closestList');
 const listScroll=distances&&[distances.scrollLeft,distances.scrollTop];
 main.classList.toggle('reading',reading());
 const layerCount=ordered().length;
 main.classList.toggle('noLayers',!layerCount);
 const tightTransit=!s.layerPanel&&active('rail')&&active('bus')&&H<670;
 main.classList.toggle('compactTools',reading()||paired()||layerCount>3||tightTransit||!!schoolSpot||!!spotLocks.size);
 main.classList.toggle('measuring',prefs.closest&&hasPoints()&&(reading()||paired()));
 main.classList.toggle('wideRadius',prefs.closest&&mapHomes().some(h=>radiusFor(h)>=1300));
 if(editingRadii&&s.layerPanel&&paired()){
  for(const button of r.querySelectorAll('.range [data-act^="radius:"]')){
   const on=picks.every(id=>radiusFor(homes[id])===Number(button.dataset.act.split(':')[1]));
   button.classList.toggle('chosen',on);button.setAttribute('aria-pressed',String(on))
  }
 }else r.innerHTML=s.layerPanel?layerPanel():s.left==='trip'?tripLayerKey():pickPoint>=0?'':overview();
 if(r.querySelector('.scroll'))r.querySelector('.scroll').scrollTop=scroll;
 if(listScroll)r.querySelector('.closestList')?.scrollTo(...listScroll);
 l.innerHTML=compareDock()+mapKey();
 updateCredit();
 if(s.layerPanel&&W<=899)$('#left').style.display='none';else $('#left').style.display='';
 positionDrawerTools(s.layerPanel&&r.querySelector('.drawer'));
}
function drawContext(blocked){
 if(baseline)return;C.save();
 drawFeatures();drawSchoolZone(blocked);
 if(active('rail')&&layersData.rail.status==='Snapshot'){for(let route of [[[290,-4700],[625,-2419],[783,-1428],[989,108],[1108,1245],[1443,2532],[1741,3341],[1933,4014],[2190,4745]],[[-3810,-3467],[-3572,-2199],[-3238,-984],[-2937,-136],[-2510,1077],[-571,2912]]]){
 C.beginPath();route.forEach(([a,b],i)=>i?C.lineTo(cx(a),cy(b)):C.moveTo(cx(a),cy(b)));C.lineWidth=6;C.strokeStyle='white';C.stroke();C.lineWidth=3.25;C.strokeStyle=config.rail.color;C.stroke()}}
 drawConnections(blocked);
 C.restore()
}
function poi(put,putTransit){
 if(baseline)return;
 const grouped=putPlaceGroups(put);
 function transit(t){
  if(!active(t))return;
  const nearest=home()?measure(home(),t).p:null,items=config[t].items;
  const show=(p,i)=>!grouped.has(p)&&putTransit(t,p,'point:'+t+':'+i,p===nearest);
  // Give a chosen stop or nearest station first pick of the space, keeping source indices for details.
  if(nearest)show(nearest,items.indexOf(nearest));
  items.forEach((p,i)=>{if(p!==nearest)show(p,i)})
 }
 // Reserve station symbols ahead of lower-priority, denser layers.
 transit('rail');
 featurePins(put,grouped);
 if(active('care')){
  const d=config.care;
  const icon='<span style="display:inline-flex">'+ic(d.icon,17)+'</span>',status=placeStatusLabel(stateText('care'));
  d.items.forEach((p,i)=>!grouped.has(p)&&put('point:care:'+i,icon,p.name+' · '+d.label+' · '+status,cx(p.x),cy(p.y),
   'poi poi-care'+(p.match===false?' mismatch':''),16,16,false,p))
 }
 transit('bus')
}
function checkState(){
 try{let a=JSON.parse(sessionStorage.getItem('hs-nearby-2'));if(a&&(a.epoch||'0')===visitEpoch&&a.s&&a.s.layers.every(t=>keys.includes(t))&&a.s.watch.every(i=>homes[i])&&Array.isArray(a.picks)&&a.picks.every(i=>homes[i])){s=a.s;s.layers=s.layers.filter(t=>t!=='park'&&t!=='reach'&&shownLayers.includes(t));if(!showExtras&&s.left==='misses')s.left='list';picks=a.picks;s.radii=pickedRadii(s.radii,ownsRadius(s.focus)?[...picks,s.focus]:picks);restorePrefs(a.prefs);if(!showExtras)prefs.closest=false;sharedDates=validDates(a.sharedDates);commitQuery(areas.some(([name])=>name===a.q)||homes.some(h=>h.addr===a.q)?a.q:'');if(showExtras)queueSelections(a.selections)}}catch{}
}
function persist(){
 // Rehearsal links seed a fictional watch list. Never save that seed over
 // a visitor's tab-specific Nearby annotations. Shared demo state is in session.js.
 if(baseline||new URLSearchParams(location.search).has('demo'))return;
 try{
  sessionStorage.setItem('hs-nearby-2',JSON.stringify({epoch:visitEpoch,s,picks,prefs,sharedDates,q:appliedQuery,selections:selectionRefs()}));
  storageWarning=false
 }catch{
  if(!storageWarning)toast('Changes may be lost on reload. Tab storage is unavailable.');
  storageWarning=true
 }
}
const enhanced={detail:nearPanel,points:poi,render:controls,overlay:drawContext,persist};


