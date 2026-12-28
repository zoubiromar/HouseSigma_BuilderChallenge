# The best improvement area: Room Truth

Coordinator: the Grok Build cloud agent from step 1, running Claude Opus 5.5 (step 1 wrongly gave the model as Grok 4.7). Researched and judged from about 10:55 PM on 17 December to about 12:50 AM on 18 December 2026, Toronto time (about two hours), with 16 AI agents across six rounds. Every claim links to a source in `research/`; inferences are labelled.

**Answer.** Turn the listing page's Rooms tab, today a text table of dimensions, into **Room Truth**:
- **To scale, on the unit's own records.** The rooms are drawn to scale on a stack of that unit's dated HouseSigma listings. Walls are solid where the records agree and soft where they don't.
- **Your own furniture.** You drop in your own bed and desk at true size.
- **One check to the agent.** When a soft wall decides whether something works, that one wall goes, as a measurement request, onto the existing Schedule Viewing form. The agent's number brings it into focus.
- **Before HouseSigma publishes.** The same check runs privately on HouseSigma's own listings before they go live.

On the panel judge's method it wins at **73%**, against **61%** for the strongest operations idea (Viewing Relay, a receipt for viewing requests). Three challengers tried to beat it. None did, and two made it better.

---

## 1. The idea in one screen

**Pitch.** "Is the bedroom bigger than ours?" HouseSigma already holds the numbers to answer that, and shows them as text.

**Where it lives.** Listing page → Key Facts / Details / **Rooms** → a new **Table | To scale** switch (the table stays the default). The sticky **Schedule Viewing** form gains an optional "checks" block. A private listing-team view reuses the same check on HouseSigma's own drafts. No new app, queue or chat.

| Who | What they get |
| --- | --- |
| Buyer or renter | Rooms at true scale in their own terms (my bed, my desk), where the record is solid and where it's unsure, and the one measurement that would settle it. |
| HouseSigma agent | A request that arrives with a specific check (one wall, two candidate values, a threshold, one input box) instead of three blank fields. |
| HouseSigma listing team | The same flags on its own draft before publishing: one space listed twice, a value copied from another room, the unit's own records disagreeing. Merge or confirm. |

**Why now.**
- Exact square footage never reaches public sites (PropTx makes it broker-only), so buyers see "700–799". Every room's dimensions have been mandatory on Toronto-area listings since 1 March 2025. ([OnePoint, 5 Feb 2025](https://www.onepointar.ca/post/proptx-q1-system-enhancements); [KW Portfolio, 12 Feb 2025](https://www.kwportfolio.ca/trreb-updates/new-mandatory-fields-take-effect-february-18))
- AI-altered and staged photos were a fast-growing complaint in 2026 (six Reddit threads, 374 points, three on HouseSigma listings). An association leader says the core complaint is scale: a queen seems to fit where a single bed won't. RECO (22 Oct and 4 Dec 2026) wants "no doubt" about what is real. ([english-user-voice](../research/round1/english-user-voice.md); [Cottage Life, 16 Dec 2026](https://cottagelife.com/realestate/real-estate-council-of-ontario-stepping-in-to-put-better-safeguards-on-ai-generated-photos-of-property-listings/); [RECO](https://www.reco.on.ca/news/for-the-record-december-2026/))
- HouseSigma's Redesign Visualizer (iOS 7.37.0, 28 May 2026) restyles a photo's floors and walls. It is app-only and never measures. ([App Store](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256))

