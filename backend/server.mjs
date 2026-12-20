// Node 22+. Bind only to loopback. Paid integrations fail closed. No request or secret logging.
import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';
import {writeFile} from 'node:fs/promises';
const ckan='https://ckan0.cf.opendata.inter.prod-toronto.ca/api/3/action/';
const fields='APPLICATION_TYPE,APPLICATION#,STREET_NUM,STREET_NAME,STREET_TYPE,STREET_DIRECTION,DATE_SUBMITTED,STATUS,X,Y,DESCRIPTION,WARD_NUMBER,APPLICATION_URL';
const supported=([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=-79.55&&x<=-79.24&&y>=43.60&&y<=43.82;
const validPoint=p=>Array.isArray(p)&&p.length===2&&supported(p);
const assert=cond=>{if(!cond)throw Error('Invalid request')};
async function json(fetcher,url,options={}){
 const response=await fetcher(url,{...options,redirect:'error',signal:AbortSignal.timeout(12500)});
 if(!response.ok)throw Error('Provider unavailable');
 return response.json()
}
export async function applications(fetcher=fetch){
 const {result:m}=await json(fetcher,ckan+'package_show?id=development-applications');
 assert(m?.license_id==='open-government-licence-toronto'&&!m.is_retired&&/^20\d\d-\d\d-\d\d/.test(m.last_refreshed));
 const id=m.resources.find(r=>r.datastore_active&&r.name==='Development Applications')?.id;
 assert(/^[a-f0-9-]{36}$/.test(id));
 const q=new URLSearchParams({resource_id:id,fields,filters:JSON.stringify({WARD_NUMBER:['08','12','15']}),sort:'DATE_SUBMITTED desc',limit:'500'});
 const {result:r}=await json(fetcher,ckan+'datastore_search?'+q);
 assert(r.records.length>0&&r.records.length<=500);
 return {date:m.last_refreshed.slice(0,10),records:r.records.map(row=>Object.fromEntries(fields.split(',').map(k=>[k,row[k]])))}
}
export function nextArrival(hour,now=new Date()){
 assert([8,9,12,17,18].includes(hour));
 const zone={timeZone:'America/Toronto'},parts=date=>Object.fromEntries(new Intl.DateTimeFormat('en-CA',{...zone,year:'numeric',month:'2-digit',day:'2-digit',hourCycle:'h23',hour:'2-digit'}).formatToParts(date).map(o=>[o.type,Number(o.value)]));
 const p=parts(now),d=new Date(Date.UTC(p.year,p.month-1,p.day+1,hour));
 while([0,6].includes(d.getUTCDay()))d.setUTCDate(d.getUTCDate()+1);
 const label=d.toISOString().slice(0,10)+' '+String(hour).padStart(2,'0')+':00';
 d.setUTCHours(hour+(hour-parts(d).hour));
 assert(parts(d).hour===hour);
 return {iso:d.toISOString(),label}
}
export function travelPayload(body,now){
 const {iso,label}=nextArrival(body.arrival,now);
 assert(Array.isArray(body.dests)&&[1,2].includes(body.dests.length));
 const arrival_searches=body.dests.map(({point,mode,minutes},i)=>{
  assert(validPoint(point)&&['walking','cycling','driving','public_transport'].includes(mode)&&[5,10,15,20,25,30,45,60].includes(minutes));
  return {id:i?'B':'A',coords:{lat:point[1],lng:point[0]},transportation:{type:mode},arrival_time:iso,travel_time:minutes*60}
 });
 return {arrival_searches,label}
}
function geometry(row){
 const ring=points=>{
  assert(Array.isArray(points)&&points.length>=3);
  const coords=points.map(({lat,lng})=>{assert(Number.isFinite(lat)&&Number.isFinite(lng)&&lat>=41&&lat<=46&&lng>=-82&&lng<=-76);return [lng,lat]});
  if(coords[0].some((v,i)=>v!==coords.at(-1)[i]))coords.push(coords[0]);
  return coords
 };
 assert(row?.shapes?.length>0);
 return {type:'MultiPolygon',coordinates:row.shapes.map(s=>[ring(s.shell),...(s.holes||[]).map(ring)])}
}
export async function travel(body,env,fetcher=fetch){
 const {arrival_searches,label}=travelPayload(body);
 assert(env.TRAVELTIME_APP_ID&&env.TRAVELTIME_API_KEY);
 const data=await json(fetcher,'https://api.traveltimeapp.com/v4/time-map',{method:'POST',headers:{'X-Application-Id':env.TRAVELTIME_APP_ID,'X-Api-Key':env.TRAVELTIME_API_KEY,'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({arrival_searches})});
 assert(data.results?.length===arrival_searches.length);
 return {arrival:label,shapes:arrival_searches.map(search=>geometry(data.results.find(r=>r.search_id===search.id)))}
}
export async function google({category,point,radius},env,fetcher=fetch){
 assert(env.GOOGLE_PLACES_API_KEY&&validPoint(point)&&[400,800,1500].includes(radius)&&['supermarket','pharmacy','cafe'].includes(category));
 const fields='places.displayName,places.formattedAddress,places.googleMapsUri,places.attributions';
 const response=await json(fetcher,'https://places.googleapis.com/v1/places:searchNearby',{method:'POST',headers:{'X-Goog-Api-Key':env.GOOGLE_PLACES_API_KEY,'X-Goog-FieldMask':fields,'Content-Type':'application/json'},body:JSON.stringify({includedTypes:[category],rankPreference:'DISTANCE',maxResultCount:10,locationRestriction:{circle:{center:{latitude:point[1],longitude:point[0]},radius}}})});
 return {places:(response.places||[]).slice(0,10).map(({displayName,formattedAddress,googleMapsUri,attributions})=>({displayName,formattedAddress,googleMapsUri,attributions}))}
}
export function publicMapToken(env){
 const token=env.MAPBOX_PUBLIC_TOKEN;
 assert(/^pk\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token));
 return {token}
}
export function server(env=process.env,fetcher=fetch){
 const origin=env.APP_ORIGIN||'http://127.0.0.1:8130';
 const cap=Math.min(100,Number(env.MAX_PROVIDER_UNITS)||0);
 let units=0,minute=0,hits=0,city,stamp=0;
 return createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json');res.setHeader('Vary','Origin');
  const send=(code,obj={})=>{res.writeHead(code);res.end(JSON.stringify(obj))};
  if(req.headers.origin!==origin)return send(403);
  res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS')return send(204);
  if(req.method!=='POST'||req.headers['content-type']!=='application/json'||!['/reach','/places','/applications','/mapbox'].includes(req.url))return send(400);
  const bucket=Math.floor(Date.now()/60000);if(bucket!==minute){minute=bucket;hits=0}
  if(++hits>20)return send(429);
  try{
   let data='';for await(const chunk of req){data+=chunk;if(data.length>2400)return send(413)}
   const body=JSON.parse(data);
   if(req.url==='/applications'){
    if(!city||Date.now()-stamp>3600000){city=await applications(fetcher);stamp=Date.now()}
    return send(200,city)
   }
   if(env.ENABLE_PROVIDERS!=='yes'||!(cap>0))return send(503);
   const weight=req.url==='/reach'?2:1;
   if(units+weight>cap)return send(429);units+=weight;
   if(req.url==='/mapbox')return send(200,publicMapToken(env));
   return send(200,await (req.url==='/reach'?travel:google)(body,env,fetcher));
  }catch{return send(502,{error:'Unavailable'})}
 })
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 if(process.argv[2]==='--snapshot'){
  const data=await applications();
  // Permit only public application fields. Filter to the Midtown bounding region.
  data.records=data.records.filter(row=>+row.X>309000&&+row.X<318500&&+row.Y>4838000&&+row.Y<4845000);
  assert(data.records.length>0);
  await writeFile(new URL('../docs/applications.json',import.meta.url),JSON.stringify(data));
 }else server().listen(8787,'127.0.0.1',()=>console.log('Nearby gateway on loopback port 8787'))
}
