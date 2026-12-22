// Local evaluation only. No environment lookup, config file, credential in the
// browser, remote static host or request logging. No provider call on startup.
import {createServer} from 'node:http';
import {readFile, lstat} from 'node:fs/promises';
import {createInterface} from 'node:readline/promises';
import {Writable} from 'node:stream';
import {pathToFileURL} from 'node:url';

const endpoint='https://routes.googleapis.com/directions/v2:computeRoutes';
const host='127.0.0.1';
const docURL=new URL('../docs/',import.meta.url);
const staticTypes={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',
 bin:'application/octet-stream',jpg:'image/jpeg',json:'application/json'};
const bodyLimit=2048;
const sessionLimit=10;
const allowed=(lat,lng)=>Number.isFinite(lat)&&Number.isFinite(lng)&&lat>=43.69&&lat<=43.74&&lng>=-79.44&&lng<=-79.34;
const html=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const named=s=>typeof s==='string'&&s.trim()&&s.length<=190&&!/[\u0000-\u001f\u007f]/.test(s);
const waypoint=(latitude,longitude)=>({location:{latLng:{latitude,longitude}}});

// The two sale/lease sets reuse the same fixture positions. Never accept
// an arbitrary origin, travel pin, polyline, URL or field mask from a client.
async function listingPoints(){
 const raw=await readFile(new URL('sample.js',docURL),'utf8');
 const {groups}=JSON.parse(raw.slice('const POINTS='.length,raw.indexOf(';')));
 return groups.flat().map(([x,y])=>[
  Math.atan(Math.sinh(Math.PI*(1-(2988+y/4096)/4096)))*180/Math.PI,
  (2289+x/4096)*360/8192-180
 ])
}
export function tripRequest(t,points){
 if(!t||typeof t!=='object'||Array.isArray(t)||Object.keys(t).sort().join()!=='home,id,lat,lng,place,status'||
   !Number.isSafeInteger(t.id)||t.id<0||t.id>=points.length*2||!named(t.home)||!named(t.place)||
   !['Live','Snapshot'].includes(t.status)||!allowed(t.lat,t.lng))return null;
 const [lat,lng]=points[t.id%points.length];
 if(!allowed(lat,lng)||(lat===t.lat&&lng===t.lng))return null;
 return {origin:waypoint(lat,lng),destination:waypoint(t.lat,t.lng),travelMode:'DRIVE',
  routingPreference:'TRAFFIC_UNAWARE',computeAlternativeRoutes:false}
}

export function googleTransport(secret,send){
 if(typeof secret!=='string'||!/^[A-Za-z0-9_-]{16,256}$/.test(secret))throw Error('Invalid input');
 return (body,signal)=>send(endpoint,{method:'POST',signal,redirect:'error',cache:'no-store',
  headers:{'Content-Type':'application/json','X-Goog-Api-Key':secret,
   'X-Goog-FieldMask':'routes.duration,routes.distanceMeters'},body:JSON.stringify(body)})
}
function mockTransport(){
 // Exercise exactly the same response parser as a real request.
 return Response.json({routes:[{duration:'283s',distanceMeters:1640}]})
}
const failure=(status,error)=>({status,data:{error}});
export async function compute(body,send,timeoutMs=8500){
 const signal=AbortSignal.timeout(timeoutMs);
 try{
  const upstream=await send(body,signal);
  if(!upstream.ok){
   await upstream.body?.cancel();
   if(upstream.status===429)return failure(429,'quota');
   if([401,403].includes(upstream.status))return failure(502,'access');
   return failure(502,'provider')
  }
  const result=await upstream.json();
  if(signal.aborted)return failure(504,'timeout');
  if(!result||typeof result!=='object'||Array.isArray(result))return failure(502,'invalid');
  if(Array.isArray(result.routes)&&!result.routes.length||!Object.keys(result).length)return failure(422,'noRoute');
  const r=Array.isArray(result.routes)&&result.routes[0];
  if(!r||typeof r.duration!=='string'||!/^\d{1,6}(?:\.\d{1,9})?s$/.test(r.duration)||
    !Number.isSafeInteger(r.distanceMeters)||r.distanceMeters<=0)return failure(502,'invalid');
  const seconds=Number(r.duration.slice(0,-1));
  if(seconds<=0||seconds>86400)return failure(502,'invalid');
  return {status:200,data:{seconds,metres:r.distanceMeters,checkedAt:new Date().toISOString()}}
 }catch(e){
  return signal.aborted||e?.name==='TimeoutError'?failure(504,'timeout'):failure(502,'provider')
 }
}