**Why only HouseSigma.** It keeps past listings of the same unit, with their room tables, and those tables often disagree. I checked 20 condo listings in 10 buildings across downtown Toronto, North York, Etobicoke, Scarborough, Markham and Mississauga, read-only in the candidate's signed-in session on 17–18 Dec 2026:
- **Of the 13 units with room tables from different years, 6 disagreed with themselves by more than 10 cm** (25 cm to 1.28 m). Examples:
  - unit 532 at 90 Stadium Rd: primary bedroom 3.80 m in 2018 vs 3.17 m in 2026;
  - unit 1604 at 2230 Lake Shore Blvd W: primary bedroom 3.53 m vs 4.81 m on the same side (2021 vs 2026);
  - unit 1504 at 50 Town Centre Ct: in 2025, one 7.64 m living/dining/kitchen space and no den; in 2026, a 4.33 m living/dining/kitchen space plus a 3.24 m den. Both records came after the 2025 rule.
- **The other 7 agreed within 6 cm, but agreement can be a copy.** Unit 1807 at 2230 Lake Shore Blvd W repeats its 2013 table number for number in 2026.
- **15 of 20 listed one open living/dining(/kitchen) space as two or three rooms with identical sizes** in at least one record.
- **4 of 20 current listings showed no room sizes**, despite the rule. For 2 of them, an older listing of the same unit had them.
- **HouseSigma's own listings show the same pattern.** Of four HouseSigma Inc. listings I checked in its Featured row, 745 Marksbury Rd gives kitchen and dining the same 7.09 × 5.29 m, with the kitchen tagged "Combined w/Living" and the dining room "Combined w/Kitchen": one open space counted twice.

It's a small, non-random sample, not a rate. ([coordinator findings](../research/round1/coordinator-signed-in-findings.md))

---

## 2. How the decision was made, and how close it was

| Stage | Result |
| --- | --- |
| 40 lab concepts + 5 wildcards scored | Top of the pool: Where's my viewing? 59%, One Fact Away 58%, The Missing Inch 58% (room fit), Your Place, Overlaid 56% |
| Two refined finalists, head to head | **Room Truth 66%** (48/55) vs **Viewing Relay 61%** (47/55) |
| Three challengers try to beat or upgrade the winner | Nothing beat it outright. **Pre-Publish Beat** adopted (66% → 70%). **Light Table**, the stack of record sheets, adopted (70% → **73%**, 50/55). |

The judge (Grok 4.6) is a different model family from all four concept labs (Claude, GPT, Gemini, Kimi) and is calibrated on six panel personas. Its reasons for Room Truth over Viewing Relay:
- A still screenshot of a disputed wall explains the product; a screenshot of a ticket explains a status.
- Engineering can see the data on today's page.
- Sales gets a real Tuesday: one wall, one number, and duplicates caught on its own listings.
- HouseSigma's founding story is showing the record, including when it disagrees.

Full rulings: [`judge-verdict-1.md`](../research/round3/judge-verdict-1.md), [`judge-verdict-2.md`](../research/round3/judge-verdict-2.md), [`judge-verdict-3.md`](../research/round3/judge-verdict-3.md).

| Criterion (1–5) | Room Truth (final) | Viewing Relay |
| --- | ---: | ---: |
| AI fluency | 4 | 3 |
| Product depth | 5 | 4 |
| Judgment | 4 | 5 |
| Scope discipline | 5 | 5 |
| Handling uncertainty | 5 | 5 |
| Low "already thought of" risk | 3 | 3 |
| Makes lives easier | 4 | 4 |
| Builds on an existing surface | 5 | 5 |
| Brokerage panel appeal | 5 | 5 |
| Visual / interactive wow | 5 | 4 |
| Product builder, not realtor | 5 | 4 |
| **Total /55** | **50** | **47** |
| **Win probability** | **73%** | **61%** |

**Convergence, honestly.** All four concept labs put a room-truth concept in their pool, three in their top two. The problem was the dossier's #1 before any lab saw the room-history finding. The judge still flagged the solution as partly steered by a fact I shared mid-round, and docked it for resembling the brief's own floor-plan example. It climbed in three steps:
- **62% → 66%:** the first room-history audit.
- **66% → 70%:** the pre-publish check on HouseSigma's own listings, backed by the wider audit.
- **70% → 73%:** a first frame made of the unit's own records rather than furniture on a plan.

---

