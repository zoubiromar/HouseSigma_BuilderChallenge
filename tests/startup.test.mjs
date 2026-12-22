import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
const code=readFileSync(new URL('../docs/boot.js',import.meta.url),'utf8');

// Exercise the production loader with tiny local gzip responses and a stub DOM.
// This tests failure handling without touching a real network, account or browser cache.
async function launch({missing=[],failScript=0}={}){
 const noop=()=>{},requests=[],scripts=[],errors=[],draws=[];
 const element=()=>({textContent:'',remove(){this.removed=true},append(el){this.button=el}});
 const startup=element(),progress=element();
 const document={
  currentScript:{src:'http://localhost/docs/boot.js?v=test'},
  querySelector:selector=>selector==='#startup'?startup:progress,
  createElement:element,head:{append:noop},addEventListener:noop,
  body:{append(script){
   scripts.push(script.src);
   if(script.src.includes('fit.js')&&failScript-->0)script.onerror();
   else script.onload()
  }}
 };
 const fake={'streets':{areas:[[0,0,{}]],stations:[],names:[]},buildings:[[0,0,'M0 0L1 1']],midtown:{areas:[[0,0,{building:'M0 0L1 1'}]],stations:[],names:[]}};
 const context=vm.createContext({
  URL,Response,DecompressionStream,document,setTimeout,console:{error:e=>errors.push(e.message)},
  fetch:async url=>{
   const name=url.split('/')[1].split('.')[0];requests.push(name);
   if(missing.includes(name))return new Response(null,{status:404});
   return new Response(gzipSync(JSON.stringify(fake[name])))
  },
  registerFamily:noop,checkState:noop,readView:noop,filters:noop,startLayers:noop,loadRelease:noop,
  render:()=>draws.push('render'),paint:()=>draws.push('paint'),ageSources:noop,
  main:{},map:{focus:noop},tiles:[[0,0,{}]],W:375,H:510,Path2D:class{},
  ResizeObserver:class{observe(){}},setInterval:noop
 });
 const run=text=>vm.runInContext(text,context);
 await run(code);await run('footprints');
 return {run,requests,scripts,errors,draws,startup,progress}
}
test('One failed module load retries just that file and preserves the loading sequence',async()=>{
 const {scripts,errors,draws,run}=await launch({failScript:1});
 assert.deepEqual(errors,[]);
 assert.deepEqual(scripts.filter(s=>s.includes('fit.js')),['./fit.js?v=test','./fit.js?v=test&retry=1']);
 assert.equal(scripts.filter(s=>s.includes('access.js')).length,1);
 assert.deepEqual(draws,['render','paint']);assert.equal(run('geo.areas[0][2].building'),'M0 0L1 1')
});
test('Repeated script failure stops before app startup with a named, retryable message',async()=>{
 const {scripts,errors,draws,startup}=await launch({failScript:4});
 assert.deepEqual(errors,['Could not load fit.js']);assert.equal(scripts.filter(s=>s.includes('fit.js')).length,2);
 assert.deepEqual(draws,[]);assert.equal(startup.button.textContent,'Reload map');
 assert.match(startup.textContent,/fit\.js/)
});
test('Missing streets fall back to complete map, with no duplicate outline download',async()=>{
 const {requests,draws,run}=await launch({missing:['streets']});
 assert.deepEqual(requests,['streets','midtown']);assert.deepEqual(draws,['render']);
 assert.equal(run('geo.areas[0][2].building'),'M0 0L1 1')
});
test('Missing both base files leaves a clear recovery path without rendering false coverage',async()=>{
 const {requests,draws,startup}=await launch({missing:['streets','midtown']});
 assert.deepEqual(requests,['streets','midtown']);assert.deepEqual(draws,[]);
 assert.match(startup.textContent,/Map unavailable/);assert.equal(startup.button.textContent,'Reload map')
});
test('Missing optional outlines leave streets visible and retry repaints only the base canvas',async()=>{
 const missing=['buildings'];
 const {draws,startup,progress,run,requests}=await launch({missing});
 assert.equal(startup.removed,true);assert.deepEqual(draws,['render']);
 assert.match(progress.textContent,/Outlines unavailable/);assert.equal(progress.button.textContent,'Retry');
 missing.pop();progress.button.onclick();assert.equal(await run('footprints'),true);
 assert.deepEqual(requests,['streets','buildings','buildings']);assert.equal(progress.textContent,'');
 assert.deepEqual(draws,['render','paint'])
});
