'use strict';
// The submitted route belongs to a request. Never project the active renter's
// map, calculate a replacement route or borrow another request's confirmations.
function makePlanSnapshot(request){
 const plan=request?.built;
 if(!plan?.sendable||!plan.window||!Array.isArray(plan.stops)||!plan.stops.length||
    plan.stops.some(stop=>!stop||!homes[stop.id]))return null;
 const {date,start,end}=plan.window;
 const stops=plan.stops.map(({id,arrive,depart})=>{
  const {addr,x,y,occupied}=homes[id];
  return {id,addr,x,y,occupied:!!occupied,arrive,depart}
 });
 const legs=plan.stops.slice(1).map(({id},i)=>{
  const previous=plan.stops[i];
  const rec=plan.legs?.[i]??(typeof stored==='function'?stored(homes[previous.id],homes[id],plan.mode):null);
  const mock=rec?.label==='Mock'||!!rec?.mock||(!rec&&!!plan.mock);
  const metres=rec&&rec.minutes===previous.leg&&Number.isFinite(rec.metres)&&rec.metres>0?rec.metres:null;
  // No fictitious connector for an estimate without a street path.
  const path=mock?[]:orientPath(plan.paths?.[i],homes[previous.id],homes[id]);
  return {minutes:previous.leg,metres,path,mock}
 });
 const snapshot={requestId:request.requestId,mode:plan.mode,date,start,end,stops,legs};
 return validPlanSnapshot(snapshot,request)?snapshot:null
}
function validPlanSnapshot(snap,request){
 if(!request||!snap||!snap.requestId||snap.requestId!==request.requestId||
    !Object.hasOwn(tripModes,snap.mode)||snap.mode!==request.mode||!validTripWindow(snap)||
    snap.date!==request.window?.date||snap.start!==request.window.start||snap.end!==request.window.end)return false;
 const {legs,stops}=snap;
 const ids=request.split?request.split[request.activeSplit]:request.ids;
 if(!Array.isArray(ids)||!Array.isArray(stops)||!Array.isArray(legs)||!stops.length||
    stops.length>4||stops.length!==ids.length||legs.length!==stops.length-1)return false;
 const seen=new Set();
 let time=snap.start+tripModes[snap.mode].stop;
 for(const [i,stop] of stops.entries()){
  if(!stop||seen.has(stop.id)||!ids.includes(stop.id)||typeof stop.addr!=='string'||!stop.addr||
     !Number.isFinite(stop.x)||!Number.isFinite(stop.y)||stop.arrive!==time||
     stop.depart!==time+viewingMinutes||stop.depart>snap.end)return false;
  seen.add(stop.id);
  if(i===legs.length)break;
  const leg=legs[i];
  if(!leg||!Number.isSafeInteger(leg.minutes)||leg.minutes<1||
     !(leg.metres===null||Number.isFinite(leg.metres)&&leg.metres>0)||
     typeof leg.mock!=='boolean'||!Array.isArray(leg.path)||leg.path.length>16000||leg.mock&&leg.path.length||
     !leg.path.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))return false;
  time=stop.depart+leg.minutes
 }
 return !request.schedule||request.schedule===planSignature({window:snap,mode:snap.mode,sendable:true,stops})
}
function planMapContent(snap,request,label,inline=false){
 if(!validPlanSnapshot(snap,request))return '<p>Submitted plan unavailable for this request.</p>';
 const spec=tripModes[snap.mode];
 const rows=snap.stops.map(({id,addr,occupied,arrive,depart},i)=>{
  const leg=snap.legs[i],confirmed=request.confirmed?.includes(id);
  const status=request.cancelled?'Cancelled':confirmed?'Mock confirmed':inline?'Waiting on the listing agent':'Proposed · waiting on the listing agent';
  const distance=leg?.metres?(leg.metres<100?Math.round(leg.metres)+' m':formatKm(leg.metres)):'Distance unavailable';
  const detail=leg?'<div class="savedLeg">'+tripIcon(snap.mode)+leg.minutes+' min '+spec.leg+' · '+distance+
   (leg.mock?' · Mock':leg.path.length<2?' · Path unavailable':'')+'</div>':'';
  return '<li><span class="savedIndex">'+(i+1)+'</span><div><b>'+escapeHTML(addr)+'</b>'+
   '<div>'+formatMinutes(arrive)+'–'+formatMinutes(depart)+(occupied?' · Occupied':'')+'</div>'+
   '<small class="'+(confirmed?'isConfirmed':'')+'">'+status+'</small>'+detail+'</div></li>'
 }).join('');
 const hint=snap.mode==='driving'?'Includes 5 min to park at each home. No traffic. ':
  snap.mode==='cycling'?'Includes 2 min to lock up at each home. ':'';
 const source=snap.legs.length?'Travel estimates · partial coverage. ':'';
 const credits=ref('https://openfreemap.org/','OpenFreeMap')+' · © '+ref('https://openmaptiles.org/','OpenMapTiles')+' · © '+ref('https://www.openstreetmap.org/copyright','OpenStreetMap contributors');
 const layout='<div class="savedLayout"><div class="savedMap"><div class="savedSurface" role="img" aria-label="Map of the numbered stops in this request">'+
  '<canvas aria-hidden="true"></canvas><svg aria-hidden="true"></svg></div><div class="savedCredit">'+credits+'</div></div>'+
  '<div class="savedStops"><h3>'+tripDayLabel(snap.date)+'</h3><p>Toronto time · Read-only</p>'+
  '<ol>'+rows+'</ol><p>'+hint+source+'Saved streets · 14 Dec 2026.</p></div></div>';
 if(inline)return layout;
 return '<div class="savedHeader"><strong>'+escapeHTML(label)+'</strong><span>'+tripIcon(snap.mode)+spec.name+'</span></div>'+layout+
  '<div class="savedDisclaimer">Fictional homes · Simulated request. Nothing was sent or booked.</div>'
}

