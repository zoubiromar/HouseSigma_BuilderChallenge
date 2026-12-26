'use strict';
// Minimal vector tile reader for named points. Only a fixed twelve-tile
// neighbourhood excerpt is requested on explicit category selection.
const retail={supermarket:'Groceries',pharmacy:'Pharmacies',cafe:'Cafés',bakery:'Bakeries',dentist:'Dentists'};
const shopBounds=p=>p.x>=-2048&&p.x<6144&&p.y>=-4096&&p.y<2048;
const tileRoot='https://tiles.openfreemap.org/planet';
function varint(reader){
 let value=0;
 for(let bits=0;bits<70&&reader.i<reader.bytes.length;bits+=7){
  const ch=reader.bytes[reader.i++];value+=(ch&127)*2**bits;
  if(ch<128)return value
 }throw Error('Bad varint')
}
function mvtFields(bytes){
 const r={bytes,i:0},fields=[];
 while(r.i<bytes.length){
  const code=varint(r),wire=code&7;
  if(wire===0){fields.push([code>>>3,varint(r)]);continue}
  if(![1,2,5].includes(wire))throw Error('Wire type');
  const n=wire===2?varint(r):wire===1?8:4;if(r.i+n>bytes.length)throw Error('Short field');
  if(wire===2)fields.push([code>>>3,bytes.subarray(r.i,r.i+n)]);
  r.i+=n
 }
 return fields
}
function tilePlaces(bytes,dx,dy){
 const decoder=new TextDecoder(),decode=b=>decoder.decode(b),rows=[];
 for(const [key,layer] of mvtFields(bytes)){
  if(key!==3)continue;
  const parts=mvtFields(layer),at=id=>parts.find(([k])=>k===id)?.[1],all=id=>parts.filter(([k])=>k===id).map(x=>x[1]);
  if(decode(at(1))!=='poi')continue;
  const keys=all(3).map(decode),values=all(4).map(v=>decode(mvtFields(v).find(i=>i[0]===1)?.[1])),extent=at(5)||4096;
  for(const raw of all(2)){
   const f=Object.fromEntries(mvtFields(raw));if(f[3]!==1||!f[2]||!f[4])continue;
   const tags=Object.create(null),r={bytes:f[2],i:0};
   while(r.i<r.bytes.length)tags[keys[varint(r)]]=values[varint(r)];
   const category=[tags.subclass,tags.class].find(c=>Object.hasOwn(retail,c));
   if(!category||!tags.name)continue;
   const pt={bytes:f[4],i:0},zz=n=>(n>>>1)^-(n&1);
   if((varint(pt)&7)!==1)continue;
   const x=zz(varint(pt)),y=zz(varint(pt));if(x<0||x>=extent||y<0||y>=extent)continue;
   rows.push({category,name:tags.name,x:2048*(dx+x/extent),y:2048*(dy+y/extent)})
  }
 }
 return rows
}
let shopData={status:'Off',items:[]},shopVersion=0;
const wantsShops=()=>prefs.categories.some(c=>Object.hasOwn(retail,c));
const wantsCity=()=>prefs.categories.some(c=>['library','family'].includes(c));
async function getShops(){
 if(document.documentElement?.dataset?.localDrive){
  shopData={status:'Unavailable',items:[],detail:'No local shop excerpt'};
  await Promise.resolve();syncResult('places');return
 }
 if(shopData.status==='Checking')return;
 const ticket=++shopVersion;
 shopData={status:'Checking',items:[]};syncResult('places');
 try{
  const meta=await fetchData(tileRoot);
  const template=meta.tiles?.find(s=>s.startsWith(tileRoot+'/')&&s.includes('{z}/{x}/{y}.pbf'));
  if(!template||meta.maxzoom<14)throw Error('Invalid tile source');
  const result=[];
  for(const dy of [-2,-1,0]){
   if(ticket!==shopVersion)return;
   const row=await Promise.all([-1,0,1,2].map(async dx=>{
    const url=template.replace('{z}',14).replace('{x}',4578+dx).replace('{y}',5976+dy);
    const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error('Tile unavailable');
    return tilePlaces(new Uint8Array(await response.arrayBuffer()),dx,dy)
   }));
   result.push(...row.flat())
  }
  const items=result.filter(p=>Object.hasOwn(placeTypes,p.category)&&inWindow(p));
  if(!items.length)throw Error('No usable points');
  if(ticket!==shopVersion)return;
  // A newly downloaded static tile set is still a snapshot. Its capture
  // date is known, but individual businesses have no reliable edit date.
  shopData={status:'Snapshot',fetchedAt:new Date().toISOString(),date:today(),items,source:template,detail:'OpenFreeMap tiles · Business edit dates unknown'};
 }catch{if(ticket===shopVersion)shopData={status:'Unavailable',failed:true,items:[],detail:'Map tiles unavailable'}}
 if(ticket===shopVersion){monitor('shops',shopData.failed?'Unavailable':'Retrieved');syncResult('places')}
}
function shopSummary(){
 return 'OpenStreetMap · '+quality('places',shopData)+(shopData.fetchedAt?' · Captured '+checkedAt(shopData.fetchedAt)+' · Edit dates unknown':'')+' · Partial Midtown'+(shopData.items.length?' · '+shopData.items.filter(p=>prefs.categories.includes(p.category)).length+' selected points':'')
}
function saveShopData(){
 const data={...shopData,licence:'© OpenStreetMap contributors · ODbL 1.0 · OpenMapTiles · OpenFreeMap',items:shopData.items.map(p=>({name:p.name,category:p.category,coordinates:lonLat(p)}))};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='Midtown-places-ODbL.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