## 3. Final shape of the prototype

**What the visuals mean.** Each dated listing of the unit is a translucent sheet, slightly offset, newest on top. Every visual property carries a fact:
- the number of sheets is the number of independent records;
- an identical relist counts once, because copies are common (1807's 2026 table repeats 2013's);
- the offset between two walls is the size of the disagreement in centimetres;
- solid means the records agree, soft means they don't.

The soft wall is also the control: drag it between the two recorded values and your furniture rides along. When the agent's measurement arrives, that wall snaps solid, dated and attributed. A unit with only one record gets plain tiles and says so. Flat sheets are the default; a 3D fan on the first click is an optional 30 minutes, built only once everything else works. If a panelist can't tell what a blur means, it gets cut.

**Five parts.**

1. **To scale.** Rooms become separate to-scale tiles, never arranged into a floor plan, under a permanent "not a floor plan" banner. Identical rows merge into one tile ("listed twice, drawn once"), with the raw table one toggle away. A size line compares the rooms total with the listed range. No $/sq ft.
2. **Your things.** Queen, desk, or a custom size, nothing more; no rotation. Walkway rings are labelled as guides. The verdict is always "works / doesn't / depends", "on these numbers", with doors unchecked.
3. **Attach one check** to Schedule Viewing. It's optional and only offered when the verdict changes across records or the buyer asks. The agent sees one input: a measured number, "couldn't measure", or "listing side refused".
4. **Listing team, pre-publish.** The same flags as a private review list on a HouseSigma draft:
   - identical rows;
   - a value matching another room;
   - records disagreeing.

   A same-size laundry and kitchen shows "could be a copy, could be true". An unusually large bathroom shows "check, not error". The choice is merge or confirm, never a one-click dismiss.
5. **When the current listing has no room sizes** (no rows at all, as on 1908, or rooms named without dimensions, as on 709 - 50 Town Centre Ct), the last recorded sheet shows through, labelled as past, with "Ask for current room sizes".

**First click: an unknown.** Mock 806 - 90 Stadium Rd → **To scale**. Living and kitchen collapse into one open tile, and the 2020 lease sheet sits under the current listing (for sale since 16 Dec 2026) with the living wall soft (32 cm apart). Beside the hero photo, as plain text (proposed copy, not a quote): "Furnished photo · the listing's other 43 photos show the unit empty · living listed 5.23 × 4.75 m (2026) · 4.91 × 4.73 m (2020 lease)." A pill says ceiling height isn't in any record: PropTx height is an optional field that HouseSigma doesn't show.

**The 90-second demo.**

| Time | Beat |
| --- | --- |
| 0:00 | 806, To scale: one merged tile, the 2020 sheet beneath, the living wall soft. "This unit's own records, stacked. Solid where they agree, soft where they don't." |
| 0:08 | The caption and the height pill. "The first frame is the record, not a floor plan. The bed is the probe, not the product." |
| 0:14 | Click the soft wall, then Attach. The Schedule Viewing form shows "Checks (optional): 1". "The agent gets a wall, not a blank form." |
| 0:20 | 532: Queen, then Desk. The primary bedroom's wall is soft between 3.17 m (2026) and 3.80 m (2018), with a hairline at 3.32 m. The chair ring is red on 2026's sheet and green on 2018's. A chip reads "Master → Primary: names changed". "On 2018's numbers I can pull out my chair. On 2026's, I can't." |
| 0:34 | Drag the soft wall between the two values; it springs back soft. "I can't pick the truth." |
| 0:40 | Agent lens: types 3.78. The wall snaps solid: "Measured 3.78 m · desk needs 3.32 m on these numbers · doors unchecked." |
| 0:50 | 1908: a blank current sheet; the 2013 sheet shows through, labelled past. "We show 2013 as 2013, and ask." |
| 1:00 | Listing team: the 745 Marksbury draft as the top sheet, kitchen and dining doubled, Merge or Confirm. Same-size laundry and kitchen (80 Yorkshire St N) gets "could be a copy, could be true", not a flag. "Same engine, on HouseSigma's own Featured listing, privately, before publishing." |
| 1:14 | The same check seen by buyer, agent and listing team, then the metrics (§5). |

