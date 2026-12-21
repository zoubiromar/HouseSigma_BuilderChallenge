# Finalist: Room Truth

Slug: `finalist-room-truth`. Written 17 December 2026 (America/Toronto) from `research/04-refinement-brief.md`. Read first: `00-brief.md`, `01-dossier.md`, all of `round1/`, `round3/judge-calibration.md`. Sources synthesised: Lab C concept 1, "Ghost-Overlay Room Truth & Fit" (`round2/lab-c-spatial-simulation.md`); Lab D concept 8, "The Move-Up Mirror" (`round2/lab-d-wildcard.md`); Lab B concept 9, "The Missing Inch" (`round2/lab-b-ai-builder.md`); English user-voice Seed 2, "Real Photo Mode" (`round1/english-user-voice.md`); the global report's top-ranked pattern (`round1/global-competitors.md`, pattern 1). Lab A (`round2/lab-a-delight-clarity.md`) landed while I was writing. Its top concept, #1 "Your Place, Overlaid", is a **fourth independent arrival** at this idea. It reached the same "rooms side by side, not a floor plan" rule and the same 532 disagreement band on its own. I've folded it in below. `round3/judge-verdict-1.md` had **not** landed at my last pull before committing.

Facts carry a link and a read date. **Inference** marks inferences. Everything in the prototype is mock data modelled on public listing patterns and is labelled as mock.

---

## 1. Name and one-line pitch

**Room Truth**

The Rooms tab, drawn to scale: drop in your own furniture, see where this unit's own records disagree, and send the agent the one wall worth measuring.

### What I kept from each source, and what I cut

The six sources describe one idea from six angles. Put together, they make a weekend build. I kept one moment: a buyer on a shortlisted condo's listing page, before booking a viewing, asking "will my life fit in here?" Each ingredient below had to serve that moment and take less than an hour to build.

