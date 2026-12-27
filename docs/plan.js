'use strict';
// Viewing-trip rules. No map, no network and no clock of its own.
const viewingMinutes=20;
// The original 15/2/7 trio left #15 isolated at 24 min. #603 bridges
// that gap and keeps the occupied stop just over the evening limit.
const tripHomes={seed:[15,603,7],fourth:393,far:378,offer:2,occupied:7,leased:15};
const tripLimit=20;
const tripModes={
 walking:{name:'Walk',leg:'walk',stop:0,label:'Walking estimate',hint:''},
 cycling:{name:'Bike',leg:'bike',stop:2,label:'Cycling estimate',hint:'We add 2 minutes at each home to lock up.'},
 driving:{name:'Drive',leg:'drive',stop:5,label:'Driving estimate · no traffic',hint:'You and your agent each bring a car. We add 5 minutes at each home to park.'}
};
const tripWindows={
 sat:{id:'sat',label:'Sat 10 am to noon',day:'Saturday',start:10*60,end:12*60},
 sun:{id:'sun',label:'Sun 1 to 4 pm',day:'Sunday',start:13*60,end:16*60},
 eve:{id:'eve',label:'Weekday 6:30 to 8:30 pm',day:'Weekday',start:18*60+30,end:20*60+30}
};
const tripClocks={
 demo:{minutes:14*60+10,label:'Thursday 2:10 pm'},
 late:{minutes:21*60+40,label:'Thursday 9:40 pm'}
};
const showOpen=8*60,showClose=20*60,deskOpen=8*60,deskClose=21*60;
function formatMinutes(mins){
 const day=Math.floor(mins/1440);
 const m=((mins%1440)+1440)%1440;
 let h=Math.floor(m/60),min=m%60;
 const ap=h>=12?'pm':'am';
 h=h%12||12;
 return (day>0?'next day ':'')+h+':'+String(min).padStart(2,'0')+' '+ap
}
function overText(n){return n+' minute'+(n===1?'':'s')+' over'}
function mockMinutes(a,b){
 const metres=Math.hypot(a.x-b.x,a.y-b.y)*.8635;
 const distance=Math.ceil(metres*1.2/10)*10;
 return Math.max(1,Math.ceil(distance*60/4800))
}
// This is a small, deliberate whitelist. An unsupported alternative,
// negation or extra time must never turn into a different appointment.
function readWhen(text){
 const parts=String(text||'').toLowerCase()
  .replace(/([ap])\.m\.?/g,'$1m').replace(/[–—-]/g,' to ')
  .replace(/[,.!?]/g,' ').replace(/\s+/g,' ').trim().split(/\bor\b/);
 const unsupported={ok:false,line:"SigmaAI couldn't read that. Try another time or choose one above."};
 const ids=[];
 for(const raw of parts){
  const part=raw.trim().replace(/^on /,'').replace(/(\d)(am|pm)\b/g,'$1 $2');
  let id;
  if(/^sat(?:urday)?(?: morning| before noon| 10(?::00)? am to (?:noon|12(?::00)? pm))?$/.test(part))id='sat';
  else if(/^sun(?:day)?(?: afternoon| 1(?::00)?(?: pm)? to 4(?::00)? pm)?$/.test(part))id='sun';
  else if(/^(?:(?:weekdays?|mon(?:day)?|tue(?:sday)?|wed(?:nesday)?|thu(?:rsday)?|fri(?:day)?) )?(?:after work|evening|6:30(?: pm)? to 8:30 pm)$/.test(part))id='eve';
  else return unsupported;
  if(!ids.includes(id))ids.push(id)
 }
 const [id,...also]=ids;
 const line='Read as '+tripWindows[id].label+'.'+(also.length?' Also matches '+also.map(i=>tripWindows[i].label).join(', ')+'.':'');
 return {ok:true,id,also,line}
}
function noteForAgent(text){
 const t=String(text||'').trim().toLowerCase();
 return !!t&&/\?|dog|pet|parking|accessib|wheelchair|stair|elevator/.test(t)
}
// Derive one absolute deadline from submission, never from a later claim,
// refresh or clock skip. The 30 minutes run only while the desk is open.
function replyPromise(sentAt){
 const day=Math.floor(sentAt/1440)*1440;
 const opens=day+deskOpen,closes=day+deskClose;
 const before=sentAt<opens,after=sentAt>=closes;
 const start=before?opens:after?opens+1440:sentAt;
 let deadline=start+30;
 if(!before&&!after&&deadline>closes)deadline+=1440+deskOpen-deskClose;
 const text=deadline>=day+1440?'An agent replies by '+formatMinutes(deadline%1440)+' tomorrow':before?'An agent replies by 8:30 am':'An agent replies within 30 minutes, 8 am to 9 pm';
 return {afterHours:before||after,deadline,text}
}
function permutations(list){
 const ids=list.slice();
 if(ids.length<2)return [ids];
 const out=[];
 for(let i=0;i<ids.length;i++){
  const rest=ids.slice(0,i).concat(ids.slice(i+1));
  for(const tail of permutations(rest))out.push([ids[i],...tail])
 }
 return out
}
function legCost(order,minutes){
 let n=0;
 for(let i=1;i<order.length;i++)n+=minutes(order[i-1],order[i]);
 return n
}
// A one-way street can make two stops joinable in only one direction.
// Use the shorter available link for the proximity test. The itinerary
// itself must use actual directed legs, never a reversed time or path.
function tripDistanceIssues(ids,minutes){
 if(ids.length<2)return [];
 const issues=[];
 for(const id of ids){
  let nearest=Infinity;
  for(const other of ids)if(id!==other)nearest=Math.min(nearest,minutes(id,other),minutes(other,id));
  if(nearest>tripLimit)issues.push({id,minutes:nearest})
 }
 return issues
}
function stamp(order,win,minutes,firstStop=0){
 // Each routed leg already includes parking/locking at the destination.
 // Only the first home has no incoming leg.
 let t=win.start+firstStop;
 const stops=[];
 for(let i=0;i<order.length;i++){
  const leg=i<order.length-1?minutes(order[i],order[i+1]):0;
  stops.push({id:order[i],arrive:t,depart:t+viewingMinutes,leg,walk:leg});
  t+=viewingMinutes+leg
 }
 return {stops,start:win.start,end:t,total:t-win.start,over:Math.max(0,t-win.end)}
}
function occupiedLate(stops,isOccupied){
 return stops.some(s=>isOccupied(s.id)&&(s.arrive<showOpen||s.depart>showClose))
}
function planTrip(ids,minutes,win,isOccupied,rank,fixed,mode='walking'){
 const orders=fixed?[fixed.slice()]:permutations(ids.slice(0,4));
 const candidates=[];
 for(const order of orders){
  const cost=legCost(order,minutes);
  if(!Number.isFinite(cost))continue;
  const timed=stamp(order,win,minutes,tripModes[mode].stop);
  candidates.push({...timed,order,mode,cost,conflict:occupiedLate(timed.stops,isOccupied)})
 }
 if(!candidates.length)return null;
 candidates.sort((a,b)=>a.cost-b.cost||rank(a.order[0])-rank(b.order[0]));
 // A legal order can cost more, especially on one-way streets.
 const initial=candidates[0];
 const best=initial.conflict?candidates.filter(item=>!item.conflict).sort((a,b)=>a.cost-b.cost||a.order.findIndex(isOccupied)-b.order.findIndex(isOccupied))[0]||initial:initial;
 return {...best,reordered:best!==initial,walking:mode==='walking'?best.cost:0}
}
function farthestId(ids,rank){
 return ids.reduce((a,b)=>rank(b)>rank(a)?b:a)
}
function splitOrder(order){
 if(!order||order.length<4)return null;
 const mid=order.length/2;
 return [order.slice(0,mid),order.slice(mid)]
}
function orientPath(path,from,to){
 if(!path?.length||!from||!to)return [];
 const pts=path.map(p=>Array.isArray(p)?[+p[0],+p[1]]:[+p.x,+p.y]).filter(p=>p.every(Number.isFinite));
 const near=(p,q)=>(p[0]-q.x)**2+(p[1]-q.y)**2;
 if(near(pts.at(-1),from)+near(pts[0],to)<near(pts[0],from)+near(pts.at(-1),to))pts.reverse();
 return pts
}
function confirmStop(ids,confirmed){
 const next=(ids||[]).find(id=>!(confirmed||[]).includes(id));
 return next==null?(confirmed||[]).slice():(confirmed||[]).concat(next)
}
function stopState(id,confirmed){
 return (confirmed||[]).includes(id)?'Confirmed':'Waiting on the listing agent'
}

