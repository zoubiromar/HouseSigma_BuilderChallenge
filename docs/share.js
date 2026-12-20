'use strict';
// Explicit sharing only. Never share typed queries, watched homes, credentials,
// returned provider data, or custom destination coordinates.
function shareView(){
 const {x,y,z,mode,status,days,kind,min,max,beds,bath,yard,layers,radius}=s;
 const safePrefs={...prefs,dests:prefs.dests.map(d=>[presets.findIndex(p=>p.name===d.name),d.mode,d.minutes])};
 const privatePin=safePrefs.dests.some(d=>d[0]<0),live=layersData.reach.status==='Live';
 if(privatePin){safePrefs.dests=[];safePrefs.limit=false}
 if(live)safePrefs.limit=false;
 const view={x:Math.round(x),y:Math.round(y),z,mode,status,days,kind,min,max,beds,bath,yard,layers:privatePin?layers.filter(t=>t!=='reach'):layers,radius,picks,prefs:safePrefs};
 const url=new URL(location.href);url.search='';url.hash='view='+encodeURIComponent(JSON.stringify(view));
 modal.className='';modal.dataset.view='share';
 dialog('Share map view',`<p>Share the map centre, filters, layers and ${picks.length} comparison picks. Your search text, watchlist and custom destination pins stay private. Live results can change.</p>${privatePin?'<p>Travel time omitted because a custom pin is in use.</p>':live?'<p>Recipients see a simulation with the reach filter off.</p>':''}<label>Map link<input readonly id="shareLink" value="${escapeHTML(url.href)}"></label><div class="between spaced"><small id="copyStatus">Nothing is sent automatically.</small>${btn('copyLink','Copy link','primary')}</div>`)
}
async function copyLink(){
 const el=$('#shareLink');el.select();
 try{await navigator.clipboard.writeText(el.value);$('#copyStatus').textContent='Link copied.'}catch{$('#copyStatus').textContent='Link selected. Use ⌘C or Ctrl+C.'}
}
function readView(){
 if(location.hash==='#family'||new URLSearchParams(location.search).get('demo')==='family'){
  prefs=newPrefs();prefs.dests.push({...presets[1],mode:'walking',minutes:20});prefs.limit=true;
  s={...start(),watch:s.watch,x:1510,y:35,z:0,layers:['reach','places','dev','flood']};
  picks=[0,3];clearText();history.replaceState(null,'',location.pathname);return;
 }
 if(!location.hash.startsWith('#view=')&&location.hash!=='#family')return;
 try{
  if(location.hash.length>3000)throw Error();
  const d=JSON.parse(decodeURIComponent(location.hash.slice(6)));
  const fields=['x','y','z','status','days','kind','min','max','beds','bath','radius'];
  if(!fields.every(k=>Number.isSafeInteger(d[k]))||!['sale','lease'].includes(d.mode)||typeof d.yard!=='boolean'||d.status<0||d.status>2||d.kind< -1||d.kind>3||d.z< -1||d.z>5||![400,800,1500].includes(d.radius)||![0,1,7,14,30].includes(d.days)||[d.beds,d.bath].some(n=>n<0||n>4)||[d.min,d.max].some(n=>n<0||n>3000000)||!Array.isArray(d.layers)||!d.layers.every(t=>keys.includes(t))||!Array.isArray(d.picks)||d.picks.length>2||!d.picks.every(i=>Number.isSafeInteger(i)&&homes[i]))throw Error();
  const p=d.prefs,dests=p.dests.map(([i,mode,minutes])=>({...presets[i],mode,minutes}));
  const fresh={...start(),mode:d.mode,yard:d.yard,watch:s.watch,layers:[...new Set(d.layers)]};
  for(const k of fields)fresh[k]=d[k];
  prefs=newPrefs();restorePrefs({dests,limit:p.limit===true,arrival:p.arrival,categories:p.categories});
  s=fresh;picks=[...new Set(d.picks)];clearText();
  history.replaceState(null,'',location.pathname);
 }catch{toast('This link could not be restored.')}
}
window.addEventListener('hashchange',()=>{
 if(!location.hash.startsWith('#view=')&&location.hash!=='#family')return;
 if(modal.open)modal.close();
 dismiss();endPicking();readView();initializeLayers();render(true)
});