The 532 numbers: a queen is 152 cm wide, the walkway 60 cm, the desk 50 cm deep, and the chair needs 70 cm. That gives 0.60 + 1.52 + 0.50 + 0.70 = **3.32 m**. On 2026's 3.17 m the chair gets 55 cm; on 2018's 3.80 m it gets 118 cm. The den, the "+1", has no walls on record and leaves 30 cm at the foot of a queen.

532 actually has four listings, rechecked at about 12:45 AM on 18 Dec: two identical 2015 listings (primary 3.70 m), 2018 (3.80 m) and 2026 (3.17 m). With the 2015 copy counted once, the stack shows three sheets, and two of three put the wall past 3.32 m. That's still "depends": the verdict reports the split, not a majority vote. Every demo fixture (806, 532, 1908, 745 Marksbury) and the 123 example were rechecked on the live site that night and matched.

**Deliberately not built.**
- Floor-plan adjacency, doors and windows, 3D boxes.
- Exact or computed square footage; $/sq ft.
- Furniture on photos; a staged-photo detector or "real photos only" switch.
- A separate slider; the 3D fan as a requirement; bed rotation; king, double and sofa presets.
- The My Home import; reuse of old measurement notes.
- Viewing Relay's receipt; a SigmaAI chip or any chat; a public countdown.
- Writing back to MLS; BC and signed-out views as extra builds.

**Copy bans.**
- No "fits" without "on these numbers".
- No "verified" without a name and date.
- No "AI detected".
- No "not a bedroom".
- Unknown rent, fees or dates are never shown as $0.

**Build.** About four hours: Vite + React + TypeScript + SVG.
- **Fixtures built:** 806, 532, 1908 and 745 Marksbury.
- **In copy only:** 123 and 1504 (one space vs two rooms), 409 (names change, sizes agree) and 80 Yorkshire St N (as a withheld chip).
- **AI's role:** it generates the fixtures and then has to prove their arithmetic (654 / 799 / 532 sq ft). It also writes the edge-case test table pinning the 3.32 m boundary. It runs the room-matching prompt once, and that output is replayed, including one low-confidence match the UI must handle.
- **Not AI:** the fit maths is deterministic code.

Schema, sample records and Q&A: [`research/round4/finalist-room-truth.md`](../research/round4/finalist-room-truth.md). Its demo uses a king and 3.73 m; the final shape uses a queen and 3.32 m. The pre-publish fixtures are in [`research/round5/challenger-blind-spots.md`](../research/round5/challenger-blind-spots.md) §Concept 3; the stacked rendering and click-by-click script in [`research/round5/challenger-stunning-visual.md`](../research/round5/challenger-stunning-visual.md) §8.

---

## 4. Draft product note (two paragraphs)

"Is the bedroom bigger than ours?" A HouseSigma listing can't answer that today. Toronto-area listings must give every room's dimensions, but HouseSigma shows them as a text table. Exact square footage never reaches public sites, and photos are often wide-angle or staged. Room Truth draws the Rooms tab to scale on the unit's own past listings, which HouseSigma keeps, and lets a buyer drop in their own bed or desk. Those records are messier than they look. In 20 listings I checked, three in four counted one open space as two or three rooms, and nearly half the units with older tables disagreed with themselves by more than 10 cm. One of HouseSigma's own Featured listings shows the same duplicate. Room Truth doesn't pick a number; it asks for the one measurement that decides.

The gain lands on both ends of the brokerage. A buyer skips viewings that were never going to work, or books knowing exactly what to check. The agent receives "measure this wall" instead of three blank fields, and the answer appears on the buyer's screen. The same check catches duplicates on HouseSigma's listings before they go live. Success is the share of viewing requests that arrive with a specific check, with no drop in requests and no slower replies. I haven't invented volumes; HouseSigma can size the gain from its own logs.

