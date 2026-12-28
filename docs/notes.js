const productParagraphs=[
 "“Can I see these three homes on Tuesday after work?” Asking about each home separately leaves a renter to piece together the answers, if they come. In an App Store review on 15 April 2026, one HouseSigma renter reported sending about eight requests, hearing nothing and losing at least four places. That account shows what a missed reply can cost. It doesn't tell us how often it happens.",
 "Viewing Trip lets a renter choose one to four active rentals and describe when they’re free. For a single home, it proposes a 20-minute visit. For multiple homes, it checks whether the visits fit on foot, by bike or by car. The demo puts the plan, questions and the renter’s original wording in one request. Suggested hours stay flexible unless the renter sets firm limits. In the Agent view, an agent can see how long ago a request arrived, claim it, review the plan, then edit and approve a reply drafted by simulated SigmaAI. The renter can see the first reply and which visits still need confirmation. I’d measure time to first agent action, the share of renters who receive a reply and how many visits get confirmed. The listings and handoff are simulated."
];
function about(){
 modal.className='';
 dialog('Viewing trip',productParagraphs.map(p=>'<p>'+escapeHTML(p)+'</p>').join('')+`
 <p class="independent">Independent candidate prototype. Not affiliated with HouseSigma.</p>
 <h3>Try both roles</h3>
 <p class="helpRoles">As a renter, add rentals to a viewing trip, choose a time and select No for an existing agent to try the handoff. Switch to Agent to review the request, or try a fictional example in the queue. After approving a reply, simulate confirmation of the visit times. Switch back to Renter to check the same request.</p>
 <h3>What this prototype doesn't do</h3>
 <ul>
 <li>It does not send a request or book a showing.</li>
 <li>A first reply cannot confirm a visit. Each stop needs its own listing-agent confirmation, simulated here.</li>
 <li>It does not answer a pet, parking, or access question.</li>
 <li>It does not use real listings, real people, or a live lead system.</li>
 <li>It offers no transit routing or live traffic.</li>
 </ul>
 <h3>Data notices</h3>
 <ul>
 <li>Every home, person, price, and photo is invented. Photos are labelled AI images.</li>
 <li>SigmaAI here is simulated. It does not call a model.</li>
 <li>Walk, Bike and Drive times are estimates. Drive includes 5 minutes to park at each home. Mock times are examples.</li>
 <li>Each trip in a split needs a separate request. Choosing your own agent skips the local team queue.</li>
 <li>Request age is time since submission on the demo clock. Claiming or replying changes status separately.</li>
 <li>This browser can remember drafts, requests and replies across tabs on this site until Reset demo. Use fictional details only. Nothing syncs to other devices.</li>
 <li>Nearby layers can check public map data for Midtown Toronto.</li>
 </ul>
 <div class="row spaced">${btn('research','Evidence','outline')}${btn('sources','Map sources','outline')}</div>`);
 modal.dataset.view='about'
}
const arcBase='https://gis.toronto.ca/arcgis/rest/services/';
function sources(){
 let last=modal.open&&modal.dataset.view==='sources'?modal.scrollTop:0;
 const shown=typeof keys==='undefined'?[]:keys.filter(t=>t!=='park'&&(typeof shownLayers==='undefined'||shownLayers.includes(t)));
 const cards=shown.map(t=>'<article><h3>'+escapeHTML(config[t].label)+'</h3><p>'+(typeof statusBadge==='function'?statusBadge(t):'')+'</p></article>').join('');
 modal.className='';
 dialog('Map sources',`<div class="sources">
 <p>Live means a recent check. Snapshot is a saved copy. Mock and Simulated are examples. Stale needs another look.</p>
 ${document.documentElement.dataset.localDrive?'<p class="info">Offline copy. Public refresh is off.</p>':btn('refresh','Refresh public sources','outline')}
 ${cards}
 <article><h3>Streets</h3><p>${ref('https://openfreemap.org/','OpenFreeMap')} · © ${ref('https://openmaptiles.org/','OpenMapTiles')} · © ${ref(osmLink,'OpenStreetMap contributors')}. Tiles dated 14 Dec 2026. Street data is under ${ref('https://opendatacommons.org/licenses/odbl/1-0/','ODbL 1.0')}.</p>${btn('download','Save map data','link')}</article>
 <p>Every listing and photo was made for this demo. ${ref('./privacy.html','Privacy and terms')}</p></div>`);
 modal.dataset.view='sources';modal.scrollTop=last
}
function research(){
 modal.className='';
 dialog('Evidence',`<p class="sub">These self-selected reviews illustrate individual experiences. This small sample cannot establish how often requests go unanswered. No real staffing or response data was tested.</p>
 <p>The Agent view uses a simulated clock to show time since submission. To evaluate the idea, measure first agent action, replies and confirmed visits separately. The demo provides no performance results.</p>
 <ul>
 <li>Eight reviews in the App Store and Google Play sample described missing agent replies. In one ${ref('https://itunes.apple.com/ca/rss/customerreviews/page=1/id=1255490256/sortby=mostrecent/json','App Store review')} on 15 April 2026, a renter reported sending about eight requests, hearing nothing and losing at least four places.</li>
 <li>${ref('https://www.trustpilot.com/review/housesigma.com?stars=1&stars=2&stars=3','Trustpilot, low stars')}: most of the 17 reviews are about brokerage service, agent replies, or rentals.</li>
 <li>${ref('https://www.urbanation.ca/news/rental-recovery-begins-gtha-vacancy-and-incentives-fall','Urbanation, Q3 2026')}: Toronto condo listings fell 25% to 0.7 months of supply.</li>
 <li>${ref('https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256','HouseSigma on the App Store')}: more than 2 million users.</li>
 <li>HouseSigma's site: tours are where the brokerage gains clients, and Premium data is free for clients who book a tour. Request volume and reply times are not published.</li>
 <li>${ref('https://www.ontario.ca/laws/statute/06r17','Residential Tenancies Act s. 26(3)')}: the 8 am to 8 pm showing line. Not legal advice.</li>
 </ul>`);
 modal.dataset.view='research'
}
