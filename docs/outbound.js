'use strict';
// Optional, entirely separate outbound view. Never place these shapes on OSM.
async function outbound(){
 if(!gateway||prefs.dests.some(d=>d.mode==='public_transport'))return;
 const dests=prefs.dests;
 modal.className='mapFree';modal.dataset.view='outbound';
 dialog('From each destination',`<p>Mapbox · Outbound only · ${escapeHTML(timeSummary())}</p><p>Blue A, purple B. These estimates leave the selected points. No arrival deadline, live traffic or listing filter applies.</p><div id="outboundMap" style="height:55vh"></div><p id="mbStatus">Loading Mapbox…</p>${ref('https://docs.mapbox.com/api/navigation/isochrone/','Mapbox isochrones')}`);
 const el=$('#outboundMap'),status=$('#mbStatus');
 let view;
 modal.addEventListener('close',()=>{view?.remove();modal.innerHTML='';modal.className=''},{once:true});
 try{
  // A URL-restricted *public* token is necessarily visible to Mapbox GL clients.
  const {token}=await viaGateway('mapbox',{});
  if(!/^pk\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)||!el.isConnected)throw Error();
  if(!window.mapboxgl){
   const path='https://api.mapbox.com/mapbox-gl-js/v3.37.0/mapbox-gl.';
   const link=document.createElement('link');link.rel='stylesheet';link.href=path+'css';link.referrerPolicy='origin';document.head.append(link);
   await new Promise((ok,fail)=>{const script=document.createElement('script');script.src=path+'js';script.referrerPolicy='origin';script.onload=ok;script.onerror=fail;document.head.append(script)})
  }
  if(!el.isConnected)return;
  view=new mapboxgl.Map({container:el,accessToken:token,style:'mapbox://styles/mapbox/streets-v12',center:dests[0].point,zoom:12,transformRequest:url=>({url,referrerPolicy:'origin'})});
  await new Promise((ok,fail)=>{const timer=setTimeout(fail,15000);view.once('load',()=>{clearTimeout(timer);ok()});view.once('error',fail)});
  const bounds=new mapboxgl.LngLatBounds();
  const raw=await Promise.all(dests.map(async d=>{
   const query=new URLSearchParams({contours_minutes:d.minutes,polygons:'true',access_token:token});
   const response=await fetch('https://api.mapbox.com/isochrone/v1/mapbox/'+d.mode+'/'+d.point.join(',')+'?'+query,{referrerPolicy:'origin',signal:AbortSignal.timeout(12000)});
   if(!response.ok)throw Error();
   const data=await response.json();if(!data.features?.length)throw Error();
   for(const f of data.features)for(const poly of polygons(f.geometry))for(const pt of poly[0])bounds.extend(lonLat(pt));
   return data
  }));
  if(!el.isConnected)return;
  raw.forEach((data,i)=>{
   const id='reach'+i;
   view.addSource(id,{type:'geojson',data});
   view.addLayer({id,type:'fill',source:id,paint:{'fill-color':reachColors[i],'fill-outline-color':reachColors[i],'fill-opacity':.38}});
   new mapboxgl.Marker({color:reachColors[i]}).setLngLat(dests[i].point).addTo(view)
  });
  view.fitBounds(bounds,{padding:32,duration:0});status.textContent='Live · Mapbox · '+today();
 }catch{status.textContent='Mapbox unavailable. No outbound result.'}
}
