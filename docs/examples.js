'use strict';
// These requests are fictional. Each owns a frozen submission just like a
// renter request. No lookups against the current trip or live routing services.
function exampleVisits(origin=tripClocks.demo.minutes){
 const plans=[
  {
   id:'chris',name:'Chris Adeyemi',area:'Mount Pleasant East',age:28,
   context:'Chris needs three bedrooms for a family move in March.',
   ids:[966,711,527,268],mode:'driving',date:'2027-01-10',start:780,end:960,
   timing:'Sunday afternoon',note:'Is visitor parking available at each home?',
   claimedAt:origin-24,approvedAt:origin-18,confirmedAt:origin-5
  },{
   id:'jordan',name:'Jordan Hale',area:'Leaside',age:20,
   context:'Jordan is looking for a two-bedroom rental near family in Leaside.',
   ids:[718,569],mode:'walking',date:'2027-01-09',start:600,end:720,
   timing:'Saturday morning',note:'Is heat included at each home?'
  },{
   id:'priya',name:'Priya Shah',area:'Davisville Village',age:2,
   context:'Priya wants a two-bedroom condo and has a short break between shifts.',
   ids:[45],mode:'walking',date:'2027-01-08',start:750,end:795,firm:true,
   timing:'Friday from 12:30 to 1:15 pm only',note:'Can I bring one cat?',
   claimedAt:origin-1
  },{
   id:'nina',name:'Nina Brooks',area:'Lawrence Park',age:1,
   context:'Nina commutes by bike and needs a place to store it.',
   ids:[444,118,633],mode:'cycling',date:'2027-01-11',start:1110,end:1230,
   timing:'Monday after work',note:'Is secure bike storage included at each home?'
  }
 ];
 const streets=exampleLegs();
 return plans.map(p=>{
  const {id,name,area,context,ids,mode,date,start,end,claimedAt,approvedAt,confirmedAt}=p;
  const sentAt=origin-p.age,claimed=claimedAt!=null,approved=approvedAt!=null;
  const trip={
   requestId:id,planning:true,step:'sent',mode,ids,sentOrder:ids.slice(),selectedStop:ids[0],
   windowId:'manual',window:{date,start,end},whenDraft:p.timing,timeNote:p.timing,firm:!!p.firm,
   ownAgent:false,note:p.note,noteSaved:true,forAgent:true,sent:true,sentAt,claimed,
   clock:{minutes:origin,origin,label:'Thursday '+formatMinutes(origin)},
   confirmed:confirmedAt==null?[]:[ids[0]],history:[],former:[],kept:'',notSent:0,excluded:[],
   split:null,splitIndex:0,activeSplit:0,leased:false,offer:null,notice:'',cancelled:false,
   schedule:'',submission:null,built:null
  };
  const team={
   open:false,selected:id,dirty:approved,brief:'',reply:'',approved,agent:claimed?'maya':'',prior:[],
   approvedAt:approvedAt??null,firstReplyAt:approvedAt??null,confirmedAtApproval:0
  };
  const record={trip,team,profile:{id,name,area,context}};
  const event=(at,line)=>trip.history.push('Mock · Thursday '+formatMinutes(at)+' · '+line);
  event(sentAt,name+' requested '+ids.length+(ids.length===1?' visit':' visits')+' for '+tripDayLabel(date)+'.');
  if(claimed)event(claimedAt,'Maya Chen claimed the request.');
  const legs=streets[id];
  if(!ids.every(i=>homes[i]?.mode==='lease'&&!homes[i].status&&homes[i].area===area)||
     legs?.length!==ids.length-1||!legs.every((l,i)=>l.from===ids[i]&&l.to===ids[i+1]&&l.path?.length>1))return record;
  const timed=stamp(ids,trip.window,from=>legs[ids.indexOf(from)].minutes,tripModes[mode].stop);
  const plan={...timed,mode,order:ids,window:trip.window,legs,paths:legs.map(l=>l.path),sendable:!timed.over};
  trip.schedule=planSignature(plan);
  trip.submission=makePlanSnapshot({...trip,built:plan});
  trip.built=planFromRecord(trip);
  if(!trip.built)return record;
  if(approved){
   // Preserve what Maya approved, even as individual stops are confirmed later.
   const visits=trip.submission.stops.map(st=>st.addr+' at '+formatMinutes(st.arrive)).join(', ');
   const proposal=tripDayLabel(date)+' · '+formatMinutes(start)+' to '+formatMinutes(end)+' Toronto time';
   team.brief=[context,'Suggested window · '+proposal+' (“'+p.timing+'”).',
    'Driving estimate · 5 minutes to park at each stop. No live traffic.',
    'Proposed visits · '+visits+'.','Check with the listing agents. Chris asked “'+p.note+'”'].join('\n');
   team.reply='Hi Chris, here’s a proposal for '+proposal+'. We’d drive to '+visits+
    '. All four times still need confirmation. I’ll ask each listing agent about visitor parking.';
   event(approvedAt,'Maya Chen approved a simulated reply. All times still proposed.')
  }
  if(confirmedAt!=null){
   const first=trip.submission.stops[0];
   // This is when the mock decision arrived, distinct from the visit time.
   record.profile.firstConfirmation={id:first.id,at:confirmedAt};
   event(confirmedAt,'Mock confirmation · '+tripDayLabel(date)+' · '+first.addr+' · '+formatMinutes(first.arrive))
  }
  return record
 })
}