| Ingredient | Source | Verdict | Why it earns its place, or why it is cut |
| --- | --- | --- | --- |
| Rooms table drawn as to-scale room tiles | Lab C #1; global pattern 1 | **Core** | It's the visual jump from text to picture. It uses a field PropTx has required since 1 Mar 2025, so no new data is needed. |
| Rooms drawn as **separate tiles, never arranged into a floor plan** | My call (departs from Lab C's sketch) | **Core rule** | MLS doesn't say which room is next to which. A plan-like layout would invent geometry, the lethal sin in dossier §7. Separate tiles are honest, and the panel can see that choice in one glance. |
| True-size furniture with walkway rings | Brief's own bar; IKEA Kreativ rulers | **Core** | Fixed-size objects answer the buyer's real question. Walkway rings turn the answer into a visible gap in centimetres, not a "fits" stamp. |
| This unit's **earlier room records** overlaid and scrubbable (532: 3.80 m in 2018, 3.17 m in 2026) | Lab C ghost; Lab B scrub | **Core, and the first click** | Only HouseSigma has this: it keeps past listings' room tables. It turns the unknown into the best moment of the demo. |
| Ask for a measurement **only when the answer changes the verdict** | Lab B "Missing Inch" | **Core rule** | This keeps the agent ask small and credible. A wall gets flagged only when the buyer's own arrangement fits on one record and fails on the other. |
| Check attached to **Schedule Viewing**; agent answers; client sees the answer | Lab C handoff; Lab B loop | **Core** | The ops gain. The request arrives as "measure this wall, needs 3.73 m" instead of three blank fields. |
| Duplicate rows (806), "Combined w/ Living" den (532), no rows (lease), board-gated rows (BC) | Coordinator findings | **Edge states** | Each is a real quirk, and each costs one fixture and one message to show. |
| My Home / Move-Up Mirror ("60 cm narrower than yours") | Lab D #8; Lab A #1 | **Cut to v2 (first item)** | Two labs made the buyer's own home the ruler. It's a strong twist, but it needs a claimed home, that home's own past listing, and room matching across two properties. Lab A names "few claimed homes have a past listing with rooms" as its own biggest risk. It excludes renters, and its "I'd need to sell" lead checkbox can read as harvesting in a panel. Furniture serves every buyer and renter, and it's the brief's own bar. The cheap bridge, if the panel wants the bundle hook, is one more tray item, "My current bedroom (from My Home)". It's dragged like a bed and drawn as a dashed ghost, with no import screen. |
| Evidence-only "Staged" chip and empty-twin slider | Lab A #2 | **Cut (v2 #3)** | It's a better photo idea than a detector, but it's a second core interaction on a second surface (the gallery). |
| Staged hero photo with scale wireframes projected onto it | Lab C "Scale Wire"; Seed 2 | **Cut** | Putting true-size furniture into a photo needs camera position and lens data we don't have. It would fake scale, which is the exact complaint being fixed. |
| "Real photos only" toggle and staged/AI badges | Seed 2 | **Cut (v2, labels only)** | Automatic detection can wrongly accuse honest wide-angle shots (judge red flag 9). Labelling is the listing brokerage's duty under RECO. The staged 806 hero and RECO guidance stay in the **why now**, not in the build. |
| SigmaAI chip "Will my bed fit?" | Implied by the dossier's text-to-visual framing | **Cut (v2 entry point)** | Chat shipped on 1 Dec 2026. Another chat surface reads as no judgment. The canvas is what a chip would open later. |
| Room-by-room photo tagging, 3D, ceiling height, sunlight | Lab C | **Cut** | Each is a separate afternoon. |

---

## 2. How I addressed the judge

`research/round3/judge-verdict-1.md` had not landed when I checked before committing. I built the package against the calibration memo's hard constraints and red flags instead:

- **Faking data (red flag 1):** no floor plan, no room adjacency, no exact square footage, no $/sq ft. Rooms are separate rectangles with a permanent "not a floor plan" label.
- **Over-scope (red flag 2):** one moment, five states, four interactions. I cut the Move-Up Mirror, Scale Wire, Real Photo Mode and the SigmaAI chip, and say why in §1.
- **Duplicating shipped work (red flag 3):** the Redesign Visualizer restyles looks. This measures space, and it lives on the web Rooms tab, where the visualizer doesn't exist.
- **Unlabelled staging or fake scale (red flag 9):** no furniture is drawn on photos, and there's no "AI detected" stamp.
- **Uncertainty shown, not claimed (red flag 7):** the first click is a disagreement between records. The verdict can only be "depends", and it never says "fits" without "on these numbers".
- **Sales' Tuesday:** the viewing request carries one wall, one threshold and one input box, so the agent gains no new tool.

When the verdict lands, I will add one line per instruction here and apply every one.

---

## 3. Problem ticket

**Title:** Buyers can't tell what fits from the Rooms tab, and viewing requests arrive without the question that would settle it.

**Problem statement.** Toronto-area listings must give dimensions for every room, but HouseSigma shows them as a plain text table. Exact square footage is broker-only, so the public sees a 100 sq ft range. Photos are often wide-angle or staged, and on 806 - 90 Stadium Rd the staged hero photo has no label. A buyer who wants to know whether their bed, desk or sofa fits has to do the arithmetic themselves, trust a photo, or book a viewing to find out. HouseSigma keeps earlier listings of the same unit, and their room tables sometimes disagree, but nothing on the page shows that. When the buyer does book, the Schedule Viewing form carries name, phone, email and a prefilled line. The question that made them hesitate doesn't reach the agent. **Inference:** the agent's first call is discovery, and the disputed wall goes unmeasured.

**Who is affected, and when.**
- Condo buyers and renters, while comparing a shortlist before booking. The strongest case is a "2+1" or "1+1" unit, or a unit whose earlier records disagree.
- HouseSigma agents, on the first call after a request and at the showing itself.
- Ops, when a viewing that "didn't fit" becomes a wasted trip, a cancelled second showing or a complaint. **Inference:** no public data on this.

**Evidence.** All read on 17 December 2026 (Toronto). "Via" names the round-1 file where the claim was first verified.

| # | Claim | Source | Read | Via |
| --- | --- | --- | --- | --- |
| 1 | PropTx has required dimensions for every room since 1 Mar 2025. Finished square footage is mandatory but broker-only, so public sites show a range. | [OnePoint, 5 Feb 2025](https://www.onepointar.ca/post/proptx-q1-system-enhancements); [KW Portfolio, 12 Feb 2025](https://www.kwportfolio.ca/trreb-updates/new-mandatory-fields-take-effect-february-18) | 17 Dec 2026 | coordinator findings §3 |
| 2 | The Rooms tab is a plain text table with a metres/feet toggle and tags such as "Combined w/Living". | [806 - 90 Stadium Rd](https://housesigma.com/on/toronto-real-estate/806-90-stadium-rd/home/dXawjy4l6JmyrR18/?id_listing=5VXv3l5a5dVYj2q8) | 17 Dec 2026 | coordinator findings §1 |
| 3 | On 806, the living room and kitchen are both 5.23 × 4.75 m. Summing every row gives 799 sq ft, the top of the 700–799 range; counting the shared space once gives 532 sq ft. | same listing | 17 Dec 2026 | coordinator findings §1 |
| 4 | 532 - 90 Stadium is listed as 2+1. The den is 2.33 × 2.15 m, "Combined w/Living". A queen leaves 30 cm at the foot. The rooms total 654 sq ft against an 800–899 range. | [532 - 90 Stadium Rd](https://housesigma.com/on/toronto-real-estate/532-90-stadium-rd/home/ZNkKJ3JepVN7d4V6/) | 17 Dec 2026 | coordinator findings §1 |
| 5 | The same unit's 2018 listing gives the master bedroom as 3.80 × 3.30 m; the 2026 listing gives the primary bedroom as 3.17 × 3.3 m, and 3.17 is also Bedroom 2's width. | same listing, via Listing History (signed in) | 17 Dec 2026 | coordinator findings §1 |
| 6 | 806's hero photo is furnished; the other 43 show the unit empty; there is no staging label on the page. This is an inference that the photo is staged. | 806 listing | 17 Dec 2026 | coordinator findings §1 |
| 7 | RECO guidance says staged and AI-altered images must be clearly labelled and leave consumers no doubt about what's real. | [RECO AI guidance, 22 Oct 2026](https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-guidance-use-of-artificial-intelligence/); [For the Record, Dec 2026](https://www.reco.on.ca/news/for-the-record-december-2026/) | 17 Dec 2026 | coordinator findings §3 |
| 8 | An association leader says the main staging complaint is scale: a queen appears to fit where a single bed won't. | [Cottage Life, 16 Dec 2026](https://cottagelife.com/realestate/real-estate-council-of-ontario-stepping-in-to-put-better-safeguards-on-ai-generated-photos-of-property-listings/) | 17 Dec 2026 | coordinator findings §3 |
| 9 | Buyers call square-footage ranges too vague to judge livability; one says a 20% swing decides whether a table fits. | [r/TorontoRealEstate, 25 May 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1tne77m/why_is_the_sqfootage_in_the_listings_so_vague/) | 17 Dec 2026 | coordinator findings §4 |
| 10 | "1+1" units are marketed as two bedrooms; one commenter found one floor plan in 20 listings. | [r/TorontoRealEstate, 22 Mar 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1s10yhh/buyers_beware_realtors_continue_to_post_11_as_2/) | 17 Dec 2026 | coordinator findings §4 |
| 11 | A 157-point thread asks for a way to see only the real home; on a HouseSigma listing, a commenter found units 10–20% smaller in person. | [r/RealEstateCanada, 27 Feb 2026](https://www.reddit.com/r/RealEstateCanada/comments/1rg5v2j/realtorca_and_virtually_stagedai_altered_photos/); [r/HouseSigmaBlunders, 26 Feb 2026](https://www.reddit.com/r/HouseSigmaBlunders/comments/1rfjmhm/misleading_photos_223_12_borden_street/) | 17 Dec 2026 | english-user-voice Pain 2 |
| 12 | The Redesign Visualizer (iOS 7.37.0, 28 May 2026) restyles floors and walls in a photo. It's app-only and doesn't measure. | [App Store version history](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256) | 17 Dec 2026 | housesigma-teardown §4 |
| 13 | Schedule Viewing has name, phone, email and a prefilled message, with no time, party, budget or questions. The lease form is the same. | [138 Bonis Ave #1621](https://housesigma.com/on/scarborough-real-estate/1621-138-bonis-avenue/home/DO1w3WqdbmOy8Jg0/?id_listing=NkKJ3JJK0E63d4V6); [170 Sumach St #521 (lease)](https://housesigma.com/on/toronto-real-estate/521-170-sumach-st/home/VaD6p780OOn7wRQr/?id_listing=xLkv3V1Oxj67DBNr) | 17 Dec 2026 | agent-and-brokerage |
| 14 | Claim Your Home and the My Home page shipped on 16 Jul 2026. | [App Store version history](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256) | 17 Dec 2026 | coordinator findings §2 |
| 15 | The AI Builder, Operations role measures success in hours saved, turnaround time and error rates. | [Posting](https://team.housesigma.com/job_posting/ai-builder-operations/) | 17 Dec 2026 | judge-calibration §1.2 |
| 16 | SigmaAI's "What should I watch out for?" already spots kitchen and dining listed with identical dimensions, but it delivers this as a long block of text. | HouseSigma listing, signed in | 17 Dec 2026 | coordinator findings §1 |

**What exists today.**
- *HouseSigma:* a Rooms text table with a metres/feet toggle; SigmaAI text that sometimes catches duplicate rows; the app-only Redesign Visualizer, which restyles; floor plans and virtual tours in HouseSigma's own seller package ([sell page, 6 Mar 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)); Listing History that opens past listings with their own room tables; a three-field Schedule Viewing form.
- *Competitors:* [IKEA Kreativ](https://www.ikea.com/us/en/customer-service/knowledge/articles/d353aa22-f10b-43c3-8282-6234045432df.html) has true-scale furniture and spacing rulers, but needs a room scan. [Matterport Property Intelligence](https://matterport.com/features/property-intelligence) gives wall lengths, but only where a scan exists. [Plintus.ai](https://plintus.ai/nl/plattegrond-in-3d) turns plans into 3D with length-source badges, but needs a plan. Domain offers room hotspots on floor plans (global-competitors). Per dossier §3, none of the sampled products works from a plain MLS room table, and none cross-checks a unit's own past records.

**Impact, with explicit assumptions and no invented volumes.**
- *Reach (fact plus inference):* every Toronto-area listing created since 1 Mar 2025 must carry room rows (evidence 1). **Inference:** most active GTA condo listings can be drawn. Leases and BC are partial (see the edge states).
- *Agent minutes per request:* saved minutes = (requests that arrive with a check) × (discovery minutes avoided per request). HouseSigma fills in both numbers from its CRM. I don't have them.
- *Wasted viewings:* avoided trips = (requests where the buyer opened the canvas and chose not to book for a size reason) × (agent and client time per showing). This can be measured as a "doesn't fit" exit reason. There is no baseline today.
- *Record errors found:* checks answered with a measurement that matches neither record count toward HouseSigma's data quality. The count is unknown until it runs.

**Primary metric.** The share of Schedule Viewing requests, from listings with a Rooms table, that arrive with at least one specific check attached, such as a wall to measure, a question about an unknown, or a request for room sizes.

**Guardrail metrics.**
1. **Schedule Viewing submission rate** on listings where the to-scale view was opened, compared with listings where it wasn't, within an A/B split. It must not fall, because the check is optional.
2. **Agent time to first reply** on requests with checks, compared with requests without. It must not rise, because the check must not turn into homework that delays the reply.

**Non-goals.** Floor plans or room adjacency; exact or computed square footage; $/sq ft; certifying that anything "fits"; labelling or detecting staged photos; overlaying furniture on photos; publishing agent measurements on the public listing; a new chat; a mobile app build; sunlight; Chinese localisation in the prototype. Chinese would be a string file in production.

**Risks.**
- *False precision.* Users may read the tiles as a survey. Mitigation: a permanent "not a floor plan" banner, "on these numbers" in every verdict, and dashed walls where the record is silent.
- *Listing-agent friction, including HouseSigma's own listing agents.* "Records disagree" could read as an accusation. Mitigation: it appears only inside the Rooms tab, never on search cards, and is worded as a record difference with no blame. **Inference:** framed as a pre-publish check for HouseSigma's listing team, it's help with RECO compliance, not a public call-out (v2).
- *How often records disagree.* If 532 is rare, the headline moment is an anecdote. The fit test still works on any single table, and duplicate rows, "combined" dens and missing rows are separate flags.
- *Room matching across years* ("Master" versus "Primary"). A wrong match produces a false disagreement. Mitigation: the match is shown as a suggestion with a "not the same room" override, and a low-confidence match means the rooms are shown separately.
- *Agents can't or won't measure.* "Couldn't measure" is a first-class status, and the client is told why.

**Open questions only HouseSigma can answer.**
1. What share of active GTA condo listings have an earlier listing of the same unit with room rows, and in what share do the matched rooms differ by more than 10 cm?
2. Are past listings' room rows within the board display rights for the viewer who can already open that past listing? Are they within those rights for a signed-out visitor?
3. Where does the Schedule Viewing message land internally (CRM field, email, assignment queue), and can a structured "check" object ride along without a new tool?
4. How long is a typical first call after a request today, and how much of it is discovery?
5. Do HouseSigma agents carry laser measures, and would they answer a measurement check before or during the showing?
6. Can the matching and anomaly step run on the harness engineering built for SigmaAI, in batch, per listing?
7. Would the listing team want the same "records disagree" check before a HouseSigma listing goes live?

---

## 4. Product note

Toronto-area listings have had to give every room's dimensions since March 2025, yet buyers still can't tell what fits. Exact square footage never reaches public sites, so they see "700–799", and staged photos make rooms look bigger than they are. That was the fastest-growing complaint of 2026, and RECO now has guidance on it. HouseSigma already holds better data and shows it as text. Room Truth draws the Rooms tab to scale, lets a buyer drop in their own bed or desk, and cross-checks the unit's earlier listings. When those records disagree (532 - 90 Stadium's primary bedroom is 3.80 m wide in 2018 and 3.17 m in 2026), it doesn't pick one. It shows both and asks for the one measurement that decides.

The gain lands on both sides of the same viewing request. The buyer skips viewings that were never going to fit, or books knowing exactly what to check. The agent receives "measure this wall: needs 3.73 m" instead of a blank three-field form, answers in seconds, and the answer appears on the client's screen. Success is the share of requests that arrive with a specific check, without fewer requests or slower first replies. I haven't invented volumes: HouseSigma can price each avoided viewing and shortened call from its own logs.

---

## 5. Prototype spec

### Where it lives

On the **desktop listing page**, in the existing **Key Facts / Details / Rooms** tab group, with a new **Table | To scale** switch inside Rooms. The table stays the default. It hands off to the existing sticky **Schedule Viewing** sidebar ("Tour with HouseSigma Agent"). Nothing else on the page changes. The page is a mock HouseSigma listing shell, with the header, price, Key Facts and sidebar rebuilt roughly. Visual polish isn't scored.

### Layout principle

Rooms appear as **separate to-scale tiles on a 10 cm grid, in table order**, each labelled with its name, level and dimensions. A fixed banner reads: *"Drawn from the listing's room table. Not a floor plan: room positions, doors, windows and closets are not in the record."* Tiles share one scale, so a 2.33 m den is visibly small next to a 5.80 m living room. That contrast is the first visual payoff.

### Screens and states (five states, four interactions)

**State 1: Draw to scale. This is the first click, and it reveals an unknown.**
- *Trigger:* the buyer clicks **To scale** in the Rooms tab on 532 - 90 Stadium Rd (mock).
- *Components:* room tiles animate out of the table rows. A **record chip row** reads `2026 listing · 2018 listing` and shows that the unit has two room records. One tile stands out: **Primary Bedroom** has an amber hatched band between two wall positions, labelled *"This unit's records disagree: 3.17 m (2026) · 3.80 m (2018)."* A small "why?" link opens: *"3.17 m is also Bedroom 2's listed width. That can mean a copy error. It can also be correct. Only a tape measure knows."*
- *Room match chip:* *"2018 'Master' → 2026 'Primary Bedroom' · matched (suggested)"* with a **Not the same room** link. Clicking the link splits the two rooms into separate tiles and removes the disagreement.
- *Size line under the tiles:* *"Room rows add up to 654 ft². Listed size: 800–899 ft². Bathrooms, halls and closets have no rows."* The app gives no $/sq ft and no "true size".

**State 2: Your things. Drag true-size furniture into a room.**
- *Components:* a **Your things** tray holds fixed-size items: Queen 152 × 203 cm, King 193 × 203 cm, Double 137 × 191 cm, Desk 100 × 50 cm with a 70 cm chair zone, 84″ sofa 213 × 90 cm, and **Custom** (width × length in cm). The sizes are standard Canadian mattress and common furniture sizes, and they're editable.
- *Interaction:* drag an item into a tile, rotate it with **R** or a tap, and release it near a wall to snap it there. Each item draws a **walkway ring**: 60 cm for beds and sofas, 70 cm chair zone for desks. The ring turns red where it hits a wall or another item, labelled with the real gap (e.g. *"14 cm, guide 70 cm"*). The guide distances are editable rules of thumb, labelled as guides.
- *Verdict panel (per room):* shows one line per record. The word "fits" only appears with *"on these numbers"*.
  - Both pass: *"Works on both records · doors and windows unchecked."*
  - Both fail: *"Doesn't work on either record."* Each gap is shown in cm.
  - Split: *"Depends on which record is right."* A **Measure this wall** button appears, with the computed threshold: *"Works if the side listed as 3.17 m is at least 3.73 m."*
- *Demo arrangement (mock):* a king bed with its head on the top wall and a 60 cm walkway on the left (x = 0.60–2.53 m), plus a desk snapped to the right wall. At 3.17 m the chair zone is 14 cm (fail). At 3.80 m it is 77 cm (pass). The threshold is 0.60 + 1.93 + 0.70 + 0.50 = **3.73 m**.

**State 3: Scrub the record.**
- *Component:* a slider under the room, running **2026 ⟷ 2018**. The disputed wall slides between 3.17 m and 3.80 m. Wall-snapped furniture rides with the wall, so the desk glides away from the bed. The chair-zone ring turns from red to amber to green, crossing a tick marked **3.73 m**.
- *Rule:* the slider shows the range the records allow. It never lets the buyer "choose" a truth, and the verdict stays on "Depends" until someone measures.

**State 4: Ask the agent to measure. The check is attached to Schedule Viewing.**
- *Trigger:* **Measure this wall**, or **Ask about this room** on any flagged tile.
- *Sidebar changes:* the three existing fields stay exactly as they are. A new collapsible block, **Checks for your viewing (optional)**, lists the attached items. Each can be removed with ×. Nothing is required.
  1. *"Primary bedroom: measure the side listed as 3.17 m (2018 listing: 3.80 m). My bed + desk need ≥ 3.73 m."*
  2. *"Den: is it walled or open to the living room? The listing tags it 'Combined w/ Living'."*
- *Preview toggle:* **What the agent receives** shows the request as the agent would see it. The prototype doesn't submit anything.

**State 5: Same record, three lenses (Client | Agent | Ops).**
- *Agent lens:* a request card with the listing, the client's preferred contact, and the checks. Each check has one input, `Measured: [ ] m`, plus **Couldn't measure** and a reason dropdown: no access, furniture in the way, other. There is nothing else to fill in.
- *Interaction:* the agent types **3.78** and presses Enter.
- *Client lens updates:* the disputed band collapses to a solid wall at 3.78 m, labelled *"Measured by your HouseSigma agent · 19 Dec 2026 (mock)"*. The verdict becomes *"Works on the measured width · 5 cm spare · doors and windows unchecked."*
- *Ops lens:* a single strip for the same request: `Checks attached 2 · answered 1 · open 1 · request age 0 h 42 m (mock)`. This is a view of the same record, not a new queue.

### Uncertainty and edge cases: exactly what the UI shows

| Case | Fixture | What the UI shows |
| --- | --- | --- |
| Two records disagree on a matched room | 532 primary | An amber hatched band between both wall positions, with the label *"Records disagree: 3.17 m (2026) · 3.80 m (2018)."* The verdict can't be better than "Depends" until measured. |
| One value matches another room's dimension | 532: 3.17 = Bedroom 2 width | An info note: *"Also Bedroom 2's width. Could be a copy error, could be true."* No conclusion is drawn. |
| Room renamed across years, matched confidently | Master → Primary Bedroom | A chip reading *"matched (suggested)"* plus **Not the same room**. |
| Room match uncertain | mock 2018 "Bedroom 3" vs 2026 "Den" | *"We can't tell if these are the same room. Shown separately."* Both tiles are drawn; no disagreement band. |
| Identical rows for two rooms | 806 living & kitchen 5.23 × 4.75 | One tile with a double outline: *"Living and Kitchen list the same 5.23 × 4.75 m, likely one open space listed twice. Drawn once."* A **Show as listed** toggle draws both. Size line: *"Rows add up to 799 ft² as listed, or 532 ft² with the shared space counted once. Listed: 700–799 ft²."* |
| Den tagged "Combined w/ Living" and counted as "+1" | 532 den 2.33 × 2.15 | The tile has dashed walls: *"No walls or door in the record, listed as 'combined with living'. The '+1' in 2+1 is this den."* A queen dropped in shows *"30 cm at the foot, guide 60 cm."* It's never labelled "not a bedroom"; it just shows the gaps. |
| A row with one dimension missing or zero | mock 806 "Locker" | A grey tile: *"Size not listed. Can't draw."* It's excluded from the size line, with a note. |
| No room rows at all | mock lease | The whole tab shows an empty state: *"This listing has no room sizes. Nothing to draw, and we won't guess."* Button: **Ask the agent for room sizes**, which adds a check to the viewing request. |
| Board-gated rows | mock BC listing | The existing agreement gate stays. The canvas reads: *"Room sizes appear after you accept the board's terms."* No tiles are drawn before acceptance. There's no new prompt. |
| Only one record for the unit | mock 806 | No slider or record chips, and a quiet line: *"One record for this unit. Nothing to cross-check."* |
| Furniture larger than the room in every orientation | King in 532 den | A red outline: *"Won't fit in any orientation on these numbers."* |
| Feet vs metres | any | The existing toggle drives every label. Thresholds show both units: *"3.73 m (12′ 3″)."* |
| Rooms that aren't rectangles | all | Covered by the banner: *"Rooms are drawn as rectangles; alcoves and L-shapes aren't in the record."* |
| Agent can't measure | State 5 | The client sees: *"Your agent couldn't measure: furniture in the way. Still depends on which record is right."* Nothing is guessed. |
| Measurement matches neither record | agent types 3.50 | The verdict is recomputed, with the note *"Measured 3.50 m, which differs from both listings."* Ops strip flags: *"record mismatch found."* |
| Past record not visible to this viewer | signed-out fixture | The current table is drawn with no record chips. The comparison appears only where Listing History already shows that past listing to this user. There's no new sign-in prompt. |

### Where AI sits, in the product and in the prototype

- *Product:* an LLM step runs once per listing, in batch. It normalises room rows (units, name variants, "Combined w/" tags), **matches rooms across a unit's records** with a confidence score, and flags anomalies: identical rows, values copied from another room, rows that sum above the range. It writes the one-line check text. The fit geometry is deterministic code, not AI. **Inference:** this is the same insight SigmaAI already produces as text (evidence 16), moved to where it changes a decision.
- *Prototype:* the matching and anomaly outputs are **replayed from fixtures** produced by a real prompt run during the build, including one low-confidence match that the UI must handle. There are no live API calls, so the demo can't drift.

### Mock data (all records are mock; patterns from coordinator findings)

JSON Schema (draft 2020-12, abridged to the fields the prototype reads):

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "RoomTruthListing",
  "type": "object",
  "required": ["mock", "listingId", "address", "status", "bedsLabel", "sizeRangeFt2", "records", "matches", "anomalies", "viewingRequest"],
  "properties": {
    "mock": { "const": true },
    "listingId": { "type": "string" },
    "address": { "type": "string" },
    "status": { "enum": ["for_sale", "for_lease"] },
    "bedsLabel": { "type": "string", "examples": ["2+1"] },
    "sizeRangeFt2": { "type": ["array", "null"], "items": { "type": "integer" }, "minItems": 2, "maxItems": 2 },
    "boardGate": { "enum": ["none", "agreement_required"], "default": "none" },
    "records": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["recordId", "listedYear", "isCurrent", "visibleToViewer", "rooms"],
        "properties": {
          "recordId": { "type": "string" },
          "listedYear": { "type": "integer" },
          "isCurrent": { "type": "boolean" },
          "visibleToViewer": { "type": "boolean", "description": "Mirrors whether Listing History already shows this record to this viewer" },
          "rooms": {
            "type": "array",
            "items": {
              "type": "object",
              "required": ["roomId", "name", "level"],
              "properties": {
                "roomId": { "type": "string" },
                "name": { "type": "string" },
                "level": { "type": "string" },
                "widthM": { "type": ["number", "null"] },
                "lengthM": { "type": ["number", "null"] },
                "tags": { "type": "array", "items": { "type": "string" } }
              }
            }
          }
        }
      }
    },
    "matches": {
      "type": "array",
      "description": "AI output, replayed. One entry per cross-record room pair considered.",
      "items": {
        "type": "object",
        "required": ["currentRoomId", "pastRecordId", "pastRoomId", "confidence", "decision"],
        "properties": {
          "currentRoomId": { "type": "string" },
          "pastRecordId": { "type": "string" },
          "pastRoomId": { "type": "string" },
          "confidence": { "type": "number", "minimum": 0, "maximum": 1 },
          "decision": { "enum": ["same_room_suggested", "show_separately"] },
          "reason": { "type": "string" }
        }
      }
    },
    "anomalies": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["type", "roomIds", "message"],
        "properties": {
          "type": { "enum": ["records_disagree", "value_matches_other_room", "identical_rows", "combined_space", "dimension_missing", "no_rows", "rows_exceed_range"] },
          "roomIds": { "type": "array", "items": { "type": "string" } },
          "message": { "type": "string" }
        }
      }
    },
    "viewingRequest": {
      "type": "object",
      "required": ["fields", "checks"],
      "properties": {
        "fields": { "type": "object", "properties": { "name": { "type": "string" }, "phone": { "type": "string" }, "email": { "type": "string" }, "message": { "type": "string" } } },
        "checks": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["checkId", "kind", "text", "status"],
            "properties": {
              "checkId": { "type": "string" },
              "kind": { "enum": ["measure_wall", "ask_about_room", "ask_for_room_sizes"] },
              "roomId": { "type": "string" },
              "candidateValuesM": { "type": "array", "items": { "type": "number" } },
              "thresholdM": { "type": ["number", "null"] },
              "text": { "type": "string" },
              "status": { "enum": ["attached", "measured", "could_not_measure", "answered"] },
              "measuredM": { "type": ["number", "null"] },
              "measuredBy": { "type": ["string", "null"] },
              "measuredAt": { "type": ["string", "null"], "format": "date" },
              "reason": { "type": ["string", "null"] }
            }
          }
        }
      }
    }
  }
}
```

Furniture presets live in a separate `furniture.json`: `{ id, label, widthCm, lengthCm, clearanceCm, clearanceKind: "walkway" | "chair_zone" }`.

**Sample record A: mock, modelled on 532 - 90 Stadium Rd (two records that disagree).** The Living, Primary and Den values and the 3.17 m Bedroom 2 width are from the observed listing. The other rows are mock, chosen so the 2026 rows total the observed 654 ft².

```json
{
  "mock": true,
  "listingId": "MOCK-532-2026",
  "address": "532 - 90 Stadium Rd, Toronto (mock)",
  "status": "for_sale",
  "bedsLabel": "2+1",
  "sizeRangeFt2": [800, 899],
  "boardGate": "none",
  "records": [
    { "recordId": "r2026", "listedYear": 2026, "isCurrent": true, "visibleToViewer": true, "rooms": [
      { "roomId": "liv", "name": "Living Room", "level": "Main", "widthM": 5.8, "lengthM": 3.6, "tags": [] },
      { "roomId": "pri", "name": "Primary Bedroom", "level": "Main", "widthM": 3.17, "lengthM": 3.3, "tags": ["4 Pc Ensuite"] },
      { "roomId": "b2", "name": "Bedroom 2", "level": "Main", "widthM": 3.17, "lengthM": 2.9, "tags": [] },
      { "roomId": "den", "name": "Den", "level": "Main", "widthM": 2.33, "lengthM": 2.15, "tags": ["Combined w/Living"] },
      { "roomId": "kit", "name": "Kitchen", "level": "Main", "widthM": 3.05, "lengthM": 2.44, "tags": [] },
      { "roomId": "din", "name": "Dining Room", "level": "Main", "widthM": 3.05, "lengthM": 2.55, "tags": ["Combined w/Kitchen"] }
    ]},
    { "recordId": "r2018", "listedYear": 2018, "isCurrent": false, "visibleToViewer": true, "rooms": [
      { "roomId": "liv18", "name": "Living", "level": "Main", "widthM": 5.8, "lengthM": 3.69, "tags": [] },
      { "roomId": "mst18", "name": "Master", "level": "Main", "widthM": 3.8, "lengthM": 3.3, "tags": ["Ensuite"] },
      { "roomId": "b2_18", "name": "2nd Br", "level": "Main", "widthM": 3.17, "lengthM": 2.9, "tags": [] },
      { "roomId": "den18", "name": "Den", "level": "Main", "widthM": 2.33, "lengthM": 2.15, "tags": [] }
    ]}
  ],
  "matches": [
    { "currentRoomId": "pri", "pastRecordId": "r2018", "pastRoomId": "mst18", "confidence": 0.86, "decision": "same_room_suggested", "reason": "Master/Primary naming change; both have ensuite; one dimension identical (3.3)" },
    { "currentRoomId": "liv", "pastRecordId": "r2018", "pastRoomId": "liv18", "confidence": 0.93, "decision": "same_room_suggested", "reason": "Same name family; 5.8 identical; 3.6 vs 3.69 within rounding" }
  ],
  "anomalies": [
    { "type": "records_disagree", "roomIds": ["pri", "mst18"], "message": "3.17 m (2026) vs 3.80 m (2018)" },
    { "type": "value_matches_other_room", "roomIds": ["pri", "b2"], "message": "3.17 m is also Bedroom 2's listed width" },
    { "type": "combined_space", "roomIds": ["den"], "message": "Den tagged Combined w/Living; counted as the +1" }
  ],
  "viewingRequest": {
    "fields": { "name": "", "phone": "", "email": "", "message": "I'd like to view MOCK-532-2026." },
    "checks": [
      { "checkId": "c1", "kind": "measure_wall", "roomId": "pri", "candidateValuesM": [3.17, 3.8], "thresholdM": 3.73, "text": "Primary bedroom: measure the side listed as 3.17 m (2018 listing: 3.80 m). Bed + desk need at least 3.73 m.", "status": "attached", "measuredM": null, "measuredBy": null, "measuredAt": null, "reason": null },
      { "checkId": "c2", "kind": "ask_about_room", "roomId": "den", "candidateValuesM": [], "thresholdM": null, "text": "Den: walled or open to the living room? Listing tags it Combined w/Living.", "status": "attached", "measuredM": null, "measuredBy": null, "measuredAt": null, "reason": null }
    ]
  }
}
```

The 2.33 m and 2.15 m den values are unchanged between records, so there is no disagreement on the den. That's deliberate: the mock shows a cross-check that agrees, not only one that doesn't.

**Sample record B: mock, modelled on 806 - 90 Stadium Rd (identical rows, one record, missing dimension).** Living, Kitchen and Primary are observed. The others are mock, chosen so the rows total 799 ft² as listed and 532 ft² with the shared space counted once.

```json
{
  "mock": true,
  "listingId": "MOCK-806-2026",
  "address": "806 - 90 Stadium Rd, Toronto (mock)",
  "status": "for_sale",
  "bedsLabel": "2",
  "sizeRangeFt2": [700, 799],
  "records": [
    { "recordId": "r2026", "listedYear": 2026, "isCurrent": true, "visibleToViewer": true, "rooms": [
      { "roomId": "liv", "name": "Living Room", "level": "Main", "widthM": 5.23, "lengthM": 4.75, "tags": [] },
      { "roomId": "kit", "name": "Kitchen", "level": "Main", "widthM": 5.23, "lengthM": 4.75, "tags": [] },
      { "roomId": "pri", "name": "Primary Bedroom", "level": "Main", "widthM": 3.69, "lengthM": 2.95, "tags": [] },
      { "roomId": "b2", "name": "Bedroom 2", "level": "Main", "widthM": 3.05, "lengthM": 2.74, "tags": [] },
      { "roomId": "foy", "name": "Foyer", "level": "Main", "widthM": 2.3, "lengthM": 2.3, "tags": [] },
      { "roomId": "lkr", "name": "Locker", "level": "Lower", "widthM": null, "lengthM": null, "tags": [] }
    ]}
  ],
  "matches": [],
  "anomalies": [
    { "type": "identical_rows", "roomIds": ["liv", "kit"], "message": "Living and Kitchen both 5.23 x 4.75 m; likely one open space listed twice" },
    { "type": "dimension_missing", "roomIds": ["lkr"], "message": "Size not listed" }
  ],
  "viewingRequest": { "fields": { "name": "", "phone": "", "email": "", "message": "I'd like to view MOCK-806-2026." }, "checks": [] }
}
```

**Sample record C: mock lease with no room rows.** The pattern is from the coordinator's note that leased listings may have no room rows.

```json
{
  "mock": true,
  "listingId": "MOCK-LEASE-NOROWS",
  "address": "Unit 1204, mock lease, Toronto",
  "status": "for_lease",
  "bedsLabel": "1+1",
  "sizeRangeFt2": [500, 599],
  "records": [ { "recordId": "r2026", "listedYear": 2026, "isCurrent": true, "visibleToViewer": true, "rooms": [] } ],
  "matches": [],
  "anomalies": [ { "type": "no_rows", "roomIds": [], "message": "No room sizes listed" } ],
  "viewingRequest": {
    "fields": { "name": "", "phone": "", "email": "", "message": "I'd like to view MOCK-LEASE-NOROWS." },
    "checks": [ { "checkId": "c1", "kind": "ask_for_room_sizes", "text": "Could you share room sizes, or measure the bedroom and den?", "status": "attached", "measuredM": null, "measuredBy": null, "measuredAt": null, "reason": null, "thresholdM": null, "candidateValuesM": [] } ]
  }
}
```

A BC board-gated variant is record A with `"boardGate": "agreement_required"`. A signed-out variant sets `r2018.visibleToViewer` to false.

### Deliberately not built

- Floor-plan inference, room adjacency, doors and windows, or 3D.
- Furniture on photos, staging detection, a "real photos only" toggle.
- The My Home / Move-Up Mirror.
- A SigmaAI chip or any chat.
- Live LLM calls (outputs are replayed), sign-in, or real form submission.
- Notifications, an ops queue beyond the one-line strip, CRM integration.
- A mobile layout, Chinese strings, sunlight, ceiling height.
- Publishing agent measurements to the public listing.

### v2, in the order I'd ship it

1. **Move-Up Mirror (Lab D #8 / Lab A #1).** Step one is a single "My current bedroom" tray item drawn as a dashed ghost. Step two is "Use my home's rooms", which imports the room table from the user's claimed home's past listing, so every listing is compared with the space they have now, room by room. Owner-buyers are the 1% bundle audience ([sell page](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)). Any "I'd need to sell" signal to an agent stays an explicit, unticked opt-in.
2. **Listing-team pre-publish check.** HouseSigma's own listing agents see "records disagree / rows listed twice / staging label missing" before a listing goes live. This is the RECO-compliance version of the same engine.
3. **Earlier-photo pairing.** On the staged hero, show "earlier listing photo of this room" only where a disclosed label or HouseSigma's own history supports it. No detector.
4. **SigmaAI entry point.** "Will my bed fit?" opens the canvas instead of writing a paragraph.
5. **Verified measurements layer.** With the listing brokerage's consent, an agent's dated measurement becomes a labelled fact on the unit's history.

---

## 6. 90-second demo script

| Time | Click | On screen | Say |
| --- | --- | --- | --- |
| 0:00–0:08 | none | Mock 532 - 90 Stadium listing page, Rooms tab as today: six text rows, "2+1", "800–899 ft²", sticky Schedule Viewing on the right. | "This is the Rooms tab today. Every GTA listing must give these numbers, and they're just text." |
| 0:08–0:22 | **To scale** *(first click: an unknown)* | Rows become to-scale tiles. The Primary Bedroom shows an amber hatched band: "Records disagree: 3.17 m (2026) · 3.80 m (2018)". A note says 3.17 is also Bedroom 2's width. The "not a floor plan" banner is visible. | "HouseSigma kept this unit's 2018 listing, and the two disagree by 63 cm. We don't pick a winner. We show both." |
| 0:22–0:40 | Drag **King**, then **Desk** onto the right wall | Walkway rings appear. The verdict panel reads "2026: chair zone 14 cm, guide 70 · 2018: 77 cm ✓ → Depends on which record is right." | "My actual bed and desk. On one record it works; on the other I can't pull out my chair." |
| 0:40–0:50 | Drag the **2026 ⟷ 2018** slider | The wall slides and the desk rides with it. The ring turns from red to green at a tick labelled "3.73 m". | "So the question isn't 'is it big'. It's one wall, and it needs 3.73 metres." |
| 0:50–1:00 | Drag **Queen** into the Den | The dashed-wall den shows "30 cm at the foot, guide 60" and "No walls or door in the record. The '+1' is this den." | "And the '+1' has no walls on record and 30 cm at the foot of a queen." |
| 1:00–1:12 | **Measure this wall**, then toggle **What the agent receives** | The sidebar keeps its three fields and adds "Checks for your viewing (optional): 2". The agent card shows the wall, both values, the 3.73 m threshold and one input box. | "This is what lands on the agent's Tuesday. Not a blank form: one wall and one number." |
| 1:12–1:22 | Agent types **3.78**, presses Enter, then switches to the Client lens | The band collapses to a solid wall, labelled "Measured by your HouseSigma agent · 19 Dec (mock)" and "Works · 5 cm spare". The ops strip reads "2 attached · 1 answered". | "Thirty seconds with a laser measure, and the buyer knows before the viewing ends." |
| 1:22–1:30 | Listing switcher: **mock lease** | "This listing has no room sizes. Nothing to draw, and we won't guess." Button: **Ask the agent for room sizes**. | "Where the record is empty, we say so, and even that becomes a question for the agent." |

If a panelist asks, the 806 fixture is one click away: one tile outlined twice, "likely one open space listed twice", 799 vs 532 ft².

---

## 7. Four-hour build plan with AI tools

**Stack:** Vite, React, TypeScript, plain SVG with pointer events for drag and drop (no canvas library), Tailwind for speed, Vitest for the fit engine. Static fixtures in `/fixtures/*.json`. No backend. Deployed as a static site (Vercel or GitHub Pages) so the panel can click it.

| Time | Step | How AI is used | Done when |
| --- | --- | --- | --- |
| 0:00–0:20 | Fixtures and schema | Paste the coordinator findings and the schema above into Claude and ask for the three fixtures plus BC and signed-out variants. Then ask it to **recompute every area sum and check them against 654 / 799 / 532 ft²**, with the candidate checking the arithmetic by hand. Run the room-match and anomaly prompt once on each fixture and save the raw output, including the low-confidence "Bedroom 3 vs Den" case. | Five JSON files validate against the schema. |
| 0:20–0:45 | Listing shell | Give Cursor a screenshot of the real listing page (already captured, signed in, in round 1) and ask for a rough shell: header, price, Key Facts / Details / Rooms tabs, sticky sidebar with the three fields. | The Rooms tab renders the table from a fixture. |
| 0:45–1:30 | To-scale tiles and anomalies | Cursor agent: "SVG tiles at a shared px-per-metre scale, 10 cm grid, flow layout in table order, a labelled banner." Then the amber disagreement band, match chip, duplicate-row tile, dashed "combined" walls and size line. I write the copy myself from §5. | The 532 first click looks right, and 806 shows one tile outlined twice. |
| 1:30–2:30 | Fit engine and drag | Ask Claude for a pure `evaluate(room, items, widthOverride)` function that returns per-item gaps and pass/fail, plus `thresholdFor(room, items, axis)` by binary search. Have it **generate a Vitest table of edge cases**: bed bigger than the room in every orientation, rotation, a touching wall, the 3.73 m boundary, 3.72 vs 3.74, metres/feet rounding. Then wire up drag, rotate and wall-snap. | Tests are green, and the demo arrangement gives 14 cm, 77 cm and 3.73 m. |
| 2:30–3:00 | Record slider | Cursor: a slider that interpolates the disputed dimension, moves wall-snapped items, and puts a threshold tick on the track. | Red turns green at the tick. |
| 3:00–3:35 | Schedule Viewing checks and three lenses | Cursor builds the checks block, the agent card with one input, the client update and the ops strip. Claude does a **copy pass against a "never say" list**: "fits" without "on these numbers", "accurate", "verified" without a name and date, "not a bedroom", "AI detected". | A check can be measured, marked "couldn't measure", or removed. |
| 3:35–3:50 | Edge-state switcher | Claude turns the §5 edge-case table into a checklist, then clicks through each fixture against it. | All rows in the table reproduce. |
| 3:50–4:00 | Deploy and record | Push to a static host and screen-record the 90-second script once as a backup. | A live URL exists. |

**If the clock runs short, cut in this order:** the ops strip (keep the agent lens), then the BC and signed-out fixtures, then rotation (beds snap in one orientation), then feet labels. **Never cut:** the disagreement band on the first click, the slider, the threshold, the agent input, or the no-rows empty state.

**AI fluency story for the panel.** AI wrote the fixtures and then had to prove their arithmetic. AI generated the edge-case tests that pin the 3.73 m boundary. A real model run produced the room matches, including one it wasn't sure about, and the UI is built around that doubt. The fit math itself is deliberately not AI.

---

## 8. Panel Q&A

1. **CEO: "Unanswered viewing requests have more complaints than room size. Why this?"**
Silence is a capacity and routing problem. A prototype can't fix that in an afternoon without faking a promise. This gives every request a concrete reason to answer and something to answer with. It also draws on data nobody else shows: this unit's own history. Those are the same reasons HouseSigma won on sold prices.

2. **CEO: "Isn't this just your brief's floor-plan example?"**
It's the inverse. The brief assumed floor plans; most resale listings don't have them. This works from the one table every GTA listing must have. Its best moment is where that table fails, and the tool tells you so instead of drawing a confident plan.

3. **Sales: "What happens to my agent's Tuesday?"**
The request arrives with one wall, two candidate values, one threshold and one input box. There's no new tool and no required field. **Inference:** the first call skips some discovery, because the client's doubt is already written down. We'd check that with the guardrail on time to first reply.

4. **Sales: "Won't 'records disagree' hurt listings, including our Featured ones?"**
It appears only inside the Rooms tab, never on cards or search. It's worded as a record difference, with no blame and no score. For HouseSigma's own listings, the v2 version runs before publishing, so the listing team fixes it first. That's RECO-aligned help, not a public call-out.

5. **Director of Product: "How is this not Redesign Visualizer on the web?"**
Redesign changes how a room looks. This says whether your life fits, and it refuses to say so when the record can't support the answer. The two can link later: a "Check size" button next to "Redesign" on a photo.

6. **Director of Product: "How would you know in two weeks whether it worked?"**
Run an A/B test on the Rooms tab for GTA condo listings. The primary metric is the share of requests carrying at least one check. The guardrails are request submission rate and time to first reply. The qualitative check is to read 20 answered checks and see whether the agents' numbers changed the verdict.

7. **Senior Director of Engineering: "What data do you need that we don't have?"**
None new. It uses current room rows, past listings' room rows (observed in Listing History) and existing tags. The only new object is a small `check` attached to the viewing request. Matching runs in batch per listing on the existing LLM harness, and the geometry is deterministic client code.

8. **Senior Director of Engineering: "What happens in BC, on leases, with feet, or when rows are wrong in ways you can't detect?"**
BC keeps the board gate, so nothing is drawn until the viewer accepts. Leases with no rows get an honest empty state and an "ask for sizes" check. Feet follow the existing toggle. For errors we can't detect, the banner says doors, windows and shape aren't in the record, and a measurement is the only thing that changes a verdict.

9. **Ops admin: "Where does the check land, and who chases an unanswered one?"**
In v1 it rides in the same request as structured text, so nothing changes in routing. If the request-status receipt in `finalist-viewing-handoff` ships, the check is just another line on that same request. The ops strip on the same record shows attached, answered and open. Whether it belongs in the CRM is one of my open questions, because I can't see your tools.

10. **Ops admin: "What if an agent measures wrong, or the client relies on it and the bed doesn't fit?"**
Every measurement is labelled with who measured it and when. It's never published, and the verdict always says "on the measured width", with doors and windows unchecked. It's the same posture as a tape measure at a showing, just written down. A value that matches neither record gets flagged to ops as a possible record error, not silently trusted.

---

## 9. Self-assessment

| Criterion | Score | Why |
| --- | --- | --- |
| O1 AI fluency | 4 | AI does the room matching and anomaly detection (including a case it isn't sure about), the fixtures with proven arithmetic, and the edge-case tests. It's held back from geometry on purpose. It isn't a 5, because no live model runs in the demo. |
| O2 Product depth | 5 | Uses the Rooms tab, PropTx's square-footage rule, duplicate rows, "Combined w/" tags, 2+1 dens, past listing tables through Listing History, the BC board gate, lease gaps, the three-field form, and Redesign's limits. |
| O3 Judgment | 4 | A current problem (2025–26 staging and size complaints, RECO guidance in Oct and Dec 2026) that doesn't fight the brokerage. It's not a 5, because the silent-request pain is more frequent. |
| O4 Scope discipline | 5 | One moment, five states, four interactions, and a written list of cuts with reasons. |
| O5 Uncertainty | 5 | The first click is an unknown; "Depends" is a verdict; there's a no-rows empty state; and "couldn't measure" is a first-class status. |
| C1 Low already-thought-of risk | 4 | They likely considered fit tools and dropped them for lack of floor plans. This needs none, and the history cross-check is new. |
| C2 Makes lives easier | 4 | Removes a wasted viewing, or turns it into a targeted one. It's not a 5 until coverage is known. |
| C3 Builds on an existing surface | 5 | The Rooms tab and the Schedule Viewing sidebar, one click from today's page. |
| C4 Brokerage panel appeal | 4 | The request arrives as a brief, and the same record has client, agent and ops lenses. Sales may still prefer a direct fix for response time. |
| C5 Visual wow in ~4 h | 4 | The wall sliding through a desk at the 3.73 m tick is the screenshot. Tiles instead of a plan look plainer than Lab C's sketch, and I chose that on purpose. |
| C6 Product builder, not realtor | 5 | A non-agent can demo it. There's no pricing, no offers and no licence talk. |
| **Total** | **49 / 55** | |

**Win probability: 45%.** The judge's mechanical method would put this near its 80% cap: a mean of about 4.5, an unknown as the best moment, three lenses, and a surface shipped in 2025–26. I've discounted that. The panel may expect a fit tool, because it's the brief's own example. The flagship disagreement is one observed unit. And a rival that fixes silent viewing requests has a louder evidence base.

**Biggest remaining risk.** The records for the same room may rarely disagree, which would make 532 an anecdote rather than a pattern. Cheapest check before building: the candidate, already signed in, opens Listing History for about ten relisted condos in two or three buildings and counts matched rooms that differ by more than 10 cm. If there are almost none, the demo should lead with the 2+1 den and the duplicate rows, with the disagreement band as the second beat.
