# Round 2 concepts: Lab A, delight and clarity

Lab slug: `lab-a-delight-clarity`. Written 17 December 2026, about 11:22 PM to 12:05 AM Toronto time.

**Lens:** a consumer product designer. Every concept is tested against one moment: the person says "oh, now I get it." HouseSigma's users are data-hungry, skeptical of estimates, and often comparing homes with a partner on a phone at night.

**Inputs:** `research/00-brief.md`, `research/01-dossier.md`, all round-1 files, and `ideas/grok-top-3.md`. I pulled the coordinator's 11:25 PM update (past listings keep room tables that can disagree). The HouseSigma visitor teardown, the English user-voice report, the dossier update and the judge calibration memo landed at about 11:45 PM; I folded them in before committing, crediting round-1 seeds that resemble my concepts. I did not read the other labs' round-2 files. New web checks, all read 17 Dec 2026 (Toronto): Toronto development-applications open data, and three 2026 condo-fee sources. No sign-ins, no forms, no contact.

**Citation shorthand:** *coordinator* = `research/round1/coordinator-signed-in-findings.md`; *agent report* = `agent-and-brokerage.md`; *asia* = `asia-and-chinese-voice.md`; *canadian* = `canadian-competitors.md`; *global* = `global-competitors.md`; *voice* = `english-user-voice.md`; *teardown* = `housesigma-teardown.md`; *judge memo* = `research/round3/judge-calibration.md`; *step-1* = `ideas/grok-top-3.md`. Original links are inline. "Mock" marks invented demo values. "Inference" marks my reading.

**Score order (brief §6):** AI fluency · Depth · Judgment · Scope · Uncertainty · (a) low risk of already-considered-and-dropped · (b) easier lives · (c) existing surface · (d) brokerage panel appeal · (e) visual wow · (f) builder's idea. Total out of 55.

## Five rules I held every concept to

1. **Answer in the user's units, not the database's.** Your bedroom, your shortlist, your partner, your price, not "3.17 × 3.3 m".
2. **One picture first, evidence one tap down.**
3. **Direct manipulation over forms.** Drag, scrub, toggle, reveal.
4. **Honest empty states.** A blank says why it is blank and what would fill it.
5. **Delight must raise trust.** Each flourish doubles as an honesty device: a soft wall where sources disagree, a claim that greys out without evidence, a band that dissolves when data is thin.

## The ten at a glance

| # | Concept | HouseSigma surface | Inside a known cluster? |
|---|---|---|---|
| 1 | Your Place, Overlaid | Listing → Rooms tab; My Home (Claim Your Home) | **Yes, room fit.** Twist: the ruler is your own home, imported from HouseSigma's history |
| 2 | Is This Room Real? | Listing photo gallery; HouseSigma listing-agent upload | **Counted as inside:** the judge memo groups photo truth with room fit. Twist: labels only from evidence, never a detector, plus a pre-publish check |
| 3 | Show Me | SigmaAI chips and side panel on a listing | No |
| 4 | Sentence to Shapes | Map Search with "Ask SigmaAI anything" | No |
| 5 | It's a Match | Watched → shareable watchlist | No (household disagreement) |
| 6 | The Fee Line | Key Facts maintenance row + Listing History | No (same-building data like step-1 Grok-1, different question) |
| 7 | Estimate, Blindfolded | Home Value (SigmaEstimate) + Comparables | No (goes beyond step-1 Grok-2) |
| 8 | The Filter Cliff | My Home and the Sell page | No |
| 9 | Whose Map Matches Yours | Agent directory; "Tour with HouseSigma Agent" form | No |
| 10 | Skyline 2030 | Listing mini-map + pre-construction projects | **Adjacent to unit light; counted as inside.** Twist: the obstruction that doesn't exist yet |

Seven of ten sit outside the five known clusters (the brief requires at least four).

---

## 1. Your Place, Overlaid

**Pitch:** Every listing's rooms drawn over the rooms you live in now, imported from your own home's past HouseSigma listing.

**The moment:** At night, a partner asks "is the bedroom bigger than ours?" Listing → Rooms tab.

