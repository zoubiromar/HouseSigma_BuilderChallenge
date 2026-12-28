'use strict';
const viewFields=['x','y','z','status','days','kind','min','max','beds','bath','radius'];
function changeMode(state,mode){
 if(mode===state.mode)return;
 state.budgets??={};state.budgets[state.mode]=[state.min,state.max];
 [state.min,state.max]=state.budgets[mode]||[0,0];state.mode=mode
}
function validDates(value){
 const dates={};
 for(const t of keys){
  const ref=value?.[t];
  if(typeof ref==='string'&&ref.length<=145&&/^[0-9 TZ.:/+-]+$/.test(ref)&&isCalendarDay(ref.slice(0,10)))dates[t]=ref;
 }
 return dates
}
function referenceDate(t){
 const stamp=d=>[d.date,d.modified,d.fetchedAt].filter(v=>isCalendarDay(v)||typeof v==='string'&&isCalendarDay(v.slice(0,10))).join(' / ');
 return [...new Set(layerParts(t).map(p=>stamp(p.data)).filter(Boolean))].join(' + ')
}
function dateChange(t){
 const date=sharedDates[t];
 if(!date)return '';
 return '<small class="refDate">Shared reference (Z = UTC) · '+escapeHTML(date)+(referenceDate(t)===date?' · Same dates':' · Current check differs or is pending')+'</small>'
}
function cleanDest(row){
 const [i,mode,minutes,p]=row;
 if(!Number.isInteger(i)||typeof mode!=='string'||!Object.hasOwn(modes,mode)||![5,10,15,20,25,30,45,60].includes(minutes))throw Error('Destination');
 if(i===-1&&Array.isArray(p)&&p.length===2&&inToronto(p)){
  const [x,y]=p,pt=project(x,y);
  if(Math.max(Math.abs(pt.x),Math.abs(pt.y))>8192)throw Error('Outside map');
  return {point:[x,y],name:y.toFixed(4)+', '+x.toFixed(4),custom:true,mode,minutes}
 }
 if(!presets[i])throw Error('Unknown preset');
 return {...presets[i],mode,minutes}
}
function packDest(d){
 return d.custom?[-1,d.mode,d.minutes,d.point.map(x=>+x.toFixed(7))]:[presets.findIndex(p=>p.name===d.name),d.mode,d.minutes]
}
function decodePrefs(obj){
 const fresh=newPrefs();
 if(!obj)return fresh;
 fresh.schoolFilters=validSchoolFilters(obj.schoolFilters);fresh.closest=obj.closest===true&&(typeof showExtras==='undefined'||showExtras);
 const {dests,limit,categories,direction,date,time,engine}=obj;
 if(!Array.isArray(dests)||dests.length>4)throw Error('Bad destinations');
 if(dests.length)fresh.dests=dests.map(cleanDest);
 if(Array.isArray(categories)&&categories.length&&categories.every(c=>typeof c==='string'&&Object.hasOwn(placeTypes,c)))fresh.categories=[...new Set(categories)];
 if(['arrival','departure'].includes(direction))fresh.direction=direction;
 if(date||time){if(!safeDate(date,time))throw Error('Bad time');fresh.date=date;fresh.time=time}
 else if([8,9,12,17,18].includes(obj.arrival))fresh.time=String(obj.arrival).padStart(2,'0')+':00';
 fresh.engine=['live','street','sim'].includes(engine)?engine:'sim';
 fresh.limit=limit===true&&fresh.engine!=='live'&&dests.length>0;
 return fresh
}
function restorePrefs(obj){
 if(!obj)return;
 prefs=decodePrefs({...obj,dests:obj.dests.map(packDest)})
}
function viewData(consent=false){
 const {x,y,z,mode,status,days,kind,min,max,beds,bath,yard,layers,radius,budgets}=s;
 const omit=prefs.dests.some(d=>d.custom)&&consent!==true;
 // Point-to-point routes and dropped Directions pins belong to this session.
 const omitRoute=omit||(typeof travelZoneShown==='function'&&!travelZoneShown());
 const activeLayers=layers.filter(t=>(!omitRoute||t!=='reach')&&(typeof shownLayers==='undefined'||shownLayers.includes(t)));
 const {direction,date,time,categories,engine}=prefs;
 const options={categories,closest:!!prefs.closest,schoolFilters:validSchoolFilters(prefs.schoolFilters),dests:[],limit:false,engine:'street'};
 if(!omit)Object.assign(options,{dests:prefs.dests.map(packDest),direction,date,time,engine,limit:prefs.limit});
 const centre=omit?start():{x,y,z};
 return {v:4,radii:pickedRadii(s.radii,picks),x:Math.round(centre.x),y:Math.round(centre.y),z:centre.z,mode,status,days,kind,min,max,beds,bath,yard,layers:activeLayers,radius,picks,budgets,prefs:options,
 dates:validDates(Object.fromEntries(activeLayers.map(t=>[t,referenceDate(t)]))),omitted:omit}
}
function linkText(consent){
 const url=new URL(location.href);url.search='';url.hash='view='+encodeURIComponent(JSON.stringify(viewData(consent)));return url.href
}
function shareView(){
 modal.className='';modal.dataset.view='share';
 const custom=prefs.dests.some(d=>d.custom);
 dialog('Share map view',`<p>Anyone with the link can see your filters, Nearby places and ${picks.length} comparison picks. Your viewing trip, notes, Directions pins, Watched list and search text stay private.</p>
 ${custom?'<label class="filterLine"><input id="pinConsent" type="checkbox"> Include precise custom destinations</label><p class="warning" id="consentText">Travel settings, pins and map centre are omitted. Comparison homes can still suggest a neighbourhood.</p>':'<p>The link includes the map centre.</p>'}
 <p>Results may change when the map opens again.</p>
 <label>Map link<input readonly id="shareLink" value="${escapeHTML(linkText(false))}"></label><div class="between spaced"><small id="copyStatus" role="status">Nothing is sent automatically.</small>${btn('copyLink','Copy link','primary')}</div>`);
 const consent=$('#pinConsent');
 if(consent)consent.onchange=()=>{
  $('#shareLink').value=linkText(consent.checked);
  $('#consentText').textContent=consent.checked?'Precise coordinates, centre and travel schedule are in the link. They can be saved in history, forwarded and read by others.':'Travel settings, pins and centre omitted. Comparison homes can still suggest a neighbourhood.';
  $('#copyStatus').textContent=consent.checked?'Includes private pins.':'Pins excluded.'
 }
}
async function copyLink(){
 const el=$('#shareLink');el.select();
 try{await navigator.clipboard.writeText(el.value);$('#copyStatus').textContent='Link copied.'}catch{$('#copyStatus').textContent='Link selected. Use ⌘C or Ctrl+C.'}
}
function unpackView(d){
 if(!viewFields.every(k=>Number.isSafeInteger(d[k]))||!['sale','lease'].includes(d.mode)||typeof d.yard!=='boolean'||d.status<0||d.status>2||d.kind< -1||d.kind>3||d.z< minZoom||d.z>5||![400,800,1500].includes(d.radius)||![0,1,7,14,30].includes(d.days)||[d.beds,d.bath].some(n=>n<0||n>4)||[d.min,d.max].some(n=>n<0||n>3000000)||d.max&&d.min>d.max||!Array.isArray(d.layers)||!d.layers.every(t=>keys.includes(t))||!Array.isArray(d.picks)||d.picks.length>2||!d.picks.every(i=>Number.isSafeInteger(i)&&homes[i]))throw Error('Invalid filters');
 const fresh={...start(),mode:d.mode,yard:d.yard,watch:s.watch,layers:[...new Set(d.layers)].filter(t=>t!=='park'&&(typeof shownLayers==='undefined'||shownLayers.includes(t))),budgets:{}};
 for(const k of viewFields)fresh[k]=d[k];
 if(d.radii!==undefined){
  if(!d.radii||typeof d.radii!=='object'||Array.isArray(d.radii)||Object.entries(d.radii).some(([id,value])=>!d.picks.some(i=>String(i)===id)||!validRadius(value)))throw Error('Invalid home radius');
  fresh.radii=pickedRadii(d.radii,d.picks)
 }
 for(const m of ['sale','lease']){
  const a=d.budgets?.[m];
  if(Array.isArray(a)&&a.length===2&&a.every(n=>Number.isInteger(n)&&n>=0&&n<=3000000)&&(!a[1]||a[1]>=a[0]))fresh.budgets[m]=a
 }
 const next=decodePrefs(d.prefs);
 if(!d.prefs?.dests?.length)fresh.layers=fresh.layers.filter(t=>t!=='reach');
 return {fresh,next,chosen:[...new Set(d.picks)],dates:validDates(d.dates)}
}
let openComparisonDemo=false;
function readView(){
 const demo=new URLSearchParams(location.search).get('demo');
 if(demo&&(demo.startsWith('trip')||demo.startsWith('ops'))&&typeof lastRaw!=='undefined'&&lastRaw)return;
 if(typeof openTripDemo==='function'&&openTripDemo(demo))return;
 if(typeof openTeamDemo==='function'&&openTeamDemo(demo))return;
 if(['layers','transit','compare','overlap','family'].includes(demo)||location.hash==='#family'||location.hash.startsWith('#view=')){
  resetNavigation();clearSelectionReview()
 }
 openComparisonDemo=demo==='compare';
 if(demo==='layers'||demo==='transit'){
  // Public Eglinton station area, no search terms or shared destinations.
  // On phones, leave room to the right of the train for its name and map controls.
  const small=main.clientWidth<600;
  const view=demo==='transit'?{x:small?1100:989,y:small?72:195,z:small?3:4,layers:['rail','bus'].filter(t=>typeof shownLayers==='undefined'||shownLayers.includes(t))}:{layerPanel:true};
  prefs=newPrefs();s={...start(),watch:s.watch,...view};picks=[];sharedDates={};clearText();history.replaceState(null,'',location.pathname);return
 }
 const overlap=demo==='overlap';
 if(openComparisonDemo||overlap||location.hash==='#family'||demo==='family'){
  prefs=newPrefs();if(overlap)prefs.dests.push({...presets[1],mode:'walking',minutes:20});prefs.limit=true;
  s={...start(),watch:s.watch,x:1510,y:35,z:0,layers:[]};
  picks=[0,4];if(openComparisonDemo)prefs.limit=false;sharedDates={};clearText();history.replaceState(null,'',location.pathname);return;
 }
 if(!location.hash.startsWith('#view='))return;
 try{
  if(location.hash.length>6400)throw Error();
  const d=JSON.parse(decodeURIComponent(location.hash.slice(6)));
  const {fresh,next,chosen,dates}=unpackView(d);
  s=fresh;prefs=next;picks=chosen;sharedDates=dates;clearText();
  toast(d.omitted?'Travel pins and centre were withheld.':next.engine==='live'?'Shared filters restored. Rerun live travel to apply it.':'Shared view restored. Data may change.')
 }catch{toast('This link could not be restored.')}
 history.replaceState(null,'',location.pathname)
}
window.addEventListener('hashchange',()=>{
 if(!location.hash.startsWith('#view=')&&location.hash!=='#family')return;
 if(modal.open)modal.close();
 dismiss();endPicking();clearSpots();baseline=false;env=enhanced;readView();startLayers();render(true)
});
