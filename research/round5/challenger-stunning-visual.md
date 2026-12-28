# Challenger: Light Table — Room Truth, drawn as its own records (round 5)

Slug: `challenger-stunning-visual`. Written 18 December 2026, about 12:00–12:45 AM (America/Toronto), from `research/05-challenger-brief.md`. Pulled `cursor/grok-top-3-ideas-bd92` before reading (up to date at `db14a4d`) and again before writing, when `challenger-blind-spots.md` and `challenger-ops-first.md` landed. I skimmed both so this file doesn't repeat them (§5). `research/round3/judge-verdict-2.md` and the coordinator's expanded room-table audit landed on my rebase, after this file was written; §7 restates the score against the new winner.

Read, in the brief's order: `00-brief.md`; `round3/judge-calibration.md`; `round3/judge-verdict-1.md`; `round4/finalist-room-truth.md` in full; `round4/finalist-viewing-handoff.md` (problem ticket and risks; the rest through the verdict's §6); `01-dossier.md`; `round1/coordinator-signed-in-findings.md` (including the mini-audit) and `round1/housesigma-teardown.md` in full; `round1/english-user-voice.md` Pain 2 and Seed 2; Lab C concept 1 and Lab A concepts 1 and 10 by search; `02-concept-lab-brief.md` for the template. `ideas/grok-best-improvement.md` is not in the repo. `ideas/grok-top-3.md` is; I used the judge's §3.2 reading of it.

**Lens:** the most visually stunning prototype that stays honest.