// A fixed, fitted view of the local vector tiles. No mutation of the main
// viewport, layers, pin layout or work/commute state on open, resize or return.
function planMapLayout(snap,width,height){
 const coords=snap.stops.map(p=>[p.x,p.y]).concat(...snap.legs.map(l=>l.path));
 const xs=coords.map(p=>p[0]),ys=coords.map(p=>p[1]);
 const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
 const scale=Math.min(.85,(width-86)/Math.max(right-left,1),(height-86)/Math.max(bottom-top,1));
 const tx=width/2-(left+right)*scale/2,ty=height/2-(top+bottom)*scale/2;
 const xy=([x,y])=>[x*scale+tx,y*scale+ty];
 const paths=snap.legs.map(l=>l.path.map(xy));
 const pins=layoutTripPins(snap.stops.map(({x,y})=>({x:x*scale+tx,y:y*scale+ty,w:16,h:16})));
 // Keep even coincident addresses in frame, with a leader to the true point.
 for(const pin of pins){
  if(pin.x>=18&&pin.x<=width-18&&pin.y>=18&&pin.y<=height-18)continue;
  const x=pin.x-pin.dx,y=pin.y-pin.dy;
  for(const [dx,dy] of [[40,0],[-40,0],[0,40],[0,-40],[40,40],[40,-40],[-40,40],[-40,-40]]){
   const px=x+dx,py=y+dy;
   if(px<18||px>width-18||py<18||py>height-18||pins.some(p=>p!==pin&&Math.hypot(p.x-px,p.y-py)<36))continue;
   Object.assign(pin,{x:px,y:py,dx,dy});break
  }
 }
 const labels=tripLabels(paths,pins,{left:5,top:5,right:width-5,bottom:height-5}).filter(l=>!l.end);
 return {scale,tx,ty,pins,paths,labels}
}
function planMapBase(canvas,width,height,{scale,tx,ty,pins,labels}){
 const ratio=Math.min(window.devicePixelRatio||1,2);
 canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
 const c=canvas.getContext('2d');
 if(!c)return false;
 c.scale(ratio,ratio);c.fillStyle='#e9ebe9';c.fillRect(0,0,width,height);
 c.save();c.translate(tx,ty);c.scale(scale,scale);
 c.lineJoin=c.lineCap='round';
 for(const [x,y,data] of tiles){
  if(tx+x*scale>width||tx+(x+4096)*scale<0||ty+y*scale>height||ty+(y+4096)*scale<0)continue;
  c.save();c.beginPath();c.rect(x,y,4096,4096);c.clip();
  for(const [name,colour] of Object.entries({grass:'#ceeac5',wood:'#b8e3af',park:'#c3edb7',cemetery:'#d7ded3',water:'#9fcef2',building:'#d7dad8'})){
   if(data[name]){c.fillStyle=colour;c.fill(data[name],'evenodd')}
  }
  const unit=Math.pow(scale/.215,.56)/scale;
  for(const [name,size] of [['river',3],['service',1.7],['minor',3.5],['tertiary',5],['secondary',6],['primary',8],['ramp',5],['motorway',9]]){
   if(!data[name])continue;
   c.lineWidth=size*unit;c.strokeStyle=name==='river'?'#8ec5ed':size>=8?'#ffe4a1':'#fff';c.stroke(data[name])
  }
  c.restore()
 }
 c.restore();
 const grid=collisionGrid();
 for(const p of pins.concat(labels))grid.add([p.x,p.y,p.w,p.h]);
 c.font='12px Arial';c.textAlign='center';c.textBaseline='middle';c.strokeStyle='#ffffffdf';c.fillStyle='#495557';c.lineWidth=3;
 for(const [x,y,r,name,rank] of geo.names){
  const a=x*scale+tx,b=y*scale+ty;
  if(a<0||b<0||a>width||b>height||scale<.21&&rank>2)continue;
  const len=c.measureText(name).width/2,w=len*Math.abs(Math.cos(r))+8,h=len*Math.abs(Math.sin(r))+8;
  if(grid.hits(a,b,w,h))continue;
  grid.add([a,b,w,h]);
  c.save();c.translate(a,b);c.rotate(r);c.strokeText(name,0,0);c.fillText(name,0,0);c.restore()
 }
 return true
}
function drawPlanMap(el,snap){
 const width=el.clientWidth,height=el.clientHeight;
 if(width<100||height<100)return;
 const layout=planMapLayout(snap,width,height);
 const {paths,pins,labels}=layout;
 const drawn=planMapBase(el.querySelector('canvas'),width,height,layout);
 const route=paths.filter(p=>p.length>=2).map(path=>'<path d="M'+path.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L')+'"/>').join('');
 const leaders=labels.map(({x,y,a,b})=>'<line x1="'+a+'" y1="'+b+'" x2="'+x+'" y2="'+y+'"/>').join('')+
  pins.filter(p=>p.dx||p.dy).map(({x,y,dx,dy})=>'<line x1="'+(x-dx)+'" y1="'+(y-dy)+'" x2="'+x+'" y2="'+y+'"/>').join('');
 const times=labels.map(({x,y,leg})=>'<g transform="translate('+x+' '+y+')"><rect x="-36" y="-13" width="72" height="26" rx="13"/><text y="4">'+snap.legs[leg].minutes+' min</text></g>').join('');
 const points=pins.map(({x,y},i)=>'<g transform="translate('+x+' '+y+')"><circle r="16"/><text y="5">'+(i+1)+'</text></g>').join('');
 el.querySelector('svg').innerHTML='<g class="savedRoad savedHalo" stroke-width="8" stroke="white">'+route+'</g>'+
  '<g class="savedRoad savedRoute" stroke-width="4" stroke="#026d77">'+route+'</g>'+leaders+times+points+
  (drawn?'':'<text x="50%" y="16">Base map unavailable</text>')
}
function closePlanMap(){
 if(modal.open&&modal.dataset.view==='planMap')modal.close()
}
function showPlanMap(snap,request,label){
 if(!validPlanSnapshot(snap,request)){
  toast('Submitted plan unavailable for this request.');return false
 }
 modal.className='';
 dialog('Submitted plan',planMapContent(snap,request,label));
 modal.dataset.view='planMap';
 const back=modal.querySelector('[data-act="closeDialog"]');
 back.className='outline';back.textContent='‹ Back to Agent';
 back.removeAttribute('title');back.setAttribute('aria-label','Back to Agent');
 const surface=modal.querySelector('.savedSurface');
 const paint=()=>drawPlanMap(surface,snap);
 const observer=new ResizeObserver(paint);
 observer.observe(surface);
 modal.addEventListener('close',()=>observer.disconnect(),{once:true});
 paint();
 return true
}