---

## 5. Problem ticket (summary)

The AI Builder posting lists a problem ticket as a deliverable. The full ticket, with a 16-row evidence table, is in [`finalist-room-truth.md` §3](../research/round4/finalist-room-truth.md).

- **Title:** Buyers can't tell what fits from the Rooms tab, viewing requests arrive without the question that would settle it, and the same room-table problems reach HouseSigma's own listings.
- **Primary metric:** the share of Schedule Viewing requests, from listings with a Rooms table, that arrive with at least one specific check.
- **Guardrails:** Schedule Viewing submission rate doesn't fall (the check is optional); agent time to first reply doesn't rise.
- **Listing-side metric:** HouseSigma drafts published with an unresolved identical-row or disagreement flag (target: zero).
- **Non-goals:** floor plans, computed square footage, $/sq ft, certifying fit, labelling staged photos, publishing agent measurements, a new chat.
- **Open questions only HouseSigma can answer:** how often matched rooms differ across a unit's listings at scale; whether past room rows are within board display rights for each viewer; where a structured check would land in the agents' workflow; how much of today's first call is discovery.

---

## 6. "Already thought of?", risks, and the Sales question

**Already thought of?** Probably, as "interactive floor plans", and set aside because:
- most resale listings have no plan;
- exact square footage is broker-only;
- a "your queen fits" claim invites complaints.

HouseSigma's own selling package already includes floor plans and virtual tours ([coordinator findings](../research/round1/coordinator-signed-in-findings.md), Sell page, 17 Dec 2026). That suggests (inference) they know the value, and that the gap is every other listing. Room Truth needs none of those three things. It uses the table every Toronto-area listing must carry, draws rooms side by side instead of inventing a plan, and turns the record's own disagreements into a measurement request instead of a claim.

**The biggest risk** is the Senior Director of Sales, the hiring manager, asking why this is a furniture canvas when the top HouseSigma-specific complaint of 2025–26 is silent rental requests, and someone noting it resembles the brief's own floor-plan example. Say the answer before anyone drags a bed:

- The first frame is the unit's own records, stacked. The bed is how the buyer points; the product is the check.
- Three in four listings in the sample counted one open space more than once, and nearly half the cross-year units disagreed with themselves. The same duplicate is live on a HouseSigma Featured listing, so the same engine runs before HouseSigma publishes.
- The request arrives as "measure this wall", optional, on the form agents already use.
- If the goal is unanswered rental requests, that's the runner-up, Viewing Relay. A receipt can't staff a desk either.

| Other risk | Answer |
| --- | --- |
| "It's your brief's floor-plan example." | It's the inverse. The example assumes floor plans, which most resale listings lack. This works from the one table every listing must have, and its best moment is where that table fails. |
| Users read the tiles as a survey | Permanent "not a floor plan" banner; "on these numbers" in every verdict; soft walls where the record is silent or split. |
| The stack looks like decoration | Every visual property maps to a fact (§3), and blur is never used alone: hatching and year labels carry the meaning without colour. One-record units get plain tiles. |
| Room matching invents a disagreement ("Master" vs "Primary") | Matches are suggestions with a "not the same room" override. Low confidence shows rooms separately. Unit 409, where names change but sizes agree, is the passing case. |
| Flags upset listing agents, including HouseSigma's | Shown only in the Rooms tab and the private listing-team view, never on cards; worded as "records differ", never "wrong". |
| Agents can't or won't measure | "Couldn't measure" and "listing side refused" are normal states; nothing is guessed. |

**v2, in order:**
1. "Use my home's rooms" for owners who claimed their home (the 1% buy-and-sell bundle audience).
2. Reuse of a measurement the listing side has cleared to share, once a desk audit shows such notes exist; it becomes one more sheet.
3. Earlier-photo pairing on staged heroes where evidence supports it, with no detector.
4. A SigmaAI "Will my bed fit?" entry that opens the canvas.
5. Cash to Close: the same "show what's stated, flag what isn't" approach on HouseSigma's exclusive-assignment pages.

