const trcaService='https://services1.arcgis.com/d0ZCwU7eGKVeNiEE/arcgis/rest/services/Floodline_TRCA_Polygon/FeatureServer/1';
const cityService='https://gis.toronto.ca/arcgis/rest/services/cot_geospatial22/MapServer/1';
const extent='?where=1%3D1&geometry=-79.422%2C43.696%2C-79.354%2C43.727&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects';
const mappedCare=cityService+'/query'+extent+'&outFields=LOC_ID,NAME&outSR=4326&resultRecordCount=250&f=geojson';
let floodState='',checkTime='',checkedGIS=0;
function checkBox(t){
 if(t!=='care')return '';
 return `<div class="databox"><b>${t==='care'?'City location check':'TRCA publication check'}</b><small>${t==='care'?(careState||'Compare the dated centre locations against the City’s map service.'):(floodState||'TRCA polygon file edited '+floodDate+'. The demo shading is independent of this file.')}</small>${btn('refresh',ic('reset',15)+(checking?'Checking…':'Check public sources'),'outline','',checking?'disabled':'')}</div>`
}
async function refresh(){
 if(checking)return;checking=true;let task=++requestId;
 let content=modal.querySelector('.padded');if(content)content.querySelectorAll('[data-act=refresh]').forEach(b=>{b.textContent='Checking…';b.disabled=true});
 let [a,b,c]=await Promise.allSettled([readCare(),fetchData(mappedCare),fetchData(trcaService+'?f=json')]);
 if(task!==requestId)return;checking=false;let stamp=new Date().toLocaleString('en-CA',{dateStyle:'medium',hour12:false,timeStyle:'short'}),status='';
 if(a.status==='fulfilled'&&a.value.date>=careDate){
 let subset=a.value.points.filter(([x,y])=>x>-79.422&&x< -79.354&&y>43.696&&y<43.727);
 if(subset.length>=10&&subset.length<150){carePoints=fromData(subset);careDate=a.value.date;status='City catalogue refreshed. '+a.value.skipped+' invalid rows omitted. '}
 }
 if(!status)status='Catalogue unavailable or unchanged. Dated locations retained. ';
 carePoints.forEach(p=>delete p.match);
 if(b.status==='fulfilled'&&b.value.features?.length&&!b.value.exceededTransferLimit&&!b.value.properties?.exceededTransferLimit){
 let pts=fromData(b.value.features.filter(r=>r.geometry?.type==='Point'&&r.properties?.NAME).map(r=>[...r.geometry.coordinates,r.properties.NAME,Number(r.properties.LOC_ID)]));
 
 if(pts.length){carePoints.forEach(p=>p.match=pts.some(q=>p.id>0&&q.id===p.id&&len(p,q)*units<=100));checkedGIS=carePoints.filter(p=>p.match).length;careState=status+checkedGIS+' of '+carePoints.length+' match the map service by City ID and location within 100 m. Outlined icons need checking. This does not confirm openings. Checked '+stamp+'.'}
 else careState=status+'No usable comparison. No availability inference.'
 }else careState=status+'Location check incomplete. Retry later. No availability inference.';
 const edit=c.value?.editingInfo?.dataLastEditDate;
 if(c.status==='fulfilled'&&Number.isFinite(edit)&&edit>0&&edit<=Date.now()+86400000){floodDate=new Date(edit).toISOString().slice(0,10);floodState='TRCA dataset last edited '+floodDate+'. Checked '+stamp+'. Study dates vary.'}
 else floodState='Refresh unavailable. Last known file edit '+floodDate+'. See layer for display status.';
 checked=stamp;render();
 if(modal.open&&modal.dataset.view){let v=modal.dataset.view;if(v==='sources')sources();else if(keys.includes(v))showInfo(v,modalContext?.p,modalContext?.h)}
}
let factText='';
function cardInfo(t,p,h){
 if(extraKeys.includes(t))return featureInfo(t,p,h);
 let d=config[t],source=d.src;
 return `<div class="row"><span>${keyIcon(t)}</span><div><b>${d.label}</b><small>${source}</small></div></div>
 ${p?'<h3>'+escapeHTML(p.name)+(p.grade?' · '+p.grade:'')+'</h3>':''}
 ${h?'<p class="spaced">'+escapeHTML(h.addr)+' · '+(p?'Approx. '+Math.max(10,Math.round(len(h,p)*units/10)*10)+' m straight line':escapeHTML(measure(h,t).name))+'</p>':''}
 <p class="spaced">${d.gap}</p>${p?.match===false?'<p class="feedback">The City’s second feed did not confirm this ID at a comparable point. Verify the location with the centre.</p>':''}
 ${t==='rail'?'<p>Subway points come from the dated basemap. The purple connection is a schematic.</p>':''}
 ${t==='care'?'<p>'+carePoints.length+' centres in a Midtown excerpt from wards 8, 11, 12 and 15. '+ref(careLink,'City catalogue')+'.</p><small>Contains information licensed under the '+ref(license,'Open Government Licence – Toronto')+'.</small>':''}
 <p class="spaced">${ref(d.url,d.link)}</p>${checkBox(t)}`
}
let modalContext;function showInfo(t,p=null,h=home()){modalContext={p,h};
 modal.className='';dialog(p?escapeHTML(p.name):config[t].label+' · Source & limits',cardInfo(t,p,h));modal.dataset.view=t
}
function compareHeader(h,withButton=true){return `<div>${photo(h,'comparepic')+'</div>'}<h3>${h.addr}</h3>${missLabel(h)}<b>${money(h.price)}${h.mode==='lease'?' /mo':''}</b><small>${h.beds} bd · ${h.bath} ba · ${h.sf} sqft</small>${withButton?btn('view:'+h.id,'View on map','link'):''}</div>`}
function compare(){
 let group=picks.map(i=>homes[i]);if(group.length!==2)return;
 modal.className='compare';
 let html=`<div class="duo compareHead">${group.map(h=>compareHeader(h)).join('')}</div><div class="info spaced">Same ${radiusLabel()} straight-line radius · Closest mapped point per layer · Fictional listings</div>`;
 for(let t of ordered()){
 let d=config[t];html+=`<div class="line versus"><div class="row">${keyIcon(t,16)}<b>${d.label}</b></div><div class="duo">${group.map(h=>{let v=measure(h,t);return '<div><b>'+escapeHTML(v.value)+'</b><p>'+escapeHTML(v.name)+'</p><small>'+v.note+'</small></div>'}).join('')}</div><small>${d.src} · ${ref(d.url,d.link)}</small></div>`
 }
 if(active('dev'))html+='<div class="warning spaced">A proposal is not necessarily approved or built.</div>';
 if(active('flood'))html+='<div class="warning spaced">River flooding only. Homes outside shading may still flood. Confirm precise limits with TRCA.</div>';
 if(!ordered().length)html+='<p class="info spaced">All layers are off. Choose a layer to compare nearby places.</p>';html+=`<div class="between cmpactions">${btn('editLayers','Edit layers','outline')}${btn('facts2',ic('copy',16)+'Summary for both','primary')}</div>`;
 dialog('Compare nearby',html);modal.dataset.view='compare'
}
function summary(group){
 let lines=['Midtown Toronto · Prototype with fictional listings','Within '+radiusLabel()+' straight line. Closest mapped points only. Routes and coverage may differ.'];
 for(let h of group){
 lines.push('',(misses.has(h.id)?'Close miss · '+misses.get(h.id)+' · ':filtered.includes(h)?'':'Outside current search · ')+h.addr+' · '+money(h.price)+(h.mode==='lease'?' /mo':'')+' · '+h.beds+' bd · '+h.bath+' ba');
 for(let t of ordered()){let q=measure(h,t);lines.push(config[t].label+' — '+q.name+' · '+q.value+' · '+q.note)}
 }
 lines.push('','Sources and limits');
 for(let t of ordered()){let d=config[t];lines.push(d.label+' · '+d.src+'. '+d.gap+' '+d.url)}
 if(active('flood')&&layersData.flood.status==='Live')lines.push(trcaCredit);if(active('reach')&&layersData.reach.status==='Live')lines.push('Location data analysis provided by TravelTime '+ttCredit);if(active('care')||active('places')||active('dev'))lines.push('Contains information licensed under the Open Government Licence – Toronto. '+license+' '+careLink);
 if(active('rail')||active('park')||active('places')&&wantsShops())lines.push('© OpenStreetMap contributors · ODbL · '+osmLink);
 factText=lines.join('\n');modal.className='';dialog('Nearby summary','<div class="between"><small>For your own notes. Nothing is sent.</small>'+btn('copy',ic('copy',17)+'Copy text','primary')+'</div><div id="copyresult" role="status"></div><div class="facts">'+escapeHTML(factText)+'</div>'+(group.length===2?btn('compare','Back to comparison','outline spaced'):''));modal.dataset.view='summary'
}
async function copyText(){
 let m=$('#copyresult');try{await navigator.clipboard.writeText(factText);m.innerHTML='<p class="info spaced">Copied. Nothing was sent.</p>'}catch{let range=document.createRange();range.selectNodeContents($('.facts'));let select=getSelection();select.removeAllRanges();select.addRange(range);m.innerHTML='<p class="info spaced">Text selected. Press ⌘C or Ctrl+C to copy.</p>'}
}
function listed(){
 let good=picks.filter(i=>s.watch.includes(i));return s.watch.length>1?'<div class="padded line">'+btn('compareWatched','Compare last two watched','primary block')+'</div>':''
}
let oldLayers=[];
function doAction(a,b,c,button){
 let i=Number(b);
 if(featureAction(a,b,c))return true;
 if(a==='reset'){requestId++;checking=false;carePoints=fromData(citySnapshot);careDate='2026-12-18';careState='';floodState='';floodDate='2026-09-21';picks=[];baseline=false;env=enhanced;$('#left').style.display='';return false}
 if(a==='baseline'){
  baseline=!baseline;s.layerPanel=false;deselect();
  if(baseline){oldLayers=s.layers;s.layers=s.layers.filter(t=>t==='school');env={action:doAction,render:controls}}else {s.layers=[...oldLayers.filter(t=>t!=='school'),...(active('school')?['school']:[])];env=enhanced}
  render();return true
 }
 if(a==='startLayers'){modal.close();if(baseline)doAction('baseline');s.layerPanel=true;render();return true}
 if(a==='sources'){sources();return true}
 if(a==='research'){research();return true}
 if(a==='about'){about();return true}
 if(a==='refresh'){refresh();return true}
 if(a==='school'){showInfo('school',schools[i]);return true}
 if(a==='point'){showInfo(b,config[b].items[+c]);return true}
 if(a==='result'){showInfo(b,measure(home(),b).p);return true}
 if(a==='info'){showInfo(b);return true}
 if(a==='download'){let dl=document.createElement('a');dl.href=URL.createObjectURL(new Blob([JSON.stringify(geo)],{type:'application/json'}));dl.download='Midtown-OSM-ODbL.json';dl.click();setTimeout(()=>URL.revokeObjectURL(dl.href),10000);return true}
 if(a==='layers'||a==='editLayers'){
  if(modal.open)modal.close();
  if(baseline){dialog('Baseline','<p>Only the existing school control is demonstrated here. The contents of HouseSigma’s stacked-layers control are unverified.</p>'+btn('returnNew','Show improvement','primary spaced'));return true}
  s.layerPanel=!s.layerPanel||a==='editLayers';render();return true
 }
 if(a==='returnNew'){modal.close();doAction('baseline');s.layerPanel=true;render();return true}
 if(a==='toggle'||a==='off'||a==='radius'){
  let top=$('.detail')?.scrollTop||0;
  if(a==='radius')s.radius=i;else if(a==='off')s.layers=[];else s.layers=active(b)?s.layers.filter(t=>t!==b):[...s.layers,b];toggleFeatures(a,b);render();
  if($('.detail'))$('.detail').scrollTop=top;
  if(a==='toggle'&&button?.getAttribute('role')==='switch')document.querySelector('[role=switch][data-act="toggle:'+b+'"]')?.focus({preventScroll:true});return true
 }
 if(a==='example'){let shortlist=visible.slice(0,2);if(shortlist.length===2){picks=shortlist.map(h=>h.id);s.layerPanel=false;render();compare()}return true}
 if(a==='pick'){
  if(picks.includes(i))picks=picks.filter(id=>id!==i);
  else if(picks.length===2){toast('Clear the comparison or remove a home first.');return true}
  else {picks.push(i);if(picks.length===1){deselect();s.layerPanel=false}}
  render();if(picks.length===2)compare();return true
 }
 if(a==='empty'){picks=[];render();return true}
 if(a==='compareWatched'){picks=s.watch.slice(-2);render();compare();return true}
 if(a==='compare'){compare();return true}
 if(a==='view'){modal.close();s.layerPanel=false;selectHome(i,true);return true}
 if(a==='facts2'||a==='facts'){summary(a==='facts2'?picks.map(i=>homes[i]):[home()]);return true}
 if(a==='copy'){copyText();return true}
 return false
}
Object.assign(enhanced,{action:doAction,watch:listed});env=enhanced;
