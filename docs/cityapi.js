const cityRoot='https://ckan0.cf.opendata.inter.prod-toronto.ca/api/3/action/';
async function fetchData(url){
 // The two local drive previews use only bundled files for all map layers.
 // The showcase and Pages allow bounded public reads alongside mock trips.
 if(typeof document!=='undefined'&&document.documentElement?.dataset?.localDrive&&!url.startsWith('./'))throw Error('Local snapshots only');
 const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),12000);
 try{const r=await fetch(url,{cache:'no-store',credentials:'omit',redirect:'error',signal:ctrl.signal,referrerPolicy:'no-referrer'});if(!r.ok)throw Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(t)}
}
async function readCare(){
 const {result:meta}=await fetchData(cityRoot+'package_show?id=licensed-child-care-centres');
 if(meta?.license_id!=='open-government-licence-toronto'||meta.is_retired)throw Error('Check source licence');
 const ds=meta.resources.find(r=>r.datastore_active&&r.name==='Child care centres');
 if(!ds||!/^[-a-f0-9]{36}$/.test(ds.id))throw Error('Unknown data format');
 const fields='LOC_ID,LOC_NAME,ward,geometry,run_date',wards=[8,11,12,15];
 const q=await fetchData(cityRoot+'datastore_search?resource_id='+ds.id+'&fields='+fields+'&limit=400&filters='+encodeURIComponent(JSON.stringify({ward:wards})));
 const d=q.result;if(!q.success||!d?.records?.length||d.records.length!==d.total)throw Error('Partial response');
 const points=[];
 for(let r of d.records){
 let g=typeof r.geometry==='string'?JSON.parse(r.geometry):r.geometry;
 if(!g||g.type!=='Point'||!r.LOC_NAME||!wards.includes(Number(r.ward)))continue;
 let [a,b]=g.coordinates;if(!(a>-79.7&&a<-79&&b>43.5&&b<44))continue;
 points.push([a,b,r.LOC_NAME,Number(r.LOC_ID)])}
 if(!points.length||points.length<.95*d.total||!/^20\d\d-\d\d-\d\d/.test(meta.last_refreshed))throw Error('Missing locations');
 return {date:meta.last_refreshed.slice(0,10),points,skipped:d.total-points.length,source:ds.id}
}
