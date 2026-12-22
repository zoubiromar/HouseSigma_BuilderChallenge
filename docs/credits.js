'use strict';
// Curated links only. A fallback can offer authoritative verification links
// without implying that its examples came from those services.
function layerReferences(t){
 const refs=new Map(),d=layersData[t]||{},c=config[t];
 const add=(url,text)=>{if(url&&!refs.has(url))refs.set(url,text)};
 const city=()=>add(license,cityNotice);
 const osm=()=>{add(osmLink,'© OpenStreetMap contributors · ODbL');add('https://openfreemap.org/','OpenFreeMap')};
 if(isFamily(t)){
  const stationSnapshot=t==='rail'&&d.status==='Snapshot';
  const demo=d.status==='Simulated';
  if(stationSnapshot||demo&&t==='park')osm();
  add(cityCatalogue(t),(stationSnapshot||demo?'Verify with the City':'City catalogue')+' · '+c.label);
  add(c.url,c.link);
  if(t==='school'&&d.panelCount)add(schoolPanelEndpoint(),'City GIS · TDSB school levels');
  if(t==='bus')add(routeLink,'Check TTC service');
  if(!demo&&!stationSnapshot){
   if(d.status!=='Snapshot')add(cityEndpoint(t),'City GIS · '+c.label);
   city()
  }
 }else if(t==='places'){
  if(prefs.categories.includes('library'))add(libs,'City libraries');
  if(prefs.categories.includes('family'))add(families,'City EarlyON programs');
  if(wantsCity())city();
  if(wantsShops())osm()
 }else if(t==='dev'){
  add(devLink,'Toronto Development Applications');
  if(d.fetchedAt||d.status==='Live')add(devService,'City planning GIS');
  add(aic,'Application Information Centre · Search by file number');city()
 }else if(t==='flood'){
  add(floodLink,'TRCA flood map');add(trcaService,'Floodline polygons');
  add(trcaLines,'Floodline annotations');add(trcaNotes,'TRCA mapping limitations');
  add(trcaLicense,trcaCredit)
 }else if(t==='reach'){
  if(d.network||prefs.engine==='street')osm();
  else if(d.status==='Live'||prefs.engine==='live'){
   add(ttLink,'TravelTime isochrones');add(ttCredit,'Location data analysis provided by TravelTime')
  }
 }
 return refs
}
function referenceLinks(t){
 return [...layerReferences(t)].map(([url,label])=>ref(escapeHTML(url),escapeHTML(label))).join(' · ')
}
function summaryReferences(activeLayers){
 const seen=new Set(),lines=[];
 for(const t of activeLayers){
  const c=config[t];
  lines.push('','• '+c.label,'  '+sourceInfo(t),'  '+c.gap);
  if(sharedDates[t])lines.push('  Shared reference (ISO, Z = UTC) '+sharedDates[t]);
  for(const [url,label] of layerReferences(t)){
   if(!seen.has(url)){lines.push('  '+label+' · '+url);seen.add(url)}
  }
 }
 return lines
}
