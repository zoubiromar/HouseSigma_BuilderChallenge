'use strict';
function tripDefaults(){return {
 window:null,history:[],former:[],kept:'',cancelled:false,cancelPending:false,revising:false,clarifying:false,schedule:'',partner:null,
 splitWindow:null,splitIndex:0,returnStop:null
}}
let beforeRevision=null;
const trip={
 ...tripDefaults(),
 planning:false,step:'shortlist',mode:'walking',ids:[],windowId:null,whenDraft:'',timeNote:'',read:null,
 ownAgent:null,note:'',noteSaved:false,forAgent:false,selectedStop:null,notSent:0,excluded:[],sent:false,sentOrder:null,split:null,
 activeSplit:0,built:null,framed:false,leased:false,offer:null,notice:'',
 clock:null,presenter:false,confirmed:[],passed:false,passLog:'',claimed:false,sentAt:null,passedTo:''
};
const presenterOn=()=>new URLSearchParams(location.search).get('presenter')==='1';
function resetTrip(){
 waitingView=null;beforeRevision=null;
 const presenter=trip.presenter||presenterOn();
 Object.assign(trip,tripDefaults(),{
  planning:false,step:'shortlist',mode:'walking',ids:[],windowId:null,whenDraft:'',timeNote:'',read:null,
  ownAgent:null,note:'',noteSaved:false,forAgent:false,selectedStop:null,notSent:0,excluded:[],sent:false,sentOrder:null,split:null,
  activeSplit:0,built:null,framed:false,leased:false,offer:null,notice:'',
  clock:null,presenter,confirmed:[],passed:false,passLog:'',claimed:false,sentAt:null,passedTo:''
 });
 if(typeof resetTeam==='function')resetTeam();
 closeDemo()
}
function tripSelection(){
 return trip.split?trip.split[trip.activeSplit]:trip.ids
}
function timedStep(){return !trip.cancelled&&(trip.step==='trip'||trip.step==='sent')}
function requestTripRoutes(){
 if(!timedStep()||tripSelection().length<2)return;
 // Share the local Directions worker and its cache. Each direction has
 // its own key, even when the two routes happen to take the same time.
 const list=tripSelection().map(id=>homes[id]);
 for(const from of list){
  askRoute(from,endWork(),trip.mode);
  for(const to of list)if(from!==to)askRoute(from,to,trip.mode)
 }
}
function tripWindow(){
 if(!trip.window&&trip.windowId)trip.window=sampleWindow(trip.windowId);
 const w=trip.window;
 if(!validTripWindow(w))return null;
 const day=tripDayLabel(w.date);
 return {...w,day,label:day+' · '+formatMinutes(w.start)+' to '+formatMinutes(w.end)}
}
function planSignature(plan){
 return JSON.stringify([plan.window.date,plan.window.start,plan.window.end,plan.mode,plan.sendable,
  plan.stops.map(stop=>[stop.id,stop.arrive,stop.depart])])
}
function tripRecord(line){
 if(!line||trip.history.at(-1)===line)return;
 trip.history.push(line)
}
function tripHistory(){
 if(!trip.history.length)return '';
 return '<details class="tripHistory"><summary>Request history ('+trip.history.length+')</summary><ol>'+
  trip.history.map(line=>'<li>'+escapeHTML(line)+'</li>').join('')+'</ol></details>'
}
function recordDeparture(id){
 if(!trip.former.includes(id))trip.former.push(id);
 trip.kept='';trip.selectedStop=null
}
function tripQuestionContext(){
 if(!trip.note)return '';
 const missing=namedTripHomes(trip.note,homes,[...trip.ids,...trip.former]).filter(id=>!tripSelection().includes(id));
 return missing.length?'No longer on this trip: '+missing.map(id=>homes[id].addr).join(', '):''
}
function reviewKey(){return JSON.stringify([trip.note,tripQuestionContext()])}
function tripReviewNeeded(){return !!tripQuestionContext()&&trip.kept!==reviewKey()}
function tripQuestionReview(view='plan'){
 const context=tripQuestionContext();
 if(!context)return '';
 const pending=tripReviewNeeded(),desk=view==='team';
 const actions=pending?'<div class="tripActions">'+
  (desk?'':btn('tripEditNote','Edit question','outline'))+
  btn(desk?'tripRetainTeam':'tripRetain','Keep question anyway','outline')+'</div>':'';
 return '<div class="tripWarn tripReview" data-question role="status"><b>'+escapeHTML(context)+'</b><p>'+
  (pending?'Review the original question before any follow-up.':'Question kept after review. No visit added.')+'</p>'+actions+'</div>'
}
function noticeForTravel(){
 if(tripSelection().length<2)return '';
 return typeof tripTravelNotice==='function'?tripTravelNotice():trip.built?'':'<p role="status">Checking travel times…</p>'
}
function filterHint(h){return typeof tripFilterHint==='function'?tripFilterHint(h):''}
function workMinutes(id){return stored(homes[id],endWork(),trip.mode)?.minutes??Infinity}
function tripLeg(a,b){return stored(homes[a],homes[b],trip.mode)}
function legMinutes(a,b){return tripLeg(a,b)?.minutes??Infinity}
function assemble(){
 const ids=tripSelection();
 const win=tripWindow();
 if(!win||!validTripSelection(ids))return null;
 // The work estimate breaks ties between orders. One stop has no
 // alternative order or travel legs and never depends on the worker.
 if(ids.length>1)for(const id of ids){
  if(!stored(homes[id],endWork(),trip.mode))return null;
  if(ids.some(other=>other!==id&&!tripLeg(id,other)))return null
 }
 const issues=tripDistanceIssues(ids,legMinutes);
 const accepted=ids.filter(id=>!issues.some(issue=>issue.id===id));
 const plan=accepted.length?planTrip(accepted,legMinutes,win,id=>!!homes[id]?.occupied,workMinutes,null,trip.mode):null;
 const unavailable=issues.some(issue=>!Number.isFinite(issue.minutes))||(!plan&&accepted.length>0);
 const result=plan||{stops:[],order:[],mode:trip.mode};
 result.issues=issues;
 result.unavailable=unavailable;
 result.window=win;
 result.paths=[];
 result.mock=false;
 for(let i=1;i<result.order.length;i++){
  const a=result.order[i-1],b=result.order[i],route=tripLeg(a,b);
  result.paths.push(orientPath(route.path,homes[a],homes[b]));
  result.mock||=route.label==='Mock'
 }
 for(const issue of issues)issue.mock=ids.some(other=>other!==issue.id&&legMinutes(issue.id,other)===issue.minutes&&tripLeg(issue.id,other).label==='Mock');
 result.source=ids.length===1?'Single visit':result.mock?'Mock walking estimate':tripModes[trip.mode].label;
 result.overlap=!!(trip.partner?.trip.sent&&!trip.partner.trip.cancelled&&conflictingWindows(win,trip.partner.trip.window));
 result.sendable=!!plan&&!result.conflict&&!result.over&&!issues.length&&!result.overlap;
 return result
}
function refreshTrip(frame){
 trip.built=timedStep()?assemble():null;
 if(trip.sent&&!trip.revising&&!trip.cancelled&&trip.built){
  const key=planSignature(trip.built);
  if(trip.schedule&&key!==trip.schedule){
   trip.notice='The travel estimate changed. Check the revised times. Previous confirmations reopened.';
   reviseRequest();
  }
  trip.schedule=key
 }
 if(frame)trip.framed=false
}
// The phone sheet covers 53% of the main area. The map is shifted up by
// half that amount, so the visible streets stay near the camera centre
// even at the minimum zoom, where the street canvas cannot pan further.
function tripMapBox(w,h,open){
 if(!open)return {left:12,right:w-60,top:12,bottom:h-80};
 if(w>=900)return {left:380,right:w-66,top:12,bottom:h-30};
 const shift=.265*h;
 return {left:8,right:w-8,top:shift+54,bottom:h-shift-24}
}
function frameTrip(plan,width=W,height=H){
 const ids=plan?.order?tripSelection():plan;
 if(!ids?.length||!width||!height||typeof fitView!=='function'||typeof moveView!=='function')return false;
 const box=tripMapBox(width,height,s.left==='trip');
 const pads=plan?.order?{x:plan.issues.length?44:32,y:32}:{x:74,y:40};
 const inset={left:box.left+pads.x,right:box.right-pads.x,top:box.top+pads.y,bottom:box.bottom-pads.y};
 const bounds={west:Infinity,east:-Infinity,north:Infinity,south:-Infinity};
 function add(x,y){
  bounds.west=Math.min(bounds.west,x);bounds.east=Math.max(bounds.east,x);
  bounds.north=Math.min(bounds.north,y);bounds.south=Math.max(bounds.south,y)
 }
 for(const id of ids)if(homes[id])add(homes[id].x,homes[id].y);
 for(const path of plan?.paths||[])for(const [x,y] of path)add(x,y);
 const fit=fitView(bounds,width,height,inset);
 if(!fit)return false;
 // The shared camera transitions the entire map as one unit and respects
 // prefers-reduced-motion. Its render must observe trip.framed already set.
 moveView(fit.x,fit.y,fit.z);
 return true
}
function roughCentre(ids){
 const hs=ids.map(id=>homes[id]).filter(Boolean);
 if(!hs.length)return;
 s.x=hs.reduce((n,h)=>n+h.x,0)/hs.length;
 s.y=hs.reduce((n,h)=>n+h.y,0)/hs.length;
 s.z=0
}
function currentClock(){return trip.clock||{minutes:new Date().getHours()*60+new Date().getMinutes(),label:'Now'}}
function availableForTrip(h){
 return !!h&&h.mode==='lease'&&!h.status&&!(trip.leased&&h.id===tripHomes.leased)
}
function validTripSelection(ids=tripSelection()){
 return ids.length>=1&&ids.length<=4&&new Set(ids).size===ids.length&&ids.every(id=>availableForTrip(homes[id]))
}
function openPlanner(){
 if(!trip.planning&&!trip.ids.length&&!trip.sent){
  // Watched rentals remain suggestions until the renter explicitly adds them.
  trip.step='shortlist'
 }
 trip.planning=true;
 s.left='trip';s.focus=null;s.layerPanel=false;
 requestTripRoutes();refreshTrip(true);
 // Keep the browse area while choosing homes. Inspecting a filtered or
 // off-map selection should not erase the reason it disappeared.
 if(trip.step==='shortlist'&&typeof visible!=='undefined'&&trip.ids.some(id=>!visible.includes(homes[id])))trip.framed=true;
 render();
 if(typeof document!=='undefined'&&document.activeElement?.id==='tripEntry')$('#left .tripPanel h2')?.focus({preventScroll:true});
 announce('Viewing trip. '+trip.ids.length+(trip.ids.length===1?' home.':' homes.'))
}
function tripBar(){
 const label=trip.sent&&!trip.revising?'View request':trip.planning?'Back to trip':'Plan a viewing trip';
 return '<section aria-label="Viewing trip" class="compareDock startCompare tripDock"><div class="compareTitle"><strong>Viewing trip</strong></div>'+btn('tripOpen',label,'primary')+'</section>'
}
function tripReturn(){
 if(!trip.planning||s.left==='trip')return '';
 const count=trip.sent?trip.ids.length+(trip.ids.length===1?' home':' homes'):trip.ids.length+' of 4';
 return '<div class="tripReturn">'+btn('tripOpen',trip.sent&&!trip.revising?'View request':'Back to trip','outline')+'<span>'+count+'</span></div>'
}
function tripHomeAction(h,style){
 if(trip.partner?.trip.ids.includes(h.id))return '<small>On your other trip</small>';
 if(trip.clarifying||trip.sent&&!trip.revising||!availableForTrip(h))return '';
 const remove=trip.ids.includes(h.id);
 if(!remove&&trip.ids.length>=4)return '';
 return btn((remove?'tripRemove:':'tripAdd:')+h.id,remove?'Remove from trip':'Add to trip',style)
}
function tripListButton(h){
 if(!trip.planning||s.left==='trip')return '';
 return tripHomeAction(h,'link tripListAction')
}
function tripCardLine(h){
 if(!h||s.left!=='detail')return '';
 const action=tripHomeAction(h,'primary tripCardAction');
 const held=h.occupied?'Occupied':'';
 const state=trip.clarifying?'Editing questions only':!availableForTrip(h)&&!(trip.leased&&h.id===tripHomes.leased)?'Trips require active rentals.':trip.leased&&h.id===tripHomes.leased?'Leased · unavailable':trip.sent&&trip.ids.includes(h.id)?(trip.cancelled?'Cancelled request':trip.revising?'Editing request':'In your request'):
  (!trip.sent||trip.revising)&&!action&&availableForTrip(h)?'Trip full · remove a home to add another.':'';
 const note=[state,held].filter(Boolean).join(' · ');
 return (action?'<div class="row">'+action+'</div>':'')+(note?'<small class="tripMeta">'+note+'</small>':'')
}
function tripPinNote(h){
 if(trip.built||!trip.ids.includes(h.id))return '';
 if(typeof pinNote!=='function'||typeof directionsOn!=='function'||!directionsOn())return '';
 return pinNote(true,typeof workRoute==='function'?workRoute(h):null)
}
function tripCovered(id){
 // When reviewing the route, leave the streets and any enabled Nearby
 // places visible. Results and the ordinary map keep all their listings.
 return trip.ids.includes(id)||s.left==='trip'&&trip.built&&!tripDirectionsActive()
}
const tripIcons={
 walking:'M15 4a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 1 1 3.2 0M5 13l2-5 5-1 4 5 4 1M12 7l-2 7 5 3 1 5M10 14l-2 5-4 3',
 cycling:'M9 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0M23 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0M5 16l4-8 4 8H5M13 16l3-8H9L8 5H5M19 16 15 4h3',
 driving:'M3 11l2-6h14l2 6M2 11h20v7H2zM5 18v2m14-2v2M5 14h2m10 0h2'
};
function tripIcon(mode){
 return '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+tripIcons[mode]+'"/></svg>'
}
function tripEnd(i,count){
 return count===1?'Only stop':i===0?'Start':i===count-1?'End':''
}
function stopRow(stop,index,plan,receipt=false){
 const h=homes[stop.id],selected=trip.selectedStop===stop.id;
 const when=formatMinutes(stop.arrive)+'–'+formatMinutes(stop.depart);
 const mode=tripModes[plan.mode],end=tripEnd(index,plan.stops.length);
 const next=!receipt&&stop.leg?'<div class="tripNext">'+tripIcon(plan.mode)+stop.leg+' min '+mode.leg+
  (mode.stop?' · incl. '+mode.stop+(mode.leg==='drive'?' to park':' to lock up'):'')+'</div>':'';
 let note='';
 if(h.occupied&&!receipt){
  const moved=plan.reordered?(index===0?'Shown first':'Moved earlier')+' to finish by 8 pm. ':'';
  note='<div class="tripHeld"><b>Occupied.</b> '+moved+'The listing agent confirms with the tenant.'+
   '<details class="tripInfo"><summary>Why?</summary><p>Once a tenancy is ending, an Ontario rental can be shown to new tenants only between 8 a.m. and 8 p.m., and the landlord has to tell the current tenant first or make a reasonable effort to. '+ref('https://www.ontario.ca/laws/statute/06r17','Residential Tenancies Act s. 26(3)')+'</p></details></div>'
 }
 const label='<span class="tripNum">'+(index+1)+'</span><span><b>'+escapeHTML(h.addr)+'</b>'+
  (end?' <span class="tripEnd">'+end+'</span>':'')+'<small>'+when+(receipt?'':' · '+money(h.price)+' /mo')+'</small>'+
  filterHint(h)+(receipt?'<small class="tripConfirmation'+(trip.confirmed.includes(stop.id)?' confirmed':'')+'">'+escapeHTML(stopState(stop.id,trip.confirmed))+'</small>':'')+'</span>';
 const row=btn('tripSelect:'+stop.id,label,'tripSelect'+(selected?' chosenStop':''),
  receipt?'View home · '+h.addr+' · '+when+' · '+stopState(stop.id,trip.confirmed):'',
  receipt?'':'aria-pressed="'+selected+'"');
 const links='<div class="tripStopLinks">'+
  (!receipt?btn('tripHome:'+stop.id,'View home','link','View home at '+h.addr):'')+
  btn('tripNearby:'+stop.id,'Nearby','link','Nearby at '+h.addr)+'</div>';
 return '<div class="tripStop">'+row+links+note+next+'</div>'
}
function offerBlock(){
 if(trip.partner?.trip.ids.includes(trip.offer)||trip.offer==null||!homes[trip.offer]||trip.ids.includes(trip.offer))return '';
 const h=homes[trip.offer],bit=typeof workBit==='function'?workBit(h.id):'';
 return '<div class="tripOk"><b>Suggested replacement</b><div>'+escapeHTML(h.addr)+' · '+money(h.price)+' /mo'+bit+'</div>'+(trip.sent?'<p>Adding it changes your request and requires fresh confirmation.</p>':'')+btn('tripTakeOffer','Add this home',trip.sent?'primary':'outline')+'</div>'
}
function noticeBlock(){return trip.notice?'<p class="tripWarn">'+escapeHTML(trip.notice)+'</p>':''}
function shortlistBody(){
 const count=trip.ids.length;
 const rows=trip.ids.map((id,i)=>{
  const h=homes[id],bit=typeof workBit==='function'?workBit(id):'';
  const hint=filterHint(h)||(typeof visible!=='undefined'&&!visible.includes(h)?'<small class="tripFilterHint">Outside current map area</small>':'');
  const open=btn('home:'+id,escapeHTML(h.addr),'shortlistHome','View '+h.addr+' on map');
  return '<div class="tripHomeRow"><span class="tripNum">'+(i+1)+'</span><div>'+open+hint+'<div class="tripMeta">'+money(h.price)+' /mo'+bit+(h.occupied?' · Occupied':'')+'</div></div>'+btn('tripRemove:'+id,'Remove','link','Remove '+h.addr)+'</div>'
 }).join('');
 const hint=count===0?'Choose 1–4 active rentals for one viewing request.':
  count===1?'Choose when to visit this home, or add up to three more rentals.':
  count===3?'Choose when or add a fourth rental.':'Choose when to see these homes in one trip.';
 const heading='<h3>'+count+' of 4 homes</h3><p class="tripMeta">'+hint+'</p>';
 const watched=s.watch?.some(id=>availableForTrip(homes[id])&&!trip.ids.includes(id));
 const add=count<4?'<div class="row">'+btn('tripResults',count?'Add homes':'Choose homes',count?'outline':'primary')+(watched?btn('tripWatched','Watched','outline'):'')+'</div>':'';
 const next=validTripSelection()?btn('tripWhen','Choose when','primary block spaced'):'';
 return heading+noticeBlock()+rows+offerBlock()+add+next+(trip.note?noteBlock():'')+'<p class="tripProfile">Sam · renting · walks to Yonge–Eglinton · moves 1 Feb</p>'
}
function tripModeChoices(question=false){
 const chips=Object.entries(tripModes).map(([id,spec])=>{
  const on=trip.mode===id;
  return btn('tripMode:'+id,tripIcon(id)+spec.name,'chip'+(on?' on':''),'','aria-pressed="'+on+'"')
 }).join('');
 const hint=tripSelection().length===1?
  {walking:'',cycling:'Allow 2 minutes before the visit to lock up.',driving:'Allow 5 minutes before the visit to park.'}[trip.mode]:
  tripModes[trip.mode].hint;
 return (question?'<h3>How are you getting there?</h3>':'')+'<div class="tripModes" role="group" aria-label="Trip mode">'+chips+'</div>'+
  (hint?'<p class="tripMeta">'+hint+'</p>':'')
}
function whenBody(){
 const chips=Object.values(tripWindows).map(w=>{
  const on=trip.windowId===w.id;
  return btn('tripChip:'+w.id,w.label,'chip'+(on?' on':''),'','aria-pressed="'+on+'"')
 }).join('');
 const agent=['yes','no'].map(value=>{
  const on=trip.ownAgent===(value==='yes');
  return btn('tripAgent:'+value,value==='yes'?'Yes':'No','chip'+(on?' on':''),'','aria-pressed="'+on+'"')
 }).join('');
 const recipient=trip.ownAgent?'Mock handoff to your agent. No team queue.':'One mock request for the local team to claim.';
 const ask=trip.revising?'<p class="tripMeta">Same request · '+(trip.ownAgent?'Your agent':'Local team')+'</p>':'<h3>Already working with an agent?</h3><div class="chips">'+agent+'</div>'+(trip.ownAgent===null?'':'<p class="tripMeta">'+recipient+'</p>');
 const field='<label for="tripWhen">Or type a time</label><div class="tripInput"><input id="tripWhen" value="'+escapeHTML(trip.whenDraft)+'" placeholder="Tuesday after work">'+btn('tripRead','Read time','outline')+'</div><p class="sigmai">SigmaAI · simulated in this prototype</p>'+
  (trip.read?'<p id="tripReading" role="status" class="'+(trip.read.ok?'tripMeta':'tripWarn')+'">'+escapeHTML(trip.read.line)+'</p>':'');
 const w=trip.window||{};
 const fields='<div class="tripDateFields">'+[['Date','date',w.date||''],['From','time',clockField(w.start)],['Until','time',clockField(w.end)]].map(([name,type,value])=>
  '<label>'+name+'<input type="'+type+'" id="trip'+name+'" value="'+escapeHTML(value)+'" '+(type==='date'?'min="'+tripCalendarStart+'" max="2099-12-31"':'')+'></label>').join('')+'</div>';
 return (trip.partner?noticeBlock():'')+ask+tripModeChoices(true)+'<h3>When can you go?</h3><div class="chips">'+chips+'</div>'+field+
  '<h3>Review date &amp; window</h3><p class="tripMeta">Toronto time · demo starts Thu, Jan 7, 2027. Change any field below.</p>'+fields+
  '<div id="tripNext">'+timeNext()+'</div>'+btn('tripShort','Back to homes','link')
}
function timeNext(){
 if(!validTripSelection())return '<p class="tripMeta">Choose 1–4 active rentals to continue.</p>';
 if(!validTripWindow(trip.window))return '<p class="tripMeta">Choose a day and at least 20 minutes on the same day, or read your time above.</p>';
 if(trip.ownAgent===null)return '<p class="tripMeta">Say if you have an agent.</p>';
 if(trip.split&&conflictingWindows(trip.window,trip.splitWindow))return '<p class="tripWarn" role="status">Trips overlap. Choose another window.</p>';
 if(trip.partner?.trip.sent&&!trip.partner.trip.cancelled&&conflictingWindows(trip.window,trip.partner.trip.window))return '<p class="tripWarn" role="status">Overlaps the other request. Choose another window.</p>';
 return '<p class="tripMeta">Proposed only · '+escapeHTML(tripWindow().label)+'</p>'+btn('tripShow','See the trip','primary block spaced')
}
function chooseTripWindow(id,typed,parsed){
 const matches=parsed.ok&&[parsed.id,...parsed.also].includes(id);
 trip.windowId=id;trip.timeNote=matches?typed.trim():'';
 trip.whenDraft=trip.timeNote;
 trip.window=sampleWindow(id,trip.timeNote);
 trip.read={ok:true,id,line:'Suggested '+tripWindow().label+'. Check the date and hours.'+
  (parsed.also?.length?' Only the selected window will be used.':'')+
  (!matches&&typed.trim()?' Typed text cleared and excluded.':'')};
}
function distanceNotice(plan){
 const info='<details class="tripInfo"><summary>Why the 20 min limit?</summary><p>One agent covers one area in one window.</p></details>';
 if(plan.unavailable){
  const label=plan.mode==='driving'?'No driving route':plan.mode==='cycling'?'No cycling route':'No walking route';
  return '<div class="tripWarn" role="status"><b>'+label+'</b> between these homes. '+btn('tripMode:walking','Walk instead','link')+'</div>'
 }
 if(!plan.issues.length)return '';
 const drive=plan.mode!=='driving';
 const names=plan.issues.map(({id,minutes,mock})=>'<div><b>'+escapeHTML(homes[id].addr)+'</b><div>Too far for this trip ('+minutes+' min away'+(mock?' · Mock':'')+').</div>'+(trip.sent||trip.partner||trip.split?'':btn('tripSolo:'+id,'Plan separately','outline','Plan '+homes[id].addr+' on its own'))+'</div>').join('');
 return '<div class="tripWarn tripDistance" role="status">'+names+(drive?btn('tripDrive','Switch to Drive','primary'):'')+info+'</div>'
}
function problemBlock(plan){
 if(plan.overlap)return '<p class="tripWarn">This conflicts with the other request. Change time to continue.</p>';
 if(plan.conflict)return '<p class="tripWarn">The occupied home needs a visit between 8 am and 8 pm. Choose another time.</p>';
 if(plan.over<=0)return '';
 if(plan.stops.length===1)return '<p class="tripWarn">'+overText(plan.over)+'. Allow '+plan.total+' minutes for this visit including '+(plan.mode==='driving'?'parking':'locking up')+', or change the travel mode.</p>';
 const split=trip.partner||trip.revising||trip.split?null:splitOrder(plan.order);
 const buttons=(trip.split?'':btn('tripDrop','Drop the farthest home','outline'))+(split?btn('tripSplit','Split into two trips','outline'):'');
 return '<div class="tripWarn">'+overText(plan.over)+'.</div><div class="row">'+buttons+'</div>'
}
function noteBlock(){
 return '<div id="questionReview">'+tripQuestionReview()+'</div>'+noteFields()
}
function noteFields(){
 if(trip.noteSaved&&trip.note){
  const title=trip.forAgent?'For your agent':'Note saved for your agent';
  return '<div class="tripOk"><b>'+title+'</b><div>'+escapeHTML(trip.note)+'</div>'+
   (trip.forAgent?'<p class="sigmai">Flagged by SigmaAI · simulated in this prototype</p>':'')+btn('tripEditNote','Edit note','link')+'</div>'
 }
 return '<label for="tripNote">Note for your agent (optional)</label><div class="tripInput"><input id="tripNote" value="'+escapeHTML(trip.note)+'" placeholder="Can I bring my dog?">'+btn('tripSaveNote','Add note','outline')+'</div><p class="sigmai">SigmaAI flags questions for your agent · simulated</p>'
}
function sendBlock(){
 if((!trip.clarifying&&(!trip.built?.sendable||!validTripSelection()))||trip.cancelled)return '';
 if(tripReviewNeeded())return btn('tripReviewNote','Review question first','outline block');
 if(trip.revising)return '<small class="tripRecipient">Mock edit · review before applying</small>'+btn('tripApply','Apply changes','primary block');
 const who=trip.ownAgent?'Your agent':'Local team';
 return '<small class="tripRecipient">'+who+' · Simulated request</small>'+btn('tripSend',trip.ownAgent?'Send to your agent':'Send one request','primary block')
}
function tripSummary(plan){
 const single=plan.stops.length===1,extra=tripModes[plan.mode].stop;
 const duration=single?viewingMinutes+' min visit'+(extra?' + '+extra+' min to '+(plan.mode==='driving'?'park':'lock up'):''):
  plan.source+' · '+viewingMinutes+' min at each home';
 const state=trip.confirmed.length&&trip.sent&&!trip.revising?
  (single?'Mock confirmation below':'Mock confirmations below'):(single?'Proposed time · awaiting confirmation':'Proposed times · awaiting confirmation');
 return '<div class="tripSummary"><b>'+escapeHTML(plan.window.day)+' · '+formatMinutes(plan.start)+' – '+formatMinutes(plan.end)+'</b><strong>'+plan.total+' min</strong></div>'+
  '<p class="tripMeta">'+duration+'</p>'+
  '<p class="tripMeta">'+state+' · Toronto</p>'+
  (trip.timeNote?'<p class="tripMeta">Time request · '+escapeHTML(trip.timeNote)+'</p>':'')
}
function tripBody(withSend=true){
 const plan=trip.built;
 const edit='<div class="row tripEdit">'+btn('tripBackWhen','Change time','link')+btn('tripShort','Edit homes','link')+'</div>';
 const which=trip.split?'<div class="row">'+trip.split.map((part,i)=>btn('tripHalf:'+i,'Trip '+(i+1)+' · '+part.length+(part.length===1?' home':' homes'),'chip'+(i===trip.activeSplit?' on':''),'','aria-pressed="'+(i===trip.activeSplit)+'"')).join('')+'</div><p class="tripMeta">Only Trip '+(trip.activeSplit+1)+' will be requested. Other proposal · '+escapeHTML(tripDayLabel(trip.splitWindow.date))+' '+formatMinutes(trip.splitWindow.start)+'–'+formatMinutes(trip.splitWindow.end)+'.</p>':'';
 const top=noticeBlock()+which+tripModeChoices()+noticeForTravel();
 if(!plan)return top+edit+(trip.note?noteBlock():'');
 const rows=plan.stops.map((stop,i)=>stopRow(stop,i,plan)).join('');
 if(plan.unavailable||plan.issues.length)return top+distanceNotice(plan)+edit+(trip.note?noteBlock():'')+(rows?'<h3>Homes that fit together</h3>'+rows:'');
 return top+tripSummary(plan)+problemBlock(plan)+rows+offerBlock()+noteBlock()+edit+(withSend?sendBlock():'')
}
function timeline(plan){
 const assigned=trip.ownAgent?'Your agent':trip.claimed?'Done':trip.passed?'Passed on':'Waiting';
 const confirmed=plan.stops.filter(stop=>trip.confirmed.includes(stop.id)).length;
 const rows=[['Mock request','Done'],['Agent assigned',assigned],[plan.stops.length===1?'Listing agent confirmation':'Listing agent confirmations',confirmed?confirmed+' of '+plan.stops.length+' confirmed':'Waiting']];
 return '<ol class="timeline">'+rows.map(([label,state])=>'<li class="'+(state==='Done'?'done':'')+'"><b>'+escapeHTML(label)+'</b> · '+escapeHTML(state)+'</li>').join('')+'</ol>'+
  plan.stops.map((stop,i)=>stopRow(stop,i,plan,true)).join('')+'<p class="tripMeta">Trip day · '+plan.window.day+'</p>'
}
function describeRequest(){
 const stops=trip.built?.stops||[];
 return (tripWindow()?.label||'Date pending')+' · '+tripModes[trip.mode].name+' · '+
  (stops.length?stops.map(st=>homes[st.id].addr+' '+formatMinutes(st.arrive)+(trip.confirmed.includes(st.id)?' (mock confirmed)':'')).join(', '):
   trip.ids.map(id=>homes[id].addr).join(', '))+
  (trip.timeNote?' · Time wording: '+trip.timeNote:'')+(trip.note?' · Note: '+trip.note:'')
}
function tripPartnerLink(){
 if(!trip.partner||trip.revising)return '';
 const other=trip.partner.trip;
 return '<div class="tripReview"><b>Trip '+trip.splitIndex+' of 2</b> · '+(trip.cancelled?'Cancelled':trip.sent?'Mock request':'Not requested')+
  '<div>'+btn('tripPartner','View Trip '+other.splitIndex+' · '+(other.cancelled?'cancelled':other.sent?'request':'draft'),'link')+'</div>'+
  '<small>'+escapeHTML(validTripWindow(other.window)?tripDayLabel(other.window.date)+' · '+formatMinutes(other.window.start)+'–'+formatMinutes(other.window.end)+' · ':'')+escapeHTML(other.ids.map(id=>homes[id].addr).join(', '))+'</small></div>'
}
function remainingHomes(){
 if(trip.partner)return tripPartnerLink();
 if(!trip.notSent)return '';
 return '<div class="tripReview"><b>'+trip.notSent+' other home'+(trip.notSent===1?' was':'s were')+' not requested.</b> '+
  trip.excluded.map(id=>escapeHTML(homes[id].addr)).join(', ')+
  '<p>Choose a separate window for '+(trip.notSent===1?'this home':'these homes')+'. This request stays available.</p>'+btn('tripRemaining',trip.notSent===1?'Plan remaining home':'Plan remaining homes','outline')+'</div>'
}
function customerTools(){
 if(trip.cancelPending)return '<div class="tripWarn" role="alert">Close this mock request? Your history stays here. Nothing will be sent.'+
  '<div class="tripActions">'+btn('tripKeep','Keep request','outline')+btn('tripCancelNow','Confirm cancellation','outline')+'</div></div>';
 return '<div class="tripActions">'+btn('tripClarify','Clarify or reply','outline')+btn('tripRevise','Edit trip','outline')+
  btn('tripCancel','Cancel request','link')+'</div>'
}
function sentBody(){
 if(trip.cancelled)return '<div class="tripWarn"><b>Request cancelled</b><p>No visits booked. Nothing was sent.</p></div>'+remainingHomes()+tripHistory();
 const plan=trip.built;
 const status=typeof replyStatus==='function'?replyStatus():'<p>Mock request. Nothing was sent.</p>';
 const question=trip.note?'<div class="tripOk"><b>For your agent</b><div>'+escapeHTML(trip.note)+'</div></div>'+tripQuestionReview():'';
 const needsReview=tripReviewNeeded();
 const tail=(needsReview?'':question)+remainingHomes()+tripHistory();
 const actions=(needsReview?question:'')+customerTools()+noticeForTravel();
 if(!trip.ids.length)return noticeBlock()+'<p>There are no homes left on this request.</p>'+status+actions+offerBlock()+tail;
 if(!plan)return noticeBlock()+status+actions+tail;
 if(!plan.sendable){
  const single=trip.ids.length===1;
  const reason=plan.overlap?'Windows overlap. Change the date or hours.':single?'This visit no longer fits the allowed viewing window.':plan.unavailable?'No route is available for these stops.':plan.issues.length?
   'The remaining homes are more than 20 minutes apart.':'These stops no longer fit the allowed viewing times.';
  const modes=Object.keys(tripModes).filter(m=>m!==trip.mode).map(m=>btn('tripReplan:'+m,'Try '+tripModes[m].name,'outline')).join('');
  return noticeBlock()+'<p class="tripWarn">'+reason+(single?' Your agent needs to review the visit. No time is confirmed.':' Your agent needs to review the stops. No times are confirmed.')+'</p>'+
   '<p>'+trip.ids.map(id=>escapeHTML(homes[id].addr)).join(' · ')+'</p>'+status+actions+
   '<h3>Update this request</h3><p class="tripMeta">Changing travel mode keeps the same request and requires a new review.</p>'+
   '<div class="row">'+modes+'</div>'+offerBlock()+tail
 }
 return noticeBlock()+status+actions+offerBlock()+tripSummary(plan)+timeline(plan)+tail
}
function requestSnapshot(){
 // Store scalar request state, never map data, computed routes or other
 // customers. A swap rebuilds the selected draft and queue from this state.
 const {partner,built,returnStop,...state}=trip;
 const {requests,...desk}=team;
 return JSON.parse(JSON.stringify({trip:{...state,cancelPending:false},team:{...desk,open:false}}))
}
function otherRequest(start){
 const open=team.open;
 const snapshot=requestSnapshot(),other=trip.partner;
 const clock=trip.clock,leased=trip.leased;
 if(start){
  const {excluded,mode,ownAgent,splitIndex}=trip;
  const left=excluded.filter(id=>availableForTrip(homes[id]));
  if(!left.length){toast('No remaining homes available.');return}
  resetTrip();
  // Questions and history stay with the first request. The next recipient may differ.
  Object.assign(trip,{ids:left,mode,ownAgent,step:'when',planning:true,splitIndex:splitIndex===1?2:1,
   notice:'New draft. Choose a separate window. Questions stay with the other request.'});

 }else{
  resetTrip();
  Object.assign(trip,other.trip,{planning:true,framed:false,built:null,returnStop:null});
  Object.assign(team,other.team,{open,selected:'sam',requests:[]})
 }
 trip.partner=snapshot;trip.clock=clock;trip.leased=leased;
 if(trip.sent&&typeof syncTeamClock==='function')syncTeamClock();
 s.left='trip';s.layerPanel=false;s.focus=null;
 requestTripRoutes();refreshTrip(true);render(true);
 announce('Trip '+trip.splitIndex+' · '+(trip.sent?'request':'draft'))
}
// An edit can begin while a saved request is still waiting on the worker.
// Compare the customer's intent independently of the generated itinerary.
function requestIntent(t){
 return JSON.stringify([t.ids.slice().sort((a,b)=>a-b),t.mode,t.window?.date,t.window?.start,t.window?.end])
}
function beginRevision(clarify){
 if(!trip.sent||trip.cancelled||trip.revising)return;
 trip.cancelPending=false;tripWindow();
 beforeRevision={...trip,ids:trip.ids.slice(),former:trip.former.slice(),history:trip.history.slice(),confirmed:trip.confirmed.slice(),
  window:trip.window&&{...trip.window},description:describeRequest()};
 trip.revising=true;trip.step=trip.ids.length?'trip':'shortlist';trip.notice='';
 if(clarify){trip.noteSaved=false;trip.clarifying=true;trip.step='sent'}
 render();
 if(clarify)$('#tripNote')?.focus()
}
function finishRevision(apply){
 const saved=beforeRevision;
 if(!saved||!trip.revising)return;
 if(apply&&(tripReviewNeeded()||(!trip.clarifying&&(!trip.built?.sendable||!validTripSelection()))))return;
 beforeRevision=null;
 if(!apply){
  const {description,...original}=saved;
  Object.assign(trip,original);
  trip.built=null;requestTripRoutes();refreshTrip(true)
 }else{
  const changed=requestIntent(saved)!==requestIntent(trip)||
   !!trip.built&&!!saved.schedule&&saved.schedule!==planSignature(trip.built);
  const edited=trip.note!==saved.note||trip.timeNote!==saved.timeNote||trip.kept!==saved.kept;
  trip.step='sent';trip.revising=false;trip.clarifying=false;trip.noteSaved=!!trip.note;trip.forAgent=noteForAgent(trip.note);
  if(changed&&trip.built?.sendable)trip.ids=trip.built.order.slice();
  if(changed||edited){
   tripRecord('Previous request · '+saved.description);
   trip.notice=changed?(trip.ids.length===1?'Itinerary changed. Visit time reopened for confirmation.':'Itinerary changed. All times reopened for confirmation.'):
    'Note updated. '+(trip.ids.length===1?'Visit time unchanged.':'Visit times unchanged.')+' Review the new wording.';
   reviseRequest(changed);trip.schedule=trip.built?planSignature(trip.built):saved.schedule
  }else trip.notice='No changes to your request.'
 }
 s.left='trip';trip.framed=false;render(true);announce(apply?'Mock request reviewed. Nothing was sent.':'Edits discarded.')
}
function splitTrip(parts){
 if(trip.sent||trip.partner||!parts?.[1]?.length)return;
 trip.split=parts;trip.activeSplit=0;trip.splitIndex=1;
 // Never suggest simultaneous showings. The second draft is a visibly
 // editable alternative one week later, with its own date and note.
 trip.splitWindow={...trip.window,date:tripDayPlus(trip.window.date,7)};
 trip.notice='Check both proposed dates. Each trip needs its own request.';
 showBuilt()
}
function switchHalf(index){
 if(!trip.split||trip.activeSplit===index||![0,1].includes(index))return;
 [trip.window,trip.splitWindow]=[trip.splitWindow,trip.window];
 trip.activeSplit=index;trip.splitIndex=index+1;
 trip.windowId='manual';trip.read=null;
 showBuilt()
}
function openStop(id,nearby){
 if(!trip.built?.order.includes(id)||trip.cancelled)return;
 trip.selectedStop=id;
 trip.returnStop={id,x:s.x,y:s.y,z:s.z,top:$('#left .tripPanel .scroll')?.scrollTop||0};
 selectHome(id);
 if(nearby)updateLayers(true);
 else $('#left [data-act="tripOpen"]')?.focus({preventScroll:true});
 announce(homes[id].addr+' · '+(nearby?'Nearby layers':'Home details'))
}
function tripPanel(){
 if(typeof syncTeamClock==='function')syncTeamClock();
 const body=trip.clarifying?'<h3>Clarify your request</h3><p class="tripMeta">Update the note for your agent. Your earlier wording stays in history.</p>'+noteBlock()+tripHistory():trip.step==='when'?whenBody():trip.step==='trip'?tripBody(false):trip.step==='sent'?sentBody():shortlistBody();
 const send=(trip.step==='trip'||trip.clarifying)?sendBlock():'';
 const mode=timedStep()?'<span class="tripModeTag">'+tripIcon(trip.mode)+tripModes[trip.mode].name+'</span>':'';
 const edit=trip.revising?'<div class="tripReview"><b>Editing · nothing sent</b><p>'+(trip.clarifying?'This changes your note only.':'Changing the itinerary requires fresh confirmation. Editing only the note keeps the schedule.')+'</p>'+btn('tripDiscard','Discard changes','link')+'</div>':'';
 const session='<p class="tripMeta">Demo only · Reload can restore this tab for 2 hours. Unapplied edits are discarded. Reset clears requests.</p>';
 const page=(trip.clarifying?'clarify':trip.step)+'-'+trip.mode+'-'+tripSelection().join('-');
 return '<section class="panel side tripPanel" aria-label="Viewing trip" data-page="'+page+'">'+head('Viewing trip'+mode,'tripClose')+
  '<div class="scroll padded">'+edit+(!trip.sent?tripPartnerLink():'')+body+(trip.step!=='sent'?tripHistory():'')+session+'</div>'+(send?'<div class="tripSend">'+send+'</div>':'')+'</section>'
}
function showBuilt(){
 trip.step='trip';trip.selectedStop=null;trip.framed=false;s.left='trip';s.focus=null;s.layerPanel=false;
 requestTripRoutes();refreshTrip(true);render(true)
}
function leaseHome(){
 const h=homes[tripHomes.leased];
 if(!trip.ids.includes(h.id))return;
 tripRecord('Before lease · '+describeRequest());
 recordDeparture(h.id);
 trip.ids=trip.ids.filter(id=>id!==tripHomes.leased);
 trip.leased=true;trip.offer=trip.ids.includes(tripHomes.offer)?null:tripHomes.offer;trip.split=null;trip.framed=false;
 trip.notice=h.addr+' was leased. It left this trip.';
 if(trip.sent)reviseRequest();
 requestTripRoutes();refreshTrip(true);
 toast(trip.notice);announce(trip.notice)
}
function reviseRequest(reopen=true){
 tripRecord(trip.notice);
 trip.schedule='';
 trip.sentOrder=trip.ids.slice();
 trip.selectedStop=null;trip.returnStop=null;
 trip.excluded=trip.excluded.filter(id=>!trip.ids.includes(id));trip.notSent=trip.excluded.length;
 // A revised stop or time needs a fresh confirmation and draft.
 if(reopen)trip.confirmed=[];
 if(typeof resetTeamDraft==='function')resetTeamDraft()
}
function tripAction(a,b){
 if(a==='reset'){
  const demo=new URLSearchParams(location.search).get('demo');
  resetTrip();
  if(openTripDemo(demo)||typeof openTeamDemo==='function'&&openTeamDemo(demo)){render(true);return true}
  return false
 }
 if(a==='demoMenu'){toggleDemo();return true}
 if(a==='tripOpen'){
  const back=trip.returnStop;
  if(back&&timedStep()){
   trip.returnStop=null;
   Object.assign(s,{left:'trip',focus:null,layerPanel:false,x:back.x,y:back.y,z:back.z});
   trip.framed=true;render(true);
   const scroll=$('#left .tripPanel .scroll');if(scroll)scroll.scrollTop=back.top;
   $('#left [data-act="tripSelect:'+back.id+'"]')?.focus();return true
  }
  openPlanner();return true
 }
 if(a==='tripHome'||a==='tripNearby'){openStop(+b,a==='tripNearby');return true}
 if(a==='tripReviewNote'){$('#left .tripReview [data-act="tripEditNote"]')?.focus();return true}
 if(a==='tripRetain'||a==='tripRetainTeam'){
  if(!tripReviewNeeded()||trip.cancelled)return true;
  trip.note=trip.note.trim();trip.kept=reviewKey();trip.noteSaved=true;
  const desk=a==='tripRetainTeam';
  tripRecord((desk?'Agent':'Renter')+' kept a question about a removed home: '+trip.note);
  if(trip.sent&&!trip.revising){
   trip.notice='Question retained intentionally. No visit added.';
   if(typeof resetTeamDraft==='function')resetTeamDraft()
  }
  render();
  if(desk&&typeof focusTeam==='function')focusTeam('#teamBrief');
  else ($('#left [data-act="tripApply"]')||$('#left [data-act="tripSend"]')||$('#left h2'))?.focus();
  announce('Question retained. No visit added.');return true
 }
 if(a==='tripClarify'||a==='tripRevise'){beginRevision(a==='tripClarify');return true}
 if(a==='tripDiscard'||a==='tripApply'){finishRevision(a==='tripApply');return true}
 if(a==='tripCancel'||a==='tripKeep'){
  if(!trip.sent||trip.revising||trip.cancelled)return true;
  trip.cancelPending=a==='tripCancel';render();
  $(trip.cancelPending?'[data-act=tripKeep]':'[data-act=tripCancel]')?.focus();return true
 }
 if(a==='tripCancelNow'){
  if(!trip.sent||trip.revising||!trip.cancelPending||trip.cancelled)return true;
  tripRecord('Cancelled · '+describeRequest());
  if(typeof team!=='undefined'&&team.reply)tripRecord((team.approved?'Prior reply: ':'Previous draft: ')+team.reply);
  trip.cancelPending=false;trip.cancelled=true;trip.confirmed=[];trip.built=null;trip.offer=null;
  tripRecord('Mock request closed. No times held. Nothing was sent.');
  render();announce('Request cancelled. Nothing was sent.');return true
 }
 if(a==='tripRemaining'||a==='tripPartner'){
  if(!trip.revising&&(a==='tripRemaining'?trip.sent&&trip.notSent&&!trip.partner:trip.partner))otherRequest(a==='tripRemaining');
  return true
 }
 if(trip.cancelled&&a.startsWith('trip')&&a!=='tripClose')return true
 if(a==='tripClose'){s.left='';s.focus=null;render();return true}
 if(a==='tripResults'){
  changeMode(s,'lease');s.status=0;trip.planning=true;s.left='list';s.focus=null;render();return true
 }
 if(a==='tripIssue'){
  if(s.left!=='trip')openPlanner();
  $('#left .tripDistance')?.scrollIntoView({block:'nearest'});return true
 }
 if(a==='tripSelect'){
  const id=+b,stop=trip.built?.stops.find(stop=>stop.id===id);
  if(!stop)return true;
  if(trip.step==='sent'){openStop(id,false);return true}
  trip.selectedStop=id;
  const h=homes[id];
  if(s.left!=='trip')openPlanner();
  else{
   const box=tripMapBox(W,H,true),x=cx(h.x),y=cy(h.y);
   // Selecting a row is an explicit request to reveal that stop.
   if(x<box.left+20||x>box.right-20||y<box.top+20||y>box.bottom-20)trip.framed=false;
   render()
  }
  $('#left .chosenStop')?.scrollIntoView({block:'nearest'});
  announce(h.addr+' selected. '+formatMinutes(stop.arrive)+'.');return true
 }
 if(a==='tripWatched'){trip.planning=true;s.left='watch';s.focus=null;render();return true}
 if(trip.clarifying&&(a==='tripAdd'||a==='tripRemove'))return true;
 if(a==='tripAdd'){
  const id=+b;
  if(trip.partner?.trip.ids.includes(id)||trip.sent&&!trip.revising||!availableForTrip(homes[id])||trip.ids.includes(id)||trip.ids.length>=4)return true;
  if(trip.offer===id)trip.offer=null;
  trip.planning=true;trip.ids.push(id);trip.split=null;trip.built=null;trip.framed=false;
  requestTripRoutes();toast(homes[id].addr+' added to the trip. '+trip.ids.length+' of 4.');render();return true
 }
 if(a==='tripRemove'){
  if((trip.sent&&!trip.revising)||!trip.ids.includes(+b))return true;
  tripRecord('Removed '+homes[+b].addr+(trip.note?' · Original note: '+trip.note:''));
  recordDeparture(+b);
  trip.planning=true;trip.ids=trip.ids.filter(id=>id!==+b);trip.split=null;trip.built=null;trip.framed=false;
  if(!trip.ids.length)trip.step='shortlist';
  toast(homes[+b].addr+' removed from the trip. '+trip.ids.length+' of 4.');
  requestTripRoutes();render();return true
 }
 if(a==='tripMode'||a==='tripDrive'){
  const mode=a==='tripDrive'?'driving':b;
  if(trip.sent&&!trip.revising||mode===trip.mode||!Object.hasOwn(tripModes,mode))return true;
  trip.mode=mode;trip.built=null;
  if(trip.step==='trip')showBuilt();
  else render();
  announce(tripModes[mode].name+' selected.');return true
 }
 if(a==='tripFar'){
  closeDemo();
  if(trip.partner||trip.sent||trip.ids.length!==3||trip.ids.includes(tripHomes.far))return true;
  trip.ids.push(tripHomes.far);trip.built=null;trip.split=null;trip.planning=true;
  if(trip.windowId&&trip.ownAgent!==null)showBuilt();
  else openPlanner();
  announce(homes[tripHomes.far].addr+' added.');return true
 }
 if(a==='tripSolo'){
  const id=+b;
  if(trip.sent||trip.partner||trip.split||!trip.built?.issues.some(issue=>issue.id===id))return true;
  splitTrip([[id],tripSelection().filter(other=>other!==id)]);return true
 }
 if(a==='tripReplan'){
  if(!trip.sent||!trip.built||trip.built.sendable||!Object.hasOwn(tripModes,b)||trip.mode===b)return true;
  trip.mode=b;
  trip.notice='Travel changed to '+tripModes[b].name+'. Check the revised schedule.';
  reviseRequest();
  requestTripRoutes();refreshTrip(true);render(true);
  announce(trip.notice);return true
 }
 if(a==='tripWhen'){if(trip.sent&&!trip.revising||!validTripSelection())return true;trip.step='when';s.left='trip';render();return true}
 if(a==='tripChip'){
  if(!Object.hasOwn(tripWindows,b))return true;
  // A chip may be clicked directly after typing, without pressing Read.
  // Keep the exact request only if it actually matches this window.
  const typed=$('#tripWhen')?.value??trip.whenDraft;
  chooseTripWindow(b,typed,readWhen(typed));
  render();return true
 }
 if(a==='tripRead'){
  trip.whenDraft=$('#tripWhen')?.value??trip.whenDraft;
  trip.read=readWhen(trip.whenDraft);
  if(trip.read.ok)chooseTripWindow(trip.read.id,trip.whenDraft,trip.read);
  else{trip.windowId=null;trip.window=null;trip.timeNote='';trip.read.line+=' Or enter the exact date and hours below. Text is not included.'}
  render();announce(trip.read.line);return true
 }
 if(a==='tripAgent'){if(trip.revising)return true;trip.ownAgent=b==='yes';render();return true}
 if(a==='tripShow'){
  if(validTripSelection()&&tripWindow()&&trip.ownAgent!==null){
   if(trip.split&&conflictingWindows(trip.window,trip.splitWindow)){
    trip.read={ok:false,line:'Trips overlap. Choose another date or window.'};render();return true
   }
   if(trip.partner?.trip.sent&&!trip.partner.trip.cancelled&&conflictingWindows(trip.window,trip.partner.trip.window))return true;
   if(trip.partner&&!trip.sent)trip.notice='';
   showBuilt()
  }
  return true
 }
 if(a==='tripBackWhen'){trip.step='when';trip.built=null;s.left='trip';render();return true}
 if(a==='tripShort'){if(trip.sent&&!trip.revising)return true;trip.step='shortlist';trip.built=null;trip.split=null;trip.framed=false;s.left='trip';render();return true}
 if(a==='tripSaveNote'){
  trip.note=($('#tripNote')?.value??trip.note).trim();
  trip.forAgent=noteForAgent(trip.note);trip.noteSaved=!!trip.note;
  render();announce(trip.forAgent?'For your agent.':'Note saved.');return true
 }
 if(a==='tripEditNote'){
  if(trip.sent&&!trip.revising){beginRevision(true);return true}
  if(trip.note)tripRecord('Original note · '+trip.note);trip.noteSaved=false;render();$('#tripNote')?.focus();return true}
 if(a==='tripDrop'){
  if(!trip.built||trip.built.order.length<2||trip.sent&&!trip.revising)return true;
  const id=farthestId(trip.built.order,home=>workMinutes(home)||0);
  tripRecord('Dropped '+homes[id].addr+(trip.note?' · Original note: '+trip.note:''));
  recordDeparture(id);
  trip.ids=trip.ids.filter(x=>x!==id);trip.split=null;trip.framed=false;
  toast(homes[id].addr+' left the trip.');showBuilt();return true
 }
 if(a==='tripSplit'){
  if(!trip.built)return true;
  splitTrip(splitOrder(trip.built.order));return true
 }
 if(a==='tripHalf'){switchHalf(+b);return true}
 if(a==='tripSend'){
  if(!trip.built?.sendable||trip.sent||!validTripSelection())return true;
  trip.note=($('#tripNote')?.value??trip.note).trim();
  trip.forAgent=noteForAgent(trip.note);
  if(tripReviewNeeded()||!tripWindow())return true;
  trip.noteSaved=!!trip.note;
  tripRecord('Mock request · '+describeRequest());
  trip.schedule=planSignature(trip.built);
  trip.sent=true;trip.sentOrder=trip.built.order.slice();trip.step='sent';
  trip.excluded=trip.ids.filter(id=>!trip.sentOrder.includes(id));trip.notSent=trip.excluded.length;
  trip.former=[...new Set([...trip.former,...trip.excluded])];
  trip.ids=trip.sentOrder.slice();trip.split=null;
  if(!trip.clock)trip.clock={minutes:currentClock().minutes,label:currentClock().label};
  trip.sentAt=trip.clock.minutes;
  if(typeof syncTeamClock==='function')syncTeamClock();
  render();
  announce('One request. Nothing was sent.');return true
 }
 if(a==='tripLease'){
  closeDemo();if(trip.revising)return true;
  if(!trip.ids.includes(tripHomes.leased))return true;
  trip.planning=true;leaseHome();s.left='trip';
  if(!trip.windowId||!trip.sent&&!trip.ids.length)trip.step='shortlist';
  refreshTrip(true);render(true);return true
 }
 if(a==='tripTakeOffer'){
  if(trip.partner?.trip.ids.includes(trip.offer)||trip.offer==null||!availableForTrip(homes[trip.offer])||trip.ids.includes(trip.offer)||trip.ids.length>=4)return true;
  trip.ids.push(trip.offer);trip.offer=null;trip.split=null;trip.framed=false;
  if(trip.sent&&!trip.revising){trip.notice=homes[trip.ids.at(-1)].addr+' was added. Check the revised schedule.';reviseRequest()}
  requestTripRoutes();refreshTrip(true);render(true);return true
 }
 if(a==='tripSkip'){
  closeDemo();
  if(!trip.sent||trip.ownAgent||trip.revising)return true;
  const clock=currentClock();
  trip.clock=advanceClock(clock,30);
  if(trip.sent&&trip.sentAt==null)trip.sentAt=clock.minutes;
  if(typeof syncTeamClock==='function')syncTeamClock();
  render();
  announce('Skipped ahead 30 minutes.');return true
 }
 if(a==='tripConfirm'){
  closeDemo();
  if(!trip.sent||trip.revising||!trip.built?.sendable||!trip.built.window.date)return true;
  const ids=trip.built.stops.map(stop=>stop.id);
  if(!ids.length){toast('Open the trip first.');return true}
  const next=confirmStop(ids,trip.confirmed);
  if(next.length===trip.confirmed.length){toast('Every stop is already confirmed.');return true}
  trip.confirmed=next;
  tripRecord('Mock confirmation · '+trip.built.window.day+' · '+homes[next.at(-1)].addr+' · '+formatMinutes(trip.built.stops[next.length-1].arrive));
  if(typeof confirmationChanged==='function')confirmationChanged();
  toast(homes[next.at(-1)].addr+' confirmed.');
  announce(homes[next.at(-1)].addr+' confirmed.');render();return true
 }
 return false
}
function tripDirectionsActive(){
 if(trip.returnStop&&s.left==='detail')return true;
 return typeof directions!=='undefined'&&directions.returnTrip||typeof prioritiseDirections==='function'&&prioritiseDirections()
}
// Fan out close stops in screen pixels. The same offsets move with the
// streets during a drag, and a leader points to the actual entrance.
function layoutTripPins(rows){
 const placed=[];
 for(const row of rows){
  const {x,y,w,h}=row;
  const free=(a,b)=>placed.every(p=>Math.abs(a-p.x)>=w+p.w+6||Math.abs(b-p.y)>=h+p.h+6);
  let dx=0,dy=0;
  if(!free(x,y)){
   const nearest=placed.slice().sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
   const sign=y>=nearest.y?1:-1;
   search:for(const distance of [24,46,70,96,122]){
    for(const [a,b] of [[0,sign*distance],[0,-sign*distance],[distance,0],[-distance,0]]){
     if(free(x+a,y+b)){dx=a;dy=b;break search}
    }
   }
  }
  placed.push({...row,x:x+dx,y:y+dy,dx,dy})
 }
 return placed
}
function tripPositions(){
 const {stops,issues}=trip.built;
 return layoutTripPins([...stops,...issues].map(({id},i)=>{
  const far=i>=stops.length,h=homes[id];
  return {id,x:cx(h.x),y:cy(h.y),far,w:far?40:22,h:22}
 }))
}
function tripMarkers(put){
 if(!trip.ids.length||trip.cancelled||tripDirectionsActive())return;
 if(trip.built&&timedStep()&&!trip.built.unavailable){
  const {stops}=trip.built;
  tripPositions().forEach(({id,x,y,w,h,far},i)=>{
   const addr=homes[id].addr;
   if(far){
    put('tripIssue:'+id,'Too far',addr+' · Too far for this trip',x,y,'price tripHome tripTooFar',w,h,true);
    return
   }
   const selected=trip.selectedStop===id;
   const title=['Stop '+(i+1),trip.step==='sent'?'View home':'',tripEnd(i,stops.length),addr,formatMinutes(stops[i].arrive),selected?'Selected':''].filter(Boolean).join(' · ');
   put('tripSelect:'+id,String(i+1),title,x,y,'tripPin'+(selected?' chosenStop':''),w,h,true)
  });
  return
 }
 for(const id of tripSelection()){
  const h=homes[id];
  if(!h||s.focus===id)continue;
  const rec=typeof workRoute==='function'&&typeof directionsOn==='function'&&directionsOn()?workRoute(h):null;
  const word=typeof dirWord==='function'?dirWord(directions.mode):'';
  const note=rec?.minutes==null?'':' · '+rec.minutes+' min '+word;
  const label='Shortlist · '+short[h.kind]+' '+compact(h.price)+(rec?.minutes==null?'':' · '+rec.minutes+' min');
  put('home:'+h.id,label,h.addr+' · '+money(h.price)+note,cx(h.x),cy(h.y)-18,'price tripHome',note?90:70,22,true)
 }
}
// Test against the entire street segment, even on long straight roads
// where neither endpoint is close to the label.
function tripHitsPath(path,x,y,w,h){
 for(let i=1;i<path.length;i++){
  const [a,b]=path[i-1],[c,d]=path[i];
  if(Math.max(a,c)<x-w||Math.min(a,c)>x+w||Math.max(b,d)<y-h||Math.min(b,d)>y+h)continue;
  if(Math.abs((x-a)*(d-b)-(y-b)*(c-a))<=w*Math.abs(d-b)+h*Math.abs(c-a))return true
 }
 return false
}
function tripAlong(path,fraction){
 const lengths=path.map(([x,y],i)=>i?Math.hypot(x-path[i-1][0],y-path[i-1][1]):0);
 let left=lengths.reduce((a,b)=>a+b,0)*fraction;
 for(let i=1;i<path.length;i++){
  if(lengths[i]&&left<=lengths[i])return path[i].map((v,j)=>path[i-1][j]+(v-path[i-1][j])*left/lengths[i]);
  left-=lengths[i]
 }
 return path.at(-1)
}
function tripLabels(paths,stops,box){
 const labels=[],taken=stops.slice();
 function place(anchors,w,h,tag){
  for(const radius of [9,25,48,74,102]){
   for(const [a,b] of anchors){
    const gap=tag.end?24:0;
    const dx=w+radius+gap,dy=h+radius+gap;
    const options=[[a,b-dy],[a,b+dy],[a-dx,b],[a+dx,b],[a-w,b-dy],[a+w,b-dy],[a-w,b+dy],[a+w,b+dy]];
    if(tag.end)for(const sx of [1,-1])for(const sy of [-1,1])options.push([a+sx*(dx-7),b+sy*(dy-3)]);
    for(const [x,y] of options){
     if(x-w<box.left||x+w>box.right||y-h<box.top||y+h>box.bottom)continue;
     if(taken.some(p=>Math.abs(x-p.x)<w+p.w+5&&Math.abs(y-p.y)<h+p.h+5))continue;
     if(paths.some(path=>tripHitsPath(path,x,y,w+7,h+7)))continue;
     const label={x,y,w,h,a,b,...tag};
     taken.push(label);labels.push(label);return
    }
   }
  }
 }
 paths.forEach((path,leg)=>{
  if(path.length>1)place([.5,.4,.6,.25,.75,.1,.9].map(f=>tripAlong(path,f)),40,15,{leg})
 });
 const accepted=stops.filter(p=>!p.far);
 if(accepted.length>1)for(const i of [0,accepted.length-1]){
  const p=accepted[i];
  place([[p.x,p.y]],23,11,{end:tripEnd(i,accepted.length)})
 }
 return labels
}
function paintTripRoute(){
 if(typeof linksMap==='undefined')return;
 linksMap.querySelector('#tripRoute')?.remove();
 if(!trip.built||!timedStep()||tripDirectionsActive()||trip.built.unavailable||tripSelection().length===1)return;
 const ns='http://www.w3.org/2000/svg';
 const g=document.createElementNS(ns,'g');
 g.id='tripRoute';g.setAttribute('aria-hidden','true');
 function draw(tag,cls,attrs,parent=g){
  const el=document.createElementNS(ns,tag);
  el.setAttribute('class',cls);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  parent.append(el);return el
 }
 const plan=trip.built,points=tripPositions();
 const paths=plan.paths.map(path=>path.map(([x,y])=>[cx(x),cy(y)]));
 // Halo all legs first so overlapping streets still look like one route.
 for(const cls of ['tripLegHalo','tripLeg'])for(const path of paths){
  if(path.length<2)continue;
  draw('path',cls,{d:'M'+path.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L')})
 }
 for(const {x,y,dx,dy} of points)if(dx||dy){
  draw('line','tripLeader',{x1:x-dx,y1:y-dy,x2:x,y2:y});
  draw('circle','tripOrigin',{cx:x-dx,cy:y-dy,r:4})
 }
 const labels=tripLabels(paths,points,tripMapBox(W,H,s.left==='trip'));
 for(const {x,y,a,b} of labels)draw('line','tripLeader',{x1:a,y1:b,x2:x,y2:y});
 for(const {x,y,w,h,leg,end} of labels){
  if(typeof reserved!=='undefined')reserved.push([x,y,w+3,h+3]);
  const label=draw('g',end?'tripEdge':'tripPill',{transform:'translate('+x+' '+y+')'});
  draw('rect','tripBubble',{x:-w,y:-h,width:2*w,height:2*h,rx:h},label);
  if(!end)draw('path','tripGlyph',{d:tripIcons[plan.mode],transform:'translate(-31 -9) scale(.75)'},label);
  const text=draw('text','tripCaption',{x:end?0:10,y:4,'text-anchor':'middle'},label);
  text.textContent=end||plan.stops[leg].leg+' min'
 }
 linksMap.append(g)
}
function closeDemo(){
 $('#demoPop')?.remove();
 $('#demoMenuBtn')?.setAttribute('aria-expanded','false')
}
function toggleDemo(){
 if($('#demoPop')){closeDemo();return}
 const menu=document.createElement('div');
 menu.id='demoPop';menu.className='demoPop';
 const far=!trip.partner&&!trip.sent&&trip.ids.length===3&&!trip.ids.includes(tripHomes.far);
 const lease=!trip.revising&&!trip.cancelled&&trip.ids.includes(tripHomes.leased);
 const canSkip=!trip.revising&&!trip.cancelled&&trip.sent&&!trip.ownAgent&&(typeof team==='undefined'||!team.approved);
 const confirm=!trip.revising&&!trip.cancelled&&trip.sent&&trip.built?.sendable&&trip.built.stops.some(stop=>!trip.confirmed.includes(stop.id));
 menu.innerHTML=(far?btn('tripFar','Add far home','option'):'')+
  (lease?btn('tripLease','A home just leased','option'):'')+
  (canSkip?btn('tripSkip','Skip ahead 30 minutes','option'):'')+
  (confirm?btn('tripConfirm','Listing agent confirms a stop','option'):'')+btn('reset','Reset demo','option');
 document.body.append(menu);
 const launcher=$('#demoMenuBtn');
 launcher?.setAttribute('aria-expanded','true');
 if(launcher)menu.style.top=launcher.getBoundingClientRect().bottom+5+'px';
 menu.querySelector('button')?.focus()
}
function mountDemo(){
 if(!trip.presenter||$('#demoMenuBtn'))return;
 $('#nav')?.insertAdjacentHTML('beforeend','<button id="demoMenuBtn" data-act="demoMenu" aria-expanded="false" class="demoBtn">Demo</button>')
}
function openTripDemo(demo){
 const spec={
  trip:{},
  'trip-far':{step:'trip',windowId:'eve',far:true,panel:true},
  'trip-evening':{step:'trip',windowId:'eve',panel:true},
  'trip-long':{step:'trip',windowId:'sat',fourth:true,panel:true},
  'trip-sent':{step:'sent',windowId:'sat',sent:true,panel:true},
  'trip-late':{step:'sent',windowId:'sat',sent:true,late:true,panel:true}
 }[demo];
 if(!spec)return false;
 resetTrip();
 prefs=newPrefs();
 s={...start(),watch:tripHomes.seed.slice(),layers:[],mode:'lease',left:spec.panel?'trip':'',focus:null,layerPanel:false};
 picks=[];sharedDates={};
 if(typeof clearText==='function')clearText();
 if(homes[tripHomes.occupied])homes[tripHomes.occupied].occupied=true;
 trip.presenter=presenterOn();
 trip.planning=!!spec.panel;
 trip.ids=tripHomes.seed.slice();
 if(spec.fourth||spec.far)trip.ids.push(spec.far?tripHomes.far:tripHomes.fourth);
 trip.windowId=spec.windowId||null;
 trip.step=spec.panel?spec.step:'shortlist';
 trip.sent=!!spec.sent;
 trip.ownAgent=spec.panel?false:null;
 trip.clock=spec.late?{...tripClocks.late}:{...tripClocks.demo};
 if(spec.sent){trip.sentOrder=trip.ids.slice();trip.sentAt=trip.clock.minutes}
 roughCentre(trip.ids);
 requestTripRoutes();
 mountDemo();
 requestAnimationFrame(()=>{
  if($('#startup'))return;
  if(!timedStep()&&frameTrip(trip.ids))return;
  render(true)
 });
 return true
}
document.addEventListener('input',e=>{
 if(e.target?.id==='tripWhen'){
  trip.whenDraft=e.target.value;
  trip.read=null;trip.timeNote='';trip.windowId=null;trip.window=null;
  for(const name of ['Date','From','Until']){const input=$('#trip'+name);if(input)input.value=''}
  // Leave the input mounted. Rebuilding the panel here loses the caret.
  $('#tripReading')?.remove();
  const selected=$('#left [data-act^="tripChip:"].on');
  selected?.classList.remove('on');selected?.setAttribute('aria-pressed','false');
  const next=$('#tripNext');
  if(next)next.innerHTML='<p class="tripMeta">Read your time or choose a time above.</p>'
 }
 if(['tripDate','tripFrom','tripUntil'].includes(e.target?.id)){
  trip.window={date:$('#tripDate').value,start:fieldMinutes($('#tripFrom').value),end:fieldMinutes($('#tripUntil').value)};
  trip.windowId='manual';trip.timeNote='';trip.read=null;
  if(trip.whenDraft){
   trip.whenDraft='';$('#tripWhen').value='';
   trip.read={ok:true,line:'Manual window replaces the typed text. Text excluded.'}
  }
  const reading=$('#tripReading');if(reading)reading.textContent=trip.read?.line||'Manual date and hours.';
  const selected=$('#left [data-act^="tripChip:"].on');
  selected?.classList.remove('on');selected?.setAttribute('aria-pressed','false');
  $('#tripNext').innerHTML=timeNext()
 }
 if(e.target?.id==='tripNote'){
  if(trip.noteSaved&&trip.note)tripRecord('Previous note · '+trip.note);
  trip.kept='';trip.note=e.target.value;trip.noteSaved=false;trip.forAgent=noteForAgent(trip.note);
  const send=$('#left .tripSend');if(send)send.innerHTML=sendBlock();
  const review=$('#questionReview');if(review)review.innerHTML=tripQuestionReview()
 }
});
document.addEventListener('keydown',e=>{
 if(!e.isComposing&&e.key==='Enter'&&e.target?.id==='tripWhen'){e.preventDefault();tripAction('tripRead')}
});
if(typeof enhanced!=='undefined'){
 const points=enhanced.points,overlay=enhanced.overlay,action=enhanced.action;
 enhanced.points=(put,transit)=>{tripMarkers(put);points?.(put,transit)};
 enhanced.overlay=blocked=>{overlay?.(blocked);paintTripRoute()};
 enhanced.action=(a,b,c,el)=>tripAction(a,b,c,el)||action?.(a,b,c,el)
}
trip.presenter=presenterOn();
mountDemo();
const renderTripBase=render;
let waitingView=null,tripWidth=null;
render=function(full,panOnly){
 // Fit once when the directed routes have settled. A manual pan or zoom
 // while jobs are pending takes precedence, including on the last reply.
 const reviewing=s.left==='trip'&&timedStep()&&!tripDirectionsActive();
 if(reviewing&&!trip.built){
  const current=[s.x,s.y,s.z].join(',');
  if(waitingView!==null&&waitingView!==current)trip.framed=true;
  waitingView=current
 }
 if(timedStep()&&!trip.built)refreshTrip(false);
 if(!reviewing||trip.built)waitingView=null;
 if(trip.built&&!trip.built.order.includes(trip.selectedStop))trip.selectedStop=trip.built.order[0]??null;
 const width=typeof main==='undefined'?W:main.clientWidth,height=typeof main==='undefined'?H:main.clientHeight;
 if(tripWidth&&width!==tripWidth)trip.framed=false;
 tripWidth=width;
 const browsing=typeof gridActive==='function'&&(gridActive()||trip.step==='shortlist'&&browse.fromList);
 if(!trip.framed&&width>0&&height>0&&!browsing&&s.left==='trip'&&!tripDirectionsActive()&&(trip.step==='shortlist'||trip.built)){
  trip.framed=true;
  if(!panOnly&&(typeof pan==='undefined'||!pan)&&frameTrip(trip.built||trip.ids,width,height))return
 }
 const previous=$('#left .tripPanel'),top=previous?.querySelector('.scroll')?.scrollTop;
 const result=renderTripBase(full,panOnly);
 if(top){
  const current=$('#left .tripPanel');
  if(current?.dataset.page===previous.dataset.page)current.querySelector('.scroll').scrollTop=top
 }
 return result
};
