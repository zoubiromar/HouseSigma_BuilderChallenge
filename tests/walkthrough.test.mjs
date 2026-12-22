import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import vm from 'node:vm';
const file=n=>readFileSync(new URL('../docs/'+n,import.meta.url));
const js=n=>file(n+'.js').toString();
function ctx(){
 const c=vm.createContext({URL,URLSearchParams,Intl,console,units:.8635,clamp:(x,l,h)=>Math.max(l,Math.min(h,x)),arcBase:'https://gis.toronto.ca/arcgis/rest/services/'});
 const run=x=>vm.runInContext(x,c);
 run(js('layers').split('\n').slice(0,4).join('\n'));
 for(const name of ['geo','fit','network','quality','city'])run(js(name));
 return {c,run}
}
test('Fit uses every part of a multi-island contour, holes and longitude-first destination pins',()=>{
 const {run}=ctx();
 run("const rect=(x,y)=>[{x,y},{x:x+4,y},{x:x+4,y:y+4},{x,y:y+4}],shapes=[[[rect(0,0),rect(1,1)],[rect(400,500)]]],points=[{point:lonLat({x:-100,y:-200})}]");
 const b=run('travelBounds(shapes,points)');
 assert.equal(b.east,404);assert.equal(b.south,504);assert(Math.abs(b.west+100)<1e-6&&Math.abs(b.north+200)<1e-6);
 assert.equal(run('travelBounds(shapes,[{point:[43.7,-79.4]}])'),null);
 assert.equal(run('travelBounds([],points)'),null);assert.equal(run('travelBounds([[[rect(NaN,1)]]],points)'),null);
 assert.equal(run('fitView({west:-99999,east:99999,north:-99999,south:99999},1280,600,{left:10,top:40,right:1240,bottom:560}).clipped'),true)
});
test('Packaged Walk 20 contours fit for A and A+B with filter on/off, preserving settings and repeatability',()=>{
 const {c,run}=ctx();c.raw=JSON.parse(gunzipSync(file('network.bin')));
 run(`const graph=makeGraph(raw),targets=[{x:1030,y:85},{x:1940,y:795}],zones=targets.map(centre=>streetArea(graph,{centre,minutes:20,mode:'walking'},'arrival'));
 let prefs,s,W,H,box,notice='',layersData={reach:{}};
 const render=()=>{},toast=v=>notice=v,announce=()=>{},map={focus(){}};
 usableMap=()=>s.layerPanel?box:{...box,right:W-66};`);
 for(const [w,h,left,top,right,bottom] of [[1280,603,12,75,850,485],[1440,680,380,12,1010,520],[375,484,12,106,306,315],[582,620,12,100,510,455]]){
  Object.assign(c,{w,h,fixture:{left,top,right,bottom}});
  for(const n of [1,2])for(const limit of [true,false]){
   c.n=n;c.limit=limit;
   run(`W=w;H=h;box=fixture;s={layerPanel:true,left:'',x:1280,y:500,z:0};
   prefs={limit,engine:'street',direction:'arrival',date:'2026-12-21',time:'09:00',dests:targets.slice(0,n).map(p=>({point:lonLat(p),mode:'walking',minutes:20}))};
   layersData.reach.shapes=zones.slice(0,n).map(z=>[z.rings]);`);
   const original=run('JSON.stringify(prefs)');
   run('centreReach()');const first=run('JSON.stringify(s)');
   assert(run('Number.isFinite(s.x)&&Number.isFinite(s.y)&&s.z<5'));
   assert(run(`layersData.reach.shapes.flat(3).concat(targets.slice(0,n)).every(p=>{
    const k=scaleAt(W,H,s.z),x=W/2+(p.x-s.x)*k,y=H/2+(p.y-s.y)*k;
    return x>=box.left-.01&&x<=usableMap().right+.01&&y>=box.top-.01&&y<=box.bottom+.01
   })`),w+' width, '+n+' stops');
   run('centreReach()');assert.equal(run('JSON.stringify(s)'),first);assert.equal(run('JSON.stringify(prefs)'),original);
   run('layersData.reach.shapes=[];centreReach()');assert.equal(run('JSON.stringify(s)'),first)
  }
 }
});
function summaries(onCopy){
 const {run,c}=ctx();
 run(js('data').split('function cardInfo')[0]);
 run(js('feeds'));run(js('shops'));
 run('const train=[],parks=[],busStops=[];');run(js('layers').split('const config=')[1].split('const keyIcon=')[0].replace(/^/,'const config='));
 run("const layersData={},prefs={dests:[],categories:[],engine:'sim'},cityNotice='City credit',ttLink='https://docs.traveltime.com/api/reference/isochrones',trcaLicense='https://trca.ca/about/open-data-licence/',sharedDates={};let selected=[],lastFacts;const active=t=>selected.includes(t),ordered=()=>selected,filtered=[],money=String,sourceInfo=t=>t,stateText=t=>layersData[t].status,lineRows=()=>[],s={radius:800},measure=()=>({name:'A',value:'300 m',note:'example'}),modal={dataset:{}},dialog=()=>{},btn=()=>'',ic=()=>'',escapeHTML=String,h={id:1,addr:'Example',price:1,beds:3,bath:1};registerFamily();");
 run(js('nearby').slice(js('nearby').indexOf('Object.assign(config'),js('nearby').indexOf('function featureMeasure')));
 run('const paths={},map={addEventListener(){}};');run(js('spots'));run(js('credits'));run(js('data').slice(js('data').indexOf('function summary('),js('data').indexOf('async function copyText')));
 if(onCopy){
  c.navigator={clipboard:{writeText:onCopy}};
  run('const $=()=>({});'+js('data').slice(js('data').indexOf('async function copyText'),js('data').indexOf('function listed')));
 }
 return (layers,options={})=>{
  c.layers=layers;c.options=options;
  run("selected=layers;prefs.categories=options.categories||[];prefs.engine=options.engine||'sim';for(const t of layers)layersData[t]={status:'Live',...options[t]}");
  const recap=expr=>run('summary('+expr+');'+(onCopy?'copyText();':'')+'factText');
  return [recap('[h]'),recap('[h,{...h,id:2}]')];
 }
}
test('Schools-only short and comparison summaries cite the school catalogue and TDSB only',()=>{
 for(const opt of [{},{school:{status:'Simulated'}}])for(const result of summaries()(['school'],opt)){
  assert.match(result,/open.toronto.ca\/dataset\/school-locations-all-types\//);
  assert.match(result,/tdsb.on.ca\/Find-your\/School\/By-Address/);
  assert.doesNotMatch(result,/child-care|EarlyON|subway|traveltime|trca\.ca/i)
 }
});
test('Every layer and all layer combinations include the corresponding URLs once, without unrelated categories',()=>{
 const build=summaries();
 const urls={school:'school-locations-all-types',care:'licensed-child-care-centres',bus:'cot_geospatial7/MapServer/1',rail:'cot_geospatial7/MapServer/8',park:'parks-and-recreation-facilities',places:'cot_geospatial28/MapServer/28',dev:'development-applications',flood:'Floodline_TRCA_Polygon',reach:'docs.traveltime.com/api/reference/isochrones'};
 for(let mask=0;mask<512;mask++){
  const enabled=Object.keys(urls).filter((_,i)=>mask&1<<i);
  for(const result of build(enabled,{categories:['library'],engine:'live'})){
   for(const [t,url] of Object.entries(urls))assert.equal(result.split(url).length-1,Number(enabled.includes(t)),enabled.join('/')+' '+t);
   assert.equal(result.split('open.toronto.ca/open-data-licence/').length-1,Number(!!(mask&127)));
   assert(!result.includes('cot_geospatial22/MapServer/4'))
  }
 }
});
test('OSM, EarlyON, street and simulated paths never inherit a library or commercial credit',()=>{
 const build=summaries();
 for(const result of build(['places'],{categories:['cafe']})){assert.match(result,/openstreetmap.org/);assert.doesNotMatch(result,/toronto.ca|traveltime/)}
 for(const result of build(['places'],{categories:['family']})){assert.match(result,/cot_geospatial22\/MapServer\/4/);assert.doesNotMatch(result,/MapServer\/28|openstreetmap.org/)}
 for(const result of build(['reach'],{engine:'street',reach:{status:'Snapshot',network:true,detail:'Walk'}})){assert.match(result,/openstreetmap.org/);assert.doesNotMatch(result,/docs.traveltime.com/)}
 for(const result of build(['reach'],{reach:{status:'Simulated'}}))assert.doesNotMatch(result,/https?:\/\//);
});

test('Valleyanna GIS fixture preserves submitted vs entered, separate statuses and disputed edit',()=>{
 const {run,c}=ctx();run(js('data').split('function cardInfo')[0]);run(js('feeds'));
 c.row={geometry:{type:'Point',coordinates:[-79.379472034991466,43.724722561158202]},properties:{
  APPLICATION_NUMBER:'26268205NNY15OZ',FULL_ADDRESS:'2 VALLEYANNA DR',SUBMIT_DATE:1795496400000,INDATE:1794286800000,
  STATUS_DESC:'Under Review',STATUS_GROUP:'Open',LAST_MODIFIED_DATE:1672549200000,LONGITUDE:-79.379475268900009,LATITUDE:43.724731153900002}};
 run("const file=cleanAIC([row]).items[0]");
 assert.equal(run('file.submitted'),'2026-11-24');
 assert.equal(run('file.entered'),'2026-11-10');
 assert.equal(run('planningStatus(file)'),'Open / Under Review');
 assert.equal(run('file.reported'),'2023-01-01');
 assert.equal(run('file.updated'),'');
 assert.match(run('planningFacts(file)'),/Viewer discrepancy/);
 run('const escapeHTML=String;'+js('nearby').split('function planningDetail')[1].split('function featureInfo')[0].replace(/^/,'function planningDetail'));
 const detail=run('planningDetail(file)');
 assert.match(detail,/23 Nov and Open \/ Application Submitted/);assert.match(detail,/cause is unresolved/);
 assert.match(detail,/Submitted.*2026-11-24.*Entered.*2026-11-10.*Last edit.*Unverified/)
});
test('One application with two address rows counts once and picks the closest per home',()=>{
 const {run}=ctx();run("const cityFileLink=()=>'';const row=(street,x)=>({geometry:{type:'Point',coordinates:[x,43.71]},properties:{FULL_ADDRESS:street,APPLICATION_NUMBER:' A123 ',LONGITUDE:x,LATITUDE:43.71}});const result=cleanAIC([row('West',-79.41),row('East',-79.39)]),layersData={dev:result}");
 assert.equal(run('result.items.length'),1);assert.equal(run('result.duplicates'),1);
 assert.equal(run('planningPoints(project(-79.39,43.71))[0].name'),'East');
 assert.equal(run('planningPoints(project(-79.41,43.71))[0].name'),'West');
 assert.match(run('planningFacts(result.items[0])'),/Nearest of 2 mapped address rows/);
 assert.match(run('planningFacts({})'),/Approximate sample point/);
});
test('Toronto check labels can precede UTC midnight by one calendar day and respect daylight time',()=>{
 const {run}=ctx();
 assert.match(run("checkedAt('2026-12-20T01:45:32Z')"),/^2026-12-19 20:45 .*Toronto/);
 assert.equal(run("utcCheck('2026-12-20T01:45:32Z')"),'2026-12-20 01:45 UTC');
 assert.match(run("checkedAt('2026-07-01T04:00:00Z')"),/^2026-07-01 00:00 .*Toronto/);
 assert.equal(run("torontoDate('2026-11-24')"),'2026-11-24');
 assert.equal(run("torontoDate('2026-02-29')"),'');
 assert.equal(run("checkedAt('bad')"),'unknown')
});
test('Walkthrough teal and listing marker colors give at least 4.5:1 against their text',()=>{
 const css=file('review.css').toString();
 function luminance(hex){return hex.match(/../g).reduce((sum,n,i)=>{
  const v=parseInt(n,16)/255;return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
 },0)}
 for(const [fg,bg] of [['ffffff','087c89'],['ffffff','056671'],['ffffff','b84600'],['79490e','fff9ee']]){
  assert(css.includes('#'+bg));assert((Math.max(luminance(fg),luminance(bg))+.05)/(Math.min(luminance(fg),luminance(bg))+.05)>=4.5)
 }
});

test('Progressive map files reconstruct all original vectors, place names and station data',()=>{
 const unpack=n=>JSON.parse(gunzipSync(file(n+'.bin')));
 const original=unpack('midtown'),streets=unpack('streets'),buildings=unpack('buildings');
 assert(file('streets.bin').length<file('midtown.bin').length*.3);
 assert.equal(buildings.length,streets.areas.length);
 buildings.forEach(([x,y,d],i)=>{
  const [a,b,tile]=streets.areas[i];assert.equal(a,x);assert.equal(b,y);
  assert(!Object.hasOwn(tile,'building'));if(d!==null)tile.building=d
 });
 assert.deepEqual(streets,original)
});
test('GeoJSON MultiPolygon conversion and simulated paths both feed the Fit areas representation',()=>{
 const {run}=ctx();
 run("const dest={point:[-79.4,43.71],mode:'walking',minutes:20},outer=[[-79.41,43.7],[-79.4,43.70],[-79.41,43.71],[-79.41,43.7]],island=outer.map(([x,y])=>[x+.02,y+.01]),f=polygons({type:'MultiPolygon',coordinates:[[outer],[island]]})");
 assert.equal(run('travelBounds([f],[dest]).east'),run('project(...island[1]).x'));
 assert(run('travelBounds([simulate(dest)],[dest]).north < project(...dest.point).y'));
 assert.equal(run("travelBounds([f,[]],[dest,dest])"),null)
});
test('Fallback and mixed-category credits identify verification tools and avoid false source claims',()=>{
 const build=summaries();
 for(const out of build(['rail','care','school'],{rail:{status:'Snapshot'},care:{status:'Snapshot'},school:{status:'Simulated'}})){
  assert.match(out,/school-locations-all-types/);assert.match(out,/Verify with the City/);
  assert.match(out,/openstreetmap\.org/);assert.match(out,/licensed-child-care-centres/);
  assert.doesNotMatch(out,/gis\.toronto\.ca/);
  assert.equal(out.split('open.toronto.ca/open-data-licence/').length,2);
 }
 for(const out of build(['school','places','dev','flood','reach'],{categories:['family','library','cafe'],engine:'street',reach:{network:true}})){
  for(const url of ['cot_geospatial22/MapServer/4','cot_geospatial28/MapServer/28','openstreetmap.org/copyright','school-locations-all-types','development-applications','Floodline_TRCA_Polygon'])
   assert.equal(out.split(url).length,2,url);
  assert.doesNotMatch(out,/licensed-child-care-centres|traveltime/);
  assert.match(out,/Unshaded land can flood/);assert.match(out,/enrolment/);
 }
});

test('Copy text uses current enabled sources for both recap sizes, including after switching care off',()=>{
 const copied=[],make=summaries(value=>copied.push(value));
 for(const layers of [['care'],['school','care'],['school'],[],['school']]){
  const preview=make(layers);
  assert.deepEqual(copied.splice(0),preview);
  for(const text of preview){
   const urls=text.match(/https?:\/\/\S+/g)||[];
   for(const [key,url] of [
    ['school','https://open.toronto.ca/dataset/school-locations-all-types/'],
    ['school','https://www.tdsb.on.ca/Find-your/School/By-Address'],
    ['care','https://open.toronto.ca/dataset/licensed-child-care-centres/']
   ])assert.equal(urls.filter(u=>u===url).length,Number(layers.includes(key)),layers+' '+url);
   if(!layers.includes('care'))assert.doesNotMatch(text,/child-care|cot_geospatial22\/MapServer\/1\b/i)
  }
 }
});
