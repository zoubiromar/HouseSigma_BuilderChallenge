'use strict';
// Local map units are zoom 13 vector-tile coordinates, extent 4096.
const lonLat=({x,y})=>[(2289+x/4096)*360/8192-180,Math.atan(Math.sinh(Math.PI*(1-(2988+y/4096)/4096)))*180/Math.PI];
const inToronto=([lng,lat])=>Number.isFinite(lng)&&Number.isFinite(lat)&&lng>-79.85&&lng< -79&&lat>43.45&&lat<44.1;
const inWindow=p=>{const [lng,lat]=lonLat(p);return lng>=-79.44&&lng<=-79.34&&lat>=43.69&&lat<=43.74};
// The common presets are defaults. An override belongs to a listing ID,
// never to a comparison slot, price marker, position or current selection.
const radiusMin=100,radiusMax=3000;
const validRadius=v=>Number.isSafeInteger(v)&&v>=radiusMin&&v<=radiusMax;
const radiusFor=h=>h&&validRadius(s.radii?.[h.id])?s.radii[h.id]:s.radius;
const formatRadius=m=>m>=1000&&m%100===0?(m/1000)+' km':m+' m';
const radiusLabel=h=>formatRadius(radiusFor(h));
function pickedRadii(radii,ids){
 const out={};
 for(const id of ids)if(validRadius(radii?.[id]))out[id]=radii[id];
 return out
}
function setHomeRadius(h,metres){
 if(!canEditRadius(h.id)||!validRadius(metres))return;
 s.radii=pickedRadii(s.radii,picks);
 if(metres===s.radius)delete s.radii[h.id];
 else s.radii[h.id]=metres
}
// Toronto MTM zone 10. Inverse Transverse Mercator on GRS80. Approximate
// NAD83 as WGS84 for neighbourhood display, never cadastral work.
function mtm(x,y){
 if(!(x>275000&&x<345000&&y>4800000&&y<4880000))throw Error('Unsupported XY');
 const a=6378137,f=1/298.257222101,e=f*(2-f),q=e/(1-e),k0=.9999;
 const mu=y/(k0*a*(1-e/4-3*e*e/64-5*e**3/256)),b=(1-Math.sqrt(1-e))/(1+Math.sqrt(1-e));
 const v=mu+(1.5*b-27*b**3/32)*Math.sin(2*mu)+(21*b*b/16-55*b**4/32)*Math.sin(4*mu)+151*b**3/96*Math.sin(6*mu)+1097*b**4/512*Math.sin(8*mu);
 const n=a/Math.sqrt(1-e*Math.sin(v)**2),r=n**3*(1-e)/a**2,t=Math.tan(v)**2,c=q*Math.cos(v)**2,d=(x-304800)/(n*k0);
 const lat=v-n*Math.tan(v)/r*(d*d/2-(5+3*t+10*c-4*c*c-9*q)*d**4/24+(61+90*t+298*c+45*t*t-252*q-3*c*c)*d**6/720);
 const lng=(d-(1+2*t+c)*d**3/6+(5-2*c+28*t-3*c*c+8*q+24*t*t)*d**5/120)/Math.cos(v);
 const p=[-79.5+lng*180/Math.PI,lat*180/Math.PI];if(!inToronto(p))throw Error('Coordinate range');return p;
}
function linePoints(points,minimum=2){
 if(!Array.isArray(points)||points.length<minimum)throw Error('Missing geometry');
 return points.map(pair=>{
  const [lng,lat]=pair;
  if(!Number.isFinite(lng)||!Number.isFinite(lat)||lng< -82||lng> -76||lat<41||lat>46)throw Error('Unexpected CRS');
  return project(lng,lat);
 });
}
function polygons(geometry){
 const {type,coordinates}=geometry,parts=type==='Polygon'?[coordinates]:type==='MultiPolygon'?coordinates:null;
 if(!parts?.length)throw Error('No polygons');
 return parts.map(rings=>{
  if(!rings.length)throw Error('Empty polygon');
  return rings.map(r=>linePoints(r,3));
 });
}
function inRing(p,ring){
 let yes=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const a=ring[i],b=ring[j];
  if(Math.abs((a.x-p.x)*(b.y-p.y)-(b.x-p.x)*(a.y-p.y))<1e-8&&p.x>=Math.min(a.x,b.x)&&p.x<=Math.max(a.x,b.x)&&p.y>=Math.min(a.y,b.y)&&p.y<=Math.max(a.y,b.y))return true;
  if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)yes=!yes;
 }return yes
}
const inShape=(p,parts)=>parts.some(([shell,...holes])=>inRing(p,shell)&&!holes.some(r=>inRing(p,r)));
function nearEdge(p,parts,maxMeters){
 return parts.some(poly=>poly.some(ring=>ring.some((a,i)=>{
  const b=ring[(i+1)%ring.length],dx=b.x-a.x,dy=b.y-a.y;
  const t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);
  return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)*units<=maxMeters
 })))
}
const speeds={walking:4.8,cycling:14,public_transport:18,driving:25};
function simulate(dest){
 const centre=project(...dest.point),r=dest.minutes/60*speeds[dest.mode]*1000/units;
 // Schematic distance envelope. The silhouette is illustrative, not a street graph.
 return [[Array.from({length:64},(_,i)=>{
  const a=i*Math.PI/32,f=.78+.08*Math.cos(4*a+.6)+.055*Math.sin(9*a)+.035*Math.cos(15*a);
  return {x:centre.x+r*Math.cos(a)*f,y:centre.y+r*Math.sin(a)*f}
 })]];
}
let misses=new Map(),reachCache=new Map(),unknownReach=[];
function outcomes(h){
 if(reachCache.has(h))return reachCache.get(h);
 const d=layersData.reach;
 const result=d.network?d.zones.map(z=>{
  const q=(Math.floor(h.y/z.step)+512)*1024+Math.floor(h.x/z.step)+512;
  return z.grid.has(q)?true:z.coverage?.has(q)?false:null
 }):d.shapes.map(poly=>inShape(h,poly));
 reachCache.set(h,result);return result;
}
function reachOn(){return active('reach')&&prefs.limit&&!!layersData.reach.shapes?.length}
function listingScope(h,f){
 return h.mode===f.mode&&h.status===f.status&&(!f.days||h.days<=f.days)&&
  (f.kind===-1||h.kind===f.kind)&&(!f.yard||h.yard)
}
function matchesHome(h,f,limit){
 return listingScope(h,f)&&(!f.max||h.price<=f.max)&&h.price>=f.min&&h.beds>=f.beds&&h.bath>=f.bath&&
  (!limit||outcomes(h).every(v=>v===true))
}
function classify(){
 filtered=[];misses.clear();unknownReach=[];
 for(const h of homes){
  if(!listingScope(h,s))continue;
  const reasons=[];
  if(s.max&&h.price>s.max){if(h.price>s.max*1.05)continue;reasons.push(money(h.price-s.max)+' over max')}
  if(h.price<s.min){if(h.price<s.min*.95)continue;reasons.push(money(s.min-h.price)+' below min')}
  if(h.beds<s.beds){if(s.beds-h.beds>1)continue;reasons.push('1 bedroom short')}
  if(h.bath<s.bath){if(s.bath-h.bath>1)continue;reasons.push('1 bathroom short')}
  if(reachOn()){
   if(outcomes(h).includes(null)){if(!reasons.length)unknownReach.push(h);continue}
   const failed=outcomes(h).map((ok,i)=>ok?-1:i).filter(i=>i>=0);
   if(failed.length){
    const j=failed[0];
    if(failed.length>1||reasons.length||!nearEdge(h,layersData.reach.shapes[j],250))continue;
    reasons.push('Outside '+letters[j]+' · '+prefs.dests[j].minutes+' min'+(layersData.reach.status==='Simulated'?' (sim.)':layersData.reach.network?' (street estimate)':''));
   }
  }
  if(!reasons.length)filtered.push(h);else if(reasons.length===1&&!baseline)misses.set(h.id,reasons[0])
 }
}
const missingReach=()=>unknownReach.filter(h=>cx(h.x)>=0&&cx(h.x)<=W&&cy(h.y)>=0&&cy(h.y)<=H).length;
const nearMisses=()=>Array.from(misses.keys(),id=>homes[id]).filter(h=>cx(h.x)>=0&&cx(h.x)<=W&&cy(h.y)>=0&&cy(h.y)<=H);
function filterException(h){
 if(filtered.includes(h))return '';
 if(h.mode===s.mode){
  const excess=s.max&&h.price>s.max?h.price-s.max:0,below=h.price<s.min?s.min-h.price:0;
  if(excess||below)return (misses.has(h.id)?'Close miss · ':'')+'Outside price filter · '+money(excess||below)+(excess?' over max':' below min')
 }
 return misses.has(h.id)?'Close miss · '+misses.get(h.id):'Outside current search'
}
function missLabel(h){
 const reason=filterException(h);
 return reason?'<span class="missTag reason">'+escapeHTML(reason)+'</span>':''
}
function listTabs(){
 if(!['list','misses'].includes(s.left)||baseline||typeof showExtras!=='undefined'&&!showExtras)return '';
 return `<div class="padded line"><div class="range resultsTabs">${btn('list','Matches '+visible.length,s.left==='list'?'chosen':'')}${btn('misses','Close misses '+nearMisses().length,s.left==='misses'?'chosen':'')}</div>${missingReach()?'<small>'+missingReach()+' more homes have unknown street access. They are excluded from both tabs.</small>':''}${s.left==='misses'?'<small>One difference only. Within 5% of price, one bed or bath short, or within 250 m outside one travel boundary. Dashed pins are excluded from matches.</small>':''}</div>`
}
function missPins(put,keep){
 if(typeof showExtras!=='undefined'&&!showExtras)return;
 if(s.left!=='misses'&&!(keep&&misses.has(keep.id)))return;
 for(const id of misses.keys()){
  const h=homes[id];if(h!==keep&&!isCompared(h))put('home:'+h.id,compact(h.price)+' · Miss',h.addr+' · '+misses.get(h.id),cx(h.x),cy(h.y)-10,'price missPin',40,15)
 }
}
