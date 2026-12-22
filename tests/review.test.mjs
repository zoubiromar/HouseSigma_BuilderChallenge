import test from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import vm from 'node:vm';
import {server,torontoTime,travelPayload,travel} from '../backend/server.mjs';
const file=n=>readFileSync(new URL('../docs/'+n,import.meta.url));
const src=n=>file(n+'.js').toString();
function application(){
 const context=vm.createContext({URL,URLSearchParams,console,clearTimeout,setTimeout,Intl,
  window:{addEventListener(){}},document:{querySelector:()=>true},units:.8635,arcBase:'',trcaService:'',clamp:(n,a,b)=>Math.max(a,Math.min(b,n))});
 const run=code=>vm.runInContext(code,context);
 const load=(...files)=>files.forEach(n=>run(src(n)));
 run(src('layers').split('\n')[0]);load('geo','quality','feeds','city','network');
 return {context,run,load}
}
test('Quality has explicit transitions at TTL, absent or future timestamps, old snapshots and unretrievable states',()=>{
 const {run}=application();
 run("const time=Date.parse('2026-12-19T12:00Z'),read={status:'Live',fetchedAt:'2026-12-19T11:30Z'}");
 assert.equal(run("quality('dev',read,time)"),'Live');
 assert.equal(run("quality('dev',read,time+1)"),'Stale');
 for(const status of ['Simulated','Out of coverage','Stale','Unavailable'])assert.equal(run("quality('rail',{status:'"+status+"'})"),status);
 assert.equal(run("quality('rail',{status:'Checking'})"),'Loading');
 assert.equal(run("quality('dev',{status:'Live'})"),'Stale');
 assert.equal(run("quality('dev',{status:'Snapshot',date:'2026-01-01'},time)"),'Stale');
 assert.equal(run("quality('dev',{status:'Snapshot',date:'2026-12-18'},time)"),'Snapshot');
 assert.equal(run("quality('dev',{status:'Live',fetchedAt:'2027-01-02T11:50Z'},time)"),'Stale')
});
test('City geocoding QA drops bad points, groups addresses, catches inconsistent edits and rejects offsite links',()=>{
 const {context,run}=application();
 const row=(id,lng=-79.4,url='https://app.toronto.ca/AIC/index.do?folderRsn=100')=>({
  geometry:{type:'Point',coordinates:[-79.4,43.7]},properties:{LONGITUDE:lng,LATITUDE:43.7,APPLICATION_NUMBER:id,FULL_ADDRESS:'Test Street',
   WARD_NUMBER:12,SUBMIT_DATE:'2025-02-01T12:00Z',LAST_MODIFIED_DATE:'2023-01-01T12:00Z',STATUS_DESC:'Under Review',AIC_URL:url}
 });
 context.rows=[row('A'),row(' A '),row('B',-79.401),row('C',-79.4,'https://app.toronto.ca.example.com/'),row('D')];
 const clean=run('cleanAIC(rows)');
 assert.equal(clean.items.length,3);assert.equal(clean.items[0].updated,'');assert.equal(clean.dateIssues,4);
 assert.equal(clean.rejected,1);assert.equal(clean.duplicates,1);assert.equal(clean.items[1].url,'');assert.match(clean.items[0].url,/folderRsn/);
 assert.throws(()=>run('cleanAIC([rows[2]])'))
});
test('Envelope retrieval requests longitude first with EPSG 4326 and rejects incomplete batches',async()=>{
 const {context,run}=application();let params;
 context.fetchData=async url=>{params=new URL(url).searchParams;return {type:'FeatureCollection',features:[],properties:{exceededTransferLimit:true}}};
 await assert.rejects(run("queryCity('https://example.org','NAME')"));
 assert.equal(params.get('geometry'),'-79.44,43.69,-79.34,43.74');assert.equal(params.get('outSR'),'4326');assert.equal(params.get('inSR'),'4326')
});
test('School data preserves board, care leaves ages unconfirmed, transit filters subway only',()=>{
 const {run}=application();
 run("const row={geometry:{type:'Point',coordinates:[-79.4,43.7]},properties:{NAME:'Example',BOARD_NAME:'Public',PT_TYPE:'Surface'}}");
 assert.equal(run("decodeFamily('school',[row])[0].board"),'Public');
 assert.equal(run("decodeFamily('care',[row])[0].ages"),'');
 assert.throws(()=>run("decodeFamily('rail',[row])"));
 assert.throws(()=>run("decodeFamily('school',[{...row,geometry:{type:'Point',coordinates:[43.7,-79.4]}}])"))
});
test('Transit labels use the named station or stop, never a route, headsign or generic name',()=>{
 const {run}=application();
 run(`const transit=(type,fields)=>decodeFamily(type,[{
  geometry:{type:'Point',coordinates:[-79.4,43.7]},
  properties:{NAME:'Other',PT_TYPE:'Subway',TRIP_HEADSIGNS:'Terminal',...fields}
 }])[0]`);
 assert.equal(run("transit('rail',{PT_NAME:'Station A'}).name"),'Station A');
 assert.equal(run("transit('bus',{STOP_NAME:'A St at B Rd',STOP_CODE:321}).name"),'A St at B Rd');
 assert.equal(run("transit('bus',{STOP_NAME:'A St at B Rd',STOP_CODE:321}).code"),'321');
 assert.throws(()=>run("transit('rail',{PT_NAME:' ',STOP_NAME:'A bus stop'})"));
 assert.throws(()=>run("transit('bus',{PT_NAME:'A station'})"))
});
test('Reach includes an exterior edge but excludes holes and their boundaries',()=>{
 const {run}=application();
 run('const boxP=(a,b)=>[{x:a,y:a},{x:a,y:b},{x:b,y:b},{x:b,y:a},{x:a,y:a}],island=[[boxP(0,80),boxP(20,30)]]');
 assert(run('inShape({x:80,y:80},island)'));assert(!run('inShape({x:30,y:25},island)'));assert(!run('inShape({x:40,y:90},island)'));
 assert(run('nearEdge({x:80+250/units,y:60},island,250.00001)'));assert(!run('nearEdge({x:80+251/units,y:60},island,250)'))
});
test('Directional street costs reverse for arrivals, walking is bidirectional and snaps outside coverage fail',()=>{
 const {run}=application();
 run('const g=makeGraph({nodes:[[0,0],[60,0],[120,0]],arcs:[[0,1,3],[1,2,3]]}),mid={x:60,y:0}');
 assert.equal(run("distances(g,mid,'cycling','arrival',100).best[0]"),60);
 assert.equal(run("distances(g,mid,'cycling','arrival',100).best[2]"),Infinity);
 assert.equal(run("distances(g,mid,'cycling','departure',100).best[2]"),60);
 assert.equal(run("distances(g,mid,'walking','departure',59).best[0]"),Infinity);
 assert.equal(run("distances(g,mid,'walking','departure',60).best[0]"),60);
 assert.throws(()=>run("distances(g,{x:900,y:900},'walking','arrival',5000)"))
});
test('Packaged graph supports Midtown family overlap, holes, and unknown access separate from misses',()=>{
 const {run,context}=application();
 context.graph=JSON.parse(gunzipSync(file('network.bin')));
 run("const g=makeGraph(graph),zones=[{x:1030,y:85},{x:1940,y:795}].map(centre=>streetArea(g,{centre,mode:'walking',minutes:20},'arrival')),layersData={reach:{network:true,zones,shapes:zones.map(z=>[z.rings])}}");
 for(const home of ['{x:1382,y:-430}','{x:886,y:527}'])assert(run('outcomes('+home+').every(Boolean)'));
 assert(run('outcomes({x:9000,y:9000}).every(v=>v===null)'));
 assert(run('zones.every(z=>z.count>100&&z.grid.size>100&&z.rings.length>1)'));
 assert(run('zones.every(z=>[...z.grid].filter((_,i)=>i%79===0).every(q=>z.rings.reduce((v,r)=>v+Number(inRing({x:(q%1024-512+.5)*z.step,y:(Math.floor(q/1024)-512+.5)*z.step},r)),0)%2))'))
});
test('Toronto date/time fields and API reject DST gaps, folds and impossible dates, summer offset and mode are preserved',()=>{
 const {run}=application();
 for(const [day,hour] of [['2026-03-08','02:30'],['2026-11-01','01:15'],['2026-02-29','11:00']]){
  assert.throws(()=>torontoTime(day,hour));assert(!run("safeDate('"+day+"','"+hour+"')"))
 }
 const request=travelPayload({date:'2026-07-01',time:'18:15',direction:'departure',dests:[{point:[-79.4,43.7],minutes:25,mode:'cycling'}]});
 assert.equal(request.departure_searches[0].departure_time,'2026-07-01T22:15:00.000Z');assert.equal(request.departure_searches[0].travel_time,1500);
 assert.equal(request.departure_searches[0].transportation.type,'cycling');assert.equal(request.arrival_searches,undefined);
 assert.equal(torontoTime('2026-12-19','18:15').iso,'2026-12-19T23:15:00.000Z')
});
function stateMachine(){
 const {context,run,load}=application();
 run("const schools=[{}],parks=[],busStops=[],generation={dev:0,reach:0,flood:0,school:0},layersData={dev:{status:'Off'},reach:{status:'Off'},flood:{status:'Off'}},prefs={limit:true},keys=['reach','dev','flood'],active=()=>true;let shopData={status:'Off'};");
 load('state');run('syncResult=()=>{}');
 return {context,run}
}
test('Late refresh cannot replace newer results and a failed retry explicitly marks previous data stale',async()=>{
 const {context,run}=stateMachine();let finish;
 context.held=new Promise(r=>finish=r);
 run("readPlanning=()=>held");
 const first=run("requestLayer('dev')");
 assert.equal(run('layersData.dev.status'),'Checking');
 await run("readPlanning=async()=>({items:[2]});requestLayer('dev')");
 finish({items:[1]});await first;
 assert.equal(run("layersData.dev.items[0]"),2);
 await run("readPlanning=async()=>{throw Error()};requestLayer('dev')");
 assert.equal(run("layersData.dev.status"),'Stale');assert.equal(run("sourceHealth.get('dev').failures"),1);
 assert.equal(run("layersData.dev.failed"),true)
});
test('Failure falls back explicitly, clears live routing and flood geometry, and cannot leave a travel filter applied',async()=>{
 const {run}=stateMachine();
 run("readPlanning=readFlood=readTravel=readFamily=async()=>{throw Error()}; layersData.flood={status:'Live',shapes:[1]};layersData.reach={status:'Live',shapes:[2]}");
 await run("Promise.all(['dev','reach','flood','school'].map(requestLayer))");
 assert.equal(run("layersData.dev.status"),'Snapshot');assert(run('layersData.dev.failed'));
 assert.equal(run("layersData.school.status"),'Simulated');assert(run('layersData.school.failed'));
 for(const t of ['reach','flood']){assert.equal(run('layersData.'+t+'.status'),'Unavailable');assert.equal(run('layersData.'+t+'.shapes.length'),0)}
 assert(!run('prefs.limit'))
});
test('Stale critical layers disappear and stale travel membership is invalidated',()=>{
 const {run}=stateMachine();
 run("layersData.flood={status:'Live',fetchedAt:'2020-01-02',shapes:[1]};layersData.reach={...layersData.flood};reachCache.set('old',true);ageSources()");
 assert.equal(run("layersData.flood.shapes.length+layersData.reach.shapes.length+reachCache.size"),0);
 assert.equal(run("layersData.flood.status"),'Stale');assert(!run('prefs.limit'))
});
test('Invalid custom points, hostile reference text and silent live activation are rejected',()=>{
 const {load,run}=application();load('share');
 run("const presets=[{name:'Spot',point:[-79.4,43.7]}],keys=['school'],modes={walking:'Walk'},newPrefs=()=>({})");
 assert.throws(()=>run("cleanDest([-1,'walking',20,[43.7,-79.4]])"));
 assert.equal(run("decodePrefs({dests:[[0,'walking',20]],engine:'live',limit:true}).limit"),false);
 assert.equal(run("validDates({school:'2026-12-19<script>'}).school"),undefined);
 assert.equal(run("validDates({school:'2026-12-19 / 2026-12-19T10:00:00.000Z'}).school"),'2026-12-19 / 2026-12-19T10:00:00.000Z')
});

