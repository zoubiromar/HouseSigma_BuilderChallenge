'use strict';
// Public point references stay in tab storage only. A lock refers to
// a coordinate, never a row index. Private pin locks are not restored.
const spotLocks=new Map();
let spotSequence=0,schoolSpot=null,schoolStamp=null;
const lockTypes=['school','care','rail','bus','places','dev','reach'];
const placeGlyph=category=>({library:'book',family:'family'})[category]||category;
const spotGlyph=(t,p)=>t==='places'?placeGlyph(p.category):config[t].icon;
const spotLabel=(t,p)=>t==='reach'?'Destination':t==='places'?placeTypes[p.category]:config[t].label;
const spotKey=(t,p)=>JSON.stringify([t,p.category,p.sourceId,p.id,p.stop,p.code,p.name,p.x,p.y]);
const spotFor=(t,p)=>[...spotLocks.values()].find(o=>o.key===spotKey(t,p));
const spotPoint=(t,p)=>t==='places'?placeData(p.category):layersData[t];
const clusterCount=n=>baseline?n:ic('house',13)+'<span>'+n+'</span>';
Object.assign(paths,{
 house:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 unlock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0M12 14v3',
 supermarket:'M2 4h3l3 12h11l3-9H6M9 20h1m7 0h1M12 8v5m4-5v5',
 pharmacy:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
 cafe:'M3 8h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5ZM17 9h2a3 3 0 0 1 0 6h-2M3 22h15M7 3l1 2m4-2 1 2',
 bakery:'M5 21V11C-2 7 4 2 12 2s14 5 7 9v10ZM8 6l2 3m3-4 2 3',
 dentist:'M12 5C6 1 2 5 4 11c2 4 1 10 4 10 2 0 1-8 4-8s2 8 4 8c3 0 2-6 4-10 2-6-2-10-8-6ZM7 8l1-1'
});

