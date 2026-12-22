'use strict';
// The demo has a bounded Midtown dataset. Lay it out once per zoom or
// content change, including neighbours beyond every edge of the screen.
// A pan then only projects and clips this scene. Results use the real viewport.
function collisionGrid(){
 const cells=new Map();
 function visit(x,y,w,h,fn){
  for(let i=Math.floor((x-w)/96);i<=Math.floor((x+w)/96);i++)
   for(let j=Math.floor((y-h)/96);j<=Math.floor((y+h)/96);j++)
    if(fn(i+','+j))return true;
  return false
 }
 return {
  add(box){
   const [x,y,w,h]=box;
   visit(x,y,w,h,key=>{
    if(!cells.has(key))cells.set(key,[]);
    cells.get(key).push(box)
   })
  },
  hits(x,y,w,h){
   // Tiny tolerance for exact contact after a fractional camera translation.
   return visit(x,y,w,h,key=>cells.get(key)?.some(([a,b,c,d])=>
    Math.abs(x-a)<w+c-1e-6&&Math.abs(y-b)<h+d-1e-6))
  }
 }
}
function homeGroups(rows,keep){
 const broad=!baseline&&k<.28,dx=broad?91:k>.5?55:68,dy=broad?57:k>.5?28:41;
 const groups=[];
 for(const h of rows){
  if(h===keep||isCompared(h))continue;
  const match=groups.find(g=>Math.abs(h.x-g.anchor.x)*k<dx&&Math.abs(h.y-g.anchor.y)*k<dy);
  if(match)match.items.push(h);
  else groups.push({anchor:h,items:[h]})
 }
 return groups
}
function markerKey(action,point){
 if(action.startsWith('cluster:'))return 'group:'+windowGroups[+action.split(':')[1]].items.map(h=>h.id).join(',');
 if(point){
  const type=action.startsWith('school:')?'school':action.split(':')[1];
  return type+':'+rowIdentity(type,point)+':'+(point.code||'')
 }
 return action
}
// Measure balanced text only once per distinct name and style. Screen
// furniture can hide a name but must not push it to the other side of its sign.
const nameSizes=new Map();
function layoutNames(names,grid){
 if(!names.length)return;
 const samples=new Map(),batch=document.createDocumentFragment();
 for(const m of names){
  if(nameSizes.has(m.desc)||samples.has(m.desc))continue;
  const sample=document.createElement('button');
  sample.className=m.cl;sample.innerHTML=m.desc;
  sample.tabIndex=-1;sample.style.visibility='hidden';
  samples.set(m.desc,sample.querySelector('.transitName'));batch.append(sample)
 }
 if(samples.size){
  pins.append(batch);
  for(const [key,el] of samples)nameSizes.set(key,[el.offsetWidth/2+3,el.offsetHeight/2+2]);
  for(const el of samples.values())el.parentElement.remove()
 }
 names.sort((a,b)=>b.priority-a.priority||b.station-a.station);
 const labelled=new Map();
 for(const m of names){
  const {x,y,station,desc}=m,[w,h]=nameSizes.get(desc),gap=station?19:16;
  const previous=labelled.get(desc);
  if(previous&&Math.hypot(x-previous.x,y-previous.y)<280)continue;
  const fit=[[w+gap,0],[-w-gap,0],[0,h+gap],[0,-h-gap]].find(([u,v])=>!grid.hits(x+u,y+v,w,h));
  if(!fit)continue;
  const [u,v]=fit;
  m.label={u,v,w,h};grid.add([x+u,y+v,w,h]);labelled.set(desc,m)
 }
}
function panelBoxes(){
 const origin=main.getBoundingClientRect(),boxes=[];
 for(const panel of main.querySelectorAll('#left>*,#right>*,#legend>*,#tools,#sourceTray>*,#credits,#scale')){
  const {left,top,width,height}=panel.getBoundingClientRect();
  if(width&&height)boxes.push([left-origin.left+width/2,top-origin.top+height/2,width/2+4,height/2+4])
 }
 return boxes
}
let pinScene;
const mountedPins=new Map();
function installPins(markers,names,grid){
 layoutNames(names,grid);
 const zoomChanged=pinScene&&pinScene.scale!==k;
 pinScene={markers,x:s.x,y:s.y,scale:k,panels:names.length?panelBoxes():[]};
 projectPins(zoomChanged&&!pan&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
}
// Controls can move around the panels. When panning, let them query
// the existing geography, never use their new screen position to re-pack pins.
function pinObstacles(){
 if(!schoolSpot&&!spotLocks.size&&!prefs.closest)return;
 if(!pinScene.obstacles){
  const grid=collisionGrid();
  for(const {x,y,w,h,label} of pinScene.markers){
   grid.add([x,y,w,h]);
   if(label)grid.add([x+label.u,y+label.v,label.w,label.h])
  }
  pinScene.obstacles=grid
 }
 const dx=(pinScene.x-s.x)*k,dy=(pinScene.y-s.y)*k;
 return (x,y,w,h)=>pinScene.obstacles.hits(x-dx,y-dy,w,h)
}
function projectPins(enter=false){
 const {markers,x:left,y:top,panels}=pinScene;
 const dx=(left-s.x)*k,dy=(top-s.y)*k;
 const shown=new Set(),batch=document.createDocumentFragment();
 const stamp=!baseline&&schoolStamp;
 const entries=stamp?[...markers,{key:'mockStamp',cl:'mockStamp',desc:'Mock area',x:stamp[0]-dx,y:stamp[1]-dy,w:46,h:14}]:markers;
 for(const m of entries){
  const x=m.x+dx,y=m.y+dy;
  // Clip by the footprint, so the symbol slides across an edge without
  // clamping it or snapping it to a different free slot.
  if(x < -m.w || x>W+m.w || y < -m.h || y>H+m.h)continue;
  shown.add(m.key);
  let el=mountedPins.get(m.key);
  if(!el){
   el=document.createElement(m.action?'button':'span');
   if(m.action)el.tabIndex=-1;
   else el.setAttribute('aria-hidden','true');
   mountedPins.set(m.key,el);batch.append(el);
   if(enter&&el.animate)el.animate([{opacity:.35},{opacity:1}],{duration:115,easing:'ease-out'})
  }
  if(el.pin!==m){
   if(el.pin?.desc!==m.desc)el.innerHTML=m.desc;
   if(el.pin?.cl!==m.cl)el.className=m.cl;
   if(m.action&&el.dataset.act!==m.action)el.dataset.act=m.action;
   if(m.title&&el.title!==m.title){el.title=m.title;el.setAttribute('aria-label',m.title)}
   el.pin=m;
   el.nameNode=m.transit?el.querySelector('.transitName'):null;
   if(m.label){
    const {u,v}=m.label;
    Object.assign(el.nameNode.style,{left:'calc(50% + '+u+'px)',top:'calc(50% + '+v+'px)',
     textAlign:u<0?'right':u>0?'left':'center'})
   }
  }
  el.style.left=x+'px';el.style.top=y+'px';
  if(el.nameNode){
   let show=false;
   if(m.label){
    const {u,v,w,h}=m.label,a=x+u,b=y+v;
    show=x>=12&&y>=12&&x<=W-12&&y<=H-12&&a-w>=4&&a+w<=W-4&&b-h>=4&&b+h<=H-4&&
     !panels.some(([p,q,r,t])=>Math.abs(x-p)<r&&Math.abs(y-q)<t||Math.abs(a-p)<r+w&&Math.abs(b-q)<t+h)
   }
   el.nameNode.style.visibility=show?'visible':'hidden'
  }
 }
 for(const [key,el] of mountedPins)if(!shown.has(key)){el.remove();mountedPins.delete(key)}
 pins.append(batch)
}
