import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,writeFile,copyFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import vm from 'node:vm';
import planning from '../docs/quality.js';
import {preparePages,refreshPlanning,versionAssets,savePlanning} from '../tools/prepare-pages.mjs';
const {validateArchive,archivePlanning,planningQuery,torontoDate}=planning;
const docs=new URL('../docs/',import.meta.url);
const read=(name,dir=docs)=>readFile(new URL(name,dir),'utf8');
const saved=JSON.parse(await read('applications.json'));
const payload={type:'FeatureCollection',features:saved.features};
const capture=Date.parse(saved.capturedAt);
async function scratch(t){
 const path=await mkdtemp(join(tmpdir(),'nearby-release-'));
 t.after(()=>rm(path,{recursive:true,force:true}));
 const dir=pathToFileURL(path+'/');
 for(const name of ['index.html','applications.json','nearby.css'])await copyFile(new URL(name,docs),new URL(name,dir));
 return dir
}

test('Pages and the app use one Toronto date window, longitude first and the same City service',()=>{
 const day=torontoDate('2026-12-21T02:15:00.000Z');
 assert.equal(day,'2026-12-20');
 const {url,since}=planningQuery(day),target=new URL(url);
 assert.equal(since,'2024-12-20');
 assert.equal(target.origin,'https://gis.toronto.ca');
 assert.match(target.pathname,/cot_geospatial11\/MapServer\/60\/query$/);
 assert.equal(target.searchParams.get('geometry'),'-79.44,43.69,-79.34,43.74');
 assert.equal(target.searchParams.get('inSR'),'4326');
 assert.equal(target.searchParams.get('outSR'),'4326');
 assert.equal(target.searchParams.get('resultRecordCount'),'2000');
 assert.match(target.searchParams.get('where'),/Community planning.*SUBMIT_DATE.*2024-12-20.*INDATE/)
});
test('The release archive is a validated, dated public excerpt with no free text descriptions or foreign links',()=>{
 assert.deepEqual(validateArchive(saved),saved);
 assert.ok(saved.files>=20&&saved.features.length>=saved.files);
 const noisy=structuredClone(payload);
 Object.assign(noisy.features[0].properties,{FOLDERDESCRIPTION:'omitted',CONTACT:'omitted',AIC_URL:'https://example.invalid/?folderRsn=123'});
 const result=archivePlanning(noisy,saved.capturedAt,saved.day,capture);
 assert.equal(result.features[0].properties.AIC_URL,undefined);
 assert.doesNotMatch(JSON.stringify(result.features),/FOLDERDESCRIPTION|CONTACT|example.invalid/);
 assert.ok(result.features.every(f=>!f.properties.AIC_URL||f.properties.AIC_URL.startsWith('https://www.toronto.ca/')))
});
test('Reject empty, partial, swapped, badly shifted, tampered or future planning captures',()=>{
 const make=x=>archivePlanning(x,saved.capturedAt,saved.day,capture);
 for(const body of [{features:[]},{features:saved.features.slice(0,4)},{exceededTransferLimit:true},{properties:{exceededTransferLimit:true}},{error:{code:503}}])assert.throws(()=>make({...payload,...body}));
 const invalid=structuredClone(payload);
 for(const f of invalid.features)f.geometry.coordinates.reverse();
 assert.throws(()=>make(invalid));
 const wrong=structuredClone(saved);wrong.features[0].properties.LONGITUDE+=.005;
 assert.throws(()=>validateArchive(wrong));
 assert.throws(()=>validateArchive({...saved,files:saved.files+1}));
 assert.throws(()=>validateArchive({...saved,source:'https://example.invalid'}));
 assert.throws(()=>validateArchive(saved,capture-1));
 assert.throws(()=>validateArchive({records:[]}))
});
test('Offline release versions every entry and photo twice without accumulating old cache tags',async t=>{
 const dir=await scratch(t),original=await read('applications.json',dir);
 for(const tag of ['100-1','100-2']){
  const outcome=await preparePages(tag,{dir,offline:true,fetcher:()=>assert.fail()});
  assert.equal(outcome.refreshed,false);
  const html=await read('index.html',dir);
  const tags=Array.from(html.matchAll(/\?v=([^"]+)/g),m=>m[1]);
  assert.ok(tags.length>=9&&tags.every(x=>x===tag));
  assert.equal((await read('nearby.css',dir)).split('.jpg?v='+tag).length,5);
  assert.equal(await read('applications.json',dir),original)
 }
 assert.throws(()=>versionAssets('no tags','123'));
 assert.throws(()=>versionAssets('<script src="./boot.js"></script>','../unsafe'));
 assert.match(await read('boot.js'),/name\+'\.bin'\+releaseTag/);
 assert.match(await read('boot.js'),/name\+'\.js'\+releaseTag/);
 assert.match(await read('state.js'),/network\.js'\+releaseTag/);
 assert.match(await read('network.js'),/network\.bin'\+location\.search/);
 assert.match(await read('feeds.js'),/applications\.json'\+releaseTag/);
 const workflow=await readFile(new URL('../.github/workflows/nearby-pages.yml',import.meta.url),'utf8');
 assert.match(workflow,/node tools\/prepare-pages.mjs "\$GITHUB_RUN_ID-\$GITHUB_RUN_ATTEMPT"/);
 assert.doesNotMatch(workflow,/nearby3|sed -i/);
 assert.match(workflow,/upload-pages-artifact@v4\s+with:\s+path: docs/)
});
test('Build keeps the prior bytes and capture time on network or coverage failure and refuses an empty backup',async t=>{
 const dir=await scratch(t),file=new URL('applications.json',dir);
 const original=await read('applications.json',dir);
 let calls=0;
 for(const fetcher of [async()=>{calls++;throw Error()},async()=>{calls++;return Response.json({...payload,exceededTransferLimit:true})}]){
  const result=await refreshPlanning({dir,fetcher});
  assert.equal(result.refreshed,false);
  assert.equal(result.archive.capturedAt,saved.capturedAt);
  assert.equal(await read('applications.json',dir),original)
 }
 assert.equal(calls,2);
 await assert.rejects(savePlanning(saved,dir));
 await writeFile(file,'{"records":[]}');
 await assert.rejects(refreshPlanning({dir,offline:true}))
});
test('A successful build saves only validated rows as Snapshot input, never a Live state',async t=>{
 const dir=await scratch(t);await writeFile(new URL('applications.json',dir),'{}');
 const rows=structuredClone(payload);
 for(const f of rows.features)f.properties.INDATE=Date.now();
 let request;
 const result=await refreshPlanning({dir,fetcher:async(url,init)=>{request={url,init};return Response.json(rows)}});
 assert.equal(result.refreshed,true);
 assert.equal(request.init.credentials,'omit');assert.equal(request.init.redirect,'error');assert.equal(request.init.cache,'no-store');
 const copy=JSON.parse(await read('applications.json',dir));
 assert.equal(request.url,planningQuery(copy.day).url);
 assert.deepEqual(validateArchive(copy),copy);
 assert.equal(copy.status,undefined)
});
test('Delayed GIS fallback keeps failure disclosure, expires after seven days and never overwrites a browser result',async()=>{
 const c=vm.createContext({Intl,URL,URLSearchParams,saved,fetchData:async()=>saved,releaseTag:'?v=qa',arcBase:'',trcaService:'',syncResult:()=>{}});
 const run=s=>vm.runInContext(s,c);
 run((await read('layers.js')).split('\n')[0]);
 for(const n of ['geo','quality','feeds'])run(await read(n+'.js'));
 // Load both formatters in production order to guard against global name collisions.
 const nearby=await read('nearby.js');
 run(nearby.slice(nearby.indexOf('function planningDetail('),nearby.indexOf('function featureInfo(')));
 run("const layersData={dev:{status:'Snapshot',failed:true,items:[]}}");
 await run('loadRelease()');
 const data=run('layersData.dev');
 assert.equal(data.items.length,saved.files);assert.equal(data.fetchedAt,saved.capturedAt);
 assert.equal(data.status,'Snapshot');assert.equal(data.failed,true);assert.equal(data.rejected,saved.omitted);
 assert.match(data.detail,/Refresh unavailable · Saved City GIS excerpt · \d+ files · \d+ wards/);
 assert.doesNotMatch(data.detail,/undefined|<p>/);
 assert.equal(run("quality('dev',layersData.dev,Date.parse(saved.capturedAt)+7*86400000)"),'Snapshot');
 assert.equal(run("quality('dev',layersData.dev,Date.parse(saved.capturedAt)+7*86400000+1)"),'Stale');
 for(const state of ['Live','Checking','Stale']){
  run("release=null;layersData.dev={status:'"+state+"',marker:1}");
  await run('loadRelease()');assert.equal(run('layersData.dev.marker'),1)
 }
});