// Always keep the original project coordinates, even as the view zooms.
function clearSpots(){clearSelectionReview();spotLocks.clear();schoolSpot=null;$('#schoolZone').replaceChildren()}
function drawSchoolZone(blocked){
 const node=$('#schoolZone');schoolStamp=null;
 if(!schoolSpot||baseline||!active('school')){node.replaceChildren();return}
 const x=cx(schoolSpot.x),y=cy(schoolSpot.y),scale=k/units;
 // Invented geometry in metres. No catchment data or point-in-polygon test.
 const points=[[-520,-125],[-415,-400],[-36,-355],[80,-490],[401,-360],[365,-160],[535,-65],[438,365],[24,455],[-102,338],[-486,240]];
 const path=points.map(([dx,dy])=>(x+dx*scale)+','+(y+dy*scale)).join(' ');
 // Put the disclaimer on a free edge of the polygon, away from the
 // actual school, home prices and radius controls. The key also stays labelled.
 const candidates=[[0,-330],[-322,-292],[298,-258],[-232,-308],[224,-277],[0,314],[292,252],[-284,200]];
 const anchor=candidates.map(([a,b])=>[x+a*scale,y+b*scale,46,14]).find(([a,b])=>
  !blocked?.(a,b,46,14)&&a>45&&a<W-45&&b>12&&b<H-12&&Math.hypot(a-x,b-y)>45&&
  !lineGroups.some(g=>Math.abs(cx(g.h.x)-a)<(g.number>=0?104:124)&&Math.abs(cy(g.h.y)-b)<55));
 schoolStamp=anchor||null;
 node.innerHTML='<polygon points="'+path+'" fill="#ad3055" fill-opacity=".095" stroke="#a7244c" stroke-width="2.6" stroke-dasharray="8 4"/>'
}
function zoneNote(){
 if(!schoolSpot||!active('school'))return '';
 return '<div class="zoneNote"><div><b>Mock area · No assignment</b><span>'+escapeHTML(schoolSpot.name)+'</span>'+ref(schoolLink,'TDSB address lookup')+'</div>'+btn('clearZone',ic('close',16),'','Hide mock school boundary')+'</div>'
}
function pointActions(t,p,controlsOnly=false){
 if(!p||!lockTypes.includes(t)||typeof showExtras!=='undefined'&&!showExtras)return '';
 const saved=spotFor(t,p);
 const zone=t==='school'&&!controlsOnly?'<div class="zoneHelp"><b>Mock school area</b> · Illustrative only. The outline cannot determine school assignment or enrolment. '+ref(schoolLink,'Check a TDSB address')+'. For other boards, confirm directly.</div>':'';
 return '<div class="spotActions">'+btn('lockPoint',ic(saved?'unlock':'lock',16)+(saved?'Unlock spot':'Lock spot'),saved?'outline':'primary',saved?'Unlock spot':'Lock spot','aria-pressed="'+!!saved+'"')+
  (t==='school'?btn('showZone','See area on map','link'):'<small>Measure from any home, even outside its radius.</small>')+'</div>'+zone
}
// A destination is an input, independent of the reliability of a travel area.
// Never copy a private pin (or its distances) into a nearby summary.
function travelSpot(d){return {...project(...d.point),name:d.name,custom:!!d.custom}}
function showTravelSpot(p){
 if(!p)return;
 modalContext={p};modal.className='';
 const note=p.custom?'Private pin · Omitted from the nearby summary.':'Example location · Confirm your exact destination.';
 dialog(escapeHTML(p.name),pointActions('reach',p)+'<p>'+note+'</p>'+featureInfo('reach',null,home()));
 modal.dataset.view='travelPoint'
}
function saveSpot(t,p){
 const id=++spotSequence,data=spotPoint(t,p),status=quality(t,data);
 if(t==='reach'){
  spotLocks.set(id,{id,t,p:{...p},source:'Map destination',status:p.custom?'Custom pin':'Preset',date:'This view',key:spotKey(t,p),refs:[]});
  return
 }
 const shop=Object.hasOwn(retail,p.category);
 const source=status==='Simulated'?'Illustrative point':shop||t==='rail'&&data.status==='Snapshot'?'OpenStreetMap':'City of Toronto';
 const refs=t!=='places'?[...layerReferences(t)]:shop?[[osmLink,'OpenStreetMap'],['https://openfreemap.org/','OpenFreeMap']]:[[p.category==='library'?libs:families,spotLabel(t,p)],[license,cityNotice]];
 const date=data.fetchedAt?checkedAt(data.fetchedAt):data.date||'Date unknown';
 spotLocks.set(id,{id,t,p:{...p},source,date,status,key:spotKey(t,p),refs})
}
function lockStatus(lock){
 const {t,p}=lock;
 const listed=active(t)&&(t!=='places'||prefs.categories.includes(p.category));
 if(t==='reach'){
  const match=listed&&prefs.dests.map(travelSpot).find(v=>spotKey(t,v)===lock.key);
  return {match,status:lock.status,date:lock.date,note:match?'':'Saved point · Destination inactive'}
 }
 const items=listed&&(t==='dev'?planningPoints(p):config[t].items);
 const match=items&&items.find(v=>spotKey(t,v)===lock.key);
 const data=listed&&spotPoint(t,p),q=match?quality(t,data):null;
 const status=q||(lock.status==='Simulated'?'Simulated':lock.status==='Stale'||data?.failed?'Stale':'Snapshot');
 const date=match?(data.fetchedAt?checkedAt(data.fetchedAt):data.date):lock.date;
 const note=match?(data.failed?'Refresh unavailable':''):listed?'Saved point · '+(data?.failed?'Refresh unavailable':'Not verified in current results'):'Saved point · Layer or type off';
 return {status,date:date||'Date unknown',note,match}
}
function lockedRows(h){
 return [...spotLocks.values()].map(lock=>{
  const {id,t,p,source}=lock,{status,date,note}=lockStatus(lock);
  const row={t,h,p,locked:id,number:paired()?picks.indexOf(h.id):-1,source,date,status,note,
   icon:spotGlyph(t,p),category:p.category||t,key:h.id+'-lock'+id,label:'Locked · '+spotLabel(t,p),caveat:[note,config[t].gap].filter(Boolean).join('. ')};
  setTrip(row,h,p,status,false);
  row.outside=row.metres>radiusFor(h);
  // Use the same rounding as the nearby card for the very same place.
  return row
 })
}
function measureLocks(h){
 const pair=isCompared(h)?picks.map(id=>lockedRows(homes[id])):null;
 return lockedRows(h).map((row,i)=>{
  const meta=[row.status,row.note,row.outside?'Outside radius':'Inside radius'].filter(Boolean).join(' · ');
  const distances=pair?'<span class="lockPair">'+pair.map((rows,j)=>{
   const r=rows[i];
   return '<strong class="'+pairStyle(j)+(h===r.h?' here':'')+'">'+homeNumber(j)+escapeHTML(r.distance)+'</strong>'
  }).join('')+'</span>':'<strong>'+escapeHTML(row.distance)+'</strong>';
  const name=pair?row.p.name+' · '+pair.map((rows,j)=>'Home '+(j+1)+' · '+rows[i].distance).join(' · '):rowTitle(row)+' · '+row.distance;
  return btn('spot:'+row.locked,ic(row.icon,16)+'<span>'+escapeHTML(row.p.name)+'<small>'+escapeHTML(meta)+'</small></span>'+distances,'lockDistance',name+' straight line · '+meta)
 }).join('')
}
function lockSection(h){
 if(!spotLocks.size||typeof showExtras!=='undefined'&&!showExtras)return '';
 return '<section class="homeLocks"><div class="between"><strong>'+ic('lock',15)+' Locked spots</strong>'+btn('manageLocks','Manage','link')+'</div><small>Solid lines · Straight-line distance</small>'+measureLocks(h)+'</section>'
}
function lockDock(){
 if(!spotLocks.size||typeof showExtras!=='undefined'&&!showExtras)return '';
 return btn('manageLocks',ic('lock',15)+'Locked ('+spotLocks.size+')<span>'+(mapHomes().length?'Solid · straight line':'Choose a home')+'</span>'+ic('arrow',14),'lockDock','Manage locked spots · '+spotLocks.size+' · Straight lines')
}
function spotOrigins(id,group=originHomes()){
 return group.map(h=>{
  const r=lockedRows(h).find(row=>row.locked===id);
  return '<p class="'+pairStyle(r.number)+'">'+(r.number>=0?homeNumber(r.number):'')+escapeHTML(h.addr)+' · <b>'+escapeHTML(r.distance)+'</b>'+(r.outside?' · Outside radius':'')+'</p>'
 }).join('')
}
function manageLocks(){
 const group=originHomes();
 const list=[...spotLocks.values()].map(o=>{
  const {status,date,note}=lockStatus(o);
  return '<section class="savedSpot"><div class="between">'+btn('spot:'+o.id,ic(spotGlyph(o.t,o.p),17)+escapeHTML(o.p.name),'link')+btn('unlock:'+o.id,'Unlock','outline','Unlock '+o.p.name)+'</div>'+
   '<small>'+escapeHTML([spotLabel(o.t,o.p),o.source,status,date,note].filter(Boolean).join(' · '))+'</small>'+
   spotOrigins(o.id,group)+'</section>'
 }).join('');
 modal.className='';
 dialog('Locked spots','<p>Solid lines show straight-line distances, not travel routes. Dashed lines show ordinary nearby distances. This tab rechecks public locks on reload. Keep their layers on. Private pin locks are omitted on reload. Shared links exclude all locks.</p>'+
  (!group.length?'<p>Choose a home to see distances.</p>':'')+list+(spotLocks.size?btn('fitSpots','Fit homes & locked spots','primary spaced'):'<p>No locked spots.</p>'));
 modal.dataset.view='locks'
}
function viewSpot(id,origin=home()){
 const lock=spotLocks.get(id);if(!lock)return;
 const {match,status,date,note}=lockStatus(lock);
 if(match){if(lock.t==='reach')showTravelSpot(match);else showInfo(lock.t,match,origin);return}
 modal.className='';
 dialog(escapeHTML(lock.p.name),'<b>Locked · '+escapeHTML(spotLabel(lock.t,lock.p))+'</b><p>'+escapeHTML([lock.source,status,date,note].filter(Boolean).join(' · '))+'</p><p>'+escapeHTML(config[lock.t].gap)+'</p>'+
  (originHomes().length?'<b>Straight-line distances</b>'+spotOrigins(id):'')+
  '<p>'+lock.refs.map(([url,label])=>ref(escapeHTML(url),escapeHTML(label))).join(' · ')+'</p>'+btn('unlock:'+id,'Unlock spot','outline')+btn('manageLocks','All locked spots','link'));
 modal.dataset.view='savedSpot';modalContext={id}
}
function spotAction(a,b){
 if(typeof showExtras!=='undefined'&&!showExtras&&['clearZone','showZone','lockPoint','unlock','spot','manageLocks','fitSpots'].includes(a))return true;
 if(a==='travelPoint'){const d=prefs.dests[+b];if(d)showTravelSpot(travelSpot(d));return true}
 if(a==='clearZone'){schoolSpot=null;render();map.focus({preventScroll:true});return true}
 if(a==='showZone'&&schoolSpot){
  modal.close();s.layerPanel=false;render();const {x,y}=schoolSpot;
  const f=fitView({west:x-540/units,east:x+540/units,north:y-495/units,south:y+465/units},W,H,pairFrame(6));
  if(f)moveView(f.x,f.y,f.z);
  if(!f||f.clipped)toast('The full mock area may extend beyond this view.');
  map.focus({preventScroll:true});return true
 }
 if(a==='lockPoint'){
  const t=modal.dataset.view==='travelPoint'?'reach':modal.dataset.view,p=modalContext?.p;
  if(!p||!lockTypes.includes(t))return true;
  const existing=spotFor(t,p);
  if(existing)spotLocks.delete(existing.id);else saveSpot(t,p);
  render();modal.querySelector('.spotActions').outerHTML=pointActions(t,p,true);
  modal.querySelector('[data-act="lockPoint"]').focus({preventScroll:true});
  announce(p.name+(existing?' unlocked':' locked')+'. '+spotLocks.size+' locked spots.');return true
 }
 if(a==='unlock'){spotLocks.delete(+b);render();manageLocks();return true}
 if(a==='spot'){viewSpot(+b);return true}
 if(a==='manageLocks'){manageLocks();return true}
 if(a==='fitSpots'){
  modal.close();s.layerPanel=false;render();
  const points=[...mapHomes(),...[...spotLocks.values()].map(o=>o.p)];
  if(points.length){
   const xs=points.map(o=>o.x),ys=points.map(o=>o.y);
   const f=fitView({west:Math.min(...xs)-50,east:Math.max(...xs)+50,north:Math.min(...ys)-50,south:Math.max(...ys)+50},W,H,pairFrame(24));
   if(f)moveView(f.x,f.y,f.z)
  }
  return true
 }
 return false
}

