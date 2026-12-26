'use strict';
const teamAgents=[
 {id:'maya',name:'Maya Chen',area:'Yonge–Eglinton'},
 {id:'leo',name:'Leo Park',area:'Yonge–Eglinton'}
];
const teamToday={mock:true,median:'18 min',within:'7 of 9',merged:'3 homes, 1 request'};
const team={open:false,selected:'sam',requests:[],dirty:false,brief:'',reply:'',approved:false,agent:'',prior:[],approvedAt:null,firstReplyAt:null};
let teamMarkup='',teamWasOpen=false;
function timeLeft(row,now){return replyPromise(row.sentAt).deadline-now}
function sortQueue(rows,now){
 return rows.slice().sort((a,b)=>timeLeft(a,now)-timeLeft(b,now)||String(a.id).localeCompare(String(b.id)))
}
function passRequest(row,now,agents){
 const cover=(agents||teamAgents).filter(a=>a.area===row.area);
 const overdue=timeLeft(row,now)<=0&&!row.approved&&row.firstReplyAt==null;
 if(row.claimed||!overdue||cover.length<2)return {passed:false,log:'',agent:row.agent||'',overdue};
 const next=cover[1];
 const why=replyPromise(row.sentAt).afterHours?'No claim by the morning deadline.':'No claim in 30 minutes.';
 return {passed:true,overdue:true,agent:next.id,log:why+' Passed to '+next.name+', who covers '+next.area+'.'}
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
  return 'First reply '+deskTime(row.firstReplyAt,now)+(late?' · late':' · on time')
 }
 if(left<0)return 'Reply overdue by '+(-left)+' min · due '+due;
 if(!left)return 'Reply due now · '+due;
 return 'Reply due by '+due+(left<=30?' · '+left+' min left':replyPromise(now).afterHours?' · desk opens at 8 am':' · desk hours 8 am–9 pm')
}
function replyStatus(){
 syncTeamClock();
 const clock=currentClock(),now=clock.minutes;
 const who=escapeHTML(agentName(team.agent||trip.passedTo));
 const label='<p class="tripMeta">'+mockClock(clock)+' · Nothing was sent.</p>';
 if(trip.ownAgent)return '<p class="tripOk"><b>Mock request for your agent</b><br>Your agent will check the times. The team reply promise does not apply.</p>'+label;
 const owner=trip.claimed?who+' claimed your trip.':trip.passed?'No reply yet. Passed to '+who+'.':'Waiting for an agent to claim your trip.';
 const times=replyDue({sentAt:trip.sentAt,firstReplyAt:team.firstReplyAt},now);
 const pending=owner+(team.prior.length?' The revised trip needs a fresh review.':'');
 const status=team.approved?'<div class="tripOk"><b>Simulated reply · approved by '+who+'</b><p class="mockReply">'+escapeHTML(team.reply)+'</p></div>':
  '<p class="'+(team.firstReplyAt==null&&now>=replyPromise(trip.sentAt).deadline?'tripWarn':'tripOk')+'"><b>'+pending+'</b></p>';
 const hours=team.firstReplyAt==null?'<br>30 minutes during desk hours, 8 am–9 pm.':'';
 return status+'<p class="tripMeta">'+times+hours+'</p>'+label
}
function canApprove(state){return !!(state&&state.claimed&&!state.approved)}
function seedQueue(now,opts={}){
 const rows=[
  {id:'chris',name:'Chris Adeyemi',area:'Mount Pleasant',kind:'Rent',mode:'driving',homes:4,flags:['Occupied'],sentAt:now-28},
  {id:'jordan',name:'Jordan Hale',area:'Leaside',kind:'Buy',mode:'walking',homes:2,flags:[],sentAt:now-20},
  {id:'priya',name:'Priya Shah',area:'Davisville',kind:'Rent',mode:'cycling',homes:1,flags:['Question'],sentAt:now-2},
  {id:'nina',name:'Nina Brooks',area:'Lawrence Park',kind:'Buy',mode:'walking',homes:2,flags:[],sentAt:now-1}
 ];
 if(opts.samSentAgo!=null)rows.push({id:'sam',name:'Sam',area:'Yonge–Eglinton',kind:'Rent',mode:opts.mode||'walking',homes:opts.homes||3,flags:opts.flags||['Occupied','Question'],sentAt:now-opts.samSentAgo,live:true});
 return rows
}
function draftBrief({name,when,stops,note,mode='walking',timing='',mock=false}){
 const transport={
  walking:['Walk between homes.','We’ll walk between homes.'],
  cycling:['Sam bikes. Allow 2 min to lock up at each home.','We’ll bike between homes, with 2 min to lock up at each stop.'],
  driving:['Sam drives their own car. Meet at each home and allow 5 min to park.','We’ll each drive our own car and meet at each home, with 5 min to park.']
 }[mode];
 const lines=(stops||[]).map((s,i)=>(i+1)+'. '+s.addr+(s.time?' at '+s.time:'')+(s.occupied?' (occupied)':''));
 const checks=[];
 if((stops||[]).some(s=>s.occupied&&!s.confirmed))checks.push('The listing agent confirms the occupied home with the tenant.');
 const done=(stops||[]).filter(s=>s.confirmed);
 if(done.length)checks.push('Confirmed: '+done.map(s=>s.addr).join(', ')+'.');
 checks.push('Ask each listing agent for the time.');
 const brief=[
  name+' is renting and walks to work near Yonge–Eglinton. Moves 1 Feb.',
  'When: '+when+'.'+(timing?' Sam wrote “'+timing+'”.':''),
  transport[0]+(mock?' Mock travel times.':''),
  'Homes, in order: '+lines.join(' '),
  note?(noteForAgent(note)?'Question for the agent · ':'Sam’s note · ')+note:'No question from Sam.',
  'Needs checking: '+checks.join(' ')
 ].join('\n');
 const homes=(stops||[]).map(s=>s.addr).filter(Boolean).join(', ');
 const ask=note&&noteForAgent(note)?(/\bdogs?\b/i.test(note)?" I'll check with the listing agent about your dog and get back to you.":" I'll check with the listing agent and get back to you: "+note):'';
 const preference=timing?' I’ll ask about your preference of “'+timing+'”.':'';
 const reply='Hi '+name+', I have your viewing trip for '+when+'.'+preference+' '+transport[1]+' Homes in order: '+homes+'.'+ask;
 return {brief,reply,label:'Drafted by SigmaAI · an agent approves'}
}
function samFlags(){
 return [trip.ids.some(id=>homes[id]?.occupied)?'Occupied':'',trip.forAgent&&trip.note?'Question':''].filter(Boolean)
}
function syncTeamClock(){
 if(typeof trip==='undefined'||!trip.sent||trip.ownAgent)return;
 const now=currentClock().minutes;
 if(trip.sentAt==null)trip.sentAt=now;
 if(!trip.claimed&&!trip.passed&&team.firstReplyAt==null){
  const result=passRequest({area:'Yonge–Eglinton',sentAt:trip.sentAt,claimed:false},now,teamAgents);
  if(result.passed){trip.passed=true;trip.passLog=result.log;trip.passedTo=result.agent}
 }
 if(!team.requests.length)return;
 let row=team.requests.find(r=>r.id==='sam');
 if(!row){
  row={id:'sam',name:'Sam',area:'Yonge–Eglinton',kind:'Rent',homes:trip.ids.length,flags:samFlags(),sentAt:trip.sentAt,live:true};
  team.requests.push(row);team.selected='sam'
 }
 row.mode=trip.mode;row.approved=team.approved;row.firstReplyAt=team.firstReplyAt;row.sentAt=trip.sentAt;row.homes=trip.ids.length;row.flags=samFlags();row.claimed=!!trip.claimed;row.passed=!!trip.passed;row.log=trip.passLog||'';row.agent=team.agent||trip.passedTo||''
}
function ensureQueue(){
 if(!team.requests.length){
  const now=currentClock().minutes;
  team.requests=trip.sent&&!trip.ownAgent&&trip.sentAt!=null?seedQueue(now,{samSentAgo:now-trip.sentAt,homes:trip.ids.length,flags:samFlags()}):seedQueue(now)
 }
 syncTeamClock()
}
function resetTeamDraft(){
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
 Object.assign(team,{dirty:false,brief:'',reply:'',approved:false,approvedAt:null,selected:'sam'})
}
function resetTeam(){
 Object.assign(team,{open:false,selected:'sam',requests:[],dirty:false,brief:'',reply:'',approved:false,agent:'',prior:[],approvedAt:null,firstReplyAt:null});
 teamMarkup='';teamWasOpen=false;
 if(typeof document==='undefined')return;
 document.body.classList.remove('teamOn');
 document.querySelector('#teamScreen')?.remove()
}
function agentName(id){return teamAgents.find(a=>a.id===id)?.name||''}
function samDraft(){
 const plan=trip.built;
 if(!plan||!trip.ids.length)return null;
 if(!plan.sendable){
  if(!trip.sent)return null;
  // A person can acknowledge a problem without approving invalid times.
  const places=trip.ids.map(id=>homes[id].addr).join(', ');
  return {manual:true,label:'Agent review needed · Draft reply only',
   brief:['Sam’s revised '+tripModes[trip.mode].name+' trip needs a new plan. No times confirmed.',places,
    'Requested window · '+(trip.timeNote||plan.window.label),trip.note?'Sam’s note · '+trip.note:'','Check other options with Sam before arranging visits.'].filter(Boolean).join('\n'),
   reply:'Hi Sam, the changed trip no longer works as planned. I’ll check other options with you before arranging any visits.'}
 }
 return draftBrief({
  name:'Sam',when:plan.window.label,mode:plan.mode,mock:plan.mock,timing:trip.timeNote,
  stops:plan.stops.map(stop=>({addr:homes[stop.id].addr,time:formatMinutes(stop.arrive),occupied:!!homes[stop.id].occupied,confirmed:trip.confirmed.includes(stop.id)})),
  note:trip.note
 })
}
function decorate(row,now){
 if(row.id==='sam')return {...row,passed:!!trip.passed,log:trip.passLog||''};
 const result=passRequest(row,now,teamAgents);
 return {...row,passed:result.passed,log:result.log||''}
}
function queueRow(row,now){
 const on=team.selected===row.id;
 const mode='<span class="teamMode">'+tripModes[row.mode||'walking'].name+'</span>';
 const flags=(row.flags||[]).map(flag=>'<span class="teamFlag">'+escapeHTML(flag)+'</span>').join('');
 const owner=row.claimed?agentName(row.agent):row.passed?'Passed to '+agentName(row.agent):'Unclaimed';
 const timing=row.approved?'Approved':row.firstReplyAt!=null?'Review change':leftLabel(row,now);
 const status=timeLeft(row,now)<=0&&row.firstReplyAt==null?' due':'';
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
  (team.approved?'':trip.built?.sendable?' <b>Check the new times before approving.</b>':' <b>No visits confirmed. Check with Sam.</b>')+versions+'</div>'
}
function draftFields(brief,reply){
 if(team.approved)return '<div class="teamDraft"><b>Brief</b><p>'+escapeHTML(brief)+'</p><b>Reply to Sam</b><p>'+escapeHTML(reply)+'</p></div>'+
  '<p class="tripOk" id="teamApproved" tabindex="-1">Approved by '+escapeHTML(agentName(team.agent))+' at '+deskTime(team.approvedAt,currentClock().minutes)+'. Simulated reply only. Nothing was sent.</p>';
 return '<label>Brief<textarea id="teamBrief" required>'+escapeHTML(brief)+'</textarea></label>'+
  '<label>Reply to Sam<textarea id="teamReply" required>'+escapeHTML(reply)+'</textarea></label>'
}
function samDetail(now){
 syncTeamClock();
 const row=team.requests.find(r=>r.id==='sam');
 if(!row)return '<p>Sam has no pending request.</p>';
 const draft=samDraft();
 const who=agentName(team.agent||trip.passedTo);
 const log=row.passed&&row.log?'<p class="tripWarn">'+escapeHTML(row.log)+'</p>':'';
 const owner=row.claimed?'Claimed by '+who:row.passed?'With '+who:'Unclaimed';
 const pending=trip.built||!trip.ids.length?'Request changed. Sam needs to review the trip.':'Checking travel times…';
 const stops=draft?.manual?'<li>Review with Sam · No itinerary confirmed</li>':draft?trip.built.stops.map(stop=>'<li><b>'+formatMinutes(stop.arrive)+'</b> '+escapeHTML(homes[stop.id].addr)+'<span>'+escapeHTML(stopState(stop.id,trip.confirmed))+'</span></li>').join(''):'<li>'+pending+'</li>';
 const fields=draft?draftFields(team.dirty?team.brief:draft.brief,team.dirty?team.reply:draft.reply):'';
 const claim=trip.claimed||!draft?'':btn('teamClaim','Claim','primary');
 const approve=draft&&canApprove({claimed:trip.claimed,approved:team.approved})?btn('teamApprove','Approve','primary'):'';
 const label=draft?'<p class="sigmai">'+escapeHTML(draft.label)+' · Simulated</p>':'';
 const due=row.firstReplyAt==null&&timeLeft(row,now)<=0;
 return '<div class="teamLead"><div><h3 tabindex="-1">Sam’s trip</h3><p class="tripMeta">'+owner+' · '+tripModes[row.mode].name+' · '+row.homes+' home'+(row.homes===1?'':'s')+'</p></div>'+claim+'</div>'+
  '<div class="teamDeadline'+(due?' due':'')+'">'+replyDue(row,now)+(due&&row.claimed?' · Reply needed':'')+'</div>'+log+revisions()+
  '<ol class="teamStops">'+stops+'</ol>'+label+fields+(approve?'<div class="teamApprove">'+approve+'</div>':'')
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
 const detail=selected?.id==='sam'?samDetail(now):selected?otherDetail(selected):'<p>No requests.</p>';
 const bar='<div class="teamBar"><h2>Team view</h2><span class="teamClock">'+mockClock(clock)+'</span>'+btn('team','Back to map','outline')+'</div>';
 const today='<div class="teamToday"><b>Today · Mock</b><span><b>'+teamToday.median+'</b> median to first action</span>'+
  '<span><b>'+teamToday.within+'</b> replies on time</span><span>'+teamToday.merged+'</span></div>';
 return bar+today+'<div class="teamLayout"><section class="teamQueue"><h3>Request queue <small>Mock · '+rows.length+' requests</small></h3>'+
  '<div class="teamRows" role="group" aria-label="Requests by reply deadline">'+rows.map(row=>queueRow(row,now)).join('')+'</div></section>'+
  '<section class="teamDetail" aria-label="Request details">'+detail+'</section></div>'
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
 el.scrollIntoView({block:'nearest',inline:'nearest'})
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
 if(a==='teamSelect'){
  team.selected=b;render();focusTeam('.teamDetail h3');return true
 }
 if(a==='teamClaim'){
  if(team.selected!=='sam'||trip.claimed||!trip.sent||trip.ownAgent||!samDraft())return true;
  syncTeamClock();
  trip.claimed=true;
  team.agent=trip.passed?(trip.passedTo||'leo'):'maya';
  syncTeamClock();render();focusTeam('#teamBrief');
  announce('Claimed by '+agentName(team.agent)+'. Review the brief and reply.');return true
 }
 if(a==='teamApprove'){
  const draft=samDraft();
  if(!draft||team.selected!=='sam'||!canApprove({claimed:trip.claimed,approved:team.approved}))return true;
  const brief=document.querySelector('#teamBrief')?.value??(team.dirty?team.brief:draft.brief);
  const reply=document.querySelector('#teamReply')?.value??(team.dirty?team.reply:draft.reply);
  if(!brief.trim()||!reply.trim()){
   focusTeam(!brief.trim()?'#teamBrief':'#teamReply');
   toast('Complete both the brief and reply before approving.');return true
  }
  team.brief=brief;team.reply=reply;
  team.dirty=true;team.approved=true;team.approvedAt=currentClock().minutes;
  team.firstReplyAt??=team.approvedAt;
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