---

## 7. Runner-up: Viewing Relay (61%)

This would be the pick if the challenge were limited to operations, as the job posting's wording suggests. The candidate confirmed on 18 December 2026 that the brief allows any part of the website or app, so it stays the runner-up. After a renter taps Schedule Viewing, a receipt shows:
- whether the request is with the HouseSigma desk or a HouseSigma agent;
- that it went to HouseSigma, not the listing agent.

They can snap an optional "when I can go" tile onto it, while "viewing time: not confirmed" stays visibly empty. Agent and ops see the same record.

It targets the top HouseSigma-specific complaint of 2025–26: 9 reports of requests going silent, mostly from renters, one couple losing at least four homes. It lost on vision, not evidence:
- a receipt reads as table stakes to a CEO whose bar is "contrarian and right";
- its production path depends on assignment and outreach events nobody outside HouseSigma can verify.

Package: [`research/round4/finalist-viewing-handoff.md`](../research/round4/finalist-viewing-handoff.md). If Room Truth dies in the room on "homework", this is the fallback. The two compose: Room Truth's check becomes one line on Viewing Relay's receipt.

## 8. What the challengers found

| Challenger idea | Kind | Judge's win% | Ruling |
| --- | --- | ---: | --- |
| Pre-Publish Beat (blind-spot hunter) | Upgrade | 70 | **Adopted.** Makes the operations view real and protects HouseSigma's own listings. |
| Light Table: the unit's records as stacked sheets (visual lens) | Upgrade | **73** | **Adopted, flat.** Raises visual impact because the stack encodes facts; the 3D fan stays optional. |
| Either Door: one rental request with a chosen backup (ops-first) | Replacement | 58 | Rejected: demand for substitute homes unproven; still a cousin of the request form. |
| Cash to Close: an assignment's deposit tab as stated money vs unpublished gaps (blind-spot hunter) | Replacement | 56 | Rejected for this afternoon; the best next surface after it. |
| Measure Once: reuse approved measurements (ops-first) | Upgrade | 52 | Rejected: needs measurement records nobody has shown exist; removes the interaction the brief set as the bar. |
| The Plan, To Scale: pre-construction floor plans (blind-spot hunter) | Replacement | 32 | Rejected: the brief's own example, on a page desktop users can't reach. |

## 9. Other strong contenders from the concept pool

| Concept (lab) | Win% | One line |
| --- | ---: | --- |
| One Fact Away (AI builder) | 58 | Pin one SigmaAI "watch out" as the deciding question; the agent checks it once; the home moves to keep or park on proof. |
| Your Place, Overlaid (delight) | 56 | Your own home's rooms as the ruler; now v2 of Room Truth. |
| See What Goes Live (AI builder) | 55 | Seller-side preview that catches a staging label hidden by a card crop. |
| Is This Room Real? (delight) | 54 | Evidence-only slider from a staged photo to the same room empty; its caption idea is in Room Truth's demo. |
| The Fee Line (delight) | 50 | 17–23 years of one building's maintenance fees as a chart; the best idea outside the obvious clusters. |

