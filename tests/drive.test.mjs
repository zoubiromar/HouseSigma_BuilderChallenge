import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createLocalApp,googleTransport,compute,tripRequest} from '../backend/local-routes.mjs';

const source=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8');
const sample={id:0,home:'18 Aster Mews',place:'Northern District Library',lat:43.708270,lng:-79.400064,status:'Snapshot'};
const data=()=>Response.json({routes:[{duration:'315.5s',distanceMeters:1172,other:'never forward'}]});
const coordinates=[[43.7125,-79.4]];
function inlineDrive(){
 const ctx=vm.createContext({units:1,len:(h,p)=>Math.hypot(h.x-p.x,h.y-p.y),escapeHTML:s=>s.replaceAll('"','&quot;'),
  document:{documentElement:{dataset:{localDrive:'mock'}}},location:{hostname:'127.0.0.1'}});
 const run=code=>vm.runInContext(code,ctx);
 run(source('geo.js'));
 const app=source('connections.js');
 run(app.slice(app.indexOf('function setTrip'),app.indexOf('function lineRows')));
 run(app.slice(app.indexOf('function localDriveMode'),app.indexOf('function showPointTrip')));
 run(`const h={id:0,addr:'Example home',x:0,y:0},point={name:'Library',x:550,y:0};
  const field=(status='Snapshot',x=550,inside=true)=>driveField(setTrip({h,status},h,{...point,x},status,inside))`);
 return run
}
test('Mock drive appears inline, varies by distance and needs neither a route request nor a walk result',()=>{
 const run=inlineDrive();
 const html=run('field()');
 assert.match(html,/Mock/);assert.match(html,/≈ 2 min · 720 m/);
 assert.doesNotMatch(html,/button|form|Google|Try mock|Check time/);
 assert.match(run("field('Live',1100)"),/≈ 4 min · 1.43 km/);
 assert.match(run("field('Simulated',1)"),/Mock.*≈ 1 min · 10 m/);
 for(const expr of ["field('Stale')","field('Unavailable')","field('Loading')","field('Snapshot',0)","field('Live',550,false)","field('Live',99999)","field('Live',NaN)"]){
  assert.match(run(expr),/Unavailable/);assert.doesNotMatch(run(expr),/Mock| min · /)
 }
});
test('Only the configured local demo offers a separate request and it never substitutes a mock estimate',()=>{
 const run=inlineDrive();
 run("document.documentElement.dataset.localDrive='demo'");
 const html=run('field()');
 assert.match(html,/form.*action="\/drive".*method="post".*target="_blank".*Check time/);
 assert.doesNotMatch(html,/Mock| min · /);
 assert.match(run("field('Simulated')"),/Unavailable/);
 assert.match(run("field('Stale')"),/Unavailable/);
 assert.match(run("document.documentElement.dataset.localDrive='';field()"),/Unavailable/);
 assert.match(run("document.documentElement.dataset.localDrive='mock';location.hostname='example.invalid';field()"),/Unavailable/)
});
async function setup(t,options={}){
 const app=await createLocalApp(options);
 await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve));
 t.after(()=>{app.closeAllConnections();app.close()});
 const origin='http://127.0.0.1:'+app.address().port;
 const read=path=>fetch(origin+path,{redirect:'error'});
 const post=(trip=sample,add={},path='/api/drive')=>fetch(origin+path,{
  method:'POST',redirect:'error',headers:{origin,'content-type':'application/json','x-nearby-drive':options.mode||'mock',...add},
  body:path==='/drive'?new URLSearchParams({trip:JSON.stringify(trip)}):JSON.stringify(trip)
 });
 const form=trip=>post(trip,{'content-type':'application/x-www-form-urlencoded'},'/drive');
 return {read,post,form,origin}
}

