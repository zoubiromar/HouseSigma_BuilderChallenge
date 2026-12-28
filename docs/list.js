'use strict';
// A browse surface only. The same filtered viewport, trip.ids, s.watch and
// comparison picks drive both views. Keep presentation state out of shared URLs
// and out of the app's saved map/trip payloads.
const browse={open:false,sort:'newest',top:0,selected:null,order:null,actions:null,fromList:false};
const listView=$('#listView'),gridHomes=$('#gridHomes'),gridSort=$('#gridSort');
const gridActive=()=>browse.open&&!team.open&&!baseline;
function initBrowse(){
 const params=new URLSearchParams(location.search);
 browse.open=params.get('view')==='list'&&!params.has('demo')&&!location.hash&&s.left!=='trip';
 if(browse.open)dismissWelcome()
}
function browseOrder(rows,order=browse.sort){
 const field=order==='newest'?'days':'price',sign=order==='desc'?-1:1;
 return rows.slice().sort((a,b)=>{
  const x=a[field],y=b[field],known=Number.isFinite;
  if(known(x)!==known(y))return known(x)?-1:1;
  return (known(x)?sign*(x-y):0)||a.id-b.id
 })
}
function railSort(){
 return '<div class="railSort"><span>Toronto / Midtown</span><select aria-label="Sort map results" id="railSort">'+
  Array.from(gridSort.options,o=>'<option value="'+o.value+'"'+(o.value===browse.sort?' selected':'')+'>'+o.text+'</option>').join('')+'</select></div>'
}
document.addEventListener('change',event=>{
 const el=event.target;
 if(el!==gridSort&&el.id!=='railSort')return;
 browse.sort=gridSort.value=el.value;browse.top=0;
 listView.scrollTop=0;
 const rail=$('#left .scroll');
 if(rail&&s.left==='list')rail.scrollTop=0;
 render();
 if(el!==gridSort)$('#railSort')?.focus({preventScroll:true});
 announce('Sorted by '+gridSort.selectedOptions[0].text+'. '+visible.length+(visible.length===1?' home':' homes')+' in the map area.')
});

function gridPhoto(h){
 // Existing local sheets contain four square illustrations. Crop the chosen
 // quadrant in a fixed-height frame and leave a legible failed-image state.
 const i=h.pic,valid=Number.isInteger(i)&&i>=0&&i<16;
 const image=valid?'<img alt="" decoding="async" src="./home'+Math.floor(i/4)+'.jpg" class="quadrant'+(i%4)+'">':'';
 const status=rentalLeased(h)?'Leased':h.status===0?(h.mode==='lease'?'For Lease':'For Sale'):h.status===1?'Sold':h.status===2?'De-listed':'Status unknown';
 return '<span class="gridPhoto"><span class="photoFallback"'+(valid?' hidden':'')+'>Illustration unavailable</span>'+image+
  '<span class="listingBadge">'+status+'</span>'+(valid?'<span class="aiCredit">AI illustration</span>':'')+'</span>'
}
gridHomes.addEventListener('error',event=>{
 const el=event.target;
 if(el.tagName!=='IMG')return;
 const photo=el.closest('.gridPhoto');
 if(photo){
  photo.querySelector('.photoFallback').hidden=false;
  photo.querySelector('.aiCredit').hidden=true;
  el.remove()
 }
},true);