// Render the final frame immediately so rapid gestures never operate on an
// intermediate camera. Animate the whole map (including pins) as one unit.
let cameraAnimation;
function moveView(x,y,z=s.z){
 const from={x:s.x,y:s.y,k};
 cameraAnimation?.cancel();
 Object.assign(s,{x,y,z});render(true);
 if(!map.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const dx=(s.x-from.x)*from.k,dy=(s.y-from.y)*from.k;
 if(Math.abs(dx)+Math.abs(dy)<2&&from.k===k)return;
 const step=Math.min(1,Math.min(W,H)*.45/Math.max(1,Math.hypot(dx,dy)));
 cameraAnimation=map.animate([{transform:'translate('+dx*step+'px,'+dy*step+'px) scale('+clamp(from.k/k,.69,1.45)+')'},
  {transform:'none'}],{duration:245,easing:'cubic-bezier(.18,.75,.28,1)'})
}
map.addEventListener('pointerdown',()=>cameraAnimation?.cancel(),true);
map.addEventListener('wheel',()=>cameraAnimation?.cancel(),{passive:true});
function revealHome(h){
 // Use the marker itself before resorting to the conservative fit rectangle.
 // For example, a pin below the legend does not need to move sideways.
 const pin=$('#pins '+actSelector((isCompared(h)?'switchHome:':'home:')+h.id));
 if(pin){
  const b=pin.getBoundingClientRect(),root=main.getBoundingClientRect();
  const clear=b.left>=root.left+3&&b.top>=root.top+3&&b.right<=root.right-3&&b.bottom<=root.bottom-3;
  const panels=document.querySelectorAll('#left .side,#right .overview,#right .layersPanel,#legend,#tools,#sourceTray button,#status .notice');
  if(clear&&![...panels].some(el=>{
   const p=el.getBoundingClientRect();
   return p.width&&p.height&&b.left<p.right+3&&b.right>p.left-3&&b.top<p.bottom+3&&b.bottom>p.top-3
  }))return
 }
 const bounds=pairFrame(8),x=cx(h.x),y=cy(h.y);
 const w=paired()?59:80;
 const l=bounds.left+w,r=bounds.right-w,top=bounds.top+44,bottom=bounds.bottom-12;
 // Only move as far as the nearest clear edge. A zoom change is always explicit.
 const tx=l>r?(bounds.left+bounds.right)/2:clamp(x,l,r);
 const ty=top>bottom?(bounds.top+bounds.bottom)/2:clamp(y,top,bottom);
 if(Math.abs(x-tx)+Math.abs(y-ty)>1)moveView(s.x+(x-tx)/k,s.y+(y-ty)/k)
}
// A price, school or destination marker is painted above the SVG. Reserve
// those endpoints first, even if their lines come later in render order.
function labelObstacles(){
 const boxes=[];
 if(!spotLocks.size)return boxes;
 for(const g of lineGroups){
  const x=cx(g.h.x),y=cy(g.h.y);
  boxes.push([x,y-7,g.number>=0?56:78,41]);
  for(const r of drawnRows(g.rows)){
   const school=r.t==='school';
   boxes.push([cx(r.p.x),cy(r.p.y)-(school?10:0),school?34:22,r.locked?28:19])
  }
 }
 if(schoolStamp)boxes.push(schoolStamp);
 if(active('reach'))for(const d of prefs.dests){
  const p=project(...d.point);boxes.push([cx(p.x),cy(p.y),23,23])
 }
 return boxes
}
function lineLabel(row,x,y,u,v,bounds,obstacles,blocked){
 if(!row.locked)return '';
 const name=row.number>=0?'Home '+(row.number+1):row.h.addr;
 const len=Math.hypot(u-x,v-y);
 const labels=row.number>=0?[name,String(row.number+1)]:[name];
 for(const origin of labels){
  const text=origin+' · '+row.distance;
  const w=Math.ceil(text.length*6.4)+26,h=22;
  for(const fraction of [.46,.62,.32,.76,.2,.1,.05]){
   const a=x+(u-x)*fraction,b=y+(v-y)*fraction;
   if(len*fraction<60||len*(1-fraction)<38||a-w/2<bounds.left||a+w/2>bounds.right||b-h/2<bounds.top||b+h/2>bounds.bottom)continue;
   if(blocked?.(a,b,w/2+2,h/2+1))continue;
   if(reserved.some(([cx,cy,r,s])=>r>6&&Math.abs(cx-a)<r+w/2&&Math.abs(cy-b)<s+h/2))continue;
   if(obstacles.some(([px,py,rx,ry])=>Math.abs(px-a)<w/2+rx&&Math.abs(py-b)<h/2+ry))continue;
   reserved.push([a,b,w/2+2,h/2+1]);
   return '<g aria-hidden="true" class="lockLineLabel '+pairStyle(row.number)+'" data-line-label="'+row.key+'" transform="translate('+(a-w/2)+' '+(b-h/2)+')"><rect width="'+w+'" height="'+h+'" rx="6"/><path d="'+paths.lock+'" transform="translate(6 4) scale(.56)"/><text x="23" y="15">'+escapeHTML(text)+'</text></g>'
  }
 }
 return ''
}
function mapLocks(put){
 for(const lock of spotLocks.values()){
  const {id,t,p}=lock;
  if(t==='reach'&&lockStatus(lock).match)continue; // Keep travel lettering on the active pin.
  const c=spotGlyph(t,p);
  const cls=t==='school'?'school':t==='dev'||t==='places'?'poi symbol '+(t==='places'?'serviceIcon ':'')+c+' '+(p.category||''):'poi poi-'+t;
  const symbol=ic(c,16)+(t==='school'?escapeHTML(p.grade||'')+(schoolScope(p)==='unknown'?' ?':''):'');
  const x=cx(p.x),y=cy(p.y),school=t==='school';
  const badge='<span class="miniLock">'+ic('lock',12)+'</span>';
  const title='Locked · '+p.name+' · '+spotLabel(t,p)+' · '+lockStatus(lock).status;
  const pin=(content,dx,dy,extra,w)=>put('spot:'+id,content+badge,title,x+dx,y+dy,cls+' lockedPin'+extra,w,19);
  if(pin(symbol,0,school?-10:0,'',school?35:20))continue;
  // Keep the lock accessible beside a price tag. Drop the grade before
  // displacing the glyph. A short leader points back to the saved coordinate.
  if(school&&pin(ic(c,16),0,-10,'',20))continue;
  for(const [dx,dy] of [[0,23],[0,-25],[26,0],[-26,0],[0,-42],[0,42],[44,0],[-44,0],[0,61],[0,-61]]){
   const leader='<i aria-hidden="true" class="lockLeader" style="width:'+Math.abs(dx||dy)+'px;transform:rotate('+Math.atan2(-dy,-dx)+'rad)"></i>';
   if(pin(leader+ic(c,16),dx,dy,' offsetLock',20))break
  }
 }
}
function lockCompare(group){
 if(!spotLocks.size)return '';
 const columns=group.map(h=>lockedRows(h));
 let html='<section class="line lockCompare"><h3>'+ic('lock',16)+' Locked spots</h3><small>Solid lines · Straight-line distance, including outside each radius</small>';
 for(const [i,row] of columns[0].entries()){
  html+='<h4>'+escapeHTML(row.p.name)+'</h4><div class="duo">'+columns.map((col,j)=>'<div>'+homeNumber(j)+' <b>'+escapeHTML(col[i].distance)+'</b> · '+(col[i].outside?'Outside':'Inside')+' radius</div>').join('')+'</div><small>'+escapeHTML([row.label,row.source,row.status,row.date,row.note].filter(Boolean).join(' · '))+'</small>'
 }
 return html+'</section>'
}
function lockSummary(h,lines){
 if(!spotLocks.size)return;
 lines.push('','• Locked spots · Straight-line distances, not travel routes');
 for(const r of lockedRows(h))lines.push(r.p.custom?'  Private destination withheld':'  '+r.p.name+' · '+r.distance+' · '+(r.outside?'Outside radius':'Inside radius')+' · '+r.status+' · '+r.source+' · '+r.date+(r.note?' · '+r.note:''))
}
function lockSources(lines){
 if(!spotLocks.size)return;
 const seen=new Set();
 lines.push('','Locked points · Distances refer to the saved coordinates. Verify entrances and current details.');
 for(const {t,refs,p} of spotLocks.values()){
  if(p.custom)continue;
  if(!seen.has(t))lines.push(config[t].label+' · '+config[t].gap);
  seen.add(t);
  for(const [url,label] of refs){
   if(!seen.has(url)&&!lines.some(line=>line.endsWith(url)))lines.push(label+' · '+url);
   seen.add(url)
  }
 }
}