**Evidence:** Size and fit is the dossier's #1 problem: ranges too vague to know whether a table fits ([25 May 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1tne77m/why_is_the_sqfootage_in_the_listings_so_vague/)); "1+1" sold as two bedrooms ([22 Mar 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1s10yhh/buyers_beware_realtors_continue_to_post_11_as_2/)); exact square footage never reaches public sites (PropTx). Past listings' room tables disagree: [532 – 90 Stadium](https://housesigma.com/on/toronto-real-estate/532-90-stadium-rd/home/ZNkKJ3JepVN7d4V6/) has "Master 3.80 × 3.30 m" (2018) vs "Primary Bedroom 3.17 × 3.3 m" (2026), and 3.17 is Bedroom 2's width. Claim Your Home shipped 16 Jul 2026, promising "personalized insights" ([App Store](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256)). All *coordinator*. On a HouseSigma listing thread, units felt 10–20% smaller in person ([26 Feb 2026](https://www.reddit.com/r/HouseSigmaBlunders/comments/1rfjmhm/misleading_photos_223_12_borden_street/); *voice*).

**What exists:** The Rooms tab is text; Redesign restyles photos, not scale. Homes.com ("will my king bed fit?" in Matterport, Feb 2026), IKEA Kreativ and Plintus need a capture, scan or plan (*global*); none uses a reference the buyer knows by heart. **Twist vs the dossier's fit test:** the ruler is your own home, and "the source isn't good enough" comes from the listing's own past listings.

**Already thought of?** To-scale rooms, probably. This version, unlikely: it needs Claim Your Home (five months old) and past-listing room tables, which only HouseSigma shows publicly.

**Who gains:** User: size in units they feel. Agent: precise measurement questions and, with consent, owner-buyers. Ops metric: viewing requests from claimed-home owners, the pipeline for the sell-then-buy bundle (1% over $699,995 if buying within six months; [sell page, 6 Mar 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)).

**The wow:** Your bedroom drops onto theirs as a dashed ghost; their wall is a soft band from 3.17 to 3.80 m, and yours lands inside it.

**4-hour prototype:** (1) import sheet with one duplicate room to confirm; (2) to-scale tiles with ghosts; (3) room detail with the band and "Ask at viewing"; (4) size bar: listed range vs rooms sum vs yours; (5) prefilled Schedule Viewing message. AI in the build: an LLM matches room names across eras ("Master" ↔ "Primary Bedroom") with confidence; AI writes the SVG renderer. **Not built:** floor plans, layout guessing, furniture, AR.

**Uncertainty and edge cases:**
- Listings disagree → banded wall, both sources dated, "measure at viewing".
- Room listed twice ("Combined w/Living") → merged tile, "counted once".
- No matching room (den) → no ghost; nearest room plus a queen-bed outline.
- No past room table, or a renter → "add three rooms" or "use a place you know".
- Rectangles only → caption "rooms side by side, not a floor plan".
- Listing has no room rows (common on leases) → sketch withheld: "no room sizes here; 2 past listings of this unit have them".
- BC rows behind a board agreement → show the gate, not a blank.

**Data needed:** current and past room tables (has), claimed address (has), owner-status consent (new).

**Self-score:** 4 · 5 · 5 · 5 · 5 · 4 · 5 · 5 · 5 · 5 · 5 = **53/55**

**Biggest risk:** Few claimed homes have a past listing with rooms; the fallback must still feel like magic.

---

## 2. Is This Room Real?

**Pitch:** A slider on a staged photo fades to the same room photographed empty, labels what was added, and states the room's listed size.

**The moment:** The first swipe through the gallery; the hero photo.

**Evidence:** RECO (22 Oct and 4 Dec 2026) says staged and AI-altered images must leave "no doubt" about what is real ([guidance](https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-guidance-use-of-artificial-intelligence/); [December](https://www.reco.on.ca/news/for-the-record-december-2026/)); labels are hard to spot ([Money.ca, 28 Nov 2026](https://money.ca/real-estate/ai-edited-home-listings-canada-ontario-disclosure)); scale is the top complaint ([Cottage Life, 16 Dec 2026](https://cottagelife.com/realestate/real-estate-council-of-ontario-stepping-in-to-put-better-safeguards-on-ai-generated-photos-of-property-listings/)). [806 – 90 Stadium](https://housesigma.com/on/toronto-real-estate/806-90-stadium-rd/home/dXawjy4l6JmyrR18/?id_listing=5VXv3l5a5dVYj2q8): furnished hero, 43 empty photos, no label (all *coordinator*; staging inferred). Six 2026 Reddit threads (374 points, three on HouseSigma listings) object to altered photos; one asks for a switch to see "the real home" ([27 Feb 2026](https://www.reddit.com/r/RealEstateCanada/comments/1rg5v2j/realtorca_and_virtually_stagedai_altered_photos/); *voice*).

**What exists:** Zillow's staging swipe and Matterport Defurnish create or remove staging; Idealista mandates AI photo labels (Aug 2026) (*global*). HouseSigma's Redesign alters photos; its web gallery has no room labels (*teardown*). Closest: the voice report's "Real Photo Mode" seed (real-only toggle, earlier-listing pairs, true-size furniture; *voice*). **My twist:** no detector, no furniture. A "Staged" chip appears only from evidence (disclosure, or the same room photographed empty in this or an earlier listing), and that evidence powers a pre-publish check for HouseSigma's own listing agents.

**Already thought of?** Possibly, given 2026's complaints and RECO's two-month-old guidance. The likely blocker is falsely accusing other brokerages' photos; evidence-only pairing and neutral words ("this room, photographed empty") remove it.

**Who gains:** User: trust in three seconds. HouseSigma listing agents: a pre-publish check that catches an unlabelled staged hero. Ops metric: share of HouseSigma listings published with a compliant label (an error rate).

**The wow:** Drag the slider; the sofa dissolves into the empty room and a caption snaps in: "Living room, listed 5.23 × 4.75 m. Staged furniture is illustrative."

**4-hour prototype:** (1) gallery with a "Staged" chip; (2) before/after slider on the matched empty photo (this listing or the 2021 one); (3) caption from the Rooms row; (4) listing-agent upload screen flagging the unlabelled hero; (5) a Redesign output labelled "restyled by you". AI in the build: an image model makes the mock staged/empty pairs; embeddings do the pairing. **Not built:** a production detector, perspective-correct scale overlays.

**Uncertainty and edge cases:**
- No empty twin → "No unstaged photo of this room in this listing." Never synthesize one.
- Low match confidence → slider disabled: "these may be different rooms".
- Real new furniture, not staging → no empty twin, so no label; nothing is inferred from one photo alone.
- Agent disputes a flag → agent confirms "real furniture"; dated stamp clears it.
- Earlier photo taken down for owner privacy → never restored; pairs use only photos still public.

**Data needed:** photos and room rows (has), image matching (buildable), agent upload flow (internal).

**Self-score:** 5 · 5 · 4 · 4 · 5 · 4 · 4 · 5 · 5 · 5 · 4 = **50/55**

**Biggest risk:** A wrong "staged" label harms a seller. Abstain by default.

---

## 3. Show Me

**Pitch:** Each sentence of SigmaAI's listing answer becomes a card; tap it and the exact rows, fields or photos behind it light up. Claims with no evidence on the page grey out.

**The moment:** Right after tapping "What should I watch out for?" on a listing.

**Evidence:** SigmaAI's watch-out answer was excellent but very long (on/off listing pattern, unsupported price, parking mismatch, identical kitchen and dining sizes, basement, precipitation risk); search showed raw reasoning and took 44 seconds (*coordinator*). SigmaAI has no public user reaction yet, and users fault AI summaries that missed a co-op or seniors community (App Store, 2 Sep 2025; *voice*). On Victor Chen's 1 Dec 2026 post, a commenter (not Victor; *judge memo*) suggests counting chats that end in an action ([LinkedIn](https://www.linkedin.com/posts/victorchenli_three-months-into-my-role-at-housesigma-activity-7533652160199405568-mGdB)).

**What exists:** SigmaAI chips and side panel. Ask Rightmove chips (Jul 2026) and Ask Redfin (15 Dec 2026) answer in text (*global*). Chat citations link out; none points at the listing's own interface. The voice report's claim-tracker seed works on listing remarks (*voice*); this anchors SigmaAI's own answer.

**Already thought of?** Answer formatting is surely being iterated. New here is the contract: a card appears only if it points at page data; anything else is labelled opinion.

**Who gains:** User: read in ten seconds, verify in one tap. Agent: questions arrive with evidence. Ops metric: share of SigmaAI listing answers followed by an action (save, question, viewing request), not engagement.

**The wow:** Tap "Kitchen and dining listed with the same size". The page scrolls, both Rooms rows glow, a bracket joins them: "same 7.09 × 5.29 m; probably one space counted twice" (the 745 Marksbury Rd pattern, *coordinator*).

**4-hour prototype:** (1) five claim cards with severity; (2) tap → scroll and glow across Rooms, Listing History, Key Facts, Comparables; (3) an unanchored claim collapses to "opinion: no data on this page"; (4) "Ask at viewing" gathers cards into the Schedule Viewing message. AI in the build: one LLM call with a JSON schema requiring an anchor ID per claim, validated against the page. **Not built:** chat history, voice, new analyses.

**Uncertainty and edge cases:**
- Evidence behind sign-in → the gate glows: "sign in to see the evidence".
- Anchors disagree (remarks vs parking field) → both glow: "the listing contradicts itself".
- Data changed since the answer → "updated since; refresh".
- Invalid anchor → card dropped; footer: "1 unsupported claim hidden".

**Data needed:** fields with stable IDs (has), SigmaAI answers (has), a structured-output step (small, new).

**Self-score:** 5 · 5 · 4 · 5 · 5 · 3 · 4 · 5 · 4 · 4 · 5 = **49/55**

**Biggest risk:** HouseSigma ships citations first, making this a styling detail.

---

## 4. Sentence to Shapes

**Pitch:** When SigmaAI turns a sentence into a search, draw its interpretation on the map as shapes and chips you can drag, with live counts of what each rule removes.

**The moment:** Typing into "Ask SigmaAI anything" on Map Search.

**Evidence:** "2-bed condo under 750k in Liberty Village Toronto" took 44 seconds, showed raw reasoning (briefly about "Niagara Falls"), returned two listings and said Liberty Village isn't searchable; the match card assumed a first-time buyer. Map filters have no exposure, floor or commute (*coordinator*). Signed out, a similar sentence in the web header returns three "not found" lines (*teardown*). Blank fields silently drop out of numeric filters, and a fee $1 over the cap hides a unit ([r/TorontoRealEstate, 9 Mar 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1rpbrjg/sharing_my_toronto_real_estate_spreadsheet/); *voice*).

**What exists:** HouseSigma natural-language search; Redfin conversational search (Nov 2025); OnTheMarket deal-breaker keywords (*global*); PadMapper's histogram that explains a filter (*canadian*). None shows the interpretation as geometry you can edit.

**Already thought of?** Chips after a natural-language search are common. New: fuzzy words become visible shapes ("near transit" = halos you resize), and every rule shows its cost.

**Who gains:** User: no 44-second re-asks; sees why results are few. Agent: a search with explicit criteria. Ops metric: share of natural-language searches ending in a saved search or watched home.

**The wow:** A dashed polygon labelled "my guess at Liberty Village" appears, subway halos bloom, a strip reads "south-facing removes 11 of 13" (mock). Drag the polygon; counts tick live.

**4-hour prototype:** (1) sentence → chips and shapes; (2) drag a shape, counts update instantly (client-side filter of mock listings); (3) exclusion strip with one-tap relax; (4) zero-results state. AI in the build: one LLM call returns filter JSON plus GeoJSON guesses; everything after is instant. **Not built:** geocoding, transit data, ranking.

**Uncertainty and edge cases:**
- Unofficial place name → dashed "my guess" shape: "Is this what you mean?"
- Unmappable word ("good vibes") → chip "can't map this", offered as a keyword.
- Hard rule vs soft wish → solid vs dashed; soft wishes re-rank instead of filter.
- Exposure missing → counted as "unknown", never silently excluded.
- Zero results → near misses, each with the rule that removed it.

**Data needed:** listings and filters (has), TRREB community polygons (has), station points (open data), parser (has).

**Self-score:** 5 · 5 · 4 · 4 · 5 · 3 · 4 · 5 · 3 · 5 · 5 = **48/55**

**Biggest risk:** Search is HouseSigma's most actively built AI surface; editable chips may ship first.

---

## 5. It's a Match

**Pitch:** Two partners vote privately on the shared shortlist, then reveal together; each disagreement collapses to the one fact that would settle it.

**The moment:** Late evening, two phones, a shared watchlist of six to ten homes.

**Evidence:** Photos, memos and a spreadsheet made no sense two weeks later ([r/FirstTimeHomeBuyer, 27 Apr 2026](https://www.reddit.com/r/FirstTimeHomeBuyer/comments/1swoxrs/house_tracking_suggestions/)); a buyer built Realty-Tour.ca after 50+ showings ([11 Mar 2026](https://www.reddit.com/r/RealEstateCanada/comments/1rrag6f/i_visited_50_houses_and_couldnt_remember_which/)) (*coordinator*). No sampled product separates a hard veto, a preference and an unresolved fact (*canadian* §3). A couple's weighted spreadsheet has each partner score separately before combining ([r/homeowners, 22 Aug 2023](https://www.reddit.com/r/homeowners/comments/15yaayw/how_did_you_compare_houses_when_you_were_deep_in/); *voice*): private-first scoring is already the workaround.

**What exists:** HouseSigma shareable watchlists, notes, toured and not-interested marks (brief). Compass Collections share boards; Wahi Together ended with Wahi's portal in Nov 2026 (*agent report*). All are shared by default, so one partner's opinion anchors the other's. The closest idea is the voice report's couples seed (two-column swiping, agreement grid; *voice*); my twist is private-first votes and the single deciding fact.

**Already thought of?** Co-shopping, likely; live collaboration gets noisy. Private votes with one reveal avoid the noise and the anchoring.

**Who gains:** User: a fair, fast way to agree. Agent: one request carrying both decision-makers and a ranked list. Ops metric: viewings per accepted offer (fewer homes vetoed at the door).

**The wow:** Tap "Reveal". Cards fly into three piles: Both yes, Talk, Veto.

**4-hour prototype:** (1) split screen of two phones, each swiping keep, maybe or veto with reason chips; (2) reveal animation; (3) a Talk card with the deciding fact (den 2.33 × 2.15 m: a desk yes, a guest bed no); (4) "book the both-yes homes", prefilled with both names. AI in the build: an LLM maps reason chips ("too small", "fees") to the listing fields that answer them. **Not built:** accounts, sync, chat.

**Uncertainty and edge cases:**
- One partner unfinished → reveal locked: "waiting on Sam, 4 of 7 rated".
- No data can settle it (noise, feel) → "only a visit settles this", added as a viewing question.
- Private veto reason → partner sees "vetoed", not the note.
- Home sold or repriced since the vote → card greys with the change; re-vote prompt.

**Data needed:** shareable watchlist (has), room and fee fields (has), two-person vote state (small, new).

**Self-score:** 3 · 4 · 4 · 4 · 4 · 4 · 5 · 5 · 4 · 5 · 5 = **47/55**

**Biggest risk:** Couples may prefer just talking; one use per household.

---

## 6. The Fee Line

**Pitch:** Every past listing in the building becomes a point on a fee history, so a buyer sees where this unit's maintenance fee has been heading and what it used to include.

**The moment:** Key Facts, beside "Maintenance · Included Utility: Water, Heat, Building Insurance".

**Evidence:** Ontario condo fees rose 4.2% on average in 2025; reserve-fund contributions rose 11.5%, a third straight double-digit year ([CCI Toronto, 22 Jun 2026](https://cci.ca/resource-centre/view/2340)). Median fee per square foot on newly listed GTA condos rose about 24% from 2021 to 2026, and its author says it is not a same-building index ([valery.ca, 21 Nov 2026](https://valery.ca/research/gta-condo-fees-2026/)). A buying guide names the year-over-year trend as the diagnostic ([CondoGo, 2 Jun 2026](https://condogo.ca/guides/buying/toronto-condo-maintenance-fees)). All read 17 Dec 2026. A buyer found a reserve fund at 40% of its study in a 22-year-old building ([r/RealEstateCanada, 24 Jun 2026](https://www.reddit.com/r/RealEstateCanada/comments/1ueqcad/condo_special_assessments_how_do_you_actually/); *voice*). A HouseSigma user asked for cost that knows whether water is included ([r/HouseSigma, 26 Jan 2022](https://www.reddit.com/r/HouseSigma/comments/sd7tm8/feature_request_for_the_app/); *step-1*).

**What exists:** HouseSigma shows the fee and Included Utility (*coordinator*); Strata separates inclusions; Condos.ca shows fee per square foot (*canadian*). Nobody publishes a same-building fee trajectory, yet HouseSigma holds 17–23 years of per-unit listings that each recorded a fee.

**Already thought of?** Unlikely; the fee is a static field. A steep line could slow a sale, so the design shows evidence and the Ontario average, never a verdict.

**Who gains:** User: the reserve-fund question before the offer. Agent: fewer surprises at status-certificate review. Ops metric: share of condo viewing requests carrying a fee question; later, conditional deals that fail at status-certificate review.

**The wow:** Grey lines for every unit ever listed ($/sq ft/month, mock), this unit in blue; a marker drops at 2021, "Heat no longer included", and the line kinks.

**4-hour prototype:** (1) fee row with a sparkline; (2) expanded chart with unit lines, building median, inclusion markers; (3) yearly growth beside Ontario's 4.2%; (4) thin-data state; (5) "ask about the reserve fund" chip. AI in the build: extract inclusions from remarks into flags. **Not built:** status-certificate reader, forecasts.

**Uncertainty and edge cases:**
- Fee is a snapshot at listing time → points dated by listing, with a note.
- Size is a range → $/sq ft drawn as a bar, not a dot.
- Inclusions changed → marker; growth shown with and without the change.
- Under four points in five years → "too few for a trend", dots only.
- Typo outlier ($73.40) → flagged, excluded, still visible.

**Data needed:** past fees and inclusions per unit, building key, remarks (all has).

**Self-score:** 3 · 5 · 4 · 5 · 5 · 4 · 4 · 5 · 4 · 4 · 4 = **47/55**

**Biggest risk:** Smaller buildings won't have enough listings for a line.

---

## 7. Estimate, Blindfolded

**Pitch:** Open SigmaEstimate into the comps behind it, and let the user hide the asking price to see how much the estimate leans on it.

**The moment:** Home Value, right after reading estimate vs ask.

**Evidence:** Users say SigmaEstimate tracks the ask (Reddit Jun and Aug 2025; Google Play 27 Nov 2026); HouseSigma said in 2019 the ask is one input; the FAQ calls it a starting point; some estimates are blanked as "questionable" (*step-1*, links there). A Chinese-language realtor guide warns it misses light, view and noise ([hanhomesoldrealty, 25 Nov 2026](https://hanhomesoldrealty.com/toronto-home-buying-research-tools/); *asia*). A 2-bed's sold comps opened with 1-beds 1.0–1.4 km away (*coordinator*).

**What exists:** Zoopla lets owners tune an estimate by picking comps (Jun 2026); Strata says when sales are too few (*global*, *canadian*). Nobody shows the asking price's pull. Beyond step-1 Grok-2, which sorts search by likely price, this opens the estimate itself.

**Already thought of?** Likely considered and avoided: a lower "blind" figure on a HouseSigma listing could upset its seller. Mitigation: a band and the comps, never a "true price".

**Who gains:** User: an estimate they can audit. Agent: the comp set is a CMA starter. Ops metric: agent minutes per buyer CMA; "estimate is wrong" support contacts.

**The wow:** Flip "Hide the asking price". The band slides; the comp dots don't move.

**4-hour prototype:** (1) beeswarm of comps, same-building haloed; (2) band drawn from comps; (3) blindfold toggle; (4) drag a comp out, band recomputes; (5) thin-data state. AI in the build: a one-line rationale per comp. **Not built:** a real model.

**Uncertainty and edge cases:**
- Under three firm comps → band dissolves: "we can't estimate this one"; dots stay.
- Conditional sales → hollow dots, outside the band.
- Prices behind sign-in → dots without prices until sign-in.
- A $1 teaser ask → treated as no ask.
- Blind and sighted within noise → "the ask barely moves this estimate".

**Data needed:** the model's comps (has), an ask-free model run (new compute).

**Self-score:** 3 · 5 · 5 · 4 · 5 · 3 · 4 · 5 · 3 · 4 · 4 = **45/55**

**Biggest risk:** Leadership may refuse a feature that can undercut its own listings.

---

## 8. The Filter Cliff

**Pitch:** Show an owner how many HouseSigma searchers would see their home at each price, so the round-number cliffs in buyers' filters become visible.

**The moment:** My Home after claiming, or the Sell page.

**Evidence:** Buyers set round caps: Google Play reviewers describe caps under $1 million and under $650,000 (10 and 27 Apr 2026; *step-1*). GTA sales fell 9.9% year over year in November with 22,396 active listings ([TRREB, 3 Dec 2026](https://trreb.ca/wp-content/files/market-stats/market-watch/mw2611.pdf)). My Home's empty state promises insights (*coordinator*). The seller form asks only name, phone, email and address ([Sell](https://housesigma.com/user/sell); *agent report*).

**What exists:** Zoopla MyHome shows buyer demand at three price points (Aug 2025); Realtor.com added Buyer Demand Signals (Jun 2026) (*global*). HouseSigma already estimates how many buyers likely toured a listing ([blog, 24 Sep 2025](https://housesigma.com/blog-en/from-clicks-to-footsteps-new-housesigma-tool-gauges-buyer-competition-on-listings/); *judge memo*). None draws the cliff in buyers' filters.

**Already thought of?** Possibly on the My Home roadmap. Difference: built on HouseSigma's own saved filters, with a privacy floor.

**Who gains:** User: realistic pricing before an agent visit. Agent: a seller lead with a target price and timeline. Ops metric: seller consultations booked from My Home, and the share with price and timeline filled.

**The wow:** Drag the price from $1.05M to $999K; a crowd of dots pours across the $1M line (mock counts).

**4-hour prototype:** (1) dot field of matching saved searches; (2) price slider with cliff markers; (3) "what else changes" (beds, type); (4) prefilled "talk pricing" request. **Not built:** real counts, valuation.

**Uncertainty and edge cases:**
- Under 20 matching searchers → no number: "too few to show".
- Stale saved searches (no visit in 90 days, an assumption) → excluded, and said so.
- Filter isn't intent → copy says "people whose filters include your home", never "buyers".
- Missing home facts (beds) → owner confirms before anything is counted.

**Data needed:** saved filters and alerts (has), claimed-home facts (has).

**Self-score:** 3 · 5 · 4 · 5 · 5 · 3 · 3 · 5 · 5 · 4 · 4 = **46/55**

**Biggest risk:** The optics of using buyers' saved searches to court sellers.

---

## 9. Whose Map Matches Yours

**Pitch:** Before a viewing request, lay the user's shortlist over each available agent's sold-and-toured map, so the matched agent arrives with a visible reason.

**The moment:** Tapping "Tour with HouseSigma Agent", or opening the agent directory with a watchlist.

**Evidence:** 187 Ontario agents; filters only by area, language and price; default ranking unexplained; Mandarin 4, Cantonese 2; profiles already map "homes sold / homes toured" ([directory](https://housesigma.com/on/agents/); *agent report*). Users believe the next agent in line gets the lead ([Reddit, 27 Aug 2025](https://www.reddit.com/r/TorontoRealEstate/comments/1n1oglf/any_thought_on_this_unit_and_the_price_also_is_it/)); ghosting (24 Apr 2025); the complaint form asks whether to assign another agent (*agent report*). Lead assignment is in the AI Builder, Operations scope ([posting](https://team.housesigma.com/job_posting/ai-builder-operations/)). Silent viewing requests are the top HouseSigma-specific pain of 2025–26, and users often don't realise the button reaches a HouseSigma agent, not the listing agent (*voice*; dossier update).

**What exists:** listing pages already show an agent-proof map ("178 Transactions in Waterfront Communities C1 by HouseSigma Agents") and top local agents (*teardown*); directory and profile maps; Wahi's matching (gone); round-1 "Agent Match Studio" matches on profile fields (*agent report*). This matches on the geography of the user's own shortlist and says who will take this request.

**Already thought of?** Routing exists internally (rules unknown), and open choice can upset agent fairness. So the brokerage proposes three from a capacity-approved pool; the map only explains.

**Who gains:** User: an agent who knows these blocks. Agent: leads in their territory. Ops metric: reassignment rate within 14 days of first contact.

**The wow:** Shortlist pins drop; three agents' heat maps fade in; one lights up over the same blocks: "sold 4 in this building" (mock).

**4-hour prototype:** (1) shortlist pins; (2) three agent cards with heat overlays and an overlap score; (3) "why matched" strip; (4) capacity state; (5) handoff to the existing form. **Not built:** a routing engine.

**Uncertainty and edge cases:**
- New agent (under five sales) → "matched by language and area", no heat.
- Agent at capacity → greyed: "full this week".
- Scarce language → honest: "2 Cantonese-speaking agents in Ontario".
- VOW-gated sold addresses → heat only until sign-in.
- "Homes toured" undefined → labelled "as recorded by the agent".

**Data needed:** agent sold and toured locations (has), capacity (internal), shortlist (has).

**Self-score:** 3 · 5 · 4 · 4 · 5 · 3 · 4 · 5 · 5 · 4 · 4 = **46/55**

**Biggest risk:** Ops may not want routing or capacity visible to clients.

---

## 10. Skyline 2030

**Pitch:** On a condo listing, drag a year slider and watch planned towers rise around the building, clipping the unit's view cone.

**The moment:** Key Facts "Exposure: West" → the listing mini-map.

**Evidence:** Chinese-language guides ask whether a future tower will block the view ([mingrenrealty, 21 Nov 2026](https://www.mingrenrealty.ca/zh/toronto-condo-floor-orientation-guide/); *asia*). What's south of the window matters more than the compass word ([r/TorontoRenting, 19 Aug 2025](https://www.reddit.com/r/TorontoRenting/comments/1mup8da/south_or_north_facing_windows/); *coordinator*). Toronto publishes development applications since 2008 as open data ([portal](https://open.toronto.ca/dataset/development-applications/); a mirror reports a 16 Dec 2026 refresh with 26,779 rows, [CanQuery](https://canquery.com/resources/ckan-toronto-open-data-resource-8907d8ed-c515-4ce9-b674-9f8c6eefcf0d); the portal snippet showed a "Retired" label, so verify). HouseSigma lists pre-construction projects and shows City permits on listings (brief; *coordinator*).

**What exists:** Redfin Sunscore models today's buildings; Precondo has a 3D pre-con skyline; the canadian "Stack & Sky" seed mentions a hypothetical obstruction (*global*, *canadian*). None ties a resale unit's exposure to the tower pipeline over time. **Twist vs the light cluster:** permanence, not today's sun.

**Already thought of?** Unlikely; the data looks like planning, not real estate. Risk: alarming sellers.

**Who gains:** User: avoids a view with an expiry date. Agent: answers "what's going up?" in one screen. Ops metric: pre-construction inquiries started from resale listings.

**The wow:** Slide 2026 → 2030; three towers extrude and the blue view cone greys where one lands.

**4-hour prototype:** (1) MapLibre 3D mini-map (HouseSigma already uses MapLibre); (2) exposure cone from "West"; (3) year slider with status legend; (4) tower card with status, height, source. AI in the build: an LLM extracts storeys and status from application descriptions. **Not built:** shadows, rendered views.

**Uncertainty and edge cases:**
- Application, approval and construction differ → opacity by status.
- Height unknown → hatched outline.
- Window position unknown, and Exposure is sometimes wrong (a buyer estimates about 10% of the time; *voice*) → wide cone labelled "per listing, unverified".
- Outside Toronto → "no development data here yet".
- No timeline → ghost tower, "date unknown".

**Data needed:** applications (open), pre-con projects (has), footprints (OpenStreetMap), exposure (has).

**Self-score:** 4 · 4 · 3 · 3 · 5 · 4 · 3 · 4 · 3 · 5 · 5 = **43/55**

**Biggest risk:** 3D in four hours, and a weak link to agent hours.

---

## Top 3, ranked

**1. Your Place, Overlaid (53).** It answers the best-evidenced problem, size and fit, in the user's own units, using data only HouseSigma shows publicly: past listings' room tables. It turns that data's flaw (3.17 m in 2026, 3.80 m in 2018) into the trust moment instead of hiding it. It gives Claim Your Home a reason to open and, with consent, surfaces the brokerage's most valuable lead: an owner who has to sell to buy.

**2. Is This Room Real? (50).** Altered photos are the fastest-growing complaint of 2026 (*voice*), RECO's guidance is weeks old, HouseSigma has a live unlabelled staged hero, and the slider needs no explanation. It overlaps the voice report's Real Photo Mode; what it adds is evidence-only labels (nothing to false-accuse) and a pre-publish compliance check for HouseSigma's own listing agents, which matches the "accuracy and compliance" language in the role posting.

**3. Show Me (49).** It makes SigmaAI's best and longest answers checkable in one tap, and its rule (no anchor, no card) is a clean answer to "what does your prototype do when it doesn't know?" Its success metric is an action, not engagement, and it improves a surface shipped two weeks ago instead of cloning it. Near misses: It's a Match (the couple-at-night moment) and The Fee Line (the most unique data).

---

## 90-second demo script for #1, Your Place, Overlaid

Setup: a mock listing modelled on 532 – 90 Stadium Rd, keeping its real quirks: $849,000; 2+1; 2026 primary bedroom 3.17 × 3.3 m; 2018 listing of the same unit "Master 3.80 × 3.30 m"; den 2.33 × 2.15 m "Combined w/Living"; rooms total 654 sq ft against 800–899. The signed-in user has claimed a mock home, "Maple Tower 1507", whose 2019 listing had a room table.

| Time | On screen | Click | What the panel hears and sees |
|---|---|---|---|
| 0:00 | Listing page, Rooms tab as it is today: rows of metres | — | "This is how every listing describes space. Is that bedroom bigger than yours? Nobody can tell." |
| 0:10 | A pill in the tab: "Compare to my home" | Tap it | Sheet: "We found Maple Tower 1507's 2019 listing." One row flagged: living and dining share an identical size. "Same room?" Tap **Yes, one room**. Toast: "Your home's rooms are confirmed by you." *(Edge case: duplicate rows.)* |
| 0:20 | Rows become to-scale tiles with the caption "rooms side by side, not a floor plan"; your rooms are dashed ghosts | Tap **Primary bedroom** | Your bedroom ghost (3.55 × 3.30 m, mock) drops onto theirs. |
| 0:30 | **The aha:** their side wall is a soft band from 3.17 to 3.80 m, and your wall sits inside it | — | "If the 2018 listing is right, it's 25 cm wider than yours; if 2026 is right, 38 cm narrower (mock deltas). And 3.17 is bedroom 2's width, probably a copy." *(Edge case: sources disagree.)* |
| 0:45 | — | Tap **Den** | No ghost: "You don't have a den." Against your second bedroom (3.00 × 2.80 m, mock) it's about 60% of the floor. A queen outline fits with 30 cm at the foot, under the ~60 cm people need to walk past. Label: "office-size, not bedroom-size". *(Edge case: unmatched room.)* |
| 0:58 | Size bar: listed range 800–899 sq ft as a band, "rooms add up to 654", your home as a second marker | Hover the gap | "Bathrooms, closets and halls aren't listed as rooms." *(Edge case: missing rows explained, not guessed.)* |
| 1:10 | Bedroom card | Tap **Ask at viewing** | The Schedule Viewing message fills in: "Please confirm the primary bedroom width: 3.17 m (2026 listing) vs 3.80 m (2018 listing)." An unchecked box: "Tell my agent I own a home I'd need to sell." Tick it. |
| 1:22 | One static frame: the agent's request card | — | "The agent gets a precise question to bring a tape measure for and, with consent, a sell-and-buy client. The buyer got an answer in terms of a room they've slept in for years." |

---

## Screen sketch for #1

Desktop: inside the existing listing page, between Listing History and Home Value. Only the Rooms tab and the Schedule Viewing message change.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ HouseSigma   [ Type address, Listing # or Ask SigmaAI anything ]   Watched  Me   │
├──────────────────────────────────────────────────────────────┬───────────────────┤
│ [ photo grid ......................................... ]      │ Schedule Viewing  │
│ 532 - 90 Stadium Rd   $849,000   2+1 bd  2 ba                 │ Tour with         │
│ ( Is it priced fairly? ) ( What should I watch out for? )     │ HouseSigma Agent  │
│ Listing History  2026 for sale · 2018 sold · ...              │ Name   [prefill]  │
│ ┌ Key Facts │ Details │ Rooms ───────────────────────────┐    │ Email  [prefill]  │
│ │ [ List | Sketch ]   Compare to: (● My home: Maple 1507 ▾)│    │ Phone  [       ]  │
│ │                                         Metres | Feet   │    │ Message           │
│ │ rooms side by side, not a floor plan                    │    │ "Please confirm   │
│ │ ┌───────────────┐ ┌─────────▒▒┐ ┌───────┐ ┌─────┐       │    │  primary bedroom  │
│ │ │ Living+Dining │ │ Primary ▒▒│ │ Bed 2 │ │ Den │  ...  │    │  width: 3.17 m    │
│ │ │ ┆╌╌ yours ╌╌┆ │ │┆╌yours╌┆▒▒│ │┆╌╌╌╌┆ │ │ no  │       │    │  (2026) vs 3.80 m │
│ │ │ ┆╌╌╌╌╌╌╌╌╌╌╌┆ │ │┆╌╌╌╌╌╌┆▒▒│ │┆╌╌╌╌┆ │ │ghost│       │    │  (2018)."         │
│ │ └───────────────┘ └─────────▒▒┘ └───────┘ └─────┘       │    │ [+1 question]     │
│ │ ── Primary bedroom ──────────────────────────────────── │    │ ☐ Tell my agent I │
│ │ 3.17 × 3.30 m  (2026 listing)                           │    │   own a home I'd  │
│ │ 3.80 × 3.30 m  (2018 listing, same unit)   ▒ = disagree │    │   need to sell    │
│ │ Yours: 3.55 × 3.30 m (mock)  → between the two          │    │ [ Request ]       │
│ │ [ Ask at viewing ]                                      │    └───────────────────┘
│ │ Size  ├──────[ 800 ─── listed range ─── 899 ]──┤         │
│ │        ▲ yours (mock)    ▲ rooms add up to 654           │
│ │        halls, closets and bathrooms aren't listed rooms  │
│ └─────────────────────────────────────────────────────────┘
│ Home Value · Comparables · ...                                │
└──────────────────────────────────────────────────────────────────────────────────┘
```

Phone (the at-night case): the Rooms tab shows two-column tiles; tapping one opens a bottom sheet with the overlay, the two dated sources and "Ask at viewing". The "Compare to" pill stays sticky under the tab bar. My Home gains one line under the claimed address: "Your rooms: from your 2019 listing, confirmed by you."

Key components: room-name matcher with confidence, to-scale tile renderer, disagreement band, size bar, consent checkbox, message prefill. Natural v2, deliberately outside the four-hour build: the same "your home as the reference" idea for light (your home's exposure from its listing) and for monthly cost.
