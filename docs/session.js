'use strict';
// Tab-only continuity for a refresh. Direct visits, shared URLs and demo
// shortcuts always start independently. Do not keep provider responses,
// directions endpoints, DOM, generated routes or queues in this record.
const visitKey='viewing-trip:4:'+location.pathname;
const welcomeKey='viewing-welcome:3';
const visitEntry=location.pathname+location.search;
const visitPlain=!location.search&&!location.hash;
const visitFields=['step','mode','ids','windowId','whenDraft','timeNote','ownAgent','note','forAgent',
 'excluded','selectedStop','noteSaved','notSent','sent','split','activeSplit','leased','offer','notice','clock','confirmed','passed',
 'passLog','claimed','sentAt','passedTo','window','splitWindow','splitIndex','history','former','kept','schedule','cancelled'];
const deskFields=['open','selected','dirty','brief','reply','approved','agent','prior','approvedAt','firstReplyAt','reviewAt','confirmedAtApproval'];
const selectFields=(data,keys)=>Object.fromEntries(keys.filter(k=>Object.hasOwn(data,k)).map(k=>[k,data[k]]));
function validVisit(v,rentals,nested=false){
 const t=v?.trip,q=v?.team;
 const ids=a=>Array.isArray(a)&&a.length<=4&&a.every(id=>Number.isInteger(id)&&rentals[id]?.mode==='lease')&&new Set(a).size===a.length;
 const time=n=>n===null||Number.isInteger(n)&&n>=0&&n<1440*7;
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
 if(t.clock&&(!time(t.clock.minutes)||!string(t.clock.label))||!time(t.sentAt))return false;
 if(t.split&&(!Array.isArray(t.split)||t.split.length!==2||![0,1].includes(t.activeSplit)||
  !t.split.every(part=>ids(part)&&part.length&&part.every(id=>t.ids.includes(id)))||
  !ids(t.split.flat())||t.split.flat().length!==t.ids.length))return false;
 if(t.excluded&&!ids(t.excluded)||t.selectedStop!=null&&!t.ids.includes(t.selectedStop))return false;
 if(t.window!=null&&!validTripWindow(t.window)||t.windowId==='manual'&&!t.window)return false;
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
 if(![t.note,t.whenDraft,t.timeNote,t.notice,t.passLog,q.brief,q.reply,q.selected,q.agent].every(string))return false;
 if(![t.sent,t.forAgent,t.leased,t.passed,t.claimed,q.open,q.dirty,q.approved].every(x=>typeof x==='boolean'))return false;
 if(!['','maya','leo','lead'].includes(q.agent)||!['','maya','leo','lead'].includes(t.passedTo))return false;
 if(!Number.isInteger(t.notSent)||t.notSent<0||t.notSent>4||!['sam','jordan','nina','priya','chris'].includes(q.selected))return false;
 if(q.approved&&(!t.sent||!t.claimed||!q.dirty)||t.claimed&&!t.sent)return false;
 if(q.prior&&(!Array.isArray(q.prior)||q.prior.length>2||!q.prior.every(row=>row&&string(row.brief)&&string(row.reply)&&string(row.notice))))return false;
 return true
}
function saveVisit(){
 try{
  sessionStorage.removeItem(visitKey);
  if(!trip.planning||location.hash||location.pathname+location.search!==visitEntry)return;
  // Only committed changes survive a reload. Never persist the route, queue
  // or a second copy of someone's in-progress edits inside the other trip.
  const current=trip.revising?beforeRevision:trip;
  const snapshot=(t,q)=>({trip:selectFields(t,visitFields),team:selectFields(q,deskFields)});
  const payload={entry:visitEntry,at:Date.now(),...snapshot(current,team)};
  if(current.partner)payload.partner=snapshot(current.partner.trip,current.partner.team);
  if(validVisit(payload,homes))sessionStorage.setItem(visitKey,JSON.stringify(payload))
 }catch{/* Storage is optional. The original demo link always works. */}
}
function resumeVisit(){
 let saved;
 try{
  const raw=sessionStorage.getItem(visitKey);
  sessionStorage.removeItem(visitKey);
  if(raw&&performance.getEntriesByType('navigation')[0]?.type==='reload'&&!location.hash)saved=JSON.parse(raw)
 }catch{}
 if(saved?.entry===visitEntry&&visitEntry===location.pathname+location.search&&Date.now()>=saved.at&&Date.now()-saved.at<7200000&&validVisit(saved,homes)){
  resetTrip();
  Object.assign(trip,selectFields(saved.trip,visitFields),{planning:true});
  if(saved.partner)trip.partner=saved.partner;
  if(trip.sent)trip.sentOrder=trip.ids.slice();
  Object.assign(team,selectFields(saved.team,deskFields));
  s.left='trip';s.focus=null;s.layerPanel=false;
  requestTripRoutes();
  announce('Viewing trip restored in this tab.');
  return
 }
 if(s.left==='trip'&&!trip.planning)s.left='';
 if(!visitPlain||s.left||s.layerPanel||picks.length||team.open)return;
 try{if(sessionStorage.getItem(welcomeKey))return}catch{}
 $('#welcome').hidden=false
}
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
window.addEventListener('pagehide',saveVisit);
