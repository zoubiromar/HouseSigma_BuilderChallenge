'use strict';
// Travel is stored as destination -> polygon -> ring -> {x,y} in map units.
// Never interpret a polygon as a coordinate or spread a large vertex array.
function travelBounds(shapes,dests){
 if(!Array.isArray(shapes)||!Array.isArray(dests)||!dests.length||shapes.length!==dests.length)return null;
 let west=Infinity,north=Infinity,east=-Infinity,south=-Infinity;
 function include(p){
  if(!Number.isFinite(p?.x)||!Number.isFinite(p.y))return false;
  west=Math.min(west,p.x);north=Math.min(north,p.y);
  east=Math.max(east,p.x);south=Math.max(south,p.y);return true
 }
 for(const [i,parts] of shapes.entries()){
  const point=dests[i]?.point;
  if(!Array.isArray(point)||!inToronto(point)||!include(project(...point)))return null;
  if(!Array.isArray(parts)||!parts.length)return null;
  for(const polygon of parts){
   if(!Array.isArray(polygon)||!polygon.length)return null;
   for(const ring of polygon){
    if(!Array.isArray(ring)||ring.length<3)return null;
    for(const p of ring)if(!include(p))return null
   }
  }
 }
 return east>west&&south>north?{west,north,east,south}:null
}
const minZoom=-8;
function scaleAt(w,h,z){
 return Math.max(w/15400,h/15500,Math.max(.179,Math.min(.212,h/3950))*1.45**z)
}
function mapCentre(w,h,scale,x,y){
 return {x:clamp(x,Math.max(-3500,-8185+w/2/scale),Math.min(5110,8185-w/2/scale)),
         y:clamp(y,Math.max(-3200,-8185+h/2/scale),Math.min(2180,8185-h/2/scale))}
}
function fitView(b,w,h,box){
 if(!b||!(w>0&&h>0&&box.right>box.left&&box.bottom>box.top))return null;
 let best=null,least=Infinity;
 for(let z=5;z>=minZoom;z--){
  const scale=scaleAt(w,h,z);
  const {x,y}=mapCentre(w,h,scale,(b.west+b.east)/2+(w-box.left-box.right)/2/scale,
                                  (b.north+b.south)/2+(h-box.top-box.bottom)/2/scale);
  if(![x,y,scale].every(Number.isFinite))return null;
  const over=Math.max(0,box.left-(w/2+(b.west-x)*scale),w/2+(b.east-x)*scale-box.right,
                         box.top-(h/2+(b.north-y)*scale),h/2+(b.south-y)*scale-box.bottom);
  if(over<least){least=over;best={x,y,z,clipped:over>.01}}
  if(over<=.01||scale===scaleAt(w,h,minZoom))break
 }
 return best
}
function usableMap(){
 const root=main.getBoundingClientRect();
 function rect(selector){
  const r=$(selector)?.getBoundingClientRect();return r?.width&&r.height?r:null
 }
 const top=Math.max(0,...['#left .listTab','#left>.pairSwitches',...(W<900?['#right .overview']:[])].map(a=>(rect(a)?.bottom||root.top)-root.top));
 const bottom=Math.min(H-24,(rect('#legend')?.top||root.bottom)-root.top);
 const left=(rect('#left .side')?.right||root.left)-root.left;
 const right=Math.min(...['#tools','#right .layersPanel',...(W>=900?['#right .overview']:[])].map(a=>(rect(a)?.left||root.right)-root.left));
 const pad=12;
 return {left:left+pad,right:right-pad,top:top+pad,bottom:bottom-pad}
}
function centreReach(){
 const bounds=travelBounds(layersData.reach.shapes,prefs.dests);
 if(!bounds){toast('No complete travel area to fit. The map view is unchanged.');return}
 // Retain the controls on broad layouts. At phone widths the open panel
 // obscures the map. Measure the post-collapse layout before computing scale.
 const prev={x:s.x,y:s.y,z:s.z,layerPanel:s.layerPanel,left:s.left};
 if(W<900){s.layerPanel=false;s.left='';render()}
 let fit=fitView(bounds,W,H,usableMap());
 if((!fit||fit.clipped)&&s.layerPanel){
  s.layerPanel=false;render();fit=fitView(bounds,W,H,usableMap())
 }
 if(!fit){Object.assign(s,prev);render(true);toast('Not enough map space. View unchanged.');return}
 const apply=f=>{s.x=f.x;s.y=f.y;s.z=f.z;render(true)};
 apply(fit);
 // Counts and wrapped legends can change when the map moves.
 const final=fitView(bounds,W,H,usableMap());
 if(final&&(final.z!==fit.z||final.x!==fit.x||final.y!==fit.y)){apply(final);fit=final}
 if(fit.clipped)toast('Part of the travel area extends beyond this Midtown view.');
 if(!s.layerPanel)map.focus({preventScroll:true});
 announce(fit.clipped?'Travel area partially visible at the map limit.':'Travel areas fitted. Settings unchanged.')
}
