import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import vm from 'node:vm';
const file=n=>readFileSync(new URL('../docs/'+n,import.meta.url));
const code=n=>file(n+'.js').toString();
function context(){
 const sandbox=vm.createContext({Intl,units:.8635,clamp:(x,l,h)=>Math.max(l,Math.min(h,x))});
 const run=x=>vm.runInContext(x,sandbox);
 for(const n of ['network','quality','fit','geo'])run(code(n));
 run(code('layers').split('\n')[0]);
 run(code('pair').split('document.addEventListener')[0]);
 return {sandbox,run}
}
function fixture(){
 const {run,sandbox}=context();
 run(code('nearby').match(/function nearbyPoints.*\n/)[0]);
 run(code('connections').split('const linksMap=')[0]);
 run(`
 const baseline=false,picks=[0,1],homes=[{id:0,x:0,y:0},{id:1,x:600,y:0},{id:2,x:500,y:500}];
 const s={left:'detail',focus:1,radius:400},home=()=>homes[s.focus];
 const len=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const ordered=()=>s.layers,retail={cafe:'Cafés'},shopBounds=p=>p.x>=-2048&&p.x<6144&&p.y>=-4096&&p.y<2048;
 const at=(x,category)=>({name:category+x,x,y:0,category});
 const prefs={closest:false,categories:['library','family','cafe']},placeTypes={library:'Libraries',family:'EarlyON',...retail};
 const config={places:{items:[at(510,'library'),at(68,'library'),at(250,'family'),at(700,'cafe')]},dev:{label:'Files'},school:{label:'Schools'}};
 const live={status:'Live',fetchedAt:new Date().toISOString()};
 const layersData={places:live,dev:{...live,items:[{id:33,addresses:[at(10,'dev'),at(595,'dev')]}]},school:{status:'Simulated'}};
 const shopData={...live};
 function measure(h,t){return t==='school'?{p:at(105,'school')}:nearbyPoints(h,t)[0]}
 s.layers=['reach','places','flood','dev','school'];
 const lookup=(id,c)=>lineRows(homes[id]).find(r=>r.category===c)
 `);
 return {sandbox,run}
}
test('Each home chooses its own nearest point and proposal address. Shared points keep both identities',()=>{
 const {run}=fixture();
 assert.equal(run('lineRows(homes[0]).map(r=>r.category).join()'),'library,family,cafe,dev,school');
 assert.equal(run("lookup(0,'library').p.x"),68);assert.equal(run("lookup(1,'library').p.x"),510);
 assert.equal(run("lookup(0,'dev').p.x"),10);assert.equal(run("lookup(1,'dev').p.x"),595);
 assert.equal(run("lookup(0,'family').p"),run("lookup(1,'family').p"));
 assert.notEqual(run("lookup(0,'family').routeKey"),run("lookup(1,'family').routeKey"));
 assert.equal(run("lookup(0,'cafe').p"),undefined);assert.equal(run("lookup(1,'cafe').allowWalk"),true);
 assert.equal(run("lookup(0,'school').allowWalk"),false);
 assert.equal(run("s.layers=['flood','reach'];lineRows(homes[0]).length"),0)
});
test('Switching, inspecting a third listing and closing it keep the original pair in order',()=>{
 const {run}=fixture();
 for(const [focus,ids] of [[1,'0,1'],[0,'0,1'],[2,'0,1,2'],[null,'0,1']]){
  assert.equal(run('s.focus='+focus+';mapHomes().map(h=>h.id).join()'),ids);
  assert.equal(run('picks.join()'),'0,1')
 }
 assert.equal(run('s.left="";picks.pop();mapHomes().length'),0)
});
test('Only enabled categories within the inclusive radius get lines. Missing coverage remains explicit',()=>{
 const {run}=fixture();
 run("s.layers=['places'];prefs.categories=['library'];s.radius=68*units");
 assert.equal(run("lineRows(homes[0]).length"),1);
 assert.equal(run("lookup(0,'library').p.x"),68);
 assert.equal(run("s.radius-=0.01;lookup(0,'library').gap"),'None mapped in radius');
 assert.equal(run("lineRows({x:9000,y:9000})[0].gap"),'Out of coverage');
 assert.equal(run("prefs.categories=['cafe'];lineRows({x:-2100,y:0})[0].gap"),'Out of coverage')
});
test('Loading or unavailable feeds cannot leave live lines. Stale or illustrative points cannot inherit route times',()=>{
 const {run}=fixture();
 for(const status of ['Stale','Simulated','Unavailable','Checking']){
  run("layersData.places={...live,status:'"+status+"'}");
  const row=run("lookup(0,'library')");
  assert.ok(!row.allowWalk);
  if(['Checking','Unavailable'].includes(status))assert.ok(!row.p&&row.gap);
  else assert.equal(row.status,status);
  assert.equal(run("lookup(1,'cafe').allowWalk"),true)
 }
});
test('Walk times follow pedestrian paths around a barrier and include access links, never bicycle shortcuts',()=>{
 const {run}=context();
 run('const g=makeGraph({nodes:[[0,0],[0,100],[120,100],[120,0]],arcs:[[0,1,1],[1,2,1],[2,3,1],[0,3,6]]})');
 const route=run('walkRoute(g,{x:-10,y:0},{x:125,y:0})');
 assert.equal(route.metres,335*.8635);assert.equal(route.minutes,4);
 assert.equal(run('walkRoute(g,{x:-10,y:0},{x:0,y:100}).minutes'),2);
 assert.equal(run('g.walkTrees.size'),1);
 assert.equal(run('walkRoute(g,{x:0,y:0},{x:0,y:0})'),null)
});
test('Disconnected paths, excessive snaps, invalid endpoints and cycle-only networks return unavailable',()=>{
 const {run}=context();
 run('const g=makeGraph({nodes:[[0,0],[0,100],[40,100],[40,0]],arcs:[[0,1,1],[2,3,1],[0,3,6]]});const a={x:0,y:0},b={x:0,y:100}');
 for(const args of ['a,{x:40,y:0}','a,{x:-88,y:100}','{x:-88,y:0},b','null,b','a,{x:Infinity,y:0}'])assert.equal(run('walkRoute(g,'+args+')'),null);
 assert.equal(run('walkRoute(makeGraph({nodes:[[0,0],[0,100]],arcs:[[0,1,6]]}),a,b)'),null);
 assert.ok(run('walkRoute(g,a,{x:-86,y:100})'))
});
test('Bundled Northern District Library walk is 809 m via the graph, distinct from its 550 m map line',()=>{
 const {run,sandbox}=context();
 sandbox.data=JSON.parse(gunzipSync(file('network.bin')));
 run(code('sample'));
 run("const a={x:POINTS.groups[0][0][0],y:POINTS.groups[0][0][1]},b=project(-79.400064,43.708270)");
 assert.equal(run('Math.round(Math.hypot(a.x-b.x,a.y-b.y)*units/10)*10'),550);
 const walk=run('walkRoute(makeGraph(data),a,b)');
 assert.equal(Math.round(walk.metres),809);assert.equal(walk.minutes,11);
 assert.ok(walk.access.every(gap=>gap<=75))
});
test('Both radii fit around each selected home on desktop and phone when the map extent permits',()=>{
 const {run,sandbox}=context();
 const pair=[{x:1382,y:-430},{x:886,y:527}];
 for(const [w,h,box] of [[1280,600,{left:365,right:1200,top:70,bottom:510}],[375,540,{left:12,right:320,top:98,bottom:270}]]){
  for(const radius of [400,800,1500])for(const selected of pair){
   Object.assign(sandbox,{w,h,box,pair,radius,selected});
   // The mobile bottom sheet gives the 1.5 km view eight more percent of the map height.
   const extra=w<900&&radius===1500?h*.08:0;
   sandbox.frame=pad=>({left:box.left+pad-12,right:box.right-pad+12,top:box.top+pad-12,bottom:box.bottom+extra-pad+12});
   const fit=run('fitHomeFrame(pair,radius,selected,w,h,frame)');
   const limit=sandbox.frame(3);
   assert.ok(!fit.clipped);
   const k=run('scaleAt(w,h,'+fit.z+')');
   for(const p of pair){
    const x=w/2+(p.x-fit.x)*k,y=h/2+(p.y-fit.y)*k,r=radius*k/.8635;
    assert.ok(x-r>=limit.left-.01&&x+r<=limit.right+.01&&y-r>=limit.top-.01&&y+r<=limit.bottom+.01)
   }
  }
 }
 assert.ok(run('homeView(pair,1500,selected,375,540,{left:20,right:80,top:100,bottom:130}).clipped'))
});

