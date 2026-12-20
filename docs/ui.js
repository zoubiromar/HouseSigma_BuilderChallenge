const money=n=>'$'+n.toLocaleString('en-CA'),compact=p=>p>=1e6?+(p/1e6).toFixed(2)+'M':+(p/1000).toFixed(2)+'K',statusNames=()=>['Active',s.mode==='lease'?'Leased':'Sold','De-listed'],choice=(a,value,title,selected=false)=>btn(a+':'+value,title,'option '+(selected?'selected':''));
function filters(){
 const arr=(a,text,cl='')=>btn(a,text+'<i></i>',cl);
 $('#filters').innerHTML=arr('mode',s.mode==='sale'?'For Sale':'For Lease','on wide')+arr('kind',types[s.kind]||'All property types','type '+(s.kind>=0?'on':''))+arr('budget',money(s.min)+' – '+(s.max?money(s.max):'Max'),'wide '+(s.min||s.max?'on':''))+'<div class="group">'+btn('status:0','Active',s.status===0?'active':'')+arr('days',s.days?s.days+'d':'All')+'</div>'+statusNames().slice(1).map((n,i)=>btn('status:'+(i+1),n,s.status===i+1?'active':'')).join('')+arr('more','More'+(s.beds+s.bath+s.yard?' •':''),'slim')+btn('clear','Clear all','clear slim')+arr('areas',ic('box',16)+'Watched Areas','regionChoice');
 $('#watch').innerHTML=ic('heart',17)+'Watched'+(s.watch.length?' ('+s.watch.length+')':'')+' <i></i>';
}
function photo(h,cls=''){let pic=h.pic;return `<div role="img" aria-label="Illustrative AI home photo" class="photo ${cls} pic${Math.floor(pic/4)}" style="background-position:${pic%2*100}% ${Math.floor(pic%4/2)*100}%">`}
function heart(h){let on=s.watch.includes(h.id);return btn('save:'+h.id,ic('heart',20),'heart '+(on?'saved':''),(on?'Unwatch ':'Watch ')+h.addr)}
function entry(h){return `<div class="home" data-ref="${h.id}">${btn('home:'+h.id,photo(h)+'</div><div class="fill"><b>'+money(h.price)+'</b><div class="addr">'+h.addr+'</div><small>'+h.beds+' bd · '+h.bath+' ba · '+types[h.kind]+'</small>'+missLabel(h)+'</div>','entry')}${heart(h)}</div>`}
function dismiss(){menu.hidden=true;drop=''}
function openDrop(el,type,html){
 if(drop===type&&type!=='query'&&type!=='more'){dismiss();return}
 drop=type;menu.innerHTML=html;menu.hidden=false;let r=el.getBoundingClientRect();menu.style.left=clamp(r.left,8,innerWidth-menu.offsetWidth-8)+'px';menu.style.top=r.bottom+5+'px';
}
function suggestions(){
 let str=$('#q').value.toLowerCase().trim(),match=text=>text.toLowerCase().replace('–',' ').includes(str.replace('-',' ')),names=areas.map((a,i)=>match(a[0])?choice('go',i,ic('pin',16)+a[0]):'').filter(Boolean).slice(0,5);
 const hh=str?filtered.filter(h=>match(h.addr)||('#'+h.id)===str).slice(0,4):filtered.slice(0,3);
 openDrop($('.searchbox'),'query','<div style="min-width:min(310px,80vw);padding:5px 10px"><small>Midtown Toronto · Demo search</small></div>'+names.join('')+hh.map(h=>choice('find',h.id,ic('search',15)+h.addr+' · '+money(h.price))).join('')+(!hh.length&&!names.length?'<div class="padded">No matches in this search.<br><small>Try “Aster” or “Leaside”.</small></div>':''))
}
$('#q').oninput=()=>{$('[data-act=erase]').hidden=!$('#q').value;suggestions()};$('#q').onfocus=suggestions;$('#q').onclick=suggestions;
$('#q').onkeydown=e=>{if(e.key==='Enter'||e.key==='ArrowDown'){e.preventDefault();let b=menu.querySelector('button');if(e.key==='Enter')b?.click();else b?.focus()}};
function dropAction(a,el){
 let opts=(b,items,selected)=>items.map((n,i)=>choice(b,i,n,i===selected)).join('');
 let html='';
 if(a==='mode')html=choice('setMode','sale','For Sale',s.mode==='sale')+choice('setMode','lease','For Lease',s.mode==='lease');
 if(a==='kind')html=opts('type',['All property types',...types],s.kind+1);
 if(a==='days')html=[0,1,7,14,30].map(n=>choice('time',n,n?'Past '+n+' day'+(n>1?'s':''):'All dates',s.days===n)).join('');
 if(a==='budget'){
 let r=s.mode==='lease'?[0,2000,2500,3000,3500,4000,4500,5000,6000,7500]:[0,500000,650000,750000,850000,1000000,1250000,1500000,1750000,2000000,2500000,3000000];
 let select=(key,label)=>`<select id="${key}" aria-label="${label} price">${r.map(n=>'<option value="'+n+'" '+(n===s[key]?'selected':'')+'>'+(n?money(n):label)+'</option>').join('')}</select>`;
 html='<div class="padded"><b>'+(s.mode==='lease'?'Monthly rent':'Asking price')+'</b><div class="selects">'+select('min','Min')+' to '+select('max','Max')+'</div><small id="err"></small>'+btn('applyBudget','Apply','primary block spaced')+'</div>'}
 if(a==='more')html='<div class="padded">'+['beds','bath'].map((key,i)=>'<b>'+['Bedrooms','Bathrooms'][i]+'</b><div class="selects">'+[0,1,2,3,4].map(n=>btn('moreSet:'+key+':'+n,n?n+'+':'Any',s[key]===n?'on':'')).join('')+'</div>').join('')+btn('moreSet:yard:1',(s.yard?ic('check',15):'')+'Private yard',s.yard?'on':'outline')+btn('done','Done','primary block spaced')+'</div>';
 if(a==='areas')html='<div class="padded"><b>Watched Areas</b><small>Demo areas in Toronto, ON</small></div>'+[1,2,4,5,6,0].map(i=>choice('go',i,ic('pin',16)+areas[i][0])).join('');
 if(a==='tools')html=btn('sources',ic('info')+'Map sources','option')+btn('research','Research & evidence','option')+btn('baseline',baseline?'Show nearby layers':'View baseline','option')+btn('reset','Reset demo','option');
 if(!html)return false;openDrop(el,a,html);return true
}
function coreMarkers(){
 let markers=[],groups=[],keep=home(),rect=(x,y,w,h)=>[x,y,w,h],used=[];
 function occupied(x,y,w=27,h=15){return used.some(([a,b,c,d])=>Math.abs(x-a)<w+c&&Math.abs(y-b)<h+d)}
 function put(a,desc,title,x,y,cl,w=27,h=14,force=false){
  if(x<0||y<0||x>W||y>H||(!force&&occupied(x,y,w,h)))return;
  markers.push(btn(a,desc,cl,title,'style="left:'+Math.round(x)+'px;top:'+Math.round(y)+'px"'));used.push(rect(x,y,w,h));return true
 }
 const price=(h,extra='')=>short[h.kind]+' '+compact(h.price)+extra;
 if(keep)put('home:'+keep.id,price(keep)+(misses.has(keep.id)?' · Miss':''),keep.addr+' · '+money(keep.price),cx(keep.x),cy(keep.y)-13,'price selected'+(misses.has(keep.id)?' missPin':''),36,18,true);
 if(active('school'))schools.forEach((p,i)=>put('school:'+i,ic('school',15)+p.grade,p.name+' · illustrative school',cx(p.x),cy(p.y)-10,'school',32,15));
 if(env.points)env.points(put);
 for(let h of visible){
  if(h===keep)continue;
  let x=cx(h.x),y=cy(h.y)-10;
  let old=groups.find(v=>Math.abs(x-v.x)<(k>.5?55:68)&&Math.abs(y-v.y)<(k>.5?28:41));
  if(old){old.items.push(h);continue}groups.push({x,y,items:[h]})
 }
 windowGroups=groups;
 groups.forEach(({x,y,items},j)=>{
 let h=items[0],multi=items.length>1,w=multi?16:29,cl=multi?'cluster':'price'+(s.watch.includes(h.id)?' watchedPin':'');
 let tryPin=(a,b)=>put(multi?'cluster:'+j:'home:'+h.id,multi?items.length:price(h),multi?items.length+' listings · zoom in':h.addr+' · '+money(h.price),a,b,cl,w,multi?16:13);
 if(!tryPin(x,y)&&!tryPin(x,y-24)&&!tryPin(x,y+24)&&!tryPin(x+32,y)&&!tryPin(x-32,y)&&!tryPin(x+30,y-30)&&!tryPin(x-30,y+30))put(multi?'cluster:'+j:'home:'+h.id,multi?items.length:price(h),multi?items.length+' listings · zoom in':h.addr+' · '+money(h.price),clamp(x,18,W-18),clamp(y,14,H-14),cl,w,14,true)
 });
 missPins(put,keep);
 pins.innerHTML=markers.join('')
}
let windowGroups=[];
function filter(){
 classify();
 visible=filtered.filter(h=>cx(h.x)>=0&&cx(h.x)<=W&&cy(h.y)>=0&&cy(h.y)<=H);
 if(s.left==='cluster')s.group=s.group.filter(i=>filtered.includes(homes[i]));
 if(home()&&!filtered.includes(home())&&!misses.has(home().id)&&!s.savedView){s.focus=null;s.left=''}
}
function detail(h){
 return `<section class="panel side detail">${photo(h,'hero')}<span class="tag">${['Active',h.mode==='lease'?'Leased':'Sold','De-listed'][h.status]} · ${h.days}d</span>${btn('hide',ic('close'),'round','Close listing')}<span class="ai">AI illustration</span></div><div class="padded"><div class="between"><span class="priceBig">${money(h.price)}${h.mode==='lease'?'<small style="display:inline"> /mo</small>':''}</span>${btn('save:'+h.id,ic('heart')+(s.watch.includes(h.id)?'Watched':'Watch'),s.watch.includes(h.id)?'saved':'outline')}</div><h3>${h.addr}</h3>${missLabel(h)}<div class="sub">${h.area}, Toronto · #${h.id}</div><div class="specs"><span>${h.beds} bd</span><span>${h.bath} ba</span><span>${h.sf.toLocaleString()} sqft</span><span>${types[h.kind]}</span></div><small>${h.yard?'Private yard':'No private yard listed'} · Fictional listing</small></div>${env.detail?env.detail(h):''}</section>`
}
function left(){
 let a=$('#left'),prev=a.querySelector('.scroll')?.scrollTop||0;
 let group=s.left==='watch'?s.watch.map(i=>homes[i]):s.left==='cluster'?s.group.map(i=>homes[i]):visible;
 let title=s.left==='watch'?'Watched homes':s.left==='cluster'?'At this location':'Map results';
 if(s.left==='misses')group=nearMisses();
 if(!s.left)a.innerHTML=btn('list',ic('list',18)+visible.length+(nearMisses().length?'<span class="missTag">'+nearMisses().length+' close</span>':'')+ic('arrow',14),'floating listTab','Show '+visible.length+' listings');
 else if(s.left==='detail'&&home())a.innerHTML=detail(home());
 else {a.innerHTML=`<section class="panel side">${head(s.left==='misses'?'Map results':title+' ('+group.length+')','hide')}${listTabs()}${s.left==='watch'&&env.watch?env.watch():''}<div class="scroll">${group.map(entry).join('')||'<div class="padded">'+(s.left==='watch'?'Choose a home and tap Watch to save it here.':'Nothing here yet. Zoom out or clear a filter.')+'</div>'}</div></section>`;a.querySelector('.scroll').scrollTop=prev}
}
function tools(){
 $('#tools').innerHTML=btn('toggle:school',ic('school',22),'round '+(active('school')?'checked':''),'Toggle schools','aria-pressed="'+active('school')+'"')+btn('layers',ic('layers',21),'round','Map layers')+btn('centre',ic('locate',21),'round','Recenter Midtown')+btn('zoom:1',ic('plus',21),'round','Zoom in')+btn('zoom:-1',ic('minus',21),'round','Zoom out');
 $('#status').innerHTML=!visible.length?'<div class="notice">No homes here '+btn('clear','Clear filters','link')+btn('centre','Recenter','link')+'</div>':'';
 if(env.render)env.render()
}
function render(full=false){if(!main.clientWidth||!main.clientHeight)return;dimensions();filter();if(full)paint();setup(over);if(env.overlay)env.overlay();coreMarkers();filters();left();tools();if(env.persist)env.persist()}
function zoom(u,x=W/2,y=H/2){let old=k;s.z=clamp(s.z+u,-1,5);dimensions();s.x+=(x-W/2)*(1/old-1/k);s.y+=(y-H/2)*(1/old-1/k);render(true)}
function deselect(){s.savedView=false;s.focus=null;s.left=''}
function selectHome(id,fly=false){
 let h=homes[id];s.savedView=!filtered.includes(h)&&!misses.has(h.id);if(s.savedView)fly=true;
 s.focus=id;s.left='detail';
 if(W<=899)s.layerPanel=false;
 if(fly){s.x=h.x;s.y=h.y;s.z=2;dimensions()}
 if(W>760&&(cx(h.x)<400||cx(h.x)>W-(s.layerPanel?380:65)||cy(h.y)<55||cy(h.y)>H-48)){s.x=h.x-(s.layerPanel?0:148)/k;s.y=h.y;fly=true}
 render(fly)
}
let dragged=false,pan=null,timer,raf=0;
map.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button!==0)return;dismiss();map.setPointerCapture(e.pointerId);pan=[e.clientX,e.clientY,s.x,s.y];dragged=false});
map.onpointermove=e=>{if(!pan)return;let dx=e.clientX-pan[0],dy=e.clientY-pan[1];if(!dragged&&Math.hypot(dx,dy)<4)return;dragged=true;map.classList.add('drag');s.x=pan[2]-dx/k;s.y=pan[3]-dy/k;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{dimensions();filter();paint();setup(over);env.overlay?.();coreMarkers()})};
map.onpointerup=map.onpointercancel=e=>{if(!pan)return;pan=null;map.classList.remove('drag');cancelAnimationFrame(raf);if(!dragged){if(choosePoint(e))return;deselect()}render(dragged)};
map.addEventListener('wheel',e=>{e.preventDefault();if(timer)return;let r=main.getBoundingClientRect();zoom(e.deltaY<0?1:-1,e.clientX,e.clientY-r.top);timer=setTimeout(()=>timer=null,140)},{passive:false});
map.onkeydown=e=>{if(e.target!==map)return;let a=e.key;if(a==='+'||a==='='||a==='-')zoom(a==='-'?-1:1);else if(a.startsWith('Arrow')){e.preventDefault();s.x+=((a==='ArrowRight')-(a==='ArrowLeft'))*130/k;s.y+=((a==='ArrowDown')-(a==='ArrowUp'))*130/k;render(true)}};
function clearText(){$('#q').value='';$('[data-act=erase]').hidden=true}
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||modal.open)return;if(drop)dismiss();else if(s.layerPanel)s.layerPanel=false;else deselect();render()});
document.addEventListener('click',e=>{
 let el=e.target.closest('button[data-act]');if(!el){if(!e.target.closest('#dropdown,.searchbox'))dismiss();return}
 let [a,b,c]=el.dataset.act.split(':'),i=Number(b);
 if(dropAction(a,el))return;
 if(a==='applyBudget'){let min=+$('#min').value,max=+$('#max').value;if(max&&min>max){$('#err').textContent='Maximum must be at least the minimum.';return}s.min=min;s.max=max}
 dismiss();let full=false;
 if(env.action?.(a,b,c,el))return;
 if(a==='closeDialog'){modal.close();return}
 if(a==='erase'){clearText();$('#q').focus();return}
 if(a==='reset'){s=start();clearText();full=true}
 if(a==='go'){deselect();let [name,x,y]=areas[i];s.x=x;s.y=y;s.z=i?1:0;$('#q').value=name;$('[data-act=erase]').hidden=false;full=true}
 if(a==='home'||a==='find'){if(a==='find'){$('#q').value=homes[i].addr;$('[data-act=erase]').hidden=false}selectHome(i,a==='find');return}
 if(a==='clear')prefs.limit=false;
 if(a==='setMode'||a==='clear'){if(a==='setMode')s.mode=b;Object.assign(s,{min:0,max:0,status:0,kind:-1,days:0,beds:0,bath:0,yard:false});deselect();clearText()}
 if(a==='status')s.status=i;if(a==='type')s.kind=i-1;if(a==='time'){s.days=i;s.status=0}
 if(a==='moreSet'){if(s.left==='cluster')deselect();s[b]=b==='yard'?!s[b]:Number(c);render();dropAction('more',$('[data-act=more]'));return}
 if(['status','type','applyBudget','time'].includes(a)&&s.left==='cluster')deselect();
 if(['setMode','clear','type','time','status','applyBudget','moreSet'].includes(a)&&s.left==='cluster')deselect();
 if(a==='save'){s.watch=s.watch.includes(i)?s.watch.filter(v=>v!==i):[...s.watch,i];toast(s.watch.includes(i)?'Saved to Watched':'Removed from Watched')}
 if(a==='watch'||a==='list'){s.left=a;s.focus=null;if(W<=899)s.layerPanel=false}
 if(a==='map'||a==='hide'){deselect();if(a==='map')s.layerPanel=false}
 if(a==='cluster'){let list=windowGroups[i].items;deselect();if(s.z>=5){s.left='cluster';s.group=list.map(h=>h.id)}else {s.x=list[0].x;s.y=list[0].y;s.z=Math.min(5,s.z+2);full=true}}
 if(a==='centre'){let t=start();s.x=t.x;s.y=t.y;s.z=0;clearText();deselect();full=true}
 if(a==='zoom'){zoom(i);return}
 if(a==='toggle'){s.layers=active(b)?s.layers.filter(j=>j!==b):[...s.layers,b]}
 if(a==='school'){let p=schools[i];dialog(p.name,'<b>Illustrative school · '+p.grade+'</b><p class="spaced">A nearby school does not establish an attendance boundary or guarantee enrolment. Check the board for the actual address, program and year.</p>')}
 if(a==='metrics'){let p=visible.map(h=>h.price).sort((a,b)=>a-b);dialog('Market Trends','<b>Current map · Fictional sample</b><p class="spaced">'+p.length+' homes · '+(p.length?'Median displayed price '+money(Math.round((p[Math.floor(p.length/2)]+p[Math.floor((p.length-1)/2)])/2)):'No prices available')+'</p><p class="sub">These invented homes cannot establish a market trend.</p>')}
 if(a==='layers')dialog('Map layers',btn('toggle:school','Schools','outline'));
 render(full)
});
$('#left').onmouseover=e=>{let h=e.target.closest('[data-ref]');if(h)pins.querySelector('[data-act="home:'+h.dataset.ref+'"]')?.classList.add('highlight')};
$('#left').onmouseout=()=>$$('.highlight').forEach(el=>el.classList.remove('highlight'));
window.addEventListener('resize',()=>{dismiss();render(true)});

