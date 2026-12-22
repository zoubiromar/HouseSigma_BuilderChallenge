'use strict';
// A connector has its own origin, even if the card is on the other home.
// Keep this non-modal so a place marker still opens its normal dialog directly.
const lineTip=$('#lineTip'),radiusReadout=$('#radiusReadout');
let editingRadii=false;
let highlight=null,ringDrag=null;
const lineNode=key=>linksMap.querySelector(actSelector('line:'+key));
const gripNode=id=>linksMap.querySelector(actSelector('ring:'+id));
function closeHighlight(restore=false){
 if(!highlight)return;
 const node=lineNode(highlight.row.key);
 highlight=null;
 lineTip.hidden=true;
 lineTip.replaceChildren();
 node?.setAttribute('aria-expanded','false');
 if(restore)(node||map).focus({preventScroll:true})
}
function placeHighlight(){
 const {row,fraction}=highlight;
 const x=cx(row.h.x)+(cx(row.p.x)-cx(row.h.x))*fraction;
 const y=cy(row.h.y)+(cy(row.p.y)-cy(row.h.y))*fraction;
 const w=lineTip.offsetWidth,h=lineTip.offsetHeight;
 const box=pairFrame(8);
 const [l,r]=box.right-box.left>=w?[box.left,box.right-w]:[8,W-w-8];
 const [t,b]=box.bottom-box.top>=h?[box.top,box.bottom-h]:[8,H-h-8];
 // Prefer an adjacent position with both the line and the place still visible.
 const offsets=[[x+18,y-h/2],[x-w-18,y-h/2],[x-w/2,y+18],[x-w/2,y-h-18]];
 const candidates=offsets.map(([a,b0])=>[clamp(a,l,r),clamp(b0,t,b)]);
 function cost([a,b]){
  const covers=(px,py)=>px>=a-13&&px<=a+w+13&&py>=b-13&&py<=b+h+13;
  return 4*covers(cx(row.p.x),cy(row.p.y))+2*covers(x,y)+covers(cx(row.h.x),cy(row.h.y))
 }
 const [left,top]=candidates.sort((a,b)=>cost(a)-cost(b))[0];
 lineTip.style.left=left+'px';lineTip.style.top=top+'px'
}
function refreshHighlight(key){
 if(!highlight||highlight.row.routeKey!==key)return;
 const {row}=highlight;
 $('#tipStats').innerHTML=routeValues(row)+(row.locked?'':'<small>'+escapeHTML(walkSourceNote(row))+'</small>');
 placeHighlight()
}
function highlightContent(){
 const {row}=highlight;
 lineTip.className=pairStyle(row.number);
 lineTip.setAttribute('aria-describedby','tipFrom tipStats tipSource');
 $('#tipFrom').innerHTML=(row.number>=0?homeNumber(row.number):'')+escapeHTML(row.h.addr+' · '+row.label);
 $('#lineTitle').textContent=row.p.name;
 $('#tipSource').textContent='Location · '+row.source+' · '+row.status+' · '+row.date+'. Partial coverage. '+row.caveat;
 requestWalk(row);
 refreshHighlight(row.routeKey)
}
function openHighlight(node,event){
 const row=lineByKey(node.dataset.line);
 if(!row||ringDrag||!row.locked&&(!prefs.closest||!active(row.t)||row.category==='cafe'))return;
 dismiss();closeHighlight();
 const box=map.getBoundingClientRect(),dx=cx(row.p.x)-cx(row.h.x),dy=cy(row.p.y)-cy(row.h.y);
 const proj=(event.clientX-box.left-cx(row.h.x))*dx+(event.clientY-box.top-cy(row.h.y))*dy;
 const fraction=event.type==='click'&&event.detail&&dx*dx+dy*dy?clamp(proj/(dx*dx+dy*dy),0,1):.5;
 highlight={row,fraction};
 node.setAttribute('aria-expanded','true');
 lineTip.innerHTML='<div id="tipFrom"></div><strong id="lineTitle"></strong>'+
  '<button class="tipClose" aria-label="Close highlights">'+ic('close',17)+'</button>'+
  '<div id="tipStats" aria-live="polite"></div><small id="tipSource"></small>'+
  '<button class="tipPlace">Place details &amp; source '+ic('arrow',14)+'</button>';
 lineTip.hidden=false;highlightContent();
 lineTip.querySelector('.tipClose').focus({preventScroll:true})
}
lineTip.addEventListener('click',e=>{
 if(!highlight||!e.target.closest('.tipPlace,.tipClose'))return;
 const {row}=highlight;
 closeHighlight(true);
 if(e.target.closest('.tipPlace'))row.locked?viewSpot(row.locked,row.h):showInfo(row.t,row.p,row.h)
});
for(const type of ['pointerdown','focusin'])document.addEventListener(type,e=>{
 if(highlight&&!lineTip.contains(e.target))closeHighlight()
},true);