function walkJobs(){
 const {sandbox,run}=context(),sent=[],timeouts=[];
 let now=0;
 Object.assign(sandbox,{
  $:()=>null,Date:{now:()=>now},clearTimeout:()=>{},
  setTimeout:f=>timeouts.push(f),ensureNetwork:()=>({postMessage:job=>sent.push(job)})
 });
 const source=code('connections');
 run(source.slice(source.indexOf('const linksMap='),source.indexOf('function networkStamp')));
 run(source.slice(source.indexOf('function walkText'),source.indexOf('function driveField')));
 run("function refreshWalkReadouts(){};const row={h:{x:1,y:2,addr:'Home'},p:{x:3,y:4,name:'Point'},allowWalk:true,routeKey:'a'}");
 return {sent,timeouts,run,advance:ms=>{now+=ms}}
}
function localWalk(){
 const jobs=walkJobs();
 jobs.run(`
 const document={documentElement:{dataset:{localDrive:'mock'}}},location={hostname:'127.0.0.1'};
 Object.assign(row,{mockTripEligible:true,metres:550,status:'Snapshot'});
 `);
 return jobs
}
test('Local mock walks appear only for eligible locations, never as mapped paths or cached route results',()=>{
 const {run,sent}=localWalk();
 run("const school={...row,status:'Simulated',allowWalk:false};requestWalk(school)");
 assert.equal(sent.length,0);
 assert.match(run('walkField(school)'),/Walk .*Mock.*≈ 9 min · 660 m/);
 assert.match(run('walkSourceNote(school)'),/Illustrative location.*1.2 × straight-line.*4.8 km\/h.*without a mapped path/);
 assert.equal(run('walkCache.size'),0);
 run('requestWalk(row)');
 assert.match(run('walkField(row)'),/Walk route.*Checking paths/);
 run('receiveWalk({id:1,route:{metres:809,minutes:11}})');
 assert.match(run('walkField(row)'),/Walk route.*11 min · 809 m/);
 assert.doesNotMatch(run('walkField(row)'),/Mock/);
 assert.match(run('walkField(school)'),/Mock.*9 min · 660 m/);
 assert.doesNotMatch(run("walkField({...school,status:'Stale',mockTripEligible:false})"),/Mock/);
 for(const mode of ['demo','']){
  run("document.documentElement.dataset.localDrive='"+mode+"'");
  assert.match(run('walkField(school)'),/Unavailable/)
 }
});
test('Failed local walks show mock values only after failure, and a successful retry supersedes them',()=>{
 for(const failure of ['timeout','worker','no path','error','invalid','startup']){
  const {run,timeouts,advance}=localWalk();
  if(failure==='startup')run("ensureNetwork=()=>{throw Error('No worker')}");
  run('requestWalk(row)');
  if(failure==='timeout')timeouts[0]();
  if(failure==='worker')run('failWalks()');
  if(failure==='no path')run('receiveWalk({id:1,route:null})');
  if(failure==='error')run("receiveWalk({id:1,error:'Unavailable'})");
  if(failure==='invalid')run('receiveWalk({id:1,route:{metres:0,minutes:NaN}})');
  assert.match(run('walkField(row)'),/Mock.*9 min · 660 m/,failure);
  assert.equal(run("walkCache.get('a')"),null);
  assert.match(run('walkSourceNote(row)'),/No walking route returned/);
  run('receiveWalk({id:1,route:{metres:999,minutes:12}})');
  assert.match(run('walkField(row)'),/Mock/);
  if(failure==='timeout'){
   advance(16000);run('requestWalk(row)');
   assert.match(run('walkField(row)'),/Checking paths/);
   run('receiveWalk({id:2,route:{metres:809,minutes:11}})');
   assert.match(run('walkField(row)'),/Walk route.*11 min · 809 m/);
   assert.doesNotMatch(run('walkField(row)'),/Mock/)
  }
 }
});
test('Timeout, late worker replies, retry and worker failure keep estimates isolated',()=>{
 const {sent,timeouts,run,advance}=walkJobs();
 run('requestWalk(row);requestWalk(row)');
 assert.equal(sent.length,1);
 assert.equal(JSON.stringify(sent[0]),'{"kind":"walkLine","id":1,"from":{"x":1,"y":2},"to":{"x":3,"y":4}}');
 assert.equal(run('walkText(row)'),'Checking paths…');
 timeouts[0]();
 run('receiveWalk({id:1,route:{minutes:9,metres:702}});requestWalk(row)');
 assert.equal(run('walkText(row)'),'Unavailable');assert.equal(sent.length,1);
 advance(16000);
 run("requestWalk(row);requestWalk({...row,routeKey:'b',p:{x:9,y:8}})");
 assert.equal(sent.length,3);
 run('receiveWalk({id:2,route:{minutes:6,metres:441}});failWalks()');
 assert.equal(run('walkText(row)'),'≈ 6 min · 441 m');
 assert.equal(run("walkText({...row,routeKey:'b'})"),'Unavailable');
 assert.equal(run("walkText({...row,allowWalk:false})"),'Unavailable');
 assert.equal(run('pendingWalks.size'),0)
});
test('No route and failed worker startup do not fall back to straight-line times',()=>{
 const {sent,run,advance}=walkJobs();
 run('requestWalk(row);receiveWalk({id:1,route:null})');
 advance(30000);run('requestWalk(row)');
 assert.equal(sent.length,1);assert.equal(run('walkText(row)'),'Unavailable');
 run("ensureNetwork=()=>{throw Error('Worker unavailable')};const other={...row,routeKey:'b'};requestWalk(other)");
 assert.equal(run('walkText(other)'),'Unavailable');
 assert.equal(run('pendingWalks.size'),0)
});

