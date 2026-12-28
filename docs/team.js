'use strict';
const teamAgents=[
 {id:'maya',name:'Maya Chen',area:'Yonge–Eglinton'},
 {id:'leo',name:'Leo Park',area:'Yonge–Eglinton'},
 {id:'lead',name:'Rae Singh',area:'Yonge–Eglinton'}
];
const team={open:false,selected:'sam',requests:[],dirty:false,brief:'',reply:'',approved:false,agent:'',prior:[],approvedAt:null,firstReplyAt:null,confirmedAtApproval:0};
let teamMarkup='',teamWasOpen=false;
// Ages use the original submission and the shared mock clock. A change of
// appointment, agent or reply status never resets or reassigns a request.
function requestAge(row,now){
 if(!Number.isFinite(row.sentAt)||!Number.isFinite(now)||row.sentAt>now)return 'Age unavailable';
 const elapsed=Math.floor(now-row.sentAt);
 if(!elapsed)return 'Just now';
 if(elapsed<60)return elapsed+(elapsed===1?' minute ago':' minutes ago');
 const days=Math.floor(elapsed/1440),hours=Math.floor(elapsed/60)%24,minutes=elapsed%60;
 return [days&&days+'d',hours&&hours+'h',minutes&&minutes+'m'].filter(Boolean).join(' ')+' ago'
}
function sortQueue(rows){
 return rows.slice().sort((a,b)=>a.sentAt-b.sentAt||String(a.id).localeCompare(String(b.id)))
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
 return {minutes,label:day+deskTime(minutes,minutes),origin:clock.origin??clock.minutes}
}
function mockClock(clock){
 return 'Mock clock · '+escapeHTML(clock.label&&clock.label!=='Now'?clock.label:deskTime(clock.minutes,clock.minutes))
}
function requestActivity(row,now){
 const age=requestAge(row,now);
 const first=row.firstReplyAt==null?'':' · First reply '+deskTime(row.firstReplyAt,now);
 return (age==='Age unavailable'?age:'Requested '+age.toLowerCase())+first
}
function samClockRow(record={trip,team}){
 const {trip,team}=record;
 return {area:'Yonge–Eglinton',sentAt:trip.sentAt,firstReplyAt:team.firstReplyAt,
  cancelled:!!trip.cancelled,approved:team.approved,claimed:!!trip.claimed,agent:team.agent||''}
}
// Approvals freeze the wording, while the stop list can keep changing.
// confirmStop appends IDs in order. A revised schedule resets the approval.
function approvalUpdate(t,q){
 if(!q.approved)return null;
 const total=t.ids.length,done=t.confirmed.length,atApproval=q.confirmedAtApproval;
 if(!Number.isInteger(atApproval)||done<=atApproval)return null;
 const later=t.confirmed.slice(atApproval),pending=total-done;
 const summary=done+' of '+total+(total===1?' visit':' visits')+' confirmed'+(pending?' · '+pending+' pending':'');
 const before=atApproval?atApproval+' of '+total+' visits were confirmed':
  total===1?'the visit was pending':total===2?'both visits were pending':'all '+total+' visits were pending';
 const when=currentClock().minutes;
 const first=t.profile?.firstConfirmation;
 const time=later.length===1&&first?.id===later[0]&&first.at>q.approvedAt&&first.at<=when?
  'At '+deskTime(first.at,when)+', ':'After that, ';
 const names=later.map(id=>t.submission?.stops.find(st=>st.id===id)?.addr||homes[id].addr);
 const change='When the reply was approved at '+deskTime(q.approvedAt,when)+', '+before+'. '+
  time+(later.length===1?'the listing agent confirmed ':'listing agents confirmed ')+names.join(', ')+'.';
 return {summary,change}
}
// Only settle a current, dated plan. A reply alone never changes a stop.
function visitProgress(t){
 const stops=t.built?.stops||[];
 const valid=typeof validPlanSnapshot==='function'&&t.sent&&!t.revising&&!t.cancelled&&t.built?.sendable&&stops.length&&
  validPlanSnapshot(t.submission,t)&&t.submission.stops.length===stops.length&&
  stops.every(({id,arrive,depart},i)=>{
   const saved=t.submission.stops[i];
   return saved.id===id&&saved.arrive===arrive&&saved.depart===depart
  });
 if(!valid)return null;
 const pending=stops.filter(st=>!t.confirmed.includes(st.id));
 const total=stops.length,done=total-pending.length;
 return {pending,total,done,complete:!pending.length,title:total===1?'Visit confirmed':'Trip confirmed'}
}
function visitBanner(t,q,progress,agent=false){
 const {total,done,complete,pending,title}=progress;
 const owner=escapeHTML(agentName(q.agent));
 const count=done+' of '+total+' confirmed';
 const headline=complete?title:done?'Partially confirmed':'Awaiting '+(total===1?'visit confirmation':'visit confirmations');
 const mark=complete?'✓':done?done+'/'+total:'…';
 const detail=complete?count:done?count+' · '+pending.length+' pending':total===1?'1 visit pending':total+' visits pending';
 const plan=t.built;
 const schedule=complete?'<div class="settledTime"><b>'+tripDayLabel(t.submission.date)+'</b>'+
  '<span>'+formatMinutes(plan.start)+' – '+formatMinutes(plan.end)+' · Toronto</span>'+
  '<small>'+plan.total+' min · '+tripModes[plan.mode].name+(total>1?' · Travel estimated':'')+'</small></div>':'';
 const next=agent&&!complete?'<div class="finishVisits"><small>Simulate listing-agent approval for the remaining '+(pending.length===1?'visit':'visits')+'.</small><div>'+
  btn('confirmVisits:'+t.requestId,pending.length===1?'Confirm visit':done?'Confirm remaining visits':'Confirm all visits','primary')+
  (pending.length>1?btn('confirmNextVisit:'+t.requestId,'Confirm next only','outline','Confirm only '+homes[pending[0].id].addr):'')+'</div></div>':'';
 return '<div class="visitBanner'+(complete?' settled':'')+'" '+(agent?'id="visitStatus" tabindex="-1"':'')+'>'+
  '<div class="visitHeadline"><span aria-hidden="true">'+mark+'</span><div><strong>'+headline+'</strong>'+
  '<div>'+detail+' · Simulation</div></div></div>'+schedule+
  '<div class="visitOwner">Claimed by <b>'+owner+'</b><span>Reply approved '+deskTime(q.approvedAt,currentClock().minutes)+'</span></div>'+
  (complete?'<small>Nothing was sent or booked.</small>':next)+'</div>'
}
function replyStatus(){
 syncTeamClock();
 const clock=currentClock(),now=clock.minutes;
 const row=samClockRow(),who=escapeHTML(agentName(row.agent));
 const label='<p class="tripMeta">'+requestActivity(row,now)+'</p><p class="tripMeta">'+mockClock(clock)+' · Nothing was sent.</p>';
 if(trip.cancelled)return '<p class="tripWarn">Cancelled in this demo. No follow-up scheduled.</p>'+label;
 if(trip.ownAgent)return '<p class="tripOk"><b>Mock request for your agent</b><br>Your agent would check the '+(trip.ids.length===1?'time':'times')+'.</p>'+label;
 const owner=trip.claimed?who+' claimed your trip.':'Waiting for an agent to claim your trip.';
 const pending=owner+(team.prior.length?' The revised trip needs a fresh review.':'');
 if(!team.approved)return '<p class="tripOk"><b>'+pending+'</b></p>'+label;
 const stage=visitProgress(trip),update=approvalUpdate(trip,team);
 const reply='<details class="renterReply"'+(!stage?.complete&&team.reply.length<140?' open':'')+'><summary>'+(update?'Read original reply':'Read reply')+'</summary>'+
  (update?'<div class="replyContext">Simulated update · '+escapeHTML(update.change)+'</div>':'')+
  '<p class="mockReply">'+escapeHTML(team.reply)+'</p></details>';
 if(stage)return visitBanner(trip,team,stage)+reply+
  '<p class="tripMeta">'+requestActivity(row,now)+(stage.complete?'':' · Nothing was sent.')+'</p>';
 return '<div class="tripOk"><b>Simulated reply · approved by '+who+' at '+deskTime(team.approvedAt,now)+'</b>'+reply+'</div>'+label
}
function canApprove(state){return !!(state&&state.claimed&&!state.approved&&!state.blocked)}
function questionPending(t=trip){return typeof tripReviewNeeded==='function'&&tripReviewNeeded(t)}
function questionContext(t=trip){return typeof tripQuestionContext==='function'?tripQuestionContext(t):''}
function teamBlocked(t=trip){return !t.sent||t.ownAgent||t.cancelled||t.revising||questionPending(t)}
function seedQueue(now,opts={}){
 const rows=[
  {id:'chris',name:'Chris Adeyemi',area:'Mount Pleasant East',kind:'Rent',mode:'driving',homes:4,flags:['Occupied'],sentAt:now-28},
  {id:'jordan',name:'Jordan Hale',area:'Leaside',kind:'Rent',mode:'walking',homes:2,flags:[],sentAt:now-20},
  {id:'priya',name:'Priya Shah',area:'Davisville Village',kind:'Rent',mode:'walking',homes:1,flags:['Question'],sentAt:now-2},
  {id:'nina',name:'Nina Brooks',area:'Lawrence Park',kind:'Rent',mode:'cycling',homes:3,flags:[],sentAt:now-1}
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
function samQuestions(t=trip){
 return questionScopes(t.note,t.ids,t.former,homes)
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
function questionText(note,context,pending,count,questions=questionScopes(note),name='Sam'){
 if(!note)return {brief:'No question from '+name+'.',reply:''};
 const quote='“'+note+'”';
 const scope=context?(pending?'Review required · ':'Intentionally retained · ')+context:'';
 const brief=[scope,(noteForAgent(note)?'Question for the agent · ':name+'’s note · ')+note].filter(Boolean).join('\n');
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
// The sample schedule is a proposal. Only a renter's explicit choice sets
// bounds, and the original wording remains independent of either draft.
function timingBrief(when,timing,firm,needsTime,name='Sam'){
 const label=firm?'Firm limits (earliest start to latest finish)':needsTime?'Proposed window':'Initial proposal';
 const quote=timing?' '+name+' wrote “'+timing+'”.':'';
 const guidance=!needsTime?'':firm?' Keep visits within these limits.':
  ' Suggest other times within '+name+'’s availability. Clarify earliest start and latest finish if needed.';
 return label+' · '+when+'.'+quote+guidance
}
function timingReply(name,when,timing,firm,needsTime){
 const quote=timing?'you wrote “'+timing+'”. ':'';
 const line=firm?'Your time limits are '+when+'.':
  needsTime?'The suggested window is '+when+'. If you’d like other options, what’s your earliest start and latest finish?':
  'The original proposal was for '+when+'.';
 return 'Hi '+name+', '+(quote?quote+line:line[0].toLowerCase()+line.slice(1))
}
function draftBrief({name,contextLine,when,stops=[],note,mode='walking',timing='',firm=false,mock=false,context='',pending=false,questions}){
 const single=stops.length===1;
 const transport={
  walking:['Walk between homes.','We’ll walk between homes.'],
  cycling:[name+' bikes. Allow 2 min to lock up at each home.','We’ll bike between homes, with 2 min to lock up at each stop.'],
  driving:[name+' drives their own car. Meet at each home and allow 5 min to park.','We’ll each drive our own car and meet at each home, with 5 min to park.']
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
 const question=questionText(note,context,pending,stops.length,questions,name);
 const brief=[
  contextLine||name+' is renting and walks to work near Yonge–Eglinton. Moves 1 Feb.',
  timingBrief(when,timing,firm===true,waiting.length,name),
  single?tripModes[mode].name+' · '+viewingMinutes+'-minute visit.'+allowance:
   transport[0]+(mock?' Mock travel times.':mode==='driving'?' Estimated travel, no live traffic.':' Estimated travel.'),
  (single?'Home: ':'Homes, in order: ')+lines.join(' '),
  question.brief,
  (single?'Viewing time · ':'Viewing times · ')+checks.join(' ')
 ].join('\n');
 const intro=timingReply(name,when,timing,firm===true,waiting.length);
 const label='Drafted by SigmaAI · an agent approves';
 if(single){
  const [stop]=stops;
  const visit=viewingMinutes+'-minute visit to '+stop.addr+(stop.time?' at '+stop.time:'');
  const status=stop.confirmed?'In this simulation, the '+visit+' is confirmed.':'I propose a '+visit+'. The proposed time awaits confirmation for this home.';
  const reply=intro+' '+status+allowance+question.reply;
  return {brief,reply,label}
 }
 const pendingHomes=confirmed.length?addresses(waiting):stops.length===2?'both homes':'all '+waiting.length+' homes';
 const status=(confirmed.length?' Confirmed in this simulation: '+addresses(confirmed)+'.':'')+
  (waiting.length?' Proposed times await confirmation for '+pendingHomes+'.':'');
 const reply=intro+' '+transport[1]+' Homes in order: '+addresses(stops)+'.'+status+question.reply;
 return {brief,reply,label}
}
function samFlags(t=trip){
 if(t.cancelled)return ['Cancelled'];
 return [t.ids.some(id=>homes[id]?.occupied)?'Occupied':'',questionPending(t)?'Review question':t.forAgent&&t.note?'Question':''].filter(Boolean)
}
function teamEvent(description,t=trip){
 if(typeof tripRecord!=='function'||!Array.isArray(t.history))return;
 const clock=currentClock();
 tripRecord('Mock · '+(clock.label&&clock.label!=='Now'?clock.label:deskTime(clock.minutes,clock.minutes))+' · '+description,t)
}
function syncTeamClock(){
 if(typeof trip==='undefined')return;
 if(!trip.sent||trip.ownAgent){
  if(team.requests.some(r=>r.id==='sam'))team.requests=team.requests.filter(r=>r.id!=='sam');
  return
 }
 const now=currentClock().minutes;
 if(trip.sentAt==null)trip.sentAt=now;
 if(!team.requests.length)return;
 let row=team.requests.find(r=>r.id==='sam');
 if(!row){
  row={id:'sam',name:'Sam',area:'Yonge–Eglinton',kind:'Rent',mock:true};
  team.requests.push(row);team.selected='sam'
 }
 Object.assign(row,samClockRow(),{mode:trip.mode,homes:trip.ids.length,flags:samFlags()})
}
function ensureQueue(){
 if(!team.requests.length){
  // Seed times are offsets from the start of this demo, never from the
  // moment Team view is opened or its UI is rebuilt after a reload.
  const clock=currentClock();
  team.requests=seedQueue(clock.origin??clock.minutes);
  if(trip.sent&&!trip.ownAgent)team.requests.push({id:'sam',name:'Sam',area:'Yonge–Eglinton',kind:'Rent',mock:true})
 }
 syncTeamClock()
}
function resetTeamDraft(record={trip,team}){
 const {trip,team}=record;
 // Never approve a stale draft against a revised itinerary. Keep human
 // wording for reference, separate from the replacement draft.
 const notice=trip.notice||'The itinerary changed.';
 // Trying another mode before an edit must not evict human work.
 if(team.prior.length&&!team.dirty&&!team.approved){
  const prior=team.prior[0];
  prior.notice=(prior.initialNotice??=prior.notice)+' '+notice
 }else{
  team.prior.unshift({notice,brief:team.brief,reply:team.reply,approved:team.approved});
 }
 Object.assign(team,{dirty:false,brief:'',reply:'',approved:false,approvedAt:null,confirmedAtApproval:0,selected:'sam'})
}
function resetTeam(){
 Object.assign(team,{open:false,selected:'sam',requests:[],dirty:false,brief:'',reply:'',approved:false,agent:'',prior:[],approvedAt:null,firstReplyAt:null,confirmedAtApproval:0});
 deskObserver?.disconnect();deskObserver=null;
 teamMarkup='';teamWasOpen=false;
 if(typeof document==='undefined')return;
 document.body.classList.remove('teamOn');
 document.querySelector('#teamScreen')?.remove()
}
function agentName(id){return teamAgents.find(a=>a.id===id)?.name||''}
function confirmationChanged(q=team){
 // An accepted response is a historical record, not an editable template.
 // For outstanding drafts, archive edits before replacing stale tasks.
 if(q.approved||!q.dirty)return;
 q.prior.unshift({notice:'Stop status changed. Review the refreshed tasks.',brief:q.brief,reply:q.reply,approved:false});
 Object.assign(q,{dirty:false,brief:'',reply:''})
}
function teamWhen(win){
 return win.label||win.day
}
function samDraft(t=trip){
 const plan=t.built;
 if(!plan||!t.ids.length||t.cancelled||t.revising||t.ownAgent)return null;
 const when=teamWhen(plan.window);
 const context=questionContext(t),pending=questionPending(t),questions=samQuestions(t);
 if(!plan.sendable){
  if(!t.sent)return null;
  // A person can acknowledge a problem without approving invalid times.
  const places=t.ids.map(id=>homes[id].addr).join(', ');
  const question=questionText(t.note,context,pending,t.ids.length,questions);
  const single=t.ids.length===1;
  const unconfirmed=single?'No visit confirmed.':'No times confirmed.';
  return {manual:true,label:'Agent review needed · Draft reply only',
   brief:['Sam’s revised '+tripModes[t.mode].name+' trip needs a new plan. '+unconfirmed,places,
    timingBrief(when,t.timeNote,t.firm===true,true),question.brief].join('\n'),
   reply:'Hi Sam, the changed trip no longer works as planned. '+unconfirmed+(t.timeNote?' You wrote “'+t.timeNote+'”.':'')+
    ' I’ll check other options with you'+(t.firm===true?' within your time limits.':'. What’s your earliest start and latest finish?')+question.reply}
 }
 return draftBrief({
  name:renterName(t),contextLine:t.profile?.context,when,mode:plan.mode,mock:plan.mock,timing:t.timeNote,firm:t.firm,
  stops:plan.stops.map(stop=>({addr:homes[stop.id].addr,time:formatMinutes(stop.arrive),occupied:!!homes[stop.id].occupied,confirmed:t.confirmed.includes(stop.id)})),
  note:t.note,context,pending,questions
 })
}
function requestStatus(row){
 if(row.cancelled)return 'Cancelled';
 if(row.approved&&row.progress?.complete)return '✓ '+row.progress.title;
 if(row.approved&&row.progress)return 'Reply approved · '+row.progress.done+'/'+row.progress.total+' confirmed';
 if(row.approved)return 'Reply approved';
 if(row.firstReplyAt!=null)return 'Review needed';
 return row.claimed?'Claimed':'Unclaimed'
}
function queueRow(row,now){
 const on=team.selected===row.id;
 const mode='<span class="teamMode">'+tripModes[row.mode||'walking'].name+'</span>';
 const flags=(row.flags||[]).map(flag=>'<span class="teamFlag">'+escapeHTML(flag)+'</span>').join('');
 const owner=requestStatus(row)+(row.claimed&&!row.cancelled?' · '+agentName(row.agent):'');
 const summary=(row.id==='sam'?'Current trip · ':'')+escapeHTML(row.area)+' · '+escapeHTML(row.kind)+' · '+row.homes+' home'+(row.homes===1?'':'s');
 return '<button data-act="teamSelect:'+row.id+'" class="teamRow'+(on?' on':'')+'" aria-current="'+on+'"><b>'+escapeHTML(row.name)+'</b>'+
  '<span class="teamAge">'+requestAge(row,now)+'</span><span class="teamArea">'+summary+'</span>'+(row.first?'<span class="teamFirst">'+escapeHTML(row.first)+(row.homes>1?' + '+(row.homes-1):'')+'</span>':'')+
  '<span class="teamTags">'+mode+flags+'<span class="teamOwner">'+escapeHTML(owner)+'</span></span></button>'
}
function revisions(record={trip,team}){
 const {trip,team}=record;
 if(!team.prior.length)return '';
 const changes=team.prior.map(p=>escapeHTML(p.notice)).reverse().join(' ');
 const versions=team.prior.filter(p=>p.brief||p.reply).map(p=>
  '<details class="previousDraft"><summary>Previous '+(p.approved?'approved reply':'draft')+' · reference only</summary>'+
  '<b>Brief</b><p>'+escapeHTML(p.brief)+'</p><b>Reply</b><p>'+escapeHTML(p.reply)+'</p></details>').join('');
 return '<div class="'+(team.approved?'tripOk':'tripWarn')+'">'+changes+
  (team.approved||!trip.built?'':trip.built.sendable?' <b>Review the current request before approving.</b>':' <b>No '+(trip.ids.length===1?'visit':'visits')+' confirmed. Check with Sam.</b>')+versions+'</div>'
}
function teamQuestions(t=trip){
 if(!t.note)return '';
 const list=samQuestions(t).map(({text,current,outside,each})=>{
  const scope=[];
  if(outside.length)scope.push('Outside this trip · '+outside.join(', '));
  if(current.length)scope.push('Named in trip · '+current.join(', '));
  if(!current.length&&!outside.length&&t.ids.length===1)scope.push('Trip home · '+homes[t.ids[0]].addr);
  else if(!current.length&&!outside.length&&each)scope.push('Trip homes · '+t.ids.map(id=>homes[id].addr).join(', '));
  if(!scope.length||outside.length&&current.length||each&&(outside.length||current.length&&t.ids.length>1))scope.push('Verify which homes apply');
  return '<li>'+escapeHTML(text)+scope.map(label=>'<p>'+escapeHTML(label)+'</p>').join('')+'</li>'
 }).join('');
 const review=typeof tripQuestionReview==='function'?tripQuestionReview('team',t):'';
 return '<section class="teamQuestions" aria-labelledby="questionHeading"><b id="questionHeading">'+escapeHTML(renterName(t))+'’s original wording</b><ol>'+list+'</ol>'+review+'</section>'
}
function draftFields(draft,record={trip,team}){
 const {trip,team}=record;
 if(team.approved){
  // A stop can be confirmed after a reply was approved. Keep the original
  // approval intact, separately from the current list of tasks.
  const update=approvalUpdate(trip,team);
  const name=escapeHTML(renterName(trip)),original='<p>'+escapeHTML(team.reply)+'</p>';
  const current=update?'<b>Current brief · simulated update</b><p>'+escapeHTML(draft.brief)+'</p>'+
   '<details class="previousDraft"><summary>Brief at approval · reference only</summary><p>'+escapeHTML(team.brief)+'</p></details>':
   '<b>Brief</b><p>'+escapeHTML(team.brief)+'</p>';
  const reply=update?'<div id="signedReply" class="replyUpdate" tabindex="-1">'+
   '<b>Now · '+escapeHTML(update.summary)+'</b><p>Simulated update · '+escapeHTML(update.change)+'</p>'+
   '<details class="previousDraft originalReply"><summary>Original reply to '+name+' · before this update</summary>'+original+'</details></div>':
   '<b id="signedReply" tabindex="-1">Reply to '+name+' at approval</b>'+original;
  return '<div class="teamDraft">'+current+reply+'</div>'+
   '<p class="tripOk" id="teamApproved" tabindex="-1">Approved by '+escapeHTML(agentName(team.agent))+' at '+deskTime(team.approvedAt,currentClock().minutes)+'. Simulated reply only. Nothing was sent.</p>'
 }
 const edit=trip.claimed?' required':' readonly';
 return '<label>Brief<textarea id="teamBrief"'+edit+'>'+escapeHTML(team.dirty?team.brief:draft.brief)+'</textarea></label>'+
  '<label>Reply to '+escapeHTML(renterName(trip))+'<textarea id="teamReply"'+edit+'>'+escapeHTML(team.dirty?team.reply:draft.reply)+'</textarea></label>'
}
function teamTiming(t=trip){
 const quote=t.timeNote?'<div>'+escapeHTML(renterName(t))+' wrote <b>“'+escapeHTML(t.timeNote)+'”</b></div>':'';
 const win=t.built?.window;
 const windowLabel=t.firm===true?'Firm limits · earliest start to latest finish':'Proposed window';
 const date=win?'<div>'+windowLabel+' · '+escapeHTML(teamWhen(win))+' · Toronto time</div>':'';
 return quote||date?'<div class="teamTiming">'+quote+date+'</div>':''
}
// Keep the example customers outside the renter's editable trip book.
// Restore only decisions and human edits against the same example itinerary.
let examples=null,deskObserver=null;
function renterName(t){return t.profile?.name.split(' ')[0]||'Sam'}
function deskExamples(){
 if(!examples&&typeof exampleVisits==='function'){
  const clock=currentClock();
  examples=exampleVisits(clock.origin??clock.minutes);
  for(const record of examples)record.trip.profile=record.profile
 }
 return examples||[]
}
function exampleChanges(){
 return (examples||[]).filter(r=>r.changed).map(({trip,team})=>({
  id:trip.requestId,schedule:trip.schedule,trip:selectFields(trip,['history','confirmed','claimed']),
  team:selectFields(team,deskFields)
 }))
}
function restoreExamples(rows){
 examples=null;
 if(!Array.isArray(rows)||!rows.length)return;
 for(const record of deskExamples()){
  const item=rows.find(r=>r?.id===record.profile.id);
  if(!item?.trip||!item.team||!record.trip.submission||item.schedule!==record.trip.schedule)continue;
  const t={...record.trip,...selectFields(item.trip,['history','confirmed','claimed'])};
  const q={...record.team,...selectFields(item.team,deskFields)};
  if(validVisit({trip:t,team:q},homes)){
   Object.assign(record,{trip:t,team:q,changed:true})
  }
 }
}
// The queue reads the specific submitted record, never the live renter draft.
function deskRecord(id=team.selected){
 if(id!=='sam'&&!/^r\d+$/.test(id))return deskExamples().find(r=>r.profile.id===id&&r.trip.built);
 const record=id==='sam'?(typeof activeVisit==='function'?activeVisit():{trip,team}):
  typeof allVisits==='function'?allVisits().slice(1).find(r=>r.trip.requestId===id):null;
 return record?.trip.sent&&!record.trip.ownAgent?record:null
}
function deskRow(record,id){
 const t=record.trip;
 return {...samClockRow(record),progress:visitProgress(t),id,name:record.profile?.name||(t.requestId?'Sam · #'+t.requestId.slice(1):'Sam'),
  kind:'Rent',mode:t.mode,homes:t.ids.length,flags:samFlags(t),mock:true,
  area:record.profile?.area||(t.splitIndex?'Trip '+t.splitIndex+' of 2 · ':'')+(t.window?.date?tripDayLabel(t.window.date):'Toronto'),
  first:homes[t.submission?.stops[0]?.id??t.ids[0]]?.addr}
}
function submittedButton(t){
 return typeof validPlanSnapshot==='function'&&validPlanSnapshot(t.submission,t)?
  btn('teamPlan:'+t.requestId,'Enlarge map and stops','outline teamPlan'):
  '<p class="tripMeta">Plan unavailable · No submitted map for this request.</p>'
}
function deskConfirmationButton(){
 const record=deskRecord(),t=record?.trip;
 if(!t||record.draft||t.cancelled||!t.built?.sendable||!t.built.stops.some(st=>!t.confirmed.includes(st.id)))return '';
 return btn(team.selected==='sam'?'tripConfirm':'deskConfirm:'+t.requestId,'Listing agent confirms a stop','option')
}
function deskItinerary(t,name,draft,travel){
 const open=submittedButton(t);
 if(typeof planMapContent==='function'&&validPlanSnapshot(t.submission,t)){
  return '<section class="deskPlan" aria-label="Submitted plan for '+escapeHTML(name)+'">'+
   planMapContent(t.submission,t,name,true)+open+'</section>'
 }
 // A missing snapshot must never fall through to the renter's current map.
 const pending=t.built||!t.ids.length?'Request changed. '+name+' needs to review the trip.':t.ids.length===1?'Checking visit time…':'Checking travel times…';
 const stops=draft?.manual?'<li>Review with '+name+' · No itinerary confirmed</li>':draft?t.built.stops.map(stop=>'<li><b>'+formatMinutes(stop.arrive)+'</b> '+escapeHTML(homes[stop.id].addr)+'<span>'+escapeHTML(stopState(stop.id,t.confirmed))+'</span></li>').join(''):travel?'':'<li>'+pending+'</li>';
 return open+'<ol class="teamStops">'+stops+'</ol>'
}
function samDetail(now,record=deskRecord('sam'),row){
 if(!record)return '<p>Sam has no pending request.</p>';
 const {trip,team}=record;
 row??=deskRow(record,'sam');
 const name=renterName(trip);
 const title=record.profile?.name||'Sam’s trip'+(trip.requestId?' · '+recordTitle(trip):'');
 const heading='<h3 tabindex="-1">'+escapeHTML(title)+'</h3>';
 const history=typeof tripHistory==='function'?tripHistory(trip):'';
 const editing=trip.revising||record.draft;
 const draft=editing?null:samDraft(trip);
 const stage=!editing&&team.approved&&row.progress;
 const banner=stage?visitBanner(trip,team,stage,true)+
  (stage.complete&&row.id==='sam'?btn('deskStatus','View renter status','outline statusReturn'):''):'';
 const owner=trip.cancelled?'Cancelled':stage?.complete?'Confirmed itinerary':team.approved?'Reply approved':row.claimed?'Claimed by '+agentName(row.agent):'Unclaimed';
 const travel=row.id==='sam'&&trip.ids.length>1&&typeof tripTravelNotice==='function'?tripTravelNotice():'';
 const activity='<div class="teamActivity">'+requestActivity(row,now)+'</div>';
 const action=!draft?'':!trip.claimed?btn('teamClaim','Claim','primary'):
  team.approved?btn('deskReply','See reply','outline'):btn('deskReply',questionPending(trip)?'Check question':'Go to reply','primary');
 const lead='<div class="teamLead"><div>'+heading+'<p class="tripMeta">'+owner+' · '+tripModes[row.mode].name+' · '+row.homes+' home'+(row.homes===1?'':'s')+'</p></div>'+action+'</div>';
 const plan=(stage?.complete?'<details class="originalWindow"><summary>Original availability</summary>'+teamTiming(trip)+'</details>':teamTiming(trip))+travel+deskItinerary(trip,name,draft,travel);
 if(trip.cancelled)return lead+activity+'<p class="tripWarn">Cancelled · mock request closed. No further action. Nothing was sent.</p>'+history+(trip.submission?plan:'');
 if(editing)return lead+activity+'<p class="tripWarn">Sam is editing this request. The map shows the submitted plan. Finish or discard the draft before review. Nothing was sent.</p>'+btn(row.id==='sam'?'team':'deskEdit:'+trip.requestId,'Return to edit','outline')+history+plan;
 const approve=draft&&canApprove({claimed:trip.claimed,approved:team.approved,blocked:teamBlocked(trip)})?btn('teamApprove','Approve','primary'):'';
 const label=draft&&!team.approved?'<p class="sigmai">'+escapeHTML(draft.label)+' · Simulated</p>':'';
 const next=team.approved?'':trip.claimed?'Review the questions, then edit the draft before approval.':'Claim to review and edit the simulated reply.';
 const finish=stage&&!stage.complete?btn('deskProgress','Review confirmations','primary'):'';
 const end=approve?'<div class="teamApprove"><span>Simulated reply only. Approval does not change visit status.'+(row.progress&&!row.progress.complete?' Next, confirm visit times.':'')+'</span>'+approve+'</div>':
  team.approved?'<div class="teamApprove">'+finish+(row.id==='sam'?btn('deskStatus','View renter status',finish?'outline':'primary'):btn('teamBack','Back to queue','outline'))+'</div>':'';
 const prior=revisions(record);
 const changes=prior&&stage?.complete?'<details class="originalWindow"><summary>Earlier changes</summary>'+prior+'</details>':prior;
 return lead+banner+activity+(draft&&next?'<p class="deskHint">'+next+'</p>':'')+changes+plan+history+
  teamQuestions(trip)+(draft?'<section class="deskReview"><div class="between"><h4>'+(team.approved?'Approved reply':'Agent review')+'</h4>'+btn('deskTop','Back to plan','link')+'</div>'+label+draftFields(draft,record)+end+'</section>':'')
}
function otherDetail(row){
 return '<h3 tabindex="-1">'+escapeHTML(row.name)+'</h3><div class="teamActivity">'+requestActivity(row,currentClock().minutes)+'</div>'+
  '<p>Sample request · Plan unavailable. The submitted stops could not be verified. Choose another request.</p>'
}
function teamHTML(){
 const clock=currentClock(),now=clock.minutes;
 syncTeamClock();
 const rows=sortQueue(team.requests.map(r=>{
  const record=deskRecord(r.id);
  return record?deskRow(record,r.id):r
 }).concat(typeof allVisits==='function'?allVisits().slice(1).filter(r=>r.trip.sent&&!r.trip.ownAgent).map(r=>deskRow(r,r.trip.requestId)):[]));
 const current=rows.findIndex(r=>r.id==='sam');
 if(current>0)rows.unshift(...rows.splice(current,1));
 const selected=rows.find(r=>r.id===team.selected)||rows.find(r=>r.id==='sam')||rows.find(r=>!r.claimed&&!r.cancelled)||rows[0];
 if(selected)team.selected=selected.id;
 const record=deskRecord();
 const detail=record?samDetail(now,record,selected):selected?otherDetail(selected):'<p>No requests.</p>';
 const bar='<div class="teamBar"><div><h2>Agent workspace</h2><small>Simulation · Nothing sent or booked</small></div><span class="teamClock">'+mockClock(clock)+'</span>'+btn('team','‹ Back to renter','outline')+'</div>';
 return bar+'<div class="teamLayout"><section class="teamQueue"><h3>Viewing requests <small>'+rows.length+' simulated</small></h3>'+
  '<div class="teamRows" role="group" aria-label="Select a request">'+rows.map(row=>queueRow(row,now)).join('')+'</div></section>'+
  '<section class="teamDetail" aria-label="Request details">'+btn('teamBack','‹ Back to queue','teamBack link')+detail+'</section></div>'
}
function attachDeskMap(screen){
 deskObserver?.disconnect();deskObserver=null;
 const surface=screen.querySelector('.deskPlan .savedSurface'),snap=deskRecord()?.trip.submission;
 if(!surface||!snap)return;
 const paint=()=>{if(surface.isConnected)drawPlanMap(surface,snap)};
 deskObserver=new ResizeObserver(paint);deskObserver.observe(surface);
 paint()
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
 const jump=(selector==='.teamDetail h3'||selector==='#visitStatus')&&typeof window!=='undefined'&&window.innerWidth<=800;
 if(jump){
  const screen=document.querySelector('#teamScreen');
  screen.scrollTop+=el.closest('.teamDetail').getBoundingClientRect().top-screen.getBoundingClientRect().top
 }else if(el.matches('textarea'))el.closest('label').scrollIntoView({block:'start',inline:'nearest'});
 else el.scrollIntoView({block:selector==='#signedReply'?'start':'nearest',inline:'nearest'})
}
function paintTeam(){
 if(typeof document==='undefined')return;
 document.body.classList.toggle('teamOn',team.open);
 const switchBtn=document.querySelector('#teamSwitch');
 if(switchBtn)switchBtn.setAttribute('aria-pressed',team.open?'true':'false');
 document.querySelector('#renterSwitch')?.setAttribute('aria-pressed',String(!team.open));
 const opened=team.open&&!teamWasOpen,closed=!team.open&&teamWasOpen;
 teamWasOpen=team.open;
 let screen=document.querySelector('#teamScreen');
 if(!team.open){
  deskObserver?.disconnect();deskObserver=null;
  screen?.remove();teamMarkup='';
  if(closed)switchBtn?.focus({preventScroll:true});
  return
 }
 ensureQueue();
 const html=teamHTML();
 if(!screen){
  screen=document.createElement('section');
  screen.id='teamScreen';screen.setAttribute('aria-label','Agent workspace');
  document.querySelector('main').append(screen);
  screen.addEventListener('focusin',e=>{
   if(e.target.matches('textarea'))e.target.closest('label').scrollIntoView({block:'start',inline:'nearest'})
  })
 }
 if(teamMarkup!==html){
  // Background layer updates should not interrupt an agent typing.
  const active=screen.contains(document.activeElement)?document.activeElement:null;
  const selection=active?.tagName==='TEXTAREA'?[active.id,active.selectionStart,active.selectionEnd]:null;
  const action=active?.dataset.act;
  const previous=screen.querySelector('.teamRow.on')?.dataset.act;
  const top=screen.querySelector('.teamDetail')?.scrollTop||0,scroll=screen.querySelector('.teamRows')?.scrollTop||0;
  screen.innerHTML=html;teamMarkup=html;
  attachDeskMap(screen);
  if(previous==='teamSelect:'+team.selected)screen.querySelector('.teamDetail').scrollTop=top;
  screen.querySelector('.teamRows').scrollTop=scroll;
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
function teamAction(a,b,c,el){
 if(a==='deskProgress'){
  focusTeam('#visitStatus');return true
 }
 if(a==='deskTop'){
  document.querySelector('.teamDetail').scrollTop=0;focusTeam('.teamDetail h3');return true
 }
 if(a==='deskReply'){
  const record=deskRecord();
  const original=document.querySelector('#teamScreen .originalReply');
  if(original)original.open=true;
  if(record)focusTeam(record.team.approved?'#signedReply':questionPending(record.trip)?'[data-act="tripRetainTeam"]':'#teamReply');
  return true
 }
 if(a==='deskStatus'&&team.open&&team.selected==='sam'){
  team.open=false;setBrowse(false);openPlanner();render();
  document.querySelector('.tripPanel h2')?.focus({preventScroll:true});return true
 }
 if(a==='reviewRequest'||a==='team'||a==='renter'||a==='map'&&team.open){
  const review=a==='reviewRequest';
  if(review&&(!trip.sent||trip.ownAgent))return true;
  const opening=review||a==='team'&&(el?.id==='teamSwitch'||!team.open);
  if(opening===team.open){
   if(opening){
    if(window.innerWidth<=800)document.querySelector('#teamScreen').scrollTop=0;
    focusTeam('.teamRow.on')
   }
   return true
  }
  team.open=opening;
  if(team.open){
   ensureQueue();
   if(review)team.selected='sam'
  }
  render();
  if(review)focusTeam(team.approved&&visitProgress(trip)?'#visitStatus':'.teamDetail h3');
  return true
 }
 if(a==='teamBack'){
  if(window.innerWidth<=800)document.querySelector('#teamScreen').scrollTop=0;
  focusTeam('.teamRow.on');return true
 }
 if(a==='teamSelect'){
  team.selected=b;render();
  const box=document.querySelector('#teamScreen .teamDetail');
  if(box)box.scrollTop=0;
  focusTeam('.teamDetail h3');return true
 }
 if(a==='deskEdit'){
  const record=deskRecord();
  if(team.open&&record?.draft&&record.trip.requestId===b){team.open=false;setBrowse(false);switchVisit(b)}
  return true
 }
 if(a==='teamPlan'){
  const t=deskRecord()?.trip;
  if(team.open&&t?.requestId===b&&t.submission)showPlanMap(t.submission,t,t.profile?.name||'Sam · '+recordTitle(t));
  return true
 }
 if(a==='confirmVisits'||a==='confirmNextVisit'){
  const record=deskRecord(),t=record?.trip;
  if(!team.open||!t||t.requestId!==b||record.draft||!t.claimed||!record.team.approved||teamBlocked(t))return true;
  const stage=visitProgress(t);
  if(!stage||stage.complete)return true;
  const stops=a==='confirmVisits'?stage.pending:stage.pending.slice(0,1);
  for(const st of stops){
   t.confirmed.push(st.id);
   teamEvent('Mock confirmation · '+tripDayLabel(t.window.date)+' · '+homes[st.id].addr+' · '+formatMinutes(st.arrive),t)
  }
  if(record.profile)record.changed=true;
  render();focusTeam('#visitStatus');
  announce((stops.length===stage.pending.length?stage.title:homes[stops[0].id].addr+' confirmed')+' in the simulation. Nothing was sent or booked.');
  return true
 }
 if(a==='deskConfirm'){
  closeDemo();
  const record=deskRecord(),t=record?.trip;
  if(!team.open||!t||t.requestId!==b||record.draft||t.cancelled||!t.built?.sendable)return true;
  const next=confirmStop(t.built.order,t.confirmed);
  if(next.length===t.confirmed.length)return true;
  if(record.profile)record.changed=true;
  t.confirmed=next;
  const st=t.built.stops.find(st=>st.id===next.at(-1));
  teamEvent('Mock confirmation · '+tripDayLabel(t.window.date)+' · '+homes[st.id].addr+' · '+formatMinutes(st.arrive),t);
  confirmationChanged(record.team);render();announce('Mock stop confirmation saved.');return true
 }
 if(a==='tripRetainTeam'&&team.selected!=='sam'){
  const record=deskRecord(),t=record?.trip;
  if(t&&!record.draft&&!t.cancelled&&questionPending(t)){
   t.kept=reviewKey(t);tripRecord('Agent kept a question about a removed home: '+t.note,t);
   resetTeamDraft(record);render()
  }
  return true
 }
 if(a==='teamClaim'){
  const record=deskRecord();
  if(!record||record.draft)return true;
  const {trip,team}=record;
  if(trip.claimed||!samDraft(trip))return true;
  syncTeamClock();
  trip.claimed=true;
  if(record.profile)record.changed=true;
  team.agent='maya';
  teamEvent(agentName(team.agent)+' claimed the request.',trip);
  syncTeamClock();render();
  const pending=questionPending(trip);
  focusTeam(pending?'[data-act="tripRetainTeam"]':'#teamBrief');
  announce('Claimed by '+agentName(team.agent)+(pending?'. Review the question about the removed home.':'. Review the brief and reply.'));return true
 }
 if(a==='teamApprove'){
  syncTeamClock();
  const record=deskRecord();
  if(!record||record.draft)return true;
  const {trip,team}=record;
  const draft=samDraft(trip);
  if(!draft||!canApprove({claimed:trip.claimed,approved:team.approved,blocked:teamBlocked(trip)}))return true;
  const brief=document.querySelector('#teamBrief')?.value??(team.dirty?team.brief:draft.brief);
  const reply=document.querySelector('#teamReply')?.value??(team.dirty?team.reply:draft.reply);
  if(!brief.trim()||!reply.trim()){
   focusTeam(!brief.trim()?'#teamBrief':'#teamReply');
   toast('Complete both the brief and reply before approving.');return true
  }
  if(record.profile)record.changed=true;
  team.brief=brief;team.reply=reply;
  team.dirty=true;team.approved=true;team.approvedAt=currentClock().minutes;
  team.firstReplyAt??=team.approvedAt;team.confirmedAtApproval=trip.confirmed.length;
  teamEvent(agentName(team.agent)+' approved a simulated reply. Visit confirmation'+(trip.ids.length===1?'':'s')+' unchanged.',trip);
  syncTeamClock();render();
  const stage=visitProgress(trip);
  focusTeam(stage?'#visitStatus':'#teamApproved');
  announce('Reply approved. Nothing was sent.'+(stage&&!stage.complete?' Next, simulate visit confirmations.':''));return true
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
  const record=deskRecord();
  if(!record||record.draft||!record.trip.claimed||record.team.approved)return;
  const {team}=record;
  if(record.profile)record.changed=true;
  if(!team.dirty){const draft=samDraft(record.trip);team.brief=draft?.brief||'';team.reply=draft?.reply||'';team.dirty=true}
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
