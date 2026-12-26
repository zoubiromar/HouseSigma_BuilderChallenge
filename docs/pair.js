'use strict';
// The listing being read is separate from the saved comparison. Numbers
// identify homes. Letters A and B always refer to the travel destinations.
let refitAfterLayers=false;
function paired(){return !baseline&&picks.length===2}
// A solitary ring belongs to the open listing, which need not occupy a
// comparison slot. With a pair, a third listing is still preview-only.
function ownsRadius(id){
 return !baseline&&!!homes[id]&&(paired()?picks.includes(id):s.left==='detail'&&s.focus===id)
}
function canEditRadius(id){return (typeof showExtras==='undefined'||showExtras)&&prefs.closest&&ownsRadius(id)}
function pairStyle(i){return i===0?'homeOne':i===1?'homeTwo':'homeOther'}
function isCompared(h){return paired()&&picks.includes(h.id)}
function homeNumber(i){
 return '<span class="homeNumber '+pairStyle(i)+'" aria-hidden="true">'+(i+1)+'</span>'
}
function pairSwitches(card=false){
 if(!paired())return '';
 return '<div class="pairSwitches" role="group" aria-label="Switch between compared homes">'+picks.map((id,i)=>{
  const h=homes[id],style=i?'Dashed':'Solid',showRadius=typeof showExtras==='undefined'||showExtras;
  const text='Home '+(i+1)+' · '+h.addr+(filterException(h)?' · '+filterException(h):'')+(showRadius&&prefs.closest?' · '+style.toLowerCase():'')+(showRadius?' · '+radiusLabel(h)+' radius':'');
  const key=filterException(h)?escapeHTML(filterException(h)):!showRadius?'':prefs.closest?'<span></span> '+radiusLabel(h)+'<em> · '+style+' ring'+'</em>':radiusLabel(h)+' radius';
  return btn('switchHome:'+id,homeNumber(i)+'<span class="homeTabText"><b>'+escapeHTML(h.addr)+'</b><span class="pairKey">'+key+'</span></span>',
    'pairTab '+pairStyle(i),text,'aria-pressed="'+(s.focus===id&&s.left==='detail')+'"')
 }).join('')+(card?btn('hide',ic('close',19),'pairClose','Close listing'):'')+'</div>'
}
// A station may be the destination for both homes. Flip a price tag when
// it would cover that transit point, keeping its arrow on the original home.
function pairPinBelow(h,i,compact){
 if(compact)return i===1;
 if(i<0||(!prefs.closest&&!spotLocks.size))return false;
 const other=homes[picks[1-i]],x=cx(h.x),y=cy(h.y);
 if(!other||Math.abs(cx(other.x)-x)<108&&Math.abs(cy(other.y)-y-44)<42)return false;
 const points=lineGroups.flatMap(g=>drawnRows(g.rows));
 const covers=(row,offset)=>Math.abs(cx(row.p.x)-x)<68&&
  Math.abs(cy(row.p.y)-(row.t==='school'?10:0)-y-offset)<37;
 return points.some(r=>(r.t==='rail'||r.t==='bus'||r.locked)&&covers(r,-22))&&!points.some(r=>covers(r,22))
}
function comparedMarkers(put){
 if(!paired())return;
 const pair=picks.map(id=>homes[id]),close=len(...pair)*k<82;
 for(const [i,h] of pair.entries()){
  const x=cx(h.x),y=cy(h.y),selected=s.focus===h.id&&s.left==='detail';
  const mismatch=filterException(h);
  const offset=close?(i?1:-1):0,below=pairPinBelow(h,i,close);
  const label='Home '+(i+1)+' · '+h.addr+' · '+money(h.price)+(mismatch?' · '+mismatch:'');
  const value=money(h.price)+(h.mode==='lease'?'/mo':'');
  put('switchHome:'+h.id,homeNumber(i)+'<span class="pairAmount">'+escapeHTML(mismatch?(misses.has(h.id)?'Miss':'Outside'):value)+'</span>',label,
   x+offset*21,y+(below?22:-22),'pairPin '+pairStyle(i)+(selected?' reading':'')+(mismatch?' excluded':'')+(close?' compact':'')+(below?' below':''),close?25:49,21,true);
 }
}
function pairFrame(pad=12){
 const root=main.getBoundingClientRect();
 const rect=q=>{const el=$(q);if(!el?.getClientRects().length)return null;return el.getBoundingClientRect()};
 const side=rect('#left .side'),sheet=!!side&&W<900&&!!$('#left .detail');
 const left=sheet?0:(side?.right??root.left)-root.left;
 const right=Math.min(...['#tools','#right .layersPanel',...(W>=900?['#right .overview']:[])].map(q=>(rect(q)?.left??root.right)-root.left));
 const top=Math.max(0,...[...(W<900?['#right .overview']:[]),'#left>.pairSwitches','#left .listTab','#sourceTray button'].map(q=>(rect(q)?.bottom??root.top)-root.top));
 const bottom=Math.min(H-23,(rect('#legend')?.top??root.bottom)-root.top,sheet?side.top-root.top:H);
 return {left:left+pad,right:right-pad,top:top+pad,bottom:bottom-pad}
}
// Frame the full pair and prefer the chosen home in the centre of the free
// space. Clamp that preference to the room left after fitting both circles.
function homeView(pair,radius,selected,w,h,box){
 // Fit the envelope of the individual discs, including an off-centre
 // larger disc. A scalar is still valid for the shared presets.
 const edge=(axis,sign)=>pair.map(p=>p[axis]+sign*(typeof radius==='function'?radius(p):radius)/units);
 const bounds={west:Math.min(...edge('x',-1)),east:Math.max(...edge('x',1)),
              north:Math.min(...edge('y',-1)),south:Math.max(...edge('y',1))};
 const fit=fitView(bounds,w,h,box);
 if(!fit||fit.clipped||!selected)return fit;
 const scale=scaleAt(w,h,fit.z);
 const favor=(v,size,lo,hi,low,high)=>{
  const min=high+(size/2-hi)/scale,max=low+(size/2-lo)/scale;
  return clamp(v+(size-lo-hi)/2/scale,min,max)
 };
 return {...fit,...mapCentre(w,h,scale,
  favor(selected.x,w,box.left,box.right,bounds.west,bounds.east),
  favor(selected.y,h,box.top,box.bottom,bounds.north,bounds.south))}
}
// Keep a margin for the stroke. Try a tighter margin before declaring
// clipping when the next zoom step hits the finite local basemap.
function fitHomeFrame(pair,radius,selected,w,h,frame){
 const fit=pad=>homeView(pair,radius,selected,w,h,frame(pad));
 const padded=fit(12);
 return !padded||padded.clipped?fit(3):padded
}
function frameHomes(){
 if((!paired()&&!reading())||!W||!H)return;
 const pair=mapHomes(),current=pair.find(h=>h===home());
 const calc=()=>fitHomeFrame(pair,radiusFor,current,W,H,pairFrame);
 let f=calc();
 if(!f)return;
 const apply=({x,y,z})=>{Object.assign(s,{x,y,z});render(true)};
 apply(f);
 const last=calc();
 if(last&&(last.x!==f.x||last.y!==f.y||last.z!==f.z)){apply(last);f=last}
 if(f.clipped&&prefs.closest)toast('Part of a radius extends beyond the available Midtown map.')
}
function switchCompared(id){
 if(!paired()||!picks.includes(id))return;
 if(modal.open)modal.close();
 dismiss();endPicking();
 s.left='detail';s.focus=id;s.savedView=true;s.layerPanel=false;
 render();revealHome(homes[id]);
 const card=$('#left .detail');
 if(card)card.scrollTop=0;
 $('#left '+actSelector('switchHome:'+id))?.focus({preventScroll:true});
 announce('Reading home '+(picks.indexOf(id)+1)+', '+homes[id].addr+'. Both homes remain compared.')
}
function fitCompared(){
 if(!paired())return;
 if(modal.open)modal.close();
 endPicking();s.layerPanel=false;
 // A deliberate fit from a compared card should leave that card readable.
 if(!reading()||!isCompared(home()))deselect();
 render();frameHomes();map.focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{
 const tab=e.target.closest?.('.pairTab');
 if(!tab||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 e.preventDefault();
 const i=e.key==='Home'?0:e.key==='End'?1:1-picks.indexOf(+tab.dataset.act.split(':')[1]);
 switchCompared(picks[i])
});