**One new primary-source check this round.** The candidate asked whether PropTx's room-height field could lift the wow. I opened PropTx's own field list ([PDF, footer dated 4 Feb 2025](https://proptx.ca/files/PropTx_Phase_2_Field_Additions_and_Enhancements.pdf), read 18 Dec 2026 about 12:10 AM Toronto). "Room Size - Height" is listed as a new field. In the extracted table it carries no mandatory mark, while neighbouring new fields are marked "Y - Freehold and Condo" or similar. OnePoint's summary of the same release says every room must have dimensions from 1 March 2025 and doesn't mention height ([OnePoint, 5 Feb 2025](https://www.onepointar.ca/post/proptx-q1-system-enhancements), read 18 Dec 2026). HouseSigma's Rooms rows observed on 17 Dec 2026 show name, dimensions, level and feature tags, and no height ([teardown §3](../round1/housesigma-teardown.md); coordinator findings §1). **Inference:** height is optional at entry and isn't reaching HouseSigma's public Rooms tab; no round-1 observation shows one.

Conventions: **Inference** marks inferences. Quotes are under 15 words. Every fixture number is labelled observed or mock.

---

## 0. Answer first

**Best challenger: Light Table, type (B), an upgrade of Room Truth. Win probability by the judge's method: 69%** (49/55; mean 4.45 → 68.6), against Room Truth's 66%. Honest range 66–74% (§3.12).

**Update after judge-verdict-2 (§7):** the round-6 winner is now Room Truth + Pre-Publish Beat at 70% (49/55, gained on C4). The Light Table gains on C5, so the two stack: **50/55, ranked 71–73%** if the judge's rank keeps tracking the sheet, or **70% (no gain)** if its 10-point withhold below the cap is fixed. Verdict-2 explicitly reopens C5 for a spatial object that isn't furniture-on-plans; this is a stack of the unit's own records.

**Judge verdict-3** (`research/round3/judge-verdict-3.md`, landed after my first push) scored the Light Table on that shape at **73%** (50/55), with flat offset sheets by default and the 3D fan optional. §8 aligns the final script with it.

Every listing HouseSigma holds for a unit becomes a dated sheet of tracing paper. On the first click, the Rooms table lifts into to-scale tiles, the sheets fan out so you can see through the stack, then settle flat. Walls print solid where the unit's own records agree, and soft where they don't. Your bed and desk decide whether a soft wall matters. When it does, the agent gets that one wall, and their measurement pulls it into focus.

**What it cuts to make room:** Room Truth's separate slider control (the soft wall itself becomes the scrub), bed rotation and the King preset (your own bed is a custom item). If the clock runs short: two fixtures, the ops pins, and finally the 3D fan itself, which falls back to flat offset sheets.

**What the lens found, one line per lever** (full table in §2):

- **Room height:** can't carry the wow honestly (optional field, not shown). It survives as one pill: "Ceiling height: not in any record."
- **Record ghosts:** the answer. HouseSigma already holds the sheets; nobody draws them.
- **Objects people know by heart:** the one everybody knows is their own bed. Keep queen, desk and custom; translate the 63 cm into "the walkway beside a bed". No catalog.
- **Motion:** only motion that carries a fact: lift-off, fan, focus pull.
- **A different surface:** nothing I found beats 66% honestly. AR tape-out about 58%, the owner's record on My Home about 60% before its dependency penalty, a "search by your bed" map under 45%. Pre-construction floor plans are already `challenger-blind-spots` Concept 2.

---

## 1. What "stunning" has to mean in this room

The judge's C5 row gives a 5 when the core interaction is the prototype, naming "canvas, stack, timeline, sun path" as examples, and it must stay mockable (calibration §2.1). Room Truth got a 4 because its tiles are "plainer than Lab C on purpose" (verdict §6.1). The plainness was right: Lab C's richer canvas came with a fake camera lens and a kitchen sink.

So every lever below had to pass four tests:

1. **The first frame shows data only HouseSigma holds.** Not a visualiser any portal could ship.
2. **Every visual property encodes a fact.** If a panelist asks what the blur means, the answer is one sentence about the record.
3. **No geometry the record doesn't contain.** No adjacency, doors, windows or heights, and no furniture on photos.
4. **It survives "what does the agent do with this on Tuesday?"** (calibration §2.3).

---

## 2. Lens sweep: every lever, then the ruthless verdict

| Lever | Most stunning version I could build | Truth check | Scope check | Verdict |
| --- | --- | --- | --- | --- |
| PropTx room height | A section view: each room extruded to its listed ceiling, your own height standing beside it | Optional field, not shown on HouseSigma (header). Drawing walls at any height invents data. Matterport has ceiling height only where a scan exists ([Matterport](https://matterport.com/features/property-intelligence), via global report, 17 Dec 2026). | Cheap to draw, impossible to source | **Kill as hero.** Keep one pill, "Ceiling height: not in any record", plus an optional check. The question is real: a 157-point thread lists AI photos with ceilings raised ([r/RealEstateCanada, 27 Feb 2026](https://www.reddit.com/r/RealEstateCanada/comments/1rg5v2j/realtorca_and_virtually_stagedai_altered_photos/), via english-user-voice). The record just can't answer it. |
| 2018/2026 record "ghosts" | **Light Table:** every record of the unit as a translucent sheet that fans, settles and comes into focus | Past room tables are HouseSigma's own; Listing History already opens them | CSS 3D on Room Truth's SVG; replaces the slider | **Keep. Challenger 1.** |
| Objects people know by heart | A tray of a parking stall, a door, a ping-pong table, your bed | True, but the judge cut the tray to "queen, desk, custom" (verdict §6.4) | A catalog is IKEA, not insight | **Keep queen, desk, custom.** The demo's king is a custom entry, "Our bed, 193 × 203 cm". One line translates the 63 cm: about the walkway you need beside a bed (60 cm guide). |
| Motion | Rows lift off the table; sheets fan; the soft wall snaps into focus when measured | Honest only when the motion is a data transition | Hours, not days | **Keep three motions; ban decorative motion.** |
| AR "tape it out" | The den drawn life-size on your floor, or on the boardroom floor with the CEO standing in the "+1" | Honest: it's only the record's rectangle | Phone-only; iPhone browser AR support unverified by me; fragile on a screen share; not AI-shaped; a fifth interaction | **Kill for v1.** Rough sheet 3 5 4 3 5 3 4 4 4 5 5 = 45 → about 58%. v2: "See it on my floor" in the app. |
| Extruded boxes or a first-person walk-in | Rooms as 3D boxes you can stand inside | Needs heights, and invents a closed box with no doors or windows | — | **Kill.** |
| Pre-construction plans (71 ungated plans on [Junction House](https://housesigma.com/on/toronto-real-estate/2720-dundas-street-west/precon/4JjAXw7Q213QOzgm), teardown, 17 Dec 2026) | Your furniture on a real builder plan, scaled from the plan's own printed labels | Honest if scale comes from the printed labels | Fine | **Not re-proposed:** it's `challenger-blind-spots` Concept 2. From my lens, it's the purest form of the brief's homework example, shown on a sold-out project with no desktop entry point. |
| Owner's record on My Home | "Your home's listings disagree on your bedroom by 63 cm; measure it tonight" | Honest | A second user and a second surface | **Kill.** A strong listing hook, but no evidence owners feel this pain. Rough sheet 4 5 2 5 5 3 3 5 5 5 4 = 46 → about 60%, before the claimed-home dependency that capped A1 and D8. v2. |
| "Search by your bed" on the map | Pins bloom green, amber or grey as you drag your desk size | Turns a careful "depends" into a search-wide verdict | Map plus a fit computation for every listing | **Kill.** It paints listings, Featured included, red at search scale (−10 for fighting listings), and "fits" becomes a certificate. Rough: under 45%. |
| Photo-to-room linking | AI labels each gallery photo's room and shows its tile | The classifier can be wrong; needs real photos | Second surface | **Kill.** Keep the judge's text caption on 806's hero (§3.6). |
| Life-size on screen | Calibrate with a credit card, then show the 63 cm at 1:1 | True | 63 cm is wider than a laptop screen | **Kill.** Gimmick. |

The rough sheets are mine, using the judge's method, and only show why those ideas lose to 66%.

---

## 3. Challenger 1 — Light Table (type B: upgrade Room Truth)

### 3.1 Name and pitch

**Light Table.** Every listing of this unit, stacked like tracing paper: walls print solid where the records agree and soft where they don't, and your agent's measurement brings the one that matters into focus.

### 3.2 What changes from Room Truth

| | Room Truth (round 4, with the judge's §6.4 changes) | Light Table |
| --- | --- | --- |
| **Kept** | Rooms tab "Table / To scale" switch; separate tiles in table order, never a plan; "not a floor plan" banner; walkway rings; "Depends" verdict; the 3.73 m threshold; optional check on Schedule Viewing; agent input; "couldn't measure"; lease no-rows state; BC gate; past records only where Listing History already shows them; replayed AI fixtures; deterministic fit maths | Same |
| **Replaced** | An amber hatched band between two wall positions; a separate 2026 ⟷ 2018 slider | A stack of dated sheets that fans and settles; solid vs soft walls; the soft wall itself is the scrub |
| **Added** | — | Copies count once (905's relists); show-through when the current sheet is empty (1908); one space vs two rooms (123); near-square side ambiguity (806 bedroom 2); focus pull and a private "Measured" sheet; ops pins on the same stack; the 806 hero caption |
| **Cut to make room** | — | The slider control; bed rotation (beds snap in one orientation); the King preset (custom instead); then, if short: feet labels, 905 and 409 fixtures, ops pins, the 123 fixture, and the 3D fan (flat offsets instead) |

### 3.3 The moment

Same as Room Truth: a buyer or renter on a shortlisted condo's desktop listing page, in the Rooms tab, before booking a viewing. The question, in the judge's preferred opening: is that bedroom bigger than ours, and will our bed and desk go in?

### 3.4 Evidence

| # | Claim | Source | Read |
| --- | --- | --- | --- |
| 1 | Past listings keep their room tables, and they disagree. More than 10 cm apart in 3 of the 5 units with older tables: 532 (63 cm), 806 (living 32 cm and bedroom 2 20 cm, 2026 sale vs 2020 lease), 123 - 637 Lake Shore Blvd W (den 99 cm, 2012 vs 2021). 409 agreed across 2019–2026 with only names changing. Small, non-random sample; not a rate. | [Coordinator findings, mini-audit](../round1/coordinator-signed-in-findings.md) | 17 Dec 2026, about 11:45–11:55 PM |
| 2 | Identical rows for one open living/dining/kitchen space in 5 of 6 units. 905's relists by the same brokerage copy the table, so they agree by construction. | Same | Same |
| 3 | 1908 - 90 Stadium Rd's 2026 listing has no room rows; its 2013 sale has them. | Same | Same |
| 4 | 123's 2012 record measured the living area as one 7.01 m space; 2021 split it into living and dining. | Same | Same |
| 5 | PropTx enforces dimensions for every room from 1 Mar 2025. | [OnePoint, 5 Feb 2025](https://www.onepointar.ca/post/proptx-q1-system-enhancements) | 18 Dec 2026 |
| 6 | PropTx added "Room Size - Height" as a new field, with no mandatory mark. | [PropTx field list, 4 Feb 2025](https://proptx.ca/files/PropTx_Phase_2_Field_Additions_and_Enhancements.pdf) | 18 Dec 2026 |
| 7 | Rooms rows show name, dimensions, level and feature tags. Key Facts shows the Listing Brokerage. Sold listings mask room values for signed-out visitors. | [Teardown §3](../round1/housesigma-teardown.md), e.g. [1907 - 375 King St W](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV) | 17 Dec 2026 |
| 8 | 806's hero photo is furnished; the other 43 photos show the unit empty; nothing on the page labels it. | [806 - 90 Stadium Rd](https://housesigma.com/on/toronto-real-estate/806-90-stadium-rd/home/dXawjy4l6JmyrR18/?id_listing=5VXv3l5a5dVYj2q8), coordinator §1 | 17 Dec 2026 |
| 9 | RECO says staged and AI-altered images must leave consumers no doubt about what is real. | [RECO guidance, 22 Oct 2026](https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-guidance-use-of-artificial-intelligence/); [For the Record, Dec 2026](https://www.reco.on.ca/news/for-the-record-december-2026/) (via coordinator §3) | 17 Dec 2026 |
| 10 | An association leader says the main staging complaint is scale. | [Cottage Life, 16 Dec 2026](https://cottagelife.com/realestate/real-estate-council-of-ontario-stepping-in-to-put-better-safeguards-on-ai-generated-photos-of-property-listings/) (via coordinator §3) | 17 Dec 2026 |
| 11 | On a HouseSigma listing, a commenter found units 10–20% smaller in person. | [r/HouseSigmaBlunders, 26 Feb 2026](https://www.reddit.com/r/HouseSigmaBlunders/comments/1rfjmhm/misleading_photos_223_12_borden_street/) (via english-user-voice Pain 2) | 17 Dec 2026 |
| 12 | Users name sold prices and full listing history as the delight. | App Store review, 5 Jul 2026, in the [App Store review feed](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=1255490256/sortby=mostrecent/json) (via english-user-voice, Delights) | 17 Dec 2026 |
| 13 | SigmaAI's watch-out answer already spots kitchen and dining with identical dimensions, as a long block of text. | Coordinator §1 | 17 Dec 2026 |
| 14 | The judge held Room Truth's C5 at 4 because the tiles are plain on purpose. | [Verdict §6.1](../round3/judge-verdict-1.md) | 18 Dec 2026 |

### 3.5 What exists today, and why this is different

- **HouseSigma:** Listing History opens past listings one at a time, signed in, each with its own room table (coordinator §1). The Rooms tab is text. SigmaAI notices duplicate rows in prose. Redesign Visualizer restyles photos in the app and doesn't measure ([App Store, 28 May 2026](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256)). **Nothing puts a unit's records side by side.**
- **Competitors** (global report, read 17 Dec 2026): Plintus.ai shows where each length came from, but on a floor plan. Matterport measures walls and ceilings where a scan exists. IKEA Kreativ needs a room scan. Domain puts room hotspots on floor plans. None stacks one unit's own records across years; per dossier §3, none cross-checks a unit's past records at all.
- **Versus Room Truth:** Room Truth compares two positions of one wall. The Light Table shows a unit's whole history of measurements, so it can say things a slider can't: these two agree only because one copied the other; this year's sheet is blank but 2013's isn't; 2012 measured one space where 2021 measured two rooms.

### 3.6 Already thought of?

**Likely considered:** fit tools (dropped for lack of floor plans) and history views (Listing History exists). **Inference:** drawing the *history of measurements* is unlikely to have been tried, because the first result looks dirty. That dirt is this concept's content.

How each old reason dies:

- **No floor plans:** none needed. Tiles stay separate.
- **Dirty data:** it's the demo, labelled as records that differ, with no blame.
- **Listing-agent friction, including HouseSigma's own agents:** only inside Rooms, never on cards. The wording is "records differ", never "wrong". HouseSigma's listing team can see the same stack before publishing (v2; `challenger-blind-spots` Concept 3).
- **False precision:** the rendering shows precision record by record. A solid wall says how many independent records stand behind it.

The 806 hero caption (the judge's §6.4 change 3) is text only, and I've tightened its wording to what the record supports. The judge's draft said the other photos show "this room" empty; the coordinator only saw that they show *the unit* empty. Caption: "Furnished photo · the listing's other 43 photos show the unit empty · living listed 5.23 × 4.75 m (2026 sale) · 4.91 × 4.73 m (2020 lease)". There's no drawing on the photo, no detector and no "staged" verdict. (Mock: which room the hero shows is assumed for the fixture.)

### 3.7 Who gains

- **Buyer or renter:** sees which numbers have held for years and which one wall is in dispute, before booking a trip.
- **Agent:** the request carries one wall, both numbers, the threshold and one input. The agent card shows the same mini-stack, so the agent knows which side to measure.
- **Ops metric:** the primary metric is unchanged from Room Truth: the share of Schedule Viewing requests that arrive with a check. New data-quality count: measurements that fall outside every record ("record mismatch"), per 100 answered checks. Guardrails unchanged: request submission rate and time to first reply.

### 3.8 The wow: the first ten seconds

On the mock 806 page, one click on **To scale**:

1. **0–2 s:** the text rows lift off the table and settle as to-scale tiles on a pale, softly lit sheet with a 10 cm grid. Living and Kitchen, listed at the same 5.23 × 4.75 m, land on top of each other and become one tile with a doubled outline: "Listed twice? Drawn once."
2. **2–6 s:** a chip reads "2 records of this unit". A second sheet stamped "2020 · lease listing" slides out underneath, and the pair tilts into a fan. Through the stack, every edge lines up except two: the living room's edge steps 32 cm, and bedroom 2's about 20 cm.
3. **6–10 s:** the stack settles flat. Those two walls now print soft: a hatched band between the two positions, with a year at each edge. Everything else prints solid. Under the stack: "Solid where this unit's records agree. Soft where they don't."

A still of step 2 explains the product. No competitor can take that screenshot, because it's built from HouseSigma's own 2020 record.

### 3.9 4-hour prototype: states and interactions

Four interactions, as in Room Truth. The fan is part of the first click, and a **Records ▸** chip re-fans the stack at any time.

| State | Trigger | What's on screen |
| --- | --- | --- |
| 1. To scale *(first click: an unknown)* | **To scale** on 806 | Lift-off, fan and settle (§3.8). Banner: "Drawn from this unit's room records. Not a floor plan: positions, doors, windows and closets aren't in the record." Pill: "Ceiling height: not in any record." Size line: "Rows add up to 799 ft² as listed, 532 ft² with the shared space counted once. Listed: 700–799 ft²." |
| 2. Your things | Drag **Our bed** (custom, 193 × 203 cm) and **Desk** into 532's primary bedroom | 532's primary prints soft between 3.17 m (2026) and 3.80 m (2018), with "3.17 m is also Bedroom 2's width. Could be a copy, could be true." Each item's ring is drawn per record: the desk's chair zone is 14 cm on 2026's sheet and 77 cm on 2018's. A hairline marks 3.73 m inside the band. Verdict: "Depends on which record is right." The den has dashed walls; a queen leaves 30 cm at the foot. |
| 3. Scrub the soft wall | Press and hold the band, then drag | The wall glides between the two record positions. Wall-snapped items ride with it. The chair ring goes red, amber, then green as it crosses 3.73 m. Release, and the wall goes soft again. The verdict never leaves "Depends". |
| 4. Ask the agent | **Measure this wall** | The Schedule Viewing sidebar keeps its three fields and gains "Checks for your viewing (optional): 1": "Primary bedroom: measure the side listed as 3.17 m (2018: 3.80 m). Bed + desk need at least 3.73 m." **What the agent receives** shows the card: a thumbnail of that wall's stack, both numbers, the threshold, `Measured [ ] m`, and **Couldn't measure** with a reason. |
| 5. Focus pull, three lenses | The agent types 3.78 and presses Enter | **Client lens:** the soft band sharpens into a solid wall at 3.78 m in a different ink, and a new sheet lands on top: "Measured by your HouseSigma agent · 19 Dec 2026 (mock) · private to you". Verdict: "Measured 3.78 m · desk needs 3.73 m on these numbers · doors unchecked." **Ops lens:** the same stack with a pin per wall (attached, answered, couldn't, mismatch) and the counts. |

**Deliberately not built:** everything on Room Truth's list, plus WebGL, tilt-to-fan on phones, AR, any height drawing, a SigmaAI chip, live LLM calls, shortlist comparison, agent measurements on public listings, and real listing photos (placeholders only).

**v2, in order:**

1. "See it on my floor" (AR, in the app).
2. The listing team's pre-publish view of the same stack (`challenger-blind-spots` Concept 3).
3. A shared, approved measurement as a sheet waiting under the stack (`challenger-ops-first`'s Measure Once).
4. SigmaAI's watch-out text linking straight to the flagged tile.
5. The owner's stack on My Home.

### 3.10 Uncertainty and edge cases: exactly what the UI shows

| Case | Fixture | What the UI shows |
| --- | --- | --- |
| Matched rooms differ by more than 10 cm | 532 primary; 806 living; 123 den | A soft hatched band between the positions, with a year at each edge. The verdict is at best "Depends". The 10 cm line is a product rule, shown on hover. |
| Within 10 cm | 532 living (3.69 vs 3.6 m); 806 primary (within 6 cm) | Solid. Hover: "Records within 10 cm (2018 · 2026)." |
| Only one record | Any single-listing unit | One sheet, no fan, no chip: "One record for this unit. Nothing to cross-check." The legend says a solid wall here means one source. |
| Identical tables across records | 905's relists; 123's 2021 and 2026 | The sheets bundle into one thick sheet: "2 listings · identical tables · counted as one source." Copies never make a wall look more certain. |
| Names change, sizes agree | 409 ("Br" → "Master" → "Primary Bedroom") | Three sheets, every edge straight through. Chip: "Names changed. Sizes agree." This is the matcher test the judge asked for. |
| One space measured as two rooms | 123: 2012 living/dining as one 7.01 m space | A bracket links the 2012 tile to two 2021 tiles: "Measured as one space in 2012; as two rooms since 2021." No soft band. |
| Near-square room: can't tell which side differs | 806 bedroom 2: 2.92 × 2.95 m vs 2.93 × 2.75 m | Faint bands on both sides: "One side differs by about 17–20 cm. The records don't say which." Pairing sides in listed order gives 1 cm and 20 cm; crossed gives 17 cm and 2 cm. |
| Sides paired out of listed order | 123 master: 3.58 × 4.27 m vs 3.81 × 3.5 m | Paired by closest match (3.58 ↔ 3.50, 4.27 ↔ 3.81): "Sides paired by closest match. The listings may give them in a different order." |
| Low-confidence match | Mock 2018 "Bedroom 3" vs 2026 "Den" | The past tile floats off its slot on a dashed tether: "Not sure these are the same room. Shown separately." Buttons: **Same room** and **Not the same room**. |
| A value matches another room | 532: 3.17 m is also Bedroom 2's width | An info note with no conclusion. |
| Identical rows within one record | 806 living and kitchen | One tile with a doubled outline, "Listed twice? Drawn once", and a **Show as listed** toggle. The size line shows both totals. |
| Combined den | 532 den, "Combined w/Living" | Dashed walls: "No walls or door in the record." |
| Current sheet empty, past sheet has rows | 1908: none in 2026, rows in 2013 | The top sheet is blank, and the 2013 sheet shows through, desaturated and labelled "2013 record, not today's listing". Fit verdicts on it read "on 2013 numbers". Check: **Ask for current room sizes**. |
| No rows in any record | Mock lease | "No room sizes in any record. Nothing to draw, and we won't guess." Button: **Ask the agent for room sizes**. |
| A size is missing | Mock locker | Grey tile: "Size not listed. Can't draw." Left out of the size line. |
| Ceiling height | All | Pill: "Ceiling height: not in any record." Optional check: "Ask about ceiling height." Nothing is drawn. |
| The tilted view distorts sizes | Fan view | Corner label: "Tilted to compare records. Sizes are true only when flat." Furniture can only be dropped in the flat view. |
| Which wall "moved" | All disagreements | "Tiles are aligned at one corner to compare them. The records don't say which wall differs." |
| Past record not visible to this viewer | Signed-out fixture | Current sheet only. No chip and no new sign-in prompt. |
| Board-gated rows | Mock BC listing | No sheets until the existing agreement is accepted. |
| Agent couldn't measure | State 5 | The wall stays soft: "Your agent couldn't measure: furniture in the way. Still depends on which record is right." |
| Measurement outside every record | Agent types 3.50 | A new sheet at 3.50 m: "Differs from both listings." Ops pin: "record mismatch". |

### 3.11 Data needed, and whether HouseSigma has it

| Data | Does HouseSigma have it? |
| --- | --- |
| Current and past room rows per unit | Yes. Listing History opens past listings with their tables (coordinator §1). Room Truth's open question carries over: are past rows within display rights for each viewer? |
| Record type (sale or lease) and listing brokerage per record, to group copies | Yes. Both are on listing pages (teardown §3). |
| Which records this viewer can already see | Yes, through existing gating. |
| A small `check` object on Schedule Viewing | New and small, same as Room Truth. |
| Room height | Not needed, and not present. |
| AI: room matching across several records, copy grouping, one space vs two rooms, side pairing, anomaly flags | Runs in batch per unit. **Open question:** can it run on the harness engineering built for SigmaAI? |

### 3.12 Self-score and win probability (judge's method)

| # | Criterion | Room Truth (judge) | Light Table (mine) | Why it moves, or doesn't |
| --- | --- | ---: | ---: | --- |
| O1 | AI fluency | 4 | 4 | Same matcher, now visible as alignment, floating tiles and bundled copies. Still replayed, so I don't claim a 5. |
| O2 | Product depth | 5 | 5 | Adds observed shapes the slider couldn't show: copies, one space vs two rooms, near-square ambiguity, the optional height field. |
| O3 | Judgment | 4 | 4 | Same problem. |
| O4 | Scope | 5 | 5 | Same four interactions. The fan replaces the slider, with a 2D fallback and a written cut order. |
| O5 | Uncertainty | 5 | 5 | The uncertainty is the rendering. |
| C1 | Already-thought-of risk | 3 | 3 | The record-first first frame blunts "homework", but furniture is still there. I don't claim a 4. |
| C2 | Easier lives | 4 | 4 | Same. |
| C3 | Existing surface | 5 | 5 | Rooms tab, Listing History's records, Schedule Viewing. |
| C4 | Brokerage appeal | 4 | 4 | Same Tuesday. Ops is now the same check object, not a strip. |
| C5 | Visual wow | 4 | **5** | The stack is the core interaction, and the judge's C5 = 5 row names a stack and a timeline. The still frame explains the product. |
| C6 | Builder, not realtor | 5 | 5 | A non-agent can demo it. |
| | **Total** | **48** | **49** | |

**Arithmetic.**

- Mean: 49 / 11 = 4.455. On the judge's line (4.0 → 55%, 4.5 → 70%, so 30 points per 1.0 of mean): 55 + 0.455 × 30 = **68.6 → 69%**.
- Penalties: none. C1 is 3, so no −20. Engineering sees only data already on the page. Sales gets a request with a check. It isn't a realtor's idea or another chat. The CEO can't call it surface: it is the record. It doesn't touch Featured.
- Bonuses: +10 (the best moment is an unknown: the soft wall and the show-through), +5 (client, agent and ops see the same check), +5 (Rooms and Schedule Viewing). Mechanical: 88.6, capped at 80.
- The judge's practice for this cluster (verdict §6.1) is to withhold the cap and rank at the mean-mapped number. **Ranked: 69%**, against Room Truth's 66%.

**Sensitivity.**

- If the judge reads the 3D stack as scope creep (O4 → 4): 48 → **66%**, no gain. That's why the fan has a 30-minute time box and a flat fallback.
- If the judge credits the visible matching (O1 → 5): 50 → **71%**.
- If the judge also accepts that a record-first opening defuses "homework" (C1 → 4): 51 → **74%**, just under the judge's 75% starting ceiling.

### 3.13 Biggest risk

**The stack reads as decoration**, as in "you restyled the amber band". If the judge doesn't move C5, the extra build risk buys nothing. The defence is that every visual property is a fact: the number of sheets is the number of records; the offset is the centimetres of disagreement; solid vs soft is agreement among independent records; a bundle is a set of copies; the focus pull is a measurement. Rehearse one sentence: "The blur is how much this unit's own records disagree about that wall."

Second risk: units with more than one record may be rare (Room Truth's open question 1). Where a unit has one record, the Light Table degrades honestly into Room Truth's plain tiles, and says so.

### 3.14 Head-to-head vs Room Truth

**The strongest honest case for the Light Table**

1. **C5 moves for a reason the judge wrote down.** A stack on a timeline is the kind of core interaction the judge's C5 = 5 row describes, and the still frame is the product.
2. **It answers Room Truth's named kill shot** ("this is the example from their own brief") with its first frame: a stack of HouseSigma's own records, not furniture on a plan. Furniture arrives second, as the probe that decides which wall matters.
3. **It handles every record shape the mini-audit found:** two to four records, copies, an empty current listing, one space vs two rooms, and near-square ambiguity. A two-stop slider can only show 532.
4. **It absorbs all three of the judge's §6.4 changes:** it opens on 806 with both common unknowns, the Sales line lands by 0:22, and the 806 caption is text only (with tighter wording).
5. **It is the CEO's founding story, drawn:** show the record, including where it disagrees.

**The strongest honest case against**

1. It may be the same idea, prettier. If C5 doesn't move, it ties Room Truth at 66% and carries more build risk.
2. 3D and blur can look like a rendering bug, and blur alone is poor for accessibility (hence the hatch and labels).
3. More fixtures mean more places for a mock number to be wrong in front of the panel.
4. Victor Chen's "smallest realistic slice" test may prefer Room Truth's plainer build, or `challenger-ops-first`'s even smaller one.

### 3.15 Kill-shot check (calibration §4, all 13)

| # | Red flag | Light Table |
| ---: | --- | --- |
| 1 | Faking data | **Pass.** The records are HouseSigma's own. No adjacency and no heights are drawn. Corner alignment and side pairing are labelled conventions. |
| 2 | Over-scope | **Watch.** CSS 3D plus multi-record data. Mitigated by replacing the slider, a 30-minute time box on the fan, a flat fallback and a written cut order. |
| 3 | Duplicate of shipped work | **Pass.** Listing History opens records one at a time; Redesign restyles photos; SigmaAI writes text. |
| 4 | Competes with the brokerage | **Pass.** Rooms tab only; "records differ", with no blame; Featured untouched. |
| 5 | Dark patterns | **Pass.** Checks are optional; no new sign-in prompt; past records appear only where already visible. |
| 6 | Licence-coded | **Pass.** |
| 7 | Uncertainty claimed, not shown | **Pass.** It is the rendering. |
| 8 | Another AI chat | **Pass.** |
| 9 | Unlabelled staging or AI furniture at fake scale | **Pass.** No furniture on photos. The 806 caption is evidence text, not an "AI detected" stamp. |
| 10 | Internal-only ops | **Pass.** |
| 11 | Single anecdote as market size | **Pass.** The mini-audit is treated as "not a one-off, not a rate". |
| 12 | Fengshui-as-product | Not applicable. |
| 13 | Invented numbers | **Pass.** Every fixture value is observed or labelled mock; the 10 cm line is labelled as a rule; no volumes. |

Hard fails (interactive front end, mock data, one afternoon, one problem, unknowns on screen): all pass. The afternoon holds only if the cut order is respected.

### 3.16 Mock data delta

Room Truth's schema stays. Additions (JSON Schema draft 2020-12, fragment):

```json
{
  "records[]": {
    "listingType": { "enum": ["sale", "lease"] },
    "listingBrokerage": { "type": "string", "description": "Mock name; used only to group copies" },
    "sourceGroup": { "type": "string", "description": "AI or heuristic output: records with identical tables share a group and count once" }
  },
  "records[].rooms[]": {
    "heightM": { "type": "null", "description": "The PropTx field exists but is optional; never drawn" }
  },
  "matches[]": {
    "pastRoomIds": { "type": "array", "items": { "type": "string" }, "description": "One or more, for one space vs two rooms" },
    "kind": { "enum": ["same_room", "one_space_vs_rooms", "uncertain"] },
    "sidePairing": { "enum": ["listed_order", "closest_match", "ambiguous"] }
  },
  "display": { "agreementToleranceM": 0.10 }
}
```

**Fixture provenance**

| Fixture | Observed (coordinator, 17 Dec 2026) | Mock |
| --- | --- | --- |
| 806 (2026 sale, 2020 lease) | Living 5.23 × 4.75 vs 4.91 × 4.73; Kitchen 5.23 × 4.75 (2026); Bedroom 2 2.92 × 2.95 vs 2.93 × 2.75; Primary 3.69 × 2.95 (2026), within 6 cm in 2020 | The 2020 primary (3.63 × 2.95), 2020 kitchen, foyer and locker. **Update Room Truth's fixture B**, which used a mock 3.05 × 2.74 Bedroom 2, and rebalance the mock rows so totals still hit the observed 799 and 532 ft². |
| 532 (2026, 2018) | Primary 3.17 × 3.3 vs Master 3.80 × 3.30; Living 5.8 × 3.6 vs 5.80 × 3.69; Den 2.33 × 2.15 "Combined w/Living"; Bedroom 2 width 3.17 | As in Room Truth's fixture A |
| 123 - 637 Lake Shore Blvd W (three records in the fixture) | Den 4.37 × 2.57 (2012) vs 3.38 × 2.62 (2021); master 3.58 × 4.27 vs 3.81 × 3.5; 2012 living as one 7.01 m space; 2021 and 2026 identical. The audit also opened a 2011 record whose rows it didn't report separately, so it is left out. | The second dimension of the living space; dining size |
| 409 - 21 Grand Magazine St (three records) | Sizes agree; names "Br" → "Master" → "Primary Bedroom" | All sizes |
| 1908 - 90 Stadium Rd | No rows in 2026; rows in 2013 | The 2013 sizes |
| 905 - 90 Stadium Rd (relists) | Same table each time; living, dining and kitchen all about 6.57 × 4.92 m | Other rows |

**Sample: 123 - 637 Lake Shore Blvd W (mock, modelled on the mini-audit; abridged).**

```json
{
  "mock": true,
  "listingId": "MOCK-123-637LS-2026",
  "records": [
    { "recordId": "r2026", "listedYear": 2026, "listingType": "sale", "isCurrent": true, "visibleToViewer": true,
      "listingBrokerage": "Brokerage B (mock)", "sourceGroup": "g-recent",
      "rooms": [
        { "roomId": "liv", "name": "Living", "widthM": 3.96, "lengthM": 3.05, "heightM": null },
        { "roomId": "din", "name": "Dining", "widthM": 3.05, "lengthM": 3.05, "heightM": null },
        { "roomId": "pri", "name": "Primary Bedroom", "widthM": 3.81, "lengthM": 3.5, "heightM": null },
        { "roomId": "den", "name": "Den", "widthM": 3.38, "lengthM": 2.62, "heightM": null }
      ] },
    { "recordId": "r2021", "listedYear": 2021, "listingType": "sale", "isCurrent": false, "visibleToViewer": true,
      "listingBrokerage": "Brokerage C (mock)", "sourceGroup": "g-recent",
      "rooms": "identical to r2026 (observed: tables identical)" },
    { "recordId": "r2012", "listedYear": 2012, "listingType": "sale", "isCurrent": false, "visibleToViewer": true,
      "listingBrokerage": "Brokerage A (mock)", "sourceGroup": "g-2012",
      "rooms": [
        { "roomId": "ld12", "name": "Living/Dining", "widthM": 7.01, "lengthM": 3.05, "heightM": null },
        { "roomId": "mst12", "name": "Master", "widthM": 3.58, "lengthM": 4.27, "heightM": null },
        { "roomId": "den12", "name": "Den", "widthM": 4.37, "lengthM": 2.57, "heightM": null }
      ] }
  ],
  "matches": [
    { "currentRoomId": "den", "pastRecordId": "r2012", "pastRoomIds": ["den12"], "kind": "same_room",
      "sidePairing": "listed_order", "confidence": 0.9 },
    { "currentRoomId": "pri", "pastRecordId": "r2012", "pastRoomIds": ["mst12"], "kind": "same_room",
      "sidePairing": "closest_match", "confidence": 0.84,
      "reason": "Master/Primary naming; sides paired 3.58↔3.50 and 4.27↔3.81" },
    { "currentRoomId": "liv", "pastRecordId": "r2012", "pastRoomIds": ["ld12"], "kind": "one_space_vs_rooms",
      "confidence": 0.77, "reason": "2012 Living/Dining 7.01 m ≈ 2026 Living 3.96 + Dining 3.05" }
  ],
  "anomalies": [
    { "type": "records_disagree", "roomIds": ["den", "den12"], "message": "4.37 m (2012) vs 3.38 m (2021, 2026)" },
    { "type": "records_disagree", "roomIds": ["pri", "mst12"], "message": "4.27 m (2012) vs 3.81 m (2021, 2026); 3.58 vs 3.50 within 10 cm" },
    { "type": "copied_record", "roomIds": [], "message": "2021 and 2026 tables identical; counted as one source" },
    { "type": "measured_as_one_space", "roomIds": ["liv", "din", "ld12"], "message": "One 7.01 m space in 2012; two rooms since 2021" }
  ]
}
```

The rule "identical tables count once" applies whether or not the brokerages match: an exact match is more often a copy than two independent measurements (905 shows the copy case). It is a conservative product rule, labelled as one.

### 3.17 Build plan delta (four hours, AI-assisted)

Same stack as Room Truth: Vite, React, TypeScript, plain SVG with pointer events, Tailwind, Vitest. The fan uses CSS 3D transforms; no WebGL, no 3D library.

| Time | Step | How AI is used | Done when |
| --- | --- | --- | --- |
| 0:00–0:25 | Fixtures: 806, 532, 1908 and the lease (demo); 123, 409, 905 (one click away) | Claude drafts JSON from the provenance table and recomputes every total against 799, 532 and 654 ft²; the candidate checks by hand. One real prompt run produces matches, copy groups, one-space-vs-rooms links and side pairing, including one low-confidence match; the output is saved and replayed. | Fixtures validate |
| 0:25–0:45 | Listing shell | Cursor, from the round-1 screenshot | The Rooms table renders |
| 0:45–1:25 | Sheet renderer | Cursor: one SVG per record, rooms in shared slots anchored at one corner; merged tile; dashed walls; grey tiles; legend; banner | 806 looks right, flat |
| 1:25–1:55 | Fan, settle and soft walls (**time-boxed**) | Cursor: CSS `perspective`, `rotateX` and `translateZ` per sheet with a spring; soft walls as SVG blur plus hatch | The fan reads in under 4 seconds. **If it doesn't by 1:55, ship flat offsets** (sheets stepped 8 px down and right, no tilt) and move on. |
| 1:55–2:50 | Fit engine and drag | Claude: a pure `evaluate(room, items, wallPositionM)` and `thresholdFor()`, plus a Vitest table pinning 3.72, 3.73 and 3.74 m, copies and near-square pairing | 14 cm, 77 cm, 3.73 m |
| 2:50–3:10 | Scrub the soft wall | Cursor: a press-and-hold drag clamped to the band; release returns it to soft | Red turns green at the hairline |
| 3:10–3:40 | Check, agent card, focus pull, ops pins | Cursor builds; Claude runs a copy pass against a never-say list: "fits" without "on these numbers", "wrong", "error", "staged", "AI detected", "verified" without a name and date | A check can be measured, marked "couldn't", or removed |
| 3:40–3:52 | Edge-state switcher | Claude turns §3.10 into a click-through checklist | Every row reproduces |
| 3:52–4:00 | Deploy and backup recording | — | A live URL exists |

**Cut first, in this order:** the 905 and 409 fixtures, feet labels, ops pins (keep the agent card), the 123 fixture, then the fan (flat offsets).

**Never cut:** 806's first frame (merged tile and soft wall), 532's threshold, the scrub, the agent input and focus pull, 1908's show-through, and the lease empty state.

---

## 4. 90-second demo script (Light Table)

| Time | Click | On screen | Say |
| --- | --- | --- | --- |
| 0:00–0:06 | None | Mock 806 - 90 Stadium Rd page. Rooms tab as today: text rows. Schedule Viewing on the right. | "Every GTA listing must give its room sizes. HouseSigma also keeps every earlier listing of the unit." |
| 0:06–0:16 | **To scale** *(first click: an unknown)* | Rows lift into tiles; living and kitchen land as one tile, outlined twice; "2 records"; the 2020 lease sheet slides under; in the fan, the living edge steps 32 cm; the stack settles with that wall soft. | "Two listings of this unit, six years apart. Solid where they agree, soft where they don't. And the open-plan space is listed twice, so we draw it once." |
| 0:16–0:24 | None | Caption on the hero photo: furnished photo, the other 43 photos show the unit empty, both living sizes. | "Nothing drawn on the photo, just what the record says beside it. And when a wall is soft, the agent gets that wall, not a blank form." |
| 0:24–0:38 | Switcher: **532**. Drag **Our bed**, then **Desk**. | The primary is soft between 3.17 and 3.80 m, with "3.17 is also Bedroom 2's width". The chair ring is red on 2026's sheet, green on 2018's. A hairline at 3.73 m. | "Our actual bed, and my desk. On 2018's numbers I can pull out my chair. On 2026's, I can't." |
| 0:38–0:46 | Press and hold the soft wall; drag | The wall glides, the desk rides with it, the ring turns green at 3.73. Release, and it's soft again. | "It all hangs on one wall: 3.73 metres. I can't pick the truth. Let go, and it's soft again." |
| 0:46–0:58 | **Measure this wall**, then **What the agent receives** | The three fields are unchanged, plus "Checks (optional): 1". The agent card shows the wall's mini-stack, both numbers, the threshold and one input. | "This is the agent's Tuesday: one wall, two numbers, one box." |
| 0:58–1:10 | Agent types **3.78**, Enter; switch to the **Client** lens | Focus pull: the band snaps into a solid wall at 3.78 m. A sheet lands on top: "Measured by your HouseSigma agent · 19 Dec (mock) · private to you". "Desk needs 3.73 m on these numbers · doors unchecked." Ops pins: 1 attached, 1 answered. | "Thirty seconds with a laser measure, and the wall comes into focus before anyone travels." |
| 1:10–1:20 | Switcher: **1908** | A blank 2026 sheet; the 2013 sheet shows through, labelled "2013 record, not today's listing"; **Ask for current room sizes**. | "This year's listing has no room sizes. 2013's did. We show 2013 as 2013, and we ask." |
| 1:20–1:30 | Switcher: **123**, then **Records ▸** | Three sheets. The den steps 99 cm in 2012; 2021 and 2026 bundle into one: "identical tables, counted as one source". | "Two of these listings are identical, so they count once. Agreement has to be earned." |

If asked: 409 is one click away (three sheets straight through, only the names change), and so is the lease with no rows ("we won't guess").

---

## 5. Relation to the other round-5 challengers

- **`challenger-ops-first` (Room Truth, Measure Once; 69% by its own arithmetic, 52% by verdict-2, not adopted):** it shrinks Room Truth towards reusing an approved measurement and cuts the furniture tray and slider. On wow, that's the opposite trade to mine. On the record, the two are compatible: an approved measurement would be one more sheet, "answer available, not sent", waiting under the stack (v2).
- **`challenger-blind-spots`:** its Concept 2 (pre-construction plans) is the strongest honest home for furniture on a real plan, so I didn't re-propose it (verdict-2: 32%). Its Concept 3 (Pre-Publish Beat) was adopted by verdict-2, and it renders naturally on this stack: the listing team's draft is simply the top sheet (§7).

---

## 6. Bottom line

From the visual lens, nothing outside Room Truth's area beats it honestly. The lens's best contribution is to draw Room Truth as what it already is underneath: a stack of HouseSigma's own records. That lifts C5 for a reason the judge wrote down and moves the ranked win probability from **66% to 69%** (honest range 66–74%). On top of verdict-2's winner it makes **50/55, ranked 71–73%, or 70% if the judge's withhold is fixed** (§7). It costs the slider, rotation and a few fixtures, not a second afternoon. The one thing it must never become is a prettier amber band: every pixel has to be a fact the record can defend.

---

## 7. Addendum: after judge-verdict-2 and the expanded audit

Both landed on my rebase, about 12:30 AM Toronto on 18 Dec 2026, after the sections above were written. Verdict-2 says this file was not in its ruling.

### 7.1 What changed

- **New winner:** Room Truth + Pre-Publish Beat, 49/55, ranked **70%** ([verdict-2 §1.5 and §5](../round3/judge-verdict-2.md)). The gain is on C4 (4 → 5). C5 stays at 4: verdict-2 says C5 "still belongs to Room Truth's sliding wall", and offers to reopen it if this file produces a spatial object that is not furniture-on-plans, not a sun cone and not a 3D nuisance radar. A stack of the unit's own records is none of those.
- **Expanded audit** ([coordinator findings](../round1/coordinator-signed-in-findings.md), 18 Dec 2026; 14 listings in 8 buildings; small and non-random, not rates): 8 listings had room tables from different years, and 4 of those disagreed by more than 10 cm (25–99 cm). 10 of 14 listed one open space as two or three identical rooms. 3 of 14 current listings had no rows, and 2 of those had rows in an older listing. On HouseSigma's own Featured listings: [745 Marksbury Rd](https://housesigma.com/on/pickering-real-estate/745-marksbury-road/home/BGMnKYq9VbjYw1Qr/?id_listing=nbq6y12mMkB7o9DA) lists kitchen and dining both at 7.09 × 5.29 m; [80 Yorkshire St N](https://housesigma.com/on/guelph-real-estate/80-yorkshire-st-n/home/amgL7A41xomyZ1MW/?id_listing=JKdOYrBOKPoY54lW) lists a basement laundry at exactly the kitchen's 5.1 × 3.5 m (copy or true); [94 Alma St](https://housesigma.com/on/port-colborne-real-estate/94-alma-street/home/N0A9X3jzaLL3vgxV/?id_listing=K8OgYBzRNqwYJmG2) lists a 3.9 × 3.4 m bathroom (worth a check, not an error); [726 Rouncey Rd](https://housesigma.com/on/kanata-real-estate/726-rouncey-road/home/DO1w3Wq1Apwy8Jg0/?id_listing=nbq6y12mxZE7o9DA) looks clean.

### 7.2 Light Table on the new winner: sheet and arithmetic

| | O1 | O2 | O3 | O4 | O5 | C1 | C2 | C3 | C4 | C5 | C6 | /55 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Room Truth + Pre-Publish (verdict-2) | 4 | 5 | 4 | 5 | 5 | 3 | 4 | 5 | 5 | 4 | 5 | 49 |
| + Light Table (mine) | 4 | 5 | 4 | 5 | 5 | 3 | 4 | 5 | 5 | **5** | 5 | **50** |

- Mean 50 / 11 = 4.545 → 55 + 0.545 × 30 = **71.4** start. No penalties. +10, +5, +5 → capped at 80.
- Verdict-2 ranked its 49/55 winner at 70: 1.5 points above the mean-mapped 68.5, described as shrinking the cap withhold to 70.
- **If the rank keeps tracking the sheet** (verdict-1 ranked at the mean-mapped number, which gives 71; verdict-2's extra 1.5 gives 73): **71–73%**.
- **If the 10-point withhold below the cap is fixed:** **70%**, no gain, unless the record-first opening shrinks the "homework" part of that withhold (the argument in §3.14).
- In the room I would claim 71%, not 73%.

### 7.3 Pre-Publish on the same stack, with no new view

The listing team's draft is simply the top sheet, stamped "Draft · not published", laid over the unit's past sheets.

- **745 Marksbury:** kitchen and dining land in one slot as a doubled tile. Both rows stay visible, with **Merge** or **Confirm** and no one-click dismiss (verdict-2's rule).
- **80 Yorkshire:** laundry and kitchen stay two tiles, with "Same size as the kitchen: could be a copy, could be true." No flag (verdict-2: withhold).
- **94 Alma:** the bathroom tile reads "Unusually large: check, not an error."
- **726 Rouncey:** "No flags."
- **A 532-style draft** whose primary bedroom disagrees with the unit's 2018 sheet prints soft: "Measure before publishing."

Client, agent and listing team then look at one object, which keeps the three-lens claim honest.

### 7.4 What gets cut so both fit one afternoon

Verdict-2 already cut the ops strip, the BC and signed-out fixtures, and the tray to queen, desk and custom. On top of that, cut:

- my ops pins (the listing-team lens replaces them);
- the scrub (verdict-2's spec has no slider; the fan and the focus pull carry C5);
- the 123 and 905 fixtures (one click away only if time allows; 409 stays, as verdict-2 asks);
- rotation and feet labels.

That frees roughly 35 minutes (scrub 20, ops pins about 10, fixtures about 5), which pays for the Pre-Publish lens: four fixtures and the review list on the top sheet. **Never cut:** 806's first frame, 532's "Depends" with its threshold, the agent measurement with the focus pull, the 1908 show-through, and Marksbury's doubled tile with Merge or Confirm.

### 7.5 Queen, not king

Verdict-2 asks for a queen and a desk in 532's primary bedroom and says not to open with a king. With a queen (152 cm wide), the threshold is 0.60 + 1.52 + 0.70 + 0.50 = **3.32 m**. The chair zone is 55 cm on 2026's 3.17 m (guide 70 cm) and 118 cm on 2018's 3.80 m, so the verdict is still "Depends". A measured 3.78 m reads "desk needs 3.32 m on these numbers". In §3.9 and §4, replace "Our bed (custom king)" with Queen, and 3.73 m with 3.32 m.

### 7.6 Real fixtures the expanded audit adds

- **370 - 23 Cox Blvd:** four records (2017, 2019, 2022, 2026) agree, and living and dining are identical in every one. Four sheets line up straight through with the doubled tile on each: the strongest picture of agreement, and a sign that a duplicate row can be a habit rather than a one-off error.
- **906 - 33 Cox Blvd:** no rows in 2026; the 2006 and 2010 sheets show through.
- **902 - 3883 Quartz Rd:** no rows in the 2026 sale or the 2025 and 2024 leases. This is the real "no room sizes in any record" case, and it's a rental history, so it replaces my mock lease.
- **3502 - 117 McMahon Dr:** living, dining and kitchen are all 6.71 × 4.22 m in both 2020 and 2026: "Identical in both records. Still drawn once."
- **580 - 23 Cox Blvd:** living 6.00 vs 6.25 m (25 cm); the 2018 record lists living and dining as identical.

This also eases §3.13's second risk: 8 of the 14 sampled listings had tables from more than one year. That's not a rate, but multi-sheet stacks are not rare in this sample.

### 7.7 Revised 90-second script on the stacked shape

Verdict-2 asks for Marksbury and the rail check by 0:18, before any furniture.

| Time | Beat |
| --- | --- |
| 0:00–0:12 | **806, To scale** *(first click: an unknown)*. Lift-off; living and kitchen become one doubled tile; the 2020 lease sheet fans under; the living edge steps 32 cm; the stack settles with that wall soft. "Solid where this unit's records agree, soft where they don't. Ten of fourteen listings in the audit listed one space twice. Not a rate." |
| 0:12–0:18 | Click the soft living wall, then **Attach**. The rail shows "Checks (optional): 1". "The agent gets a wall, not a blank form." |
| 0:18–0:28 | **Listing team** lens: the 745 Marksbury draft lands as the top sheet; kitchen and dining as one doubled tile; Merge or Confirm. "Same engine, on HouseSigma's own Featured listing this morning. Privately, before publishing." |
| 0:28–0:42 | **532**: drag Queen, then Desk. The primary is soft from 3.17 to 3.80 m, with a hairline at 3.32 m; the chair ring is red on 2026's sheet, green on 2018's. "On 2018's numbers I can pull out my chair. On 2026's, I can't." |
| 0:42–0:52 | The agent types 3.78: focus pull and a "Measured" sheet. A second check, "Couldn't measure: furniture in the way", stays soft. |
| 0:52–1:02 | **1908** (or 906): a blank current sheet, with past sheets showing through, labelled past. "We show 2013 as 2013, and ask." |
| 1:02–1:14 | Yorkshire: same-size laundry, withheld as "could be true". Alma: "check, not an error". 370 Cox: four sheets straight through. "It doesn't accuse, and when the records agree, it says so." |
| 1:14–1:30 | Close on the same check in three projections. Primary metric: share of viewing requests on listings with a Rooms table that arrive with a specific check. Guardrails: submission rate and time to first reply. Listing-side metric: Featured drafts with an unresolved identical-row or disagreement flag (verdict-2 §4). |

---

## 8. Alignment with judge-verdict-3 (the governing shape)

[Verdict-3](../round3/judge-verdict-3.md) scored this file as an upgrade on the 70% shape: **73%** (50/55, C5 = 5 because the stack encodes facts; O4 stays 5 only because the fan is optional). Where it differs from §7, verdict-3 wins:

- **Flat offset sheets by default.** The 3D fan is an optional 30 minutes, built only after everything else works. If the last hour is contested, cut the fan and keep Marksbury. This reverses my §3.17 default, where the fan was part of the first click with a flat fallback.
- **Keep the scrub.** The soft wall stays the scrub; §7.4's cut of it is withdrawn. Ops pins stay cut: Pre-Publish is the third lens.
- **Built fixtures:** 806, 532, 1908 and 745 Marksbury. Yorkshire is a withhold chip, not a fixture; Alma and Rouncey are said, not built. 123, 905 and the 806 near-square case live in copy; 409 becomes one chip on 532's name change.
- **Timing:** the "records, not a plan" line by 0:08; the rail check by about 0:20; Marksbury at about 1:00.

**Final 90-second script on verdict-3's shape**

| Time | Click | On screen | Say |
| --- | --- | --- | --- |
| 0:00–0:08 | **To scale** on 806 *(first click: an unknown)* | Rows lift into tiles on the top sheet; living and kitchen become one doubled tile; the 2020 lease sheet sits offset beneath; the living wall prints soft (32 cm) | "This unit's own records, stacked. Solid where they agree, soft where they don't." |
| 0:08–0:14 | None | Hero caption: furnished photo, the other 43 photos show the unit empty, both living sizes. Pill: ceiling height not in any record | "The first frame is this unit's records, not a floor plan. The bed is the probe, not the product." |
| 0:14–0:20 | Click the soft wall, then **Attach** | Rail: "Checks (optional): 1" | "The agent gets a wall, not a blank form." |
| 0:20–0:34 | **532**: drag Queen, then Desk | Primary soft from 3.17 to 3.80 m; hairline at 3.32 m; chair ring red on 2026's sheet, green on 2018's; one chip, "Master → Primary: names changed" | "On 2018's numbers I can pull out my chair. On 2026's, I can't." |
| 0:34–0:40 | Press and hold the soft wall; drag; release | The wall glides, the ring turns green at 3.32 m, then the wall goes soft again | "I can't pick the truth." |
| 0:40–0:50 | Agent types 3.78, Enter | Focus pull: a solid wall at 3.78 m and a "Measured · 19 Dec (mock) · private to you" sheet; "desk needs 3.32 m on these numbers · doors unchecked" | "Thirty seconds with a laser measure, and the wall comes into focus." |
| 0:50–1:00 | Switcher: **1908** | A blank 2026 sheet; the 2013 sheet shows through, labelled past; **Ask for current room sizes** | "We show 2013 as 2013, and ask." |
| 1:00–1:14 | **Listing team** lens: **745 Marksbury** | The draft lands as the top sheet; kitchen and dining as one doubled tile with both rows visible; Merge or Confirm. Chip for Yorkshire-style cases: "could be a copy, could be true" | "Same engine, on HouseSigma's own Featured listing this morning. Privately, before publishing." |
| 1:14–1:30 | None | The same check in three projections; the metrics | "Success is the share of viewing requests that arrive with a specific check, without fewer requests or slower first replies. A unit with one record just gets plain tiles, and says so." |
