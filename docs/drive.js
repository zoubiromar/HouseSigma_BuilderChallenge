'use strict';
// Only used in the separate, map-free result document. Never message a map
// window, write browser storage, include a route in a URL or cache a result.
const $=q=>document.querySelector(q);
const mode=document.documentElement.dataset.mode;
const trip=JSON.parse($('main').dataset.trip);
const mock=mode==='mock';
const trigger=$('#calculate');
$('#home').textContent=trip.home;
$('#place').textContent=trip.place;
$('#placeSource').textContent='To · '+(trip.status==='Live'?'Location checked on map':trip.status+' location')+' · Approximate';
$('#state').textContent=mock?'Mock · Fictional example':'Ready to check';
$('#feedback').textContent=mock?'Example only. No external request.':'Request one route to see the estimate.';
$('#disclosure').textContent=mock?'The time and distance are fixed fictional test values. No Google request or key is used.':
 'This sends only the two coordinates and driving options to Google Maps. One request counts against the demo quota. No automatic retries.';
$('#attribution').hidden=mock;
trigger.textContent=mock?'Show fictional timing':'Get driving time';
const messages={
 quota:'Google’s request limit was reached. Try another day.',
 limit:'This local session has reached its 10-request cap.',
 busy:'Another request is in progress. Wait for it to finish.',
 access:'Access was refused. Verify that your existing demo key supports Compute Routes.',
 noRoute:'No driving route was returned for this pair of points.',
 timeout:'The request timed out. No timing was returned.',
 invalid:'The route data could not be verified.',
 provider:'The route service is unavailable.',
 origin:'Reopen this view from the local map.',
 format:'Reopen this view from the local map.'
};
let pending=false,expiry;
function clearFigures(){
 if(expiry!==undefined){clearTimeout(expiry);expiry=undefined}
 $('#duration').textContent='—';$('#road').textContent='—'
}
function unavailable(code){
 clearFigures();
 $('#state').textContent='Unavailable';
 $('#state').classList.add('failed');
 $('#feedback').textContent=Object.hasOwn(messages,code)?messages[code]:messages.provider;
 trigger.textContent=mock?'Try fictional timing again':'Request another check';
 trigger.disabled=['limit','quota','access','format','origin'].includes(code)
}
trigger.addEventListener('click',async()=>{
 if(pending||trigger.disabled)return;
 pending=true;trigger.disabled=true;clearFigures();
 $('#state').classList.remove('failed');
 $('#state').textContent=mock?'Loading example':'Checking route';
 $('#feedback').textContent='Checking this trip…';
 try{
  const r=await fetch('/api/drive',{method:'POST',headers:{'Content-Type':'application/json','X-Nearby-Drive':mode},
   body:JSON.stringify(trip),credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(11000)});
  const data=await r.json();
  if(!r.ok)return unavailable(data.error);
  if(data.mode!==mode||!['mock','demo'].includes(mode)||!Number.isFinite(data.seconds)||data.seconds<=0||
    !Number.isSafeInteger(data.metres)||data.metres<=0||!Number.isFinite(Date.parse(data.checkedAt))||
    new Date(data.checkedAt).toISOString()!==data.checkedAt)return unavailable('invalid');
  const age=Date.now()-Date.parse(data.checkedAt),ttl=15*60000;
  if(!mock&&age<0)return unavailable('invalid');
  const checked=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZone:'America/Toronto',timeZoneName:'short'}).format(new Date(data.checkedAt));
  $('#duration').textContent='≈ '+Math.max(1,Math.round(data.seconds/60))+' min';
  $('#road').textContent=data.metres>=1000?(data.metres/1000).toFixed(2)+' km':data.metres+' m';
  $('#state').textContent=mock?'Mock · Fictional example':'Live · Route estimate';
  $('#feedback').textContent=mock?'Fictional timing and distance · No Google request.':'Google Maps Compute Routes · Checked '+checked;
  trigger.hidden=true;
  if(!mock){
   const expire=()=>{
    $('#state').textContent='Stale · Route estimate';
    $('#state').classList.add('failed');
    trigger.textContent='Request another check';trigger.hidden=false;trigger.disabled=false
   };
   if(age>=ttl)expire();
   else expiry=setTimeout(expire,ttl-age)
  }
 }catch(e){unavailable(e?.name==='TimeoutError'?'timeout':'provider')}
 finally{pending=false}
});
$('#back').addEventListener('click',()=>{$('#backNote').hidden=false;window.close()});
window.addEventListener('pagehide',()=>{clearFigures();$('#state').textContent='';$('#feedback').textContent='';trigger.hidden=false});
window.addEventListener('pageshow',e=>{if(e.persisted){trigger.disabled=false;$('#state').textContent=mock?'Mock · Fictional example':'Check again'}});

