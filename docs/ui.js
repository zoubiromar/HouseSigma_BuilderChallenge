const money=n=>'$'+n.toLocaleString('en-CA'),compact=p=>p>=1e6?+(p/1e6).toFixed(2)+'M':+(p/1000).toFixed(2)+'K',statusNames=()=>['Active',s.mode==='lease'?'Leased':'Sold','De-listed'],choice=(a,value,title,selected=false)=>btn(a+':'+value,title,'option '+(selected?'selected':''));
// The narrow filter disclosure sits before the controls in tab order. The
// existing grid and active chips keep the same actions, labels and shortcuts.
const quickFilters=document.createElement('button');
quickFilters.id='quickFilters';
quickFilters.setAttribute('aria-controls','filters');
quickFilters.setAttribute('aria-expanded','false');
$('#filters').before(quickFilters);
function setFilterPanel(open){
 quickFilters.setAttribute('aria-expanded',String(open));
 if(!open&&$('#filters').contains(document.activeElement))quickFilters.focus({preventScroll:true})
}
quickFilters.onclick=()=>setFilterPanel(quickFilters.getAttribute('aria-expanded')!=='true');
function filters(){
 const arr=(a,text,cl='')=>btn(a,text+'<i></i>',cl);
 $('#filters').innerHTML=arr('mode',s.mode==='sale'?'For Sale':'For Lease','on wide')+arr('kind',types[s.kind]||'All property types','type '+(s.kind>=0?'on':''))+arr('budget',money(s.min)+' – '+(s.max?money(s.max):'Max'),'wide '+(s.min||s.max?'on':''))+'<div class="group">'+btn('status:0','Active',s.status===0?'active':'')+arr('days',s.days?s.days+'d':'All')+'</div>'+statusNames().slice(1).map((n,i)=>btn('status:'+(i+1),n,s.status===i+1?'active':'')).join('')+arr('more','More'+(s.beds+s.bath+s.yard?' •':''),'slim')+btn('clear','Clear all','clear slim')+arr('areas',ic('box',16)+'Watched Areas','regionChoice');
 quickFilters.innerHTML='<span>'+(s.mode==='sale'?'For Sale':'For Lease')+' · '+statusNames()[s.status]+'</span><b>Filters <i></i></b>';
 $('#watch').innerHTML=ic('heart',17)+'<span>Watched</span>'+(s.watch.length?' ('+s.watch.length+')':'')+' <i></i>';
 $('#watch').setAttribute('aria-label','Watched'+(s.watch.length?' ('+s.watch.length+')':''));
}
function photo(h,cls=''){let pic=h.pic;return `<div role="img" aria-label="Illustrative AI home photo" class="photo ${cls} pic${Math.floor(pic/4)}" style="background-position:${pic%2*100}% ${Math.floor(pic%4/2)*100}%">`}
function heart(h){let on=s.watch.includes(h.id);return btn('save:'+h.id,ic('heart',20),'heart '+(on?'saved':''),(on?'Unwatch ':'Watch ')+h.addr)}
function rentalLeased(h){
 return h.mode==='lease'&&(h.status===1||(typeof trip!=='undefined'&&trip.leased&&h.id===tripHomes.leased))
}
// Filter membership is independent of viewport membership. A retained home
// that is merely off screen still matches the active search.
function inTrip(h){
 return !!h&&typeof trip!=='undefined'&&trip.planning&&trip.ids.includes(h.id)
}
function tripFilterHint(h){
 if(!inTrip(h)||filtered.includes(h))return '';
 return '<small class="tripFilterHint">Outside current filters</small>'
}
function tripListNotice(){
 if(typeof trip==='undefined'||!trip.planning)return '';
 const full=(!trip.sent||trip.revising)&&trip.ids.length>=4;
 const outside=trip.ids.filter(id=>homes[id]&&!filtered.includes(homes[id])).length;
 if(!full&&!outside)return '';
 return '<div class="tripListNotice" role="status">'+
   (full?'<b>Trip full · 4 homes maximum.</b> Remove a home to add another. ':'')+
   (outside?outside+' trip home'+(outside===1?' is':'s are')+' outside current filters and still selected.':'')+'</div>'
}
function entry(h){
 const plan=typeof tripListButton==='function'?tripListButton(h):'';
 const work=typeof directionsOn==='function'&&directionsOn()&&workRoute(h)?commuteText(h):'';
 const note=[rentalLeased(h)?'Leased':h.occupied?'Occupied':'',work].filter(Boolean).join(' · ');
 const description=photo(h)+'</div><div class="fill"><b>'+money(h.price)+(h.mode==='lease'?' /mo':'')+'</b><div class="addr">'+h.addr+'</div><small>'+types[h.kind]+'</small>'+listingSpecs(h)+missLabel(h)+tripFilterHint(h)+(note?'<small class="rentalNote">'+escapeHTML(note)+'</small>':'')+'</div>';
 const actions=baseline?'':'<div class="listCompare">'+plan+pickButton(h,true)+'</div>';
 return '<div class="home" data-ref="'+h.id+'">'+btn('home:'+h.id,description,'entry')+actions+heart(h)+'</div>'
}
const queryInput=$('#q');
let optionIndex=-1;
function endQuery(){
 optionIndex=-1;queryInput.setAttribute('aria-expanded','false');queryInput.removeAttribute('aria-activedescendant');
 menu.removeAttribute('role');menu.removeAttribute('aria-label')
}
function dismiss(){menu.hidden=true;drop='';endQuery()}
function openDrop(el,type,html){
 if(drop===type&&type!=='query'&&type!=='more'){dismiss();return}
 endQuery();drop=type;menu.innerHTML=html;menu.hidden=false;let r=el.getBoundingClientRect();menu.style.left=clamp(r.left,8,innerWidth-menu.offsetWidth-8)+'px';menu.style.top=r.bottom+5+'px';
}
function searchKey(value){
 return value.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[\s\u2010-\u2015\u2212-]+/g,' ').trim()
}
function suggestions(){
 let str=searchKey($('#q').value),match=text=>searchKey(text).includes(str),names=areas.map((a,i)=>match(a[0])?choice('go',i,ic('pin',16)+a[0]):'').filter(Boolean).slice(0,5);
 const hh=str?filtered.filter(h=>match(h.addr)||('#'+h.id)===str).slice(0,4):filtered.slice(0,3);
 openDrop($('.searchbox'),'query','<div style="min-width:min(310px,80vw);padding:5px 10px"><small>Midtown Toronto · Demo search</small></div>'+names.join('')+hh.map(h=>choice('find',h.id,ic('search',15)+h.addr+' · '+money(h.price))).join('')+(!hh.length&&!names.length?'<div class="padded">No Midtown matches. Search not applied.<br><small>Try Yonge–Eglinton or Leaside. For a fictional home, check your filters or search by listing #.</small></div>':''))
 const items=menu.querySelectorAll('button');
 menu.setAttribute('role','listbox');menu.setAttribute('aria-label','Search results');
 menu.querySelector('div')?.setAttribute('role','presentation');
 queryInput.setAttribute('aria-expanded','true');
 items.forEach((el,i)=>{el.id='search-result-'+i;el.setAttribute('role','option');el.setAttribute('aria-selected','false');el.tabIndex=-1});
 announce(items.length?items.length+' results. Use Up and Down to select, Enter to open.':'No matching places or homes. Search not applied.')
}
$('#q').oninput=()=>{$('[data-act=erase]').hidden=!$('#q').value;suggestions()};$('#q').onfocus=suggestions;$('#q').onclick=suggestions;
queryInput.onkeydown=e=>{
 if(e.isComposing)return;
 if(e.key==='Tab'){if(drop==='query')dismiss();return}
 if(!['Enter','ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();if(drop!=='query')suggestions();
 const options=[...menu.querySelectorAll('[role=option]')];if(!options.length)return;
 if(e.key==='Enter'){
  const choice=options[Math.max(optionIndex,0)],listing=choice.dataset.act.startsWith('find:');
  choice.click();if(gridActive())return;
  (listing?$('#left [data-act=hide]'):null)?.focus({preventScroll:true});
  if(!listing)map.focus({preventScroll:true});return
 }
 optionIndex=optionIndex<0?(e.key==='ArrowUp'?options.length-1:0):clamp(optionIndex+(e.key==='ArrowUp'?-1:1),0,options.length-1);
 options.forEach((opt,i)=>opt.setAttribute('aria-selected',String(i===optionIndex)));
 queryInput.setAttribute('aria-activedescendant',options[optionIndex].id);
 options[optionIndex].scrollIntoView({block:'nearest'})
};
function dropAction(a,el){
 let opts=(b,items,selected)=>items.map((n,i)=>choice(b,i,n,i===selected)).join('');
 let html='';
 if(a==='mode')html=choice('setMode','sale','For Sale',s.mode==='sale')+choice('setMode','lease','For Lease',s.mode==='lease');
 if(a==='kind')html=opts('type',['All property types',...types],s.kind+1);
 if(a==='days')html=[0,1,7,14,30].map(n=>choice('time',n,n?'Past '+n+' day'+(n>1?'s':''):'All dates',s.days===n)).join('');
 if(a==='budget'){
 let r=s.mode==='lease'?[0,2000,2500,3000,3500,4000,4500,5000,6000,7500]:[0,500000,650000,750000,850000,1000000,1250000,1500000,1750000,2000000,2500000,3000000];
 let select=(key,label)=>`<select id="${key}" aria-label="${label} price">${r.map(n=>'<option value="'+n+'" '+(n===s[key]?'selected':'')+'>'+(n?money(n):label)+'</option>').join('')}</select>`;
 html='<div class="padded"><b>'+(s.mode==='lease'?'Monthly rent':'Asking price')+'</b><div class="selects">'+select('min','Min')+' to '+select('max','Max')+'</div><small id="err"></small>'+btn('applyBudget','Apply','primary block spaced')+'</div>'}
 if(a==='more')html='<div class="padded">'+['beds','bath'].map((key,i)=>'<b>'+['Bedrooms','Bathrooms'][i]+'</b><div class="selects">'+[0,1,2,3,4].map(n=>btn('moreSet:'+key+':'+n,n?n+'+':'Any',s[key]===n?'on':'')).join('')+'</div>').join('')+btn('moreSet:yard:1',(s.yard?ic('check',15):'')+'Private yard',s.yard?'on':'outline')+btn('done','Done','primary block spaced')+'</div>';
 if(a==='areas')html='<div class="padded"><b>Watched Areas</b><small>Demo areas in Toronto, ON</small></div>'+[1,2,4,5,6,0].map(i=>choice('go',i,ic('pin',16)+areas[i][0])).join('');
 if(a==='tools')html=btn('sources',ic('info')+'Sources & dates','option')+btn('research','Evidence','option')+(typeof shownLayers==='undefined'||shownLayers.includes('school')?btn('baseline',baseline?'Show nearby layers':'View baseline','option'):'')+btn('reset','Reset demo','option');
 if(!html)return false;openDrop(el,a,html);if(!menu.hidden)menu.querySelector('button,select')?.focus({preventScroll:true});return true
}
function coreMarkers(){
 const markers=[],keep=home(),grid=collisionGrid();
 function put(action,desc,title,x,y,cl,w=27,h=14,force=false,point=null){
  if(!force&&grid.hits(x,y,w,h))return;
  if(!force&&!baseline&&prefs.closest&&lineGroups.some(g=>g.rows.length&&Math.hypot(x-cx(g.h.x),y-cy(g.h.y))<radiusFor(g.h)*k/units))cl+=' pointContext';
  const marker={action,desc,title,x,y,cl,w,h,key:markerKey(action,point)};
  markers.push(marker);grid.add([x,y,w,h]);return marker
 }
 const transit=[],names=[],symbols={};
 function putTransit(t,p,action,priority=false,destination=false){
  const x=cx(p.x),y=cy(p.y),station=t==='rail';
  // Thin dense stop pairs in screen space, never by source array index.
  const spacing=k<.25?112:k<.36?82:k<.53?55:k<.75?40:30;
  if(!station&&!priority&&transit.some(q=>(q.x-x)**2+(q.y-y)**2<spacing**2-1e-6))return;
  // Cache for this frame only. A refresh can replace the rows and their provenance.
  const {badge,status,showName}=symbols[t]??={
   badge:symbolForLayer(t),status:placeStatusLabel(stateText(t)),
   showName:k>=(station ? .25 : .53)&&['Live','Stale','Snapshot'].includes(layerParts(t)[0].state)
  };
  const title=p.name+(p.code?' · #'+p.code:'')+' · '+config[t].label+' · '+status;
  const label=showName?'<span class="transitName" aria-hidden="true"><span>'+escapeHTML(p.name)+'</span></span>':'';
  const cls='poi poi-'+t+' transitPin'+(destination?' destinationIcon':'');
  const m=put(action,badge+label,title,x,y,cls,15,15,false,destination?null:p);
  if(!m)return;
  transit.push({x,y});
  if(showName)names.push(Object.assign(m,{station,priority,transit:true}));
  return true
 }
  const price=(h,extra='')=>short[h.kind]+' '+compact(h.price)+extra+(typeof tripPinNote==='function'?tripPinNote(h):'');
 main.classList.toggle('originalView',baseline);
 if(!baseline)comparedMarkers(put);
 if(keep&&!isCompared(keep)){
  const named=!baseline&&reading();
  const title=named?escapeHTML(keep.addr):price(keep);
  put('home:'+keep.id,title+(misses.has(keep.id)?' · Miss':''),keep.addr+' · '+money(keep.price),cx(keep.x),cy(keep.y)-(typeof showDirectionRoute==='function'&&showDirectionRoute()?34:named?19:13),'price selected'+(named?' soloPin':'')+(misses.has(keep.id)?' missPin':''),named?76:36,18,true);
 }
 // Protect the actual connector destinations before decluttering ordinary
 // points and prices. The numbered list remains accessible for co-located pins.
 if(!baseline){
  mapLocks(put);
  for(const {p} of spotLocks.values())grid.add([cx(p.x),cy(p.y),13,14]);
  if(schoolStamp)grid.add(schoolStamp);
  const seen=new Set();
  for(const {rows} of lineGroups)for(const row of drawnRows(rows)){
   const {p,t,icon}=row,action='destination:'+row.key;
   const key=t+':'+p.x+':'+p.y;
   if(row.locked||seen.has(key))continue;
   if(t==='rail'||t==='bus'){
    if(putTransit(t,p,action,true,true))seen.add(key);
    continue
   }
   const school=t==='school',special=t==='places'||t==='dev';
   const cls=school?'school':special?'poi symbol '+(t==='places'?'serviceIcon ':'')+icon+' '+(p.category||''):'poi poi-'+t+(p.match===false?' mismatch':'');
   const title=p.name+' · '+row.label+' · '+row.status;
   const y=cy(p.y)-(school?10:0);
   if(put(action,ic(icon,school?15:17)+(school?escapeHTML(p.grade||''):''),title,cx(p.x),y,cls+' destinationIcon',13,13))seen.add(key)
  }
  reserved.forEach(grid.add)
 }
 if(env.points)env.points(put,putTransit);
 if(active('school'))(baseline?schools:config.school.items).forEach((p,i)=>{
  const maybe=!baseline&&schoolScope(p)==='unknown';
  put('school:'+i,ic('school',15)+escapeHTML(p.grade||'')+(maybe?' ?':''),p.name+' · '+(baseline?'Illustrative':schoolDescription(p)+' · '+stateText('school'))+(maybe?' · Unverified for this filter':''),cx(p.x),cy(p.y)-10,'school'+(maybe?' schoolUnknown':''),32,15,false,p)
 });
 // Group all matching homes in map coordinates. Results and close misses
 // count only actual points in the viewport, even for groups crossing an edge.
 windowGroups=homeGroups(filtered,keep);
 const allowOverlap=(baseline||k>=.28)&&W>=900&&ordered().length<3&&!paired()&&!lineGroups.length&&!spotLocks.size&&!schoolSpot;
 windowGroups.forEach(({anchor:h,items},j)=>{
  const x=cx(h.x),y=cy(h.y)-10,multi=items.length>1;
  const cl=multi?'cluster':'price'+(s.watch.includes(h.id)?' watchedPin':'');
  const title=multi?items.length+' listings in group · '+(s.z===5?'view group':'zoom in'):h.addr+' · '+money(h.price);
  const label=multi?clusterCount(items.length):price(h);
  const tryPin=(a,b,force=false)=>put(multi?'cluster:'+j:'home:'+h.id,label,title,a,b,cl,multi?23:29,multi?16:13,force);
  if(!tryPin(x,y)&&!tryPin(x,y-24)&&!tryPin(x,y+24)&&!tryPin(x+32,y)&&!tryPin(x-32,y)&&!tryPin(x+30,y-30)&&!tryPin(x-30,y+30)&&allowOverlap)tryPin(x,y,true)
 });
 missPins(put,keep);
 installPins(markers,names,grid)
}
let windowGroups=[];
function viewportHomes(){
 visible=filtered.filter(h=>cx(h.x)>=0&&cx(h.x)<=W&&cy(h.y)>=0&&cy(h.y)<=H);
}
function filter(){
 classify();
 if(typeof trip!=='undefined'&&trip.leased){
  const leased=homes[tripHomes.leased];
  filtered=filtered.filter(h=>h!==leased);
  if(s.mode==='lease'&&s.status===1&&matchesHome({...leased,status:1},s,reachOn()))filtered.push(leased)
 }
 viewportHomes();
 if(s.left==='cluster')s.group=s.group.filter(i=>filtered.includes(homes[i]));
 if(home()&&!filtered.includes(home())&&!misses.has(home().id)&&!s.savedView&&!picks.includes(s.focus)&&!inTrip(home())){s.focus=null;s.left=''}
}
function detail(h){
 const status=rentalLeased(h)?'Leased':['Active','Sold','De-listed'][h.status];
 const photoBlock=photo(h,'hero')+'<span class="tag">'+status+' · '+h.days+'d</span>'+(paired()?'':btn('hide',ic('close'),'round','Close listing'))+'<span class="ai">AI illustration</span></div>';
 const planning=typeof trip!=='undefined'&&trip.planning;
 const action=typeof tripCardLine==='function'?tripCardLine(h):'';
 const back=planning?btn('tripOpen',trip.sent&&!trip.revising&&!trip.returnStop?'View request':'Back to trip','link'):'';
 const tripTools=action||back?'<div class="rentalActions">'+action+back+'</div>':'';
 const watch=btn('save:'+h.id,ic('heart')+(s.watch.includes(h.id)?'Watched':'Watch'),s.watch.includes(h.id)?'saved':'outline');
 const price='<div class="between"><span class="priceBig">'+money(h.price)+(h.mode==='lease'?'<small style="display:inline"> /mo</small>':'')+'</span>'+watch+'</div>';
 const address='<h3>'+h.addr+'</h3>'+missLabel(h)+tripFilterHint(h)+'<div class="sub">'+h.area+', Toronto · #'+h.id+'</div>';
 const directionsBlock=typeof directionsCard==='function'?directionsCard(h):'';
 const specs=listingSpecs(h)+'<small>'+types[h.kind]+' · '+(h.yard?'Private yard':'No private yard listed')+' · Fictional listing</small>';
 return '<section class="panel side detail" data-home="'+h.id+'">'+backLink()+pairSwitches(true)+photoBlock+'<div class="padded">'+price+address+tripTools+directionsBlock+specs+'</div>'+(env.detail?env.detail(h):'')+'</section>'
}
// Expanding the sheet leaves the map camera and route untouched. CSS removes
// the covered map controls from focus order while the full sheet is visible.
function expandTripSheet(expand){
 main.classList.toggle('tripExpanded',expand);
 const button=$('#tripExpand');
 if(!button)return;
 button.setAttribute('aria-expanded',String(expand));
 button.textContent=expand?'Show map':'Expand'
}
function left(){
 if(s.left!=='trip'||W>=900||s.layerPanel)main.classList.remove('tripExpanded');
 if(s.left==='misses'&&typeof showExtras!=='undefined'&&!showExtras)s.left='list';
 const close=typeof showExtras!=='undefined'&&!showExtras?0:nearMisses().length;
 let a=$('#left'),prev=a.querySelector('.scroll')?.scrollTop||0;
 let group=s.left==='watch'?s.watch.map(i=>homes[i]):s.left==='cluster'?s.group.map(i=>homes[i]):visible;
 const sorted=s.left==='list'&&typeof browseOrder==='function';
 if(sorted)group=browseOrder(group);
 let title=s.left==='watch'?'Watched homes':s.left==='cluster'?'At this location':'Map results';
 if(s.left==='misses')group=nearMisses();
 if(!s.left)a.innerHTML=btn('list',ic('list',17)+'<b>Results</b><span>'+visible.length+'</span>'+(close?'<span class="missTag">'+close+' close</span>':'')+ic('arrow',14),'floating listTab','Show results · '+visible.length+' listings'+(close?' and '+close+' close misses':''))+backLink()+pairSwitches();
 else if(s.left==='trip'&&typeof tripPanel==='function'){
  a.innerHTML=tripPanel();
  if(W<900){
   a.querySelector('.tripPanel .scroll').id='tripSheetBody';
   a.querySelector('.panelHead h2').insertAdjacentHTML('afterend','<button id="tripExpand" data-act="expandSheet" aria-controls="tripSheetBody" class="link"></button>');
   expandTripSheet(main.classList.contains('tripExpanded'))
  }
 }
 else if(s.left==='detail'&&home()){
  const before=a.querySelector('.detail'),position=before?.dataset.home===String(home().id)?before.scrollTop:0;
  a.innerHTML=detail(home());
  if(position)a.querySelector('.detail').scrollTop=position
 }
 else {
  const needsRentals=typeof trip!=='undefined'&&trip.planning&&(!trip.sent||trip.revising)&&trip.ids.length<4&&(s.left==='watch'||s.mode!=='lease'||s.status!==0)&&!group.some(h=>typeof availableForTrip==='function'&&availableForTrip(h));
  const rentalLink=needsRentals?'<div class="rentalPrompt">Choose 1–4 active rentals for this trip. '+btn('tripResults','Show rentals','link')+'</div>':'';
  a.innerHTML=`<section class="panel side">${backLink()}${pairSwitches()}${head(s.left==='misses'?'Map results':title+' ('+group.length+')','hide')}${sorted?railSort():''}${typeof tripReturn==='function'?tripReturn():''}${tripListNotice()}${rentalLink}${listComparison()}${listTabs()}${s.left==='watch'&&env.watch?env.watch():''}<div class="scroll">${group.map(entry).join('')||(s.left==='watch'?'<div class="padded">Choose a home and tap Watch to save it here.</div>':emptyMatches(true))}</div></section>`;a.querySelector('.scroll').scrollTop=prev}
}
function tools(){
 const show=t=>typeof shownLayers==='undefined'||shownLayers.includes(t);
 const careButton=baseline||!show('care')?'':btn('toggle:care',ic('care',22),'round careTool'+(active('care')?' checked':''),'Toggle Child care','aria-pressed="'+active('care')+'"');
 const schoolButton=show('school')?btn('toggle:school',ic('school',22),'round '+(active('school')?'checked':''),'Toggle schools','aria-pressed="'+active('school')+'"'):'';
 $('#tools').innerHTML=careButton+schoolButton+btn('layers',ic('layers',21),'round','Nearby')+btn('centre',ic('locate',21),'round','Recenter Midtown')+btn('zoom:1',ic('plus',21),'round','Zoom in')+btn('zoom:-1',ic('minus',21),'round','Zoom out');
 $('#status').innerHTML=!visible.length&&(!s.left||reading())&&!recoveryInLegend()?'<div class="notice">'+emptyMatches()+'</div>':'';
 if(env.render)env.render()
}
function render(full=false,panOnly=false){
 if(!main.clientWidth||!main.clientHeight)return;
 focused=rememberFocus(document.activeElement);
 if(s.left==='trip'&&!$('#left .tripPanel'))setFilterPanel(false);
 drawRestrictions();restoreSelections();
 const resized=W!==main.clientWidth||H!==main.clientHeight||dpr!==Math.min(2,window.devicePixelRatio||1);
 dimensions();
 const reuse=panOnly&&!resized&&pinScene?.scale===k;
 if(reuse)viewportHomes();else filter();
 if(full||resized)paint();
 filters();left();tools();setup(over);
 if(env.overlay)env.overlay(reuse?pinObstacles():undefined);
 else{linksMap.innerHTML='';lineGroups=[];reserved=[];syncMapEdits()}
 // A release updates controls and focus without rebuilding a static scene.
 if(reuse){
  if(pinScene.panels.length)pinScene.panels=panelBoxes();
  projectPins()
 }else coreMarkers();
 syncBrowse();env.persist?.();afterRender()
}
function zoom(u,x=W/2,y=H/2){let old=k,oldZoom=s.z;s.z=clamp(s.z+u,minZoom,5);dimensions();if(u<0&&old===k){s.z=oldZoom;return}s.x+=(x-W/2)*(1/old-1/k);s.y+=(y-H/2)*(1/old-1/k);render(true)}
function deselect(){s.savedView=false;s.focus=null;s.left=''}
function selectHome(id,fly=false){
 if(paired()&&picks.includes(id)){switchCompared(id);return}
 let h=homes[id];s.savedView=!filtered.includes(h)&&!misses.has(h.id);if(s.savedView)fly=true;
 s.focus=id;s.left='detail';
 if(W<=899)s.layerPanel=false;
 render();revealHome(h)
}
let dragged=false,pan=null,timer,raf=0;
// Coalesce input without repeatedly cancelling the pending frame. Only
// mutate the camera when drawing, so a data refresh between pointer events
// can never project a newer camera on top of an older street canvas.
function applyPan(){
 const dx=pan.toX-pan.fromX,dy=pan.toY-pan.fromY;
 Object.assign(s,mapCentre(W,H,k,s.x-dx/k,s.y-dy/k));
 pan.fromX=pan.toX;pan.fromY=pan.toY
}
function panFrame(){
 raf=0;
 if(!pan)return;
 applyPan();viewportHomes();paint();setup(over);env.overlay?.(pinObstacles());projectPins();
 // Keep the map badge exact during a drag. The full list, focus, and
 // screen reader announcement are committed once on release.
 const badge=$('#left .listTab');
 if(badge){
  const count=visible.length,hiddenMisses=typeof showExtras!=='undefined'&&!showExtras,close=hiddenMisses?0:nearMisses().length;
  const title=hiddenMisses?'Show results · '+count+' listings':'Show results · '+count+' listings and '+close+' close misses';
  if(badge.title!==title){
   badge.title=title;badge.setAttribute('aria-label',title);
   badge.querySelector('span').textContent=count;
   let tag=badge.querySelector('.missTag');
   if(!close)tag?.remove();
   else{
    if(!tag){tag=document.createElement('span');tag.className='missTag';badge.querySelector('span').after(tag)}
    tag.textContent=close+' close'
   }
  }
 }
}
map.addEventListener('pointerdown',e=>{
 if(pan||e.target.closest('button,[data-line],[data-line-label],[data-edge]')||e.button!==0)return;
 dismiss();map.setPointerCapture(e.pointerId);
 pan={id:e.pointerId,fromX:e.clientX,fromY:e.clientY,toX:e.clientX,toY:e.clientY};dragged=false
});
map.onpointermove=e=>{
 if(!pan||e.pointerId!==pan.id)return;
 if(!dragged&&Math.hypot(e.clientX-pan.fromX,e.clientY-pan.fromY)<4)return;
 dragged=true;map.classList.add('drag');pan.toX=e.clientX;pan.toY=e.clientY;
 if(!raf)raf=requestAnimationFrame(panFrame)
};
map.onpointerup=map.onpointercancel=e=>{
 if(!pan||e.pointerId!==pan.id)return;
 cancelAnimationFrame(raf);raf=0;
 if(dragged){
  if(e.type==='pointerup'){pan.toX=e.clientX;pan.toY=e.clientY}
  applyPan()
 }
 pan=null;map.classList.remove('drag');
 if(!dragged){if(choosePoint(e))return;if(reading()&&priorView()){returnToMap();return}deselect()}
 render(dragged,dragged)
};
map.addEventListener('wheel',e=>{e.preventDefault();if(timer)return;let r=main.getBoundingClientRect();zoom(e.deltaY<0?1:-1,e.clientX,e.clientY-r.top);timer=setTimeout(()=>timer=null,140)},{passive:false});
map.onkeydown=e=>{if(e.target!==map)return;let a=e.key;if(a==='+'||a==='='||a==='-')zoom(a==='-'?-1:1);else if(a.startsWith('Arrow')){e.preventDefault();s.x+=((a==='ArrowRight')-(a==='ArrowLeft'))*130/k;s.y+=((a==='ArrowDown')-(a==='ArrowUp'))*130/k;render(true,true)}};
function clearText(){commitQuery('')}
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||modal.open||drop||$('#demoPop')||document.body.classList.contains('teamOn'))return;
 if(quickFilters.getAttribute('aria-expanded')==='true'&&quickFilters.getClientRects().length){
  setFilterPanel(false);quickFilters.focus()
 }else if(main.classList.contains('tripExpanded')&&$('#tripExpand')){
  expandTripSheet(false);$('#tripExpand').focus()
 }else return;
 e.preventDefault();e.stopImmediatePropagation()
},true);
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||modal.open)return;if(drop)dismiss();else if(gridActive())return;else if(s.layerPanel){updateLayers(false);return}else if(priorView()){returnToMap();return}else deselect();render()});
document.addEventListener('click',e=>{
 let el=e.target.closest('button[data-act]');if(!el){if(!e.target.closest('#dropdown,.searchbox'))dismiss();return}
 let [a,b,c]=el.dataset.act.split(':'),i=Number(b);
 if(a==='expandSheet'){dismiss();expandTripSheet(!main.classList.contains('tripExpanded'));return}
 if(a==='reset'){setFilterPanel(false);expandTripSheet(false)}
 if(dropAction(a,el))return;
 if(a==='applyBudget'){let min=+$('#min').value,max=+$('#max').value;if(max&&min>max){$('#err').textContent='Maximum must be at least the minimum.';return}rememberRestriction(max&&max!==s.max?'max':min?'min':'max');s.min=min;s.max=max}
 dismiss();let full=false;
 if(browseAction(a,b,el))return;
 if(a==='returnMap'||a==='hide'&&priorView()){returnToMap();return}
 if(a==='unfilter'||a==='undo'){removeRestriction(b,a==='undo');return}
 if(['go','centre','reset','clear','map','baseline','setMode'].includes(a))resetNavigation();
 if(!gridActive()&&(['home','find','switchHome'].includes(a)||a==='pick'&&picks.length===1&&!picks.includes(i)))rememberList(el.dataset.act);
 if(a==='cluster')rememberView('group',el.dataset.act);
 if(a==='moreSet')rememberRestriction(b);
 if(a==='type')rememberRestriction('kind');
 if(a==='time')rememberRestriction('days');
 if(a==='status')rememberRestriction('status');
 if(env.action?.(a,b,c,el))return;
 if(a==='closeDialog'){modal.close();return}
 if(a==='erase'){clearText();$('#q').focus();return}
 if(a==='reset'){clearSpots();s=start();clearText();startLayers();full=true}
 if(a==='go'){deselect();let [name,x,y]=areas[i];commitQuery(name);moveView(x,y,i?1:0);return}
 if(a==='home'||a==='find'){if(a==='find'){commitQuery(homes[i].addr)}selectHome(i,a==='find');return}
 if(a==='clear')prefs.limit=false;
 if(a==='setMode'){changeMode(s,b);if(s.left==='cluster'||home()&&!inTrip(home()))deselect();announce('Mode changed. Price ranges are saved separately.')}
 if(a==='clear'){Object.assign(s,{min:0,max:0,budgets:{},status:0,kind:-1,days:0,beds:0,bath:0,yard:false});deselect();clearText()}
 if(a==='status')s.status=i;if(a==='type')s.kind=i-1;if(a==='time'){s.days=i;s.status=0}
 if(a==='moreSet'){if(s.left==='cluster')deselect();s[b]=b==='yard'?!s[b]:Number(c);render();dropAction('more',$('[data-act=more]'));menu.querySelector(actSelector(el.dataset.act))?.focus();return}
 if(['status','type','applyBudget','time'].includes(a)&&s.left==='cluster')deselect();
 if(['setMode','clear','type','time','status','applyBudget','moreSet'].includes(a)&&s.left==='cluster')deselect();
 if(a==='save'){s.watch=s.watch.includes(i)?s.watch.filter(v=>v!==i):[...s.watch,i];toast(s.watch.includes(i)?'Saved to Watched':'Removed from Watched')}
 if(a==='watch'||a==='list'){s.left=a;s.focus=null;if(W<=899)s.layerPanel=false}
 if(a==='map'||a==='hide'){deselect();if(a==='map'){s.layerPanel=false;backToCompare=false}}
 if(a==='cluster'){
  const {items}=windowGroups[i];deselect();
  if(s.z>=5){s.left='cluster';s.group=items.map(h=>h.id)}
  else{
   // Keep the group near the click, inset enough to reveal its members.
   const z=s.z+1,scale=scaleAt(W,H,z),box=pairFrame(5);
   const target=(axis,centre,low,high)=>{
    const values=items.map(h=>h[axis]),mid=(Math.min(...values)+Math.max(...values))/2;
    const margin=Math.min(85,Math.max(0,(high-low)/3));
    const screen=axis==='x'?cx(mid):cy(mid);
    return mid-(clamp(screen,low+margin,high-margin)-centre)/scale
   };
   moveView(target('x',W/2,box.left,box.right),target('y',H/2,box.top,box.bottom),z);return
  }
 }
 if(a==='centre'){let t=start();clearText();deselect();moveView(t.x,t.y,0);return}
 if(a==='zoom'){zoom(i);return}
 if(a==='toggle'&&(typeof shownLayers==='undefined'||shownLayers.includes(b))){s.layers=active(b)?s.layers.filter(j=>j!==b):[...s.layers,b]}
 if(a==='school'&&(typeof shownLayers==='undefined'||shownLayers.includes('school'))){let p=schools[i];dialog(p.name,'<b>Illustrative school · '+p.grade+'</b><p class="spaced">A nearby school does not establish an attendance boundary or guarantee enrolment. Check the board for the actual address, program and year.</p>')}
 if(a==='metrics'){let p=visible.map(h=>h.price).sort((a,b)=>a-b);dialog('Market Trends','<b>Current map · Fictional sample</b><p class="spaced">'+p.length+' homes · '+(p.length?'Median displayed price '+money(Math.round((p[Math.floor(p.length/2)]+p[Math.floor((p.length-1)/2)])/2)):'No prices available')+'</p><p class="sub">These invented homes cannot establish a market trend.</p>')}
 if(a==='layers'&&(typeof shownLayers==='undefined'||shownLayers.includes('school')))dialog('Map layers',btn('toggle:school','Schools','outline'));
 render(full)
});
$('#left').onmouseover=e=>{let h=e.target.closest('[data-ref]');if(h)pins.querySelector('[data-act="home:'+h.dataset.ref+'"]')?.classList.add('highlight')};
$('#left').onmouseout=()=>$$('.highlight').forEach(el=>el.classList.remove('highlight'));
window.addEventListener('resize',()=>{if(!$('#startup')){dismiss();render(true);if(!gridActive()&&!baseline&&reading()&&!s.layerPanel)frameHomes()}});

