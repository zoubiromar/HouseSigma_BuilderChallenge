'use strict';
let geo,footprints;
const releaseTag=new URL(document.currentScript.src).search;
async function mapPart(name){
 const response=await fetch('./'+name+'.bin'+releaseTag);
 if(!response.ok)throw Error('Map file unavailable');
 return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json()
}
async function finishStreets(){
 const message=document.querySelector('#mapProgress');
 message.textContent='Building outlines loading… ';
 try{
  const raw=await mapPart('buildings');
  if(!Array.isArray(raw)||raw.length!==tiles.length)throw Error('Incomplete tile set');
  const paths=raw.map(([x,y,d],i)=>{
   if(x!==tiles[i][0]||y!==tiles[i][1]||(d!==null&&typeof d!=='string'))throw Error('Unexpected tile');
   return d===null?null:new Path2D(d)
  });
  for(const [i,p] of paths.entries())if(p){
   tiles[i][2].building=p;geo.areas[i][2].building=raw[i][2]
  }
  message.textContent='';
  if(W&&H)paint(); // Avoid replacing controls, focus, map settings or layer markers.
  return true
 }catch{
  message.textContent='Outlines unavailable. ';
  const retry=document.createElement('button');retry.type='button';retry.textContent='Retry';
  retry.onclick=()=>{map.focus({preventScroll:true});footprints=finishStreets()};
  message.append(retry,' · ');return false
 }
}
// Retry a failed same-origin script load once. Never replay an executed
// script, a layer refresh or a routing request.
function loadModule(name,retry=false){
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='./'+name+'.js'+releaseTag+(retry?(releaseTag?'&':'?')+'retry=1':'');
  script.onload=resolve;
  script.onerror=()=>{
   script.remove();
   if(retry)reject(Error('Could not load '+name+'.js'));
   else setTimeout(()=>resolve(loadModule(name,true)),180)
  };
  document.body.append(script)
 })
}
(async()=>{
 const loading=document.querySelector('#startup');
 try {
  const overview=mapPart('streets').then(data=>{
   if(!data?.areas?.length||!data.names||!data.stations)throw Error('Incomplete map');
   return {data,full:false}
  }).catch(async()=>({data:await mapPart('midtown'),full:true}));
  const files=['sample','main','markers','ui','cityapi','layers','data','notes','geo','fit','quality','feeds','shops','nearby','city','state','credits','share','access','pair','connections','overview','mapedit','spots','navigation','restore','plan','trip','team','directions','plan-map','session','examples','list'];
  // Preload a small sliding window, keeping script execution ordered.
  const preload=name=>{
   const tag=document.createElement('link');tag.rel='preload';tag.as='script';tag.href='./'+name+'.js'+releaseTag;document.head.append(tag)
  }
  const ahead=4;
  files.slice(0,ahead).forEach(preload);
  const {data,full}=await overview;geo=data;
  for(const [index,name] of files.entries()){
   await loadModule(name);
   if(files[index+ahead])preload(files[index+ahead])
  }
  registerFamily();checkState();readView();
  if(typeof resumeVisit==='function')resumeVisit();
  if(typeof initBrowse==='function')initBrowse();
  filters();startLayers();render(true);loadRelease()?.finally(()=>{
   planningArchivePending=false;
   if(pendingSelections.some(r=>r.t==='dev'))syncResult('dev')
  });loading.remove();
  if(typeof openComparisonDemo!=='undefined'&&openComparisonDemo){switchCompared(picks[0]);frameHomes()}
  footprints=full?Promise.resolve(true):finishStreets();
  new ResizeObserver(()=>{if(main.clientWidth!==W||main.clientHeight!==H)render(true)}).observe(main);
  setInterval(ageSources,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)ageSources()});
 } catch(e){
  loading.textContent='Map unavailable. '+(/^Could not load [a-z]+[.]js$/.test(e?.message)?e.message+'. ':'')+'Check the local server or connection. ';
  const retry=document.createElement('button');retry.textContent='Reload map';retry.onclick=()=>location.reload();
  loading.append(retry);console.error(e)
 }
})();
