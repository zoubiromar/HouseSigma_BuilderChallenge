# Lab B — AI-native workflows

The test: can one action make the site more useful to a consumer and remove work for the brokerage? In these concepts the AI proposes a bounded change, a person can inspect or correct it, and the same record carries the result back to the consumer. Agents and ops see only the parts they need. The [AI Builder, Operations posting](https://team.housesigma.com/job_posting/ai-builder-operations/) names hours saved, turnaround time and error rates; none of the outcomes below are forecasts.

Sources are the round-1 observations and original links, read **17 Dec 2026 (Toronto)** unless otherwise noted. Reviews are anecdotes. Competitor comparisons describe sampled or advertised flows, not a claim that no one else has the feature. All prototypes use fictional fixtures, an AI coding assistant, and small rule-based state changes; where a concept calls for model output, the demo replays sample outputs, including failures. No live integrations or submissions.

**Score order (self-assessed):** Official = AI fluency, product depth, judgment, scope discipline, uncertainty handling. Candidate = avoids an already-dropped idea, makes lives easier, builds on an existing surface, brokerage panel appeal, visual/interactive wow, feels like a product builder's idea. Every score is out of 5.

Only **The Missing Inch** is a room-fit variant. The handoffs elsewhere serve a decision, a correction, or continuity after reassignment; none redesigns the viewing form, promises a response time, or plans a tour.

## 1. One Fact Away
**Pitch:** Turn a deal-breaker from a chat answer into a rule: keep this home on my shortlist only if the answer checks out.

**The moment:** A buyer has watched a condo and opened **Listing → SigmaAI → What should I watch out for?** They need to know whether a locker comes with the unit at the current ask.

**Evidence:** The [signed-in teardown](../round1/coordinator-signed-in-findings.md) found contradictory parking buried in a long SigmaAI answer. The [English user-voice report](../round1/english-user-voice.md) cites a [Jan 2026 buyer](https://www.reddit.com/r/RealEstateCanada/comments/1q1yfmv/fthb_house_visit_before_closing/) who found listing claims didn't match at the walkthrough. HouseSigma's [Director of Product](https://www.linkedin.com/posts/victorchenli_three-months-into-my-role-at-housesigma-activity-7533652160199405568-mGdB) wants to measure decisions from chat that people act on.

**What exists today:** SigmaAI surfaces the issue; [HouseMe.ai](https://apps.apple.com/ca/app/houseme-ai/id6764889760) advertises editable client memory. Neither sampled flow lets a buyer preview what either answer changes, then put a verified answer to work.

**Already thought of?** Inference: probably question cards. Broad verification creates unbounded agent work. Check one decision-changing question; reuse only shareable evidence for opted-in buyers asking about the same listing and terms.

**Who gains:** Buyer avoids a wasted trip or prematurely dropping a home. Agent checks once and sees why it matters. Ops measures manual checks per resolved buyer question, against ordinary chat handoffs.

**The wow:** Tap *This decides it*. The listing forks into **Keep** and **Park** previews while the live card sits on **Waiting for proof**. Parking never removes it from Watched.

**4-hour prototype:** (1) Pin one AI-suggested question; (2) preview both outcomes and optionally share; (3) agent accepts or rejects a fixture source; (4) see buyer and ops states update, then reopen on a terms change. No chat engine or booking.

**Uncertainty:** Conflicting fields → both excerpts; building brochure → *Not unit-specific*; changed terms → *Needs recheck*; withdrawn evidence → *No longer available*; no linked agent → *Saved privately*, no case sent.

**Data needed:** Listing/Watch IDs and locker/remarks likely exist; scoped confirmations and sharing grants are new.

**Self-score:** Official 5/5/5/5/5 · Candidate 4/5/5/5/4/5 = **53/55**.

**Biggest risk:** Seller-side confirmation can be slower than the buyer's decision.

## 2. See What Goes Live
**Pitch:** Give sellers a preview of staged photos as buyers will actually see them, including whether the staging label survives every crop.

**The moment:** Before a HouseSigma seller's listing launches, open a shared preview from **My Home (Claim Your Home)**. Start with one staged hero photo.

**Evidence:** An [Oct 2026 HouseSigma thread](https://www.reddit.com/r/HouseSigmaBlunders/comments/1xjk36w/can_we_not_make_ai_illegal_when_selling_a_house/) in the [English user-voice report](../round1/english-user-voice.md) alleges a kitchen island was added to a photo. [RECO's Oct 2026 guidance](https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-guidance-use-of-artificial-intelligence/) calls for clear labels and faithful permanent features.

**What exists today:** HouseSigma's [Redesign Visualizer](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256) lets a shopper restyle a photo; [Idealista](https://www.idealista.com/tools/centrodeayuda/articulos/multimedia/) requires AI media labels (see [global teardown](../round1/global-competitors.md)). This is seller-side preflight: one disclosure attached to the asset and tested in each rendering.

**Already thought of?** Inference: likely as a gallery label. A label in one place doesn't prove it renders on a cropped card. Start with first-party listings and preview only the surfaces HouseSigma controls.

**Who gains:** Seller can approve what buyers see; agent gets one precise repair instead of a vague photo complaint. Ops counts staged-image renderings missing a disclosure per checked rendering.

**The wow:** Scrub original ↔ staged; switch from gallery to map card and catch the crop hiding the disclosure. Fix placement once; both previews now display the label.

**4-hour prototype:** (1) Compare a declared original and staged mock photo; (2) toggle gallery/card; (3) agent applies a label bound to that asset and previews again. Fixture AI drafts from declared edits; render checks are rules. No image generation, MLS publishing or legal sign-off.

**Uncertainty:** No original → *Cannot compare*; edit status unknown → *Ask uploader*; permanent feature disputed → *Needs review* even after label; new asset version → previous approval expires.

**Data needed:** HouseSigma [commissions listing photos](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/); original/derivative links and edit declarations are unverified.

**Self-score:** Official 4/5/5/5/5 · Candidate 4/4/5/5/5/5 = **52/55**.

**Biggest risk:** The photo vendor may deliver only finished files.

## 3. The Alert Receipt
**Pitch:** Open any surprising alert and replay what your filter and the listing said at send time, with a precise report if it really broke the rule.

**The moment:** A user opens a too-expensive listing from a notification. A **Watched → Areas** alert deep link offers *Why did I get this?*

**Evidence:** The [English user-voice report](../round1/english-user-voice.md) records April 2026 [Play](https://play.google.com/store/apps/details?id=com.housesigma.android&hl=en) cap complaints; HouseSigma couldn't reproduce one (see [step 1](../../ideas/grok-top-3.md)). The [signed-in teardown](../round1/coordinator-signed-in-findings.md) lists notification settings and real-time price alerts ([iOS notes](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256)).

**What exists today:** Saved filters and alerts search forward; [Zolo](https://www.zolo.ca/toronto-real-estate/275-bamburgh-circle/506) exposes multiple timestamps ([Canadian teardown](../round1/canadian-competitors.md)). The receipt reconstructs a past decision. Unlike step 1's budget lens, it changes neither ranking nor estimated prices.

**Already thought of?** Inference: likely as an internal log or FAQ. An internal log is not useful to a consumer; a FAQ cannot pinpoint which rule broke.

**Who gains:** Buyer can fix a changed preference or report a real mismatch. An agent, if already involved and the buyer shares, can avoid re-confirming the budget. Ops measures time from mismatch report to reproducible case.

**The wow:** Drag from *Sent* to *Opened*. The cap holds still while the price moves; the next fixture highlights a real violation on the *Sent* side.

**4-hour prototype:** (1) Open a mock notification; (2) scrub two snapshots; (3) preview one sanitized report and its grouped ops row. AI drafts plain-language explanations from deterministic replay codes. No sending or search rewrite.

**Uncertainty:** No send snapshot → *Can't replay*; filter changed → show both versions; contradictory delivery metadata → *Cause unknown*; restricted or withdrawn facts → masked, with no cached reveal.

**Data needed:** Current filters/prices likely exist; permissioned send-time rule, listing and placement versions are unverified.

**Self-score:** Official 4/5/5/5/5 · Candidate 4/5/5/4/4/5 = **51/55**.

**Biggest risk:** No historical send trace means there is no honest diagnosis of old alerts.

## 4. The Deal Diff
**Pitch:** When offer terms change, show buyers exactly what changed between two versions their agent reviewed.

**The moment:** A represented buyer returns to the **listing's SigmaAI side panel** through an agent-shared review link. They agreed to discuss inspection; the latest terms may no longer include it.

**Evidence:** The [brokerage report](../round1/agent-and-brokerage.md#27-trustpilot-what-clients-say-read-17-dec-2026) cites an Oct 2026 [Trustpilot](https://www.trustpilot.com/review/housesigma.com) account of misunderstood condition terms and a changed fee. The [role posting](https://team.housesigma.com/job_posting/ai-builder-operations/) calls out deal-file accuracy.

**What exists today:** HouseSigma has listing chat, not a deal-version flow in sampled screens ([signed-in teardown](../round1/coordinator-signed-in-findings.md#1-what-the-signed-in-product-does-today), [listing](https://housesigma.com/on/toronto-real-estate/806-90-stadium-rd/home/dXawjy4l6JmyrR18/?id_listing=5VXv3l5a5dVYj2q8)). [Zillow's hub](https://www.zillow.com/news/zillow-launches-a-personalized-hub-that-guides-home-buyers-from-first-search-to-closing/) helps with offer decisions ([global teardown](../round1/global-competitors.md)). This reviews what actually changed; it doesn't predict, write or track the offer.

**Already thought of?** Inference: likely as a transaction tracker. Syncing whole deals or interpreting contracts raises the bar. Start with two agent-supplied excerpts and one revision.

**Who gains:** Buyer finds the change before a call. Agent answers the specific question. Ops measures material changes shared without agent review per revision, with review time as a check on added work.

**The wow:** Pull the before/after slider; *Inspection condition* drops out and stays visibly struck through, with both excerpts one click away.

**4-hour prototype:** (1) Scrub two fictional versions; (2) open linked excerpts; (3) agent confirms one AI-aligned change or flags it; (4) buyer marks *Discuss this*. No uploads, signatures, contract editing or legal interpretation.

**Uncertainty:** Unmatched clause → *Comparison incomplete*, not “removed”; unclear date → both source phrases; unreviewed AI change → agent-only draft; newer revision → earlier acknowledgment labelled *Prior version*.

**Data needed:** Listing and agent links likely exist; access to versioned deal excerpts and client sharing is unknown.

**Self-score:** Official 5/4/4/5/5 · Candidate 4/5/4/5/4/5 = **50/55**.

**Biggest risk:** Agents may reject a second place to share deal information unless it lives where they already work.

## 5. Trade One Thing
**Pitch:** When a search goes empty, show what changing exactly one preference would buy you, without touching your must-haves.

**The moment:** On **Map → SigmaAI natural-language search**, a buyer's neighbourhood, parking and cap generate few or no matches.

**Evidence:** The [signed-in teardown](../round1/coordinator-signed-in-findings.md) got two results for a Liberty Village prompt. The [English user-voice report](../round1/english-user-voice.md) cites a [Mar 2026 spreadsheet workaround](https://www.reddit.com/r/TorontoRealEstate/comments/1rpbrjg/sharing_my_toronto_real_estate_spreadsheet/) for rigid caps and blank fields. Neither source establishes how often searches go empty.

**What exists today:** HouseSigma maps chat to filters ([product inventory](https://housesigma.com/llms.txt)); [OnTheMarket](https://www.onthemarket.com/) advertises deal-breaker keywords ([global teardown](../round1/global-competitors.md)). This compares mutually exclusive one-rule changes against the same snapshot and lets users commit one.

**Already thought of?** Inference: search relaxation is obvious; silently widening frustrates users. Freeze declared must-haves, display precisely what a branch changes, and adopt nothing on click-through alone.

**Who gains:** Buyer finds an acceptable trade sooner. If invited, agent gets the chosen trade and hard constraints, not a reconstruction of browsing. Ops measures saved-search handoffs that need manual constraint clarification.

**The wow:** Three mini maps unfold from one empty map: adjacent area, optional parking, or longer commute. Each lights up a different handful of fixture homes while the locked cap stays pinned.

**4-hour prototype:** (1) Confirm a fixture AI's parsed chips; (2) preview three one-rule branches on one SVG map; (3) confirm one, then see the optional agent share card. Counts come from fixture matches. No live geocoder, recommendations or forecasts.

**Uncertainty:** Ambiguous neighbourhood → confirm its drawn area; parking blank → *Unknown*, excluded if required; no viable branch → *Keep current search*; locked cap → over-cap branches disabled with reason.

**Data needed:** Map pins, filters and asking prices likely exist; users supply the distinction between preference and must-have.

**Self-score:** Official 5/5/4/5/5 · Candidate 3/5/5/3/5/5 = **50/55**.

**Biggest risk:** If real empty searches are rare or usually fixed by one obvious filter, a simpler empty state wins.

## 6. Before I Send It
**Pitch:** Compare a rental payment request against the current instructions confirmed by your agent before acting on a conflicting message.

**The moment:** After agreement on a lease, a renter returns to **For Lease listing → Contact Agent** via their existing HouseSigma agent relationship. They've received new payment instructions elsewhere.

**Evidence:** The [brokerage report](../round1/agent-and-brokerage.md#33-rental-journey-renter-or-landlord) logs [Trustpilot](https://www.trustpilot.com/review/housesigma.com) accounts of silence at deposit and disputed rental charges. That establishes reported confusion, not the prevalence of payment fraud.

**What exists today:** HouseSigma's sampled [lease listing](https://housesigma.com/on/toronto-real-estate/521-170-sumach-st/home/VaD6p780OOn7wRQr/?id_listing=xLkv3V1Oxj67DBNr) offers generic contact. [liv.rent](https://apps.apple.com/ca/app/liv-apartment-houses-rental/id1321741040) advertises a thread through contract and move-in ([Canadian teardown](../round1/canadian-competitors.md)). This is a narrow comparison against one permissioned instruction record, not another rental application or payment rail.

**Already thought of?** Inference: payment infrastructure is a large commitment. Comparing claims without transferring money or asking for bank details removes most of that scope.

**Who gains:** Renter knows precisely what to query. Agent gets a flagged difference rather than a forwarded thread. Ops measures time from reported mismatch to a current, agent-confirmed instruction.

**The wow:** Align two receipt strips; the amounts line up but the recipient reference and payment channel visibly split.

**4-hour prototype:** (1) Choose a fixture message; (2) compare against the approved record; (3) share just mismatch fields and switch to agent resolution. AI extracts labels; exact comparisons use rules. No money, ID collection, bank fields or trust score.

**Uncertainty:** No approved instruction → *Cannot compare*; reference unreadable → *Check with your agent*; old record → *Superseded*; exact match → *Matches record*, never *Safe to pay*.

**Data needed:** Listing and agent relationship likely exist; brokerage-confirmed instruction records and expiry rules are unknown.

**Self-score:** Official 4/4/4/5/5 · Candidate 4/5/4/5/4/5 = **49/55**.

**Biggest risk:** Users may overread any green check as approval. Test that interpretation before rollout.

## 7. Fix This Fact
**Pitch:** Let a buyer highlight two conflicting listing facts and see one approved correction propagate wherever the facts were used.

**The moment:** In **Listing → Key Facts**, parking says included but the description suggests it costs extra. Start on a HouseSigma-listed home.

**Evidence:** [SigmaAI flagged inconsistent parking claims](../round1/coordinator-signed-in-findings.md). The [English user-voice report](../round1/english-user-voice.md) records a Sep 2025 [App Store](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=1255490256/sortby=mostrecent/json) complaint about incorrect listings and no reporting route.

**What exists today:** SigmaAI describes conflicts in prose. [Zolo](https://www.zolo.ca/toronto-real-estate/275-bamburgh-circle/506) shows freshness stamps ([Canadian teardown](../round1/canadian-competitors.md)). Here the approved correction invalidates the dependent answer and closes the original report.

**Already thought of?** Inference: likely as an issue form. Free-text complaints arrive without proof and can generate separate tickets. Pin exact fields and group identical reports by listing version.

**Who gains:** Buyer's report gets a visible outcome. Listing agent sees the two sources and the surface to fix. Ops measures elapsed time from first conflicting-fact report to a confirmed correction.

**The wow:** Select two lines to connect them; a confirmed source update clears a split badge and marks a dependent AI answer *Needs refresh*.

**4-hour prototype:** (1) Select snippets; (2) preview grouped report; (3) listing agent marks *Different things* or links a fixture correction; (4) apply mock source sync. AI proposes field matches, not facts. No write-back or auto-editing.

**Uncertainty:** Space offered separately → *Not included* only after confirmation; source changed in queue → *Recheck latest*; not HouseSigma-listed → *Forward for review*, no edit; no evidence → *Unresolved*, not majority vote.

**Data needed:** Listing fields and brokerage ownership likely exist; feed revision IDs and AI dependency records are unverified.

**Self-score:** Official 5/5/4/5/5 · Candidate 3/4/5/5/4/5 = **50/55**.

**Biggest risk:** The source of truth may sit outside HouseSigma's edit and sync workflow.

## 8. Start Where We Left Off
**Pitch:** When changing agents, let people carry forward the work they choose without making the new agent start from scratch.

**The moment:** A buyer uses the app's **agent-change request**. Before completion, they preview what to carry forward: the selected home, the last decision and one unresolved question.

**Evidence:** An Oct 2026 [App Store](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=1255490256/sortby=mostrecent/json) reviewer in the [English user-voice report](../round1/english-user-voice.md) says both their assigned agent and reassignment request went unanswered. The [brokerage report](../round1/agent-and-brokerage.md) confirms reassignment is offered in a [HouseSigma complaint form](https://housesigma.com/blog-en/faq/contact-us/complain-about-brokerage-services/).

**What exists today:** The app improved [agent changes](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256) in Jan 2026; carry-over is unknown. [Compass Collections](https://www.compass.com/app/discover/) keeps collaboration on a shared board ([global teardown](../round1/global-competitors.md)); this packages selected work for the next eligible agent.

**Already thought of?** Inference: probably, but blanket CRM transfer risks oversharing. After approval, hand over the open work and source links, not the whole relationship.

**Who gains:** Buyer repeats less, agent sees one useful next step, ops measures time from reassignment accepted to first action on an existing issue.

**The wow:** Drag three cards over a handoff seam. *Private negotiation notes* visibly stay behind; the new agent opens directly on the unresolved question.

**4-hour prototype:** (1) Review fixture AI picks; (2) select and preview share; (3) simulate accepted reassignment and show the new agent's scoped work card. No allocation, chat export or CRM sync.

**Uncertainty:** No replacement → *Not shared*; relationship in doubt → *Needs brokerage review*; private/co-buyer note → *Not transferable*; delisted home → selected but visibly stale, updates not assumed.

**Data needed:** Account, watched homes and reassignment events likely exist; permissions and continuity data are unknown.

**Self-score:** Official 5/4/4/5/5 · Candidate 3/5/5/5/4/4 = **49/55**.

**Biggest risk:** Reassignments may be too infrequent to justify the work.

## 9. The Missing Inch
**Pitch:** When two room records disagree, show whether the difference matters for your furniture, then ask for the one measurement that would help.

**The moment:** In **Listing → Rooms**, a buyer checks whether their existing bed-and-desk arrangement could occupy the listed space.

**Evidence:** The [signed-in teardown](../round1/coordinator-signed-in-findings.md#1-what-the-signed-in-product-does-today) found that [532–90 Stadium](https://housesigma.com/on/toronto-real-estate/532-90-stadium-rd/home/ZNkKJ3JepVN7d4V6/) lists a primary bedroom at 3.17 × 3.3 m in 2026 versus 3.80 × 3.30 m in 2018. Cause unknown. A [May 2026 buyer](https://www.reddit.com/r/TorontoRealEstate/comments/1tne77m/why_is_the_sqfootage_in_the_listings_so_vague/) describes vague area bands.

**What exists today:** Room tables and the app's [photo restyler](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256); [IKEA Kreativ](https://www.ikea.com/us/en/customer-service/knowledge/articles/d353aa22-f10b-43c3-8282-6234045432df.html) offers spacing tools ([global teardown](../round1/global-competitors.md)). **Room-fit twist:** replay permitted records for the same room and ask for a measurement only when the buyer's test changes across those records.

**Already thought of?** Inference: likely as 3D fit. No 3D capture is needed to show that a reported dimension could change the decision.

**Who gains:** Buyer knows what to check instead of assuming the newest table is right. Agent gets an exact wall to measure. Ops measures repeated measurement tasks per room.

**The wow:** Scrub between two dated room envelopes. The furniture outline stays fixed while one edge suddenly cuts through it.

**4-hour prototype:** (1) Pick one furniture arrangement; (2) scrub two SVG rectangles; (3) agent enters a mock wall measurement and the result updates. AI proposes the room match and question. No floor plans or fit certification.

**Uncertainty:** Room match unclear → *Compare separately*; historical row gated → *Unavailable*, no derived shape; disagreement → *Measure this wall*; enough measured length → *Length only; doors and layout unchecked*.

**Data needed:** Current and permitted older room rows exist for the example; coverage and stable room IDs are unknown. Furniture dimensions are user input.

**Self-score:** Official 4/5/4/5/5 · Candidate 3/5/5/4/5/5 = **50/55**.

**Biggest risk:** Older room rows may be too sparse, or too hard to match reliably, for this to help often.

## 10. Where's My Bundle Credit?
**Pitch:** Turn the seller's possible buy-and-sell rebate into a receipt showing which evidence is still missing, instead of a calendar that just counts down.

**The moment:** A customer who began on **Sell with HouseSigma** returns to **My Home** after selling and buying with the brokerage.

**Evidence:** [Sell with HouseSigma](https://housesigma.com/user/sell) describes a later rebate for qualifying sell-first clients; the [brokerage report](../round1/agent-and-brokerage.md#32-seller-journey) flags the verification handoff and a [Trustpilot](https://www.trustpilot.com/review/housesigma.com) complaint about unexpected commission terms. The internal rebate process is unknown.

**What exists today:** HouseSigma publishes package rules; [Zillow's hub](https://www.zillow.com/news/zillow-launches-a-personalized-hub-that-guides-home-buyers-from-first-search-to-closing/) shows buying milestones ([global teardown](../round1/global-competitors.md)). This joins two authorized transactions into one evidence-backed receipt without treating the public marketing copy as an agreement. Unlike the dossier's timeline seed, moving a date cannot make a rebate payable.

**Already thought of?** Inference: likely as a calculator or internal tracker. Start with receipt status and the missing fact, not automatic eligibility interpretation or payout.

**Who gains:** Seller knows the next step. Agent sees which proof they can supply. Ops measures time from last required evidence to a reviewed rebate decision.

**The wow:** Two ticket halves, *Sale* and *Purchase*, snap together; an unverified agreement date keeps the resulting receipt amber.

**4-hour prototype:** (1) Inspect the two mock transactions; (2) confirm the matching evidence with agent/ops lenses; (3) flip the seller receipt from *Pending* to *Reviewed* and show the exact evidence. AI drafts the explanation from status fields. No accounting, actual policy calculation or payment.

**Uncertainty:** No authorized match → *Purchase not linked*; date dispute → both sources with *Review needed*; closing not confirmed → *Awaiting confirmation*; review complete but no payment event → *Payment not confirmed*.

**Data needed:** HouseSigma has its own transactions; a shared account key, agreement terms and finance events may not be linkable.

**Self-score:** Official 4/5/4/5/5 · Candidate 3/5/5/5/4/4 = **49/55**.

**Biggest risk:** If the bundle serves few clients, an ops-only reminder could be enough.

## Top three

1. **One Fact Away.** The CEO sees a decision, not a better paragraph: the buyer commits what an answer will change before anyone does the work. Sales sees one verification for the same listing question and a reason to compare subsequent qualified viewing requests, without adding a field to the existing form.
2. **See What Goes Live.** In one photo, the panel sees how a seemingly compliant gallery can become misleading on a smaller card. It's an interactive failure test of HouseSigma's own seller product, with a clear starting cohort and a concrete error metric.
3. **The Alert Receipt.** The reports of broken caps are real anecdotes; their causes are not established. The demo proves it can tell a genuine mismatch from a changed listing, so a shopper gets an intelligible answer and ops gets a reproducible case.

## 90-second demo: One Fact Away

| Demo time | Screen and action |
|---|---|
| 0–10s | Open on a fictional Toronto condo, with the photo strip and existing SigmaAI chips. Click **This decides it** beside SigmaAI's locker finding. **Aha:** the condo card forks to **Keep** and **Park** previews, but the live card stays on **Waiting for proof**. |
| 10–23s | Click the evidence chip. Highlight *Locker: Yes* in a mock Key Facts row and *Locker available separately* in mock remarks. Select the rule *Keep if locker is included at the current ask*. Click **Preview share**, then **Share with my agent (demo)**. The preview has one question, the listing version and the two excerpts; private notes aren't included. |
| 23–42s | Switch to **Agent** on the demo bar. Same record ID. Click **Use building brochure**. It is rejected with **Building-wide; not evidence for this unit**. Open the fixture with current, unit-specific listing-side confirmation; click **Record confirmation**. |
| 42–60s | Switch back to **Buyer**. The card now moves into **Keep**, labelled **Confirmed by listing side** with the confirmation date. No appointment is booked. In **Ops**, show two opted-in questions scoped to this listing and terms linked to one completed check. Those are fixture counts, not results from a pilot. |
| 60–78s | In **Ops**, click **Simulate change to locker terms**. Go back to the buyer: the source is outdated, the card moves to **Needs recheck**, and the previous confirmation is still labelled historical. No false certainty carries forward. |
| 78–90s | End on all three statuses for the same record. Say: “We'd compare manual checks per resolved question with ordinary SigmaAI handoffs, then check whether more buyers progress to a qualified viewing without more incorrect answers.” |

## Screen sketch: One Fact Away

**Placement:** Open the existing SigmaAI listing side panel from the chips under the photo grid and price. Put this as the next card in the answer, not as a new top-level tab. The listing's Watch and Schedule Viewing remain untouched.

```text
LISTING                                        EXAMPLE ONLY: Buyer | Agent | Ops
┌──────────────────────────────────────┐       ┌───────────────────────────────┐
│ Photos     #801 Harbour House (mock) │       │ SigmaAI: What to watch for    │
│ Watch ✓    Condo facts               │       │ Locker terms don't agree     │
│                                      │       │ [Key Facts] [Remarks]         │
│ [What should I watch out for?]        │       │ [This decides it]             │
│                                      │       │                               │
│ Key Facts       Rooms                │       │ Included at the current ask? │
│ Locker: Yes                          │       │ Yes → Keep   No → Park       │
│ Remarks: available separately        │       │ Now: Waiting for proof       │
│                                      │       │ [Preview share] [Keep private]│
└──────────────────────────────────────┘       └───────────────────────────────┘
```

In the agent lens, the right panel swaps the fork for two evidence candidates, scope/date and **Record confirmation**. The ops lens shows one work item and its dependent questions, with no buyer notes. Labels carry every state without colour. Allow answers to change only through recorded evidence and recheck when relevant terms change; a missing or withdrawal-restricted source cannot be regenerated from a saved chat.

**First pilot:** One question type on active listings. Compare by listing, since buyers on the same listing share verification work. Count work for questions left open too; a lower number of checks is only a win if questions still get resolved and confirmed answers aren't being corrected more often.