test('Walking preview returns the ordered foot edges only and reverses with the endpoints',()=>{
 const {run}=context();
 run('const g=makeGraph({nodes:[[0,0],[0,100],[120,100],[120,0]],arcs:[[0,1,1],[1,2,1],[2,3,1],[0,3,6]]});const a={x:-10,y:0},b={x:125,y:0}');
 const get=args=>JSON.parse(run('JSON.stringify(walkRoute(g,'+args+'))'));
 const forward=get('a,b'),back=get('b,a');
 assert.deepEqual(forward.path,[[0,0],[0,100],[120,100],[120,0]]);
 assert.deepEqual(back.path,forward.path.slice().reverse());
 assert.equal(forward.metres,back.metres);
 assert.equal(run("distances(g,a,'walking','departure',600).parent"),null);
});
test('Four location travel filter considers the final area for matches, close misses and gaps',()=>{
 const {run}=context();
 run(`
 const letters=['A','B','C','D'],prefs={limit:true,dests:[10,15,20,30].map(minutes=>({minutes}))},active=()=>true;
 const s={kind:-1,mode:'sale',status:0,min:0,max:0},baseline=false,homes=[0,35,65].map((x,id)=>({id,x,y:10,mode:'sale',status:0,price:100}));
 let filtered=[];
 const shape=x=>[[[{x:-100,y:-100},{x,y:-100},{x,y:100},{x:-100,y:100},{x:-100,y:-100}]]];
 const layersData={reach:{shapes:[100,100,50,15].map(shape)}};
 classify()
 `);
 assert.equal(run('filtered.length'),1);
 assert.equal(run('misses.size'),1);
 assert.equal(run('misses.get(1)'),'Outside D · 30 min');
 run(`
 const cell=512*1024+512;
 Object.assign(layersData.reach,{network:true,zones:[0,1,2,3].map(i=>({step:100,grid:new Set(i===3?[]:[cell]),coverage:new Set()}))});
 reachCache.clear();classify()
 `);
 assert.equal(run('unknownReach.length'),3);
 assert.equal(run('filtered.length+misses.size'),0)
});
test('The connector switch only draws eligible points, preserving the underlying category list',()=>{
 const {run}=fixture();
 run(code('connections').match(/const drawnRows=.*\n/)[0]);
 assert.equal(run('drawnRows(lineRows(homes[1])).length'),0);
 assert.equal(run("prefs.closest=true;drawnRows(lineRows(homes[1])).map(r=>r.category).join()"),'library,family,dev');
 assert.equal(run("lineRows(homes[1]).find(r=>r.category==='cafe').p.name"),'cafe700');
 assert.equal(run("s.layers=['places'];prefs.categories=['family'];drawnRows(lineRows(homes[1])).map(r=>r.category).join()"),'family');
 assert.equal(run("prefs.closest=false;drawnRows(lineRows(homes[1])).length"),0);
 assert.equal(run("lineRows(homes[1])[0].distance"),'300 m')
});


