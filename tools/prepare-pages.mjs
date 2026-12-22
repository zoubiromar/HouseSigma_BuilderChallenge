import {readFile,writeFile,rename,rm} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import planning from '../docs/quality.js';
const {validateArchive,archivePlanning,planningQuery,torontoDate}=planning;
const root=new URL('../docs/',import.meta.url);

async function replace(file,value){
 const tmp=new URL(file.href+'.'+process.pid+'.tmp');
 try{
  await writeFile(tmp,value,{flag:'wx'});
  await rename(tmp,file)
 }catch(e){await rm(tmp,{force:true});throw e}
}
export async function savePlanning(data,dir=root){
 const archive=validateArchive(data);
 const file=new URL('applications.json',dir);
 let previous;
 try{previous=validateArchive(JSON.parse(await readFile(file,'utf8')))}catch{}
 if(previous&&(previous.capturedAt>=archive.capturedAt||previous.files*.65>archive.files))throw Error('Older or unexpectedly small refresh');
 await replace(file,JSON.stringify(archive)+'\n');
 return archive
}
export async function refreshPlanning({dir=root,fetcher=fetch,offline=false}={}){
 if(!offline){
  try{
   const day=torontoDate(Date.now());
   const res=await fetcher(planningQuery(day).url,{signal:AbortSignal.timeout(15000),credentials:'omit',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer'});
   if(!res.ok)throw Error('City refresh unavailable');
   const body=await res.json();
   const archive=archivePlanning(body,new Date().toISOString(),day);
   return {refreshed:true,archive:await savePlanning(archive,dir)}
  }catch{
   console.warn('::warning::Planning refresh failed validation or was unavailable. Checking the retained City snapshot.')
  }
 }
 const archive=validateArchive(JSON.parse(await readFile(new URL('applications.json',dir),'utf8')));
 return {refreshed:false,archive}
}
export function versionAssets(html,tag){
 if(!/^[a-zA-Z0-9_-]{1,80}$/.test(tag))throw Error('Invalid version');
 const assets=[];
 const out=html.replace(/((?:src|href)="\.\/([\w.-]+\.(?:css|js)))(?:\?v=[\w.-]+)?"/g,(_,prefix,file)=>{
  assets.push(file);return prefix+'?v='+tag+'"'
 });
 if(!assets.includes('boot.js')||!assets.includes('ui.css')||
    (out.match(/(?:src|href)="\.\/[^"]+\.(?:css|js)\b/g)||[]).length!==assets.length)throw Error('Unversioned entry point');
 return out
}
export async function preparePages(tag,options={}){
 const dir=options.dir||root,index=new URL('index.html',dir);
 const next=versionAssets(await readFile(index,'utf8'),tag);
 const css=new URL('nearby.css',dir);
 const sheet=(await readFile(css,'utf8')).replace(/(url\('\.\/home\d+\.jpg)(?:\?v=[\w.-]+)?'\)/g,"$1?v="+tag+"')");
 const result=await refreshPlanning(options);
 await replace(css,sheet);
 await replace(index,next);
 return result
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const {archive,refreshed}=await preparePages(process.argv[2]||'',{offline:process.argv.includes('--offline')});
 console.log((refreshed?'Refreshed':'Retained')+' planning snapshot · '+archive.files+' files · '+archive.capturedAt)
}
