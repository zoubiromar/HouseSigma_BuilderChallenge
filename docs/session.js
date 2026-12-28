'use strict';
const visitFields=['requestId','submission','planning','step','mode','ids','windowId','whenDraft','timeNote','ownAgent','note','forAgent',
 'excluded','selectedStop','noteSaved','notSent','sent','split','activeSplit','leased','offer','notice','clock','confirmed',
 'claimed','sentAt','window','firm','splitWindow','splitPrefs','alternative','splitIndex','history','former','kept','schedule','cancelled'];
const deskFields=['open','selected','dirty','brief','reply','approved','agent','prior','approvedAt','firstReplyAt','confirmedAtApproval'];
const selectFields=(data,keys)=>Object.fromEntries(keys.filter(k=>Object.hasOwn(data,k)).map(k=>[k,data[k]]));
function validVisit(v,rentals,nested=false){
 const t=v?.trip,q=v?.team;
 const ids=a=>Array.isArray(a)&&a.length<=4&&a.every(id=>Number.isInteger(id)&&rentals[id]?.mode==='lease')&&new Set(a).size===a.length;
 const time=n=>n===null||Number.isInteger(n)&&n>=0&&n<Number.MAX_SAFE_INTEGER;
 const string=value=>typeof value==='string'&&value.length<10000;
 if(!t||!q||!ids(t.ids)||!ids(t.confirmed)||!t.confirmed.every(id=>t.ids.includes(id)))return false;
 // A submitted request can lose its final stop in the lease simulation.
 // Preserve that receipt for review, but never restore an empty itinerary.
 if(!t.ids.length&&t.step!=='shortlist'&&!(t.step==='sent'&&t.leased))return false;
 if(t.ids.some(id=>rentals[id].status||t.leased&&id===tripHomes.leased))return false;
 if(!['shortlist','when','trip','sent'].includes(t.step)||!['walking','cycling','driving'].includes(t.mode))return false;
 if(![null,'sat','sun','eve','manual'].includes(t.windowId)||![null,true,false].includes(t.ownAgent))return false;
 if(t.sent!==(t.step==='sent')||t.sent&&(!t.clock||!Number.isInteger(t.sentAt)))return false;
 if(['trip','sent'].includes(t.step)&&(!t.windowId||t.ownAgent===null))return false;
 if(t.clock&&(!time(t.clock.minutes)||!time(t.clock.origin??null)||!string(t.clock.label))||!time(t.sentAt))return false;
 const partsOK=parts=>Array.isArray(parts)&&parts.length===2&&
  parts.every(part=>ids(part)&&part.length&&part.every(id=>t.ids.includes(id)))&&
  ids(parts.flat())&&parts.flat().length===t.ids.length;
 if(t.split&&(!partsOK(t.split)||![0,1].includes(t.activeSplit)||!validTripWindow(t.splitWindow)||t.sent||v.partner))return false;
 if(t.firm!=null&&typeof t.firm!=='boolean')return false;
 if(t.splitPrefs&&(!validTripWindow(t.splitWindow)||typeof t.splitPrefs.firm!=='boolean'||
  !string(t.splitPrefs.whenDraft)||!string(t.splitPrefs.timeNote)||!['sat','sun','eve','manual'].includes(t.splitPrefs.windowId)||
  Object.keys(t.splitPrefs).some(k=>!['timeNote','whenDraft','windowId','firm'].includes(k))))return false;
 if(t.alternative&&(t.sent||v.partner||t.split||!partsOK(t.alternative.parts)||![0,1].includes(t.alternative.index)||
  !['walking','cycling','driving'].includes(t.alternative.mode)))return false;
 if(t.excluded&&!ids(t.excluded)||t.selectedStop!=null&&!t.ids.includes(t.selectedStop))return false;
 if(t.window!=null&&!validTripWindow(t.window)){
  if(!['shortlist','when'].includes(t.step)||typeof t.window.date!=='string'||![t.window.start,t.window.end].every(n=>n===null||Number.isInteger(n)))return false
 }else if(t.windowId==='manual'&&!t.window)return false;
 if(t.submission&&(typeof validPlanSnapshot!=='function'||!validPlanSnapshot(t.submission,t)))return false;
 if(t.splitWindow!=null&&!validTripWindow(t.splitWindow))return false;
 if(t.splitIndex!=null&&![0,1,2].includes(t.splitIndex))return false;
 if(t.former!=null&&(!Array.isArray(t.former)||!t.former.every(id=>Number.isInteger(id)&&rentals[id]?.mode==='lease')))return false;
 if(t.history!=null&&(!Array.isArray(t.history)||!t.history.every(string)))return false;
 if(t.cancelled!=null&&(typeof t.cancelled!=='boolean'||t.cancelled&&(!t.sent||t.confirmed.length)))return false;
 if(!string(t.kept??'')||!string(t.schedule??''))return false;
 if(v.partner&&(nested||!validVisit(v.partner,rentals,true)||v.partner.trip.ids.some(id=>t.ids.includes(id))||
  ![1,2].includes(t.splitIndex)||v.partner.trip.splitIndex!==3-t.splitIndex))return false;
 if(q.confirmedAtApproval!=null&&(!Number.isInteger(q.confirmedAtApproval)||q.confirmedAtApproval<0||q.confirmedAtApproval>4))return false;
 if(!time(q.reviewAt??null)||!time(q.firstReplyAt??null)||!time(q.approvedAt??null))return false;
 if(t.offer!==null&&!ids([t.offer]))return false;
 if(![t.note,t.whenDraft,t.timeNote,t.notice,q.brief,q.reply,q.selected,q.agent].every(string))return false;
 if(![t.sent,t.forAgent,t.leased,t.claimed,q.open,q.dirty,q.approved].every(x=>typeof x==='boolean'))return false;
 if(!['','maya','leo','lead'].includes(q.agent))return false;
 if(!Number.isInteger(t.notSent)||t.notSent<0||t.notSent>4||!(/^(?:sam|jordan|nina|priya|chris|r[1-9]\d*)$/.test(q.selected)))return false;
 if(q.approved&&(!t.sent||!t.claimed||!q.dirty)||t.claimed&&!t.sent)return false;
 if(q.prior&&(!Array.isArray(q.prior)||!q.prior.every(row=>row&&string(row.brief)&&string(row.reply)&&string(row.notice))))return false;
 return true
}
// The shared desk is a set of independent requests. Only the renter's current
// pair uses the live planner. All other entries are plain submitted records.
let savedVisits=[],serial=0,restoring=false,readyToSave=false,storageLost=false;
const localTest=typeof window!=='undefined'&&window.parent!==window&&/^vt-test-\w+$/.test(window.name);
const prefix=localTest?window.name+':':'';
const welcomeKey='viewing-welcome:3',generationKey=prefix+'viewing-trip:generation';
const visitPlain=!location.search&&!location.hash;
let visitEpoch='0',visitKey='',lastRaw=null,storeVisits=null;
function setGeneration(value){
 visitEpoch=value||'0';visitKey=prefix+'viewing-trip:v5:'+visitEpoch
}
function storageProblem(){
 if(storageLost)return;
 storageLost=true;
 if(typeof toast==='function')toast('Browser storage unavailable or full. New changes may be lost.');
 const message=document.createElement?.('div');
 if(message){message.className='visitStorageProblem';message.setAttribute('role','alert');
  message.textContent='Demo memory unavailable. Changes may be lost.';document.body.append(message)}
}
try{
 storeVisits=localTest||typeof localStorage==='undefined'?sessionStorage:localStorage;
 setGeneration(storeVisits.getItem(generationKey));
 lastRaw=storeVisits.getItem(visitKey)
}catch{storageProblem()}
const copyRecord=value=>JSON.parse(JSON.stringify(value));
function ensureRequestId(t=trip){
 if(!t.requestId)t.requestId='r'+(++serial);
 return t.requestId
}
function capturePlan(t=trip){
 if(!t.sent||t.revising||t.cancelled||!t.built?.sendable)return;
 ensureRequestId(t);
 if(typeof makePlanSnapshot!=='function')return;
 if(!t.submission){
  t.submission=makePlanSnapshot(t);
  // A route can finish after the initiating click (or during a preset load).
  if(t.submission&&readyToSave&&!restoring)queueMicrotask(saveVisit)
 }
}
function planFromRecord(t){
 const snap=t.submission;
 if(!snap||typeof validPlanSnapshot!=='function'||!validPlanSnapshot(snap,t))return null;
 const {date,start,end,legs,mode}=snap,day=tripDayLabel(date);
 const stops=snap.stops.map((st,i)=>({...st,leg:legs[i]?.minutes||0,walk:legs[i]?.minutes||0}));
 const finish=stops.at(-1).depart,mock=legs.some(leg=>leg.mock);
 return {mode,window:{date,start,end,day,label:day+' · '+formatMinutes(start)+' to '+formatMinutes(end)},
  order:stops.map(st=>st.id),stops,paths:legs.map(l=>l.path),legs,start,end:finish,total:finish-start,
  issues:[],sendable:true,over:0,mock,source:mock?'Mock walking estimate':tripModes[mode].label}
}
function activeVisit(){
 return {trip:trip.revising?beforeRevision:trip,team,draft:trip.revising?trip:null}
}
function allVisits(){
 return [activeVisit(),...(trip.partner?[trip.partner]:[]),...savedVisits]
}
function recordTitle(t){
 return 'Request '+(t.requestId||'').slice(1)+(t.splitIndex?' · Trip '+t.splitIndex+' of 2':'')
}
function encodeVisit(record){
 const {trip:t,team:q,draft}=record;
 const plain={trip:selectFields(t,visitFields),team:selectFields(q,deskFields)};
 if(record.otherId)plain.otherId=record.otherId;
 if(draft)plain.draft={...selectFields(draft,[...visitFields,'clarifying']),submission:null};
 return plain
}
function recordReady(item){
 if(!item)return;
 const t=item.trip;
 t.built=planFromRecord(t);
 if(t.sent)t.sentOrder=t.ids.slice()
}
function mapMemory(){
 if(typeof viewData!=='function')return null;
 const view=viewData(false);
 delete view.dates;
 return {view,watch:s.watch.slice(),focus:s.focus,sort:browse.sort,selected:browse.selected}
}
function restoreMap(m){
 if(!m||typeof unpackView!=='function')return;
 try{
  const {fresh,next}=unpackView(m.view);
  if(!Array.isArray(m.watch)||!m.watch.every(id=>Number.isInteger(id)&&homes[id]))return;
  fresh.watch=m.watch.slice();
  s=fresh;prefs=next;picks=[];
  if(Number.isInteger(m.focus)&&homes[m.focus])s.focus=m.focus;
  if(Number.isInteger(m.selected)&&homes[m.selected])browse.selected=m.selected;
  if(['newest','asc','desc'].includes(m.sort))browse.sort=gridSort.value=m.sort
 }catch{/* An old filter or layer must not block request recovery. */}
}
function captureBook(){
 if(trip.planning||trip.ids.length||trip.sent)ensureRequestId();
 capturePlan();
 const data=encodeVisit(activeVisit());
 if(trip.partner)data.partner=encodeVisit(trip.partner);
 data.entries=savedVisits.map(encodeVisit);
 if(typeof exampleChanges==='function')data.examples=exampleChanges();
 data.serial=serial;data.clock=currentClock();data.map=mapMemory();
 return data
}
function writeBook(){
 if(restoring||!storeVisits)return;
 try{
  const next=captureBook();
  if(!validBook(next)){storageProblem();return}
  const raw=JSON.stringify(next);
  if(raw===lastRaw)return;
  // No stale writes on background renders, pagehide or returning from bfcache.
  if((storeVisits.getItem(generationKey)||'0')!==visitEpoch||storeVisits.getItem(visitKey)!==lastRaw){
   syncMemory();return
  }
  storeVisits.setItem(visitKey,raw);lastRaw=raw
 }catch{storageProblem()}
}
function saveVisit(){
 if(typeof enhanced==='undefined'||readyToSave)writeBook()
}
function hydrate(item,partner,clock,openDesk=false){
 const t=item.trip;
 resetTrip();
 Object.assign(trip,selectFields(t,visitFields),{planning:!!(t.planning||t.sent||t.ids.length),clock});
 if(partner){recordReady(partner);trip.partner=partner}
 Object.assign(team,selectFields(item.team,deskFields),{open:openDesk});
 if(t.sent)trip.sentOrder=t.ids.slice();
 trip.built=planFromRecord(trip);
 if(item.draft){
  beforeRevision={...trip,description:describeRequest()};
  Object.assign(trip,selectFields(item.draft,[...visitFields,'clarifying']),{revising:true,built:null,clock})
 }
 if(trip.split&&trip.notice==='Check both proposed dates. Each trip needs its own request.')trip.notice='';
 if(trip.planning){
  s.left='trip';s.focus=null;s.layerPanel=false;
  if(typeof enterViewingTrip==='function')enterViewingTrip();
  if(!trip.built)requestTripRoutes()
 }else if(s.left==='trip')s.left=''
}
function validBook(d){
 if(!validVisit(d,homes)||!Array.isArray(d.entries)||!Number.isSafeInteger(d.serial)||d.serial<0)return false;
 const rows=[d,...(d.partner?[d.partner]:[]),...d.entries];
 const unique=new Set();
 for(const entry of rows){
  const t=entry.trip;
  if(entry!==d&&!validVisit(entry,homes,true))return false;
  if(!t.requestId&&entry===d&&!t.sent&&!t.ids.length)continue;
  if(!/^r[1-9]\d*$/.test(t.requestId)||unique.has(t.requestId)||Number(t.requestId.slice(1))>d.serial)return false;
  unique.add(t.requestId);
  if(entry.draft&&(!t.sent||entry.draft.requestId!==t.requestId||
    !validVisit({trip:{...entry.draft,sent:false,confirmed:[],claimed:false,step:entry.draft.clarifying?(entry.draft.ids.length?'trip':'shortlist'):entry.draft.step},
    team:{...entry.team,approved:false}},homes,true)))return false
 }
 return d.entries.every(e=>!e.otherId||d.entries.some(x=>x.trip.requestId===e.otherId&&x.otherId===e.trip.requestId))
}
function loadBook(raw,remote=false){
 const data=JSON.parse(raw);
 if(!validBook(data))return false;
 restoring=true;
 try{
  const left=s.left,focus=s.focus,selected=team.selected==='sam'?trip.requestId:team.selected,open=team.open;
  serial=data.serial;savedVisits=data.entries;savedVisits.forEach(recordReady);
  if(!sharedEntry)restoreMap(data.map);
  else if(data.map?.watch?.every(id=>Number.isInteger(id)&&homes[id]))s.watch=data.map.watch.slice();
  hydrate(data,data.partner,data.clock,remote?open:data.team.open&&!sharedEntry);
  if(typeof restoreExamples==='function')restoreExamples(data.examples);
  if(remote){
   team.selected=!selected||selected===trip.requestId?'sam':selected;
   if(left!=='trip'){s.left=left;s.focus=focus}
  }
  if(sharedEntry&&!remote){s.left='';s.focus=null}
  if(remote){filters();render(true)}
  return true
 }finally{restoring=false}
}
const sharedEntry=!!location.hash;
function resumeVisit(){
 // Seed links are examples only. A saved trip always wins, even on a new tab.
 try{
  if(lastRaw){
   if(!loadBook(lastRaw)){storageProblem();return}
   if(trip.planning)announce('Viewing trip restored in this browser.')
  }else if(visitEpoch==='0'){
   const old=JSON.parse(sessionStorage.getItem('viewing-trip:4:'+location.pathname)||'null');
   if((old?.trip?.sent||old?.trip?.ids?.length||old?.partner)&&validVisit(old,homes)){
    serial=0;ensureRequestId(old.trip);if(old.partner)ensureRequestId(old.partner.trip);
    hydrate(old,old.partner,old.trip.clock,old.team.open)
   }
  }
 }catch{storageProblem();return}
 readyToSave=true;
 if(typeof enhanced!=='undefined'&&!lastRaw)saveVisit();
 if(!visitPlain||s.left||s.layerPanel||picks.length||team.open||trip.planning)return;
 try{if(sessionStorage.getItem(welcomeKey))return}catch{}
 $('#welcome').hidden=false
}
function syncMemory(){
 if(!readyToSave||!storeVisits||restoring)return;
 try{
  if((storeVisits.getItem(generationKey)||'0')!==visitEpoch){
   readyToSave=false;
   sessionStorage.removeItem('hs-nearby-2');
   if(location.search.includes('demo=')||location.hash){
    const next=new URL(location.href);next.searchParams.delete('demo');history.replaceState(null,'',next.pathname+next.search)
   }
   location.reload();return
  }
  const raw=storeVisits.getItem(visitKey);
  if(raw===lastRaw)return;
  if(!raw){readyToSave=false;location.reload();return}
  // Visiting a different queue row is local navigation. Don't interrupt
  // someone reviewing or editing the same request in another tab.
  const sharedData=value=>{
   if(!value)return null;
   const book=JSON.parse(value);
   delete book.team.selected;delete book.team.open;
   if(book.map){
    delete book.map.focus;delete book.map.selected;
    for(const k of ['x','y','z'])delete book.map.view[k]
   }
   return JSON.stringify(book)
  };
  const navigationOnly=sharedData(raw)===sharedData(lastRaw);
  lastRaw=raw;
  if(navigationOnly)return;
  if(typeof closePlanMap==='function')closePlanMap();
  if(!loadBook(raw,true))storageProblem();
  else announce('Demo changes loaded from another tab.')
 }catch{storageProblem()}
}
function clearBook(){
 if(typeof restoreExamples==='function')restoreExamples([]);
 readyToSave=false;
 try{
  const oldKey=visitKey;
  setGeneration(Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
  storeVisits.setItem(generationKey,visitEpoch);
  storeVisits.removeItem(oldKey);
  sessionStorage.removeItem('hs-nearby-2');sessionStorage.removeItem('viewing-trip:4:'+location.pathname)
 }catch{storageProblem()}
 lastRaw=null;serial=0;savedVisits=[];picks=[];readyToSave=true
}
function hasVisit({trip:t}){
 return t.requestId&&(t.sent||t.ids.length||t.splitIndex||t.note||t.whenDraft||t.windowId||t.history?.length)
}
function savedMenu(){
 const visits=allVisits().filter(hasVisit);
 const start=trip.sent&&!trip.revising?btn('newVisit','New viewing trip','link'):'';
 const history=(visits.length>1||savedVisits.some(hasVisit))?btn('myVisits','Saved trips ('+visits.length+')','link'):'';
 return start||history?'<div class="visitLinks">'+history+start+'</div>':''
}
function showSaved(){
 const items=allVisits().filter(hasVisit).map(({trip:t,team:q,draft})=>{
  const status=q.approved&&typeof visitProgress==='function'&&visitProgress(t);
  const state=t.cancelled?'Cancelled':!t.sent?'Draft':status?.complete?'✓ '+status.title:q.approved?'Reply approved':t.claimed?'Claimed':t.ownAgent?'Your agent':'Waiting for agent';
  const label=t.sent?recordTitle(t):'Draft '+t.requestId.slice(1);
  const title=label+(t.requestId===trip.requestId?' · Current':'');
  const details=escapeHTML(t.ids.map(id=>homes[id].addr).join(' · ')||'No homes yet');
  return btn('visitOpen:'+t.requestId,'<b>'+title+'</b><span>'+details+'</span><small>'+state+(draft?' · Unapplied draft':'')+
   (t.window&&validTripWindow(t.window)?' · '+tripDayLabel(t.window.date):'')+'</small>','visitChoice')
 }).join('');
 dialog('Saved viewing trips','<p>Only in this browser on this site. Drafts stay separate until you apply them.</p>'+items)
}
function switchVisit(id){
 if(id===trip.requestId){openPlanner();return}
 const clock=currentClock();
 const records=allVisits().filter(hasVisit).map(r=>copyRecord(encodeVisit(r)));
 if(trip.partner){
  records[0].otherId=records[1].trip.requestId;
  records[1].otherId=records[0].trip.requestId
 }
 const next=records.find(r=>r.trip.requestId===id),partner=next&&records.find(r=>r.trip.requestId===next.otherId);
 if(id&&!next)return;
 savedVisits=records.filter(r=>r!==next&&r!==partner);
 savedVisits.forEach(recordReady);
 if(next){
  delete next.otherId;if(partner)delete partner.otherId;
  hydrate(next,partner,clock);team.selected='sam';openPlanner()
 }else{
  resetTrip();trip.clock=clock;trip.planning=true;
  resetNavigation();s.focus=null;s.left='';s.layerPanel=false;
  changeMode(s,'lease');s.status=0;showGrid();
  announce('New viewing trip. Earlier requests are in Saved trips.')
 }
}
function memoryAction(a,b){
 if(a==='newVisit'&&trip.sent&&!trip.revising){switchVisit();return true}
 if(a==='myVisits'){showSaved();return true}
 if(a==='visitOpen'){modal.close();setBrowse(false);switchVisit(b);return true}
 return false
}
window.addEventListener('storage',e=>{if(e.key===generationKey||e.key===visitKey||e.key===null)syncMemory()});
window.addEventListener('pageshow',syncMemory);
window.addEventListener('focus',syncMemory);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncMemory()});
window.addEventListener('input',e=>{if(e.target?.id?.match(/^(trip|team)/))saveVisit()});
function dismissWelcome(){
 const card=$('#welcome');
 if(card.hidden)return;
 card.hidden=true;
 try{sessionStorage.setItem(welcomeKey,'1')}catch{}
}
$('#welcomeClose').addEventListener('click',()=>{
 dismissWelcome();
 ($('#legend [data-act="tripOpen"]')||map).focus({preventScroll:true})
});
document.addEventListener('click',e=>{
 if(!$('#welcome').hidden&&e.target.closest('button[data-act]'))dismissWelcome()
},true);
// Persist actions, not repaints. A resize, modeless background refresh or
// closing an inactive tab must never rewrite another tab's newer state.
window.addEventListener('click',e=>{
 if(e.target?.closest?.('button,[data-act]'))saveVisit()
});
window.addEventListener('change',saveVisit);
window.addEventListener('keyup',e=>{if(['Escape','Enter'].includes(e.key))saveVisit()});