test('Compute Routes payload uses the listed home, latitude before longitude and fixed driving options',()=>{
 const body=tripRequest(sample,coordinates);
 assert.deepEqual(body,{origin:{location:{latLng:{latitude:43.7125,longitude:-79.4}}},
  destination:{location:{latLng:{latitude:43.70827,longitude:-79.400064}}},
  travelMode:'DRIVE',routingPreference:'TRAFFIC_UNAWARE',computeAlternativeRoutes:false});
 for(const bad of [{id:-1},{id:2},{id:'0'},{id:0.5},{status:'Stale'},{status:'Simulated'},{status:'Unavailable'},
  {lat:sample.lng,lng:sample.lat},{lat:43.9},{lng:-79.45},{lat:'43.7'},{lat:null},{lat:NaN},
  {lng:Infinity},{origin:[43.71,-79.39]},{customPin:true},{place:''},{url:'elsewhere'}]){
   assert.equal(tripRequest({...sample,...bad},coordinates),null)
 }
 assert.equal(tripRequest(sample,[[43.66,-79.42]]),null)
});
test('Mock-only server cannot invoke a supplied transport, including on route-page open',async t=>{
 let calls=0;
 const {form,post,read}=await setup(t,{mode:'mock',transport:()=>{calls++;throw Error()}});
 const map=await read('/docs/');
 assert.match(map.headers.get('content-security-policy'),/connect-src 'self'/);
 assert.match(await map.text(),/data-local-drive="mock"/);
 const preview=await form({...sample,place:'A & B <script>alert(1)<\/script>'});
 assert.equal(preview.status,200);const page=await preview.text();
 assert.match(page,/data-mode="mock"/);assert.match(page,/&lt;script&gt;/);
 assert.doesNotMatch(page,/<script>alert|id="map"|maps\.googleapis\.com|<canvas/);
 assert.equal((await read('/backend/local-routes.mjs')).status,404);
 assert.equal((await read('/docs/.env')).status,404);
 assert.equal((await read('/api/drive')).status,404);
 const reply=await post();
 assert.equal(reply.headers.get('cache-control'),'no-store');
 const example=await reply.json();
 assert.equal(example.mode,'mock');assert.equal(example.seconds,283);assert.equal(example.metres,1640);assert.equal(calls,0)
});
test('Demo path uses injected fake fetch only, fixed URL and minimal response headers, no names or search data',async t=>{
 // Never resolve a real credential or external fetch in a test.
 let observed=[];
 const marker='inert-fixture-for-unit-test';
 const send=googleTransport(marker,async(url,init)=>{
  observed.push({url,init});return data()
 });
 const {form,post,read}=await setup(t,{mode:'demo',transport:send});
 const markup=await (await form(sample)).text();
 assert.match(markup,/data-mode="demo"/);assert.ok(!markup.includes(marker));
 assert.equal(observed.length,0);
 assert.ok(!(await (await read('/docs/')).text()).includes(marker));
 const response=await post();
 const result=await response.json();
 assert.equal(response.status,200);
 assert.deepEqual(Object.keys(result).sort(),['checkedAt','metres','mode','seconds']);
 assert.equal(result.seconds,315.5);assert.equal(result.metres,1172);assert.equal(result.mode,'demo');
 assert.ok(Number.isFinite(Date.parse(result.checkedAt)));
 assert.equal(observed.length,1);
 const {url,init}=observed[0];
 assert.equal(url,'https://routes.googleapis.com/directions/v2:computeRoutes');
 assert.equal(init.headers['X-Goog-FieldMask'],'routes.duration,routes.distanceMeters');
 assert.ok(init.headers['X-Goog-Api-Key']===marker);
 assert.equal(init.method,'POST');assert.equal(init.redirect,'error');
 assert.doesNotMatch(init.body,/Aster|Northern|mock|custom|fixture|LatLng/);
 const a=JSON.parse(init.body);
 assert.equal(a.destination.location.latLng.longitude,sample.lng);
 const library=vm.runInNewContext(source('geo.js').split('const inToronto')[0]+';lonLat({x:1382,y:-430})');
 assert.equal(a.origin.location.latLng.longitude,library[0]);
 assert.equal(a.origin.location.latLng.latitude,library[1]);
 await post({...sample,id:4,home:'30 Harper Gate'});
 assert.notDeepEqual(JSON.parse(observed[1].init.body).origin,a.origin)
});
test('Route service fails closed for missing transport, other origins, wrong mode, bad types, excessive payloads and private pins',async t=>{
 await assert.rejects(createLocalApp({mode:'demo'}),/Explicit/);
 let called=0;
 const {post}=await setup(t,{mode:'demo',transport:async()=>{called++;return data()}});
 for(const [trip,headers,code] of [[sample,{origin:'https://example.invalid'},403],[sample,{'sec-fetch-site':'cross-site'},403],
  [sample,{'x-nearby-drive':'mock'},415],[sample,{'content-type':'text/plain'},415],
  [{...sample,place:'X'.repeat(2300)},{},413],[{...sample,pins:[]},{},400],[{...sample,lat:0},{},400]]){
   assert.equal((await post(trip,headers)).status,code)
 }
 assert.equal(called,0)
});
test('Missing routes, malformed values, rate limits and provider errors have no invented timing or raw upstream detail',async()=>{
 for(const [make,reason] of [
  [()=>Response.json({routes:[]}), 'noRoute'],[()=>Response.json({}),'noRoute'],
  [()=>Response.json({routes:[{duration:'-2s',distanceMeters:1}]}),'invalid'],
  [()=>Response.json({routes:[{duration:'0s',distanceMeters:12}]}),'invalid'],
  [()=>Response.json({routes:[{duration:'120s',distanceMeters:0}]}),'invalid'],
  [()=>Response.json({routes:[{duration:'1m',distanceMeters:317}]}),'invalid'],
  [()=>Response.json({routes:[{duration:'1s'}]}),'invalid'],
  [()=>new Response('sensitive provider detail',{status:403}),'access'],
  [()=>new Response('sensitive provider detail',{status:429}),'quota'],
  [()=>new Response('sensitive provider detail',{status:500}),'provider'],
  [()=>new Response('unreadable'),'provider'],
  [()=>{throw Error('sensitive provider detail')},'provider'],
  [()=>{throw new DOMException('upstream','TimeoutError')},'timeout']]){
   let n=0;
   const result=await compute({},()=>{n++;return make()});
   assert.equal(n,1);assert.ok(result.status>=400);
   assert.deepEqual(result.data,{error:reason})
 }
});
test('Overlapping attempts are blocked, and failures count against the ten-request session cap',async t=>{
 let calls=0,release,started;
 const first=new Promise(r=>{started=r});
 const {post}=await setup(t,{mode:'demo',transport:async()=>{
  calls++;if(calls===1){started();await new Promise(resolve=>{release=resolve})}
  return new Response(null,{status:503})
 }});
 const pending=post();await first;
 try{assert.equal((await (await post()).json()).error,'busy')}finally{release()}
 assert.equal((await pending).status,502);
 for(let i=1;i<10;i++)assert.equal((await post()).status,502);
 assert.equal((await (await post()).json()).error,'limit');
 assert.equal(calls,10)
});
test('Standalone result UI makes no automatic call, replaces empty values on success and clears on failures',async()=>{
 for(const mode of ['mock','demo']){
  const nodes={};
  const get=key=>nodes[key]??={dataset:{trip:JSON.stringify(sample)},classList:{add(){},remove(){}},addEventListener(k,fn){this[k]=fn}};
  const trigger=get('#calculate'),listeners={};
  let calls=0,response,expire;
  const context=vm.createContext({Date,Intl,AbortSignal,document:{documentElement:{dataset:{mode}},querySelector:get},
   setTimeout(fn){expire=fn;return 1},clearTimeout(){expire=null},
   window:{addEventListener(k,fn){listeners[k]=fn}},fetch:async(url,options)=>{
    assert.equal(url,'/api/drive');assert.equal(options.cache,'no-store');assert.equal(options.headers['X-Nearby-Drive'],mode);
    calls++;return response
   }});
  vm.runInContext(source('drive.js'),context);
  assert.equal(calls,0);
  response=Response.json({error:'timeout'},{status:504});
  await trigger.click();
  assert.equal(get('#state').textContent,'Unavailable');assert.equal(get('#duration').textContent,'—');
  assert.equal(trigger.disabled,false);
  response=Response.json({mode,metres:1830,seconds:332,checkedAt:new Date().toISOString()});
  await Promise.all([trigger.click(),trigger.click()]);
  assert.equal(calls,2);assert.equal(trigger.hidden,true);
  assert.equal(get('#duration').textContent,'≈ 6 min');assert.equal(get('#road').textContent,'1.83 km');
  assert.equal(get('#attribution').hidden,mode==='mock');
  assert.match(get('#feedback').textContent,mode==='mock'?/Fictional/:/Google Maps/);
  if(mode==='mock'){
   assert.match(get('#state').textContent,/^Mock/);assert.equal(expire,undefined)
  }else{
   assert.match(get('#state').textContent,/^Live/);expire();
   assert.match(get('#state').textContent,/^Stale/);
   assert.equal(trigger.hidden,false);
   response=Response.json({mode,metres:1830,seconds:332,checkedAt:'2099-01-01T00:00:00.000Z'});
   await trigger.click();
   assert.equal(get('#state').textContent,'Unavailable');
   assert.equal(get('#duration').textContent,'—')
  }
  listeners.pagehide();assert.equal(get('#duration').textContent,'—')
 }
});
test('Shared child-care control uses the same toggle and pressed state on both sides',()=>{
 const ui=source('ui.js');
 const nodes={'#tools':{},'#status':{}};
 const ctx=vm.createContext({$:q=>nodes[q],active:k=>ctx.enabled.has(k),enabled:new Set(['school']),env:{},visible:[{}],
  ic:name=>name,btn:(a,icon,style,title,attr)=>'<button data-act="'+a+'" '+attr+'>'+icon+'</button>',baseline:false});
 vm.runInContext(ui.slice(ui.indexOf('function tools()'),ui.indexOf('function render(')),ctx);
 for(const on of [false,true,false]){
  if(on)ctx.enabled.add('care');else ctx.enabled.delete('care');
  vm.runInContext('tools()',ctx);
  const html=nodes['#tools'].innerHTML;
  assert.ok(html.startsWith('<button data-act="toggle:care" aria-pressed="'+on+'">care</button><button data-act="toggle:school" aria-pressed="true">school</button>'))
 }
 ctx.baseline=true;vm.runInContext('tools()',ctx);assert.doesNotMatch(nodes['#tools'].innerHTML,/toggle:care/)
});


test('Showcase serves the Pages app and only allows the three public data hosts alongside mock timing',async t=>{
 let invoked=false;
 const {read,post,form}=await setup(t,{mode:'showcase',transport:()=>{invoked=true;throw Error()}});
 const page=await read('/docs/?demo=compare');
 assert.equal(page.status,200);
 assert.equal(await page.text(),source('index.html'));
 assert.equal(page.headers.get('content-security-policy').split('; ').find(v=>v.startsWith('connect-src')),
  "connect-src 'self' https://gis.toronto.ca https://services1.arcgis.com https://tiles.openfreemap.org");
 assert.equal((await post()).status,405);
 assert.equal((await form()).status,405);
 assert.equal((await read('/backend/server.mjs')).status,404);
 assert.equal(invoked,false);
 const run=inlineDrive();
 run("document.documentElement.dataset={};document.body={dataset:{routePreview:'mock'}};location.hostname='zoubiromar.github.io'");
 assert.match(run("field('Live')"),/mockDrive/);
 assert.doesNotMatch(run("field('Live')"),/form|Google|Check time/);
 assert.doesNotMatch(run("field('Stale')"),/mockDrive/)
});