const dest={point:[-79.4,43.7],mode:'walking',minutes:20};
const request={date:'2026-12-20',time:'09:00',direction:'arrival',dests:[dest,dest]};
const origin='https://tester.invalid';
const settings={APP_ORIGIN:origin,ENABLE_PROVIDERS:'yes',TRAVELTIME_API_KEY:'fixture',TRAVELTIME_APP_ID:'fixture',MAX_PROVIDER_UNITS:'2',UPPER_BOUND_MICROS_PER_SEARCH:'5',MAX_DAILY_MICROS:'10'};
async function withGateway(env,fetcher,guard,report,fn){
 const app=server(env,fetcher,guard,report);
 await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve));
 const send=async(path='/reach',body=request)=>fetch('http://127.0.0.1:'+app.address().port+path,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)});
 try{await fn(send)}finally{app.closeAllConnections();await new Promise(resolve=>app.close(resolve))}
}
test('Gateway locks commercial routes without an identity and atomic cost reservation, even with flags set',async()=>{
 let calls=0;
 const fetcher=async()=>{calls++;throw Error()};
 for(const [guard,expected] of [[null,503],[{authenticate:async()=>false},403],[{authenticate:async()=>true,reserve:async()=>false},429]]){
  await withGateway(settings,fetcher,guard,()=>{},async send=>{
   assert.equal((await send()).status,expected);
   for(const path of ['/places','/mapbox'])assert.equal((await send(path)).status,503)
  })
 }
 assert.equal(calls,0)
});
test('Gateway accounts for both searches, enforces process cap and reports status without destinations or secrets',async()=>{
 let calls=0;const metrics=[];
 const guard={authenticate:async()=>1,reserve:async request=>request.chargeMicros===10&&request.units===2};
 const fetcher=async()=>{calls++;return {ok:false}};
 await withGateway(settings,fetcher,guard,v=>metrics.push(v),async send=>{
  assert.equal((await send()).status,502);assert.equal((await send()).status,429)
 });
 assert.equal(calls,1);
 assert.deepEqual(Object.keys(metrics[0]),['route','status','total']);assert(!JSON.stringify(metrics).includes('fixture'))
});
test('Provider error, partial and empty contours never produce valid overlap',async()=>{
 for(const results of [[],[{search_id:'A',shapes:[]}],[{search_id:'A',shapes:[]},{search_id:'B',shapes:[]}]]){
  await assert.rejects(()=>travel(request,settings,async()=>({ok:true,json:async()=>({results})})))
 }
});
test('Below-min and over-max boundaries are inclusive at five percent, bathroom and yard filters stay separate',()=>{
 const {run}=application();
 run("const s={mode:'lease',status:0,days:7,kind:2,yard:true,bath:2,beds:3,min:2000,max:3000},active=()=>false,baseline=false,money=n=>'$'+n;let filtered=[];const homes=[{price:1900},{price:1899},{price:3150},{price:3151},{bath:1},{yard:false},{bath:1,beds:2},{},{days:8}].map((r,id)=>({...s,id,price:2500,...r}));classify()");
 assert.equal(run("filtered.map(h=>h.id).join(',')"),'7');
 assert.equal(run("[...misses.keys()].join(',')"),'0,2,4');
 assert.match(run('misses.get(4)'),/bathroom/)
});

