# Judge calibration memo (round 3a)

**Role:** panel judge for the HouseSigma Builder Challenge. Not a cheerleader. The goal is to pick the concept most likely to win the room, then make that concept harder to kill.

**Read 17 December 2026 (America/Toronto), in this order:** `research/00-brief.md`, `research/01-dossier.md`, every file then in `research/round1/`, `ideas/grok-top-3.md`. Pulled `origin/cursor/grok-top-3-ideas-bd92` before reading and again before the first commit. The English user-voice sweep (`research/round1/english-user-voice.md`) landed on rebase and is incorporated here. The extra site-teardown report named in the concept-lab brief has **not** landed. Evidence base is the six round-1 files plus the coordinator addendum on past listing room tables.

**Public pages re-checked the same evening (no sign-in, no forms):** [About](https://housesigma.com/blog-en/about-us/), [Careers](https://team.housesigma.com/), [AI Builder – Operations](https://team.housesigma.com/job_posting/ai-builder-operations/), [Product Builder](https://team.housesigma.com/job_posting/product-builder/), [VP, Strategy and Operations](https://team.housesigma.com/job_posting/vp-strategy-and-operations/), [Victor Chen, 1 Dec 2026](https://www.linkedin.com/posts/victorchenli_three-months-into-my-role-at-housesigma-activity-7533652160199405568-mGdB). Joseph Zeng’s LinkedIn about-text is from a public search snippet of [linkedin.com/in/zengjoseph](https://linkedin.com/in/zengjoseph) (profile fetch returned 403; treat as second-hand).

**Corrections I will not repeat as fact**

- The Asia report says HouseSigma has no orientation field. The coordinator found **Exposure** on condos and **Fronting on** on houses, live on 17 Dec 2026. Sunlight ideas that pitch “we finally add orientation” are already behind the product.
- The Asia report says the website is English-only. The coordinator found an English / 中文 footer switch. Language-gap ideas must be about *depth* (web vs app, school/sunlight), not “they forgot Chinese on web.”
- The candidate brief and the agent report both treat “watches how many chats end in a decision the user acts on” as Victor Chen’s line. On the 1 Dec 2026 LinkedIn thread, that sentence is a **comment by Darsh Dave**, not Victor. I will treat *decision → action* as a reasonable product-director test (Victor’s own post is about shipping to real users and not trading quality for speed). I will not quote it as his.

Inferences are labelled **Inference**. Unknowns stay unknown.

---

## 1. The panel, person by person

The ops posting’s panel is “Operations and Engineering Management,” then leadership. The Product Builder posting (same company, same challenge format) names Victor, Product and Engineering Management, then the CEO. **Inference:** this room is a mix of those two loops. The hiring manager for *this* role is Sales. The CEO is the final conversation, not a silent observer. I will score as if all six voices below can veto, even if only some sit in the first panel.

### 1.1 CEO — Joseph Zeng

**Evidence of what he values.** HouseSigma’s public mission is data and transparency: first in Canada with public sold prices; the product exists so people act on knowledge, not guesswork ([About](https://housesigma.com/blog-en/about-us/), read 17 Dec 2026). Company values, which the job postings copy almost verbatim, include first-principles thinking, evidence over gut, end-to-end ownership, and craft ([About](https://housesigma.com/blog-en/about-us/); [Careers](https://team.housesigma.com/), both 17 Dec 2026). Careers copy says AI is how they think, build, and operate, not a bolted-on feature. A public LinkedIn about-snippet for Zeng frames HouseSigma as an investment platform whose job is to answer when, where, and how much ([profile snippet](https://linkedin.com/in/zengjoseph), retrieved 17 Dec 2026). Headline on that profile: contrarian and right. Background in industrial engineering / operations research (same snippet). The sold-data fight is the origin story ([About](https://housesigma.com/blog-en/about-us/)).

**What would impress.** A concept that starts from a real user decision (buy / skip / book / offer) and shows the *minimum data that changes it*. A prototype that refuses to invent a number the boards will not give. A one-screen answer to when / where / how much that HouseSigma’s own listing page currently buries in text (SigmaAI’s “watch out for” wall is the current tell: the depth is there; the form is not). English-speaking users still name sold prices and full listing history as the delight, including “saved me from a bad deal” (App Store, 5 Jul 2026; english-user-voice §Delights). **Inference:** he will ask why this, why not the obvious alternative, and how we would know it worked. He will like a candidate who can kill their own idea with a screenshot. He will like AI that *shows what is true or unknown* more than AI that restyles.

**What would make him wince.** Surface observations he has heard since 2018 (“sold prices matter,” “the estimate is off”). A second SigmaAI Chat. A concept that reconstructs a removed sold price. A dark pattern that uses the VOW wall to force an agent conversation — that is already the accusation on Reddit (23 Mar 2026, 98 pts; coordinator findings §4) and in an App Store review that reads a missing 2022 sale as a tactic (10 Sep 2026; english-user-voice Pain 3). Slides that assume instead of showing. AI that embellishes listings in a year when six Reddit threads (374 pts, 140 comments, three of them HouseSigma listings) asked to see the real home (english-user-voice Pain 2, Feb–Oct 2026). **Inference:** “AI-native” that means a chatbot wrapper will read as costume, not culture. So will a visualizer that makes furniture look like it fits.

### 1.2 Senior Director of Sales (hiring manager)

**Evidence.** The AI Builder reports to this person. The challenge is “a real problem from HouseSigma’s operations domain.” Success language is hours saved, turnaround time, and error rates, plus internal tools that make agents’ work simpler ([AI Builder posting](https://team.housesigma.com/job_posting/ai-builder-operations/), 17 Dec 2026). An adjacent public posting, Senior Sales Director, is hired to unclog the lead-to-deal funnel, coach agents, and use CRM and data — not to ship consumer chrome ([Senior Sales Director](https://team.housesigma.com/job_posting/senior-sales-director/), 17 Dec 2026). **Inference:** that posting may not be the same seat; it is still the company’s published picture of sales leadership. The business model is brokerage: 1.5% listing fee, or 1% with the buy-side bundle; HouseSigma listings get Featured placement ([sell page, 6 Mar 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)). Wahi’s consumer site redirected away in November 2026; Houseful wound down the same month ([REM, 13 Nov 2026](https://realestatemagazine.ca/two-major-canadian-real-estate-search-portals-wind-down/); agent report). Trustpilot praise clusters on responsiveness (~56 of 120 recent 5-stars, agent report, 17 Dec 2026). Complaints cluster at handoffs and rentals. The live agent touchpoint is still a three-field form with no time, party, budget, or questions (agent report; coordinator findings). English user-voice ranked **unanswered viewing requests** as the worst 2025–26 moment: 9 HouseSigma-specific complaints plus 3 rival-site threads, mostly renters; one App Store review (15 Apr 2026) says a couple lost at least four rentals (english-user-voice Pain 1). HouseSigma’s own Play reply on 28 Jul 2025 says requests go to the brokerage team, which assigns an agent — they own both sides of the gap. Users often do not realise the button reaches a HouseSigma agent, not the listing agent (25 Jun 2025 thread, same report).

**What would impress.** A consumer surface that arrives at the agent as a better lead: time window, open questions, readiness, or a viewing that does not have to be reconstructed from memory. A metric they could put on a coaching dashboard (time to first reply, share of requests with a window, viewings per offer, reassign rate). Something that makes Featured listings *more* useful, not less. Rentals, if the idea cuts agent hours per lease *and* stops silent requests. A status the client can see without publishing an agent scoreboard.

**What would make them wince.** Extra agent data entry. A public response SLA that shames the desk. Hiding Featured homes to “fix” filters. A bargaining meter that tells buyers to offer under ask while this person is trying to list sellers. A concept that needs a licence to explain. A pretty map that does not change booked viewings, lead quality, or deal smoothness. Offer-night Sankeys that teach buyers to skip the seller’s offer date (english-user-voice Seed 5 risk). **Inference:** they will ask, in the first two minutes, what happens to the agent’s Tuesday — and, after this report, whether a rental request still dies in the queue.

### 1.3 VP, Strategy and Operations

**Evidence.** The posting is **open** as of 17 Dec 2026. The seat owns Brokerage Technology, Sales, HR, and Content & PR, and is accountable for agent experience, compliance, and sales execution ([VP posting](https://team.housesigma.com/job_posting/vp-strategy-and-operations/)). It wants systems thinking, unit economics, and AI as a collaborative partner, not a gadget. It leads the Senior Director of Sales. **Inference:** the named VP may not be in the room. The KPI set still is. Treat this voice as “will this scale across functions without creating a compliance or PR mess?”

**What would impress.** An upstream fix that removes a class of downstream work (ghosting → reassignment → Trustpilot; blurred viewings → weak offers; fee-rule confusion → rebate disputes). A client / agent / ops three-lens view of the *same* record. Explicit compliance posture: unverified states, gated steps, no FINTRAC-speed-for-accuracy trade.

**What would make them wince.** Local consumer wow that dumps a new exception queue on ops. Anything that looks like legal advice (status certificates, drafted offers, “you are exempt from rent control”). A Chinese-only fengshui filter that becomes a PR story. **Inference:** they think in unit economics; “nice for buyers” with no hours / errors / conversion story dies here.

### 1.4 Director of Product — Victor Chen

**Evidence.** He is named as hiring manager on the Product Builder posting ([Product Builder](https://team.housesigma.com/job_posting/product-builder/), 17 Dec 2026). He joined September 2026 and shipped SigmaAI Chat to everyone on 1 December 2026, problem-to-users, on engineering’s harness ([LinkedIn, 1 Dec 2026](https://www.linkedin.com/posts/victorchenli_three-months-into-my-role-at-housesigma-activity-7533652160199405568-mGdB)). That post is about builder culture, end-to-end ownership, and not trading quality for speed. An October 2026 hiring post defines a Product Builder as the person who decides, designs, codes with AI, ships, and owns whether it worked. A June 2026 post (pre-HouseSigma title in the snippet, same person) argues that fake-data prototypes get fake feedback; the job is the smallest realistic slice. His LinkedIn about-text (search, 17 Dec 2026) claims evidence-based execution and metrics defined before build; MindBridge work sat on explainability and human oversight. The Product Builder posting wants problems that touch consumers *and* the realtors who serve them, kept consistent.

**What would impress.** A prototype that behaves, not a deck: one interaction, real edge cases, mock data that can be wrong on purpose. Taste in the core interaction (the brief’s floor-plan-to-furniture bar). A path from SigmaAI’s existing text intelligence to a visual decision, rather than a rival chat. A success metric that is an action (book, mark toured with a reason, send three questions), not “engagement.” AI that points at a mismatch (staged photo vs 2021 listing; claim vs Key Facts) instead of writing another summary — users already ding AI copy for missing co-op/seniors flags and calling $1.3M homes starter homes (App Store 2 Sep 2025, 21 Aug 2026; english-user-voice Pain 10). There is still **no public user reaction** to SigmaAI Chat as of 17 Dec 2026 (same report). **Inference:** he will treat Chat as unproven, not sacred, but cloning it two weeks after launch is still no judgment.

**What would make him wince.** Another chat tab. A static table dressed as a feature. Cosmetic restyle of Redesign Visualizer in a year people are angry about AI furniture. Over-scope that a builder would not finish in an afternoon. Realtor jargon as the idea. Rebuilding Watch Property or shareable watchlists under a new name — users already asked how to watch an address in Oct 2026 and were pointed at a rival, even though Watch Property shipped Aug 2025 (english-user-voice summary item 6). **Inference:** he will smell a Figma. He will also smell a candidate who did not open the Rooms tab, and a candidate who shipped “discovery” of a feature the app already has.

### 1.5 Senior Director of Engineering

**Evidence.** Both builder postings require partnership with this seat and use the same constraint: flag platform needs early and stay inside the agreed layer ([AI Builder](https://team.housesigma.com/job_posting/ai-builder-operations/); Product Builder says “agreed product layer”). Engineering owns the core platform; builders write on top. Victor’s 1 Dec post credits “the harness our fantastic engineering team built.” The VP Product posting partners this seat with the CEO. A third-party people page names an “Alfred L.” in Vancouver from Feb 2026 ([Village.ai](https://village.ai/person/alfred-l-NDIxMjU0NDMw)); **that name is unverified** and I will not use it in scoring.

**What would impress.** Data HouseSigma already has (MLS room rows, Exposure, unit number, listing history including old photos and old room tables, permits, toured marks, Featured flag). Honest labels where the feed is empty. A 4-hour front end with mock data whose production path is “product layer on existing APIs,” not a new 3D capture fleet. Explicit non-goals: no other-brokerage calendars, no exact public square footage (PropTx keeps that broker-only; [OnePoint, 5 Feb 2025](https://www.onepointar.ca/post/proptx-q1-system-enhancements); coordinator findings §3), no invented floor-plate coordinates.

**What would make them wince.** Faking data the dossier lists as lethal (other brokers’ showing calendars; exact sq ft; floor plans for most listings; unit position on the plate). “We’ll just use city 3D tiles everywhere.” A prototype that requires a new platform primitive in week one. Scope that pretends a weekend is an afternoon. Automated “AI-staged” detection that false-accuses listing photos. **Inference:** they will ask what breaks in BC, on a lease with no room rows, and when SigmaAI is wrong (it already reasoned about Niagara Falls on a Liberty Village query; coordinator findings). They will also ask about Exposure quality: a Toronto buyer who built a 198-listing sheet estimated the field is wrong about 10% of the time ([r/TorontoRealEstate, 9 Mar 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1rpbrjg/sharing_my_toronto_real_estate_spreadsheet/); english-user-voice Pain 12). Sunlight ideas that treat Exposure as gospel get O5 ≤ 2.

### 1.6 Operations admins

**Evidence.** The posting says to build *with* ops admins, brokerage, finance, and coaching so the people who do the work adopt it. Manual work named: document handling, report pulls, invoice and board-fee processing, onboarding. Accuracy must hold on deal files, FINTRAC, and commissions ([AI Builder posting](https://team.housesigma.com/job_posting/ai-builder-operations/), 17 Dec 2026). HouseSigma already runs a complaint form that asks whether to assign another agent, and an in-app agent-change flow (iOS 7.32.0, 9 Jan 2026). **Inference:** reassignment, lead response, and document chasing are real desks, even though the tools are not public.

**What would impress.** A screen that deletes a Tuesday task. Error reduction you can point at (wrong fee inclusion, missed rebate window, unanswered viewing question that becomes a Trustpilot). An ops lens that is a by-product of a consumer flow, not a separate science fair.

**What would make them wince.** A tool that creates a new spreadsheet. Consumer-only theatre. Speed that can write a wrong commission. **Inference:** if they cannot see themselves in the demo, they will not defend the idea in the panel.

### 1.7 How the room actually decides (**Inference**)

Sales can veto “no agent Tuesday.” Engineering can veto “we don’t have that data.” Victor can veto “this is not a builder.” The CEO can veto “this is surface.” Ops admins can quietly not adopt. A winning concept has to clear all four gates, not max one. I will not average away a 1 on feasibility with a 5 on wow.

---

## 2. How I will score

### 2.1 The 11 criteria (brief §6), 1–5 each

| # | Criterion | 1 | 3 | 5 |
| --- | --- | --- | --- | --- |
| O1 | **AI fluency** | Could have been a static mock; AI is a sticker | AI is how the afternoon build happens | The idea *is* an AI-shaped slice, and the UI shows when the model or the feed is wrong |
| O2 | **Product depth** | Generic portal idea; missed Rooms / Exposure / Featured / Toured | Uses one real HouseSigma quirk | Uses several live quirks (duplicate room rows, range sq ft, Featured vs filter, VOW wall, SigmaAI MATCH card) and names the surface |
| O3 | **Judgment** | Wrong problem, or a real problem with a self-harming fix | Worth doing; not the sharpest cut | The problem is current (2025–2026), costly, and the fix does not fight the brokerage |
| O4 | **Scope discipline** | Platform, CMA engine, or five flows | One flow, a little greedy | One problem, 3–5 interactions, non-goals said out loud |
| O5 | **Uncertainty** | Confident blanks; AI fills holes | A disclaimer in the footer | Unknowns are the demo: withhold, label, reopen |
| C1 | **Already-thought-of risk (low is good)** | They shipped it, or the drawback is still the design | Likely considered; weak twist | Either new, or the twist clearly kills the old reason it died |
| C2 | **Makes lives easier** | Insight porn | Slightly less friction | Removes a showing, a call, or a reconstruction |
| C3 | **Builds on an existing surface** | New app, new object | Nearby | Named surface in dossier §5, one click from today |
| C4 | **Brokerage panel appeal** | Consumer-only, or ops-only with no craft | Nice; no viewing/lead/deal hook | Creativity *and* a metric Sales/ops would fund |
| C5 | **Visual / interactive wow in ~4h** | Table, form, or chat log | Some motion | The core interaction is the prototype (canvas, stack, timeline, sun path) and still mockable |
| C6 | **Product-builder, not realtor** | Licence-coded, CMA, offer strategy | Mixed | A builder’s toy on real-estate data; a non-agent can demo it |

Official five are what HouseSigma published. Candidate six are how *this* candidate asked to be judged. I will score all eleven. I will not silently drop an official 2 because the wow is high.

**Hard fail (score, then cap win probability at 15%):** not an interactive front end; needs real production data to make sense; more than one afternoon with AI help; no single problem; unknowns only in the product note.

### 2.2 Win probability (0–100%)

Separate from the 55-point sum. The sum answers “is this a good challenge entry?” Win probability answers “if four labs put their #1 on the table, which one does this room pick?”

**Method (my rule, not theirs):**

1. Map mean score: ~3.0 → 25%, ~3.5 → 40%, ~4.0 → 55%, ~4.5 → 70%. Nothing starts above 75%. This company already shipped Chat last month.
2. Subtract: −20 if C1 ≤ 2 (they have it, or they dropped it for a reason this version still has). −15 if Engineering would reject the data. −15 if Sales sees no path to viewings / lead quality / deals. −10 if Victor would call it a realtor idea or “another chat.” −10 if the CEO would call it surface. −10 if it competes with Featured, listings, or agent attachment.
3. Add: +10 if the best moment of the demo is an unknown. +5 if client, agent, and ops see the same object. +5 if it plugs into a surface they shipped in 2025–2026 without duplicating it (Toured, Rooms, Schedule Viewing, SigmaAI chips, Claim Your Home).
4. Cap at 80% before a prototype exists. Floor at 5% if it is in the red-flag list below.

I will rank by win probability, not by rubric sum, when they disagree. I will say why.

### 2.3 The two readings of the challenge

**Reading A — candidate brief.** Any part of the website or app. Prototype plus two paragraphs. Creativity and visual flex first. Not a real estate professional’s idea. Efficiency over hours.

**Reading B — AI Builder posting, 17 Dec 2026.** “A real problem from HouseSigma’s operations domain.” Deliverables: problem ticket, solution, working prototype, short presentation. Panel includes Operations and Engineering management. Hiring manager: Senior Director of Sales.

These are not the same exam. The dossier’s resolution is the right one, and I will enforce it:

> Best ideas live in the consumer website/app and also produce a measurable agent/ops gain.

**How I will handle the tension in scoring**

- A stunning consumer interaction with *no* agent/ops metric: high C5/C6, low C4 and O3. Win probability stays in the 20s. Beautiful and unemployed.
- A FINTRAC / invoice / lead-assignment internal tool with no consumer surface: high C4 for this posting, low C5/C6 and O3 against the candidate’s own brief. Win probability stays in the 20s unless the visual craft is real (three-lens deal tracker is the exception, not the rule).
- A consumer idea that *is* the ops gain (viewing brief that arrives filled; toured mark that becomes a decision record; building questions attached to the request): this is the only shape I will let into the 50%+ band.
- I will not punish visual craft. I will punish visual craft that cannot survive the sentence “what does the agent do with this on Tuesday?”
- I will not require the prototype to *be* an internal ops admin tool. I will require the product note to name one ops metric and one existing surface.
- Creativity beats a realtor’s CMA. It does not beat data reality or brokerage interests.

If a lab turns in ten consumer-only toys, I will say so. If a lab turns in ten back-office tickets, I will say so. The winner has to be both.

---

## 3. “Already thought of?” baseline

Roadmap read from iOS notes (coordinator findings §2, 17 Dec 2026): sold-with-HouseSigma highlight (Aug 2025) → toured tracking (Aug/Sep 2025) → rental-yield and school-score filters (Sep 2025) → map cards add square footage (Oct 2025) → agent-change UI (Jan 2026) → favourite sort (Feb 2026) → real-time price alerts (Apr 2026) → Redesign Visualizer (May 2026) → Claim Your Home (Jul 2026) → SigmaAI Chat entry then Chat tab (Nov 2026) → Chat for everyone (1 Dec 2026).

Also shipped, from english-user-voice: an AI estimate of how many buyers likely toured a listing ([HouseSigma blog, 24 Sep 2025](https://housesigma.com/blog-en/from-clicks-to-footsteps-new-housesigma-tool-gauges-buyer-competition-on-listings/)); Watch Property (22 Aug 2025); description Original / Summary / AI toggle. **Inference from that sequence, not from an insider:** they have been buying AI-native signalling (Chat, cosmetic visualizer, AI summaries) and brokerage engagement loops (toured, “likely toured,” alerts, My Home, agent change). They have not shipped spatial truth (scale, layout, light, stack), photo-truth vs staging, or a thicker agent handoff. That is the white space. It is also where the data is ugliest, which is why it is still empty. Users already miss shipped features (Watch Property, shareable watchlists). **Inference:** a “new” idea that is a reskin of those is not white space; it is a discoverability problem, and I will score it as duplicate.

### 3.1 Known clusters

**To-scale rooms / fit (and photo-truth)**

- **Have they considered it?** Yes, the ingredients. Seller package includes floor plans and virtual tours ([sell page, 6 Mar 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)). App shipped Redesign Visualizer, 28 May 2026 — restyle, not scale ([App Store](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256)). Rooms tab is a live dimension table. PropTx made room dimensions mandatory 1 Mar 2025; public sites still get size *ranges* (coordinator findings §3). English user-voice makes this the **fastest-growing 2026 complaint**: six Reddit threads, 374 pts / 140 comments, three on HouseSigma listings; people want a switch to see only the real home (27 Feb 2026, 157 pts). Coordinator live check: staged hero on 806-90 Stadium with no label (17 Dec 2026).
- **Most likely reason it is not built:** no vector CAD on most MLS listings; exact finished sq ft is broker-only; a “your queen fits” claim is a complaint waiting for RECO. Capture-every-home 3D is Beike/Realsee money. Labelling photos as staged can upset listing agents, including HouseSigma’s own, and they just shipped a tool that *alters* photos for buyers. Automated AI-detection false-accuses. **New evidence (coordinator addendum, same session):** the 2018 sale of 532-90 Stadium keeps a room table that **disagrees** with the 2026 listing (Master 3.80×3.30 vs Primary 3.17×3.3, and 3.17 matches Bedroom 2 — likely a copy-paste). So they already have a cross-check, and they already have dirty data. Earlier listing photos are a HouseSigma-specific weapon users already value (App Store, 18 Feb 2024; english-user-voice Seed 2).
- **What a version must overcome:** generate from the Rooms table, never from a guessed floor plan; label doors/walls unverified; withhold when rows are missing, leased-empty, or internally inconsistent; use history disagreement as “measure this,” not as a silent average; do not fight Redesign — scale is a different job. For photos: accuse no one; pair with *their own* earlier listing; never restore privacy-takedown photos (Grok-3); wide-angle ≠ AI. RECO’s Oct/Dec 2026 staging rules and the Cottage Life scale complaint (16 Dec 2026) are the timely wedge — the user-voice amendment now treats that guidance as *lowering* dropped-risk, because a label-and-compare tool can be sold as help for HouseSigma’s own listing agents, not a public shaming. I will still penalise black-box “AI detected” stamps. A furniture-drop that ignores the staging fight is last year’s idea.

**Unit sunlight**

- **Considered?** Orientation *as a field* is done (Exposure / Fronting). A simulator is not. Redfin’s Sunscore (11 May 2026) is building-exterior, not unit-floor ([Redfin](https://www.redfin.com/news/press-releases/sunscore-launches-on-redfin-to-show-homebuyers-how-much-sunlight-a-home-gets/)). Chinese buying guides treat 朝向 as a chapter (asia report).
- **Why not:** MLS has no neighbour heights; listing agents will hate a “dark” badge on north units; English-language ROI looked thin next to Chat.
- **Overcome:** lifestyle, not a scarlet score; modelled vs observed labelled; “neighbour shading unverified” outside cities with massing; use Exposure + floor from unit number + lat/lng (MapLibre is already on the page; global report). Do not claim they lack orientation. Show Exposure confidence — users already estimate the field is wrong ~10% of the time (english-user-voice Pain 12).

**Condo building stack**

- **Considered?** Almost certainly as “building pages.” Condos.ca and Strata already do building objects and compare (canadian report). HouseSigma still leads comps with “Homes near,” including 1-beds 1.3 km from a 2-bed (coordinator findings, 806-90 Stadium, 17 Dec 2026). Permits already warn they belong to the building, not the unit.
- **Why not:** no public unit dictionary; two towers share an address; $/sqft on a 700–799 range is a lie; Lianjia spent years in the field (asia report).
- **Overcome:** dictionary-lite on address-keyed history they already store; thin-sample stop (Strata’s “four sales too few” is the bar); never invent stack position on the plate; attach unanswered building questions to the viewing request so Sales can feel it.

**Viewing-day planning**

- **Considered?** The form is still three fields. Competitors (Redfin multi-home tours, RealHunt routes, Dibz three times) exist. HouseSigma has Watch + Toured + open-house filter.
- **Why not:** they do not hold other brokerages’ showing calendars (dossier §7). A longer form may drop conversion. Instant-book has safety and showing-instruction cost.
- **Overcome:** request windows, do not hold them; instant-book only on HouseSigma Featured listings; show “window unknown”; one itinerary link, not a new CRM.

**Post-viewing replay**

- **Considered?** Toured shipped Sep 2025; notes exist; the list is flat (coordinator findings). Realty-Tour.ca exists because 50+ showings blurred (canadian report; Reddit 11 Mar 2026). English user-voice adds: after 10–12 homes a couple cannot recall yard vs smell (23 Mar 2026); room-by-room 1–5 ratings (22 Sep 2025); a 198-listing Google Sheet sold for $6 because the portal was not the system of record (9 Mar 2026); agents say mixing starts after ~seven showings in a day.
- **Why not:** looks like “notes, but structured,” which product can call done; agents may not want another debrief chore. They also shipped “buyers who likely toured” as a *seller* signal, not a buyer memory tool.
- **Overcome:** replace reconstruction, do not add a second log. Carry questions in; send only open ones out. Household veto vs preference vs unknown fact. If it is just chips on Toured, I will call it incremental and score C1 at 2. Spreadsheet replacement is the bar: photos per home, partner split, “top 3 with reasons.”

**Smarter viewing request / response promise**

- **Considered?** Yes. Short form is the conversion design. HouseSigma already advertises agent-support timeliness in recruiting copy (agent report, indexed get-leads page). Reassignment is a known flow. Agent-change UI shipped Jan 2026. English user-voice now makes this the **highest-frequency 2025–26 HouseSigma-specific pain** (9 complaints, lost rentals, a switch request that sat a week).
- **Why not:** public countdown is a reputation weapon; required extra fields kill requests; routing fairness among agents is a brokerage third rail (Glassdoor anecdote is unverified — do not use as fact); rental unit economics are thin so the desk deprioritises them. Users also confuse HouseSigma agent vs listing agent.
- **Overcome:** everything optional, prefilled, “not provided” never guessed; promise only when capacity is known, else “we are matching you”; ops queue as a lens, not a client threat; process states, not agent scores; rentals bundled so eight requests in one evening are one tour. A tracker with no readiness signal is just a public shaming clock — I will score that C1 at 2. A longer mandatory form is the version they already refused.

**Catchment boundaries**

- **Considered?** Users asked in 2023 (brief §5). Still a mixed 0.3 km / 7.5 km list (Bloor listing, grok-top-3). RealHunt, Royal LePage, and 51找房 already show boundaries (canadian + asia reports). Chinese realtor guides tell people not to trust third-party school labels ([kriswangrealty, 9 Oct 2026](https://kriswangrealty.ca/home-search-tools/)).
- **Why not:** per-board polygon mess; a wrong boundary is worse than a dumb list (legal and trust). Crowded.
- **Overcome:** dated receipt + “verify on the board site,” not “we invented catchment.” Distance, catchment, and rating stay separate. A map-only clone of RealHunt is a 2 on judgment.

**SigmaAI visual answers**

- **Considered?** They just shipped the text brain (Nov–1 Dec 2026). Inline chips exist on listings. MATCH card already explains fit — and wrongly assumed first-time buyer on a coordinator query.
- **Why not:** too soon to replace; Chat *is* the AI-native proof. Engineering harness is new.
- **Overcome:** do not ship a fourth chat. Translate an answer they already generate (“watch out for”: duplicate rooms, parking mismatch) into a visual that withholds when reasoning is junk (Niagara Falls). If the concept is “Ask Sigma, but persistent like Redfin (15 Dec 2026),” I will mark it derivative. Users already distrust AI *summaries*; a visual that repeats the “perfect starter home” failure mode dies on O5. No public Chat reaction yet is not permission to relaunch Chat.

### 3.2 Step-1 ideas (`ideas/grok-top-3.md`)

**Grok-1 — Same building, then decide.** Floor, not winner. Condos.ca/Strata already own “building page.” HouseSigma has the rows. **Likely considered** as comps quality; neighbourhood comps probably won because they always have *some* sample. **Not built because** building key / two-tower / range-$/sqft / thin sales. **Overcome:** the viewing-note attachment, the thin-data stop, and refusing $/sqft on a range. Biggest kill shot remains the one in the file: a signed-in same-building module, or SigmaAI already answering it well. **Inference:** as a 2026 challenge entry it is competent depth, middling wow, and easy for the panel to say “we have that on the backlog.” Win probability if submitted unchanged: low 30s.

**Grok-2 — Budget, not the sticker.** Strongest fresh complaints (Play 10 Apr and 27 Apr 2026; App Store 23 May 2026 for a $1.5M home on an $800k budget). Featured-outside-filters is a search snippet, **not reproduced**. HouseSigma replied in April that the filter worked in their test. English user-voice adds: blank fields silently drop out of numeric filters; a condo fee $1 over the cap hides a unit (spreadsheet poster, 9 Mar 2026). **Likely considered** because Featured is the listing product. **Not built because** hiding Featured fights the 1.5%/1% offer. **Overcome:** separate labelled pile, never hide a relevant HouseSigma listing; “can’t tell” / “missing data” lane for blank fields; $1 ask as “no sticker.” **Inference:** smart commercially, weak as a 4-hour visual demo (two piles and an inbox). Sales may like it; Victor may not lean forward. Also killable if the bug is already fixed.

**Grok-3 — When the sold record stops.** Strongest trust story, closest to the founding myth. English user-voice adds an App Store 10 Sep 2026 review that reads a missing 2022 sale as deception, and a 25 Jun 2026 thread where a seller is uncomfortable that interior photos stay public while they still live there — both sides of one feature. **Likely considered** by compliance. **Not built because** a public “why this hole” screen can pick a fight with owners, boards, or the March 2026 “they hide it to force an agent” thread. **Overcome:** name states without reconstructing a price; disable the guess control on purpose; never resurrect privacy-takedown photos in a “real photo” mode. **Inference:** CEO-aligned, visually quiet, legally twitchy. A 4 on depth, a 2–3 on wow. I will not let a lab “improve” it by filling the hole.

---

## 4. Red flags I will penalise

Each of these drops C1/O3/O5 and caps win probability. No partial credit for a pretty screenshot.

1. **Faking data HouseSigma does not have.** Other brokerages’ showing calendars; exact public square footage; floor plans for most listings; unit position on the floor plate; live listing-agent availability; FINTRAC contents; a citywide 3D sun model with trees. Dossier §7.
2. **Over-scope.** Multi-city live maps, real email, payments, ID capture, calendar sync, “v2 is the product.” Official criterion 4. Tight afternoon beats polished weekend — they said so.
3. **Duplicate of shipped work.** Redesign Visualizer; SigmaAI Chat / MATCH card; toured-as-a-list; price alerts; Claim Your Home; Watch Property; shareable watchlists; “buyers who likely toured”; nearby comps; mortgage/cash-flow as the idea rather than a feed into it. “But on web” for the visualizer is a port, not a product, unless scale is the new job. Reskinning Watch Property because users cannot find it is a 2 on judgment unless the demo is literally a discoverability fix, not a new object.
4. **Competes with the brokerage.** Hide Featured. Steer people off HouseSigma agents. Verdict meters that tell buyers to lowball while the desk is taking listings. Reconstructing removed sold prices so nobody needs an agent — especially if the UI implies the hole was a sales trick. Offer-night outcome charts that coach buyers to skip the seller’s date.
5. **Dark patterns.** Fake scarcity, forced chat, VOW wall as conversion, “reply in 15 minutes” when they cannot know that. Post-signup hounding — users praise the product for *not* doing this (Play, 28 Oct 2025; english-user-voice Delights). Keep it ad-free is a live user instruction (Play, 28 Apr 2025).
6. **Licence-coded ideas.** Offer drafting, status-certificate legal reads, commission-split strategy, “as your REALTOR.” The candidate told us not to. The posting still wants ops literacy — literacy ≠ playing agent.
7. **Uncertainty claimed, not shown.** Footer disclaimers. AI that fills blank fees. SigmaEstimate-style confidence on a sticker-anchored number. If the thin-data state is not a first-class screen, O5 ≤ 2.
8. **Another AI chat.** Chat tab is weeks old. Ask Redfin launched 15 Dec 2026. Clone = no judgment. Another AI *summary* that embellishes is the same family: users already complain.
9. **Unlabelled staging / AI furniture at fake scale.** RECO Oct and Dec 2026: consumers must have no doubt what is real. A prototype that restyles a staged hero without a label fights the regulator in the same quarter as the interview. A “Real Photo Mode” that runs a black-box detector and stamps “AI” on honest wide-angle shots is the other failure mode.
10. **Internal-only ops that cannot be demoed as craft.** Invoice parsers, board-fee CSV, lead round-robin admin. Right posting, wrong challenge *as this candidate set it.* Unless the core interaction is visual and the consumer/agent lens is real, I will not let it win.
11. **Single-anecdote as market size.** Glassdoor lead-steering (one review, 8 Apr 2026, unread full page). Vendor no-show percentages. Do not build on them.
12. **Fengshui-as-product.** Real in Chinese guides; reads as stereotype in a CEO/sales panel unless it is orientation/sunlight with evidence. **Inference.**
13. **Exact numbers invented.** No public viewing counts, no alert failure rate. Assumptions stay labelled or I cut O2.

---

## 5. What a winning entry looks like

A winning entry is one decision, on one existing HouseSigma surface, whose core interaction is visual enough that a still screenshot already explains it, and honest enough that the first click in the demo is an unknown: a withheld $/sqft, a room row that disagrees with 2018, a staged hero next to the 2021 empty photo, a window the brokerage does not hold, a rental request that is waiting on the listing side rather than “ghosted.” It is buildable in an afternoon with mock data because it uses fields HouseSigma already prints (Rooms, Exposure, unit number, history including old photos, toured, Schedule Viewing), not a new capture network and not a reskin of Watch Property. It is not a realtor’s CMA, not last month’s Chat, and not AI that makes the listing prettier. It makes a buyer’s next action clearer *and* lands on the agent’s Tuesday as fewer minutes, fewer surprises, or a request that is already a brief — with one metric Sales would fund (time to first reply, silent-request rate, viewings per offer, questions resolved before the next tour, error rate on fee/inclusion). The product note is two paragraphs: the problem with 2025–2026 evidence, the impact with no invented volume. The candidate can say what they left out, what would kill the idea (a signed-in screenshot, a board rule, a staging label that already exists), and what v2 is, without needing v2 to be interesting. If the CEO asks why, the answer is a first principle (people cannot tell what is real, what fits, or who has their request, so they book the wrong hour, distrust the record, or leave for a Facebook group), not a feature list. That is the only shape I will give a win probability above 50%.

---

## Scoring sheet I will fill per concept (round 3b)

For each lab concept: 11 scores, total /55, win probability, one-line kill shot, one-line “this would win if…”, and whether it is inside a known cluster (if yes: name the twist, or penalise). I will be harsher on clusters than on true laterals, and harsher still on laterals that ignore HouseSigma’s actual surfaces. I will not round a 3 up because the write-up is confident.
