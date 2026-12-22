'use strict';
let trigger=null,focused=null,previousCount='',noticeTimer,opener=null;
const actSelector=a=>'[data-act="'+CSS.escape(a)+'"]';
function rememberFocus(el){
 if(!el||el===document.body)return null;
 const region=el.closest('#map,#left,#right,#filters,#refinements,#tools,#legend,#dropdown,#modal,#nav,#sourceTray');
 const selector=el.dataset.act?actSelector(el.dataset.act):el.dataset.choice?'[data-choice="'+CSS.escape(el.dataset.choice)+'"]'+(el.dataset.index?'[data-index="'+el.dataset.index+'"]':''):el.id?'#'+CSS.escape(el.id):null;
 return {el,selector,region}
}
function restoreFocus(f,fallback=null){
 const target=f?.el?.isConnected&&f.el.getClientRects().length?f.el:f?.selector&&f.region?.querySelector(f.selector);
 if(target&&target.getClientRects().length&&!target.disabled)target.focus({preventScroll:true});
 else fallback?.focus({preventScroll:true})
}
function announce(str){
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#liveText').textContent=str,130)
}
function openDialog(t,html){
 if(!modal.open)trigger=rememberFocus(document.activeElement)||opener;
 const last=modal.open?rememberFocus(document.activeElement):null;
 modal.dataset.view='';
 modal.innerHTML=head(t,'closeDialog')+'<div class="padded">'+html+'</div>';
 modal.querySelector('h2').id='modalTitle';
 if(!modal.open)modal.showModal();
 restoreFocus(last,modal.querySelector('button'));modal.scrollTop=0
}
modal.addEventListener('close',()=>{
 if(modal.open)return;
 directoryReturn=null;stopPicker=null;const returnTo=trigger;trigger=null;
 if(document.activeElement===document.body||modal.contains(document.activeElement))restoreFocus(returnTo,map)
});
modal.addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();if(!restoreDirectory()){if(stopPicker)compare();else modal.close()}return}
 if(e.key!=='Tab')return;
 const tabs=[...modal.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), summary, [tabindex="0"]')].filter(el=>el.getClientRects().length&&el.tabIndex>=0);
 const current=tabs.indexOf(document.activeElement);
 if(current<0||(!e.shiftKey&&current===tabs.length-1)||(e.shiftKey&&current===0)){
  e.preventDefault();tabs[e.shiftKey?tabs.length-1:0]?.focus()
 }
});
document.addEventListener('click',e=>{
 const el=e.target.closest('button[data-act]');
 if(!el||modal.open)return;
 opener=rememberFocus(el);
 if(el.closest('#dropdown'))return;
 if(document.activeElement!==el)el.focus({preventScroll:true})
},true);
const shortKeys={reach:'Travel',flood:'TRCA',places:'Places',dev:'Proposals',school:'Schools',rail:'Subway',bus:'TTC',park:'Parks',care:'Care'};
function cardSources(h){
 if(baseline||!s.layers.length)return '';
 return '<small class="cardStatus">'+ordered().map(t=>shortKeys[t]+' · '+(outsideLayer(t,h)?'Out of coverage':escapeHTML(stateText(t))+(shortDate(t)?' '+escapeHTML(shortDate(t)):''))).join(' &nbsp; ')+'</small>'
}
function afterRender(){
 const btns=pins.querySelectorAll('button');
 for(const p of btns)p.tabIndex=-1;
 const selected=focused?.region===map&&focused.selector&&pins.querySelector(focused.selector);
 const first=selected||btns[0];
 if(first)first.tabIndex=0;
 if(focused&&!modal.open&&document.activeElement===document.body){
  const a=focused.el?.dataset.act||'';
  const back=focused.region===menu?$('#filters '+actSelector(({type:'kind',setMode:'mode',applyBudget:'budget',time:'days',done:'more'})[a.split(':')[0]]||'more')):null;
  restoreFocus(focused,back||((s.layerPanel&&['layers','editLayers'].includes(a))?$('#right [data-act=layers]'):s.left&&focused.region!==$('#right')?$('#left [data-act=hide]'):map))
 }
 const n=visible.length+' matches. '+nearMisses().length+' close misses. '+ordered().map(t=>shortKeys[t]+' '+stateText(t)).join('. ');
 if(previousCount!==n){previousCount=n;announce(n)}
}
pins.addEventListener('keydown',e=>{
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();const items=[...pins.querySelectorAll('button')];
 const index=items.indexOf(e.target),sign=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
 const next=items[(index+sign+items.length)%items.length];if(!next)return;
 e.target.tabIndex=-1;next.tabIndex=0;next.focus({preventScroll:true})
});
document.addEventListener('keydown',e=>{
 if(modal.open)return;
 if(e.key==='Escape'&&drop){e.preventDefault();e.stopImmediatePropagation();const origin=drop;dismiss();if(origin==='query'){queryInput.focus();dismiss()}else $(actSelector(origin))?.focus();return}
 if(pickPoint>=0&&e.key==='Enter'&&e.target===map){
  e.preventDefault();const r=map.getBoundingClientRect();choosePoint({type:'pointerup',clientX:r.left+W/2,clientY:r.top+H/2})
 }
},true);
map.setAttribute('aria-label','Midtown Toronto. Arrow keys pan. Plus or minus zoom. Enter places a requested pin at centre. Turn on Closest places, then drag a ring edge or use the arrow keys on its handle to resize that home’s radius. Tab reaches lines and markers. Enter opens line highlights or place details. Escape closes details. Arrow keys cycle markers.');
map.setAttribute('role','region');

// Directory rows can move after a refresh. Restore identity, not row index.
let directoryReturn=null;
function rowIdentity(t,p){
 if(!p)return '';
 if(t==='dev')return 'file:'+p.id;
 return JSON.stringify([p.sourceId||p.id||'',p.category||'',p.name,p.x,p.y])
}
function rememberDirectory(t,p){
 if(modal.open&&modal.dataset.view==='directory'&&modal.dataset.layer===t){
  directoryReturn={t,key:rowIdentity(t,p),top:modal.scrollTop}
 }
}
function restoreDirectory(){
 const old=directoryReturn;
 if(!old||modal.dataset.view!==old.t)return false;
 directoryReturn=null;
 directory(old.t);modal.scrollTop=old.top;
 const idx=config[old.t].items.findIndex(p=>rowIdentity(old.t,p)===old.key);
 const result=modal.querySelector(actSelector('point:'+old.t+':'+idx));
 if(result){result.focus({preventScroll:true});result.scrollIntoView({block:'nearest'})}
 else{modal.querySelector('button').focus();announce('The source changed. This item is no longer listed.')}
 return true
}
