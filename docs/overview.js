'use strict';
// One legend for the current map. Glyphs mirror the actual price, cluster,
// facility and selected-category symbols. A data check never implies coverage.
const layerTitles={school:'Schools',places:'Services & shops',reach:'Travel time',flood:'River flooding',dev:'Proposals',care:'Child care',rail:'Subway',bus:'TTC stops',park:'Parks & recreation'};
const lineNames={school:'School',family:'EarlyON',library:'Library',cafe:'Café',bakery:'Bakery',supermarket:'Groceries',dentist:'Dentist',pharmacy:'Pharmacy',dev:'Proposal',care:'Child care',rail:'Subway',bus:'TTC stop',park:'Park facility'};
const hasPoints=()=>ordered().some(t=>!['reach','flood'].includes(t));
const reading=()=>!!home()&&s.left==='detail';
const comparingLabel=()=>'<span class="pickProgress">'+picks.length+' of 2</span><span class="slots" aria-hidden="true">'+[0,1].map(i=>'<i class="'+(picks.length>i?'filled '+pairStyle(i):'')+'">'+(picks.length>i?'✓':i+1)+'</i>').join('')+'</span>';
const legendSymbol=(icon,color,cls='')=>'<span class="symbolKey '+cls+'" style="--mark:'+color+'">'+ic(icon,15)+'</span>';
function symbolForLayer(t){
 if(t==='places'){
  const cats=prefs.categories;
  return '<span class="symbolStack">'+cats.slice(0,3).map(c=>legendSymbol(placeGlyph(c),'#08776c')).join('')+(cats.length>3?'<small>+'+(cats.length-3)+'</small>':'')+'</span>'
 }
 if(t==='reach')return prefs.dests.length===1?legendSymbol('clock','#166abe'):'<span class="zonesKey">'+prefs.dests.map((d,i)=>'<i class="c'+i+'">'+letters[i]+'</i>').join('')+'</span>';
 if(t==='flood')return '<span class="riverKey"></span>';
 return legendSymbol(config[t].icon,config[t].color,t==='school'?'schoolKey':t==='bus'?'busKey':'')
}
function layerLegendEntry(t,compact){
 const title=layerTitles[t],status=stateText(t);
 const display=compact?({places:"Services",reach:"Travel",flood:"River",park:"Parks",dev:W<365?"Plans":"Proposals"}[t]||title):title;
 const split=provenanceNote(layerParts(t));
 const description=split||(t==='school'?schoolFilterName():t==='places'?prefs.categories.map(k=>placeTypes[k]).join(', '):'');
 const scoped=reading()&&outsideLayer(t,home());
 const state=scoped?'<span class="state out-of-coverage">Out of coverage</span>':statusBadge(t);
 const name=title+(description&&!split?' · '+description:'')+' · '+(scoped?'Out of coverage at this home':status)+' · Source and limits';
 return btn('info:'+t,symbolForLayer(t)+'<span class="legendName">'+display+(description?'<small>'+escapeHTML(description)+'</small>':'')+'</span>'+state,'activeLayer',name)
}
function overview(){
 const list=ordered(),n=list.length,selected=reading()||paired();
 const edit=n?(n>4&&W<900?'Edit ('+n+')':'Edit layers'):'Choose a layer';
 const prices='<div class="listingLegend"><span class="priceExample">'+(s.mode==='sale'?'D 1.2M':'C 2.5K')+'</span> Listing price <span class="groupExample">'+ic('house',12)+'3</span> 3 listings</div>';
 const radius='<span class="circleSample"></span><b>'+radiusLabel(home())+' radius</b>';
 const hint=paired()?'<b class="dragHint">'+(prefs.closest?'Drag ring edges':'Radius &amp; lines')+'</b>':
  prefs.closest?radius:!n?'<span class="savedRadius">'+radius+'</span>':'<b class="dragHint">Radius &amp; lines</b>';
 const msg=selected?hint+closestSwitch(true):
  !n?'Add schools, transit or shops.':!hasPoints()?'':
  list.length===1&&active('bus')?'Select a home and a TTC stop to measure the distance.':
  'Select a listing to see straight-line distances within <b>'+radiusLabel()+'</b>.';
 const recover=recoveryInLegend();
 const quick=!recover&&n===1&&active('school')&&!selected&&!s.left?'<div class="quickLayers">'+
  btn('toggle:places',ic('plus',14)+'Services & shops','outline')+btn('toggle:reach',ic('plus',14)+'Travel time','outline')+'</div>':'';
 const shared=list.some(t=>sharedDates[t]);
 const coverage=selected&&mapHomes().every(h=>!inWindow(h))&&list.every(t=>t!=='reach')?'Out of coverage':'Partial coverage';
 const sources=btn('sources',ic('info',14)+'<span>'+coverage+'</span><span class="sourceLink">'+(shared?'Shared dates':'Sources & dates')+'</span>','sourceKey',coverage+' in Midtown. Open sources, dates and limits'+(shared?' and shared dates':''));
 return '<section class="overview '+(n?'':'emptyLayers')+(selected?' inspecting':'')+'" aria-label="Nearby layers and map key">'+
   '<div class="legendTitle">'+ic('layers',19)+'<h2>Nearby layers</h2>'+btn('layers',edit,'primary opener',n?'Edit layers':edit)+'</div>'+
   (recover?emptyMatches():'')+reviewSelections()+(n?layerRollup()+'<div class="activeKeys" role="group" aria-label="Active layers" data-n="'+n+'">'+list.map(t=>layerLegendEntry(t,selected&&W<600&&n>=3)).join('')+'</div>':'')+
   ((schoolSpot||spotLocks.size)?'<div class="spotStrip">'+zoneNote()+lockDock()+'</div>':'')+quick+(!selected&&!recover?prices:'')+(msg&&(!recover||selected)?'<div class="legendMessage">'+msg+'</div>':'')+
   (selected?closestList():'')+(n?sources:'')+'</section>'
}
function animateBasket(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(const node of $$('.slots .filled:last-of-type,.slots .filled:first-child,.addedState')){
  node.animate?.([{transform:'translateY(-5px) scale(.68)',opacity:.35},{transform:'translateY(1px) scale(1.1)',opacity:1},{transform:'none'}],{duration:325,easing:'ease-out'})
 }
}
function compareDock(){
 if(pickPoint>=0)return '';
 const count=picks.length;
 const begin='<div class="compareTitle"><strong>Compare homes</strong>'+comparingLabel()+'</div>';
 const first=count===1?btn('home:'+picks[0],escapeHTML(homes[picks[0]].addr),'chosenHome', 'Open '+homes[picks[0]].addr):'';
 const clear=count?btn('empty',ic('close',17),'dismissCompare','Clear comparison'):'';
 let controls=count===2?btn('fitHomes',ic('locate',15)+'Fit both','link fitHomes',prefs.closest?'Fit both home radii':'Fit both homes')+btn('compare',backToCompare&&!s.layerPanel?'Back to comparison':'View comparison (2)','primary'):
  btn('chooseHomes',(count?'Choose second home':'Choose homes')+ic('arrow',14),'primary');
 return '<section aria-label="Compare homes" class="compareDock '+(count?'comparebar':'startCompare')+(count===2?' both':'')+'">'+begin+first+controls+clear+'</section>'
}
function chooseHomes(){
 if(modal.open)modal.close();
 endPicking();s.layerPanel=false;s.focus=null;s.left='list';render();
 const list=$('#left .side');
 list?.querySelector('.listCompare button:not(.removePick)')?.focus({preventScroll:true});
 if(!list?.contains(document.activeElement))list?.querySelector('button')?.focus({preventScroll:true});
 announce(picks.length+' of 2 homes selected. Add a home from the results or select one on the map.')
}
function listComparison(){
 if(baseline)return '';
 return '<div class="listCompareHead"><strong>Compare homes</strong>'+comparingLabel()+
  (paired()?btn('compare','View comparison (2)','link'):picks.length?btn('home:'+picks[0],escapeHTML(homes[picks[0]].addr),'link chosenHome'):'')+'</div>'
}
function requestReplacement(id){
 if(!paired()||!homes[id]||picks.includes(id))return;
 const h=homes[id];
 modal.className='replaceDialog';
 const buttons=picks.map((old,slot)=>btn('replace:'+slot+':'+id,homeNumber(slot)+'<span><b>Replace '+escapeHTML(homes[old].addr)+'</b><small>Keep '+escapeHTML(homes[picks[1-slot]].addr)+'</small></span>'+ic('arrow',18),'replaceChoice '+pairStyle(slot))).join('');
 dialog('Replace a compared home','<p>Add <b>'+escapeHTML(h.addr)+'</b> to your comparison. Choose which home to replace.</p>'+buttons+
  btn('closeDialog','Keep current pair','outline block spaced'));
 modal.dataset.view='replace'
}
function replaceHome(slot,id){
 if(!paired()||![0,1].includes(slot)||!homes[id]||picks.includes(id)||modal.dataset.view!=='replace')return;
 const previous=homes[picks[slot]];
 picks[slot]=id;s.radii=pickedRadii(s.radii,picks);s.layerPanel=false;s.left='detail';s.focus=id;s.savedView=true;
 render();
 trigger=rememberFocus($('#left '+actSelector('switchHome:'+id)));
 compare();announce(homes[id].addr+' replaced '+previous.addr+'. Comparison updated.')
}
let backToCompare=false;
function updateLayers(open,fromCompare=false){
 if(fromCompare)backToCompare=true;
 if(modal.open)modal.close();
 s.layerPanel=open;
 if(open){
  expandedLayer='';render();
  $('#right .layersPanel [data-act="layers"]')?.focus({preventScroll:true});return
 }
 const goBack=backToCompare&&paired();backToCompare=false;
 render();
 if((reading()||paired())&&refitAfterLayers&&!goBack)frameHomes();
 else if(!goBack&&reading())revealHome(home());
 refitAfterLayers=false;
 if(goBack){
  const launch=$('#left .quick [data-act="compare"]')||$('#legend [data-act="compare"]');
  launch?.focus({preventScroll:true});compare();
  announce('Comparison updated with '+ordered().length+' active layers. Radii '+picks.map(i=>radiusLabel(homes[i])).join(' and ')+'.')
 }else $('#right .opener')?.focus({preventScroll:true})
}

