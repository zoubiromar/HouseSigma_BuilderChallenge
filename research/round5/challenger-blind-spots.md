# Challenger: blind spots (round 5)

Slug: `challenger-blind-spots`. Written 18 December 2026 (America/Toronto) from `research/05-challenger-brief.md`. Pulled `cursor/grok-top-3-ideas-bd92` before reading. Read first, in the brief's order: `research/00-brief.md`, `research/round3/judge-calibration.md`, `research/round3/judge-verdict-1.md`, `research/round4/finalist-room-truth.md`, `research/round4/finalist-viewing-handoff.md`, `research/01-dossier.md`, all of `research/round1/` (especially `coordinator-signed-in-findings.md` and `housesigma-teardown.md`). `ideas/grok-best-improvement.md` is **not present** in the repo; only `ideas/grok-top-3.md` exists. Facts carry a link and a read date. **Inference** marks inferences. Quotes under 15 words.

**My lens:** find what the whole process missed — surfaces, users and data no lab turned into a strong concept, or things the judge dismissed too quickly.

---

## 0. The blind-spot survey: what I examined, and what I set aside

I went through every candidate in the lens before inventing anything. Most are mined. Three are not.

| Candidate | Verdict | Why |
| --- | --- | --- |
| **SigmaAI Chat itself** (1 month old; 44 s, raw reasoning shown, wall-of-text answers — coordinator findings §1, 17 Dec 2026) | **Set aside.** | Mined. Lab A's "Show Me" (A3, 48%) already did visual answers and took C1=2 ("they will ship citations"). Lab B's "One Fact Away" (B1, 58%) pinned the watch-outs. The 44-second wait and exposed reasoning are polish on a feature they shipped 1 Dec 2026; fixing their own new toy's loading state is their backlog, not a candidate's judgment. |
| **Homeowners in My Home** | **Set aside.** | Mined and dependency-killed. A1 "Your Place, Overlaid" (56%) and D8 "Move-Up Mirror" (53%) both need a claimed home with a past room table; the judge named that the kill shot. |
| **Chinese-speaking families** | **Set aside.** | D10 "The Family Brief" (40%) mined it and died on a wrong premise (web is half-translated, not English-only — teardown finding 17, 17 Dec 2026). The corrected version is translation depth, which is a string file, not a builder's wow. |
| **Accessibility** (doorway widths, step-free) | **Set aside, with respect.** | The data does not exist in Ontario. Room rows are name × dimensions × level × features — no doorways (coordinator findings §1). Only the BC listing showed an "Accessibility Features" field ([Nanaimo](https://housesigma.com/bc/nanaimo-real-estate/402-6715-dover-rd/home/wJKR7P8NNNO7XeLP/), teardown §3, 17 Dec 2026). A tool here either fakes data (red flag 1) or becomes a checklist form (C5 ≤ 3). |
| **"Missing data rendered as a wrong value" bugs** ("0 Bedroom (−2)", 0/10 program schools, 110% break-even, mortgage silently on SigmaEstimate — teardown findings 5–8, 17 Dec 2026) | **Set aside as a standalone; reused as evidence.** | W5 (36%), B7 (36%) and B3 (42%) mined this family and the judge capped it: "calculator as the idea," "issue form," "support ticket." But the family proves one thing the winner needs: **HouseSigma's own pages publish data errors today** — which feeds Concept 3 below. |
| **Pre-construction pages: 71 ungated floor plans with stated sq ft** ([Junction House](https://housesigma.com/on/toronto-real-estate/2720-dundas-street-west/precon/4JjAXw7Q213QOzgm), teardown §H, 17 Dec 2026) | **NOT mined. Concept 2.** | The teardown flagged it as its #1 seed; no lab built it; the judge never scored it. Verdict §7 confirms: the pre-con findings "did not create a new finalist." |
| **Investors and assignment holders in the 2026 condo slump** | **Half mined. Concept 1.** | D3 "Paid to Take Over" (36%) touched assignments and died on "niche + legal." But D3 was a *distress* tool (top-up badges, HST scenarios, consent gates). Nobody built the boring, obvious thing: **HouseSigma's own exclusive-assignment pages don't add up for a buyer** (teardown finding 4). |
| **Sellers preparing to list** (the 1–1.5% revenue) | **Half mined. Concept 3.** | B2 "See What Goes Live" (55%) did seller-side *photo* labelling. Nobody did the *room-table* pre-publish check — even though the mini-audit found a HouseSigma **own listing** with duplicate room rows live today (745 Marksbury, teardown §B/§3, 17 Dec 2026). This is the strongest (B)-type upgrade to Room Truth. |

Two of the three survivors sit on the same page family — pre-construction and exclusive assignments — which is HouseSigma's **own inventory** and the **first row of the home page** ("Exclusive Precon Assignment", teardown §1, 17 Dec 2026). That is the process's real blind spot: four labs and two finalists fought over resale room tables and the viewing form, and nobody looked at the inventory HouseSigma itself is paid to move, in a slump, on pages the teardown showed are broken.

---

## Concept 1 — Cash to Close

**Name:** Cash to Close
**One-line pitch:** The exclusive-assignment Deposit tab, rebuilt as what a buyer actually needs: what you pay, to whom, and when — with every figure the page doesn't publish shown as an unknown, not a zero.

### The moment

A buyer (investor or end-user) opens one of HouseSigma's **exclusive pre-construction assignments** — the first curated row on the home page — and tries to work out the deal. Today the page shows a price, a builder price, a deposit paid, and a "Deposit Structure" of one unexplained number, and then offers a mortgage calculator and a cash-flow analysis that both ignore the assignment structure entirely. The buyer's real question — *what cash leaves my account, on which dates* — is unanswerable from the page, so it becomes a discovery call, or a bounce.

### Evidence (all read 17 Dec 2026, Toronto, via `research/round1/housesigma-teardown.md` unless noted)

| # | Claim | Source |
| --- | --- | --- |
| 1 | On [11 Yonge St (SkyTower at Pinnacle One Yonge)](https://housesigma.com/on/toronto-real-estate/assign-210-11-yonge-st/home/Xawjy41vBxN7rR18/?id_listing=JKdOYrBOOBjY54lW): list $558,000 against a "Builder Price" of $780,000; "Deposit Paid: Deposit Paid: $156,980" (label duplicated on screen); "Deposit Structure $39,245" as a single figure with no schedule; occupancy "Spring/ Summer 2026", already past in Dec 2026. Listing # has an HSE prefix; Data Source is "Exclusive". | Teardown §G, finding 4 |
| 2 | The assignment page has **no Rooms tab** (Deposit replaces it), no floor plan in the header, no climate, no FAQ — but it **does** have Mortgage Calculator and Cash Flow Analysis. | Teardown §G |
| 3 | On [Junction House](https://housesigma.com/on/toronto-real-estate/2720-dundas-street-west/precon/4JjAXw7Q213QOzgm), the Deposit And Fees tab publishes a deposit schedule text, parking cost, storage cost and development levies; the page carries a third-party-data disclaimer; "Est. Completion 2023" is stale and "# of Floors: 71" contradicts the rendering of a 151-unit building (inference from the photo). | Teardown §H, finding 3 |
| 4 | "Exclusive Precon Assignment" is the first row of the Ontario home page; a dedicated [exclusive assignments list](https://housesigma.com/on/listings/exclusive-precon-assignment/) exists. | Teardown §1, sources |
| 5 | Toronto condo apartments averaged $650,092 in Nov 2026, −7.4% y/y; the slump is expected to last into 2027 with "lots of small investor units"; condo sellers are cutting prices. | [TRREB, 3 Dec 2026](https://trreb.ca/wp-content/files/market-stats/market-watch/mw2611.pdf); [CMP, 16 Dec 2026](https://www.mpamag.com/ca/mortgage-industry/industry-trends/why-torontos-condo-market-slump-will-likely-stretch-into-2027/601230); [Globe, 2 Dec 2026](https://www.theglobeandmail.com/real-estate/toronto/article-gta-condos-price-cuts-lower-offers/) — via brief §4 |
| 6 | The brokerage earns 1.5% listing fee, or 1% with the buy-side bundle; its own listings get Featured placement. | [Sell page, 6 Mar 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/) |
| 7 | The AI Builder, Operations posting measures hours saved, turnaround time and error rates; hiring manager is the Senior Director of Sales. | [Posting](https://team.housesigma.com/job_posting/ai-builder-operations/), 17 Dec 2026 |

### What exists today

- **HouseSigma:** the Deposit tab (two raw numbers on the assignment; a schedule text plus parking/storage/levies on the project page); Mortgage Calculator and Cash Flow Analysis on the same page — both blind to assignment structure; "Sold Below Bought" as a discovery row, so HouseSigma already surfaces below-purchase inventory as a *search* pattern, just never explains the *deal*.
- **Competitors:** nothing sampled in `research/round1/` structures assignment cash. D3's research found due-diligence lists circulating privately on forums ([canadacardforum, 5 Dec 2026](https://canadacardforum.com/t/topic/28095)) — the knowledge lives off-platform.
- **Exactly why this is different:** it uses only figures already printed on HouseSigma's own pages, and its spine is *refusing to assemble them* where the assembly isn't published.

### Already thought of?

Almost certainly considered and dropped for liability: closing-cost math feels like lawyer/accountant territory (D3 named this). That drawback killed D3's version because D3 *did* the math — HST scenarios, top-up badges, editable tax assumptions. This version avoids the drawback by inverting it: **the product is the boundary between what the page states and what it doesn't.** Every figure carries its source ("stated on this page" / "not published here"), ambiguous figures become questions attached to the existing Contact Agent form, and nothing computes tax, rebates or legal fees. It is closer to the founding myth (show the record, including the holes) than to advice.

### Who gains

- **Buyer:** understands the cash shape of the deal in one screen; knows exactly what to ask.
- **Assignment seller (HouseSigma's client):** buyers arrive understanding the structure — fewer dead-end calls and fall-throughs. **Inference**, no public volume.
- **Agent:** the Tuesday gain — the Contact Agent message arrives with the cash/date questions already written, instead of "pls call me."
- **Ops metric:** share of assignment-page Contact Agent messages carrying at least one specific question (vs generic), and agent discovery minutes per assignment lead. Guardrail: contact-submission rate must not fall — the flags must inform, not scare.

### The wow

First click on the Deposit tab and the page's own numbers assemble into a timeline of money — and two nodes turn amber *on their own*: the occupancy date that has already passed, and the $39,245 with no schedule. The panel has just watched a listing page catch its own stale data. That is the "I never thought of that, and it's obviously right" beat: the numbers were on the page the whole time.

### 4-hour prototype

1. Mock of the 11 Yonge assignment page shell (header, badges, Deposit tab, sticky Contact Agent rail).
2. **Cash-to-close view** in the Deposit tab: builder price → deposits paid → balance to builder at closing → list price, each segment labelled with its source; a "not published" band where the assignment agreement would be needed.
3. **Closing-date slider:** moves the balance-due point and stretches a labelled-unknown occupancy segment ("occupancy fees may apply — not published here").
4. **Flags → questions:** each amber flag has "Ask about this", which appends a written question to the existing Contact Agent message; "What the agent receives" preview.
5. **Fixture switch:** Junction House, where parking/storage/levies *are* published and flow in as known segments.

Deliberately not built: HST/rebate math, land transfer tax, legal fees, top-up/negative-price framing, builder-consent gates, any contact gating, sign-in, real submission.

### Uncertainty and edge cases (exactly what the UI shows)

| Case | What the UI shows |
| --- | --- |
| Occupancy date in the past | Amber flag: "Occupancy: Spring/Summer 2026 — that date has passed. This page doesn't say when the unit actually closes." + Ask about this. |
| Deposit structure is one figure, no schedule | "$39,245 — one figure, no schedule. We won't guess the timing." The segment is hatched, never placed on the timeline. |
| How list price relates to builder price and deposits | A full-width "not published" band: "How the $558,000 splits between the seller and the contract is in the assignment agreement, which isn't on this page." No formula is asserted. |
| Occupancy fees, levies, adjustments unknown | Excluded segments, listed as "not published here" — never treated as $0 (the teardown's Calgary cash-flow bug, finding 5, is the anti-pattern). |
| Stale project data (Est. Completion 2023; 71 floors for a 151-unit building) | "Data comes from a third party" disclaimer already on the page is kept, and stale fields get the same amber treatment. |
| Agent answers a question | The flag clears with a dated, attributed note ("Agent, 19 Dec, mock"); the answer is never merged silently into the figures. |
| Duplicate label ("Deposit Paid: Deposit Paid:") | Shown in the fixture as observed; the rebuilt tab deduplicates it — a quiet craft beat, not a claim. |

### Data needed

All observed on the pages: list price, builder price, deposit paid, deposit structure figure, occupancy date, parking/storage/levies (project tab), rent estimate ($2,193) and yield (4.08%) already shown. **HouseSigma has every input.** The only new object is a question attached to the existing message.

### Self-score (judge's 11 criteria)

| O1 | O2 | O3 | O4 | O5 | C1 | C2 | C3 | C4 | C5 | C6 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | 5 | 4 | 4 | 5 | 4 | 4 | 5 | 4 | 3 | 4 | **46/55** |

O1=4: parsing deposit-schedule *text* into dated steps is an LLM-shaped job, and the UI shows the model's doubt (ambiguous → hatched, never guessed). C5=3 honestly: a waterfall is a chart, not a spatial toy.

**Win-probability arithmetic (judge's method):** mean 4.18 → ≈60% base (4.0→55, 4.5→70). **+10** the best demo moment is an unknown (the stale-occupancy flag fires on their own page). No three-lens bonus (client + agent only). No 2025–26-surface bonus. No −20 (C1=4). No Engineering −15 (all fields on the page). No Sales −15 (own-inventory lead quality *is* the path). No CEO −10 (money-truth on their own inventory is the founding myth, not surface). **−10 Victor risk:** it sits between Mortgage Calculator and Cash Flow and could be filed as "a third calculator." **60%**. If the panel reads it as a genuinely different object — deal structure, not loan math — the −10 lifts and it lands at 70%, ahead of Room Truth. I score the honest figure with the risk priced in.

### Biggest risk

That Victor calls it calculator #3. The mitigation is the demo order: the first click is not a number — it's the page catching its own stale date. If the aha is "their own inventory's numbers don't add up and nobody flagged it," it is a data-truth product. If the aha is "nice amortization," it dies.

### Head-to-head vs Room Truth

- **Strongest case for mine:** No homework problem — the judge never scored this page family, and no lab touched it. It sits on HouseSigma's *own revenue inventory* in a documented slump, so the Sales Tuesday is obvious and the CEO's founding myth (show the record, including the holes) is the product. The first click is an unknown *on their real page today* — no mock could be accused of manufacturing it. Room Truth's data (past room tables) is strong but its problem (fit) is one the brief itself handed to everyone.
- **Strongest case against mine:** C5=3. Room Truth's sliding wall is a better screenshot than my waterfall, and "efficiency, not hours" still rewards the more interactive core. Assignment buyers are a fraction of the traffic Room Truth's condo-buyer moment reaches. And the calculator smell is real: the page already has two calculators, and a panelist who patterns on that will not lean forward.

### Kill-shot check (calibration §4, all 13)

1. **Faking data:** none — every figure is observed on the cited pages; unpublished items are labelled unknowns, never zeros. ✓
2. **Over-scope:** one tab, one view, one slider, one attach action; two fixtures. ✓
3. **Duplicate of shipped work:** the named risk. Mortgage/cash-flow compute loan math; this explains *assignment deal structure*, which no shipped feature touches. Differentiated in the demo's first 10 seconds. ⚠ priced into the −10.
4. **Competes with the brokerage:** opposite — it helps move HouseSigma's own exclusive inventory; nothing is hidden, no lowball coaching. ✓
5. **Dark patterns:** no urgency, no "deal!" framing; the $222K gap to builder price is presented as fact with sources, not pressure. ✓
6. **Licence-coded:** no tax, rebate, or legal computation; "not published" bands instead of advice. The liability version of this idea (D3) is exactly what I cut. ✓
7. **Uncertainty claimed, not shown:** the first click *is* an unknown; hatched segments and "not published" bands are first-class. ✓
8. **Another AI chat:** no chat anywhere. ✓
9. **Staging/fake scale:** n/a — no photos altered, no scale claims. ✓
10. **Internal-only ops:** consumer surface with an agent by-product. ✓
11. **Single anecdote as market size:** 11 Yonge is one listing; the *pattern* is structural (every assignment carries builder price + deposits + occupancy; the exclusive list page exists). Slump context is cited, not extrapolated. No volume claims. ⚠ named.
12. **Fengshui:** n/a. ✓
13. **Invented numbers:** none — occupancy fees are shown as "may apply, not published," never estimated; no closing-cost figures are computed. ✓

---

## Concept 2 — The Plan, To Scale

**Name:** The Plan, To Scale
**One-line pitch:** The pre-construction floor-plan viewer — the only place on HouseSigma with real plans *and* stated square footage — stops being a zoom viewer: calibrate the scale, drop your furniture in, and send the agent the plan with your question attached.

### The moment

A buyer on a pre-construction project page (or an exclusive assignment, which has no Rooms tab at all) opens the floor-plan viewer. There is no unit to view — the building may not exist — so the plan *is* the entire spatial truth of the purchase. Today the viewer only zooms.

### Evidence (all read 17 Dec 2026 via teardown unless noted)

| # | Claim | Source |
| --- | --- | --- |
| 1 | Junction House exposes **71 floor-plan images to visitors, ungated**, in a table with name, beds, baths and **sqft per plan**; the viewer (1/71) only zooms and has a "Contact agent" button. The project states a 512–2325 sqFt range. | Teardown §H, seed 1 |
| 2 | The "For Sale" tab says "No floor plans for sale" on a Sold Out project — the 71 visible plans are sold-out units; the viewer pattern exists across projects. | Teardown §H |
| 3 | Desktop has **no pre-construction entry point at all**: `/on/precon-map/` works on phone web, 404s on desktop; project pages are reachable by direct URL/search on desktop. | Teardown finding 2 |
| 4 | The exclusive assignment page (11 Yonge) has **no Rooms tab and no floor plan** in the header — Deposit replaces Rooms. | Teardown §G |
| 5 | The Redesign Visualizer (iOS 7.37.0, 28 May 2026) restyles photos; it does not measure, and it is not on the web. | [App Store](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256); teardown §4 |
| 6 | Buyers already hunt for plans: "one floor plan in 20 listings" on 1+1s ([r/TorontoRealEstate, 22 Mar 2026, 92 pts](https://www.reddit.com/r/TorontoRealEstate/comments/1s10yhh/buyers_beware_realtors_continue_to_post_11_as_2/)); most resale condos post none ([26 Aug 2024, 195 pts](https://www.reddit.com/r/TorontoRealEstate/comments/1f20kfn/i_have_a_question_for_the_realtors_who_post_condo/)) — via coordinator findings §4. | |
| 7 | The candidate brief's own bar: "if the site had floor plans, a strong idea would turn them into a visual walkthrough with measuring tools and the ability to drop in simple furniture." | `research/00-brief.md` §1 |

### What exists today

- **HouseSigma:** the plan viewer with per-plan sqft; Contact Agent inside the viewer; nothing to-scale anywhere (Room Truth works from room *tables*; pre-construction has none).
- **Competitors:** Idealista Fotoplano (3D + ruler), LIFULL (2D→3D), Domain (hotspots), Plintus.ai (plan→3D with length-source badges) — dossier §3. None is on HouseSigma's own catalogue; none labels scale provenance.
- **Exactly why this is different:** it starts from the discovery that the plans and the stated square footage are *already published, ungated* — the brief's hypothetical ("if the site had floor plans") is real — and it treats scale as an estimate with a source, never a fact.

### Already thought of?

This is the closest thing in this file to a considered idea: it is the brief's own worked example, so the panel may expect it — the same homework risk Room Truth carries, one notch more literal. The reasons it was likely never built: scale provenance (a plan image has no declared scale; a wrong "your queen fits" is a RECO complaint), and pre-construction is a side-door surface (phone-web-only entry). This version exists *because of* those drawbacks, not despite them: scale is always labelled with its source ("estimated from the stated 650 sq ft" / "calibrated from a wall you entered"), plans without sqft open **view-only**, and verdicts never say "fits" without "on this estimated scale."

### Who gains

- **Pre-construction and assignment buyers:** the only spatial evidence they will ever get becomes legible — does the den take a desk, is the 1+1's "+1" a bedroom.
- **Agent:** the Contact Agent message arrives naming the plan ("JH_1D_C") and the doubt, not "hi, interested." Pre-construction leads are hard to qualify (teardown seed 1); this qualifies them.
- **Ops metric:** share of pre-construction/assignment Contact Agent messages that name a specific plan and question.

### The wow

A real builder plan, a queen bed dropped into the second bedroom at estimated scale, and the walkway ring going red — on a unit that doesn't exist yet, from an image HouseSigma has been publishing for years. It is the brief's own example, *with the site's real data* — which is precisely the point: the data was there.

### 4-hour prototype

1. Mock project page + plan viewer shell; two or three mock plans hand-traced to SVG with AI help (labelled mock).
2. **Scale bar with provenance:** default "estimated from stated sqft" badge; a "calibrate" interaction (enter one known wall length) that upgrades the badge to "calibrated from a wall you entered."
3. **Furniture tray** (queen, desk, sofa, custom) with walkway rings — same component family as Room Truth, deliberately.
4. **Compare two plans side by side** (the pre-construction buyer's actual job: 1-bed vs 1+den).
5. **Attach plan + question** to the Contact Agent message; agent preview.

Deliberately not built: 3D/walkthrough, resale listings, room-table mode (that's Room Truth), a desktop pre-construction map fix, any "fits" certification.

### Uncertainty and edge cases

| Case | What the UI shows |
| --- | --- |
| Scale derived from stated sqft | Persistent badge: "Scale estimated from the builder's stated 650 sq ft. Walls are approximate." |
| Plan with no sqft | Opens **view-only**: "No size stated for this plan, so we can't scale it. We won't guess." Furniture tray disabled. |
| Irregular outline (area ≠ bounding box) | The estimate assumes the outline approximates the stated area; the badge says so, and calibration override is one click away. |
| User calibrates with a wrong wall | Badge shows the entered value and "you entered this" with an undo; verdicts always read "on this scale." |
| Sold-out plan | Labelled "Sold out — shown for reference"; no Contact Agent attach (matches the observed For Sale/Sold Out tab split). |
| Furniture larger than the room in every orientation | Red outline: "Won't fit in any orientation on this estimated scale." |

### Data needed

Plan images + per-plan sqft — **both already published, ungated** (evidence 1). Furniture sizes are standard and editable. Nothing new.

### Self-score

| O1 | O2 | O3 | O4 | O5 | C1 | C2 | C3 | C4 | C5 | C6 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | 5 | 5 | **44/55** |

O1=3 honestly: the demo's AI is build-time (tracing plans); production vectorization is v2. C1=3: the brief's literal example, rescued from C1=2 by the data discovery and the provenance design.

**Win-probability arithmetic:** mean 4.00 → 55% base. No unknown-as-best-moment bonus (the best moment is the wow). No three-lens bonus. No 2025–26-surface bonus (the plan viewer is old). No −20, no Engineering −15, no Sales −15. Mechanical: **55%**. Honest discount to **50%**: the same judgment call the judge made on Room Truth's homework status, one notch harsher, because "this is the example from our brief" is even easier to say of a floor-plan tool than of a room-table tool.

### Biggest risk

The homework sentence, and scale provenance: if any panelist reads "estimated scale" as "fake scale" (red flag 9's spirit), the concept is finished. The view-only fallback and the calibration override exist to survive that sentence.

### Head-to-head vs Room Truth

- **For mine:** it reaches the one buyer Room Truth structurally cannot — the pre-construction/assignment buyer, on HouseSigma's own inventory, where there is no room table and no unit to measure. It is the more visual demo (C5=5 vs 4). And it reframes the brief's example from homework into a finding: *the plans existed the whole time.*
- **Against mine:** Room Truth's honesty device (records that disagree) is a better *unknown* than my scale badge, its surface is the main listing page rather than a side door, and its data (room rows on every TRREB listing since Mar 2025) dwarfs the pre-construction catalogue in reach. It also already won the homework argument; asking the panel to accept the literal version of the example after accepting the inverted version is a big ask.

### Kill-shot check (all 13)

1. **Faking data:** plans and sqft are HouseSigma's own published data; scale is labelled estimated; no adjacency or geometry is invented beyond the traced plan itself. ✓
2. **Over-scope:** one viewer, five interactions, three traced plans. ✓
3. **Duplicate:** Redesign restyles photos; nothing shipped scales plans. The homework adjacency is the C1=3, priced. ⚠
4. **Competes with brokerage:** no — feeds pre-construction/assignment leads on their own inventory. ✓
5. **Dark patterns:** none. ✓
6. **Licence-coded:** none. ✓
7. **Uncertainty shown:** provenance badge, view-only mode, "on this scale" verdicts. ✓
8. **Another chat:** no. ✓
9. **Fake scale / staging:** the named risk — estimated scale on a plan could mislead like staging does. Mitigations: badge, view-only, override, never "fits" without "on this scale." ⚠ the concept's life depends on these.
10. **Internal-only:** no. ✓
11. **Single anecdote:** 71 plans are one project, but the viewer and per-plan sqft are a page *pattern*; no volume claims. ⚠ named.
12. **Fengshui:** no. ✓
13. **Invented numbers:** the teardown seed's "~5% off" figure is dropped as invented; the badge says "approximate" instead. ✓

---

## Concept 3 — Room Truth: the Pre-Publish Beat (a (B)-type upgrade)

**Name:** The Pre-Publish Beat
**One-line pitch:** Room Truth's disagreement engine, run on HouseSigma's **own** listings *before* they go live — because a HouseSigma listing with duplicate room rows is live **today**, and the judge's own cut-list said the ops strip is not a lens.

This is not a new concept; it is a change to `research/round4/finalist-room-truth.md` that raises its win probability inside one afternoon's scope.

### The change

Add a fifth demo beat, after the agent-measures beat: the fixture switches to **745 Marksbury Rd — HouseSigma's own listing** ([teardown §B](https://housesigma.com/on/pickering-real-estate/745-marksbury-road/home/BGMnKYq9VbjYw1Qr/?id_listing=nbq6y12mMkB7o9DA), "Listed by HouseSigma Inc. itself", 17 Dec 2026), whose Kitchen and Dining are **both 7.09 × 5.29 m** (teardown §3; coordinator findings §1). The same anomaly engine, run at listing-draft time, shows the listing coordinator: "Kitchen and Dining list identical dimensions — likely one open space listed twice. Merge or confirm." And on a second draft fixture: "Primary 3.17 m matches Bedroom 2's width; this unit's 2018 record says 3.80 m. Measure before publish." Nothing is published, no seller is accused; the check is private to the listing team.

### Why this raises the win probability (judge's method)

1. **It answers the judge's own cut-list item.** Verdict §6.4: "Either thicken the ops lens to the same check object with attached / answered / couldn't, or drop the three-lens claim. A strip is not a lens." The Pre-Publish Beat *is* the thickened third lens — same check object, real ops work (listing coordination), no new queue.
2. **It speaks the posting's success language.** "Error rates" is one of the AI Builder posting's three metrics ([posting](https://team.housesigma.com/job_posting/ai-builder-operations/), 17 Dec 2026). Room Truth's v1 had hours saved; this adds errors caught before publish.
3. **It turns Room Truth's own risk #2 into the pitch.** The finalist's risk table admits "'records disagree' could read as an accusation" against HouseSigma's own listings. The pre-publish check means HouseSigma's team fixes it *first* — the objection becomes the feature. The v2 note already gestured at this ("Listing-team pre-publish check"); pulling it into the demo makes it real.
4. **It gives Sales a listing-side Tuesday.** The hiring manager's desk *takes listings* at 1–1.5% ([sell page, 6 Mar 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)). A buyer-side fit tool is nice; a tool that catches errors on the inventory they're paid to take is theirs.
5. **It is uncopiable without the history.** The 2018-vs-2026 cross-check needs 17–23 years of per-unit room tables — HouseSigma's moat, now defending its own data quality.

**Arithmetic:** C4 rises 4→5 (the brokerage lens is now real, not a strip); the rest of the sheet is unchanged → 49/55, mean 4.45 → ≈68–69% base. +10 unknown as best moment (unchanged), +5 three lenses (now genuinely earned), +5 Rooms/Schedule Viewing surface (unchanged) → ≈88 → cap 80 → the judge's homework withhold still applies → **≈71%** (from 66%).

### What I cut to make room (one afternoon, unchanged)

- The furniture tray drops to **queen, desk, custom** (the judge already prescribed this cut).
- The **ops strip is deleted** — the Pre-Publish Beat replaces it rather than adding a fourth lens.
- The **BC and signed-out fixtures** become copy mentions, not builds.
- The pre-publish lens itself is cheap: one fixture, one review list, **no new interactions** — it reuses the anomaly engine's existing output (`identical_rows`, `records_disagree`, `value_matches_other_room`) as a read-only list.

I also adopt the judge's §6.4 three changes as given (open on 806's merged tile + 32 cm band; the Sales sentence audible at 0:20 with a rental no-rows fixture; steal A2's evidence caption on the 806 hero, not its slider). This upgrade is the fourth change, not a substitute.

### Kill-shot check

Only the deltas vs Room Truth's own (passing) check: **red flag 4 (competes with the brokerage)** improves — the tool now *protects* HouseSigma's listings. **Red flag 10 (internal-only ops)** is dodged the way the judge demanded: the consumer canvas remains the product; the pre-publish list is a lens on the same check object, not a new internal tool. **Red flag 7:** the pre-publish states are shown with the same withhold-and-label rules. New risk introduced: a coordinator could rubber-stamp "confirm" — mitigated by requiring "merge or confirm" as an explicit choice with the record shown, never a one-click dismiss.

---

## The ranking, honestly

| # | Concept | /55 | Win% | vs Room Truth (66%) |
| --- | --- | ---: | ---: | --- |
| 1 | **Cash to Close** | 46 | **60%** (70% if the calculator reading fails) | Loses on wow and reach; wins on novelty, revenue proximity, and a first-click unknown on their real page |
| 2 | **The Plan, To Scale** | 44 | **50%** | Loses on homework-literal and side-door surface; wins on raw visual wow |
| 3 | **Room Truth + Pre-Publish Beat** | 49 | **≈71%** | Beats Room Truth as submitted — by making Room Truth stronger |

**Conclusion the brief asked for:** from the blind-spot angle, Room Truth cannot be beaten cleanly — my best challenger lands at 60% against its 66%, and the gap is the wow criterion, not the evidence. The process's real miss was not a better idea than Room Truth; it was (a) HouseSigma's own inventory sitting unexamined while four labs fought over resale, and (b) Room Truth's own engine never being pointed at HouseSigma's own listings, where a duplicate-row error is live today. The winning move is the (B) upgrade: **Room Truth + the Pre-Publish Beat, ≈71%.** If the panel wants the blind-spot idea anyway — the "I never thought of that" entry — it is Cash to Close.

---

## 90-second demo script: Cash to Close (best challenger)

| Time | Click | On screen | Say |
| --- | --- | --- | --- |
| 0:00–0:10 | none | Mock of the 11 Yonge exclusive-assignment page: "$558,000 · Exclusive Assignment", Deposit tab, Mortgage Calculator and Cash Flow further down. | "HouseSigma's own inventory — first row of the home page. This page already has two calculators. Neither answers the only question an assignment buyer has: what do I pay, to whom, and when?" |
| 0:10–0:25 | **Deposit tab** *(first click)* | The tab's two raw numbers become a money timeline: Builder price $780,000 → Deposits paid $156,980 → Balance to builder at closing → List price $558,000. Every segment tagged "stated on this page." A hatched band: "How the list price splits is in the assignment agreement — not published." | "Every number here was already on the page. We just stopped making the buyer assemble it — and we don't guess the parts that aren't published." |
| 0:25–0:40 | *(automatic — the aha)* | Two nodes turn amber on their own: "Occupancy: Spring/Summer 2026 — **that date has passed**" and "Deposit structure: $39,245 — one figure, no schedule. We won't guess the timing." | "The moment you assemble the page's own data, it catches itself. This occupancy date passed months ago, and the page never says so." |
| 0:40–0:55 | Drag the **closing-date slider** | The balance-due point moves; the occupancy segment stretches, labelled "occupancy fees may apply — not published here." Nothing computes a fee. | "Unknowns stay unknowns. The alternative is what their Calgary cash-flow page does today — treat missing rent as zero and show a 110% break-even." |
| 0:55–1:10 | **Ask about this** on both flags, then **What the agent receives** | The existing Contact Agent message now carries: "Occupancy is listed Spring/Summer 2026 — when does this unit actually close?" and "How is the $39,245 deposit structured?" Agent preview shows both questions with the figures attached. | "The lead arrives qualified. Not 'pls call me' — two questions, with the numbers, on HouseSigma's own listing." |
| 1:10–1:20 | Agent lens: type an answer | Buyer view updates: the amber flag clears to a dated, attributed note — "Agent, 19 Dec (mock): occupancy now expected spring 2027." The figure itself never changes silently. | "The answer lands where the question was asked, with a name and a date." |
| 1:20–1:30 | Fixture switch: **Junction House** | The project page's Deposit And Fees tab publishes parking, storage and development levies; they flow into the waterfall as known segments. | "Where the data exists, we show it. Where it doesn't, the page says so — and the question reaches the agent. That's the whole product." |

**If a panelist asks "isn't this a third calculator?":** the answer is the 0:25 beat — a calculator computes a number you give it; this shows you which numbers on the page you can't trust, and turns the holes into questions. The mortgage calculator computes; this one *withholds*.

---

## Rules compliance

- Facts carry links and read dates (17 Dec 2026 unless noted); inferences labelled; quotes under 15 words; no sign-ins, no forms, no API calls; no invented numbers (occupancy fees and the "5% scale error" figure are explicitly withheld/dropped rather than estimated).
- Not re-proposed without a stated score change: D3 "Paid to Take Over" (36%) was a distress tool — top-up badges, HST scenarios, consent gates, invented off-page data. Cash to Close removes the legal exposure (no tax/advice), the invented data (on-page fields only), and the niche framing (own inventory, first home-page row), and adds the observed broken-numbers first click. Stated deltas: O1 3→4, O3 3→4, O4 3→4, C2 3→4, C3 3→5, C4 3→4, C5 5→3. The Plan, To Scale was never scored by the judge (teardown seed 1 only); its twist vs the room-fit cluster is the data source (real plans + stated sqft where no room table exists) and scale provenance.
