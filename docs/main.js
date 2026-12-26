'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], main=$('main'),map=$('#map'),base=$('#street'),over=$('#overlay'),pins=$('#pins'),menu=$('#dropdown'),modal=$('#modal');
const paths={search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',close:'m6 6 12 12M6 18 18 6',arrow:'m9 5 7 7-7 7',plus:'M5 12h14M12 5v14',minus:'M5 12h14',layers:'m2 7 10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5',school:'m1 9 11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v6',heart:'M12 21 3 12C-3 4 8 0 12 7c4-7 15-3 9 5z',locate:'M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',box:'M5 3h14v3M3 6V3h3M3 18v3h3m12 0h3v-3M3 9v6M21 9v6M9 21h6',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3h.1',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',check:'m4 12 5 5L20 6',rail:'M4 14V6Q4 1 12 1T20 6V14Q20 17 17 18L21 23H17L15.5 21H8.5L7 23H3L7 18Q4 17 4 14ZM6.5 6H11V11H6.5ZM13 6H17.5V11H13ZM7 13H9.5V15.5H7ZM14.5 13H17V15.5H14.5ZM10.5 18L9.7 19H14.3L13.5 18Z',bus:'M2 2H22V17H14V22H10V17H2ZM6 5V8H10.5V14H13.5V8H18V5Z',water:'M2 7q3-4 7 0t7 0q3-3 6 0M2 12q3-4 7 0t7 0q3-3 6 0M2 17q3-4 7 0t7 0q3-3 6 0',park:'m12 2 6 8h-3l5 7H4l5-7H6zM12 17v5',care:'M21 13a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 4q4 5-1 4M9 12h.1M15 12h.1M9 16q3 3 6 0',copy:'M8 8h12v13H8zM4 16V3h12',compare:'M3 4h7v16H3zM14 4h7v16h-7z',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7h.1',reset:'M3 11A9 9 0 1 1 5 18M3 4v7h7'};
Object.assign(paths,{
 bed:'M4 12V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M6.5 12V9.5A1.5 1.5 0 0 1 8 8h2.5A1.5 1.5 0 0 1 12 9.5V12M12 9.5A1.5 1.5 0 0 1 13.5 8H16a1.5 1.5 0 0 1 1.5 1.5V12M2 18v-4q0-2 2-2h16q2 0 2 2v4ZM4 18v2m16-2v2',
 bathtub:'M2 12h20M3 12l1.2 4.5A3.5 3.5 0 0 0 7.6 19h8.8a3.5 3.5 0 0 0 3.4-2.5L21 12M6 19l-1 2m13-2 1 2M5 12V5a2.5 2.5 0 0 1 4.4-1.6L11 5m-2 2 4-4',
 car:'M3 12l2.5-6A2 2 0 0 1 7.4 5h9.2a2 2 0 0 1 1.9 1L21 12M2 10h2m16 0h2M3 18v-5q0-2 2-2h14q2 0 2 2v5ZM5 18v2h1v-2m12 0v2h1v-2M6 14.5h2m8 0h2',
 floorArea:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6m5 1 8-8m-4 0h4v4M8 12v4h4'
});
const ic=(n,w=18)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" ${n==='rail'||n==='bus'?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="1.9"'} stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`,escapeHTML=str=>String(str).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
$$('[data-icon]').forEach(b=>b.innerHTML=ic(b.dataset.icon));
const btn=(action,content,css='',title='',extra='')=>`<button data-act="${action}" class="${css}" ${title?'title="'+escapeHTML(title)+'" aria-label="'+escapeHTML(title)+'"':''} ${extra}>${content}</button>`;
const closeBtn=a=>btn(a,ic('close'),'iconBtn','Close'), head=(t,a)=>`<div class="panelHead between"><h2>${t}</h2>${closeBtn(a)}</div>`;
let toastTimer;function toast(str){clearTimeout(toastTimer);$('#toast').textContent=str;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,3300)}
function dialog(t,html){openDialog(t,html)}
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()};
const tiles=geo.areas.map(([x,y,shapes])=>[x,y,Object.fromEntries(Object.entries(shapes).map(([k,d])=>[k,new Path2D(d)]))]);
const areas=[['Midtown Toronto',1300,-540],['Yonge–Eglinton',1030,85],['Davisville Village',1940,795],['North Toronto',1140,-809],['Leaside',3650,-640],['Lawrence Park',1440,-2010],['Forest Hill',-1005,1210],['Lytton Park',-335,-1190],['Allenby',-695,-120],['Bedford Park',-61,-2740],['Chaplin Estates',323,622],['Sherwood Park',1980,-1210],['Thorncliffe Park',4780,640],['Mount Pleasant East',2480,-205],['Lawrence Heights',-3070,-1680],['Yorkdale',-3700,-2380],['Briar Hill',-2520,265],['Cedarvale',-2040,1370],['Flemingdon Park',5550,-1085],['York Mills',2660,-3000],['Rosedale',2550,3150],['Moore Park',2300,1880],['Bennington Heights',3630,1690]];
const len=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),nearArea=(x,y)=>areas.slice(1).sort((a,b)=>Math.hypot(a[1]-x,a[2]-y)-Math.hypot(b[1]-x,b[2]-y))[0][0];
const types=['Detached','Semi-detached','Townhouse','Condo'],short=['D','S','T','C'],streets=['Aster Mews','Juniper Walk','Elderleaf Rd','Foxglove Way','Harper Gate','Linden Row','Parkmere Ave','Briarleaf Cres','Ridgefield Rd','Dawnwood Lane','Silverfern Ave','Heather Vale','Park Finch Rd','Ravine Mews','Ashwell Cres','Gardenhill Way'];
// Fictional parking spaces by dwelling type. Keep the existing random sequence intact.
const demoParking=[[2,1,3,2],[1,0,1,2],[1,2,2,1],[1,0,0,1]];
const homes=[];let seed=96;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
for(let mode of ['lease','sale'])POINTS.groups.forEach((group,g)=>group.forEach(([x,y],j)=>{
 const id=homes.length,featured=g<16,kind=featured?[1,0,3,2,0,3,1,3,2,3,1,0,3,1,0,3][g]:[0,0,1,2,3,3,3,3][rand(8)],beds=featured?[3,3,2,3,4,1,3,2,3,1,3,4,2,3,3,2][g]:Math.max(1,[3,2,2,1][kind]+rand(3)),bath=Math.max(1,beds-rand(2)),sf=300+beds*225+rand(7)*65+(kind==0?460:0);
 const price=mode==='lease'?(featured?[4350,4650,3100,3900,5800,2300,4800,3200,4000,2450,4900,6500,2900,4100,5500,3350][g]:[2900,2150,1550,1375][kind]+beds*550+rand(14)*75):(featured?[1349000,1399000,789000,1099000,2129000,565000,1489000,668000,989000,619000,1259000,1969000,739000,1249000,1629000,729000][g]:[911,672,449,302][kind]*1000+beds*171000+rand(28)*12000);
 const addr=(featured?(mode==='lease'?18:24)+g*3:102+Math.floor(id/16))+' '+streets[featured?g:id%16];
 homes.push({id,mode,addr,kind,price,beds,bath,sf,parking:demoParking[kind][id%4],area:nearArea(x,y),status:featured?0:rand(10)<8?0:rand(2)+1,days:featured?g+1:rand(55)+1,x,y,pic:[[2,4,8,11,14,15],[0,6,12],[3,12],[1,5,7,9,10,13]][kind][rand([6,3,2,6][kind])],yard:kind<2||kind===2&&rand(2)===1});
}));
homes.filter(h=>h.addr.includes('Aster')&&h.days===1).forEach(h=>h.pic=0);
if(homes[7])homes[7].occupied=true;
const schools=[[938,-1103,'Willow Heights','JK–6'],[1325,410,'Hillside','7–8'],[1830,-650,'Baytree','JK–6'],[3120,-1370,'Parkcrest','9–12'],[3280,-53,'Cedar Glen','JK–6'],[2930,741,'Morningside','7–8'],[3957,-1041,'Oak Grove','9–12'],[117,-1336,'Summit','JK–6'],[176,221,'Avenue Park','9–12'],[-739,-611,'Woodland','JK–6'],[-1233,467,'Wellspring','7–8'],[2096,1346,'Elm Valley','JK–6'],[1270,-1965,'Maple View','9–12'],[2281,-2455,'Briar Creek','JK–6'],[-1970,58,'Glenwood','9–12'],[-2710,-589,'Parkside','JK–6'],[-1575,-1998,'Shorewood','JK–6'],[3837,858,'Beechwood','JK–6'],[-622,1452,'Hazelwood','7–8'],[2428,-955,'Fairview','7–8'],[-499,-2612,'Ridgeview','JK–6'],[2584,-64,'Brook Grove','9–12'],[600,-2541,'Park Lane','JK–6'],[5094,-173,'East Hill','7–8']].map(([x,y,name,grade])=>({x,y,name:name+' School',grade}));
const start=()=>({x:1320,y:-595,z:0,mode:'lease',status:0,days:0,kind:-1,min:0,max:0,beds:0,bath:0,yard:false,watch:[],left:'',focus:null,layers:[],radius:800,radii:{},layerPanel:false});
let s=start(),W,H,k,dpr,C,filtered=[],visible=[],drop='',env={},baseline=false;
let active=a=>s.layers.includes(a)&&(typeof shownLayers==='undefined'||shownLayers.includes(a)),home=()=>homes[s.focus],cx=x=>(x-s.x)*k+W/2,cy=y=>(y-s.y)*k+H/2;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
function dimensions(){
 W=main.clientWidth;H=main.clientHeight;dpr=Math.min(2,window.devicePixelRatio||1);
 if(![s.x,s.y,s.z].every(Number.isFinite)){const initial=start();s.x=initial.x;s.y=initial.y;s.z=0}
 s.z=clamp(s.z,minZoom,5);k=scaleAt(W,H,s.z);
 Object.assign(s,mapCentre(W,H,k,s.x,s.y));
 for(let c of [base,over])if(c.width!==Math.round(W*dpr)||c.height!==Math.round(H*dpr)){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr)}
}
const units=.8635;
function setup(c,clear=true){C=c.getContext('2d');C.setTransform(dpr,0,0,dpr,0,0);if(clear)C.clearRect(0,0,W,H);C.lineJoin=C.lineCap='round'}
function world(){C.translate(W/2-s.x*k,H/2-s.y*k);C.scale(k,k)}
function tileDraw(fn){
 C.save();world();for(let [x,y,d] of tiles){if(cx(x)>W||cx(x+4096)<0||cy(y)>H||cy(y+4096)<0)continue;C.save();C.beginPath();C.rect(x-.5/k,y-.5/k,4096+1/k,4096+1/k);C.clip();fn(d);C.restore()}C.restore()
}
// Declutter the street names once per scale. An offscreen road still
// reserves its place, just like points in the interactive layer.
let streetLayout;
function streetLabels(v){
 const grid=collisionGrid(),labels=[];
 function textAt(txt,x,y,angle,size,color,f='normal',halo='#ffffffde',extra=0){
  C.font=f+' '+size+'px Arial';let w=C.measureText(txt).width/2,ww=w*Math.abs(Math.cos(angle))+size*.48+extra,hh=w*Math.abs(Math.sin(angle))+size*.55+extra;
  if(grid.hits(x,y,ww,hh))return;
  grid.add([x,y,ww,hh]);labels.push({txt,x,y,ww,hh,angle,font:C.font,halo,color})
 }
 for(let [n,x,y] of areas.slice(1))textAt(n.toUpperCase(),x*k,y*k,0,clamp(11*v,10.5,13),'#666868','italic bold','#ffffffbe',3);
 for(let [n,x,y] of [['Sunnybrook Park',4190,-2140],['Sherwood Park',2060,-1235],['Eglinton Park',414,25],['June Rowlands Park',1857,886],['Mount Pleasant Cemetery',1740,1780],['Toronto Botanical Garden',4900,-2632],['Cedarvale Park',-1760,1600],['Oriole Park',774,1331],['Wilket Creek Park',4800,-1630],['Sunnybrook Health Sciences Centre',3087,-2275]])textAt(n,x*k,y*k,0,11,'#4b7966','italic');
 for(let [a,b,r,name,rank] of geo.names){if(k<.155&&rank>2)continue;textAt(name.replace(' Avenue',' Ave').replace(' Street',' St').replace(' Road',' Rd').replace(' Boulevard',' Blvd'),a*k,b*k,r,clamp(10.7*v-rank*.15,10,13.5),'#606368','normal','#ffffffed',rank===4?1:3)}
 return {scale:k,labels}
}
function paint(){
 setup(base);C.fillStyle='#eaeae9';C.fillRect(0,0,W,H);
 const u=Math.pow(k/.215,.56),v=Math.max(.8,u);
 tileDraw(d=>{
  let area=(a,c)=>{if(!d[a])return;C.fillStyle=c;C.fill(d[a],'evenodd')},line=(a,c,w,dash=[])=>{if(!d[a])return;C.strokeStyle=c;C.lineWidth=w*u/k;C.setLineDash(dash.map(i=>i/k));C.stroke(d[a])};
  area('industrial','#e1e2e4');area('commercial','#e5e2df');area('retail','#ece6e2');area('school','#e5e2dc');area('hospital','#f2dddf');area('railway','#dadbdb');area('cemetery','#d7ded3');area('grass','#ceeac5');area('wood','#b8e3af');area('park','#c3edb7');area('pitch','#afdfac');area('water','#9fcef2');line('stream','#9bc9ec',1.3);line('river','#8ec5ed',3.4);
  area('building','#dadad9');line('building','#d2d2d2',.38);line('path','#fefefa',1,[3,2]);line('service','#f7f7f7',1.7);line('rail','#afb1b0',1.8);line('rail','#eee',1.1,[5,5]);
  let roads=[['minor',3.5],['tertiary',5.1],['secondary',6.4],['primary',8.3],['ramp',4.7],['motorway',8.6]];
  roads.forEach(([a,w],i)=>line(a,i<3?'#cfcfcd':i===3?'#e2bb74':'#e5a471',w+1.3));
  roads.forEach(([a,w],i)=>line(a,i<3?'#fdfdfd':i===3?'#ffedaf':'#ffce93',w));
 });
 if(streetLayout?.scale!==k)streetLayout=streetLabels(v);
 for(const label of streetLayout.labels){
  const {txt,ww,hh,angle,font,halo,color}=label,x=label.x+W/2-s.x*k,y=label.y+H/2-s.y*k;
  if(x+ww<0||y+hh<0||x-ww>W||y-hh>H)continue;
  C.save();C.font=font;C.translate(x,y);C.rotate(angle);C.textAlign='center';C.textBaseline='middle';C.strokeStyle=halo;C.fillStyle=color;C.lineWidth=2.6;C.strokeText(txt,0,0);C.fillText(txt,0,0);C.restore()
 }
 // Only the original demo has decorative transit marks. Nearby draws the active datasets in the pin layer.
 if(baseline&&k>.15)for(let [a,b] of POINTS.buses){
 let x=Math.round(cx(a)),y=Math.round(cy(b));if(x<0||y<0||x>W||y>H)continue;
 C.fillStyle='#fff';C.fillRect(x-6,y-6,12,12);C.fillStyle='#5187be';C.fillRect(x-5,y-5,10,10);C.fillStyle='white';C.fillRect(x-3,y-3,6,6);C.fillStyle='#5187be';C.fillRect(x-2,y-2,4,2);C.fillRect(x-2,y+1,1,1);C.fillRect(x+1,y+1,1,1)
 }
 if(baseline)for(let [a,b] of geo.stations){let x=cx(a),y=cy(b);C.fillStyle='#4386bb';C.strokeStyle='white';C.lineWidth=2;C.beginPath();C.arc(x,y,7,0,7);C.stroke();C.fill();C.textAlign='center';C.fillStyle='white';C.font='bold 10px Arial';C.fillText('T',x,y+3.5)}
 let metres=[25,50,100,200,300,500,1000,2000].find(q=>q*k/units>=44)||2000;const scale=$('#scale');
 if(scale.style.width!==metres*k/units+'px')scale.style.width=metres*k/units+'px';
 if(scale.textContent!==metres+' m')scale.innerHTML='<span>'+metres+' m</span>';
}