// All dates are civil dates in the fictional Toronto scenario. UTC arithmetic
// keeps a browser's own time zone from shifting the chosen calendar day.
const tripCalendarStart='2027-01-07';
function tripDateValid(value){
 if(!/^\d{4}-\d\d-\d\d$/.test(value)||value<tripCalendarStart||value>'2099-12-31')return false;
 const d=new Date(value+'T12:00:00Z');
 return Number.isFinite(+d)&&d.toISOString().slice(0,10)===value
}
function tripDayLabel(value){
 return new Date(value+'T12:00:00Z').toLocaleDateString('en-CA',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
}
function tripDayPlus(value,n){
 const date=new Date(value+'T12:00:00Z');
 date.setUTCDate(date.getUTCDate()+n);
 return date.toISOString().slice(0,10)
}
function sampleWindow(id,phrase=''){
 const match=phrase.toLowerCase().match(/\b(mon|tue|wed|thu|fri)(?:day|sday|nesday|rsday)?\b/);
 const days={fri:1,mon:4,tue:5,wed:6,thu:7};
 const offset=id==='sat'?2:id==='sun'?3:days[match?.[1]]||1;
 const w=tripWindows[id];
 return w&&{date:tripDayPlus(tripCalendarStart,offset),start:w.start,end:w.end}
}
function clockField(n){
 return Number.isInteger(n)?String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0'):''
}
function fieldMinutes(text){
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(text))return null;
 const [h,m]=text.split(':').map(Number);return h*60+m
}
function validTripWindow(w){
 return !!w&&tripDateValid(w.date)&&Number.isInteger(w.start)&&Number.isInteger(w.end)&&w.start>=0&&w.end<1440&&w.end-w.start>=viewingMinutes
}
function conflictingWindows(a,b){
 return !!(a&&b&&a.date===b.date&&a.start<b.end&&b.start<a.end)
}
function namedTripHomes(text,homes,known=[]){
 // Match number + street, including a shortened street suffix. Without
 // a number, only resolve a unique street in the current trip's history.
 const words=value=>' '+String(value).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' ';
 const name=words(text),hits=new Set(),aliases=new Map(),pool=new Set(known);
 const numbered=/\d/.test(name);
 for(const h of numbered?Object.values(homes):[...pool].map(id=>homes[id])){
  if(h?.mode!=='lease')continue;
  const tokens=words(h.addr).trim().split(' ');
  if(!/^\d+$/.test(tokens[0])||!tokens[1])continue;
  const end=tokens.length>2&&/^(?:rd|way|cres|lane|mews|st|gate|ave|vale|walk|row)$/.test(tokens.at(-1))?-1:tokens.length;
  const street=tokens.slice(1,end).join(' ');
  if(name.includes(' '+tokens[0]+' '+street+' '))hits.add(h.id);
  if(!pool.has(h.id)||street.length<5||!name.includes(' '+street+' '))continue;
  // A different house number on the same street is not this home.
  if(/\d$/.test(name.slice(0,name.indexOf(' '+street+' '))))continue;
  aliases.set(street,aliases.has(street)?null:h.id)
 }
 for(const id of aliases.values())if(id!==null)hits.add(id);
 return [...hits]
}
