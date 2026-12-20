const project=(lng,lat)=>({x:((lng+180)/360*8192-2289)*4096,y:((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*4096-2988)*4096});
const fromData=list=>list.map(([lng,lat,name,id])=>({...project(lng,lat),name,id}));
const routeLink='https://www.ttc.ca/riding-the-ttc/stay-informed',schoolLink='https://www.tdsb.on.ca/Find-your/School/By-Address',floodLink='https://trca.ca/conservation/flood-risk-management/flood-plain-map-viewer/',careLink='https://open.toronto.ca/dataset/licensed-child-care-centres/',license='https://open.toronto.ca/open-data-licence/',osmLink='https://www.openstreetmap.org/copyright';
const ref=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
let checked='',careState='',floodDate='2026-09-21',checking=false,requestId=0,careDate='2026-12-18',carePoints=fromData(citySnapshot);
const train=geo.stations.filter(r=>r[3]==='subway').map(([x,y,name])=>({x,y,name:name+' station'}));
const parks=[[414,25,'Eglinton Park'],[2051,-1207,'Sherwood Park'],[1901,905,'June Rowlands Park'],[810,1301,'Oriole Park'],[3443,-2016,'Sunnybrook Park'],[4823,-1722,'Wilket Creek Park'],[-1165,335,'Memorial parkland'],[-424,879,'Kay Gardner Beltline'],[3890,250,'Trace Manes Park'],[5478,686,'Thorncliffe parkland'],[1600,-2711,'Lawrence parkland'],[-155,-939,'Lytton parkland']].map(([x,y,name])=>({x,y,name}));
const busStops=POINTS.buses.map(([x,y])=>({x,y,name:'Example bus stop'}));
const config={
 school:{label:'Schools',short:'Schools',icon:'school',color:'#b44750',get items(){return schools},hint:'Sample grades only',src:'Illustrative schools · 19 Dec 2026',gap:'Distance cannot establish school assignment or guarantee enrolment. Check the address, program and year with the relevant board.',url:schoolLink,link:'Find a school by address at TDSB'},
 rail:{label:'Subway',short:'Subway',icon:'rail',color:'#6749bd',items:train,hint:'Station points only',src:'OpenStreetMap via OpenFreeMap · 14 Dec 2026',gap:'Station points only. Entrances, service, accessibility and walking routes can differ. Check TTC before travelling.',url:routeLink,link:'Check TTC service'},
 bus:{label:'Bus stops',short:'Bus',icon:'bus',color:'#3b6cbb',items:busStops,hint:'Sample stops',src:'Simulated stops · 19 Dec 2026',gap:'These examples highlight transit proximity. A real search needs current TTC stop and schedule data. No frequency or arrival estimate.',url:'https://open.toronto.ca/dataset/ttc-routes-and-schedules/',link:'TTC routes and schedules'},
 care:{label:'Child care',short:'Child care',icon:'care',color:'#c9660d',get items(){return carePoints},hint:'Locations only · City data',get src(){return 'City of Toronto · '+careDate},gap:'Partial Midtown coverage. The City lists licensed centres. Verify ages, vacancies and waiting lists directly with the centre.',url:'https://www.toronto.ca/community-people/children-parenting/children-programs-activities/licensed-child-care/',link:'Check Toronto child care options'},
 park:{label:'Parks',short:'Parks',icon:'park',color:'#25804d',items:parks,hint:'Sample park centres',src:'Illustrative points on OSM parks · 19 Dec 2026',gap:'Selected illustrative park centres only. Access, opening hours and walking distance to an entrance may differ.',url:'https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/parks-gardens-beaches/',link:'Toronto parks and gardens'},
};
const keyIcon=(t,size=18)=>`<span class="keyIcon" style="--color:${config[t].color}">${ic(config[t].icon,size)}</span>`;
const ordered=()=>keys.filter(active);
function covered(h,t){return t==='care'?h.x> -1194&&h.x<5143&&h.y> -2502&&h.y<1494:h.x> -3850&&h.x<5310&&h.y> -3160&&h.y<2080}
function measure(h,t){
 if(extraKeys.includes(t))return featureMeasure(h,t);
 let a=config[t].items.map(p=>({p,d:len(h,p)*units})).filter(v=>v.d<=s.radius).sort((a,b)=>a.d-b.d);
 if(!a.length||!covered(h,t))return {name:covered(h,t)?'None mapped in range':'Outside demo coverage',value:'Unknown',note:'Coverage may be incomplete'};
 let {p,d}=a[0];return {name:p.name,value:d<25?'<25 m':Math.round(d/10)*10+' m',note:t==='care'&&p.match===false?'City match uncertain · Availability unknown':t==='school'?'Enrolment unconfirmed':t==='park'?'To approximate centre':t==='care'?'Availability unknown':t==='rail'?'To station point':'Illustrative only',p,count:a.length}
}
const rangePicker=()=>`<div class="range">${[400,800,1500].map(n=>btn('radius:'+n,n===1500?'1.5 km':n+' m',n===s.radius?'chosen':'','',`aria-pressed="${n===s.radius}"`)).join('')}</div>`;
const radiusLabel=()=>s.radius===1500?'1.5 km':s.radius+' m';
function layerPanel(){
 const count=ordered().length;
 return `<section class="panel layersPanel">${head('Map layers','layers')}<div class="scroll"><div class="padded"><div class="between"><h3>Nearby radius</h3>${btn('off','Turn all off','link')}</div><small>${visible.length} listings · ${reachOn()?'Reach filter on':'Context only'}</small>${rangePicker()}</div><div class="line">${keys.map(t=>{if(extraKeys.includes(t))return layerRow(t);
 let d=config[t];return `<div class="layerRow">${btn('toggle:'+t,keyIcon(t)+'<span class="fill"><b>'+d.label+'</b><small>'+d.hint+'</small></span><span class="switch"></span>','',d.label,`role="switch" aria-checked="${active(t)}"`)}${btn('info:'+t,ic('info',17),'iconBtn',d.label+' source and limits')}</div>`}).join('')}</div>
 ${active('flood')?'<div class="floodCaution">Unshaded areas may still flood. '+ref(floodLink,'TRCA map')+'</div>':''}
 </div>${!picks.length&&visible.length>1&&count?'<div class="compareCTA line">'+btn('example',ic('compare',15)+'Compare two visible homes','link block')+'</div>':''}<div class="padded line between">${btn('sources','Sources & dates','link')}${btn('layers','Done'+(count?' ('+count+')':''),'primary')}</div></section>`
}
function near(h,t){let d=measure(h,t);return btn('result:'+t,keyIcon(t)+'<span class="fill"><strong>'+(t==='school'?'Schools · demo':t==='bus'?'Bus stops · demo':config[t].label)+'</strong><small>'+escapeHTML(d.name)+(t==='care'&&d.p?.match===false?'<br><b class="flagged">City match uncertain</b>':'')+'</small></span><span class="dist">'+escapeHTML(d.value)+'</span>'+ic('arrow',14),'',config[t].label+' · '+d.name+' · '+d.value)}
let picks=[];
function pickButton(h){let selected=picks.includes(h.id);return btn('pick:'+h.id,ic('compare',16)+(selected?'Remove':'Compare'),'outline fill')}
function nearPanel(h){
 return `<div class="line near"><div class="between"><h3>Nearby · ${radiusLabel()}</h3>${btn('layers',ic('layers',16)+'Layers','link')}</div><small>Straight-line distances · Partial coverage</small>${ordered().map(t=>near(h,t)).join('')||'<p class="info spaced">Turn on a layer to see nearby places.</p>'}${active('school')?'<small>Sample schools · Admission unconfirmed.</small>':''}${active('flood')?'<div class="warning">River mapping only. No safety conclusion. '+ref(floodLink,'TRCA map')+'</div>':''}</div><div class="line quick">${pickButton(h)}${btn(picks.length===2?'compare':'facts',picks.length===2?'Compare 2':'Nearby summary','primary fill')}</div>`
}
function controls(){
 const r=$('#right'),l=$('#legend');main.classList.toggle('detailOpen',!!s.left);main.classList.toggle('layersOpen',s.layerPanel);
 if(baseline){r.innerHTML=btn('baseline','Show improvement','floating');l.innerHTML='';return}
 let scroll=r.querySelector('.scroll')?.scrollTop||0;
 r.innerHTML=s.layerPanel?layerPanel():btn('layers',ic('layers',19)+'Map layers'+(ordered().length?' <span class="badge">'+ordered().length+'</span>':''),'floating opener','Map layers and nearby settings');
 if(r.querySelector('.scroll'))r.querySelector('.scroll').scrollTop=scroll;
 let chips=ordered().sort((a,b)=>(b==="flood")-(a==="flood")).map(t=>btn('info:'+t,keyIcon(t,14)+config[t].short,'',config[t].label+' details')).join('');
 let strip=picks.length?`<div class="comparebar">${ic('compare',17)}<b>${picks.length}/2</b> ${picks.length===1?escapeHTML(homes[picks[0]].addr)+' · Pick another home':btn('compare','Compare homes','primary')}${btn('empty',ic('close',16),'','Clear comparison')}</div>`:'';
 l.innerHTML=strip+mapKey()+((ordered().length>1||active('flood')||(!active('school')&&ordered().length))&&!s.layerPanel?`<div class="legendbar">${chips}${active('flood')?'<span class="waterNote">River only</span>':''}</div>`:'');
 updateCredit();
 if(s.layerPanel&&W<=899)$('#left').style.display='none';else $('#left').style.display='';
}
function drawContext(){
 if(baseline)return;C.save();
 if(active('park'))tileDraw(d=>{if(d.park){C.fillStyle='#15934d47';C.strokeStyle='#25804dc9';C.lineWidth=1.35/k;C.fill(d.park,'evenodd');C.stroke(d.park)}});
 drawFeatures();
 if(active('rail')){for(let route of [[[290,-4700],[625,-2419],[783,-1428],[989,108],[1108,1245],[1443,2532],[1741,3341],[1933,4014],[2190,4745]],[[-3810,-3467],[-3572,-2199],[-3238,-984],[-2937,-136],[-2510,1077],[-571,2912]]]){
 C.beginPath();route.forEach(([a,b],i)=>i?C.lineTo(cx(a),cy(b)):C.moveTo(cx(a),cy(b)));C.lineWidth=6;C.strokeStyle='white';C.stroke();C.lineWidth=3.25;C.strokeStyle=config.rail.color;C.stroke()}}
 let h=home();
 if(h&&ordered().some(t=>!['flood','reach'].includes(t))){
 let x=cx(h.x),y=cy(h.y);C.beginPath();C.arc(x,y,s.radius*k/units,0,Math.PI*2);C.fillStyle='#24a0a812';C.fill();C.strokeStyle='#047d8ec9';C.lineWidth=1.6;C.setLineDash([6,5]);C.stroke();
 for(let t of ordered()){let {p}=measure(h,t);if(!p)continue;C.beginPath();C.moveTo(x,y);C.lineTo(cx(p.x),cy(p.y));C.lineWidth=2.5;C.strokeStyle=config[t].color;C.setLineDash([4,4]);C.stroke();C.beginPath();C.arc(cx(p.x),cy(p.y),18,0,7);C.setLineDash([]);C.lineWidth=2;C.stroke()}
 }
 C.restore()
}
function poi(put){
 featurePins(put);
 for(let t of ['rail','park','care','bus']){
 if(!active(t)||baseline)continue;
 let nearest=home()?measure(home(),t).p:null,d=config[t];
 d.items.forEach((p,i)=>{
 let x=cx(p.x),y=cy(p.y);
 if(x<0||x>W||y<0||y>H)return;
 if(t==='bus'&&k<.32&&p!==nearest&&i%3)return;
 if(!put('point:'+t+':'+i,'<span style="display:inline-flex">'+ic(d.icon,17)+'</span>',p.name+' · '+d.label,x,y,'poi poi-'+t+(p.match===false?' mismatch':''),16,16,p===nearest))return
 })}}
function checkState(){
 try{let a=JSON.parse(sessionStorage.getItem('hs-nearby-2'));if(a&&a.s&&a.s.layers.every(t=>keys.includes(t))&&a.s.watch.every(i=>homes[i])&&Array.isArray(a.picks)&&a.picks.every(i=>homes[i])){s=a.s;picks=a.picks;restorePrefs(a.prefs);$('#q').value=a.q;$('[data-act=erase]').hidden=!a.q}}catch{}
}
function persist(){try{if(!baseline)sessionStorage.setItem('hs-nearby-2',JSON.stringify({s,picks,prefs,q:$('#q').value}))}catch{}}
const enhanced={detail:nearPanel,points:poi,render:controls,overlay:drawContext,persist};


