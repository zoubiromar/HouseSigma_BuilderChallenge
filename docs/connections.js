'use strict';
// Each row belongs to one home. TTC stops always require an explicit selection.
// Polygon and reach layers retain their own interpretations and never get lines.
function mapHomes(){
 if(baseline)return [];
 const group=paired()?picks.map(i=>homes[i]):[];
 if(home()&&s.left==='detail'&&!group.includes(home()))group.push(home());
 return group
}
function setTrip(row,h,p,status,inside=true){
 row.p=p;
 row.metres=len(h,p)*units;
 row.distance=row.metres<25?'<25 m':Math.round(row.metres/10)*10+' m';
 row.routeKey=[h.id,h.x,h.y,p.x,p.y].join(',');
 const coveredPair=inside&&inWindow(h)&&inWindow(p);
 const usablePoint=coveredPair&&['Live','Snapshot'].includes(status);
 row.allowWalk=usablePoint;
 row.driveEligible=usablePoint&&row.metres>0;
 row.mockTripEligible=coveredPair&&['Live','Snapshot','Simulated'].includes(status)&&Number.isFinite(row.metres)&&row.metres>0;
 return row
}
function lineRows(h){
 const rows=[];
 const number=paired()?picks.indexOf(h.id):-1;
 for(const t of ordered()){
  if(t==='reach'||t==='flood')continue;
  const places=t==='places';
  const nearby=places&&inWindow(h)?nearbyPoints(h,t):[];
  for(const category of places?prefs.categories:[t]){
   const shop=places&&Object.hasOwn(retail,category);
   const data=places?placeData(category):layersData[t];
   const status=quality(t,data);
   const label=places?placeTypes[category]:config[t].label;
   const source=shop?'OSM':status==='Simulated'?'Illustrative':t==='rail'&&data?.date&&!data?.fetchedAt?'OSM':'City of Toronto';
   const row={h,t,category,number,status,label,key:h.id+'-'+category,
    icon:places?shop?category:category==='family'?'family':'book':config[t].icon,
    date:data?.fetchedAt?(data.status==='Snapshot'?'Captured ':'Checked ')+checkedAt(data.fetchedAt):data?.date||'Date unknown',
    source,
    caveat:({school:'Assignment and enrolment unconfirmed.',care:'Availability unknown.',park:'Entrance unknown.',
     dev:'Proposal address only. Boundaries, approval and construction unconfirmed.',bus:'Service unconfirmed.',rail:'Station point only. Service unconfirmed.'})[t]||'Hours and access unverified.'};
   rows.push(row);
   if(!inWindow(h)||shop&&!shopBounds(h)){row.gap=row.status='Out of coverage';continue}
   if(!['Live','Snapshot','Simulated','Stale'].includes(status)){
    row.gap=status==='Loading'?'Loading…':status==='Out of coverage'?status:'Unavailable';continue
   }
   const item=places?nearby.find(a=>a.p.category===category):measure(h,t);
   const p=item?.p;
   if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||len(h,p)*units>radiusFor(h)){
    if(item?.name==='Out of coverage')row.status='Out of coverage';
    row.gap=places?'None mapped in radius':item?.name||'No mapped point';continue
   }
   setTrip(row,h,p,status,!shop||shopBounds(p));
   if(t==='dev'&&!p.addresses)row.caveat='Approximate sample point. '+row.caveat;
   if(t==='school'&&p.system)row.caveat=schoolDescription(p)+' · '+row.caveat;
   if(t==='bus')row.caveat='Chosen stop. Check route, direction and service with TTC.';
  }
 }
 return rows
}
const linksMap=$('#linksMap');
let lineGroups=[],walkId=0;
const walkCache=new Map(),pendingWalks=new Map(),retryWalkAt=new Map();
const lineByKey=key=>lineGroups.flatMap(g=>g.rows).find(r=>r.key===key&&r.p);
function receiveWalk({id,route,error}){
 const job=pendingWalks.get(id);
 if(!job)return;
 clearTimeout(job.timer);pendingWalks.delete(id);
 const valid=!error&&Number.isFinite(route?.metres)&&route.metres>0&&Number.isInteger(route.minutes)&&route.minutes>0;
 walkCache.set(job.key,valid?route:null);
 // Recheck technical failures on later interaction. A disconnected route
 // is a stable result for the current snapshot and coordinates.
 if(error||route===undefined)retryWalkAt.set(job.key,Date.now()+15000);
 if(walkCache.size>150){
  const old=walkCache.keys().next().value;walkCache.delete(old);retryWalkAt.delete(old)
 }
 refreshWalkReadouts(job.key)
}
function failWalks(){for(const id of [...pendingWalks.keys()])receiveWalk({id})}
const walkPending=row=>[...pendingWalks.values()].some(job=>job.key===row.routeKey);
function requestWalk(row){
 if(!row.allowWalk||walkPending(row))return;
 if(retryWalkAt.has(row.routeKey)&&Date.now()>=retryWalkAt.get(row.routeKey)){
  retryWalkAt.delete(row.routeKey);walkCache.delete(row.routeKey)
 }
 if(walkCache.has(row.routeKey))return;
 const id=++walkId;
 pendingWalks.set(id,{key:row.routeKey,timer:setTimeout(()=>receiveWalk({id}),14000)});
 const xy=p=>({x:p.x,y:p.y});
 try{ensureNetwork().postMessage({kind:'walkLine',id,from:xy(row.h),to:xy(row.p)})}
 catch{receiveWalk({id})}
}
const walkNetwork={status:'Snapshot',date:'2026-12-14'};
function networkStamp(){return 'OSM · '+quality('reach',walkNetwork)+' '+walkNetwork.date}
function walkText(row){
 if(!row.allowWalk)return 'Unavailable';
 const result=walkCache.get(row.routeKey);
 if(result===undefined)return walkPending(row)?'Checking paths…':'Focus for estimate';
 return result?'≈ '+result.minutes+' min · '+Math.max(1,Math.round(result.metres))+' m':'Unavailable'
}
function walkNote(row){
 if(useMockWalk(row))return (row.allowWalk?'No walking route returned':'Illustrative location')+' · '+mockWalkNote;
 if(!row.allowWalk)return row.status==='Simulated'?'Illustrative location':row.status==='Stale'?'Stale location':'Outside routing coverage';
 if(!walkCache.has(row.routeKey))return 'Local pedestrian network';
 return walkCache.get(row.routeKey)?'4.8 km/h · Access links up to 75 m':'Walking path or network unavailable';
}
function walkSourceNote(row){
 return (useMockWalk(row)?'':networkStamp()+' · ')+walkNote(row)
}
function rowTitle(r){
 return (r.number>=0?'Home '+(r.number+1)+' · ':'')+r.h.addr+' to '+r.p.name
}
function localDriveMode(){
 const mode=document.documentElement.dataset.localDrive;
 // A public map may show clearly labelled, on-device fictional trips.
 // Only the isolated loopback drive server can offer a provider action.
 if(!mode&&document.body?.dataset?.routePreview==='mock')return 'mock';
 return location.hostname==='127.0.0.1'&&['mock','demo'].includes(mode)?mode:''
}
// Mock trip estimates are independent of location provenance. Keep them
// out of the pedestrian route cache, path preview and real driving flow.
const mockWalkNote='Mock walk uses 1.2 × straight-line distance at 4.8 km/h, without a mapped path';
const mockDriveNote='Mock drive uses 1.3 × straight-line distance at 25 km/h. No road or traffic data.';
function mockTripText(metres,factor,kmh){
 const distance=Math.ceil(metres*factor/10)*10;
 const minutes=Math.ceil(distance*60/(kmh*1000));
 return '≈ '+minutes+' min · '+(distance<1000?distance+' m':(distance/1000).toFixed(2)+' km')
}
function useMockWalk(row){
 // A missing cache entry can still be pending. Only null denotes a finished
 // check with no usable route. Simulated points bypass the graph entirely.
 return row.mockTripEligible&&localDriveMode()==='mock'&&
  (!row.allowWalk||walkCache.get(row.routeKey)===null)
}
function walkField(row,graphBadge=''){
 if(useMockWalk(row)){
  return '<span>Walk <span class="mockWalk">Mock</span></span><b>'+mockTripText(row.metres,1.2,4.8)+'</b>'
 }
 return '<span>Walk route'+graphBadge+'</span><b>'+walkText(row)+'</b>'
}
function driveField(row){
 const mode=localDriveMode();
 if(mode==='mock'&&row.mockTripEligible){
  return '<span>Drive <span class="mockDrive">Mock</span></span><b>'+mockTripText(row.metres,1.3,25)+'</b>'
 }
 const heading='<span>Drive route</span>';
 if(mode!=='demo'||!row.driveEligible)return heading+'<b>Unavailable</b>';
 // Real route content stays in a separate map-free document. Opening the
 // confirmation page does not itself authorize a provider request.
 const [lng,lat]=lonLat(row.p);
 const trip={id:row.h.id,home:row.h.addr,place:row.p.name,lat,lng,status:row.status};
 const name='Check driving time from '+row.h.addr+' to '+row.p.name+' in a separate tab';
 return heading+'<form class="driveForm" action="/drive" method="post" target="_blank" rel="noopener">'+
  '<input type="hidden" name="trip" value="'+escapeHTML(JSON.stringify(trip))+'">'+
  '<button type="submit" class="driveAction" aria-label="'+escapeHTML(name)+'" title="'+escapeHTML(name)+'">Check time ↗</button></form>'
}
function routeValues(r){
 if(r.locked)return '<div class="lockedValue"><b>'+escapeHTML(r.distance)+' straight line</b> · '+(r.outside?'Outside radius':'Inside radius')+' · Not a route</div>';
 const graph=r.allowWalk&&walkCache.get(r.routeKey)?' '+statePill(quality('reach',walkNetwork)):'';
 // The street graph is bundled. A new place lookup never makes a route live.
 const scope=r.status==='Live'?'<div class="tripScope">'+statePill('Partially live')+' Only location data is live</div>':'';
 return scope+'<div class="routeValues"><div><span>Straight line</span><b>'+(r.metres>=25?'≈ ':'')+escapeHTML(r.distance)+'</b></div>'+
  '<div>'+walkField(r,graph)+'</div>'+
  '<div>'+driveField(r)+'</div></div>'
}
// Bind asynchronous results to the exact home and facility in the open dialog.
function showPointTrip(t){
 const target=modal.querySelector('#pointTrip');
 if(!target||!modal.open||modal.dataset.view!==t)return;
 const {h,p}=modalContext;
 if(!h||!p)return;
 const shop=t==='places'&&Object.hasOwn(retail,p.category);
 const status=quality(t,t==='places'?placeData(p.category):layersData[t]);
 const row=setTrip({h,t,status},h,p,status,!shop||shopBounds(h)&&shopBounds(p));
 modalContext.trip=row;
 requestWalk(row);
 displayPointTrip(row)
}
function displayPointTrip(row){
 const target=modal.querySelector('#pointTrip');
 if(!target||modalContext?.trip!==row||!modal.open||modal.dataset.view!==row.t)return;
 const route=row.allowWalk&&walkCache.get(row.routeKey);
 const preview=route?.path?.length>1?'<details class="walkPreview"><summary>Walking route · '+route.minutes+' min estimate</summary>'+
 '<canvas width="920" height="370" role="img" aria-label="'+escapeHTML('Walking path from '+row.h.addr+' to '+row.p.name+'. '+walkText(row))+'"></canvas>'+
 '<small>H = home · P = place · Dashed access links<br>© '+ref(osmLink,'OpenStreetMap contributors')+' · OpenFreeMap</small></details>':'';
 const mode=localDriveMode();
 const driveNote=mode==='mock'&&row.mockTripEligible?mockDriveNote:
  mode==='demo'&&row.driveEligible?'Check driving time in a separate tab.':'Driving data unavailable.';
 target.innerHTML=routeValues(row)+preview+'<small>'+escapeHTML(walkSourceNote(row))+
  '. Check entrances, crossings and accessibility. '+driveNote+'</small>';
 if(preview)drawWalkPreview(target.querySelector('canvas'),row,route.path)
}
function drawWalkPreview(canvas,{h,p},path){
 // Same projected coordinates and vector tiles as the main map. Only the
 // continuous, foot-traversable graph edges receive the solid stroke.
 const ctx=canvas.getContext('2d'),w=canvas.width,height=canvas.height;
 if(!ctx)return;
 const a=[h.x,h.y],b=[p.x,p.y],points=[a,...path,b];
 const xs=points.map(q=>q[0]),ys=points.map(q=>q[1]);
 const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
 const z=Math.min(6,(w-96)/(right-left||1),(height-96)/(bottom-top||1));
 const dx=(w-z*(right+left))/2,dy=(height-z*(top+bottom))/2;
 ctx.fillStyle='#e9edec';ctx.fillRect(0,0,w,height);
 ctx.setTransform(z,0,0,z,dx,dy);
 for(const [x,y,d] of tiles){
  if(x*z+dx>w||y*z+dy>height||(x+4096)*z+dx<0||(y+4096)*z+dy<0)continue;
  ctx.save();ctx.beginPath();ctx.rect(x,y,4096,4096);ctx.clip();
  for(const [key,c] of Object.entries({grass:'#cce9c7',wood:'#b8deb5',park:'#b9e7bd',building:'#d6dddd',water:'#a1d4ef'})){
   if(d[key]){ctx.fillStyle=c;ctx.fill(d[key],'evenodd')}
  }
  for(const [key,width] of Object.entries({river:5,path:2,service:4,minor:7,tertiary:8,secondary:10,primary:12})){
   if(d[key]){ctx.strokeStyle=key==='river'?'#96ccea':'white';ctx.lineWidth=width/z;ctx.stroke(d[key])}
  }
  ctx.restore()
 }
 ctx.resetTransform();ctx.lineJoin='round';ctx.lineCap='round';
 function stroke(list,dashed){
  ctx.beginPath();list.forEach(([x,y],i)=>i?ctx.lineTo(x*z+dx,y*z+dy):ctx.moveTo(x*z+dx,y*z+dy));
  ctx.lineWidth=14;ctx.strokeStyle='white';ctx.stroke();ctx.setLineDash(dashed?[7,10]:[]);
  ctx.lineWidth=8;ctx.strokeStyle=dashed?'#3d5564':'#006e76';ctx.stroke();ctx.setLineDash([])
 }
 stroke([a,path[0]],true);stroke([path.at(-1),b],true);stroke(path,false);
 for(const [[x,y],symbol,col] of [[a,'H','#005761'],[b,'P','#a63c20']]){
  ctx.beginPath();ctx.arc(x*z+dx,y*z+dy,23,0,2*Math.PI);ctx.fillStyle=col;ctx.fill();
  ctx.strokeStyle='white';ctx.lineWidth=4;ctx.stroke();
  ctx.font='bold 25px Arial';ctx.textAlign='center';ctx.fillStyle='white';ctx.fillText(symbol,x*z+dx,y*z+dy+9)
 }
}
function refreshWalkReadouts(key){
 if(typeof tripWalkReady==='function'&&String(key).startsWith('trip:'))tripWalkReady(key);
 refreshHighlight(key);
 if(modal.open&&modalContext?.trip?.routeKey===key)displayPointTrip(modalContext.trip);
 if(!modal.open||modal.dataset.view!=='distances')return;
 for(const r of lineGroups.flatMap(g=>g.rows)){
  if(!r.p||r.routeKey!==key)continue;
  const values=modal.querySelector('[data-trip="'+r.key+'"]');
  if(values)values.innerHTML=routeValues(r)+(r.locked?'':'<small>'+escapeHTML(walkNote(r))+'</small>')
 }
}
function showDistances(){
 const fromCompare=modal.open&&(modal.dataset.view==='compare'||modal.dataset.view==='distances'&&!!modal.querySelector('[data-act="compare"]'));
 const groups=fromCompare?lineGroups.filter(g=>g.number>=0):lineGroups;
 for(const {rows} of groups)for(const row of rows)if(row.p)requestWalk(row);
 const group=groups.map(({h,number,rows})=>{
  const heading=(number>=0?homeNumber(number):'')+escapeHTML(h.addr)+' · '+radiusLabel(h)+' radius';
  const body=rows.map(r=>{
   const title='<b>'+escapeHTML(r.label)+'</b>'+statePill(r.status);
   const details=r.p?'<p>'+escapeHTML(r.p.name)+'</p><div data-trip="'+r.key+'">'+routeValues(r)+'<small>'+escapeHTML(walkNote(r))+'</small></div>':'<p>'+escapeHTML(r.gap)+' · Travel times unavailable</p>';
   return '<section class="routeRow"><div class="between">'+title+'</div>'+details+'<small>'+escapeHTML('Location · '+r.source+' · '+r.date)+'</small><small>'+escapeHTML(r.caveat)+'</small></section>'
  }).join('');
  return '<article class="routeList '+pairStyle(number)+'"><h3>'+heading+'</h3>'+(body||'<p>Turn on a place layer to see distances.</p>')+'</article>'
 }).join('');
 const mode=localDriveMode();
 const driveNote=mode==='mock'?mockDriveNote:mode==='demo'?'Driving checks open separately where enabled.':'Driving data unavailable.';
 modal.className='distanceDialog';
 dialog('Nearby distances','<p>Nearest mapped places within each home’s straight-line radius. Locked spots can also be outside it. '+(active('bus')?'TTC stops appear only when chosen for a home. ':'')+'Partial coverage. Addresses may differ from entrances or parcel edges.</p>'+
  '<p class="info">Walk routes use the '+ref(osmLink,'OpenStreetMap')+' street graph ('+escapeHTML(networkStamp())+') and access links up to 75 m at 4.8 km/h. Paths, crossings and accessibility are unverified. '+driveNote+'</p>'+
  '<div class="tripGrid">'+group+'</div><p>Check source dates and limits. School assignment, availability and construction are unconfirmed.</p>'+
  (fromCompare?btn('compare','Back to comparison','outline spaced'):''));
 modal.dataset.view='distances'
}


