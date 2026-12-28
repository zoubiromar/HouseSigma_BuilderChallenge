'use strict';
// Point-to-point directions. The shaded travel area stays behind shownLayers.
const dirModes=[
 {id:'walking',chip:'Walk',word:'walk',label:'Walking estimate'},
 {id:'cycling',chip:'Bike',word:'bike',label:'Cycling estimate'},
 {id:'driving',chip:'Drive',word:'drive',label:'Driving estimate · no traffic'}
];
function dirWord(mode){return dirModes.find(m=>m.id===mode)?.word||'walk'}
function durationText(minutes,mode){
 return minutes+' min '+dirWord(mode)+(mode==='driving'?' · incl. 5 to park':'')
}
function commuteLine(on,route,mode){
 if(!on)return {showMinutes:false,button:'Directions to work',text:''};
 if(!route)return {showMinutes:false,button:'',text:'Checking…'};
 if(route.minutes==null)return {showMinutes:false,button:'',text:route.label||'No route'};
 const mock=route.label==='Mock'?' · Mock':'';
 return {showMinutes:true,button:'',text:route.minutes+' min '+dirWord(mode)+' to work'+(mode==='driving'?' · incl. 5 to park':'')+mock}
}
function formatKm(metres){
 if(!Number.isFinite(metres)||metres<=0)return '';
 const km=metres/1000;
 if(km>=10)return Math.round(km)+' km';
 const text=km.toFixed(1);
 return (text==='0.0'?'0.1':text)+' km'
}
function describeRoute(mode,route,from,to){
 const spec=dirModes.find(m=>m.id===mode)||dirModes[0];
 if(route&&Number.isInteger(route.minutes)&&route.minutes>0){
  return {ok:true,label:route.label||spec.label,minutes:route.minutes,metres:route.metres,path:route.path||null,mode:spec.id}
 }
 if(spec.id==='driving')return {ok:false,label:'No driving route',offer:'walking'};
 if(spec.id==='cycling')return {ok:false,label:'No cycling route',offer:'walking'};
 if(![from?.x,from?.y,to?.x,to?.y].every(Number.isFinite))return {ok:false,label:'Mock'};
 const straight=Math.hypot(from.x-to.x,from.y-to.y)*.8635;
 const metres=Math.ceil(straight*1.2/10)*10;
 return {ok:false,label:'Mock',minutes:Math.max(1,Math.ceil(metres*60/4800)),metres,path:null,mode:'walking'}
}
const directions={mode:'walking',from:null,to:null,fromTouched:false,toTouched:false,drop:'',framed:false,returnTrip:null,routes:new Map()};
const dirJobs=new Map();
let dirSeq=0;
function directionsOn(){
 return typeof active==='function'&&active('reach')&&(typeof travelZoneShown!=='function'||!travelZoneShown())
}
// A selected itinerary owns the map unless its user opens a separate route.
function hasItinerary(){
 return typeof trip!=='undefined'&&trip.built&&['trip','sent'].includes(trip.step)
}
function prioritiseDirections(){
 if(!directionsOn())return false;
 return !!(directions.returnTrip||hasItinerary()&&(s.left==='detail'||(s.layerPanel&&expandedLayer==='reach')))
}
function showDirectionRoute(){
 if(!directionsOn()||directions.drop)return false;
 return prioritiseDirections()||!!(s.layerPanel&&expandedLayer==='reach')||(s.left!=='trip'&&!hasItinerary())
}
function routeKey(a,b,mode){
 const n=v=>Math.round(v);
 return [mode,n(a.x),n(a.y),n(b.x),n(b.y)].join(':')
}
function stored(a,b,mode){
 if(!a||!b)return null;
 return directions.routes.get(routeKey(a,b,mode))||null
}
function endWork(){
 const place=presets[0],p=project(...place.point);
 return {kind:'work',name:"Sam's work · Yonge–Eglinton",x:p.x,y:p.y}
}
function endHome(h){return {kind:'home',id:h.id,name:h.addr,x:h.x,y:h.y}}
function endPlace(t,p){
 const label=config[t]?.label?config[t].label+' · ':'';
 return {kind:'place',layer:t,name:label+p.name,x:p.x,y:p.y}
}
function endPoint(x,y){
 const [lng,lat]=lonLat({x,y});
 return {kind:'point',name:'Dropped pin · '+lat.toFixed(4)+', '+lng.toFixed(4),x,y}
}
function endKey(end){
 if(!end)return '';
 if(end.kind==='work')return 'work';
 if(end.kind==='home')return 'home:'+end.id;
 if(end.kind==='place')return 'place:'+end.layer+':'+Math.round(end.x)+':'+Math.round(end.y);
 return 'point:'+Math.round(end.x)+':'+Math.round(end.y)
}
function nearestEnds(items,origin,n){
 const best=[];
 for(const p of items||[]){
  if(!Number.isFinite(p?.x)||!Number.isFinite(p?.y))continue;
  const d=(p.x-origin.x)**2+(p.y-origin.y)**2;
  if(best.length===n&&d>=best[best.length-1].d)continue;
  let i=best.findIndex(row=>d<row.d);
  if(i<0)i=best.length;
  best.splice(i,0,{p,d});
  if(best.length>n)best.pop()
 }
 return best.map(row=>row.p)
}
function endChoices(){
 const list=[],seen=new Set();
 const add=end=>{
  if(!end)return;
  const key=endKey(end);
  if(seen.has(key))return;
  seen.add(key);list.push(end)
 };
 add(endWork());
 const origin=directions.from||endWork();
 const addHome=h=>{if(h)add(endHome(h))};
 if(typeof home==='function')addHome(home());
 (s.watch||[]).forEach(id=>addHome(homes[id]));
 (typeof trip!=='undefined'?trip.ids||[]:[]).forEach(id=>addHome(homes[id]));
 nearestEnds((homes||[]).filter(h=>h&&!h.status),origin,24).forEach(addHome);
 for(const t of ['rail','bus','care','places']){
  if(typeof active!=='function'||!active(t))continue;
  nearestEnds(config[t]?.items,origin,6).forEach(p=>add(endPlace(t,p)))
 }
 add(directions.from);add(directions.to);
 return list
}
function endByKey(key){return endChoices().find(end=>endKey(end)===key)||null}
function workRoute(h){
 if(!h||typeof endWork!=='function')return null;
 return stored(endHome(h),endWork(),directions.mode)
}
function commuteText(h){
 if(!directionsOn()||!h)return '';
 return commuteLine(true,workRoute(h),directions.mode).text
}
// Comparing commutes is a separate decision from planning visits. Retire
// the work preview on entering the planner, keeping custom endpoints and
// the route cache. A work estimate never adds a stop or owns the trip map.
function enterViewingTrip(){
 if(!directionsOn()||directions.returnTrip||directions.to&&directions.to.kind!=='work')return;
 setLayer('reach',false);
 if(expandedLayer==='reach')expandedLayer='';
 directions.drop='';directions.framed=false
}
function directionNote(){
 if(!directionsOn())return '';
 const rec=directions.from&&directions.to?stored(directions.from,directions.to,directions.mode):null;
 if(!rec)return 'Checking streets';
 if(rec.minutes==null)return rec.label;
 return durationText(rec.minutes,directions.mode)+(rec.label==='Mock'?' · Mock':'')
}
// Match notices to their exact coordinates and mode. The two directions of
// a leg can have different outcomes, even in a single itinerary.
function travelRequests(scope){
 const rows=[];
 function add(from,to,mode){
  if(from&&to)rows.push({from,to,mode,key:routeKey(from,to,mode)})
 }
 if(scope==='trip'){
  if(typeof trip==='undefined'||trip.cancelled||!['trip','sent'].includes(trip.step)||!trip.ids.length)return rows;
  const list=(typeof tripSelection==='function'?tripSelection():trip.ids).map(id=>homes[id]).filter(Boolean);
  if(list.length<2)return rows;
  for(const h of list){
   for(const other of list)if(h!==other)add(h,other,trip.mode)
  }
 }else if(scope==='compare'){
  for(const id of picks)add(homes[id],endWork(),directions.mode)
 }else add(directions.from,directions.to,directions.mode);
 return rows
}
function travelNotice(scope){
 if(scope==='trip'&&typeof trip!=='undefined'&&trip.sent&&!trip.revising&&trip.submission){
  if(!trip.submission.legs.some(leg=>leg.mock))return '';
  return '<div class="tripWarn" role="status">Mock walks use 1.2 × direct distance at 4.8 km/h, without street routing. Retrying may reopen changed times. '+
   btn('retryTravel:trip','Retry travel times','link')+'</div>'
 }
 const requests=travelRequests(scope);
 if(!requests.length)return '';
 const pending=requests.filter(r=>!directions.routes.has(r.key));
 const keys=new Set(pending.map(r=>r.key));
 const slow=[...dirJobs.values()].some(j=>j.slow&&keys.has(j.key));
 const failed=requests.some(r=>directions.routes.get(r.key)?.failure);
 const mock=requests.some(r=>directions.routes.get(r.key)?.label==='Mock');
 if(!slow&&!failed&&!mock)return pending.length&&scope==='trip'?'<p role="status">Checking travel times…</p>':'';
 const message=[
  slow?'Travel times are taking longer than usual.':pending.length?'Checking travel times…':'',
  failed?'Some street estimates are unavailable.':'',
  mock?'Mock walks use 1.2 × direct distance at 4.8 km/h, without street routing.':'',
  scope==='trip'?'Travel estimates do not confirm a visit.':''
 ].filter(Boolean).join(' ');
 return '<div class="tripWarn" role="status">'+message+
  (slow||failed?' '+btn('retryTravel:'+scope,'Retry travel times','link'):'')+'</div>'
}
function tripTravelNotice(){return travelNotice('trip')}
let routePaintQueued=false;
function updateTravel(){
 // A 4-home trip can return 12 replies in one frame. Repaint once, including
 // an already open comparison, rather than remounting its sources/dialog.
 if(routePaintQueued||typeof render!=='function'||typeof document==='undefined'||document.querySelector('#startup'))return;
 routePaintQueued=true;
 const draw=()=>{
  routePaintQueued=false;
  render(true);
  if(typeof refreshCompareTravel==='function')refreshCompareTravel()
 };
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(draw);
 else draw()
}
function askRoute(from,to,mode){
 if(!from||!to||![from.x,from.y,to.x,to.y].every(Number.isFinite))return;
 const key=routeKey(from,to,mode);
 if(directions.routes.has(key))return;
 for(const job of dirJobs.values())if(job.key===key)return;
 const id=++dirSeq;
 const job={key,mode,from,to,slow:false};
 dirJobs.set(id,job);
 job.delay=setTimeout(()=>{if(dirJobs.has(id)){job.slow=true;updateTravel()}},2000);
 job.timer=setTimeout(()=>receiveRoute({id,error:'timeout'}),8000);
 try{ensureNetwork().postMessage({kind:'route',id,mode,from:{x:from.x,y:from.y},to:{x:to.x,y:to.y}})}
 catch{receiveRoute({id,error:true})}
}
function clearRouteJob(id){
 const job=dirJobs.get(id);
 if(!job)return;
 clearTimeout(job.timer);clearTimeout(job.delay);dirJobs.delete(id);
 return job
}
function failRoutes(){for(const id of [...dirJobs.keys()])receiveRoute({id,error:true})}
function receiveRoute({id,route,error}){
 const job=clearRouteJob(id);
 if(!job)return;
 // A null path is a real coverage gap. A worker error/invalid response is
 // retryable. Never show a fabricated drive/cycle duration for either.
 const invalid=route!==null&&(!Number.isFinite(route?.metres)||route.metres<=0||!Number.isInteger(route.minutes)||route.minutes<=0||route.mode&&route.mode!==job.mode);
 const result=describeRoute(job.mode,error||invalid?null:route,job.from,job.to);
 if(error||invalid)result.failure=error==='timeout'?'timeout':'error';
 directions.routes.set(job.key,result);
 // A large watched list requests a commute per home. Evicting a route
 // still on screen would cause an endless cycle of eviction and reloading.
 const capacity=Math.max(80,(typeof s!=='undefined'?s.watch?.length||0:0)+32);
 if(directions.routes.size>capacity){
  const keep=new Set(travelRequests('trip').map(r=>r.key));
  for(const key of directions.routes.keys())if(!keep.has(key)){directions.routes.delete(key);break}
 }
 if(job.mode===directions.mode&&directions.from&&directions.to&&job.key===routeKey(directions.from,directions.to,job.mode))directions.framed=false;
 updateTravel()
}
function retryTravel(scope){
 const requests=travelRequests(scope);
 // Only a deliberate retry of the current mock estimate may recalculate a receipt.
 if(scope==='trip'&&typeof trip!=='undefined'&&!trip.revising&&trip.submission?.legs.some(l=>l.mock)){
  trip.submission=null;trip.built=null;
  for(const r of requests)if(directions.routes.get(r.key)?.label==='Mock')directions.routes.delete(r.key);
  requestTripRoutes();updateTravel();return
 }
 const failed=requests.filter(r=>directions.routes.get(r.key)?.failure);
 const redo=new Map(failed.map(r=>[r.key,r]));
 const keys=new Set(requests.map(r=>r.key));
 const stalled=[...dirJobs.values()].some(job=>job.slow&&keys.has(job.key))||
  failed.some(r=>directions.routes.get(r.key).failure==='timeout');
 const restart=stalled&&typeof releaseStalledWorker==='function'&&releaseStalledWorker();
 for(const [id,job] of dirJobs){
  if(!restart&&!(job.slow&&keys.has(job.key)))continue;
  clearRouteJob(id);redo.set(job.key,job)
 }
 if(!redo.size)return;
 if(travelRequests('trip').some(r=>redo.has(r.key))&&(!trip.submission||trip.revising))trip.built=null;
 for(const {key,from,to,mode} of redo.values()){
  directions.routes.delete(key);
  askRoute(from,to,mode)
 }
 updateTravel();
 if(typeof announce==='function')announce('Retrying travel estimates.')
}
function frameDirections(){
 if(!(typeof W==='number'&&W>0&&H>0)||typeof fitView!=='function'||!directions.from||!directions.to)return false;
 const pts=[[directions.from.x,directions.from.y],[directions.to.x,directions.to.y]];
 const rec=stored(directions.from,directions.to,directions.mode);
 if(rec?.path)for(const p of rec.path){
  const x=Array.isArray(p)?p[0]:p?.x,y=Array.isArray(p)?p[1]:p?.y;
  if(Number.isFinite(x)&&Number.isFinite(y))pts.push([x,y])
 }
 let west=Infinity,east=-Infinity,north=Infinity,south=-Infinity;
 for(const [x,y] of pts){
  if(!Number.isFinite(x)||!Number.isFinite(y))continue;
  west=Math.min(west,x);east=Math.max(east,x);north=Math.min(north,y);south=Math.max(south,y)
 }
 if(![east,west,south,north].every(Number.isFinite))return false;
 const pad=120,bounds={west:west-pad,east:east+pad,north:north-pad,south:south+pad};
 const panel=s.left&&W>=900?Math.min(372,Math.max(220,W-54)):0;
 const drawer=W>=900?(s.layerPanel?400:310):64;
 let box={left:panel+28,right:W-drawer,top:16,bottom:H-24};
 if(W<900){
  const sheet=s.layerPanel?Math.min(H*.61,430):s.left==='detail'?Math.min(H*.49,355):0;
  // After closing a bottom sheet the key moves back over the top right.
  // Frame the route in the gap between the key, the dock and the controls.
  box=sheet?{left:18,right:W-55,top:48,bottom:H-sheet-38}:
   {left:16,right:W-55,top:Math.min(212,H*.39),bottom:H-144}
 }
 if(!(box.right>box.left+120&&box.bottom>box.top+80))box={left:16,right:W-16,top:12,bottom:H-16};
 const fit=fitView(bounds,W,H,box);
 if(!fit)return false;
 s.x=fit.x;s.y=fit.y;s.z=fit.z;return true
}
function maybeFrame(){
 if(directions.framed||!showDirectionRoute()||(typeof pan!=='undefined'&&pan))return;
 if(!stored(directions.from,directions.to,directions.mode))return;
 if(frameDirections())directions.framed=true
}
function refreshDirections(){
 if(typeof main!=='undefined'&&main)main.classList.toggle('dirDrop',!!(directionsOn()&&directions.drop));
 if(!showDirectionRoute())directions.framed=false;
 else if(prioritiseDirections()&&hasItinerary())trip.framed=false;
 if(!directionsOn())return;
 // A custom Directions preview can stay configured behind the planner.
 // Only the explicit preview or comparison may ask for commute estimates.
 const comparing=typeof modal!=='undefined'&&modal?.open&&modal.dataset?.view==='compare';
 if(s.left==='trip'&&!showDirectionRoute()&&!comparing)return;
 const h=typeof home==='function'?home():null;
 if(!directions.fromTouched&&h&&!directions.returnTrip&&(!directions.from||directions.from.kind==='home'&&directions.from.id!==h.id)){
  directions.from=endHome(h);directions.framed=false
 }
 if(!directions.from){
  const id=(s.watch||[])[0];
  const fallback=homes[id]||(homes||[]).find(item=>item.mode==='lease'&&!item.status);
  if(fallback)directions.from=endHome(fallback)
 }
 if(!directions.to)directions.to=endWork();
 if(directions.from&&directions.to)for(const mode of dirModes)askRoute(directions.from,directions.to,mode.id);
 const work=endWork(),ids=new Set();
 if(h)ids.add(h.id);
 (s.watch||[]).forEach(id=>ids.add(id));
 if(typeof picks!=='undefined')picks.forEach(id=>ids.add(id));
 if(directions.from?.kind==='home')ids.add(directions.from.id);
 for(const id of ids)if(homes[id])askRoute(endHome(homes[id]),work,directions.mode);
 maybeFrame()
}
function modeChips(){
 return '<div class="dirModes">'+dirModes.map(mode=>{
  const rec=directions.from&&directions.to?stored(directions.from,directions.to,mode.id):null;
  const mins=!rec?'…':rec.minutes==null?'—':rec.minutes+' min'+(rec.label==='Mock'?' Mock':'');
  const on=directions.mode===mode.id;
  return btn('dirMode:'+mode.id,mode.chip+'<b>'+mins+'</b>','chip'+(on?' on':''),mode.chip+' · '+mins+(mode.id==='driving'?' · includes 5 min to park, no traffic':''),'aria-pressed="'+on+'"')
 }).join('')+'</div>'
}
function routeSummaryLine(){
 const rec=directions.from&&directions.to?stored(directions.from,directions.to,directions.mode):null;
 if(!rec)return travelNotice('directions')||'<small>Checking streets…</small>';
 if(rec.minutes==null){
  const offer=rec.offer==='walking'?btn('dirMode:walking','Walk instead','link'):'';
  return travelNotice('directions')+'<p class="dirFail">'+escapeHTML(rec.label)+'</p>'+(offer?'<div class="row">'+offer+'</div>':'')
 }
 const detail=directions.mode==='driving'?durationText(rec.minutes,'driving')+' · no traffic':rec.label;
 return '<small class="dirSummary">'+[formatKm(rec.metres),detail].filter(Boolean).join(' · ')+'</small>'+travelNotice('directions')
}
function endSelect(which,choices){
 const current=directions[which],key=endKey(current),other=endKey(directions[which==='to'?'from':'to']);
 const options=choices.map(end=>'<option value="'+escapeHTML(endKey(end))+'"'+(endKey(end)===key?' selected':endKey(end)===other?' disabled':'')+'>'+escapeHTML(end.name)+'</option>').join('');
 const label=which==='from'?'From':'To';
 return '<div class="dirField"><label><span>'+label+'</span><select data-dir="'+which+'" aria-label="'+label+'">'+options+'</select></label>'+btn('dirDrop:'+which,ic('pin',17),'link','Drop a '+label.toLowerCase()+' point on the map')+'</div>'
}
function directionEnds(){
 const choices=endChoices();
 return '<div class="dirEnds">'+endSelect('from',choices)+endSelect('to',choices)+'</div>'
}
function directionControls(){
 return directionEnds()+modeChips()+routeSummaryLine()
}
function directionsForm(){
 if(!directionsOn())return '<small>Turn on Directions for a street route.</small>';
 return (directions.returnTrip?'<div class="between">'+btn('tripOpen','‹ Back to trip','link')+'<small>Trip unchanged</small></div>':'')+directionControls()
}
function directionsCard(h){
 if(!h)return '';
 if(!directionsOn())return '<div class="row">'+btn('dirWork:'+h.id,'Directions to work','link')+'</div>';
 const usual=directions.from?.kind==='home'&&directions.from.id===h.id&&directions.to?.kind==='work';
 const reset=usual?'':btn('dirWork:'+h.id,'Directions to work','link');
 return '<section class="cardDirections" aria-label="Directions"><div class="between"><b>Directions</b>'+btn('dirOff','Turn off','link','Turn off Directions')+'</div>'+directionControls()+reset+'</section>'
}
function directionKey(){
 if(!showDirectionRoute())return '';
 const rec=directions.from&&directions.to?stored(directions.from,directions.to,directions.mode):null;
 const mins=rec?.minutes!=null?durationText(rec.minutes,directions.mode):'';
 const bits=[mins,rec?formatKm(rec.metres):'',rec?.label==='Mock'?'Mock':rec?.minutes==null?rec?.label||'Directions':directions.mode==='driving'?'No traffic':'Estimate'].filter(Boolean);
 return '<span>'+bits.join(' · ')+'</span>'
}
function directionBanner(){
 if(!directions.drop)return '';
 const which=directions.drop==='to'?'end':'start';
 return '<div class="comparebar">Tap the map for the '+which+btn('dirCancel','Cancel','link')+'</div>'
}
function paintDirections(){
 if(typeof linksMap==='undefined'||!linksMap)return;
 linksMap.querySelector('#dirRoute')?.remove();
 if(!showDirectionRoute()||!directions.from||!directions.to)return;
 const rec=stored(directions.from,directions.to,directions.mode);
 const path=rec?.path?.length>1&&typeof orientPath==='function'?orientPath(rec.path,directions.from,directions.to):null;
 if(!path||path.length<2)return;
 const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g');
 g.id='dirRoute';
 const parts=[];
 for(const [x,y] of path){
  const bit=cx(x).toFixed(1)+' '+cy(y).toFixed(1);
  if(parts.at(-1)!==bit)parts.push(bit)
 }
 if(parts.length<2)return;
 const d=parts.map((bit,n)=>(n?'L':'M')+bit).join('');
 for(const cls of ['tripLegHalo','tripLeg']){
  const line=document.createElementNS(ns,'path');
  line.setAttribute('d',d);line.setAttribute('class',cls);g.append(line)
 }
 const mid=path[Math.floor(path.length/2)],text=document.createElementNS(ns,'text');
 text.setAttribute('class','tripMin');
 text.setAttribute('x',cx(mid[0]).toFixed(1));
 text.setAttribute('y',(cy(mid[1])-8).toFixed(1));
 text.setAttribute('text-anchor','middle');
 const km=formatKm(rec.metres);
 text.textContent=(rec.minutes!=null?rec.minutes+' min':'')+(km?' · '+km:'');
 g.append(text);
 if(typeof reserved!=='undefined'){
  reserved.push([cx(mid[0]),cy(mid[1])-9,66,14]);
  for(const end of [directions.from,directions.to])reserved.push([cx(end.x),cy(end.y),16,16])
 }
 for(const [end,letter] of [[directions.from,'A'],[directions.to,'B']]){
  const dot=document.createElementNS(ns,'circle');
  dot.setAttribute('class','dirEnd');dot.setAttribute('r','11');
  dot.setAttribute('cx',cx(end.x).toFixed(1));dot.setAttribute('cy',cy(end.y).toFixed(1));
  const mark=document.createElementNS(ns,'text');
  mark.setAttribute('class','dirEndText');mark.setAttribute('text-anchor','middle');
  mark.setAttribute('x',cx(end.x).toFixed(1));mark.setAttribute('y',(cy(end.y)+4).toFixed(1));
  mark.textContent=letter;g.append(dot,mark)
 }
 linksMap.append(g)
}
function takeDirectionPoint(e){
 if(!directions.drop||e.type!=='pointerup')return false;
 const rect=map.getBoundingClientRect();
 const x=s.x+(e.clientX-rect.left-W/2)/k,y=s.y+(e.clientY-rect.top-H/2)/k;
 directions[directions.drop]=endPoint(x,y);
 directions[directions.drop+'Touched']=true;
 directions.drop='';directions.framed=false;
 map.classList.remove('picking');s.layerPanel=true;expandedLayer='reach';
 refreshDirections();render(true);drawerFocus('expand:reach',true);return true
}
// Keep a stop's Nearby view anchored even when another stop is closer.
// On the whole trip, choose the nearest accepted stop by direct distance.
// Both are detour previews and leave the request alone.
function anchoredTripStop(){
 return trip.returnStop && s.left==='detail' && s.focus===trip.returnStop.id &&
  trip.built?.order.includes(s.focus) ? homes[s.focus] : null
}
function nearestTripHome(t,p){
 if(!p||!active(t)||!trip.planning||!['trip','sent'].includes(trip.step))return null;
 const accepted=(trip.built?.order||[]).map(id=>homes[id]).filter(Boolean);
 return anchoredTripStop()||nearestEnds(accepted,p,1)[0]||null
}
function previewTripPlace(){
 const t=modal.dataset.view,p=modalContext?.p,h=nearestTripHome(t,p);
 if(!modal.open||!h||!config[t].items.includes(p))return;
 const {from,to,mode,fromTouched,toTouched}=directions;
 directions.returnTrip??={from,to,mode,fromTouched,toTouched,on:directionsOn()};
 Object.assign(directions,{from:endHome(h),to:endPlace(t,p),mode:trip.mode||'walking',fromTouched:true,toTouched:true,framed:false});
 modal.close();s.left='';s.focus=null;s.layerPanel=true;expandedLayer='reach';
 if(!active('reach'))setLayer('reach',true);
 render(true);drawerFocus('tripOpen',true);
 announce('Directions from '+h.addr+' to '+p.name+'. Your viewing trip is unchanged.')
}
function endTripPreview(back){
 const {on,...previous}=directions.returnTrip;
 directions.returnTrip=null;
 if(back){
  Object.assign(directions,previous,{framed:true,drop:''});
  if(!on)setLayer('reach',false);
  map.classList.remove('picking');
  trip.framed=false
 }
}
function directionAction(a,b){
 if(a==='retryTravel'){retryTravel(b);return true}
 if(a==='directionsFromTrip'){previewTripPlace();return true}
 if(directions.returnTrip&&(a==='tripOpen'||a==='reset'||a==='dirOff'||a==='off'||a==='toggle'&&b==='reach'))endTripPreview(a==='tripOpen');
 if(a==='reset'){
  Object.assign(directions,{mode:'walking',from:null,to:null,fromTouched:false,toTouched:false,drop:'',framed:false});
  map.classList.remove('picking');return false
 }
 if(a==='dirOff'){
  setLayer('reach',false);directions.framed=false;
  if(expandedLayer==='reach')expandedLayer='';
  render(true);announce('Directions off.');return true
 }
 if(a==='dirMode'){
  directions.mode=dirModes.some(mode=>mode.id===b)?b:'walking';
  directions.framed=false;refreshDirections();render(true);
  if(typeof announce==='function')announce(dirModes.find(mode=>mode.id===directions.mode).label);
  return true
 }
 if(a==='dirWork'){
  const h=homes[+b]||(typeof home==='function'?home():null);
  if(h)directions.from=endHome(h);
  directions.to=endWork();directions.fromTouched=false;directions.toTouched=false;directions.framed=false;
  if(!active('reach'))setLayer('reach',true);
  refreshDirections();render(true);
  requestAnimationFrame(revealDirections);
  if(typeof announce==='function')announce('Directions to work.');
  return true
 }
 if(a==='dirOpen'){
  if(!directions.from&&typeof home==='function'&&home())directions.from=endHome(home());
  if(!directions.to)directions.to=endWork();
  if(!active('reach'))setLayer('reach',true);
  s.layerPanel=true;expandedLayer='reach';directions.framed=false;render(true);drawerFocus('expand:reach',true);return true
 }
 if(a==='dirDrop'){
  if(typeof endPicking==='function')endPicking();
  directions.drop=b==='to'?'to':'from';
  s.layerPanel=false;map.classList.add('picking');
  render();map.focus();
  if(typeof announce==='function')announce('Tap the map to drop a point. Escape cancels.');
  return true
 }
 if(a==='dirCancel'){
  directions.drop='';map.classList.remove('picking');s.layerPanel=true;expandedLayer='reach';render();drawerFocus('expand:reach',true);return true
 }
 return false
}
function revealDirections(){
 const card=document.querySelector('#left .detail'),section=card?.querySelector('.cardDirections');
 if(!section)return;
 const top=section.getBoundingClientRect().top-card.getBoundingClientRect().top;
 if(top<0||top+section.offsetHeight>card.clientHeight)card.scrollTop+=top-5
}
function bootDirections(){
 const overlay=enhanced.overlay,action=enhanced.action;
 enhanced.overlay=blocked=>{overlay?.(blocked);paintDirections()};
 enhanced.action=(a,b,c,el)=>directionAction(a,b,c,el)||action?.(a,b,c,el);
 const base=render;
 render=function(full,panOnly){
  const layout=(W<900?'small':'wide')+':'+s.left+':'+s.layerPanel;
  if(layout!==directions.layout&&W<900&&!panOnly&&showDirectionRoute())directions.framed=false;
  directions.layout=layout;
  const x=s.x,y=s.y,z=s.z;
  refreshDirections();
  const moved=s.x!==x||s.y!==y||s.z!==z;
  return base(full||moved,panOnly&&!moved)
 };
 document.addEventListener('change',e=>{
  const which=e.target?.dataset?.dir;
  if(which!=='from'&&which!=='to')return;
  const end=endByKey(e.target.value);
  if(!end)return;
  const where=e.target.closest('#right')?'#right':'#left';
  directions[which]=end;directions[which+'Touched']=true;directions.framed=false;
  refreshDirections();render(true);
  document.querySelector(where+' [data-dir="'+which+'"]')?.focus({preventScroll:true})
 });
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||!directions.drop)return;
  e.preventDefault();e.stopPropagation();
  directionAction('dirCancel')
 },true)
}
if(typeof document!=='undefined'&&typeof enhanced!=='undefined')bootDirections();
