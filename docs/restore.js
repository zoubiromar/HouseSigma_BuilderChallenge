'use strict';
// Only the current tab holds these references. Do not trust stored display
// data, URLs or freshness. Rebuild every selection from a matching layer item.
let pendingSelections=[],selectionIssues=[],selectionReady=false;
let planningArchivePending=true,storageWarning=false;
function clearSelectionReview(){
 pendingSelections=[];selectionIssues=[]
}
function selectionRefs(){
 const refs=pendingSelections.slice();
 for(const [homeId,key] of chosenStops)refs.push({t:'bus',homeId,key});
 for(const {t,key,p} of spotLocks.values()){
  // Even with destination sharing enabled, a private lock has no saved key.
  if(p.custom){refs.push({private:true});continue}
  refs.push({t,key,category:t==='places'?p.category:undefined})
 }
 return refs
}
function queueSelections(refs){
 if(!Array.isArray(refs))return;
 for(const ref of refs){
  if(ref?.private===true){selectionIssues.push('Private pin lock omitted');continue}
  if(!ref||!lockTypes.includes(ref.t)||typeof ref.key!=='string'||ref.key.length>2048||
     (ref.homeId!==undefined&&(ref.t!=='bus'||!Number.isInteger(ref.homeId)||!homes[ref.homeId]))||
     (ref.t==='places'&&!Object.hasOwn(placeTypes,ref.category))){
   selectionIssues.push('Invalid saved selection');continue
  }
  pendingSelections.push(ref)
 }
}
function restoreSelections(){
 if(!selectionReady||!pendingSelections.length||baseline)return;
 pendingSelections=pendingSelections.filter(({t,key,category,homeId})=>{
  const stop=homeId!==undefined;
  const label=stop?'TTC stop for '+homes[homeId].addr:t==='places'?placeTypes[category]:config[t].label;
  const omit=reason=>{selectionIssues.push(label+' · '+reason);return false};
  if(!active(t)||t==='places'&&!prefs.categories.includes(category))return omit('layer or type off');
  const data=t==='places'?placeData(category):layersData[t];
  if(t!=='reach'){
   const state=quality(t,data);
   if(state==='Loading')return true;
   if(t==='dev'&&planningArchivePending&&state==='Snapshot'&&!release)return true;
   if(data?.failed)return omit('refresh failed');
   if(!['Live','Snapshot','Simulated'].includes(state))return omit(state.toLowerCase()+' source')
  }
  // A multi-address proposal must match the very same address, not
  // whichever address is currently nearest to the active home.
  const candidates=t==='dev'?data.items.flatMap(f=>f.addresses?.length?f.addresses.map(a=>({...f,...a})):[f]):
   t==='reach'?prefs.dests.filter(d=>!d.custom).map(travelSpot):config[t].items;
  const match=candidates.find(p=>(stop?stopKey(p):spotKey(t,p))===key);
  if(!match)return omit('no exact match');
  if(stop){
   if(outsideLayer('bus',homes[homeId])||!inWindow(match))return omit('out of coverage');
   chosenStops.set(homeId,key)
  }else if(!spotFor(t,match))saveSpot(t,match);
  return false
 })
}
function reviewSelections(){
 const n=selectionIssues.length;
 if(!pendingSelections.length&&!n&&!storageWarning)return '';
 const text=[storageWarning?'Tab storage unavailable. Changes may be lost on reload.':'',
  pendingSelections.length?'Checking '+pendingSelections.length+' saved selections…':'',
  n?n+' omitted on reload · '+[...new Set(selectionIssues)].join(' / '):''].filter(Boolean).join(' ');
 return '<div class="restoreNote"><span role="status">'+escapeHTML(text)+'</span>'+
  (n?btn('dismissIssues',ic('close',15),'','Dismiss omitted selections'):'')+'</div>'
}
