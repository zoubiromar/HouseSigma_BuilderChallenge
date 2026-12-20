'use strict';
let geo;
const releaseTag=new URL(document.currentScript.src).search;
(async()=>{
 const loading=document.querySelector('#startup');
 try {
  const response=await fetch('./midtown.bin');
  if(!response.ok)throw Error('Map missing');
  geo=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
  for(const name of ['sample','main','ui','cityapi','layers','data','notes','geo','feeds','shops','nearby','share','outbound']){
   await new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.src='./'+name+'.js'+releaseTag;
    script.onload=resolve;script.onerror=reject;document.body.append(script);
   });
  }
  checkState();readView();initializeLayers();render(true);loadRelease();loading.remove();
 } catch(e){loading.textContent='Map unavailable. Open the hosted page in a current browser and reload.';console.error(e)}
})();
