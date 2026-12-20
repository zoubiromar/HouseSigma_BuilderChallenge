import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {applications,travel,travelPayload,nextArrival,server,google,publicMapToken} from '../backend/server.mjs';
const source=name=>readFileSync(new URL('../docs/'+name+'.js',import.meta.url),'utf8');
const ctx=vm.createContext({console,URL,arcBase:'',trcaService:'',units:.8635,clamp:(x,a,b)=>Math.max(a,Math.min(x,b))});
const run=s=>vm.runInContext(s,ctx);
run(source('layers').split('\n')[0]+'\n'+source('geo')+'\n'+source('feeds'));
test('Local projection round trip and independent Toronto library XY control',()=>{
 assert(run('Math.abs(mtm(317474.975,4840344.988)[0]+79.342736826)<1e-6 && Math.abs(mtm(317474.975,4840344.988)[1]-43.702947409)<1e-6'));
 assert(run('Math.abs(lonLat(project(-79.4,43.7))[1]-43.7)<1e-9'));
 assert.throws(()=>run('mtm(4840344,317475)'));assert.throws(()=>run('mtm(null,null)'));
 assert.throws(()=>run('linePoints([[43.7,-79.3],[43.8,-79.4]])'));
 assert(!run('inWindow(project(-79.5,43.71))'));
});
test('Toronto file deduplication, omission of missing coordinates and off-site links',()=>{
 const ok={'APPLICATION#':'test',STREET_NAME:'Brownlow',WARD_NUMBER:'12',X:313536.724,Y:4840572.764,APPLICATION_URL:'https://example.com'};
 ctx.rows=[ok,ok,{...ok,'APPLICATION#':'b',X:null}];
 const data=run('devRecords(rows)');
 assert.equal(data.items.length,1);assert.equal(data.rejected,1);assert.equal(data.items[0].url,'');
 assert.equal(run('devExamples.length'),6)
});
test('Point in a polygon, a hole, another island, both shapes, and boundary proximity',()=>{
 run('const rect=(a,b)=>[{x:a,y:a},{x:b,y:a},{x:b,y:b},{x:a,y:b}];const multi=[[rect(0,100),rect(20,30)],[rect(110,130)]];');
 assert(run('inShape({x:10,y:10},multi)'));assert(!run('inShape({x:25,y:25},multi)'));
 assert(run('inShape({x:120,y:120},multi)'));
 assert(run('nearEdge({x:200,y:110},multi,250)'));assert(!run('nearEdge({x:600,y:110},multi,250)'))
});
test('No close miss enters match counts, multiple failures excluded, reach uses AND',()=>{
 run(`let s={mode:'lease',status:0,kind:-1,min:0,max:3000,beds:2,bath:1},baseline=false,filtered=[];
 const active=()=>true,money=n=>'$'+n,letters=['A','B'];
 const home={id:0,mode:'lease',status:0,price:3000,beds:2,bath:1,x:10,y:10};
 const homes=[home,{...home,id:1,price:3100},{...home,id:2,beds:1,price:3100},{...home,id:3,price:3300},{...home,id:4,x:70,y:70},{...home,id:5,bath:0}];
 const layersData={reach:{shapes:[multi,[[rect(0,55)]]],status:'Simulated'}},prefs={limit:true,dests:[{minutes:20},{minutes:15}]};
 classify()`);
 assert.equal(run('filtered.length'),1);assert.equal(run('misses.size'),3);
 assert.equal(run('misses.get(1)'),'$100 over max');assert.match(run('misses.get(4)'),/Outside B/);
 assert.equal(run('misses.get(5)'),'1 bathroom short');
 assert.equal(run('prefs.limit=false;classify();filtered.length'),2);
});
test('Toronto weekday arrival follows transition weekends',()=>{
 assert.equal(nextArrival(9,new Date('2026-03-06T18:00Z')).iso,'2026-03-09T13:00:00.000Z');
 assert.equal(nextArrival(9,new Date('2026-10-30T18:00Z')).iso,'2026-11-02T14:00:00.000Z')
});
const point=[-79.4,43.7],dest={point,mode:'walking',minutes:20};
const response=data=>({ok:true,json:async()=>data});
test('TravelTime arrival search units, coordinate order, reversed result IDs and holes',async()=>{
 const body={arrival:9,dests:[dest,{...dest,mode:'public_transport'}]};
 const payload=travelPayload(body).arrival_searches;
 assert.deepEqual(payload[0].coords,{lng:-79.4,lat:43.7});assert.equal(payload[1].travel_time,1200);
 assert.throws(()=>travelPayload({...body,dests:[{...dest,point:point.slice().reverse()}]}));
 const ring=[{lng:-79.4,lat:43.7},{lng:-79.41,lat:43.7},{lng:-79.42,lat:43.71}];
 const result=await travel(body,{TRAVELTIME_API_KEY:'fixture',TRAVELTIME_APP_ID:'fixture'},async()=>response({results:[{search_id:'B',shapes:[{shell:ring,holes:[]}]},{search_id:'A',shapes:[{shell:ring,holes:[ring]}]}]}));
 assert.equal(result.shapes[0].coordinates[0].length,2);assert.deepEqual(result.shapes[0].coordinates[0][0][0],point);
 await assert.rejects(()=>travel(body,{TRAVELTIME_API_KEY:'fixture',TRAVELTIME_APP_ID:'fixture'},async()=>response({results:[]})))
});
test('Nearby Search masks fields, limits category, swaps lat/lng explicitly',async()=>{
 const result=await google({point,radius:400,category:'pharmacy'},{GOOGLE_PLACES_API_KEY:'fixture'},async(url,opts)=>{
  assert.equal(JSON.parse(opts.body).locationRestriction.circle.center.latitude,43.7);
  assert.match(opts.headers['X-Goog-FieldMask'],/attributions/);
  return response({places:[{displayName:{text:'Fixture'},extra:true}]})
 });assert.equal(result.places[0].extra,undefined);
 assert.throws(()=>publicMapToken({MAPBOX_PUBLIC_TOKEN:'private'}))
});
test('CKAN refresh emits only selected public fields',async()=>{
 const result=await applications(async url=>response({result:url.includes('package_show')?{license_id:'open-government-licence-toronto',last_refreshed:'2026-12-19',resources:[{name:'Development Applications',datastore_active:true,id:'1'.repeat(36)}]}:{records:[{X:310000,CONTACT_EMAIL:'excluded'}]}}));
 assert.equal(result.records[0].CONTACT_EMAIL,undefined)
});
test('Gateway CORS allowlist and provider lock block all outbound calls by default',async t=>{
 let requests=0;
 const http=server({APP_ORIGIN:'https://example.org'},()=>{requests++;throw Error()});
 await new Promise(resolve=>http.listen(0,'127.0.0.1',resolve));t.after(()=>http.close());
 const url='http://127.0.0.1:'+http.address().port+'/reach';
 const pre=await fetch(url,{method:'OPTIONS',headers:{origin:'https://example.org'}});
 assert.equal(pre.status,204);assert.equal(pre.headers.get('Access-Control-Allow-Origin'),'https://example.org');
 for(const [origin,code] of [['https://example.org',503],['https://unknown.example',403]]){
  const r=await fetch(url,{method:'POST',body:'{}',headers:{origin,'content-type':'application/json'}});
  assert.equal(r.status,code)
 }assert.equal(requests,0)
})
