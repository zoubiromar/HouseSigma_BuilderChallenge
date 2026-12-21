# Round 2 Concepts — Lab C (`lab-c-spatial-simulation`)

**Creative lens:** Spatial-interface and data-visualization designer (games, 3D, MapLibre, interactive journalism). Turn tables into places people can move through — to-scale rooms, risers, sunbeams, scrubbable histories, and maps that answer a question — while keeping missing geometry visibly honest in a ~4-hour mock-data prototype.  
**Research date:** 17 December 2026 (America/Toronto). All cited links and live HouseSigma checks were read 17 Dec 2026 unless noted.  
**Known-cluster rule:** Concepts **1–4** sit inside the five known clusters with explicit twists beyond `research/01-dossier.md`. Concepts **5–10** sit outside all five clusters (6 non-cluster concepts, exceeding the ≥4 minimum).  
**Self-score key (brief §6, 1–5 each, /55):** `[AI, Depth, Judgment, Scope, Uncertainty]` + `[(a) Low drop-risk, (b) Easier lives, (c) Existing surface, (d) Panel appeal, (e) Visual wow, (f) Builder feel]`.

---

## Concept 1 — Ghost-Overlay Room Truth & Fit

- **Pitch:** Turn MLS room tables and photos into a to-scale fit canvas cross-checking unit history and your home.
- **Cluster & twist:** *Room fit / to-scale rooms.* Twist: overlays *this unit's* past MLS tables (`532-90 Stadium`: 2018 vs. 2026) as dispute bands, merges duplicate rooms (`806-90 Stadium`), imports `My Home`, and calibrates staged photos.
- **The moment:** Testing shortlisted condos on `Overview → Rooms` or Gallery pre-showing.
- **Evidence:** Ranges hide exact sqft despite mandatory PropTx rooms (`coordinator-signed-in-findings.md`; [OnePoint, 5 Feb 2025](https://www.onepointar.ca/post/proptx-q1-system-enhancements)). Buyers distrust `1+1` dens ([25 May 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1tne77m/why_is_the_sqfootage_in_the_listings_so_vague/); [22 Mar 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1s10yhh/buyers_beware_realtors_continue_to_post_11_as_2/)). AI staging tops 2026 complaints (`english-user-voice.md`; [27 Feb 2026](https://www.reddit.com/r/RealEstateCanada/comments/1rg5v2j/realtorca_and_virtually_stagedai_altered_photos/)) and distorts scale ([Cottage Life, 16 Dec 2026](https://cottagelife.com/realestate/real-estate-council-of-ontario-stepping-in-to-put-better-safeguards-on-ai-generated-photos-of-property-listings/)); RECO requires labels ([4 Dec 2026](https://www.reco.on.ca/news/for-the-record-december-2026/)). `806` duplicates living/kitchen (`5.23×4.75m`); `532` conflicts (`3.80m` 2018 vs. `3.17m` 2026).
- **What exists today:** Text `Rooms` (`coordinator-signed-in-findings.md`), unlabelled web photos, and app-only `Redesign Visualizer` (`housesigma-teardown.md`; [375 King](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)). [IKEA Kreativ](https://www.ikea.com/us/en/customer-service/knowledge/articles/d353aa22-f10b-43c3-8282-6234045432df.html) and [Plintus.ai](https://plintus.ai/nl/plattegrond-in-3d) lack unit-history diffs and `My Home` imports.
- **Already thought of?** HouseSigma built `Redesign` (May 2026) and skipped CAD given sparse resale plans. SVG schematics from MLS `Rooms` + unit history + ungated pre-con plans ([Junction House](https://housesigma.com/on/toronto-real-estate/2720-dundas-street-west/precon/4JjAXw7Q213QOzgm)) need zero capture and aid RECO compliance.
- **Who gains:** Buyers verify clearances; agents get `"measure wall"` briefs. **Ops metric:** Condo tour-to-offer/second-showing rate (**Assumption:** fewer `1+1` misfits lift conversion).
- **The wow:** Queen Bed in `532`'s den flashes `30cm` clearance; `2018 Ghost` slides a `63cm` amber conflict stripe across Primary and locks uncertain fits.
- **4-hour prototype:** React + SVG on mock `806`/`532`: (1) deduplicated canvas; (2) `2018/2026` ghost + drag; (3) `My Home` overlay; (4) photo `Scale Wire` + attach to `Schedule Viewing`. Excludes 3D meshes, CV.
- **Uncertainty and edge cases:** (1) `2018/2026` conflict → amber band locks fits (`"Measure at tour"`); (2) missing doors → `"Doors unverified"`; (3) duplicate rows → merged badge + raw toggle; (4) lease/BC gated `Rooms` → grey empty state.
- **Data needed:** Current/past `Rooms`, `Combined w/`, `My Home` address (all held).
- **Self-score:** AI 4, Depth 5, Judgment 5, Scope 5, Uncertainty 5 | (a) 4, (b) 5, (c) 5, (d) 4, (e) 5, (f) 5 — **Total: 52/55**.
- **Biggest risk:** Users treating schematics as surveyed plans.

---

## Concept 2 — Window-Plane Sunbeam & Skyline Cone

- **Pitch:** Project seasonal sunbeams across the unit's room floor and test if nearby permit lots block views.
- **Cluster & twist:** *Unit sunlight.* Twist: simulates *interior* Dec/Jun sunbeams across MLS `Rooms` (`W/O To Sunroom`), links west glare/AC load to `Included Utility` (`Hydro`), and adds a MapLibre `120°` cone toggling permit lots as wireframe towers.
- **The moment:** Evaluating light, glare, and view permanence on `Overview → Key Facts` (`Exposure`) and mini-map.
- **Evidence:** Buyers ask `"what's south"` over compass words ([19 Aug 2025](https://www.reddit.com/r/TorontoRenting/comments/1mup8da/south_or_north_facing_windows/); [6 Aug 2024](https://www.reddit.com/r/askTO/comments/1elq9t2/how_important_are_south_facing_windows/)). Orientation and view permanence (`会不会被挡`) anchor Chinese guides (`asia-and-chinese-voice.md`; [Mingren, 21 Nov 2026](https://www.mingrenrealty.ca/zh/toronto-condo-floor-orientation-guide/)). Users report ~10% `Exposure` error (`english-user-voice.md`; [9 Mar 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1rpbrjg/sharing_my_toronto_real_estate_spreadsheet/)).
- **What exists today:** Text `Exposure` and `Included Utility` (`coordinator-signed-in-findings.md`). [Redfin Sunscore](https://www.redfin.com/news/press-releases/sunscore-launches-on-redfin-to-show-homebuyers-how-much-sunlight-a-home-gets/) (11 May 2026) scores exteriors ([The Close, 16 Jun 2026](https://theclose.com/news-redfin-sunscore-agents/)). [Beike](https://eu.36kr.com/zh/p/3829763783730310) omits `Hydro` glare and permit wireframes.
- **Already thought of?** Skipped over patchy suburban 3D heights and agent fear of north-unit penalties. Lifestyle framing (`glare vs. AC`) and dimmed unmodeled suburbs avoid both.
- **Who gains:** Buyers spot glare/rezoning remotely; agents avoid dark dropouts. **Ops metric:** Condo tour drops citing light/view surprises (**Assumption:** remote screening cuts wasted tours).
- **The wow:** Scrubbing `Dec 21 → Jun 21` sweeps a floor sunbeam inside `Rooms` while MapLibre casts `138 Bonis` shadows and raises a wireframe south tower.
- **4-hour prototype:** MapLibre 3D + SVG floor beam on 1 mock condo: (1) season/hour slider; (2) beam depth + `Hydro` pill; (3) `120°` cone + `"Permit Tower"` toggle; (4) `Exposure` dial. Excludes LiDAR trees.
- **Uncertainty and edge cases:** (1) Missing/wrong `Exposure` → 360° `"Pick Wall"` dial; (2) no suburban 3D heights → `"Neighbor shading unavailable"`; (3) unknown floor-plate inset → widens cone (`"Inset unverified"`); (4) active rezoning → dashed `"Application — not guaranteed"`.
- **Data needed:** Coords, `Exposure`, `Unit #`, `Rooms`, `Included Utility` (held); city 3D/permit open data (public in Toronto).
- **Self-score:** AI 4, Depth 5, Judgment 4, Scope 4, Uncertainty 5 | (a) 4, (b) 4, (c) 5, (d) 4, (e) 5, (f) 4 — **Total: 48/55**.
- **Biggest risk:** Mistaking dashed rezoning wireframes for approved towers.

---

## Concept 3 — Unit-Line Stack Matrix (History-Built)

- **Pitch:** Reconstruct vertical condo risers (`*01–*12`) from 20 years of history without faking floor-plate geometry.
- **Cluster & twist:** *Condo building stack.* Twist beyond `Grok-1` and `SUUMO`: clusters `Floor × Suffix` solely from unit-numbered MLS history — zero fake CAD — renders `$/sqft` as MLS size-band range bars, and adds `"Watch *06 Line"` alerts.
- **The moment:** Opening Listing `Comparables` on condos instead of `"Homes near"`.
- **Evidence:** Nov 2026 Toronto condo sales fell 11.0% y/y (`$650,092`, −7.4%; [TRREB, 3 Dec 2026](https://trreb.ca/wp-content/files/market-stats/market-watch/mw2611.pdf)) amid cuts ([Globe, 2 Dec 2026](https://www.theglobeandmail.com/real-estate/toronto/article-gta-condos-price-cuts-lower-offers/)). `806-90 Stadium` comps lead with 1-beds 1.4km away (`coordinator-signed-in-findings.md`); `375 King`'s map cluster mixes `393 King` (`housesigma-teardown.md`; [375 King](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)). Users asked for building `$/sqft` ([26 Jan 2022](https://www.reddit.com/r/HouseSigma/comments/sd7tm8/feature_request_for_the_app/)); conditional sales confuse buyers ([13 Apr 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1skf7rz/housesigma_sold_price_accuracy/)).
- **What exists today:** `"Homes near"`; [Condos.ca](https://condos.ca/compare-listings?mls_number=C14235016,C14252496) compares 8 units (`canadian-competitors.md`, printing single `$/sqft` over gated size); [Strata.ca](https://strata.ca/toronto/55-front-st-e-the-berczy) lists building sales. Neither maps vertical risers with range bars.
- **Already thought of?** Building twins stalled because MLS lacks floor-plate X/Y coords (`asia-and-chinese-voice.md`). Suffix clustering needs zero CAD.
- **Who gains:** Buyers find higher-floor bargains; agents cut CMAs and receive `"Why 806 vs. 1206?"` briefs. **Ops metric:** CMA minutes and `"Watch Line"` alert-to-showing rate (**Assumption:** line watchers convert higher).
- **The wow:** `90 Stadium` becomes a `20×10` grid: tapping `*06` illuminates `806` (`$829K` Ask) below `1206` (`$760K` Firm) with `$/ft²` range bars.
- **4-hour prototype:** React + SVG matrix on mock `90 Stadium`: (1) `Firm $/ft² | Fee+Utilities | DOM | Leases`; (2) two-unit diff; (3) `"Watch *06 Line"`; (4) export gap to `Schedule Viewing`. Excludes status-cert parsing.
- **Uncertainty and edge cases:** (1) Dual-tower address → `Tower A/B` tabs; (2) irregular units (`PH-A`) → `"Unmapped"` column; (3) size band (`700–799`) → range bar (`$955–$1,090/ft²`); (4) conditional/privacy/VOW cells → frosted, excluded from firm medians.
- **Data needed:** Building key, unit/floor, size band, status, fee, `Included Utility`, parking/locker (in board feeds).
- **Self-score:** AI 4, Depth 5, Judgment 5, Scope 5, Uncertainty 5 | (a) 4, (b) 5, (c) 4, (d) 5, (e) 4, (f) 4 — **Total: 50/55**.
- **Biggest risk:** Podium/penthouse suffix layout shifts (flag when bed counts inside one suffix diverge).

---

## Concept 4 — Space-Time Tour & Open-House Ribbon

- **Pitch:** Turn Watchlist homes and Open Houses into a synced MapLibre + vertical time ribbon with travel slopes.
- **Cluster & twist:** *Viewing-day planning / replay.* Twist: pairs MapLibre with a Hägerstrand space-time ribbon where slopes expose transit clashes, live `Open House` windows anchor solid blocks beside `±30m` private halos, and pins feed `Agent Ops Dispatch`.
- **The moment:** Planning Saturday tours from `Watched → Properties` or `Map Search` (`Open House`).
- **Evidence:** Buyers blur 8–50+ showings across spreadsheets and WhatsApp (`english-user-voice.md`; [11 Mar 2026](https://www.reddit.com/r/RealEstateCanada/comments/1rrag6f/i_visited_50_houses_and_couldnt_remember_which/); [27 Apr 2026](https://www.reddit.com/r/FirstTimeHomeBuyer/comments/1swoxrs/house_tracking_suggestions/)). Silent viewing requests top 2025–26 HouseSigma complaints (`english-user-voice.md`; `agent-and-brokerage.md`, [Trustpilot, 6 Nov 2025](https://www.trustpilot.com/review/housesigma.com)). Open-house filters already ship (`coordinator-signed-in-findings.md`).
- **What exists today:** `Watched` and `Toured` are flat lists; `Schedule Viewing` has 3 fields. [RealHunt](https://www.realhunt.ca/) and [TourTime](https://www.tourtime.app/help) route stops without space-time slopes, open-house/private uncertainty split, or carry-in verification pins.
- **Already thought of?** Multi-home booking stalled because HouseSigma lacks rival ShowingTime calendars (`01-dossier.md` §7). Anchoring public `Open House` slots and marking private slots `"Window Unconfirmed"` respects that limit.
- **Who gains:** Buyers avoid chaotic routes and amnesia; agents get sequenced itineraries. **Ops metric:** Messages per tour day and multi-stop completion rate (**Assumption:** ordered routes cut no-shows).
- **The wow:** Dragging Stop #3 tilts diagonal map-to-clock ribbons, snapping a red `42-min TTC clash` green while carrying `2 MLS checks` onward.
- **4-hour prototype:** MapLibre + SVG ribbon (`9am–6pm`, 5 mock GTA stops): (1) drag/auto-sequence; (2) `Drive/TTC` toggle; (3) `Check Pins` + post-tour `1–5` tap; (4) `Client ↔ Agent Dispatch` switch. Excludes ShowingTime APIs.
- **Uncertainty and edge cases:** (1) Unconfirmed private window → `±30m` halo; (2) sold mid-plan → locked grey `"Off Market — Suggest Alt"`; (3) traffic swings → min–max travel band; (4) zero open houses → `"Pick 3 slots"`.
- **Data needed:** `Watchlist`, `Open House` hours, coords, notes (all held).
- **Self-score:** AI 4, Depth 4, Judgment 4, Scope 4, Uncertainty 4 | (a) 3, (b) 5, (c) 4, (d) 5, (e) 5, (f) 5 — **Total: 47/55**.
- **Biggest risk:** Buyers assuming unconfirmed private blocks guarantee access.

---

## Concept 5 — Forensic History & Permit Scrubber

- **Pitch:** Scrub 20 years of listing events, city permits, and before/after photo diffs on one visual timeline.
- **Cluster status:** *Outside all 5 known clusters* (temporal listing, permit, and photo forensics).
- **The moment:** Auditing `Listing History` and `Building permits` before trusting an ask or booking.
- **Evidence:** History is HouseSigma's core delight (`english-user-voice.md`), yet `375 King` splits 13 history rows from 7 permits (`latest 2020`, still inspecting; `housesigma-teardown.md`, [375 King](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)) and SigmaAI's warnings sit in text (`coordinator-signed-in-findings.md`). Unlabelled staging ([26 Feb 2026](https://www.reddit.com/r/HouseSigmaBlunders/comments/1rfjmhm/misleading_photos_223_12_borden_street/); [30 Oct 2026](https://www.reddit.com/r/HouseSigmaBlunders/comments/1xjk36w/can_we_not_make_ai_illegal_when_selling_a_house/)) and vanished sold prices hurt trust ([23 Mar 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1s1sntn/ive_never_seen_historical_data_removed_on/); [25 Aug 2026](https://www.reddit.com/r/HouseSigmaBlunders/comments/1vy5gvs/agents_are_removing_homes_sold_under_asking/); [YorkBBS, ~Dec 2026](https://forum.yorkbbs.ca/detail/cc56bbc1-32df-47d5-ac54-ae43d7f93d07?topic=chat)).
- **What exists today:** Separate `Listing History` and `Permits` tables (`coordinator-signed-in-findings.md`). [realestate.com.au](https://help.realestate.com.au/hc/en-us/articles/9393344786969-How-Property-Profiles-work) lists sales/leases without permit alignment, before/after wipes, or frosted gap reasons.
- **Already thought of?** Static tables seemed enough, and compliance fears spotlighting deleted prices (`grok-top-3.md`). Rendering authorized records while frosting holes (`Privacy Takedown`, `Sign-In Required`) avoids guessing removed prices and counters `"hiding"` claims.
- **Who gains:** Buyers spot stalled flips, open permits, and staging edits fast; agents prep due diligence. **Ops metric:** `"Missing/wrong price"` tickets and condition-stage permit surprises (**Assumption:** provenance clarity cuts support load).
- **The wow:** Scrubbing `2018 → 2026` drags a `2021 Empty Kitchen ↔ 2026 Staged Island` split wipe past an amber `Permit #22-148201 (Not Finalled)` pulsing between relists.
- **4-hour prototype:** React + SVG timeline (`Price/Relists`, `Assessment`, `Permits`, `Offer Outcomes`) + Photo/Remarks Diff on 2 mock homes: (1) scrub events; (2) `Before/After Wipe`; (3) frosted `"Removed"` block + disabled `"Guess Price"`; (4) `"Flag Permit for Agent"`. Excludes municipal scraping.
- **Uncertainty and edge cases:** (1) Privacy takedown → frosted `"Removed by owner/board — price withheld"`; (2) VOW wall → login lock; (3) condo-address permit → `"Building address — unit unverified"`; (4) open permit → `"Issued ≠ Finalled"`.
- **Data needed:** Past MLS events/photos/remarks, assessments, Toronto permits, takedown codes (first four held).
- **Self-score:** AI 4, Depth 5, Judgment 5, Scope 4, Uncertainty 5 | (a) 4, (b) 5, (c) 5, (d) 4, (e) 5, (f) 5 — **Total: 51/55**.
- **Biggest risk:** Seller pushback pairing pre-renovation photos beside active marketing shots.

---

## Concept 6 — Two-Life Commute Isochrone Terrain

- **Pitch:** Replace 5-point polygons with two-person transit/drive isochrone contours synced to a cost-vs-commute scatter.
- **Cluster status:** *Outside all 5 known clusters* (household search geography, not tour-day routing).
- **The moment:** Filtering `Map Search` (`More`) for couples/families balancing two destinations.
- **Evidence:** HouseSigma's 5-point polygon `"pulls in listings 40 minutes away across a river"` (`english-user-voice.md`, [App Store, 19 Nov 2025](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256)) and users request commute filters (`coordinator-signed-in-findings.md`). Couples use multi-tab spreadsheets to balance locations ([13 May 2026](https://www.reddit.com/r/FirstTimeHomeBuyer/comments/1tc0szf/assessing_a_house_with_or_without_partner/)).
- **What exists today:** Single-listing `Navigate` links only. [Royal LePage](https://www.royallepage.ca/en/search-by-commute-time/) searches single origins; [99.co](https://www.99.co/) adds future MRT (`asia-and-chinese-voice.md`). Neither joins dual MapLibre contours with a Cost-vs-Minutes Pareto plot.
- **Already thought of?** Live per-pan routing APIs cost too much. Pre-banded station travel-time grids + client interpolation cut API bills while resolving two-person tradeoffs.
- **Who gains:** Couples find overlap pockets fast; agents skip tours outside one partner's limit. **Ops metric:** `Watched Areas` search-to-viewing rate (**Assumption:** commute-qualified alerts raise tour intent).
- **The wow:** Sliding Partner A (`TTC ≤ 35m`) and Partner B (`GO/Drive ≤ 40m`) morphs MapLibre polygons onto 14 overlapping homes and updates a `$/mo vs. Minutes` scatter.
- **4-hour prototype:** MapLibre + SVG Pareto plot on mock GTA grid: (1) 2 pins + mode (`TTC/GO/Drive`) + sliders; (2) overlap + dashed `"Ontario Line (2031+)"`; (3) hover dot highlights pin; (4) separate Featured shelf. Excludes live GTFS APIs.
- **Uncertainty and edge cases:** (1) Peak swings → solid typical contour + translucent delay halo; (2) thin suburban transit → hatched `"Too thin to model"`; (3) future transit → dashed `"Est. 2031+ — construction zone"`; (4) blank fees → `"Incomplete Cost"` lane ([9 Mar 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1rpbrjg/sharing_my_toronto_real_estate_spreadsheet/)).
- **Data needed:** Coords, TTC/GO stations, banded travel grids, Metrolinx alignments (coords held; transit open).
- **Self-score:** AI 4, Depth 4, Judgment 4, Scope 4, Uncertainty 4 | (a) 3, (b) 5, (c) 5, (d) 4, (e) 5, (f) 4 — **Total: 46/55**.
- **Biggest risk:** Treating modelled travel contours as door-to-door guarantees.

---

## Concept 7 — 3D Street Sightline & Nuisance Radar

- **Pitch:** Scan a 250m 3D radius for rush-hour road noise, T-junction headlights, hydro lines, and nearby permits.
- **Cluster status:** *Outside all 5 known clusters* (surroundings, noise proxy, climate, and street geometry — zero sunlight).
- **The moment:** Checking `View Listing In Full Map` or `Community` pre-tour.
- **Evidence:** Chinese guides stress remote screening for kill-factors (`路冲` road aiming at lot, power lines, highway roar) (`asia-and-chinese-voice.md`). Remote renters face arrival shocks (`english-user-voice.md`, Trustpilot 2 Jan 2026). Buyers stack Street View, flood maps, and Earth ([29 Jul 2022](https://www.reddit.com/r/TorontoRealEstate/comments/wb6r41/whats_your_recommended_buyers_toolset/)).
- **What exists today:** ClimateCheck `2050` cards ([1621-138 Bonis](https://housesigma.com/on/scarborough-real-estate/1621-138-bonis-avenue/home/DO1w3WqdbmOy8Jg0/?id_listing=NkKJ3JJK0E63d4V6)) and subject permits only. [Realtor.com](https://www.realtor.com/environmental-risk) shows noise/risk maps; [591](https://play.google.com/store/apps/details?hl=zh_TW&id=com.addcn.android.house591) marks nuisances. Neither computes T-junction cones or 3D nearby permits in MapLibre.
- **Already thought of?** Licensed noise feeds (Local Logic) cost money, and agents dislike defect badges. Free OSM road-class decay proxies — labelled unmeasured — cost zero and cut post-tour regret.
- **Who gains:** Remote/local buyers screen street flaws upfront; agents prove diligence. **Ops metric:** Remote viewing-to-application rate and surroundings-surprise complaints.
- **The wow:** Clicking `250m Radar` tilts MapLibre 3D: acoustic plumes pulse off a 6-lane arterial (`8am` vs. `11pm`), a red cone flags a T-junction aiming at the lot, and 3 nearby permits glow.
- **4-hour prototype:** MapLibre 3D radar on 2 mock lots: (1) `8am/2pm/11pm` road-class noise toggle; (2) `T-Junction/Hydro/Rail` badges; (3) `ClimateCheck 2050` layer; (4) `250m Permits` drawer. Excludes real dB meters.
- **Uncertainty and edge cases:** (1) No acoustic meters → `"Road-class proxy — verify in person"`; (2) glazing/floor unknown → `"Soundproofing unverified"`; (3) suburbs lacking permit APIs → `"Nearby permits unavailable"`; (4) no parcel flood-depth → `"No flood-depth map"`.
- **Data needed:** Coords, OSM road/rail/power vectors (in MapLibre), ClimateCheck scores, municipal permits.
- **Self-score:** AI 4, Depth 4, Judgment 4, Scope 4, Uncertainty 4 | (a) 3, (b) 4, (c) 5, (d) 4, (e) 5, (f) 4 — **Total: 45/55**.
- **Biggest risk:** Listing agents contesting automated `"nuisance"` callouts.

---

## Concept 8 — Catchment Border & Price-Cliff Map

- **Pitch:** Morph school boundaries by program and year, flag border ambiguity, and compare sales across the line.
- **Cluster status:** *Outside all 5 known clusters* (school zoning and border comp spreads).
- **The moment:** Auditing Listing `Schools` or `Map Search` school layer when catchment drives buying.
- **Evidence:** Lists mix `0.3km` and `7.5km` schools (`00-brief.md`; [30 Nov 2023](https://www.reddit.com/r/TorontoRealEstate/comments/1872r8x/real_estate_enthusiasts_wanted/)). Program rows show `0/10` for ranked immersion schools (`housesigma-teardown.md`, [375 King](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)); 2022 scores lingered in 2025 (`english-user-voice.md`, Play 7 Apr 2025). Chinese realtors warn app schools `"may not be the real catchment"` ([9 Oct 2026](https://kriswangrealty.ca/home-search-tools/); [7 Dec 2026](https://www.jianadada.com/%e5%8a%a0%e6%8b%bf%e5%a4%a7%e5%8d%8e%e4%ba%ba%e4%b9%b0%e6%88%bf%e9%80%89%e5%ad%a6%e5%8c%ba%e6%88%bf%ef%bc%9a%e5%a4%9a%e4%bc%a6%e5%a4%9a%e5%ad%a6%e5%8c%ba%e6%88%bf%e7%9a%845%e4%b8%aa%e7%83%ad%e9%97%a8/)), losing families to [51找房](https://house.51.ca/) (`asia-and-chinese-voice.md`).
- **What exists today:** HouseSigma lists schools + `score ≥ 7` pins. [RealHunt](https://www.realhunt.ca/) and [Royal LePage](https://www.royallepage.ca/en/search-by-school/) draw catchments (`canadian-competitors.md`). Neither pairs fuzzy border strips with `"Across-the-Street"` sold splits.
- **Already thought of?** Boundaries bring per-board GIS upkeep and legal liability (`asia-and-chinese-voice.md`). Hatched border bands + score vintage + `"No program score"` fixes + 1-click official receipt turn liability into trust.
- **Who gains:** Families see why `7.5km` outranks `0.3km` and spot border premiums; bilingual agents convert faster. **Ops metric:** Family `Watched Areas` retention and consult rate (**Assumption:** trust slows leakage to 51找房).
- **The wow:** Toggling `English → Immersion → Catholic` morphs MapLibre polygons and splits 300m firm comps into `Inside: $1.42M` vs. `Across Street: $1.21M`.
- **4-hour prototype:** MapLibre polygon + split histogram on mock Willowdale/Bloor data: (1) track toggle; (2) hatched border band; (3) `300m Across-Border Comps`; (4) dated `"Board Receipt"` saved to notes. Excludes live multi-board GIS.
- **Uncertainty and edge cases:** (1) Border block → hatched `"Split-block risk — confirm on board tool"`; (2) condo overflow → `"Development redirection possible"`; (3) score age → stamped `2024–25` vintage; (4) `<4` firm sales → `"Too few sales"`.
- **Data needed:** Coords, firm comps, school scores (held); public board polygons + lookup URLs.
- **Self-score:** AI 4, Depth 5, Judgment 4, Scope 3, Uncertainty 5 | (a) 3, (b) 5, (c) 5, (d) 4, (e) 4, (f) 4 — **Total: 46/55**.
- **Biggest risk:** Annual boundary updates drifting stale without board pipelines.

---

## Concept 9 — All-In Monthly & Negotiation-Terrain Map

- **Pitch:** Flip MapLibre pins from sticker prices to live monthly cost and ask-vs-firm negotiation spread.
- **Cluster status:** *Outside all 5 known clusters* (monthly-budget search, utility-adjusted fees, and ask-vs-sold terrain).
- **The moment:** Searching `Map Search` or auditing `Watch` alerts under `2.75%` BoC rates ([9 Dec 2026](https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/)).
- **Evidence:** Buyers ask to `"search condos by monthly cost"` ([2 May 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1t1oycx/is_there_a_way_to_search_condos_by_monthly_cost/)) and note blank fields breaking alerts (`english-user-voice.md`; [9 Mar 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1rpbrjg/sharing_my_toronto_real_estate_spreadsheet/)). Evaluators found HouseSigma's calculators silently use SigmaEstimate over ask and treat unknown rent as `$0` (`110%` break-even down payment, `housesigma-teardown.md`, [Calgary](https://housesigma.com/ab/calgary-real-estate/162-saratoga-close-ne/home/nM697k5a6DgYbmwe/?id_listing=aD6p780ApOw7wRQr)). Users report cap leaks ([Play, 27 Apr 2026](https://play.google.com/store/apps/details?id=com.housesigma.android&hl=en)) and out-of-filter Featured homes ([9 Mar 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1roku5i/housesigma_what_dont_i_get/)). TRREB averaged `97%` of ask in Aug 2026 (`english-user-voice.md`).
- **What exists today:** Sticker-price pins; [PadMapper](https://www.padmapper.com/apartments/toronto-on) plots rent histograms; [591](https://play.google.com/store/apps/details?hl=zh_TW&id=com.addcn.android.house591) shows bargaining room; [Zillow](https://www.zillow.com/news/zillow-launches-a-personalized-hub-that-guides-home-buyers-from-first-search-to-closing/) shows BuyAbility. None unites MapLibre utility-adjusted monthly pins, ask-vs-firm histograms, and separated Featured cards.
- **Already thought of?** HouseSigma sells `Featured` placement ([6 Mar 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)) and avoids advising lowball bids. Quarantining out-of-cap Featured homes protects sellers; *historical* spreads supply math without advice.
- **Who gains:** Buyers compare `$620K+$1,228` vs. `$710K+$550` fairly; agents meet qualified buyers. **Ops metric:** Alert opens and monthly-qualified viewing share (**Assumption:** trusted alerts lift bookings).
- **The wow:** Toggling `Sticker ↔ $/mo` morphs `$688K` pins into `$4,190/mo` pills as a bottom histogram plots `−6%` local spread and out-of-cap Featured cards slide aside.
- **4-hour prototype:** MapLibre + dual histogram on 12 mock units: (1) `Rate/Down` sliders morphing pins; (2) `Utility Credit` badge; (3) `Ask vs. Firm` histogram; (4) `Featured` strip + `"Missing Fee"` lane. Excludes underwriting.
- **Uncertainty and edge cases:** (1) Missing fee/utilities → striped `?` range pin (`"$3,850–$4,210/mo?"`); (2) `$1` teaser asks (`grok-top-3.md`) → `"Comp-Priced"`; (3) conditional sales → separated from firm median; (4) unknown reserve fund ([24 Jun 2026](https://www.reddit.com/r/RealEstateCanada/comments/1ueqcad/condo_special_assessments_how_do_you_actually/)) → `"Excludes special assessments"`.
- **Data needed:** Ask, tax, fee, `Included Utility`, firm comps, Featured flag (all held).
- **Self-score:** AI 4, Depth 5, Judgment 5, Scope 4, Uncertainty 5 | (a) 3, (b) 5, (c) 5, (d) 4, (e) 4, (f) 5 — **Total: 49/55**.
- **Biggest risk:** Default utility/insurance assumptions misleading users unless plainly editable.

---

## Concept 10 — Demand-Cliff & Bundle-Clock Simulator

- **Pitch:** Drag an asking price over live buyer-watcher contours and scrub HouseSigma's 6-month 1% bundle clock.
- **Cluster status:** *Outside all 5 known clusters* (seller elasticity and brokerage fee/rebate mechanics).
- **The moment:** Exploring `Tools → Home Valuation` (`Claim Your Home`) or `Sell with HouseSigma` pre-consult.
- **Evidence:** GTA Nov 2026 sales fell `9.9%` y/y (`22,396` active listings; [TRREB, 3 Dec 2026](https://trreb.ca/wp-content/files/market-stats/market-watch/mw2611.pdf)); sellers distrust SigmaEstimate (`english-user-voice.md`). HouseSigma charges `1.5%`, or `1%` above `$699,995` when buying via HouseSigma within 6 months (`0.5%` rebate post-close; [Sell](https://housesigma.com/user/sell), `agent-and-brokerage.md`). Fee surprises caused 1-star friction ([Trustpilot, 1 Nov 2026](https://www.trustpilot.com/review/housesigma.com)).
- **What exists today:** `Claim Your Home` tracks estimates; `Sell` is text + 4-field form. [Zoopla MyHome](https://www.zoopla.co.uk/discover/property-news/4-new-insights-you-should-know-about-your-home/) buckets demand at 3 prices (`global-competitors.md`). Neither maps filter cliffs on MapLibre beside a 6-month rebate bar.
- **Already thought of?** Low views scare sellers. *Relative elasticity* (`$719K → $699K` doubles watcher caps!) coaches pricing and turns rebate windows into ops data.
- **Who gains:** Sellers grasp proceeds and co-op rules; agents meet aligned sellers; ops tracks rebate clocks. **Ops metric:** Consult-to-listing rate, HouseSigma DOM, fee disputes (**Assumption:** clarity speeds signing).
- **The wow:** Sliding ask from `$725K` to `$699K` lights up MapLibre buyer-watcher rings while the 6-month `Bundle Clock` snaps `1.5% → 0.5% Rebate Eligible`.
- **4-hour prototype:** MapLibre heatmap + slider + 6-month bar on 1 mock home: (1) price slider updating watcher tiers & actives; (2) draggable `Sale/Next Buy` dates on 6-month bar; (3) separate `Co-op` slider; (4) export plan to Seller Consult. Excludes live billing.
- **Uncertainty and edge cases:** (1) Ask `≤ $699,995` → locks `"1.5% Only"`; (2) next buy past 6 months → `"Rebate Expired"`; (3) co-op buyer commission → `"Negotiated separately"`; (4) rural low searches → hides rings (`"Too few searches"`).
- **Data needed:** Saved-search caps, actives/solds, `Market Demand`, bundle rules (all held).
- **Self-score:** AI 4, Depth 5, Judgment 4, Scope 4, Uncertainty 4 | (a) 4, (b) 4, (c) 4, (d) 5, (e) 5, (f) 5 — **Total: 48/55**.
- **Biggest risk:** Rivals inferring exact search volume if unindexed (mitigate via percentage tiers).

---

## Top 3 Concepts (Ranked)

1. **#1 — Ghost-Overlay Room Truth & Fit (52/55)**  
   Directly solves the #1 user problem (`can't judge size/fit`) and 2026's fastest-growing complaint (`AI-altered/staged photos`), while weaponizing a uniquely HouseSigma moat: historical MLS room tables per unit (`532-90 Stadium`'s `2018` vs. `2026` conflict), duplicate-room quirks (`806-90 Stadium`), and `My Home`. It turns RECO's December 2026 staging mandate into an interactive verification surface that hands concrete `"measure this wall"` tasks to `Schedule Viewing`.

2. **#2 — Forensic History & Permit Scrubber (51/55)** *(Non-cluster)*  
   Converts HouseSigma's founding moat (`17–23` years of history + Toronto permits + old photos) from buried text tables into a single scrubbable timeline with synchronized Before/After photo diffs (`223 1/2 Borden St`). By frosting privacy-removed and VOW-gated records instead of guessing deleted prices, it addresses the disappearing-history trust crisis and pre-loads open-permit checks for agents.

3. **#3 — Unit-Line Stack Matrix (50/55)**  
   In December 2026's condo slump, same-building comparison is the single sharpest offer decision, yet `Sold Comparables` still leads with 1-beds 1.4 km away. Clustering vertical risers purely by unit-number suffix delivers Beike/SUUMO clarity with zero invented floor-plate CAD, honors MLS size bands via `$/sqft` range bars, and creates high-intent `"Watch the *06 Line"` brokerage leads.

*(Runner-up: **#9 All-In Monthly & Negotiation-Terrain Map** at `49/55`, non-cluster, is the top Map Search pick.)*

---

## 90-Second Demo Script for #1 — Ghost-Overlay Room Truth & Fit

**Screen state:** HouseSigma desktop listing for mock **`806 - 90 Stadium Rd`** (`$799,000`, `700–799 ft²`), scrolled to **`Key Facts / Details / Rooms`** alongside the sticky **`Schedule Viewing`** sidebar.

- **0:00–0:15 — From plain numbers to true-scale canvas:**  
  Click **`Explore Room Fit`** inside `Rooms`. The 6-row table expands into a to-scale SVG blueprint and flags amber: **`⚠ Living & Kitchen list identical 5.23×4.75 m — merged as 1 open room (532 ft² across listed rows vs. 700–799 ft² band)`**.
- **0:15–0:38 — The `1+1` failure & 2018-vs-2026 "Aha!" moment:**  
  Click **`Compare 532 - 90 Stadium (2+1)`**. Drag **`Queen Bed (2.03×1.52 m)`** into **`Den (2.33×2.15 m)`** — red hatched bars flash **`30 cm at foot (<60 cm walk minimum) — Fails`**. Drag **`King Bed`** into **`Primary (3.17×3.30 m)`** — fails `2026`. Toggle **`2018 Ghost Overlay`**: a translucent `2018` blueprint (`Master 3.80×3.30 m`) slides `63 cm` past the `2026` wall, pulsing amber! The verdict flips to **`⚠ Ambiguous: Fits 2018 (3.80 m), fails 2026 (3.17 m — matches Bed 2 width). Measure at showing`**.
- **0:38–0:55 — Overlay your own home (`My Home`):**  
  Click **`Overlay My Home (Claimed)`**. Translucent teal walls of the buyer's *actual current bedroom* drop onto `532`, showing **`22% narrower than your room today`**.
- **0:55–1:12 — RECO staged-photo Scale Wire:**  
  Click the Hero Photo (`806` furnished hero vs. 43 empty photos) and toggle **`Scale Wire`**: a true-scale wireframe sofa/bed projects onto the room perspective with **`No staging label detected · Photos 2–44 show room empty`**.
- **1:12–1:30 — Honest failure & Agent handoff:**  
  Click **`Edge Case: BC / Lease Unit`** in the demo bar: canvas cleanly empties to **`Room rows hidden by board agreement / missing on lease — fit test disabled`**. Switch back to `532`, click **`Attach 2 Checks to Tour`**, and toggle **`Agent View`** on `Schedule Viewing` to show the agent receiving exact walls to measure instead of a blank 3-field form.

---

## Screen Sketch for #1 — Ghost-Overlay Room Truth & Fit

Lives inside the HouseSigma listing page (`Overview → Rooms` tab + photo lightbox), directly left of the sticky `Schedule Viewing` sidebar.

```text
+==========================================================================================+
| [HouseSigma] ON v | [ Search Address, Street Name, Listing# or Ask SigmaAI... ] | Log in |
|------------------------------------------------------------------------------------------|
|  Overview | Listing History | Estimates | Comparables | Schools | Community   [Watch]     |
+==========================================================================================+
|                                                            |                             |
|  [ Photo Grid: Hero (44 photos) ]  [Scale Wire Toggle]     |  Schedule Viewing (Sticky)  |
|   -> Lightbox overlays MLS-calibrated bed/sofa wireframe   |  [Tour w/ HouseSigma Agent] |
|      onto staged photo + "Photos 2-44 show unit empty"     |  Name / Phone / Email       |
|                                                            |  -------------------------  |
|  Unit 532 - 90 Stadium Rd ($849,000 | 800-899 ft2)         |  ATTACHED TOUR CHECKS (2):  |
|  [ Key Facts ]  [ Details ]  [ *Rooms & Fit Canvas* ]      |  [x] Measure Primary width  |
|  +------------------------------------------------------+  |      (2018: 3.8m vs 3.17m)  |
|  | [!] 2018 vs 2026 Discrepancy in Primary (+0.63m)     |  |  [x] Check Den door swing   |
|  | [m / ft] [2018 Ghost: ON] [My Home Overlay: ON]      |  |  [ Request Viewing w/ Brief ]|
|  +-----------------------------------+------------------+  |                             |
|  |  SCHEMATIC CANVAS (To-Scale SVG)  | FURNITURE TRAY   |  |  [Consumer | Agent Preview] |
|  |  Banner: Doors/walls unverified   | Drag onto room:  |  +-----------------------------+
|  |                                   | [Queen 2.03x1.5] |
|  |  +----------------+   +--------+  | [King  2.03x1.9] |
|  |  | Living/Kitchen |   |  Den   |  | [84" Sofa      ] |
|  |  | 5.80 x 3.69 m  |   |2.33x2.1|  | [WFH Desk      ] |
|  |  | (Agreed 18/26) |   |[Queen!]|  |                  |
|  |  |                |   | 30cm X |  | FIT VERDICT:     |
|  |  +----------------+   +--------+  | Den: Fails walk  |
|  |  +------------+/////+             | clearance (30cm) |
|  |  | Primary    |/////|<-63cm       | Primary: [?]     |
|  |  | 3.17x3.30m |/////| 2018 vs 26  | Measure at tour  |
|  |  | -- My Home |/////| Dispute Zone|                  |
|  |  +------------+/////+             | [Attach to Tour] |
|  +-----------------------------------+------------------+
|  | Raw MLS Rooms Table (collapsible: 2026 vs 2018 diff) |
+==========================================================================================+
```

**Key UI components:**
1. **Top Truth Bar:** Flags duplicate open-concept rows (`806`), highlights `2018 vs. 2026` room conflicts (`532`), and switches `[m / ft]`, `[Historical Ghost Overlay]`, and `[Overlay My Home]`.
2. **To-Scale SVG Schematic Canvas:** Draws proportional rooms labeled `"Doors/walls unverified"`, solid green walls where historical listings agree, striped amber dispute zones where they conflict, and a translucent teal outline from `My Home`.
3. **True-Scale Furniture Tray:** Unresizable objects (`Queen`, `King`, `84" Sofa`, `WFH Desk`) with `60 cm` clearance rings that lock to `"Measure at showing"` over any amber dispute band.
4. **Lightbox `Scale Wire` + `Schedule Viewing` Handoff:** Connects gallery staging checks directly into HouseSigma's sticky brokerage form so agents arrive with exact walls to measure.