// Precomputed with streetRoute on the bundled network.bin. Minutes include
// parking or lock-up at the destination. tests/examples.test.mjs checks every
// coordinate, distance and duration against the local street graph.
function exampleLegs(){
 return {
  chris:[
   {"from":966,"to":711,"metres":864.3276014348548,"minutes":7,"path":[[2253.1,-506.2],[2284,-515],[2296,-514],[2325,-522],[2354,-530],[2359.8,-508.5],[2368.9,-476.2],[2378,-444],[2408.7,-452.3],[2439.3,-460.7],[2470,-469],[2500.7,-478],[2531.3,-487],[2562,-496],[2592,-503.5],[2622,-511],[2647,-508],[2665,-499],[2677,-497],[2697,-499],[2723.5,-507],[2750,-515],[2776,-522],[2802,-529],[2828,-536],[2854,-543],[2847,-569.2],[2840,-595.5],[2833,-621.8],[2826,-648],[2819,-661],[2810,-669],[2802,-681],[2793.7,-709.3],[2785.3,-737.7],[2777,-766],[2807.3,-774.7]]},
   {"from":711,"to":527,"metres":1342.208589280059,"minutes":8,"path":[[2807.3,-774.7],[2777,-766],[2785.3,-737.7],[2793.7,-709.3],[2802,-681],[2810,-669],[2819,-661],[2826,-648],[2833,-621.8],[2840,-595.5],[2847,-569.2],[2854,-543],[2828,-536],[2802,-529],[2776,-522],[2750,-515],[2723.5,-507],[2697,-499],[2677,-497],[2665,-499],[2674.2,-466],[2683.5,-433],[2692.8,-400],[2702,-367],[2679.6,-360.2],[2646.1,-350.8],[2632,-348],[2641.5,-314.6],[2650.9,-281.3],[2660.4,-247.9],[2669.8,-214.5],[2679.3,-181.2],[2688.7,-147.8],[2698.2,-114.5],[2707.6,-81.1],[2717.1,-47.7],[2726.5,-14.4],[2736,19],[2748,41],[2769,64],[2775,70],[2783,87],[2792,119.4],[2801,151.8],[2810,184.2],[2819,216.6],[2828,249],[2837,281.4],[2846,313.8],[2855,346.2],[2864,378.6],[2873,411],[2880.5,438]]},
   {"from":527,"to":268,"metres":583.0665101609987,"minutes":7,"path":[[2880.5,438],[2873,411],[2846.2,418.8],[2819.5,426.5],[2792.8,434.2],[2766,442],[2739.5,449.5],[2713,457],[2686.5,464.5],[2660,472],[2651.6,442.4],[2643.2,412.8],[2634.9,383.1],[2626.5,353.5],[2618.1,323.9],[2609.8,294.2],[2601.4,264.6],[2593,235],[2559,243.6],[2529,253],[2522,227.5],[2515,202]]}
  ],
  jordan:[
   {"from":718,"to":569,"metres":804.3546601439855,"minutes":11,"path":[[3437.6,65.2],[3442,37],[3448,6],[3454,-25],[3455.5,-57],[3457,-89],[3454,-117],[3451,-145],[3445,-168.5],[3439,-192],[3469.2,-200.9],[3499.5,-209.8],[3529.8,-218.6],[3560,-227.5],[3590.2,-236.4],[3620.5,-245.2],[3650.8,-254.1],[3681,-263],[3669,-294.5],[3657,-326],[3643.7,-351.7],[3630.3,-377.3],[3617,-403],[3599,-428],[3581,-453],[3563,-478],[3590,-488],[3623.5,-497.8],[3657.1,-507.5]]}
  ],
  priya:[],
  nina:[
   {"from":444,"to":118,"metres":707.0129717620158,"minutes":6,"path":[[1429.8,-1679.4],[1462.5,-1688.8],[1495.2,-1698.1],[1528,-1707.5],[1560.8,-1716.9],[1593.5,-1726.2],[1626.2,-1735.6],[1659,-1745],[1689.3,-1754.3],[1719.7,-1763.7],[1750,-1773],[1784.7,-1772],[1819.3,-1771],[1854,-1770],[1878,-1763],[1893,-1775.5],[1908,-1788],[1926,-1795],[1901.2,-1815.2],[1876.3,-1835.3],[1851.5,-1855.5],[1826.7,-1875.7],[1801.8,-1895.8],[1777,-1916],[1744.7,-1906.6],[1712.4,-1897.2]]},
   {"from":118,"to":633,"metres":815.5920937849297,"minutes":6,"path":[[1712.4,-1897.2],[1744.7,-1906.6],[1768,-1914],[1775,-1934],[1782,-1954],[1784.5,-1980.5],[1787,-2007],[1798,-2029],[1809.5,-2045.5],[1821,-2062],[1853.4,-2071.6],[1859,-2075],[1850,-2105.8],[1841,-2136.5],[1832,-2167.2],[1823,-2198],[1823.3,-2198.6],[1848,-2206],[1861,-2226],[1868,-2246],[1870,-2263],[1867,-2279],[1861,-2293],[1851,-2305],[1833,-2318],[1815,-2331],[1791.8,-2324.6],[1787,-2323],[1778,-2354.2],[1769,-2385.5],[1760,-2416.8],[1751,-2448],[1770,-2454],[1789,-2460],[1821.8,-2469.5],[1854.6,-2478.9],[1887.5,-2488.4],[1920.3,-2497.8]]}
  ]
 }
}
