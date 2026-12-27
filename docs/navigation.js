'use strict';
// Keep navigation history in memory. A return restores the view, never an old
// copy of the filters, source responses, radii, or comparison selections.
const mapTrail=[];
let comparisonMark=null,stopPicker=null,appliedQuery='',lastRestriction='',undoRestriction=null;
const pairKey=()=>picks.join(',');
function resetNavigation(){
 mapTrail.length=0;comparisonMark=null;stopPicker=null;lastRestriction='';undoRestriction=null;backToCompare=false
}
function rememberView(kind,action){
 if(baseline)return;
 const {x,y,z,left,focus,group,savedView,layerPanel}=s;
 const item={kind,x,y,z,left,focus,group:left==='cluster'?group?.slice():undefined,savedView,layerPanel,
  scroll:$('#left .scroll')?.scrollTop||0,card:$('#left .detail')?.scrollTop||0,
  pair:pairKey(),action,query:appliedQuery};
 mapTrail.push(item);
 if(mapTrail.length>16)mapTrail.shift()
}
function rememberList(action){
 if(['list','misses','watch','cluster'].includes(s.left))rememberView(s.left==='cluster'?'group':s.left==='watch'?'watched homes':'results',action)
}
function priorView(){
 while(mapTrail.length&&mapTrail.at(-1).kind==='comparison'&&mapTrail.at(-1).pair!==pairKey())mapTrail.pop();
 return mapTrail.at(-1)
}
function backLink(){
 const item=priorView();
 if(!item||baseline)return '';
 return btn('returnMap','<span aria-hidden="true">‹</span> Back to '+item.kind,'backView')
}
function comparisonReturn(){
 if(typeof gridActive==='function'&&gridActive())return btn('closeDialog','‹ Back to list','backView');
 if(priorView()?.kind==='list')return backLink();
 if(['list','misses','watch','cluster'].includes(s.left)){
  const label=s.left==='cluster'?'group':s.left==='watch'?'watched homes':'results';
  return btn('closeDialog','‹ Back to '+label,'backView')
 }
 return priorView()?.kind==='comparison'?'':backLink()
}
function returnToMap(){
 const item=priorView();if(!item)return;
 mapTrail.pop();
 if(modal.open)modal.close();
 dismiss();endPicking();backToCompare=false;refitAfterLayers=false;
 const {x,y,z,left,focus,savedView,layerPanel,group,action,kind}=item;
 Object.assign(s,{left,focus,savedView,layerPanel,group});
 commitQuery(item.query);
 if(kind==='list'){
  restoreGrid(item);
  return
 }
 moveView(x,y,z);
 const list=$('#left .scroll'),card=$('#left .detail');
 if(list)list.scrollTop=item.scroll;
 if(card)card.scrollTop=item.card;
 const el=action&&(action.startsWith('cluster:')?$('#pins '+actSelector(action)):$('#left '+actSelector(action)));
 (el||$('#left [data-act=hide]')||map).focus({preventScroll:true});
 if(kind==='comparison')compare();
 else announce('Back to '+kind+'. '+visible.length+' matches on the map.')
}
function markComparison(){
 if(!modal.open||modal.dataset.view!=='compare')return;
 comparisonMark={pair:pairKey(),top:modal.scrollTop,action:document.activeElement?.dataset.act,
  expanded:$$('#modal .versus[data-layer]').filter(el=>el.querySelector('details')?.open).map(el=>el.dataset.layer)}
}
function restoreComparison(){
 const mark=comparisonMark;
 if(!mark||mark.pair!==pairKey())return;
 for(const row of $$('#modal .versus[data-layer]'))if(mark.expanded.includes(row.dataset.layer))row.querySelector('details').open=true;
 const target=mark.action&&modal.querySelector(actSelector(mark.action));
 (target||modal.querySelector('button'))?.focus({preventScroll:true});
 modal.scrollTop=mark.top
}
// Capture before a dialog is replaced or closed, including the native Escape path.
modal.addEventListener('click',markComparison,true);
modal.addEventListener('keydown',e=>{if(e.key==='Escape')markComparison()},true);
function commitQuery(value){
 appliedQuery=value||'';queryInput.value=appliedQuery;$('[data-act=erase]').hidden=!appliedQuery
}
queryInput.addEventListener('blur',()=>{
 if(queryInput.value!==appliedQuery)commitQuery(appliedQuery)
});
function restrictions(){
 const list=[];
 if(s.kind!==-1)list.push(['kind',types[s.kind]]);
 if(s.min)list.push(['min','Min '+money(s.min)]);
 if(s.max)list.push(['max','Max '+money(s.max)]);
 if(s.beds)list.push(['beds',s.beds+'+ beds']);
 if(s.bath)list.push(['bath',s.bath+'+ baths']);
 if(s.yard)list.push(['yard','Private yard']);
 if(s.days)list.push(['days','Past '+s.days+(s.days===1?' day':' days')]);
 if(s.status)list.push(['status',statusNames()[s.status]]);
 if(prefs.limit&&active('reach'))list.push(['limit','Travel · '+(prefs.dests.length>1?'All areas':modes[prefs.dests[0].mode]+' '+prefs.dests[0].minutes+' min')+(prefs.engine==='sim'?' (simulated)':'')]);
 return list
}
// One undo restores the last edited control, including both ends of a price range.
function rememberRestriction(field){
 lastRestriction=field;
 const keys=['min','max'].includes(field)?['min','max']:field==='days'?['days','status']:[field];
 undoRestriction=field==='limit'?null:Object.fromEntries(keys.map(key=>[key,s[key]]))
}
function drawRestrictions(){
 const box=$('#refinements'),list=baseline?[]:restrictions(),x=box.scrollLeft;
 box.hidden=!list.length;
 box.innerHTML=list.map(([key,text])=>btn('unfilter:'+key,escapeHTML(text)+ic('close',14),'filterChip',
  key==='status'?'Remove '+text+' and return to Active':'Remove '+text)).join('');
 box.scrollLeft=x
}
function recoveryInLegend(){
 // On phones the floating map notice would sit behind the layer key.
 return !baseline&&!visible.length&&(!s.left||reading())&&(W<1100||reading()&&W<1210)
}
// Without an edit to undo (for example after reload), prefer a single
// change that actually reveals a match here. Never count near misses.
function recoveryFilter(filters){
 const last=filters.find(([field])=>field===lastRestriction);
 if(last||filters.length<2)return last||filters[0];
 const here=homes.filter(h=>cx(h.x)>=0&&cx(h.x)<=W&&cy(h.y)>=0&&cy(h.y)<=H);
 const defaults=start();
 return filters.find(([key])=>{
  const candidate={...s,[key]:defaults[key]},limit=key!=='limit'&&reachOn();
  return here.some(h=>matchesHome(h,candidate,limit))
 })
}
function emptyMatches(inPanel=false){
 if(s.left==='misses'&&inPanel&&(typeof showExtras==='undefined'||showExtras))return '<p class="padded">No close misses in this view. '+btn('list','See matches','link')+'</p>';
 if(s.left==='cluster'&&inPanel)return '<p class="padded">No matches in this group. '+btn('list','See map results','link')+'</p>';
 const choice=recoveryFilter(restrictions());
 const canUndo=choice&&choice[0]===lastRestriction&&undoRestriction&&Object.entries(undoRestriction).some(([key,value])=>s[key]!==value);
 const action=choice?btn((canUndo?'undo:':'unfilter:')+choice[0],canUndo?'Undo '+escapeHTML(choice[1]):choice[0]==='status'?'Show Active':'Remove '+escapeHTML(choice[1]),'link undoFilter'):'';
 return '<div class="emptyMatches"><b>No homes here</b>'+action+
  (!choice&&restrictions().length?'<small>Try removing multiple filters.</small>':'')+
  (inPanel&&nearMisses().length&&(typeof showExtras==='undefined'||showExtras)?btn('misses','See '+nearMisses().length+' close misses','link'):'')+
  btn('centre','Recenter','link')+'</div>'
}
function removeRestriction(field,undo=false){
 const item=restrictions().find(([key])=>key===field);if(!item)return;
 if(undo&&field===lastRestriction&&undoRestriction)Object.assign(s,undoRestriction);
 else if(field==='limit')prefs.limit=false;
 else s[field]=start()[field];
 lastRestriction='';undoRestriction=null;
 if(s.left==='cluster'||s.left==='misses')s.left='list';
 render();
 const next=$('#refinements button')||$('#left .resultsTabs button')||$('#filters [data-act=more]');
 next?.focus({preventScroll:true});next?.scrollIntoView({block:'nearest',inline:'nearest'});
 announce(item[1]+' removed. '+visible.length+' matches on the map.')
}
