'use strict';
// No remote traffic. Graph units are the bundled map's local vector units.
// Dijkstra follows directed bicycle links, reversing edges for an arrive-by search.
function makeGraph({nodes,arcs}){
 const count=nodes.length,head=new Int32Array(count).fill(-1),to=new Int32Array(arcs.length*2),next=new Int32Array(to.length),flags=new Uint8Array(to.length),length=new Float32Array(to.length);
 let size=0;
 function add(a,b,f){
  const [x,y]=nodes[a],[u,v]=nodes[b];
  length[size]=Math.hypot(x-u,y-v);to[size]=b;flags[size]=f;next[size]=head[a];head[a]=size++
 }
 for(const [a,b,f] of arcs){add(a,b,f);add(b,a,(f&1)|((f&2)<<1)|((f&4)>>1))}
 return {nodes,head,to,next,flags,length}
}
function distances(graph,centre,mode,direction,budget){
 const {nodes,head,to,next,flags,length}=graph;
 const mask=mode==='walking'?1:direction==='arrival'?4:2;
 let start=-1,snap=120;
 for(let i=0;i<nodes.length;i++){
  const [x,y]=nodes[i],delta=Math.hypot(centre.x-x,centre.y-y);
  if(delta>=snap)continue;
  for(let j=head[i];j!==-1;j=next[j])if(flags[j]&mask){start=i;snap=delta;break}
 }
 if(start<0)throw Error('Outside network');
 const best=new Float64Array(nodes.length).fill(Infinity);
 const heap=[];
 const parent=budget===Infinity?new Int32Array(nodes.length).fill(-1):null;
 function offer(id,cost,via=-1){
  if(cost>=best[id]||cost>budget)return;
  best[id]=cost;if(parent)parent[id]=via;
  let j=heap.length;while(j&&heap[(j-1)>>1].cost>cost){heap[j]=heap[(j-1)>>1];j=(j-1)>>1}
  heap[j]={id,cost}
 }
 offer(start,snap);
 while(heap.length){
  const {id,cost}=heap[0],last=heap.pop();
  if(heap.length){
   let i=0;
   while(2*i+1<heap.length){
    let c=2*i+1;if(c+1<heap.length&&heap[c+1].cost<heap[c].cost)c++;
    if(heap[c].cost>=last.cost)break;
    heap[i]=heap[c];i=c
   }
   heap[i]=last
  }
  if(cost!==best[id])continue;
  for(let j=head[id];j!==-1;j=next[j])if(flags[j]&mask)offer(to[j],cost+length[j],id);
 }
 return {best,snap,start,parent}
}
// Independent coverage mask. A grid cell too far from any eligible link
// is unknown and never counts as a near miss. Search includes access cost.
function graphCoverage(graph,mode,direction){
 const mask=mode==='walking'?1:direction==='arrival'?2:4;
 const cache=graph.coverage??=new Map();
 if(cache.has(mask))return cache.get(mask);
 const cells=new Set(),step=48;
 for(let i=0;i<graph.nodes.length;i++){
  let j=graph.head[i];
  while(j!==-1&&!(graph.flags[j]&mask))j=graph.next[j];
  if(j<0)continue;
  const [x,y]=graph.nodes[i],cx=Math.floor(x/step),cy=Math.floor(y/step);
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
   const a=cx+dx,b=cy+dy;
   if(((a+.5)*step-x)**2+((b+.5)*step-y)**2<=(75/.8635)**2)cells.add((b+512)*1024+a+512)
  }
 }
 cache.set(mask,cells);return cells
}
function streetArea(graph,{centre,mode,minutes},direction){
 const scale=.8635,speed=mode==='walking'?4.8:14;
 const budget=minutes/60*speed*1000/scale;
 const {best,snap}=distances(graph,centre,mode,direction,budget);
 // Rasterize short access links (at most 75 m). Cell centres must still
 // satisfy the total distance budget. A non-covered cell means unknown.
 const grid=new Set(),step=48,S=1024,pack=(x,y)=>(y+512)*S+x+512;
 let count=0;
 for(let i=0;i<best.length;i++){
  if(!Number.isFinite(best[i]))continue;
  count++;
  const [x,y]=graph.nodes[i],cx=Math.floor(x/step),cy=Math.floor(y/step),max=Math.min(75/scale,budget-best[i]);
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
   const a=cx+dx,b=cy+dy;
   if(Math.hypot((a+.5)*step-x,(b+.5)*step-y)<=max)grid.add(pack(a,b))
  }
 }
 if(count<5||grid.size<6)throw Error('Insufficient network');
 // Trace the union edges. Clockwise shells and counterclockwise holes
 // are filled using the same even-odd rule as the point membership test.
 const edges=new Map();
 function add(a,b){if(!edges.has(a))edges.set(a,[]);edges.get(a).push(b)}
 for(const q of grid){
  if(!grid.has(q-S))add(q,q+1);
  if(!grid.has(q+1))add(q+1,q+1+S);
  if(!grid.has(q+S))add(q+S+1,q+S);
  if(!grid.has(q-1))add(q+S,q)
 }
 const rings=[];
 while(edges.size){
  const start=edges.keys().next().value,ring=[];
  let q=start,previous=0;
  do{
   const list=edges.get(q);if(!list)throw Error('Broken boundary');
   const next=list.pop();if(!list.length)edges.delete(q);
   if(next-q!==previous)ring.push({x:(q%S-512)*step,y:(Math.floor(q/S)-512)*step});
   previous=next-q;q=next
  }while(q!==start);
  rings.push(ring)
 }
 return {rings,grid,step,coverage:graphCoverage(graph,mode,direction),snap:Math.round(snap*scale),speed,count}
}
// Point-to-point routes use the actual pedestrian graph, not the travel
// envelope or a straight-line speed. No car permissions exist in this graph.
function walkRoute(graph,from,to){
 const scale=.8635,maxAccess=75/scale;
 if(![from?.x,from?.y,to?.x,to?.y].every(Number.isFinite))return null;
 const key=from.x+','+from.y;
 const origins=graph.walkTrees??=new Map();
 if(!origins.has(key)){
  let tree;
  try{tree=distances(graph,from,'walking','departure',Infinity)}
  catch{return null}
  if(tree.snap>maxAccess)return null;
  if(origins.size>=3)origins.delete(origins.keys().next().value);
  origins.set(key,tree)
 }
 // Use the nearest eligible node even when it is disconnected. Snapping to
 // a farther reachable road instead can silently jump a barrier.
 const {best,snap,start,parent}=origins.get(key);
 let end=-1,gap=Infinity;
 for(let i=0;i<graph.nodes.length;i++){
  const [x,y]=graph.nodes[i],d=(x-to.x)**2+(y-to.y)**2;
  if(d>=gap||d>maxAccess**2)continue;
  for(let e=graph.head[i];e!==-1;e=graph.next[e]){
   if(graph.flags[e]&1){end=i;gap=d;break}
  }
 }
 if(end<0||!Number.isFinite(best[end])||best[end]<=snap)return null;
 const metres=(best[end]+Math.sqrt(gap))*scale;
 const path=[];
 for(let i=end;i!==-1;i=parent[i]){
  if(path.length>=graph.nodes.length)return null;
  path.push(graph.nodes[i]);
  if(i===start)break
 }
 if(path.at(-1)!==graph.nodes[start])return null;
 path.reverse();
 return {metres,path,minutes:Math.ceil(metres/80),access:[snap*scale,Math.sqrt(gap)*scale]}
}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
 let graph;
 self.onmessage=async({data:{id,dests,direction,kind,from,to}})=>{
  try{
   if(!graph)graph=(async()=>{
    const r=await fetch('./network.bin'+location.search);
    if(!r.ok)throw Error();
    return makeGraph(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json())
   })();
   const built=await graph;
   if(kind==='walkLine'){
    self.postMessage({kind,id,route:walkRoute(built,from,to)});return
   }
   const zones=dests.map(d=>streetArea(built,d,direction));
   self.postMessage({id,zones})
  }catch(e){graph=null;self.postMessage({kind,id,error:e.message==='Outside network'?'Out of coverage':'Unavailable'})}
 }
}
