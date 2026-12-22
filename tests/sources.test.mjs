import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const code=n=>readFileSync(new URL('../docs/'+n+'.js',import.meta.url),'utf8');
// No network or credentials in this context. Only the clock and validated
// response bodies vary. Exercise the actual state transitions and renderers.
function fixture(){
 let clock=Date.parse('2026-12-20T14:30:00Z');
 class Time extends Date{
  constructor(...args){super(...(args.length?args:[clock]))}
  static now(){return clock}
 }
 const c=vm.createContext({Date:Time,Intl,URL,URLSearchParams,clearTimeout,
  document:{documentElement:{dataset:{}},querySelector:()=>null},
  location:{hostname:'127.0.0.1'}});
 const run=expr=>vm.runInContext(expr,c);
 run(code('layers').split('\n')[0]);
 run(`const trcaService='',arcBase='',units=.8635,schools=[],parks=[],busStops=[],train=[],
  generation={places:0,dev:0,school:0,flood:0,reach:0,rail:0,bus:0},
  keys=Object.keys(generation),layersData=Object.fromEntries(keys.map(k=>[k,{status:'Off',items:[]}])),
  config={places:{label:'Services'},rail:{label:'Subway'},bus:{label:'TTC stops'},school:{label:'School locations'},dev:{label:'Proposals'},flood:{label:'River'},reach:{label:'Travel time'}},
  prefs={categories:['library','family'],limit:false},chosen=['places'],ordered=()=>chosen,active=t=>chosen.includes(t),
  placeTypes={library:'Libraries',family:'EarlyON',cafe:'Cafés'},escapeHTML=String,keyIcon=()=>'',legendSymbol=()=>'',placeGlyph=String,
  covered=()=>true,$=()=>null,len=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const successful=()=>({status:'Live',fetchedAt:new Date().toISOString(),items:[{x:200,y:50}]});
  const h={id:0,x:0,y:0},point={x:100,y:0,name:'Nearest',category:'library'};`);
 for(const n of ['quality','geo','feeds','city','shops','state'])run(code(n));
 run("syncResult=()=>{};const renderLog=[];syncResult=t=>renderLog.push(stateText(t))");
 run(code('connections').split('function drawWalkPreview')[0]);
 run(code('share').split('function cleanDest')[0]);
 return {run,c,advance:ms=>clock+=ms}
}
test('Live requires a recent successful check. Coverage, saved dates and mixed non-live states cannot create it',()=>{
 const {run}=fixture();
 run("sharedDates.dev=new Date().toISOString();layersData.dev={status:'Snapshot',date:'2026-12-19'}");
 assert.equal(run("stateText('dev')"),'Snapshot');
 for(const changes of ["failed:true","fetchedAt:'2026-12-20'","fetchedAt:'invalid'","fetchedAt:'2026-12-20T14:30:01Z'","status:'Unverified'"]){
  assert.notEqual(run("quality('dev',{...successful(),"+changes+"})"),'Live')
 }
 for(const state of ['Simulated','Snapshot','Mock','Unavailable','Loading','Stale','Off']){
  assert.notEqual(run("quality('places',{...successful(),date:'2026-12-19',status:'"+state+"'})"),'Live')
 }
 run("layersData.dev=successful()");
 assert.equal(run("stateText('dev')"),'Live');
 assert.match(run("statusBadge('dev')"),/state live.+>Live</);
 assert.equal(run("outsideLayer('dev',{x:9000,y:9000})"),true);
 assert.equal(run("stateText('dev')"),'Live');
 assert.match(run("sourceInfo('dev')"),/Checked 2026-12-20 09:30 EST/);
 assert.match(run("qualityCard('dev')"),/14:30 UTC/)
});
test('Selected City sources refresh separately, retain correct dates and recover without lending live status to a snapshot',async()=>{
 const {run,advance}=fixture();
 run("featuresAt=async url=>{if(url===families)throw Error();return [{geometry:{type:'Point',coordinates:[-79.4,43.7]},properties:{LIBRARY_NAME:'Test'}}]}");
 await run("requestLayer('places')");
 assert.equal(run("renderLog[0]"),'Loading');
 assert.match(run("stateText('places')"),/Partially live · Libraries Live \/ EarlyON Snapshot · Refresh unavailable/);
 assert.match(run("statusBadge('places')"),/>Partially live</);
 assert.match(run("qualityCard('places')"),/Libraries · 1 check · 0 failed/);
 assert.match(run("qualityCard('places')"),/EarlyON · 1 check · 1 failed/);
 assert.match(run("referenceDate('places')"),/2026-12-20T14:30:00.000Z \+ 2026-12-19/);
 assert.match(run("shortDate('places',point)"),/^Checked/);
 assert.equal(run("shortDate('places',{category:'family'})"),'2026-12-19');
 assert.match(run("pointQuality('places',{category:'family'})"),/EarlyON<\/b><span class="state snapshot">Snapshot/);
 assert.equal(run("prefs.categories=['library'];stateText('places')"),'Live');
 assert.equal(run("prefs.categories=['family'];stateText('places')"),'Snapshot · Refresh unavailable');
 run("prefs.categories=['library','family'];readPlaces=async k=>({items:[{...point,category:k}]})");
 await run("requestLayer('places')");
 assert.equal(run("stateText('places')"),'Live');
 assert.match(run("layerRollup()"),/2 of 2 live/);
 advance(60000);
 run("readPlaces=async k=>{if(k==='library')throw Error();return {items:[{...point,category:k}]}}");
 await run("requestLayer('places')");
 assert.match(run("stateText('places')"),/Partially live · Libraries Stale · Refresh unavailable \/ EarlyON Live/);
 assert.match(run("sourceInfo('places')"),/09:30 EST.*09:31 EST/);
 advance(3600001);run('ageSources()');
 assert.doesNotMatch(run("stateText('places')"),/live/i);
 assert.equal(run("layerRollup()"),'');
 assert.match(run("statusBadge('places')"),/>Stale</)
});
test('Only enabled transit and school sources count. Missing levels are separate from geographic coverage',()=>{
 const {run}=fixture();
 run("chosen.splice(0,1,'rail','bus');layersData.bus=successful();layersData.rail={status:'Snapshot',date:'2026-12-14'}");
 assert.match(run("stateText('transit')"),/^Partially live · Subway Snapshot \/ TTC stops Live/);
 assert.match(run("layerRollup()"),/1 of 2 live/);
 assert.equal(run("chosen.pop();stateText('transit')"),'Snapshot');
 assert.match(run("chosen.push('bus');layersData.bus.status='Simulated';stateText('transit')"),/^Mixed · Subway Snapshot \/ TTC stops Simulated/);
 assert.doesNotMatch(run("statusBadge('transit')"),/live/i);
 run("layersData.school={...successful(),panelAvailable:false,panelCount:0}");
 assert.match(run("stateText('school')"),/^Partially live · Locations Live \/ TDSB levels Unavailable/);
 assert.match(run("layersData.school.panelAvailable=true;stateText('school')"),/TDSB levels Unavailable/);
 assert.equal(run("layersData.school.panelAvailable=true;layersData.school.panelCount=1;stateText('school')"),'Live');
 assert.match(run("schoolDescription({})"),/Level unknown/);
 assert.match(run("layersData.school.status='Stale';statusBadge('school')"),/>Stale</)
});
test('Static tiles remain snapshots even if captured just now. Empty or malformed sources fail closed',async()=>{
 const {run,c}=fixture();
 c.AbortSignal=AbortSignal;
 run(`prefs.categories=['library','cafe'];layersData.places=successful();
  fetchData=async()=>({tiles:[tileRoot+'/{z}/{x}/{y}.pbf'],maxzoom:14});
  fetch=async()=>({ok:true,arrayBuffer:async()=>[]});tilePlaces=()=>[{...point,category:'cafe'}]`);
 await run("getShops()");
 assert.equal(run('shopData.status'),'Snapshot');
 assert.match(run("stateText('places')"),/Libraries Live \/ Shops Snapshot/);
 assert.match(run("sourceInfo('places')"),/Captured .*Edit dates unknown/);
 assert.equal(run("sourceHealth.get('shops').failures"),0);
 assert.equal(run("prefs.categories=['cafe'];stateText('places')"),'Snapshot');
 await run("tilePlaces=()=>[];getShops()");
 assert.match(run("stateText('places')"),/^Unavailable/);
 assert.equal(run('shopData.items.length'),0);
 assert.doesNotMatch(run("sourceInfo('places')"),/Libraries|Live/);
 run("prefs.categories=['library'];layersData.places={status:'Off'};featuresAt=async()=>[{geometry:{type:'Point',coordinates:[43.7,-79.4]},properties:{LIBRARY_NAME:'Wrong axes'}}]");
 await run("requestLayer('places')");
 assert.match(run("stateText('places')"),/^Snapshot · Refresh unavailable/)
});
test('Local mode skips readers and exposes no Live badge. A live location alone never turns travel results live',async()=>{
 const {run}=fixture();
 run("document.documentElement.dataset.localDrive='mock';let calls=0;readPlaces=readFamily=readTravel=readPlanning=readFlood=()=>{calls++;throw Error()}");
 await run("Promise.all(['places','school','dev','flood','reach'].map(requestLayer))");
 assert.equal(run('calls'),0);
 assert.match(run("statusBadge('places')"),/>Snapshot</);
 assert.equal(run("stateText('school')"),'Simulated');
 assert.equal(run("stateText('flood')"),'Unavailable');
 const values=()=>run('routeValues(row)');
 run("const row=setTrip({h,p:point,status:'Live'},h,point,'Live');walkCache.set(row.routeKey,null)");
 assert.match(values(),/Partially live.*Only location data is live/);
 assert.match(values(),/mockWalk.*Mock.*mockDrive.*Mock/);
 assert.doesNotMatch(values(),/>Live</);
 run("walkCache.set(row.routeKey,{minutes:3,metres:174})");
 assert.match(values(),/Walk route.*Snapshot.*3 min · 174 m.*mockDrive/);
 assert.doesNotMatch(values(),/mockWalk/);
 run("row.status='Snapshot'");
 assert.doesNotMatch(values(),/live/i)
});
test('Check, failure and retry never leave a green badge or old flood shading on failure',async()=>{
 const {run}=fixture();
 await run("readFlood=async()=>({shapes:[{}],lines:[{}]});requestLayer('flood')");
 assert.equal(run("stateText('flood')"),'Live');
 await run("readFlood=async()=>{throw Error()};requestLayer('flood')");
 assert.equal(run("renderLog.at(-2)"),'Loading');
 assert.equal(run("stateText('flood')"),'Unavailable');
 assert.equal(run("layersData.flood.shapes.length"),0);
 await run("readFlood=async()=>({shapes:[{}],lines:[{}]});requestLayer('flood')");
 assert.equal(run("stateText('flood')"),'Live');
 assert.match(run("qualityCard('flood')"),/3 checks · 1 failed/);
 assert.match(run("sourceInfo('flood')"),/File edit unknown/);
 await run("readFlood=async()=>({shapes:[],lines:[]});requestLayer('flood')");
 assert.equal(run("stateText('flood')"),'Unavailable')
});
