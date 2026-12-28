'use strict';
const teamAgents=[
 {id:'maya',name:'Maya Chen',area:'Yonge–Eglinton'},
 {id:'leo',name:'Leo Park',area:'Yonge–Eglinton'},
 {id:'lead',name:'Rae Singh (duty lead)',area:'Yonge–Eglinton'}
];
const teamToday={mock:true,median:'18 min',within:'7 of 9',merged:'3 homes, 1 request'};
const team={open:false,selected:'sam',requests:[],dirty:false,brief:'',reply:'',approved:false,agent:'',prior:[],approvedAt:null,firstReplyAt:null,reviewAt:null,confirmedAtApproval:0};
let teamMarkup='',teamWasOpen=false;
function timeLeft(row,now){return replyPromise(row.reviewAt??row.sentAt).deadline-now}
function needsReply(row){return !row.cancelled&&!row.approved&&(row.firstReplyAt==null||row.reviewAt!=null)}
function sortQueue(rows,now){
 return rows.slice().sort((a,b)=>Number(needsReply(b))-Number(needsReply(a))||timeLeft(a,now)-timeLeft(b,now)||String(a.id).localeCompare(String(b.id)))
}
// Proposed desk policy. A missed target never restarts the original
// deadline. One further desk interval brings the duty lead into the case.
function passRequest(row,now,agents){
 const cover=(agents||teamAgents).filter(a=>a.area===row.area);
 const overdue=needsReply(row)&&timeLeft(row,now)<=0;
 const state={passed:false,log:'',agent:row.agent||'',overdue};
 if(!overdue||cover.length<2)return state;
 const due=replyPromise(row.reviewAt??row.sentAt);
 let next=replyPromise(due.deadline).deadline;
 const lead=cover.find(agent=>agent.id==='lead');
 if(lead&&(now>=next||row.agent===lead.id)){
  let reminders=0;
  while(next<=now){next=replyPromise(next).deadline;reminders++}
  return {...state,passed:true,agent:lead.id,next,
   log:'Still unanswered. Escalated to '+lead.name+'. Priority check '+Math.max(1,reminders)+' · next check '+deskTime(next,now)+' until a person replies.'}
 }
 if(row.claimed){
  const backup=cover.find(a=>a.id!==row.agent);
  return {...state,next,log:'Claimed without a reply. '+backup.name+' alerted. Escalate to the duty lead at '+deskTime(next,now)+'.'}
 }
 const why=due.afterHours?'No claim by the morning deadline.':'No claim in 30 minutes.';
 return {...state,passed:true,agent:cover[1].id,next,
  log:why+' Passed to '+cover[1].name+', who covers '+row.area+'. Escalate to the duty lead at '+deskTime(next,now)+' without a reply.'}
}
function renterPassText(row){
 return row&&row.passed?'No reply yet, so we passed this to another agent.':''
}
function deskTime(at,now){
 const days=Math.floor(at/1440)-Math.floor(now/1440);
 const day=days===1?' tomorrow':days===-1?' yesterday':days<0?' '+(-days)+' days ago':'';
 return formatMinutes(at%1440)+day
}
function advanceClock(clock,by){
 const minutes=clock.minutes+by;
 const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 const start=days.indexOf(String(clock.label||'').split(' ')[0]);
 const offset=Math.floor(minutes/1440)-Math.floor(clock.minutes/1440);
 const day=start<0?'':days[(start+offset)%7]+' ';
 return {minutes,label:day+deskTime(minutes,minutes)}
}
function mockClock(clock){
 return 'Mock clock · '+escapeHTML(clock.label&&clock.label!=='Now'?clock.label:deskTime(clock.minutes,clock.minutes))
}
function replyDue(row,now){
 const deadline=replyPromise(row.sentAt).deadline,left=deadline-now,due=deskTime(deadline,now);
 if(row.firstReplyAt!=null){
  const late=row.firstReplyAt>deadline;
  const review=row.reviewAt!=null?' · '+replyDue({sentAt:row.reviewAt},now).replace('Reply','Revision'):'';
  return 'First reply '+deskTime(row.firstReplyAt,now)+(late?' · late':' · on time')+review
 }
 if(left<0)return 'Reply overdue by '+(-left)+' min · due '+due;
 if(!left)return 'Reply due now · '+due;
 return 'Reply due by '+due+(left<=30?' · '+left+' min left':replyPromise(now).afterHours?' · desk opens at 8 am':' · desk hours 8 am–9 pm')
}
function samClockRow(){
 return {area:'Yonge–Eglinton',sentAt:trip.sentAt,firstReplyAt:team.firstReplyAt,reviewAt:team.reviewAt,
  cancelled:!!trip.cancelled,approved:team.approved,claimed:!!trip.claimed,agent:team.agent||trip.passedTo||''}
}
function replyStatus(){
 syncTeamClock();
 const clock=currentClock(),now=clock.minutes;
 const row=samClockRow(),who=escapeHTML(agentName(row.agent));
 const label='<p class="tripMeta">'+mockClock(clock)+' · Nothing was sent.</p>';
 if(trip.cancelled)return '<p class="tripWarn">Cancelled in this demo. No follow-up scheduled.</p>'+label;
 if(trip.ownAgent)return '<p class="tripOk"><b>Mock request for your agent</b><br>Your agent would check the '+(trip.ids.length===1?'time':'times')+'. No team reply target applies.</p>'+label;
 const owner=trip.claimed?who+' claimed your trip.':trip.passed?'Passed to '+who+'.':'Waiting for an agent to claim your trip.';
 const pending=owner+(team.prior.length?' The revised trip needs a fresh review.':'');
 const status=team.approved?'<div class="tripOk"><b>Simulated reply · approved by '+who+' at '+deskTime(team.approvedAt,now)+'</b><p class="mockReply">'+escapeHTML(team.reply)+'</p></div>':
  '<p class="'+(timeLeft(row,now)<=0?'tripWarn':'tripOk')+'"><b>'+pending+'</b></p>';
 const hours=needsReply(row)?'<br>Proposed target · 30 minutes during desk hours, 8 am–9 pm.':'';
 const escalation=passRequest(row,now).log;
 return status+'<p class="tripMeta">'+replyDue(row,now)+hours+'</p>'+
  (escalation?'<p class="tripWarn">Mock escalation · '+escapeHTML(escalation)+'</p>':'')+label
}
function canApprove(state){return !!(state&&state.claimed&&!state.approved&&!state.blocked)}
function questionPending(){return typeof tripReviewNeeded==='function'&&tripReviewNeeded()}
function questionContext(){return typeof tripQuestionContext==='function'?tripQuestionContext():''}
function teamBlocked(){return !trip.sent||trip.ownAgent||trip.cancelled||trip.revising||questionPending()}
function seedQueue(now,opts={}){
 const rows=[
  {id:'chris',name:'Chris Adeyemi',area:'Mount Pleasant',kind:'Rent',mode:'driving',homes:4,flags:['Occupied'],sentAt:now-28},
  {id:'jordan',name:'Jordan Hale',area:'Leaside',kind:'Buy',mode:'walking',homes:2,flags:[],sentAt:now-20},
  {id:'priya',name:'Priya Shah',area:'Davisville',kind:'Rent',mode:'cycling',homes:1,flags:['Question'],sentAt:now-2},
  {id:'nina',name:'Nina Brooks',area:'Lawrence Park',kind:'Buy',mode:'walking',homes:2,flags:[],sentAt:now-1}
 ];
 if(opts.samSentAgo!=null)rows.push({id:'sam',name:'Sam',area:'Yonge–Eglinton',kind:'Rent',mode:opts.mode||'walking',homes:opts.homes||3,flags:opts.flags||['Occupied','Question'],sentAt:now-opts.samSentAgo,mock:true});
 return rows
}
// The trip keeps the verbatim note and owns the review gate. Only attach
// an address to the question that names it, never to the next question.
function questionScopes(note,ids=[],former=[],catalog={}){
 const known=[...ids,...former];
 const parts=String(note||'').match(/[^?\n]*\?+|[^?\n]+/g)||[];
 return parts.map(text=>text.trim()).filter(Boolean).map(text=>{
  const mentioned=namedTripHomes(text,catalog,known);
  const current=[],outside=[];
  for(const id of mentioned)(ids.includes(id)?current:outside).push(catalog[id].addr);
  const each=/\b(?:each|every|all)\s+(?:of the |the )?(?:homes?|houses?|stops?|properties|listings?)\b/i.test(text);
  return {text,current,outside,each}
 })
}
function samQuestions(){
 return questionScopes(trip.note,trip.ids,trip.former,homes)
}
function questionAction({text,current,outside,each},count){
 if(outside.length){
  const kept=outside.join(', ')+(outside.length===1?' is':' are')+' outside this trip. No visit was added.';
  return kept+(current.length||each?' Which homes should I ask about?':' I’ve kept this question separate.')
 }
 if(!noteForAgent(text))return 'I’ve noted this for your trip.';
 if(count===1){
  const bring=text.match(/^Can I bring (.+?)\?$/i);
  const included=text.match(/^(?:is|are) (.+?) included(?: (?:at|in|for) (?:each|every|this) home)?\?$/i);
  const subject=bring?'whether you can bring '+bring[1]:included?'whether this home includes '+included[1]:'about this';
  return 'I’ll ask the listing agent '+subject+' and get back to you.'
 }
 if(current.length&&each)return 'Should I ask about the named homes or every home on this trip? I’ll follow up once you clarify.';
 if(current.length)return 'I’ll ask the listing agent'+(current.length>1?'s':'')+' for '+current.join(', ')+' and get back to you.';
 if(each){
  // Echo the customer's own subject only for a simple inclusion question.
  const included=text.match(/^(?:is|are) (.+?) included (?:at|in|for) (?:each|every) home\?$/i);
  const ask=included?'whether each home on this trip includes '+included[1]:'with the listing agent'+(count>1?'s':'')+' for each home on this trip';
  return 'I’ll check '+ask+' and get back to you.'
 }
 const bring=text.match(/^Can I bring (.+?)\?$/i);
 const clarify=bring?'About bringing '+bring[1]+', which homes should I check?':'Which homes do you mean by “'+text+'”';
 return clarify+' I’ll follow up once you let me know.'
}
function questionText(note,context,pending,count,questions=questionScopes(note)){
 if(!note)return {brief:'No question from Sam.',reply:''};
 const quote='“'+note+'”';
 const scope=context?(pending?'Review required · ':'Intentionally retained · ')+context:'';
 const brief=[scope,(noteForAgent(note)?'Question for the agent · ':'Sam’s note · ')+note].filter(Boolean).join('\n');
 // If a removed address cannot be safely assigned to one part of the
 // note, leave it for a person instead of promising follow-up for it.
 if(pending||context&&!questions.some(q=>q.outside.length))
  return {brief,reply:' A named home is outside this trip. I’ve held your note for clarification. '+quote};
 if(!context&&!noteForAgent(note))return {brief,reply:' I’ve noted your message. '+quote};
 const agents=count===1?'the listing agent':'the relevant listing agents';
 if(questions.length===1&&!context&&!questions[0].current.length&&!questions[0].each){
  return {brief,reply:count===1?' I’ll check with '+agents+' and get back to you about '+quote:
   ' Before I ask '+agents+' about '+quote+', which homes do you mean? I’ll follow up once you let me know.'}
 }
 const intro=context?' You asked, ':' I’ve noted your '+(questions.length>1?'questions':'question')+' for '+agents+' to review. ';
 const answers=questions.map((q,i)=>(questions.length>1?(i+1)+'. ':'')+questionAction(q,count));
 return {brief,reply:intro+quote+'\n'+answers.join('\n')}
}
function draftBrief({name,when,stops=[],note,mode='walking',timing='',mock=false,context='',pending=false,questions}){
 const single=stops.length===1;
 const transport={
  walking:['Walk between homes.','We’ll walk between homes.'],
  cycling:['Sam bikes. Allow 2 min to lock up at each home.','We’ll bike between homes, with 2 min to lock up at each stop.'],
  driving:['Sam drives their own car. Meet at each home and allow 5 min to park.','We’ll each drive our own car and meet at each home, with 5 min to park.']
 }[mode];
 // A single visit (including a split-off stop) has no journey to estimate.
 // The start is the planned arrival, after any parking or lock-up allowance.
 const allowance=single&&tripModes[mode].stop?' Allow '+tripModes[mode].stop+' minutes to '+(mode==='driving'?'park.':'lock up.'):'';
 const lines=stops.map((s,i)=>(single?'':(i+1)+'. ')+s.addr+(s.time?' at '+s.time:'')+(s.occupied?' (occupied)':'')+(s.confirmed?' · confirmed':' · proposed'));
 const waiting=stops.filter(s=>!s.confirmed),confirmed=stops.filter(s=>s.confirmed);
 const addresses=items=>items.map(s=>s.addr).join(', ');
 const checks=[];
 if(waiting.some(s=>s.occupied))checks.push('The listing agent confirms the occupied home with the tenant.');
 if(confirmed.length)checks.push('Confirmed: '+addresses(confirmed)+'.');
 if(waiting.length)checks.push((single?'Confirm the proposed time for ':'Confirm proposed times only for ')+waiting.map(s=>s.addr+(s.time?' at '+s.time:'')).join(', ')+'.');
 else checks.push((single?'Visit time confirmed':'All stop times confirmed')+' in the simulation. No further time requests.');
 const question=questionText(note,context,pending,stops.length,questions);
 const brief=[
  name+' is renting and walks to work near Yonge–Eglinton. Moves 1 Feb.',
  (single?'Requested window: ':'When: ')+when+'.'+(timing?' Sam wrote “'+timing+'”.':''),
  single?tripModes[mode].name+' · '+viewingMinutes+'-minute visit.'+allowance:
   transport[0]+(mock?' Mock travel times.':mode==='driving'?' Estimated travel, no live traffic.':' Estimated travel.'),
  (single?'Home: ':'Homes, in order: ')+lines.join(' '),
  question.brief,
  (single?'Viewing time · ':'Viewing times · ')+checks.join(' ')
 ].join('\n');
 const preference=timing?' I’ve noted your timing request, “'+timing+'”.':'';
 const label='Drafted by SigmaAI · an agent approves';
 if(single){
  const [stop]=stops;
  const visit=viewingMinutes+'-minute visit to '+stop.addr+(stop.time?' at '+stop.time:'');
  const status=stop.confirmed?'In this simulation, the '+visit+' is confirmed.':'I propose a '+visit+'. The proposed time awaits confirmation for this home.';
  const reply='Hi '+name+', your requested window is '+when+'.'+preference+' '+status+allowance+question.reply;
  return {brief,reply,label}
 }
 const pendingHomes=confirmed.length?addresses(waiting):stops.length===2?'both homes':'all '+waiting.length+' homes';
 const status=(confirmed.length?' Confirmed in this simulation: '+addresses(confirmed)+'.':'')+
  (waiting.length?' Proposed times await confirmation for '+pendingHomes+'.':'');
 const reply='Hi '+name+(confirmed.length?', here’s the latest on your trip for ':', here’s the proposed trip for ')+when+'.'+preference+
  ' '+transport[1]+' Homes in order: '+addresses(stops)+'.'+status+question.reply;
 return {brief,reply,label}
}
function samFlags(){
 if(trip.cancelled)return ['Cancelled'];
 return [trip.ids.some(id=>homes[id]?.occupied)?'Occupied':'',questionPending()?'Review question':trip.forAgent&&trip.note?'Question':''].filter(Boolean)
}
function teamEvent(description){
 if(typeof tripRecord!=='function'||!Array.isArray(trip.history))return;
 const clock=currentClock();
 tripRecord('Mock · '+(clock.label&&clock.label!=='Now'?clock.label:deskTime(clock.minutes,clock.minutes))+' · '+description)
}
function syncTeamClock(){
 if(typeof trip==='undefined')return;
 if(!trip.sent||trip.ownAgent){
  if(team.requests.some(r=>r.id==='sam'))team.requests=team.requests.filter(r=>r.id!=='sam');
  return
 }
 const now=currentClock().minutes;
 if(trip.sentAt==null)trip.sentAt=now;
 const result=passRequest(samClockRow(),now);
 if(result.passed&&trip.passedTo!==result.agent){
  // Transfers require a fresh human claim. Keep the draft, never approve
  // it on behalf of either the former or the newly assigned person.
  trip.claimed=false;team.agent='';
  trip.passed=true;trip.passLog=result.log;trip.passedTo=result.agent;
  teamEvent('Transferred to '+agentName(result.agent)+' for review.')
 }
 if(!team.requests.length)return;
 let row=team.requests.find(r=>r.id==='sam');
 if(!row){
  row={id:'sam',name:'Sam',area:'Yonge–Eglinton',kind:'Rent',mock:true};
  team.requests.push(row);team.selected='sam'
 }
 Object.assign(row,samClockRow(),{mode:trip.mode,homes:trip.ids.length,flags:samFlags(),passed:!!trip.passed,log:result.log})
}
function ensureQueue(){
 if(!team.requests.length){
  const now=currentClock().minutes;
  team.requests=trip.sent&&!trip.ownAgent&&trip.sentAt!=null?seedQueue(now,{samSentAgo:now-trip.sentAt,homes:trip.ids.length,flags:samFlags()}):seedQueue(now)
 }
 syncTeamClock()
}
function resetTeamDraft(){
 if(team.firstReplyAt!=null&&!trip.cancelled)team.reviewAt??=currentClock().minutes;
 // Never approve a stale draft against a revised itinerary. Keep human
 // wording for reference, separate from the replacement draft.
 const notice=trip.notice||'The itinerary changed.';
 // Trying another mode before an edit must not evict human work.
 if(team.prior.length&&!team.dirty&&!team.approved){
  const prior=team.prior[0];
  prior.notice=(prior.initialNotice??=prior.notice)+' '+notice
 }else{
  team.prior.unshift({notice,brief:team.brief,reply:team.reply,approved:team.approved});
  team.prior.length=Math.min(team.prior.length,2)
 }
 Object.assign(team,{dirty:false,brief:'',reply:'',approved:false,approvedAt:null,confirmedAtApproval:0,selected:'sam'})
}
function resetTeam(){
 Object.assign(team,{open:false,selected:'sam',requests:[],dirty:false,brief:'',reply:'',approved:false,agent:'',prior:[],approvedAt:null,firstReplyAt:null,reviewAt:null,confirmedAtApproval:0});
 teamMarkup='';teamWasOpen=false;
 if(typeof document==='undefined')return;
 document.body.classList.remove('teamOn');
 document.querySelector('#teamScreen')?.remove()
}
function agentName(id){return teamAgents.find(a=>a.id===id)?.name||''}
function confirmationChanged(){
 // An accepted response is a historical record, not an editable template.
 // For outstanding drafts, archive edits before replacing stale tasks.
 if(team.approved||!team.dirty)return;
 team.prior.unshift({notice:'Stop status changed. Review the refreshed tasks.',brief:team.brief,reply:team.reply,approved:false});
 team.prior.length=Math.min(team.prior.length,2);
 Object.assign(team,{dirty:false,brief:'',reply:''})
}
function teamWhen(win){
 return win.label||win.day
}
function samDraft(){
 const plan=trip.built;
 if(!plan||!trip.ids.length||trip.cancelled||trip.revising||trip.ownAgent)return null;
 const when=teamWhen(plan.window);
 const context=questionContext(),pending=questionPending(),questions=samQuestions();
 if(!plan.sendable){
  if(!trip.sent)return null;
  // A person can acknowledge a problem without approving invalid times.
  const places=trip.ids.map(id=>homes[id].addr).join(', ');
  const question=questionText(trip.note,context,pending,trip.ids.length,questions);
  const single=trip.ids.length===1;
  const unconfirmed=single?'No visit confirmed.':'No times confirmed.';
  return {manual:true,label:'Agent review needed · Draft reply only',
   brief:['Sam’s revised '+tripModes[trip.mode].name+' trip needs a new plan. '+unconfirmed,places,
    'Requested window · '+when+(trip.timeNote?' · Sam wrote “'+trip.timeNote+'”':''),question.brief,'Check other options with Sam before arranging '+(single?'the visit.':'visits.')].join('\n'),
   reply:'Hi Sam, the changed trip no longer works as planned. '+unconfirmed+' I’ll check other options with you before arranging '+(single?'the visit.':'any visits.')+question.reply}
 }
 return draftBrief({
  name:'Sam',when,mode:plan.mode,mock:plan.mock,timing:trip.timeNote,
  stops:plan.stops.map(stop=>({addr:homes[stop.id].addr,time:formatMinutes(stop.arrive),occupied:!!homes[stop.id].occupied,confirmed:trip.confirmed.includes(stop.id)})),
  note:trip.note,context,pending,questions
 })
}
function decorate(row,now){
 if(row.id==='sam')return row;
 const result=passRequest(row,now,teamAgents);
 return {...row,passed:result.passed,log:result.log||''}
}
function queueRow(row,now){
 const on=team.selected===row.id;
 const mode='<span class="teamMode">'+tripModes[row.mode||'walking'].name+'</span>';
 const flags=(row.flags||[]).map(flag=>'<span class="teamFlag">'+escapeHTML(flag)+'</span>').join('');
 const owner=row.cancelled?'Closed':row.claimed?agentName(row.agent):row.passed?'Passed to '+agentName(row.agent):'Unclaimed';
 const timing=row.cancelled?'Cancelled':row.approved?'Approved':leftLabel(row,now);
 const status=timeLeft(row,now)<=0&&needsReply(row)?' due':'';
 const summary=escapeHTML(row.area)+' · '+escapeHTML(row.kind)+' · '+row.homes+' home'+(row.homes===1?'':'s');
 return '<button data-act="teamSelect:'+row.id+'" class="teamRow'+(on?' on':'')+'" aria-current="'+on+'"><b>'+escapeHTML(row.name)+'</b>'+
  '<span class="teamTimer'+status+'">'+timing+'</span><span class="teamArea">'+summary+'</span>'+
  '<span class="teamTags">'+mode+flags+'<span class="teamOwner">'+escapeHTML(owner)+'</span></span></button>'
}
function revisions(){
 if(!team.prior.length)return '';
 const changes=team.prior.map(p=>escapeHTML(p.notice)).reverse().join(' ');
 const versions=team.prior.filter(p=>p.brief||p.reply).map(p=>
  '<details class="previousDraft"><summary>Previous '+(p.approved?'approved reply':'draft')+' · reference only</summary>'+
  '<b>Brief</b><p>'+escapeHTML(p.brief)+'</p><b>Reply</b><p>'+escapeHTML(p.reply)+'</p></details>').join('');
 return '<div class="'+(team.approved?'tripOk':'tripWarn')+'">'+changes+
  (team.approved||!trip.built?'':trip.built.sendable?' <b>Review the current request before approving.</b>':' <b>No '+(trip.ids.length===1?'visit':'visits')+' confirmed. Check with Sam.</b>')+versions+'</div>'
}
function teamQuestions(){
 if(!trip.note)return '';
 const list=samQuestions().map(({text,current,outside,each})=>{
  const scope=[];
  if(outside.length)scope.push('Outside this trip · '+outside.join(', '));
  if(current.length)scope.push('Named in trip · '+current.join(', '));
  if(!current.length&&!outside.length&&trip.ids.length===1)scope.push('Trip home · '+homes[trip.ids[0]].addr);
  else if(!current.length&&!outside.length&&each)scope.push('Trip homes · '+trip.ids.map(id=>homes[id].addr).join(', '));
  if(!scope.length||outside.length&&current.length||each&&(outside.length||current.length&&trip.ids.length>1))scope.push('Verify which homes apply');
  return '<li>'+escapeHTML(text)+scope.map(label=>'<p>'+escapeHTML(label)+'</p>').join('')+'</li>'
 }).join('');
 const review=typeof tripQuestionReview==='function'?tripQuestionReview('team'):'';
 return '<section class="teamQuestions" aria-labelledby="questionHeading"><b id="questionHeading">Sam’s original wording</b><ol>'+list+'</ol>'+review+'</section>'
}
function draftFields(draft){
 if(team.approved){
  // A stop can be confirmed after a reply was approved. Keep the original
  // approval intact, separately from the current list of tasks.
  const updated=trip.confirmed.length>(team.confirmedAtApproval??0);
  const current=updated?'<b>Current brief · simulated update</b><p>'+escapeHTML(draft.brief)+'</p>'+
   '<details class="previousDraft"><summary>Brief at approval · reference only</summary><p>'+escapeHTML(team.brief)+'</p></details>':
   '<b>Brief</b><p>'+escapeHTML(team.brief)+'</p>';
  return '<div class="teamDraft">'+current+'<b>Reply to Sam at approval</b><p>'+escapeHTML(team.reply)+'</p></div>'+
   '<p class="tripOk" id="teamApproved" tabindex="-1">Approved by '+escapeHTML(agentName(team.agent))+' at '+deskTime(team.approvedAt,currentClock().minutes)+'. Simulated reply only. Nothing was sent.</p>'
 }
 return '<label>Brief<textarea id="teamBrief" required>'+escapeHTML(team.dirty?team.brief:draft.brief)+'</textarea></label>'+
  '<label>Reply to Sam<textarea id="teamReply" required>'+escapeHTML(team.dirty?team.reply:draft.reply)+'</textarea></label>'
}
function samDetail(now){
 syncTeamClock();
 const row=team.requests.find(r=>r.id==='sam');
 if(!row)return '<p>Sam has no pending request.</p>';
 const heading='<h3 tabindex="-1">Sam’s trip</h3>';
 const history=typeof tripHistory==='function'?tripHistory():'';
 if(trip.cancelled)return heading+'<p class="tripWarn">Cancelled · mock request closed. No further action. Nothing was sent.</p>'+history;
 if(trip.revising)return heading+'<p class="tripWarn">Sam is editing this request. Finish or discard the edit on the map before review. Nothing was sent.</p>'+btn('team','Return to edit','outline');
 const draft=samDraft();
 const who=agentName(team.agent||trip.passedTo);
 const log=row.log?'<p class="tripWarn">Mock escalation · '+escapeHTML(row.log)+'</p>':'';
 const owner=row.claimed?'Claimed by '+who:row.passed?'With '+who:'Unclaimed';
 const travel=trip.ids.length>1&&typeof tripTravelNotice==='function'?tripTravelNotice():'';
 const pending=trip.built||!trip.ids.length?'Request changed. Sam needs to review the trip.':trip.ids.length===1?'Checking visit time…':'Checking travel times…';
 const stops=draft?.manual?'<li>Review with Sam · No itinerary confirmed</li>':draft?trip.built.stops.map(stop=>'<li><b>'+formatMinutes(stop.arrive)+'</b> '+escapeHTML(homes[stop.id].addr)+'<span>'+escapeHTML(stopState(stop.id,trip.confirmed))+'</span></li>').join(''):travel?'':'<li>'+pending+'</li>';
 const claim=trip.claimed||!draft?'':btn('teamClaim','Claim','primary');
 const approve=draft&&canApprove({claimed:trip.claimed,approved:team.approved,blocked:teamBlocked()})?btn('teamApprove','Approve','primary'):'';
 const label=draft&&!team.approved?'<p class="sigmai">'+escapeHTML(draft.label)+' · Simulated</p>':'';
 const due=needsReply(row)&&timeLeft(row,now)<=0;
 const date=trip.built?'<p class="tripMeta">'+escapeHTML(teamWhen(trip.built.window))+' · Toronto time</p>':'';
 return '<div class="teamLead"><div>'+heading+'<p class="tripMeta">'+owner+' · '+tripModes[row.mode].name+' · '+row.homes+' home'+(row.homes===1?'':'s')+'</p></div>'+claim+'</div>'+
  '<div class="teamDeadline'+(due?' due':'')+'">'+replyDue(row,now)+(due&&row.claimed?' · Reply needed':'')+'</div>'+log+revisions()+history+
  date+travel+'<ol class="teamStops">'+stops+'</ol>'+teamQuestions()+label+(draft?draftFields(draft):'')+
  (approve?'<div class="teamApprove">'+approve+'</div>':'')
}
function leftLabel(row,now){
 if(row.approved)return 'Approved';
 const left=timeLeft(row,now);
 if(left<0)return (-left)+' min overdue';
 if(!left)return 'Due now';
 return left<=30?left+' min left':'Due '+deskTime(now+left,now)
}
function otherDetail(row){
 const sam=team.requests.some(item=>item.id==='sam');
 const action=sam?btn('teamSelect:sam','Open Sam’s trip','outline'):btn('team','Back to map','outline');
 const text=sam?'Open Sam’s trip to review the draft.':trip.sent&&trip.ownAgent?'Sam chose their own agent.':'Send a viewing trip from the map to see it here.';
 return '<h3 tabindex="-1">'+escapeHTML(row.name)+'</h3><p>Sample request. '+text+'</p>'+action
}
function teamHTML(){
 const clock=currentClock(),now=clock.minutes;
 syncTeamClock();
 const rows=sortQueue(team.requests,now).map(row=>decorate(row,now));
 const selected=rows.find(r=>r.id===team.selected)||rows[0];
 if(selected)team.selected=selected.id;
 const partner=trip.partner?.trip.sent&&!trip.partner.trip.ownAgent&&!trip.revising&&typeof tripPartnerLink==='function'?
  '<div class="teamToday">Queue shows the selected trip only. '+tripPartnerLink()+'</div>':'';
 const detail=selected?.id==='sam'?samDetail(now):selected?otherDetail(selected):'<p>No requests.</p>';
 const bar='<div class="teamBar"><h2>Team view</h2><span class="teamClock">'+mockClock(clock)+'</span>'+btn('team','Back to map','outline')+'</div>';
 const sam=rows.find(r=>r.id==='sam'&&r.homes&&!r.cancelled&&!trip.revising);
 const count=sam?'Sam · '+sam.homes+' home'+(sam.homes===1?'':'s')+', 1 request':'Sample · '+teamToday.merged;
 const today='<div class="teamToday"><b>Today · Mock</b><span><b>'+teamToday.median+'</b> median to first action</span>'+
  '<span><b>'+teamToday.within+'</b> replies on time</span><span>'+count+'</span><span>Proposed 30 min target · simulated team</span></div>';
 return bar+today+partner+'<div class="teamLayout"><section class="teamQueue"><h3>Request queue <small>Mock · '+rows.length+' requests</small></h3>'+
  '<div class="teamRows" role="group" aria-label="Requests by reply deadline">'+rows.map(row=>queueRow(row,now)).join('')+'</div></section>'+
  '<section class="teamDetail" aria-label="Request details">'+btn('teamBack','Back to queue','teamBack link')+detail+'</section></div>'
}
function fitTeamFields(screen){
 if(!screen)return;
 for(const box of screen.querySelectorAll('textarea')){
  box.style.height='0';
  box.style.height=box.scrollHeight+'px';
  const gap=box.scrollHeight-box.clientHeight;
  if(gap>0)box.style.height=(box.offsetHeight+gap)+'px'
 }
}
function focusTeam(selector){
 const el=document.querySelector('#teamScreen '+selector);
 if(!el)return;
 el.focus({preventScroll:true});
 const jump=selector==='.teamDetail h3'&&typeof window!=='undefined'&&window.innerWidth<=800;
 (jump?el.closest('.teamDetail'):el).scrollIntoView({block:jump?'start':'nearest',inline:'nearest'})
}
function paintTeam(){
 if(typeof document==='undefined')return;
 document.body.classList.toggle('teamOn',team.open);
 const switchBtn=document.querySelector('#teamSwitch');
 if(switchBtn)switchBtn.setAttribute('aria-pressed',team.open?'true':'false');
 const opened=team.open&&!teamWasOpen,closed=!team.open&&teamWasOpen;
 teamWasOpen=team.open;
 let screen=document.querySelector('#teamScreen');
 if(!team.open){
  screen?.remove();teamMarkup='';
  if(closed)switchBtn?.focus({preventScroll:true});
  return
 }
 ensureQueue();
 const html=teamHTML();
 if(!screen){
  screen=document.createElement('section');
  screen.id='teamScreen';screen.setAttribute('aria-label','Team view');
  document.querySelector('main').append(screen)
 }
 if(teamMarkup!==html){
  // Background layer updates should not interrupt an agent typing.
  const active=screen.contains(document.activeElement)?document.activeElement:null;
  const selection=active?.tagName==='TEXTAREA'?[active.id,active.selectionStart,active.selectionEnd]:null;
  const action=active?.dataset.act;
  screen.innerHTML=html;teamMarkup=html;
  if(selection){
   const input=screen.querySelector('#'+selection[0]);
   input?.focus({preventScroll:true});
   input?.setSelectionRange(selection[1],selection[2])
  }else if(action)screen.querySelector('[data-act="'+action+'"]')?.focus({preventScroll:true});
  const queue=screen.querySelector('.teamRows'),selected=queue.querySelector('.teamRow.on');
  if(selected&&queue.scrollWidth>queue.clientWidth){
   queue.scrollLeft=selected.offsetLeft-(queue.clientWidth-selected.offsetWidth)/2
  }
 }
 fitTeamFields(screen);
 if(opened)focusTeam('.teamRow.on')
}
function teamAction(a,b){
 if(a==='team'||a==='map'&&team.open){
  team.open=!team.open;
  if(team.open)ensureQueue();
  render();return true
 }
 if(a==='teamBack'){focusTeam('.teamRow.on');return true}
 if(a==='teamSelect'){
  team.selected=b;render();focusTeam('.teamDetail h3');return true
 }
 if(a==='teamClaim'){
  if(team.selected!=='sam'||trip.claimed||!trip.sent||trip.ownAgent||!samDraft())return true;
  syncTeamClock();
  trip.claimed=true;
  team.agent=trip.passed?(trip.passedTo||'leo'):'maya';
  teamEvent(agentName(team.agent)+' claimed the request.');
  syncTeamClock();render();
  const pending=questionPending();
  focusTeam(pending?'[data-act="tripRetainTeam"]':'#teamBrief');
  announce('Claimed by '+agentName(team.agent)+(pending?'. Review the question about the removed home.':'. Review the brief and reply.'));return true
 }
 if(a==='teamApprove'){
  syncTeamClock();
  const draft=samDraft();
  if(!draft||team.selected!=='sam'||!canApprove({claimed:trip.claimed,approved:team.approved,blocked:teamBlocked()}))return true;
  const brief=document.querySelector('#teamBrief')?.value??(team.dirty?team.brief:draft.brief);
  const reply=document.querySelector('#teamReply')?.value??(team.dirty?team.reply:draft.reply);
  if(!brief.trim()||!reply.trim()){
   focusTeam(!brief.trim()?'#teamBrief':'#teamReply');
   toast('Complete both the brief and reply before approving.');return true
  }
  team.brief=brief;team.reply=reply;
  team.dirty=true;team.approved=true;team.approvedAt=currentClock().minutes;
  team.firstReplyAt??=team.approvedAt;team.reviewAt=null;team.confirmedAtApproval=trip.confirmed.length;
  teamEvent(agentName(team.agent)+' approved a simulated reply. Visit confirmation'+(trip.ids.length===1?'':'s')+' unchanged.');
  syncTeamClock();render();focusTeam('#teamApproved');
  announce('Approved. Nothing was sent.');return true
 }
 return false
}
function openTeamDemo(demo){
 if(demo!=='ops'&&demo!=='ops-passed')return false;
 resetTrip();
 prefs=newPrefs();
 s={...start(),watch:tripHomes.seed.slice(),layers:[],mode:'lease',left:'trip',focus:null,layerPanel:false};
 picks=[];sharedDates={};
 if(typeof clearText==='function')clearText();
 if(homes[tripHomes.occupied])homes[tripHomes.occupied].occupied=true;
 const ago=demo==='ops-passed'?40:10;
 trip.presenter=presenterOn();
 trip.planning=true;trip.ids=tripHomes.seed.slice();trip.windowId='sat';trip.step='sent';trip.sent=true;
 trip.ownAgent=false;trip.note='Can I bring my dog?';trip.forAgent=true;trip.clock={...tripClocks.demo};
 trip.sentOrder=trip.ids.slice();trip.sentAt=trip.clock.minutes-ago;
 roughCentre(trip.ids);requestTripRoutes();mountDemo();
 team.open=true;team.selected='sam';team.requests=seedQueue(trip.clock.minutes,{samSentAgo:ago});
 syncTeamClock();
 requestAnimationFrame(()=>{
  if($('#startup'))return;
  refreshTrip(true);render(true)
 });
 return true
}
function bootTeam(){
 const paint=enhanced.render,act=enhanced.action;
 enhanced.render=()=>{paint?.();paintTeam()};
 enhanced.action=(a,b,c,el)=>teamAction(a,b,c,el)||act?.(a,b,c,el);
 document.addEventListener('input',e=>{
  if(e.target?.id!=='teamBrief'&&e.target?.id!=='teamReply')return;
  if(!team.dirty){const draft=samDraft();team.brief=draft?.brief||'';team.reply=draft?.reply||'';team.dirty=true}
  if(e.target.id==='teamBrief')team.brief=e.target.value;
  if(e.target.id==='teamReply')team.reply=e.target.value;
  fitTeamFields(e.target.closest('#teamScreen'))
 });
 document.addEventListener('keydown',e=>{
  if(!team.open||modal.open||document.querySelector('#demoPop'))return;
  if(e.key==='Escape'){
   e.preventDefault();e.stopImmediatePropagation();team.open=false;render();return
  }
  if(!e.target.closest('.teamRow')||!['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(e.key))return;
  e.preventDefault();
  const rows=[...document.querySelectorAll('.teamRow')],i=rows.indexOf(e.target);
  const shift=e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1;
  rows[(i+shift+rows.length)%rows.length].focus()
 },true)
}
if(typeof document!=='undefined')bootTeam();
