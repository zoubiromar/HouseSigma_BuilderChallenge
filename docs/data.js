const trcaService='https://services1.arcgis.com/d0ZCwU7eGKVeNiEE/arcgis/rest/services/Floodline_TRCA_Polygon/FeatureServer/1';
const cityService='https://gis.toronto.ca/arcgis/rest/services/cot_geospatial22/MapServer/1';
const extent='?where=1%3D1&geometry=-79.422%2C43.696%2C-79.354%2C43.727&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects';
const mappedCare=cityService+'/query'+extent+'&outFields=LOC_ID,NAME&outSR=4326&resultRecordCount=250&f=geojson';
let floodState='',checkTime='',checkedGIS=0;
let factText='';
// Use full names for assistive technology, hover descriptions and copied text.
function listingSpecs(h,plain=false){
 const facts=[
  ['bed',h.beds,'bedroom'],
  ['bathtub',h.bath,'bathroom'],
  ['car',h.parking,'parking space'],
  ['floorArea',h.sf,'square foot']
 ];
 const items=facts.map(([icon,value,unit])=>{
  const area=icon==='floorArea',known=Number.isFinite(value);
  const amount=known?value.toLocaleString('en-CA'):'—';
  const name=value===1?unit:area?'square feet':unit+'s';
  const label=known?amount+' '+name:name+' unknown';
  if(plain)return label;
  return '<span role="img" aria-label="'+label+'" title="'+label+'">'+ic(icon,20)+amount+(area?' sq ft':'')+'</span>'
 });
 return plain?items.join(' · '):'<div class="specs">'+items.join('')+'</div>'
}
function cardInfo(t,p,h){return isFamily(t)?familyCard(t,p,h):featureInfo(t,p,h)}
// Keep identities, not indexes, across asynchronous source checks.
let placeSelection=null;
function showPlaceGroup(members){
 if(!members?.length)return;
 placeSelection={keys:new Set(members.map(m=>m.key)),current:null};
 directoryReturn=null;
 refreshPlaceGroup()
}
function refreshPlaceGroup(){
 const records=placeRows().filter(row=>placeSelection?.keys.has(row.key));
 const h=home(),isMissing=records.length<placeSelection.keys.size;
 const note=h?'Direct distances from '+escapeHTML(h.addr)+'.':'Select a home to see distances.';
 const list=records.map(({p,t,i,label,icon,color})=>{
  const status=placeStatusLabel(t==='places'?quality(t,placeData(p.category)):stateText(t));
  const metres=h?Math.round(len(h,p)*units/10)*10:0;
  const distance=h?'<span class="placeDist">'+(metres<10?'&lt;10 m':'≈ '+metres+' m')+'</span>':'';
  return btn('point:'+t+':'+i,legendSymbol(icon,color,t==='bus'?'busKey':'')+
   '<span class="fill"><b>'+escapeHTML(p.name)+'</b><small>'+escapeHTML(label+(p.code?' · #'+p.code:'')+' · '+status)+'</small></span>'+
   distance+ic('arrow',15),'otherPoint')
 }).join('');
 modal.className='placeGroupDialog';
 dialog('Places nearby','<small>Grouped on the map. Addresses may differ. '+note+'</small>'+
  (isMissing?'<p role="status">Some places changed. Check the updated map.</p>':'')+'<div class="placeGroupList">'+list+'</div>');
 modal.dataset.view='placeGroup'
}
function returnToPlaceGroup(){
 const prior=placeSelection.current;
 refreshPlaceGroup();
 const row=placeRows().find(row=>row.key===prior);
 if(row)modal.querySelector(actSelector('point:'+row.t+':'+row.i))?.focus()
}
let modalContext;function showInfo(t,p=null,h=home()){
 if(p&&!h&&originHomes().length===1)h=originHomes()[0];
 if(!modal.open||!['placeGroup',t].includes(modal.dataset.view))placeSelection=null;
 if(placeSelection&&p)placeSelection.current=t+':'+rowIdentity(t,p)+':'+(p.code||'');
 modalContext={p,h};
 modal.className=t==='school'&&p?'schoolPlace'+(cx(p.x)>W/2?' dockLeft':''):'';const back=placeSelection?btn('backPlaces','‹ Back to nearby places','link backDir'):directoryReturn?.t===t?btn('backDirectory','‹ Back to Browse','link backDir'):'';
 const prototype=isPublicLayer(t)?'<small class="layerSourceNote">'+publicLayerNote+'</small>':'';
 dialog(p?escapeHTML(p.name):config[t].label+' · Sources & dates',back+prototype+pointActions(t,p)+cardInfo(t,p,h));modal.dataset.view=t;
 if(t==='school'&&p&&active(t)&&schoolSpot!==p){schoolSpot=p;render()}
 if(p&&h)showPointTrip(t)
}
function compareHeader(h,withButton=true){return `<div>${photo(h,'comparepic')+'</div>'}<h3 class="pairHead">${homeNumber(picks.indexOf(h.id))}${h.addr}</h3>${typeof showExtras!=='undefined'&&!showExtras?'':'<small class="comparisonRadius">'+radiusLabel(h)+' radius</small>'}${missLabel(h)}<b>${money(h.price)}${h.mode==='lease'?' /mo':''}</b>${listingSpecs(h)}${withButton?btn('view:'+h.id,'View on map','link'):''}</div>`}
function comparedTravel(h){
 const v=measure(h,'reach');
 return '<b>'+escapeHTML(v.value)+'</b><p>'+escapeHTML(v.name)+'</p><small>'+escapeHTML(v.note)+'</small>'
}
function refreshCompareTravel(){
 if(!modal.open||modal.dataset.view!=='compare'||!directionsOn())return;
 const block=modal.querySelector('[data-compare-travel]');
 if(!block)return;
 for(const cell of modal.querySelectorAll('[data-commute]')){
  const id=Number(cell.dataset.commute);
  if(!picks.includes(id))continue;
  const html=comparedTravel(homes[id]);
  if(cell.innerHTML!==html)cell.innerHTML=html
 }
 const next=travelNotice('compare');
 if(block.innerHTML!==next){
  const focused=block.contains(document.activeElement);
  block.innerHTML=next;
  if(focused)(block.querySelector('button')||block.closest('section').querySelector('summary'))?.focus({preventScroll:true})
 }
}
function compare(){
 const group=picks.map(i=>homes[i]);if(group.length!==2)return;
 markComparison();stopPicker=null;directoryReturn=null;
 modal.className='compare';
 const selected=ordered(),points=group.map(h=>lineRows(h));
 let html='<div class="duo compareHead">'+group.map(h=>compareHeader(h)).join('')+'</div>';
 html+='<div class="compareScope">Fictional listings · Partial coverage'+(hasPoints()?' · Direct distances':'')+'</div>'+layerRollup();
 html+='<div class="pairTools">'+comparisonReturn()+btn('fitHomes',ic('locate',16)+'Fit both homes','link')+(hasPoints()?btn('distances','Distances & travel times','link'):'')+'</div>';
 html+=lockCompare(group);
 for(const t of selected){
  const d=config[t],categories=t==='places'?prefs.categories:[t];
  const byHome=(h,i,category)=>{
   if(t==='places'){
    const r=points[i].find(row=>row.category===category);
    return '<b>'+escapeHTML(r.p?r.distance:'Unknown')+'</b><p>'+escapeHTML(r.p?.name||r.gap)+'</p>'
   }
   if(t==='reach')return '<div data-commute="'+h.id+'" aria-live="polite">'+comparedTravel(h)+'</div>';
   const v=measure(h,t);
   const file=t==='dev'&&v.p?'<small>'+ref(escapeHTML(v.p.url||aic),'City file '+escapeHTML(v.p.id))+'</small>':'';
   return (t==='bus'&&v.value==='Choose stop'?'<b>No stop selected</b>'+(chosenStops.has(h.id)?'<p>'+escapeHTML(v.name)+'</p>':''):'<b>'+escapeHTML(v.value)+'</b><p>'+escapeHTML(v.name)+'</p>')+file+
    (t==='bus'?compareStopButton(h):'')
  };
  const results=categories.map(c=>(t==='places'?'<h4>'+escapeHTML(placeTypes[c])+'</h4>':'')+
   '<div class="duo">'+group.map((h,i)=>'<div class="'+pairStyle(i)+'">'+byHome(h,i,c)+'</div>').join('')+'</div>').join('');
  const note={school:(schoolFilterName()?schoolFilterName()+' · Unverified types excluded. ':'')+'Confirm catchment and enrolment with the board.',care:'Confirm ages, space and waitlists.',rail:'Entrances and service unconfirmed.',bus:'Stop proximity does not confirm service.',park:'Facilities may be far from entrances.',places:'Selected categories only. Check hours and access.',dev:'Proposal addresses only. Approval and construction unconfirmed.',flood:'River only. Unshaded homes can still flood.',reach:'Estimates to work. Drive includes 5 minutes to park, with no traffic.'}[t];
  html+='<section class="line versus" data-layer="'+t+'"><div class="row">'+symbolForLayer(t)+'<b>'+d.label+'</b>'+nearbyBadge(t)+'</div>'+results+
   (t==='reach'&&typeof directionsOn==='function'&&directionsOn()?'<div data-compare-travel>'+travelNotice('compare')+'</div>':'')+
   '<small class="limitLine">'+note+'</small><details><summary>Sources & dates</summary>'+statusBadge(t)+
   '<small>'+escapeHTML(sourceInfo(t))+'</small><small>'+escapeHTML(d.gap)+'</small><small>'+referenceLinks(t)+'</small></details>'+dateChange(t)+'</section>'
 }
 if(active('dev'))html+='<div class="warning spaced">A proposal is not necessarily approved or built. The City viewer may require a manual lookup. '+ref(aic,'Search by file number')+'</div>';
 if(active('flood'))html+='<div class="warning spaced">River flooding only. Homes outside shading may still flood. Confirm precise limits with TRCA.</div>';
 if(!selected.length&&!spotLocks.size)html+='<p class="info spaced">Choose Nearby to compare places around both homes.</p>';
 html+='<div class="between cmpactions">'+btn('editLayers',selected.length?'Edit Nearby':'Choose Nearby',selected.length?'outline':'primary')+(typeof showExtras!=='undefined'&&!showExtras?'':btn('facts2','View &amp; copy nearby summary',selected.length?'primary':'outline'))+'</div>';
 dialog('Compare homes · 2 of 2',html);modal.dataset.view='compare';restoreComparison()
}
function summary(group){
 lastFacts=group;
 const layers=ordered(),highlights=[];
 const lines=['MIDTOWN TORONTO · FICTIONAL LISTINGS'];
 const plain=value=>String(value).replace(/&(amp|lt|gt|quot|#39);/g,(_,k)=>({amp:'&',lt:'<',gt:'>',quot:'"','#39':"'"}[k]));
 if(layers.some(t=>!['reach','flood'].includes(t)))lines.push('Straight-line distances. '+(layers.includes('bus')?'TTC stops only when chosen for a home. ':'Nearest mapped points only.')+' Routes and entrances can differ.');
 lines.push('Partial coverage. Missing results do not rule out nearby places or risks.');
 if(layers.includes('school')&&schoolFilterName())lines.push('School filters · '+schoolFilterName()+'. Unverified types excluded from filtered distances.');
 if(!layers.length)lines.push('All layers are off.');
 for(const [i,h] of group.entries()){
  lines.push('','HOME '+(i+1)+' · '+h.addr,money(h.price)+(h.mode==='lease'?' /mo':''),listingSpecs(h,true));
  if(layers.some(t=>!['reach','flood'].includes(t)))lines.push('Straight-line radius · '+radiusLabel(h));
  if(!filtered.includes(h))lines.push(filterException(h));
  lockSummary(h,lines);
  const items=[];
  const highlight=(label,value,name,status)=>{
   items.push('<div class="recapItem"><div><b>'+escapeHTML(label)+'</b><small>'+escapeHTML(status)+'</small></div><strong>'+escapeHTML(value)+'</strong><span>'+escapeHTML(name)+'</span></div>')
  };
  for(const r of lockedRows(h)){
   if(!r.p.custom)highlight(r.label,r.distance,r.p.name,r.status+(r.outside?' · Outside radius':''))
  }
  const places=active('places')?lineRows(h).filter(r=>r.t==='places'):[];
  for(const t of layers){
   const q=measure(h,t);
   lines.push('','• '+config[t].label+' · '+stateText(t));
   if(t==='places'&&places.length){
    for(const r of places){
     highlight('Nearest · '+r.label,r.p?r.distance:'Unknown',r.p?.name||r.gap,r.status);
     lines.push('  '+r.label+' — '+(r.p?r.distance+' · '+r.p.name:'Unknown · '+r.gap)+' · '+r.source+' · '+r.status+' · '+r.date)
    }
   }else{
    highlight((['school','care','dev','rail'].includes(t)?'Nearest · ':t==='bus'&&q.p?'Chosen · ':'')+config[t].label,q.value,q.name,stateText(t));
    lines.push('  '+(t==='bus'&&q.value==='Choose stop'?'No stop selected':q.value)+' · '+q.name);
    if(q.note){
     const notes=plain(q.note);
     if(t==='dev'&&q.p){
      const fields=notes.split(' · ').filter(v=>!['Live','Verify dates','Snapshot','Stale','Refresh unavailable','Proposal only'].includes(v));
      lines.push(...fields.map(v=>'  '+v),'  Proposal only. Approval and construction unconfirmed.')
     }else lines.push('  '+notes)
    }
   }
   if(t==='dev'&&q.p){
    const p=q.p;
    lines.push('  City file '+p.id+(!p.updated&&!p.conflict?' · Edit date unknown':''),
     '  '+(p.url||'Use City lookup'))
   }
  }
  const exception=filtered.includes(h)?'':'<small class="recapException">'+escapeHTML(filterException(h))+'</small>';
  highlights.push('<section class="recapHome"><h3>'+escapeHTML(h.addr)+'</h3><small>'+money(h.price)+(h.mode==='lease'?' /mo':'')+' · '+radiusLabel(h)+' radius</small>'+listingSpecs(h)+exception+
   (items.join('')||'<p>No public layers selected.</p>')+'</section>')
 }
 if(prefs.dests.some(d=>d.custom))lines.push('','Custom coordinates withheld.');
 if(layers.length||spotLocks.size)lines.push('','SOURCES AND LIMITS',...summaryReferences(layers));
 lockSources(lines);
 if(layers.includes('school')||[...spotLocks.values()].some(lock=>lock.t==='school'))lines.push('School outlines are Mock. Confirm assignment and enrolment with the board.');
 if(active('reach')&&layersData.reach.network)lines.push(layersData.reach.detail+' · Approximate 41 m cells and up to 75 m access links. Time of day has no effect.');
 if(active('dev'))lines.push('The City viewer may require manual file lookup.');
 factText=lines.join('\n');modal.className='summaryView';
 const includes=t=>layers.includes(t)||[...spotLocks.values()].some(o=>o.t===t);
 const cautions=[
  includes('school')?'Mock areas cannot establish school assignment.':'',
  includes('care')?'Confirm child-care availability.':'',
  includes('dev')?'Proposals may never be approved or built.':'',
  includes('flood')?'River mapping only. Unshaded homes may still flood.':'',
  prefs.dests.some(d=>d.custom)||[...spotLocks.values()].some(o=>o.p.custom)?'Private pin coordinates withheld.':''
 ].filter(Boolean).join(' ');
 const style=line=>{
  const safe=escapeHTML(line);
  if(line.startsWith('HOME '))return '<strong class="summaryHome">'+safe+'</strong>';
  if(line.startsWith('• ')||line==='SOURCES AND LIMITS')return '<strong>'+safe+'</strong>';
  return safe.replace(/https?:\/\/[^\s]+/g,url=>ref(url,url))
 };
 const preview='<details class="sourceDetails"><summary>Full text, sources &amp; limits</summary><div class="facts">'+lines.map(style).join('\n')+'</div></details>';
 dialog('Nearby summary','<div class="between"><b>Highlights</b>'+btn('copy',ic('copy',17)+'Copy text','primary')+'</div>'+
  '<small>Fictional homes · Straight-line distances · Partial coverage</small>'+
  '<div class="recapGrid">'+highlights.join('')+'</div>'+
  (cautions?'<p class="recapCautions">'+escapeHTML(cautions)+'</p>':'')+
  preview+'<small class="copyHint">Copy includes sources and limits. Nothing is sent.</small><div id="copyresult" role="status"></div>'+
  (group.length===2?btn('compare','Back to comparison','outline spaced'):''));modal.dataset.view='summary'
}
async function copyText(){
 const text=factText;
 try{
  await navigator.clipboard.writeText(text);
  const message=$('#copyresult');
  if(message)message.textContent=text===factText?'Copied. Nothing was sent.':'Copied the previous check. Copy again for the latest results.'
 }catch{
  if(!$('.facts'))return;
  if($('.sourceDetails'))$('.sourceDetails').open=true;
  const range=document.createRange();range.selectNodeContents($('.facts'));
  const select=getSelection();select.removeAllRanges();select.addRange(range);
  $('#copyresult').textContent='Text selected. Press ⌘C or Ctrl+C to copy.'
 }
}
function listed(){
 let good=picks.filter(i=>s.watch.includes(i));return s.watch.length>1?'<div class="padded line">'+btn('compareWatched','Compare last two watched','outline block')+'</div>':''
}
let oldLayers=[];
function doAction(a,b,c,button){
 let i=Number(b);
 if(a==='chooseStop'&&paired()&&picks.includes(i)&&active('bus')){
  stopPicker={homeId:i,pair:pairKey()};directory('bus');return true
 }
 if(a==='pickStop'||a==='forgetStop'){
  const h=pickerHome();
  if(h&&modal.dataset.view==='directory')applyStop(h,a==='pickStop'?config.bus.items[i]:null,a==='pickStop');
  return true
 }
 if(a==='closeDialog'&&stopPicker){compare();return true}
 if(a==='dismissIssues'){selectionIssues=[];render();return true}
 if(!baseline&&spotAction(a,b))return true;
 if(drawerAction(a,b,button))return true;
 if(a==='nearest'||a==='destination'){openNearest(b,a==='destination');return true}
 if(a==='chooseHomes'){chooseHomes();return true}
 if(a==='replace'){replaceHome(i,+c);return true}
 if(a==='switchHome'){switchCompared(i);return true}
 if(a==='fitHomes'){if(modal.open)rememberView('comparison','compare');fitCompared();return true}
 if(a==='distances'){showDistances();return true}
 if(featureAction(a,b,c))return true;
 if(a==='reset'){chosenStops.clear();backToCompare=false;requestId++;checking=false;carePoints=fromData(citySnapshot);careDate='2026-12-18';careState='';floodState='';floodDate='2026-09-21';picks=[];baseline=false;env=enhanced;$('#left').style.display='';return false}
 if(a==='baseline'){
  $('#schoolZone').replaceChildren();
  backToCompare=false;baseline=!baseline;s.layerPanel=false;deselect();
  if(baseline){oldLayers=s.layers;s.layers=s.layers.filter(t=>t==='school');env={action:doAction,render:controls}}else {s.layers=[...oldLayers.filter(t=>t!=='school'),...(active('school')?['school']:[])];env=enhanced}
  render(true);return true
 }
 if(a==='startLayers'){modal.close();if(baseline)doAction('baseline');s.layerPanel=true;render();return true}
 if(a==='sources'){sources();return true}
 if(a==='research'){research();return true}
 if(a==='about'){about();return true}
 if(a==='refresh'){for(const t of ordered())if(t!=='reach')featureAction('load',t);return true}
 if(a==='school'){if(baseline)return false;showInfo('school',config.school.items[i]);return true}
 if(a==='placeGroup'){showPlaceGroup(placeGroups[i]);return true}
 if(a==='backPlaces'){returnToPlaceGroup();return true}
 if(a==='point'){
  const origin=b==='bus'&&pickerHome()?pickerHome():modal.open&&modal.dataset.view===b?modalContext?.h:home();
  // The directory explicitly measures from the centre. A map pin
  // without a home uses the file's stable representative address.
  const fromList=modal.open&&modal.dataset.view==='directory';
  const item=(b==='dev'?planningPoints(origin||(fromList?s:null)):config[b].items)[+c];
  rememberDirectory(b,item);showInfo(b,item,origin);return true
 }
 if(a==='measureFrom'){
  const t=modal.dataset.view;
  if(modal.open&&modalContext?.p&&originHomes().includes(homes[i])){
   showInfo(t,modalContext.p,homes[i]);modal.querySelector(actSelector('measureFrom:'+i))?.focus({preventScroll:true})
  }
  return true
 }
 if(a==='useStop'||a==='clearStop'){stopAction(a==='useStop');return true}
 if(a==='result'){
  const v=measure(home(),b);
  if(b==='school'&&!v.p&&config.school.items.length&&schoolFilterName())directory('school');
  else if(b==='bus'&&!v.p&&!v.chosen&&config.bus.items.length)directory('bus');
  else showInfo(b,v.p||v.chosen);
  return true
 }
 if(a==='info'){showInfo(b);return true}
 if(a==='download'){footprints.then(complete=>{if(!complete){toast('Retry building outlines before exporting the full map.');return}let dl=document.createElement('a');dl.href=URL.createObjectURL(new Blob([JSON.stringify(geo)],{type:'application/json'}));dl.download='Midtown-OSM-ODbL.json';dl.click();setTimeout(()=>URL.revokeObjectURL(dl.href),10000)});return true}
 if(a==='layers'||a==='editLayers'){
  const fromCompare=modal.open&&modal.dataset.view==='compare';
  if(baseline){dialog('Baseline','<p>Only the existing school control is demonstrated here. The contents of HouseSigma’s stacked-layers control are unverified.</p>'+btn('returnNew','Show improvement','primary spaced'));return true}
  updateLayers(!s.layerPanel||a==='editLayers',fromCompare);
  return true
 }
 if(a==='returnNew'){modal.close();doAction('baseline');s.layerPanel=true;render();return true}
 if(a==='toggle'||a==='off'||a==='radius'){
  if(a==='radius'&&!prefs.closest)return true;
  let top=$('.detail')?.scrollTop||0;
  if(a==='radius'){s.radius=i;s.radii={}}else if(a==='off')s.layers=[];else if(typeof shownLayers!=='undefined'&&!shownLayers.includes(b)){return true}else s.layers=active(b)?s.layers.filter(t=>t!==b):[...s.layers,b];toggleFeatures(a,b);render();
  if(a==='radius'&&(reading()||paired())){refitAfterLayers=true;if(W>=900&&!backToCompare)frameHomes()}
  if($('.detail'))$('.detail').scrollTop=top;
  if(a==='toggle'&&button?.getAttribute('role')==='switch')document.querySelector('[role=switch][data-act="toggle:'+b+'"]')?.focus({preventScroll:true});return true
 }
 if(a==='example'){let shortlist=visible.slice(0,2);if(shortlist.length===2){picks=shortlist.map(h=>h.id);s.radii=pickedRadii(s.radii,picks);s.layerPanel=false;render();compare()}return true}
 if(a==='pick'){
  const inList=!gridActive()&&!reading()&&!!s.left;
  const selected=picks.includes(i);
  if(selected){picks=picks.filter(id=>id!==i);s.radii=pickedRadii(s.radii,picks)}
  else if(paired()){requestReplacement(i);return true}
  else picks.push(i);
  s.layerPanel=false;backToCompare=false;
  if(paired()&&inList){s.left='detail';s.focus=i}
  s.savedView=reading();
  render();
  if(paired()){
   if(!gridActive())$('#left .quick [data-act="compare"]')?.focus({preventScroll:true});
   compare();
  }else {
   if(!selected)animateBasket();
   if(inList)$('#left '+actSelector('pick:'+i))?.focus({preventScroll:true});
   announce(homes[i].addr+(selected?' removed. ':' added. ')+picks.length+' of 2 homes selected.')
  }
  return true
 }
 if(a==='empty'){
  picks=[];s.radii={};backToCompare=false;render();
  announce('Comparison cleared.');return true
 }
 if(a==='compareWatched'){picks=s.watch.slice(-2);s.radii=pickedRadii(s.radii,picks);s.layerPanel=false;deselect();render();compare();return true}
 if(a==='compare'){
  if(!gridActive()&&!modal.open&&priorView()?.kind==='comparison'){returnToMap();return true}
  backToCompare=false;compare();return true
 }
 if(a==='view'){rememberView('comparison','compare');modal.close();s.layerPanel=false;selectHome(i,true);return true}
 if((a==='facts2'||a==='facts')&&(typeof showExtras==='undefined'||showExtras)){summary(a==='facts2'?picks.map(i=>homes[i]):[home()]);return true}
 if(a==='copy'){copyText();return true}
 return false
}
Object.assign(enhanced,{action:doAction,watch:listed});env=enhanced;