// Provide a discoverable pointer and keyboard target on each ring. Put
// handles on opposite sides for co-located listings and avoid the panels.
function radiusGrip(h,n,x,y,r,bounds,blocked){
 const other=n>=0?homes[picks[1-n]]:null;
 const left=other&&(h.x===other.x?!n:h.x<other.x);
 const obstacles=reserved.map(([a,b,w,t])=>[a,b,w,t,3]);
 const compact=other&&len(h,other)*k<82;
 for(const g of lineGroups){
  const i=g.number,offset=compact&&i>=0?(i?1:-1):0;
  obstacles.push([cx(g.h.x)+offset*21,cy(g.h.y)+(pairPinBelow(g.h,i,compact)?22:-22),offset?16:49,17,3]);
  for(const row of drawnRows(g.rows))obstacles.push([cx(row.p.x),cy(row.p.y)-(row.t==='school'?10:0),13,13,2])
 }
 let best=null;
 for(let j=0;j<24;j++){
  const offset=Math.ceil(j/2)*(j%2?15:-15);
  const angle=(left?180:0)+offset,rad=angle*Math.PI/180;
  const u=x+r*Math.cos(rad),v=y+r*Math.sin(rad);
  let cost=Math.max(0,bounds.left+15-u,u-bounds.right+15,bounds.top+15-v,v-bounds.bottom+15)*4;
  if(blocked?.(u,v,17,17))cost+=52;
  for(const [a,b,w,t,weight] of obstacles){
   const gap=Math.hypot(Math.max(0,Math.abs(u-a)-w),Math.max(0,Math.abs(v-b)-t));
   cost+=weight*Math.max(0,17-gap)
  }
  if(!best||cost<best.cost)best={u,v,angle,cost};
  if(!cost)break
 }
 const {u,v,angle}=best;
 reserved.push([u,v,18,18]);
 return '<g role="slider" class="radiusGrip '+pairStyle(n)+'" tabindex="0" data-edge="'+h.id+'" data-act="ring:'+h.id+
  '" aria-label="'+(n>=0?'Home '+(n+1)+' · ':'')+escapeHTML(h.addr)+' radius in metres" aria-valuemin="'+radiusMin+'" aria-valuemax="'+radiusMax+
  '" aria-valuenow="'+radiusFor(h)+'" aria-valuetext="'+radiusLabel(h)+'" transform="translate('+u+' '+v+') rotate('+angle+')">'+
  '<circle r="17" fill="transparent"/><circle class="knob" r="10"/><path d="M-2 -3.5l-3.5 3.5L-2 3.5M2 -3.5l3.5 3.5L2 3.5"/></g>'
}
const ringNode=id=>linksMap.querySelector('[data-radius-home="'+id+'"]');
function edgeAt(event){
 const el=event.target.closest('[data-edge]');
 if(!el||pickPoint>=0||pan||modal.open)return;
 const box=map.getBoundingClientRect(),x=event.clientX-box.left,y=event.clientY-box.top;
 let id=Number(el.dataset.edge);
 if(!canEditRadius(id))return;
 const gap=i=>Math.abs(Math.hypot(x-cx(homes[i].x),y-cy(homes[i].y))-radiusFor(homes[i])*k/units);
 // When hit areas overlap, prefer the nearer stroke. A knob is unambiguous.
 if(paired()&&el.classList.contains('radiusHit'))for(const i of picks)if(gap(i)<gap(id))id=i;
 const h=homes[id],dx=x-cx(h.x),dy=y-cy(h.y);
 const cursor=['ew-resize','nwse-resize','ns-resize','nesw-resize'][(Math.round(Math.atan2(dy,dx)*4/Math.PI)+4)%4];
 el.style.cursor=cursor;
 return {id,h,x,y,cursor,grab:Math.hypot(dx,dy)}
}
function hoverEdge(e){
 if(ringDrag)return;
 const edge=edgeAt(e);
 for(const group of linksMap.querySelectorAll('[data-radius-home]'))group.classList.toggle('hot',Number(group.dataset.radiusHome)===edge?.id)
}
linksMap.addEventListener('pointerover',hoverEdge);
linksMap.addEventListener('pointermove',hoverEdge);
linksMap.addEventListener('pointerout',()=>linksMap.querySelector('.hot')?.classList.remove('hot'));
function previewRing(){
 const {id,h,metres,x,y}=ringDrag,slot=paired()?picks.indexOf(id):-1;
 const radius=metres*k/units,angle=Math.atan2(y-cy(h.y),x-cx(h.x));
 const u=cx(h.x)+radius*Math.cos(angle),v=cy(h.y)+radius*Math.sin(angle);
 const group=ringNode(id),grip=gripNode(id);
 group.classList.add('hot');
 for(const circle of group.children)circle.setAttribute('r',radius);
 grip.setAttribute('transform','translate('+u+' '+v+') rotate('+angle*180/Math.PI+')');
 grip.setAttribute('aria-valuenow',metres);
 grip.setAttribute('aria-valuetext',formatRadius(metres));
 for(const el of linksMap.querySelectorAll('.radiusTag.'+pairStyle(slot)+',.connection:not(.lockedLine).'+pairStyle(slot)))el.classList.add('sizing');
 radiusReadout.hidden=false;
 radiusReadout.className=pairStyle(slot);
 radiusReadout.textContent=(slot>=0?'Home '+(slot+1):'Radius')+' · '+formatRadius(metres);
 radiusReadout.style.left=clamp(u,70,W-70)+'px';
 radiusReadout.style.top=clamp(v<58?v+28:v-32,20,H-20)+'px'
}
function applyRadius(id,value,focus=false){
 if(!canEditRadius(id)||!validRadius(value))return;
 const h=homes[id];
 if(radiusFor(h)!==value){
  const scroll=$('#left .detail')?.scrollTop;
  setHomeRadius(h,value);
  if(s.layerPanel)refitAfterLayers=true;
  render();
  if(scroll)$('#left .detail')?.scrollTo(0,scroll);
  announce((paired()?'Home '+(picks.indexOf(id)+1):h.addr)+' radius '+radiusLabel(h)+'. Nearby distances updated.')
 }
 if(focus)gripNode(id)?.focus({preventScroll:true})
}
linksMap.addEventListener('pointerdown',e=>{
 if(ringDrag||e.button!==0||e.isPrimary===false)return;
 const edge=edgeAt(e);
 if(!edge)return;
 e.preventDefault();e.stopPropagation();
 dismiss();
 const {h,id,x,y,cursor,grab}=edge;
 gripNode(id).focus({preventScroll:true});
 ringDrag={id,h,grab,x,y,originX:cx(h.x),originY:cy(h.y),scale:k,metres:radiusFor(h),pointer:e.pointerId};
 map.classList.add('resizing');
 map.style.setProperty('--resize',cursor);
 // Capture on the map, which survives SVG redraws from source checks.
 try{map.setPointerCapture(e.pointerId)}catch{}
 previewRing()
});
function trackRing(e){
 if(!ringDrag||ringDrag.pointer!==e.pointerId)return;
 const box=map.getBoundingClientRect(),d=ringDrag;
 d.x=e.clientX-box.left;d.y=e.clientY-box.top;
 const delta=Math.hypot(d.x-d.originX,d.y-d.originY)-d.grab;
 d.metres=clamp(Math.round(radiusFor(d.h)+delta*units/d.scale),radiusMin,radiusMax);
 previewRing()
}
function endRing(save=false,redraw=true){
 if(!ringDrag)return;
 const {id,pointer,metres,h}=ringDrag;
 ringDrag=null;
 map.classList.remove('resizing');map.style.removeProperty('--resize');
 radiusReadout.hidden=true;
 if(map.hasPointerCapture(pointer))map.releasePointerCapture(pointer);
 if(save&&canEditRadius(id)&&radiusFor(h)!==metres)applyRadius(id,metres,true);
 else if(redraw){drawConnections();gripNode(id)?.focus({preventScroll:true})}
}
map.addEventListener('pointerdown',e=>{if(ringDrag)e.stopImmediatePropagation()},true);
map.addEventListener('wheel',e=>{if(ringDrag){e.preventDefault();e.stopImmediatePropagation()}},{capture:true,passive:false});
document.addEventListener('pointermove',trackRing,true);
document.addEventListener('pointerup',e=>{
 if(ringDrag?.pointer===e.pointerId){trackRing(e);endRing(true)}
},true);
for(const type of ['pointercancel','lostpointercapture'])map.addEventListener(type,e=>{
 if(e.pointerId===ringDrag?.pointer)endRing()
});
window.addEventListener('blur',()=>endRing());
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||modal.open||!ringDrag&&!highlight)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(ringDrag)endRing();else closeHighlight(true)
},true);
linksMap.addEventListener('keydown',e=>{
 const grip=e.target.closest('.radiusGrip');
 if(!grip||ringDrag)return;
 const id=Number(grip.dataset.edge),step=e.shiftKey?1:10;
 const delta={ArrowRight:step,ArrowUp:step,ArrowLeft:-step,ArrowDown:-step,PageUp:100,PageDown:-100}[e.key];
 if(!delta&&e.key!=='Home'&&e.key!=='End')return;
 e.stopPropagation();e.preventDefault();
 const metres=e.key==='Home'?radiusMin:e.key==='End'?radiusMax:clamp(radiusFor(homes[id])+delta,radiusMin,radiusMax);
 applyRadius(id,metres,true)
});
function inputRadius(e){
 const el=e.target.closest('input[data-home-radius]');
 if(!el||!prefs.closest||e.type==='keydown'&&e.key!=='Enter')return;
 const id=Number(el.dataset.homeRadius),v=el.valueAsNumber;
 if(!validRadius(v)){
  el.value=radiusFor(homes[id]);announce('Enter a whole radius from 100 to 3000 metres.');
  toast('Use 100–3,000 whole metres');return
 }
 // Keep the drawer mounted during change-on-blur, so Tab, the next
 // pointer click and native stepper controls keep their original targets.
 editingRadii=true;
 try{applyRadius(id,v)}finally{editingRadii=false}
}
$('#right').addEventListener('change',inputRadius);
$('#right').addEventListener('keydown',inputRadius);
function syncMapEdits(){
 if(ringDrag){
  const {h,id,scale,originX,originY}=ringDrag;
  if(!gripNode(id)||scale!==k||originX!==cx(h.x)||originY!==cy(h.y))endRing(false,false);
  else previewRing()
 }
 if(!highlight)return;
 const {row}=highlight,next=lineByKey(row.key),node=lineNode(row.key);
 if(!node||!next||next.routeKey!==row.routeKey||next.p.name!==row.p.name||pickPoint>=0||!row.locked&&!prefs.closest)return closeHighlight();
 node.setAttribute('aria-expanded','true');
 highlight.row=next;highlightContent()
}