async function payload(req){
 let size=0;
 const chunks=[];
 for await(const chunk of req){
  size+=chunk.length;
  if(size>bodyLimit)throw Error('Oversize');
  chunks.push(chunk)
 }
 const text=Buffer.concat(chunks).toString('utf8');
 if(req.url==='/drive'){
  const form=new URLSearchParams(text);
  if([...form.keys()].join()!=='trip')throw Error('Bad form');
  return JSON.parse(form.get('trip'))
 }
 return JSON.parse(text)
}
function respond(res,status,type,body){
 res.writeHead(status,{'Content-Type':type});
 res.end(body)
}
async function asset(req,res,mode){
 const path=req.url.split('?')[0];
 if(path==='/'||path==='/docs'){res.writeHead(302,{Location:'/docs/'});return res.end()}
 const match=/^\/docs\/([a-zA-Z0-9_-]+\.(?:css|js|html|jpg|bin|json))?$/.exec(path);
 const name=match&&(match[1]||'index.html');
 if(!name||name==='outbound.js')return res.writeHead(404).end();
 const file=new URL(name,docURL);
 if(!(await lstat(file).catch(()=>null))?.isFile())return res.writeHead(404).end();
 let body=await readFile(file);
 if(name==='index.html'&&mode!=='showcase')body=body.toString().replace('<html lang="en-CA">','<html lang="en-CA" data-local-drive="'+mode+'">');
 respond(res,200,staticTypes[name.split('.').pop()],body)
}
export async function createLocalApp({mode='mock',transport,timeoutMs}={}){
 if(!['mock','demo','showcase'].includes(mode)||mode==='demo'&&typeof transport!=='function')throw Error('Explicit demo setup required');
 // The showcase serves the identical files used by Pages. It exposes no
 // route endpoints. Only fixed public map services may be contacted.
 const showcase=mode==='showcase';
 const publicHosts=showcase?' https://gis.toronto.ca https://services1.arcgis.com https://tiles.openfreemap.org':'';
 const points=showcase?null:await listingPoints();
 const template=showcase?null:await readFile(new URL('drive-view.html',import.meta.url),'utf8');
 const send=mode==='demo'?transport:mockTransport;
 let count=0,busy=false;
 const server=createServer({maxHeaderSize:8192},async(req,res)=>{
  const local=host+':'+server.address().port;
  const finish=(status,data)=>respond(res,status,'application/json',JSON.stringify(data));
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','same-origin');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  res.setHeader('Content-Security-Policy',"default-src 'self'; connect-src 'self'"+publicHosts+"; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; frame-ancestors 'none'; form-action 'self'; object-src 'none'; base-uri 'none'");
  try{
   if(req.headers.host!==local)return finish(403,{error:'origin'});
   if(req.method==='GET'||req.method==='HEAD')return await asset(req,res,mode);
   if(showcase)return finish(405,{error:'method'});
   if(req.method!=='POST'||!['/drive','/api/drive'].includes(req.url))return finish(405,{error:'method'});
   if(req.headers.origin!=='http://'+local||req.headers['sec-fetch-site']&&req.headers['sec-fetch-site']!=='same-origin')return finish(403,{error:'origin'});
   const form=req.url==='/drive';
   const type=req.headers['content-type']?.split(';')[0];
   if(type!==(form?'application/x-www-form-urlencoded':'application/json')||
     !form&&req.headers['x-nearby-drive']!==mode)return finish(415,{error:'format'});
   if(Number(req.headers['content-length'])>bodyLimit)return finish(413,{error:'invalid'});
   const trip=await payload(req);
   const body=tripRequest(trip,points);
   if(!body)return finish(400,{error:'invalid'});
   if(form){
    // Standalone document. Neither the map nor its opener receives route content.
    const page=template.replace('MODE_HERE',mode).replace('TRIP_HERE',()=>html(JSON.stringify(trip)));
    return respond(res,200,staticTypes.html,page)
   }
   if(busy)return finish(429,{error:'busy'});
   if(count>=sessionLimit)return finish(429,{error:'limit'});
   count++;busy=true;
   try{
    const {status,data}=await compute(body,send,timeoutMs);
    return finish(status,{...data,mode})
   }finally{busy=false}
  }catch{if(!res.headersSent)finish(400,{error:'invalid'});else res.end()}
 });
 server.requestTimeout=12000;
 server.headersTimeout=10000;
 server.keepAliveTimeout=3000;
 server.on('clientError',(_,socket)=>socket.destroy());
 return server
}
async function protectedPrompt(){
 if(!process.stdin.isTTY||!process.stderr.isTTY)throw Error('Terminal required');
 process.stderr.write('Existing Maps Demo Key (hidden, in memory for this session only): ');
 const output=new Writable({write(_chunk,_encoding,done){done()}});
 const reader=createInterface({input:process.stdin,output,terminal:true,historySize:0});
 reader.once('SIGINT',()=>reader.close());
 try{return (await reader.question('')).trim()}
 finally{reader.close();process.stderr.write('\n')}
}
async function start(){
 const flag=process.argv[2];
 if(!['--mock','--demo','--showcase'].includes(flag)||process.argv.length!==3){
  process.stderr.write('Use node backend/local-routes.mjs --showcase, --mock or --demo\n');process.exitCode=1;return
 }
 const mock=flag!=='--demo',port=flag==='--showcase'?8155:mock?8154:8153;
 const app=await createLocalApp(mock?{mode:flag.slice(2)}:{mode:'demo',transport:googleTransport(await protectedPrompt(),fetch)});
 app.on('error',()=>{process.stderr.write('Cannot start on loopback port '+port+'. Close the previous local route server first.\n');process.exitCode=1});
 app.listen(port,host,()=>process.stdout.write((mock?'Fictional timings only':'Maps Demo Key · request only on explicit confirmation')+
  (flag==='--showcase'?' · public map checks':' · local sources')+' · http://'+host+':'+port+'/docs/?demo=compare\n'))
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 start().catch(()=>{process.stderr.write('Setup cancelled or invalid. Use a local terminal. No request was sent.\n');process.exitCode=1})
}