Killed in the room, with reasons in the verdicts:
- 3D sunlight and skyline simulators (no neighbour heights; Exposure is often wrong).
- Catchment maps (crowded: RealHunt, Royal LePage, 51找房).
- Rent-vs-own on lease pages (talks renters out of leases).
- Building stack matrix (feels like a realtor's comparison report; Condos.ca and Strata already have building pages).
- Day planners (other brokerages' calendars aren't HouseSigma's to show).

---

## 10. If you advance: the five-minute walkthrough

1. **What I built.** The Rooms tab, drawn to scale on a stack of the unit's own past listings: solid where they agree, soft where they don't. My real bed and desk drop in at true size. When a soft wall decides the answer, that one measurement goes onto the existing Schedule Viewing request, and the agent's number brings the wall into focus. The same check runs on HouseSigma's own drafts before they publish.
2. **Why this idea.** Buyers can't judge size from a 100 sq ft range and staged photos. Every Toronto-area listing must carry room dimensions, and HouseSigma keeps a unit's past tables. In 20 listings, three in four counted one open space more than once, and nearly half the cross-year units disagreed with themselves. A HouseSigma Featured listing shows the same duplicate. The data is already on your page; it just isn't working.
3. **What v2 looks like.** "Use my home's rooms" for owners who claimed their home; cleared measurements reused across requests; a SigmaAI "Will my bed fit?" entry; then the same approach on exclusive-assignment pages.
4. **How I'd measure success.**
   - Primary: the share of viewing requests that arrive with a specific check.
   - Guardrails: request rate doesn't fall; time to first reply doesn't rise.
   - Inward: zero HouseSigma listings published with an unresolved room flag.
5. **How I'd bring it to life.**
   - Week 1: count, from your own data, how often a unit's matched rooms differ, and find where a structured check would land for agents.
   - Week 2: run room matching in batch on the SigmaAI harness, ship the canvas to GTA condo listings behind an A/B flag, and give the listing team the pre-publish list.
   - Week 3: read 20 answered checks with the sales team and decide how far to widen it.

---

## 11. How the search ran

| Round | Agents (model) | What they did | Output |
| --- | --- | --- | --- |
| 0 | Coordinator (Claude Opus 5.5) | One shared brief: rules, facts, rubric, the candidate's own criteria | [`00-brief.md`](../research/00-brief.md) |
| 1 | Six research agents on their own machines: HouseSigma visitor teardown (Claude Opus 5.5), Canadian competitors (GPT-6.2 Sol), global competitors (Gemini 4 Hydrogen), Asian platforms + Chinese-language voice (Kimi K3), English user voice (Claude Opus 5.5), agent and brokerage angle (Claude Sonnet 5.5) | Browsed real sites with screenshots; read app reviews, Reddit, Trustpilot, Chinese forums, job postings, regulator pages | [`round1/`](../research/round1/) |
| 1 | Coordinator in the candidate's signed-in browser (read only) | Listing anatomy, Rooms tab, SigmaAI search and listing chat, comparables, Toured, filters, release history, primary sources, the 20-listing room audit, HouseSigma's own listings | [`coordinator-signed-in-findings.md`](../research/round1/coordinator-signed-in-findings.md) |
| — | Coordinator | Ranked problems, competitor patterns, white space, constraints | [`01-dossier.md`](../research/01-dossier.md) |
| 2 | Four concept labs: consumer delight (Claude Opus 5.5), AI-native builder (GPT-6.2 Sol), spatial and simulation (Gemini 4 Hydrogen), contrarian wildcard (Kimi K3), all at maximum or extra-high reasoning | 10 concepts each, at least 4 outside the obvious clusters | [`round2/`](../research/round2/) |
| 3 | Panel judge (Grok 4.6, extra-high reasoning) | Calibrated on six panel personas; scored every concept on 11 criteria plus win probability | [`round3/`](../research/round3/) |
| 4 | Two refinement agents: Room Truth (Claude Opus 5.5), Viewing Relay (GPT-6.2 Sol) | Build-ready packages: problem ticket, product note, screens, schema, demo, build plan, Q&A | [`round4/`](../research/round4/) |
| 5 | Three challengers: stunning-but-honest visual (Claude Opus 5.5), operations-first (GPT-6.2 Sol), blind-spot hunter (Kimi K3) | Tried to beat Room Truth or upgrade it | [`round5/`](../research/round5/) |
| 6 | Panel judge | Ruled on every challenger; adopted two upgrades; final shape | [`judge-verdict-2.md`](../research/round3/judge-verdict-2.md), [`judge-verdict-3.md`](../research/round3/judge-verdict-3.md) |

Models are as set at launch.

Rules throughout:
- Agents used public information only and never signed in.
- In the candidate's session I only read pages: no forms, no toured marks, no watching, no settings.
- No HouseSigma API calls.
- Every claim carries a link and a date.

Agents caught each other's errors along the way:
- a research report said HouseSigma has no orientation field (it has Exposure) and that the web is English-only (it has a 中文 switch);
- a judge ruling attributed a quote to the wrong commenter;
- a challenger caught that the judge's queen-bed demo still used the king-bed threshold.

All are corrected in the files.

## 12. What we learned about HouseSigma that a surface look misses

1. **The richest answers arrive as text.** SigmaAI's "What should I watch out for?" caught several things in one long block in a side panel:
   - a two-year on/off listing pattern;
   - comps that don't support the price;
   - parking that doesn't reconcile;
   - kitchen and dining with identical dimensions.
2. **Room sizes are the most precise public size data, by rule.** Exact square footage is broker-only; every room's dimensions are mandatory.
3. **History can check room sizes, not just prices.** The records are messy, including on HouseSigma's own listings, and agreement is sometimes just a copy (§1).
4. **The room visualizer is cosmetic and app-only.**
5. **Staged photos appear unlabelled.** 806's furnished hero sits in front of 43 photos of the empty unit, with no label (that it's staged is an inference).
6. **Comparables don't compare like with like.** A two-bedroom's sold comps open with one-bedrooms 1.0–1.4 km away; same-building two-bedrooms appear under "Similar listings", sorted by popularity.
7. **The agent handoff is three fields** (name, phone, email), on sale, lease and seller forms alike.
8. **The top HouseSigma-specific complaint is silence after that button** (9 reports in 2025–26).
9. **The roadmap is AI chat and engagement loops:** toured tracking, price alerts, Redesign, Claim Your Home, the SigmaAI Chat tab. Spatial truth and a thicker handoff are untouched.
10. **Missing data often shows as a wrong value:**
    - unknown rent becomes $0 (a 110% break-even down payment);
    - masked comps show "0 Bedroom";
    - immersion schools show 0/10;
    - the mortgage calculator silently starts from the estimate.
11. **Portals that only browse are dying.** RBC's Houseful and Wahi shut their consumer sites in November 2026 ([REM](https://realestatemagazine.ca/two-major-canadian-real-estate-search-portals-wind-down/)).
12. **The posting reads the challenge as operations.** It calls the Builder Challenge "a real problem from HouseSigma's operations domain", lists a problem ticket as a deliverable, and puts Operations and Engineering management on the panel ([posting](https://team.housesigma.com/job_posting/ai-builder-operations/)). The brief itself allows any part of the website or app (confirmed by the candidate on 18 Dec 2026). That is why Room Truth leads, and why it still has an operations side: the agent's check and the pre-publish check.

**Side findings worth mentioning to the panel as attention to detail** (not part of the idea):
- On a sold listing, the AI summary was readable while the original description was masked.
- Pre-construction search works on phone web but returns "Page Not Found" on desktop.
- Chinese mode is about half translated.

Source: [housesigma-teardown](../research/round1/housesigma-teardown.md).

## 13. What I need from you

**Answered on 18 Dec 2026:** the challenge brief allows any part of the website or app, not only operations, so Room Truth stands. Still open:

1. **Ten more Listing History comparisons in a different area**, while you're signed in. Pick relisted condos with a sale or lease before 2022 and note any matched room that differs by more than 10 cm. My 20 cover six parts of the GTA but only 10 buildings, and found through search, not at random.
2. **The app's Redesign Visualizer on one listing photo:** a screenshot of what it shows, to confirm it never shows dimensions.
3. **What you see after a real viewing request**, if you've ever sent one (don't send one just to test). This decides how much of Viewing Relay already exists.