// Keep the underlying rows available to place details and comparisons even
// when Closest places hides the map geometry and its editing targets.
let reserved=[];
const drawnRows=rows=>rows.filter(r=>r.p&&(r.locked||prefs.closest&&r.category!=='cafe'&&!rows.some(o=>o.locked&&o.t===r.t&&o.p.x===r.p.x&&o.p.y===r.p.y)));
function closestList(){
 if(!prefs.closest||!hasPoints())return '';
 const groups=lineGroups.filter(g=>g.rows.length);
 if(!groups.length)return '';
 const cats=new Map();
 for(const {rows} of groups)for(const row of drawnRows(rows)){
  if(row.locked)continue;
  if(!cats.has(row.category))cats.set(row.category,[]);
  cats.get(row.category).push(row)
 }
 const list=[...cats.values()].map(rows=>{
  const r=rows[0];
  return '<div class="closestRow"><span>'+escapeHTML(lineNames[r.category]||r.label)+'</span>'+
   rows.map(o=>btn('nearest:'+o.key,(o.number>=0?homeNumber(o.number):'')+escapeHTML(o.distance),
    'tripLink '+pairStyle(o.number),rowTitle(o)+' · '+o.distance+' straight line · '+o.status)).join('')+'</div>'
 }).join('');
 return '<div class="closestList" aria-label="Closest places by straight-line distance">'+
  (list?'<small>Dashed · Straight line</small>'+list:btn('distances','See all distances','link'))+'</div>'
}
function drawConnections(blocked){
 let rings='',links='',tags='',grips='',labels='';
 reserved=[];
 if(!prefs.closest&&!spotLocks.size){
  linksMap.replaceChildren();
  syncMapEdits();
  return
 }
 const bounds=lineGroups.length?pairFrame(4):null,obstacles=labelObstacles();
 for(const {h,number,rows} of lineGroups){
  const x=cx(h.x),y=cy(h.y),cls=pairStyle(number);
  const focus=s.focus===h.id&&s.left==='detail'?' currentOrigin':'';
  if(prefs.closest){
  const radius=radiusFor(h)*k/units,circle=' cx="'+x+'" cy="'+y+'" r="'+radius+'"';
  const editable=pickPoint<0&&canEditRadius(h.id);
  rings+='<g data-radius-home="'+h.id+'" class="radiusGroup '+cls+focus+'"><circle class="radiusRim"'+circle+'/><circle class="radiusFill"'+circle+'/>'+
   (editable?'<circle class="radiusHit" data-edge="'+h.id+'"'+circle+'/>':'')+'</g>';
  if(editable)grips+=radiusGrip(h,number,x,y,radius,bounds,blocked);
  if(bounds&&(W>=600||!paired())){
   for(const sign of number===1?[1,-1]:[-1,1]){
    const v=y+sign*radius;
    if(blocked?.(x,v,50,13)||x<bounds.left+52||x>bounds.right-52||v<bounds.top+14||v>bounds.bottom-14)continue;
    if(reserved.some(([a,b])=>Math.abs(x-a)<102&&Math.abs(v-b)<28))continue;
    if(lineGroups.some(g=>Math.abs(cx(g.h.x)-x)<128&&Math.abs(cy(g.h.y)-v)<50))continue;
    tags+='<g aria-hidden="true" '+(editable?'data-edge="'+h.id+'" ':'')+'class="radiusTag '+cls+'" transform="translate('+x+' '+v+')"><rect x="-49" y="-10" width="98" height="20" rx="10"/><text class="radiusName" text-anchor="middle" y="4">'+radiusLabel(h)+' radius</text></g>';
    reserved.push([x,v,50,13]);break
   }
  }
  }
  for(const row of drawnRows(rows)){
   const u=cx(row.p.x),v=cy(row.p.y);
   if(Math.max(x,u)<0||Math.max(y,v)<0||Math.min(x,u)>W||Math.min(y,v)>H)continue;
   const ends=' x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'"';
   const desc=rowTitle(row)+' · '+row.label+' · '+row.distance+' straight line · '+row.status+'. Open highlights';
   links+='<g role="button" aria-haspopup="dialog" aria-controls="lineTip" aria-expanded="false" class="connection '+cls+(row.locked?' lockedLine':'')+'" tabindex="0" data-act="line:'+row.key+'" data-line="'+row.key+'" aria-label="'+escapeHTML(desc)+'">'+
    '<line class="lineRim"'+ends+'/><line class="distanceLine"'+ends+'/>'+
    '<circle class="lineEnd" cx="'+u+'" cy="'+v+'" r="4"/><line class="lineTouch"'+ends+'/></g>';
   labels+=lineLabel(row,x,y,u,v,bounds,obstacles,blocked);
   for(let j=1,n=Math.min(80,Math.ceil(Math.hypot(u-x,v-y)/14));j<n;j++)reserved.push([x+(u-x)*j/n,y+(v-y)*j/n,6,6]);
  }
 }
 linksMap.innerHTML=rings+links+tags+labels+grips;
 syncMapEdits()
}
function openNearest(key,marker=false){
 const row=lineByKey(key);
 if(!row||pickPoint>=0)return;
 if(row.locked){viewSpot(row.locked,row.h);return}
 if(!prefs.closest||!active(row.t)||row.category==='cafe')return;
 dismiss();showInfo(row.t,row.p,marker?(reading()?home():null):row.h)
}
function activateLine(event){
 const label=event.target.closest('[data-line-label]');
 const node=label?lineNode(label.dataset.lineLabel):event.target.closest('[data-line]');
 if(!node||pickPoint>=0||event.type==='keydown'&&!['Enter',' '].includes(event.key))return;
 event.stopPropagation();event.preventDefault();
 node.focus({preventScroll:true});openHighlight(node,event)
}
linksMap.addEventListener('click',activateLine);
linksMap.addEventListener('keydown',activateLine);