function gridCard(h){
 const address=escapeHTML(h.addr||'Address unavailable'),area=escapeHTML(h.area||'Area unknown');
 const price=Number.isFinite(h.price)?money(h.price)+(h.mode==='lease'?'<small>/mo</small>':''):'Price unknown';
 const days=Number.isFinite(h.days)?(h.days===0?'Today':h.days+' day'+(h.days===1?'':'s')+' ago'):'Age unknown';
 const title=btn('gridDetail:'+h.id,'<span class="sr">Open listing details. </span>'+gridPhoto(h)+
  '<span class="cardCopy"><span class="cardTop"><strong>'+price+'</strong><span>'+days+'</span></span>'+
  '<span class="gridAddress">'+address+'</span><span class="gridArea">'+area+', Toronto · '+(types[h.kind]||'Type unknown')+
  (h.occupied?' · Occupied':'')+'</span></span>','openListing');
 return '<article class="gridCard" data-home="'+h.id+'" aria-label="'+address+'">'+title+
  '<div class="watchHost"></div>'+listingSpecs(h)+
  '<div class="gridTrip"></div><div class="gridActions">'+
  btn('gridMap:'+h.id,ic('pin',16)+'View on map','gridMap','View on map · '+(h.addr||'Address unavailable'))+
  '<div class="compareHost"></div></div></article>'
}
function gridTripAction(h){
 const id=h.id,owned=trip.ids.includes(id);
 if(trip.partner?.trip.ids.includes(id))return '<span>On your other trip</span>';
 if(trip.sent&&!trip.revising||trip.clarifying){
  return owned?btn('tripOpen',trip.cancelled?'Cancelled request':'View request','outline'):'<span>'+(trip.cancelled?'Request cancelled':trip.clarifying?'Editing questions only':'Edit request to change homes')+'</span>'
 }
 if(!availableForTrip(h))return '<span>Trip requires an active rental</span>';
 if(owned)return '<div class="gridAdded"><span>'+ic('check',17)+'Added to viewing trip</span>'+
  btn('tripRemove:'+id,'Remove','gridRemove','Remove from viewing trip · '+h.addr)+'</div>';
 if(trip.ids.length>=4)return btn('tripAdd:'+id,'Trip full · Remove a home first','gridFull','Trip full. Remove a home before adding '+h.addr,'disabled');
 return btn('tripAdd:'+id,ic('plus',18)+'Add to viewing trip','primary','Add to viewing trip · '+h.addr)
}
// An example is a shortcut into the ordinary shortlist. Never replace a
// selection, an unfinished edit, or a split request, even on a stale click.
function gridExampleHomes(){
 if(trip.ids.length||trip.sent||trip.revising||trip.partner||trip.split||trip.cancelled||trip.step!=='shortlist'||
    trip.note||trip.whenDraft||trip.windowId||trip.window||s.mode!=='lease'||s.status!==0)return [];
 const ids=tripHomes.seed.slice().reverse();
 return ids.every(id=>availableForTrip(homes[id])&&filtered.includes(homes[id]))?ids:[]
}
function gridGuidance(title,copy,action,links){
 const route='<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="5" cy="6" r="2.8"/><circle cx="19" cy="18" r="2.8"/><path d="M8 6h9a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h9"/></svg>';
 return '<div class="guideMain">'+route+'<div><strong>'+title+'</strong><span>'+copy+'</span></div></div>'+links+action
}
function browseHint(){
 const n=trip.ids.length;
 const links=typeof savedMenu==='function'?savedMenu():'';
 const next=(action,label)=>btn(action,label+ic('arrow',15),'guideNext');
 if(trip.clarifying)return gridGuidance('Editing your note','Review your changes before applying them.',next('tripOpen','Return to draft'),links);
 if(trip.sent&&!trip.revising)return gridGuidance(trip.cancelled?'Mock request cancelled':'Your simulated request',
  trip.cancelled?'The history is saved in this browser.':'See your reply and visit status. Nothing was sent.',
  next('tripOpen',trip.cancelled?'View history':'View request'),links);
 if(s.mode!=='lease'||s.status!==0)return gridGuidance('Viewing trips are for active rentals only',
  n?'Your selection stays in your viewing trip.':'Switch to rentals to plan a visit.',next('gridRentals','Show active rentals'),links);
 if(n===4)return gridGuidance('Trip full · 4 homes selected','Review your plan or remove a home to choose another.',next('tripOpen','Manage trip'),links);
 if(n)return gridGuidance(n+(n===1?' home':' homes')+' selected',trip.revising?'Your changes are still a draft.':
  'Add more homes or review your timing.',next('tripOpen','Continue to trip'),links);
 if(trip.revising)return gridGuidance('Choose a replacement rental','Your original request stays unchanged until you apply your edits.',next('tripOpen','Return to draft'),links);
 return gridGuidance('Plan a viewing trip','Choose 1–4 active rentals, check visit times and try one simulated request.',
  gridExampleHomes().length?next('gridExample','Try 3 example homes'):'',links)
}
function gridCompare(){
 const count=picks.length;
 if(count===2)return btn('compare','View comparison (2)','outline');
 if(count===1)return '<span>Compare · 1 of 2</span>'+btn('empty','Clear','link','Clear comparison');
 return ''
}
function paintCards(){
 const group=browseOrder(visible),order=group.map(h=>h.id).join(',');
 const changed=order!==browse.order;
 if(changed){
  browse.order=order;
  gridHomes.innerHTML=group.map(gridCard).join('');
  browse.top=0;listView.scrollTop=0
 }
 if(!group.length){
  const recovery=emptyMatches()+btn('clear','Clear all filters','outline');
  gridHomes.innerHTML='<div class="gridEmpty">'+ic('search',29)+recovery+'</div>'
 }
 const actions=JSON.stringify([trip.ids,trip.leased,trip.sent,trip.revising,trip.clarifying,trip.cancelled,trip.partner?.trip.ids,picks,s.watch,browse.selected]);
 if(!changed&&actions===browse.actions)return;
 browse.actions=actions;
 // Preserve each stable control (and its keyboard focus) when only another
 // home changes. No grid regeneration on background route/source updates.
 for(let index=0;index<group.length;index++){
  const h=group[index],id=h.id,card=gridHomes.children[index];
  const watched=s.watch.includes(id),picked=picks.includes(id);
  const label=gridTripAction(h);
  if(label!==card.tripLabel){
   const host=card.querySelector('.gridTrip'),wasFocused=host.contains(document.activeElement);
   host.innerHTML=label;card.tripLabel=label;
   if(wasFocused)(host.querySelector('button:enabled')||$('#tripEntry')).focus({preventScroll:true})
  }
  card.classList.toggle('onTrip',trip.ids.includes(id)&&!trip.cancelled);
  card.classList.toggle('gridSelected',id===browse.selected);
  if(card.watched!==watched){
   card.watched=watched;
   card.querySelector('.watchHost').innerHTML=btn('save:'+id,ic('heart',16)+(watched?'Watched':'Watch'),
    'gridWatch'+(watched?' saved':''),(watched?'Unwatch ':'Watch ')+h.addr,'aria-pressed="'+watched+'"')
  }
  const compare=picked?'Remove from compare':paired()?'Replace a home':'+ Add to compare';
  if(card.comparison!==compare){
   card.comparison=compare;
   card.querySelector('.compareHost').innerHTML=btn('pick:'+id,compare,'gridPick',compare+' · '+h.addr,'aria-pressed="'+picked+'"')
  }
 }
}
function syncBrowse(){
 const open=gridActive(),count=trip.ids.length;
 $('#viewSwitch').hidden=$('#tripEntry').hidden=baseline;
 $('#tripCount').textContent=count+' of 4';
 $('#tripEntry').classList.toggle('hasTrip',count>0);
 $('#tripEntry').setAttribute('aria-label','Viewing trip · '+count+' of 4'+(trip.sent?' · View mock request':''));
 $('#viewSwitch [data-act=viewList]').setAttribute('aria-pressed',open);
 $('#viewSwitch [data-act=viewMap]').setAttribute('aria-pressed',!open);
 if(open===listView.hidden){
  // The agent workspace is a temporary role change. Keep the renter's
  // list location even in browsers that reset scrollTop on display:none.
  if(team.open&&browse.open)browse.teamTop=listView.scrollTop;
  main.classList.toggle('gridOpen',open);
  listView.hidden=!open;
  for(const el of main.children)if(el!==listView&&el.id!=='teamScreen')el.inert=open
 }
 if(!open)return;
 const status=s.status===0?(s.mode==='lease'?'Homes for lease':'Homes for sale'):statusNames()[s.status]+' homes';
 $('#listTitle').textContent=status+' in Midtown Toronto';
 $('#gridScope').textContent=visible.length+' '+(visible.length===1?'home':'homes')+' in this map area · Fictional listings';
 const hint=browseHint(),compare=gridCompare();
 if(hint!==browse.hint){$('#gridGuide').innerHTML=hint;browse.hint=hint}
 if(compare!==browse.compare){$('#gridCompare').innerHTML=compare;browse.compare=compare}
 paintCards();
 if(browse.teamTop!=null){listView.scrollTop=browse.teamTop;delete browse.teamTop}
}
function setBrowse(open){
 if(open===browse.open)return;
 if(!open){
  browse.top=browse.teamTop??listView.scrollTop;delete browse.teamTop;
  // Changes in a hidden sheet must not turn a view switch into “fit trip”.
  if(s.left==='trip')trip.framed=true
 }
 browse.open=open;
 if(open){
  dismissWelcome();
  if(priorView()?.kind==='list')mapTrail.pop();
  if(reading())browse.selected=s.focus
 }
}
function showGrid(){
 setBrowse(true);render();listView.scrollTop=browse.top
}
function rememberGrid(action){
 rememberView('list',action);
 const entry=priorView();
 entry.gridTop=listView.scrollTop;entry.gridSort=browse.sort
}
function openGridHome(id,action){
 const h=homes[id];
 if(!visible.includes(h))return;
 rememberGrid(action);
 browse.selected=id;
 setBrowse(false);s.layerPanel=false;
 selectHome(id);
 $('#left [data-act=returnMap]')?.focus({preventScroll:true});
 if(action.startsWith('gridMap:'))toast('Showing '+h.addr+' on the map.')
}
function restoreGrid(item){
 Object.assign(s,{x:item.x,y:item.y,z:item.z});
 browse.open=true;browse.sort=gridSort.value=item.gridSort;
 render(true);
 listView.scrollTop=browse.top=item.gridTop;
 const target=listView.querySelector(actSelector(item.action));
 if(target)target.focus({preventScroll:true});else gridSort.focus();
 announce('Back to list. '+visible.length+(visible.length===1?' home':' homes')+' in this map area.')
}
function findGridHome(id){
 const h=homes[id];if(!filtered.includes(h))return;
 commitQuery(h.addr);browse.selected=id;
 s.focus=id;s.left='detail';s.savedView=false;s.layerPanel=false;
 const outside=!visible.includes(h);
 if(outside)Object.assign(s,{x:h.x,y:h.y});
 render(outside);
 const target=gridHomes.querySelector(actSelector('gridDetail:'+id));
 if(!target){toast('This home is outside the visible area. Try zooming out.');return}
 target.closest('.gridCard').scrollIntoView({block:'center',inline:'nearest'});
 target.focus({preventScroll:true});
 announce(h.addr+' selected in the list.'+(outside?' Map area moved to this home.':''))
}
function browseAction(a,b,el){
 if(a==='reset'){
  browse.sort=gridSort.value='newest';browse.selected=null;browse.top=0;browse.fromList=false;delete browse.teamTop;listView.scrollTop=0;
  if(new URLSearchParams(location.search).has('demo'))setBrowse(false);
  return false
 }
 if(a==='viewList'||a==='viewMap'){
  if(a==='viewList'&&!gridActive()&&!baseline)showGrid();
  else if(a==='viewMap'&&gridActive()){setBrowse(false);render()}
  return true
 }
 if(a==='tripOpen'){
  browse.fromList=gridActive();
  setBrowse(false);return false
 }
 if(a==='tripResults'&&browse.fromList&&(!trip.sent||trip.revising)){
  changeMode(s,'lease');s.status=0;deselect();showGrid();
  const start=listView.getBoundingClientRect().top;
  const first=Array.from(gridHomes.children).find(card=>card.getBoundingClientRect().top>=start);
  const control=gridSort.getBoundingClientRect().top>=start?gridSort:first?.querySelector('.openListing');
  (control||listView).focus({preventScroll:true});return true
 }
 if(!gridActive())return false;
 if(a==='gridExample'){
  const ids=gridExampleHomes();
  if(!ids.length){toast('Your selection or filters changed. Choose homes from the list.');return true}
  trip.ids=ids;trip.planning=true;
  browse.fromList=true;setBrowse(false);openPlanner();
  if(ids.some(id=>!visible.includes(homes[id])))frameTrip(ids);
  $('#left .tripPanel h2')?.focus({preventScroll:true});
  announce('Three example homes added. Edit the homes or choose when to visit. Nothing was sent.');
  return true
 }
 if(a==='gridDetail'||a==='gridMap'){openGridHome(+b,el.dataset.act);return true}
 if(a==='find'){findGridHome(+b);return true}
 if(['clear','centre','go','erase','setMode'].includes(a))browse.selected=null;
 if(a==='gridRentals'){changeMode(s,'lease');s.status=0;deselect();render();gridSort.focus();return true}
 // Visiting a map tool from a list comparison should preserve the return
 // path through the existing comparison / Nearby dialog stack.
 if(modal.open&&modal.dataset.view==='compare'&&['editLayers','fitHomes','view'].includes(a)){
  const origin=trigger?.region===listView&&trigger.el?.dataset.act;
  rememberGrid(origin||'compare')
 }
 if(['watch','map','layers','editLayers','startLayers','view','fitHomes','baseline','dirOpen','chooseHomes','home','switchHome'].includes(a)){
  setBrowse(false);
  if(a==='map'){render();return true}
 }
 return false
}