test('School fields require agreement, unique identities and a documented TDSB panel',()=>{
 const {run}=application();
 run(`const pub={board:'Toronto District School Board',typeCode:'EP',kind:'English Public'};
 const catholic={board:'Toronto Catholic District School Board',typeCode:'ES',kind:'English Separate'};
 const school=(id,fields=pub)=>({name:'Example Jr Public School',addressId:id,...fields});
 const panel=(id,code='E')=>({properties:{ADDRESS_POINT_ID:id,MET_PANEL_ID:code,SCH_NAME:'Example Junior Public School'}});
 const schools=[school(1),school(2),school(3),school(4),school(5),school(5),school(6,catholic),school(7,{...pub,board:catholic.board}),school(8),school(9),school(10)];
 const panels=[panel(1),panel(2,'S'),panel(3),panel(3,'S'),panel(4,'?'),panel(5),panel(6),panel(7),panel(8),panel(10)];
 panels[8].properties.SCH_NAME='Different School';
 schools[10].level='Secondary';
 matchPanels(schools,panels);`);
 assert.equal(run('schools.map(p=>p.panel||"?").join()'),'Elementary,Secondary,?,?,?,?,?,?,?,?,?');
 assert.equal(run('schools[6].system'),'Catholic');
 assert.equal(run('schools[7].system'),'');
 assert.equal(run("schoolScope({name:'Catholic Secondary School',grade:'9–12'},['Secondary','Catholic'])"),'unknown');
 assert.equal(run("schoolScope({system:'Other',kind:'Private'},['Public'])"),'excluded');
 assert.equal(run("schoolScope(schools[0],['Secondary','Public'])"),'excluded');
 assert.equal(run("schoolScope(schools[0],['Elementary','Secondary','Public','Catholic'])"),'match');
 assert.equal(run("schoolScope(schools[6],['Secondary','Catholic'])"),'unknown');
 assert.equal(run("validSchoolFilters(['Public',null,'other','Public']).join()"),'Public')
});
test('Secondary feed failure leaves system filters usable without inferring grades',async()=>{
 const {run}=application();
 run(`const today=()=> '2026-12-19';
 queryCity=async url=>{
  if(url.endsWith('/18'))throw Error('missing');
  return [{geometry:{type:'Point',coordinates:[-79.39,43.71]},properties:{NAME:'Example Secondary',SCHOOL_TYPE:'EP',SCHOOL_TYPE_DESC:'English Public',BOARD_NAME:'Toronto District School Board'}}]
 };`);
 const result=await run("readFamily('school')");
 assert.equal(result.items[0].system,'Public');assert.equal(result.items[0].panel,'');
 assert.equal(result.panelAvailable,false);assert.match(result.detail,/unavailable/)
});
test('Stops are tied to explicit home and stop IDs. Changing radius or a refreshed coordinate cannot choose another stop',()=>{
 const {run}=application();
 run(`const a={id:1,x:0,y:0},b={id:2,x:0,y:0},s={radius:400},len=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),
 stops=[{x:20,y:0,name:'Near',stop:1},{x:100,y:0,name:'Chosen',stop:2}];`);
 assert.equal(run("stopResult(a,stops,'Live').p"),undefined);
 run('chosenStops.set(1,stopKey(stops[1]))');
 assert.equal(run("stopResult(a,stops,'Live').p.name"),'Chosen');
 assert.equal(run("stopResult(b,stops,'Live').p"),undefined);
 assert.equal(run("stopResult(a,[stops[0],{...stops[1],x:110}],'Live').p"),undefined);
 assert.equal(run("s.radius=40;stopResult(a,stops,'Live').value"),'Outside radius');
 assert.equal(run("s.radius=400;stopResult(a,stops.slice().reverse(),'Live').p.name"),'Chosen')
});


test('Shared radii accept only whole metres for chosen homes and preserve old shared presets',()=>{
 const {run,load,context}=application();load('share');
 run("const start=()=>({radii:{}}),s={watch:[]},keys=[],minZoom=-4,homes=[{},{}],newPrefs=()=>({}),baseView={mode:'sale',x:0,y:0,z:0,status:0,days:7,kind:0,min:0,max:0,beds:0,bath:0,radius:800,yard:false,layers:[],picks:[0,1]}");
 assert.equal(run("unpackView(baseView).fresh.radius"),800);
 assert.equal(run("unpackView({...baseView,radii:{0:100,1:3000}}).fresh.radii[1]"),3000);
 for(const radii of [{0:-100},{1:3001},{2:700},{0:99},{1:'120'},{0:100.2},[500,720],null]){
  context.radii=radii;
  assert.throws(()=>run("unpackView({...baseView,radii})"),/Invalid home radius/)
 }
});