test('The switch locks both custom radii and the single listing without erasing saved values or distance results',()=>{
 const {run}=fixture();
 run('prefs.closest=true;setHomeRadius(homes[0],260);setHomeRadius(homes[1],590);prefs.closest=false');
 assert.equal(run('canEditRadius(0)||canEditRadius(1)'),false);
 run('setHomeRadius(homes[0],800);setHomeRadius(homes[1],800)');
 assert.equal(run('picks.map(i=>radiusFor(homes[i])).join()'),'260,590');
 assert.equal(run("lookup(0,'library').p.x"),68);
 run('picks.pop();s.focus=0;setHomeRadius(home(),500)');
 assert.equal(run('ownsRadius(0)&&!canEditRadius(0)&&radiusFor(home())===260'),true);
 assert.equal(run('prefs.closest=true;canEditRadius(0)&&radiusFor(home())===260'),true)
});
test('A single open home can be resized at 1/2 and keeps its own cutoff after a second pick',()=>{
 const {run}=fixture();
 run('prefs.closest=true;picks.pop();s.focus=0');
 assert.equal(run('canEditRadius(0)'),true);
 assert.equal(run('canEditRadius(1)'),false);
 run('setHomeRadius(home(),175)');
 assert.equal(run('radiusFor(home())'),175);
 assert.equal(run("lookup(0,'family').p"),undefined);
 assert.equal(run('s.radius'),400);
 run('s.focus=1');
 assert.equal(run('canEditRadius(0)'),false);
 assert.equal(run('canEditRadius(1)'),true);
 run('setHomeRadius(home(),520);picks.push(1);s.focus=2');
 assert.equal(run('canEditRadius(2)'),false);
 assert.equal(run('canEditRadius(0)&&canEditRadius(1)'),true);
 assert.equal(run('radiusFor(homes[0])'),175);
 assert.equal(run('radiusFor(homes[1])'),520);
 run('setHomeRadius(homes[1],365)');
 assert.equal(run('radiusFor(homes[0])'),175);
 assert.equal(run('radiusFor(homes[1])'),365);
 run("picks.pop();s.left=''");
 assert.equal(run('canEditRadius(0)'),false)
});
test('Independent radii follow listing IDs and apply to the nearest mapped points, including exact boundaries',()=>{
 const {run}=fixture();
 run('prefs.closest=true;setHomeRadius(homes[0],150);setHomeRadius(homes[1],733)');
 assert.equal(run("lookup(0,'family').p"),undefined);
 assert.equal(run("lookup(1,'family').p.x"),250);
 run('picks.reverse(); s.focus=0');
 assert.equal(run('radiusFor(home())'),150);
 assert.equal(run('radiusLabel(homes[picks[0]])'),'733 m');
 run('setHomeRadius(homes[0],216);setHomeRadius(homes[1],302)');
 assert.equal(run("lookup(0,'family').p.x"),250);
 assert.equal(run("lookup(1,'family').p"),undefined);
 run("config.places.items[2].x=216/units");
 assert.equal(run("lookup(0,'family').metres"),216);
 run('picks.splice(0,2,0,2);s.radii=pickedRadii(s.radii,picks)');
 assert.equal(run('radiusFor(homes[2])'),400);
 assert.equal(run('radiusFor(homes[0])'),216);
 assert.equal(run('radiusFor(homes[1])'),400);
 run('setHomeRadius(homes[1],1666);setHomeRadius(homes[0],0);setHomeRadius(homes[2],3001)');
 assert.equal(run('JSON.stringify(s.radii)'),'{"0":216}');
 run('setHomeRadius(homes[0],400)');
 assert.equal(run('JSON.stringify(s.radii)'),'{}')
});
test('Fit both includes the full extent of the larger off-centre ring whichever home is read',()=>{
 const {run,sandbox}=context();
 const pair=[{x:1382,y:-430,r:360},{x:886,y:527,r:1150}];
 const box={left:368,right:976,top:21,bottom:501};
 for(const selected of pair){
  Object.assign(sandbox,{box,pair,selected});
  const fit=run('homeView(pair,p=>p.r,selected,1280,600,box)');
  assert.ok(!fit.clipped);
  const scale=run('scaleAt(1280,600,'+fit.z+')');
  for(const p of pair){
   const x=640+(p.x-fit.x)*scale,y=300+(p.y-fit.y)*scale,r=p.r*scale/.8635;
   assert.ok(x-r>=box.left-.01&&x+r<=box.right+.01&&y-r>=box.top-.01&&y+r<=box.bottom+.01)
  }
 }
});

