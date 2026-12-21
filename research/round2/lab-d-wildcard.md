# Round 2 concepts — Lab D (lab-d-wildcard): the contrarian inventor

Research date: 17 December 2026 (America/Toronto). Lens: non-obvious leverage and the users everyone neglects — claimed-home owners, sellers deciding whether to list, renters, landlords and investors, pre-construction and assignment holders, Chinese-speaking families, remote and relocating buyers, and HouseSigma's own agents. Every concept aims for a second-order effect: the product improves and the brokerage gets a measurable gain.

Rules followed: read `research/00-brief.md`, `research/01-dossier.md`, all of `research/round1/`, and `ideas/grok-top-3.md` first. Sources cited with the round-1 file and the original link; all links read 17 Dec 2026 unless noted. Inferences labelled. Quotes under 15 words. Mock numbers in prototypes are labelled as mock; no invented real-world figures.

**Diversity check (brief requirement: ≥4 of 10 outside the known clusters).** Known clusters: room fit / to-scale rooms, unit sunlight, condo building stack, viewing-day planning or post-viewing replay, smarter viewing request / response promise. Concepts 1, 2, 3, 4, 5, 6, 9, 10 are outside all clusters (8 of 10). Concepts 7 and 8 touch a cluster and state their twist explicitly.

**Self-score key (1–5 each, 55 max):** AI = AI fluency · Depth = product depth · Judge = judgment in picking the idea · Scope = scope discipline · Unc = uncertainty handling · (a) low already-considered risk · (b) makes lives easier · (c) builds on an existing surface · (d) brokerage panel appeal · (e) 4-hour visual wow · (f) product builder's idea.

---

## 1. Three Doors: Sell, Hold, Rent

**One-line pitch:** On a claimed home, one screen prices the owner's three futures — sell now, hold twelve months, or become a landlord — from numbers HouseSigma already shows separately and never together.

**The moment:** A homeowner who claimed their home opens My Home after a neighbour's sale, or lands here from the Home Valuation result. This is the seller-deciding moment, months before a consultation form.

**Evidence:** owners face a falling condo market — TRREB November 2026: Toronto condo apartments averaged $650,092, down 7.4% year over year ([TRREB, 3 Dec 2026](https://trreb.ca/wp-content/files/market-stats/market-watch/mw2611.pdf)) — and the slump is expected to last into 2027 ([Canadian Mortgage Professional, 16 Dec 2026](https://www.mpamag.com/ca/mortgage-industry/industry-trends/why-torontos-condo-market-slump-will-likely-stretch-into-2027/601230)), while the rental market stays strong ([Globe and Mail, 2 Dec 2026](https://www.theglobeandmail.com/real-estate/toronto/article-gta-condos-price-cuts-lower-offers/)). HouseSigma shows SigmaEstimate, estimated rent, rental yield and a cash-flow calculator (dossier §5; brief §3) — but only ever one at a time, and aimed at buyers and investors, never at the owner deciding. Zoopla's MyHome and Realtor.com's My Home added owner demand dashboards ([Zoopla, 26 Aug 2025](https://www.zoopla.co.uk/press/releases/zoopla-launches-new-myhome-features-to-drive-more-high-quality-seller-leads/); [PR Newswire, 9 Jun 2026](https://www.prnewswire.com/news-releases/realtorcom-gives-americas-87-million-homeowners-a-smarter-way-to-manage-their-most-valuable-asset-302794559.html)) — owners want this screen.

**What exists today:** the valuation tool gives one estimate behind login; the cash-flow panel serves investors on listings. Nobody prices the owner's three paths side by side with net proceeds.

**Already thought of?** A seller dashboard was likely considered; the drawback is that showing weak demand can scare sellers away (noted in `research/round1/global-competitors.md`). This version avoids it: the screen is private to the owner and path-neutral — it prices all three doors honestly instead of pushing "sell", so it builds trust whichever door they walk through.

**Who gains:** the owner gets a decision instead of a number. The agent gets a consultation request with the owner's own numbers attached. Ops metric: valuation → seller-consultation conversion rate.

**The wow:** three animated paths fan out from today's SigmaEstimate; drag a rent slider and the landlord door's five-year curve redraws live.

**4-hour prototype:** (1) My Home with three door cards; (2) per-door detail sheet with editable assumptions; (3) five-year net fan chart; (4) "talk to an agent" that attaches the chosen door. Deliberately not built: a real rent model, tax advice, market-timing prediction.

**Uncertainty and edge cases:** estimate shown as a widening band, never a point; missing rent estimate → the landlord door says "rent estimate unavailable" and stays shut; negative equity (bought higher than today's estimate) shown plainly, not hidden; tax differences flagged "talk to an accountant"; a condo with a special-assessment rumour stays out of the rent math with a note.

**Data needed:** SigmaEstimate, estimated rent, rental yield, sold comps, fee rules — all already on HouseSigma.

**Self-score:** AI 4 · Depth 5 · Judge 4 · Scope 4 · Unc 4 · (a) 4 · (b) 5 · (c) 5 · (d) 4 · (e) 4 · (f) 5 — **48/55**.

**Biggest risk:** three models on one screen can sprawl; the 4-hour version prices the doors and deliberately does not optimize them.

---

## 2. The Crossover

**One-line pitch:** On every lease listing, show what it would cost to own this exact unit — and the month the renter's money starts building equity instead of paying someone else's mortgage.

**The moment:** A renter scrolling a For Lease listing, before booking a viewing. Today that renter is the only user HouseSigma spends the least on: the rental form is the same three fields as the sale form, and rental complaints are over-represented in low-star reviews.

**Evidence:** rents are strong while condo prices fall ([Globe and Mail, 2 Dec 2026](https://www.theglobeandmail.com/real-estate/toronto/article-gta-condos-price-cuts-lower-offers/); [TRREB, 3 Dec 2026](https://trreb.ca/wp-content/files/market-stats/market-watch/mw2611.pdf): Toronto condos −7.4% y/y), so the rent-versus-own gap is genuinely close for the first time in years — the exact moment this module becomes true. Renters are neglected: identical three-field form on leases, and about 6 of 18 readable low-star Trustpilot reviews are rental stories (`research/round1/agent-and-brokerage.md`; [Trustpilot](https://www.trustpilot.com/review/housesigma.com)). The late-landing English user-voice sweep ranks "viewing requests and assigned agents go silent" as the worst moment in the journey — 9 HouseSigma-specific complaints in 2025–26, mostly from renters, including one renter who says they lost out on at least 4 different properties ([App Store, 15 Apr 2026](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256), via `research/round1/english-user-voice.md`). Investors already screen by rent-to-price ratio as their first filter ([PropTeaTalk EP82, 21 May 2026](https://podscan.fm/podcasts/propteatalk/episodes/ep-82-fu-kou-shui-suan-shen-me-wei-le-chao-gao-xian-jin-liu-wu-nao-mai-gong-yu-wo-hai-zhen-qing-lai-le-yi-wei-zhe-me-gan-de-tou-zi-ren-with-james), via `research/round1/asia-and-chinese-voice.md`). HouseSigma has the mortgage calculator, estimated rent, maintenance fee and sold comps (dossier §5) — never reframed on a lease page.

**What exists today:** the cash-flow analysis asks "will this rent out?" for an investor. Nothing asks "should you buy instead?" for the renter. Generic rent-vs-buy calculators exist on bank sites, disconnected from any real unit.

**Already thought of?** Portals avoid rent-vs-buy on lease pages because it cannibalizes rental leads and rests on rate assumptions. This version avoids both drawbacks: every assumption is visible and editable, and the module ends with "3 units like this for sale now" — it is a funnel, not a verdict.

**Who gains:** the renter sees a real trade-off instead of a shrug. The agent watches rental browsers self-identify as buyer leads. Ops metric: lease-page → buyer-lead conversion — a brand-new lead pool from traffic HouseSigma already has.

**The wow:** one slider moves from "rent it" to "own it" and two cumulative cost lines cross on screen; the equity area floods green after the crossover month.

**4-hour prototype:** (1) crossover module on a mock lease listing; (2) assumptions drawer (down payment, rate, stress +1%, horizon); (3) crossover chart with equity fill; (4) "units like this for sale" rail; (5) can't-compute state. Deliberately not built: pre-approval, first-time-buyer rebates, real listings.

**Uncertainty and edge cases:** maintenance fee missing → "fee unknown — using building median, unverified" and the crossover month becomes a fuzzy band, not a point; no comparable sale in the building → the module refuses: "we can't price this one honestly"; rate shown with a +1% stress toggle; the lease unit and the sale comp differ → labelled "nearest comparable sale in this building".

**Data needed:** rent (the listing), same-building sold comps, fee, mortgage math — HouseSigma has all four.

**Self-score:** AI 5 · Depth 5 · Judge 5 · Scope 5 · Unc 4 · (a) 4 · (b) 5 · (c) 5 · (d) 5 · (e) 5 · (f) 5 — **53/55**.

**Biggest risk:** it looks like it talks renters out of rental listings; honest math with editable assumptions — and faster-qualified rental applicants — keeps landlords' agents whole.

---

## 3. Paid to Take Over

**One-line pitch:** Assignment listings that show the real number — the cash the seller will pay you to take their pre-construction contract — with the full cash-to-close waterfall on screen.

**The moment:** An investor browsing HouseSigma's pre-construction and assignment section; an assignment holder trying to exit a contract before closing.

**Evidence:** the frozen assignment market is the loudest Chinese-investor story of 2026: sellers pay buyers to take over contracts — forfeited deposits plus $50K–$500K cash top-ups, and negative cash flow around $1,200 a month on a typical Toronto condo ([YorkBBS, 11 Feb 2026](https://forum.yorkbbs.ca/detail/26760a51-00f7-406b-a95e-76c759f4fbc0?topic=finance), via `research/round1/asia-and-chinese-voice.md`). Assignment due-diligence lists circulate privately: builder consent, assignment fees, HST and rebate, development charges, the closing cash gap ([canadacardforum, 5 Dec 2026](https://canadacardforum.com/t/topic/28095)). HouseSigma already carries "exclusive pre-construction assignments" (brief §3) — the inventory exists, the decision tooling does not. Much of the condo glut is small investor-built product ([Canadian Mortgage Professional, 16 Dec 2026](https://www.mpamag.com/ca/mortgage-industry/industry-trends/why-torontos-condo-market-slump-will-likely-stretch-into-2027/601230)).

**What exists today:** assignment listings look like normal listings; the top-up hides in remarks or gets negotiated by phone. No major platform structures it. Different: the distress math is the interface.

**Already thought of?** Likely avoided for two reasons: closing-cost math feels like lawyer and accountant territory (liability), and broadcasting distress may anger builders HouseSigma partners with (inference). This version avoids both: every figure carries "estimate — verify with your lawyer", builder fees are editable fields, and top-ups are framed as a market clearing, not a mockery.

**Who gains:** bargain-hunting buyers see the true all-in cost; assignment holders reach them; the agent stops fielding dead-end assignment calls. Ops metric: assignment listing → firm deal turnaround time.

**The wow:** a listing whose effective price is negative — a "seller pays you $75,000" badge (mock) — and a waterfall from original price down to cash needed at closing.

**4-hour prototype:** (1) assignment card with top-up badge; (2) cash-to-close waterfall (deposit recapture, HST, builder fee, development charges, land transfer tax); (3) editable assumptions with verify flags; (4) comparison against the builder's remaining inventory price. Deliberately not built: legal review, real contracts, HST advice.

**Uncertainty and edge cases:** builder consent unknown → a "consent not confirmed" gate before any contact; HST treatment varies → both scenarios shown side by side; deposit amount unverified → excluded from the waterfall and labelled; occupancy fees unknown → excluded and labelled; a distressed seller edits the top-up mid-negotiation → the card versions it.

**Data needed:** original price, deposits paid, assignment price from the listing; fee and HST rules are public; builder inventory pricing — HouseSigma sells pre-con, so partially held.

**Self-score:** AI 4 · Depth 5 · Judge 4 · Scope 4 · Unc 5 · (a) 5 · (b) 4 · (c) 4 · (d) 4 · (e) 5 · (f) 5 — **49/55**.

**Biggest risk:** a niche audience plus legal sensitivity; the demo must stay a calculator, never advice.

---

## 4. Make Me Move, Privately

**One-line pitch:** Claimed owners set a private "I'd listen at this price"; buyers watching the area see only an aggregate ghost layer — "3 owners on this street would listen" — and the brokerage alone can broker the introduction.

**The moment:** An owner in My Home right after checking their estimate; a buyer whose watchlist has produced no new matches in weeks.

**Evidence:** Zillow's Make Me Move let owners post a dream price publicly from 2006 and was retired around 2021 ([Houzeo, updated 15 Oct 2026](https://www.houzeo.com/blog/zillow-make-me-move/); [zillow.com/make-me-move](https://www.zillow.com/make-me-move/) confirms it no longer accepts listings); public dream prices skewed unrealistically high ([r/RealEstate, Mar 2021](https://www.reddit.com/r/RealEstate/comments/luw1b1/anyone_know_an_alternative_to_zillows_make_me/)). Demand for address-level off-market access is proven: ImmoScout's Scout the Streets lets users join a waitlist for a specific address ([ImmoScout24, 15 Apr 2026](https://www.immobilienscout24.de/unternehmen/news-medien/news/default-title/scout-the-streets-immoscout24-bringt-die-immobiliensuche-in-3d-auf-die-strasse/), via `research/round1/global-competitors.md`), and Compass sells sellers anonymized buyer-interest signals ([Compass, 28 Oct 2024](https://www.compass.com/newsroom/press-releases/ZArSIPHHVedcFs9wX3rsO/)). HouseSigma has Claim Your Home (Jul 2026, dossier §6) and watched areas (brief §3) — both halves of the match, never connected.

**What exists today:** nothing consumer-side for pre-market supply in Canada. Different: nothing is ever public — no stale pseudo-listings, no tire-kicker noise; the owner sees their demand curve, buyers see aggregates, only HouseSigma can connect them.

**Already thought of?** Yes — Zillow's public version died of noise and fantasy pricing. This version fixes the two failure modes directly: prices stay private, buyers never contact owners, and a HouseSigma agent validates intent. It turns a failed portal feature into a brokerage pipeline tool — the contrarian resurrection.

**Who gains:** owners test the market with zero risk; buyers unlock invisible inventory; agents get warm seller leads with a price attached. Ops metric: claimed homes with a price set → consultations booked.

**The wow:** the map lights up with ghost streets; the owner drags their price and watches "buyers watching your street: 41" react live.

**4-hour prototype:** (1) My Home price-set card with live demand count; (2) buyer map ghost layer with per-street aggregates; (3) "an owner would listen" introduction request; (4) privacy explainer. Deliberately not built: real matching, messaging, compliance review.

**Uncertainty and edge cases:** thin streets → "<5 watchers — too few to show"; fantasy prices → the demand curve shows the consequence instead of lecturing; board and off-market rules flagged as an open compliance question, not answered; withdrawn interest honoured instantly and visibly.

**Data needed:** claimed homes and watched-area/saved-search counts — HouseSigma holds both.

**Self-score:** AI 4 · Depth 4 · Judge 4 · Scope 4 · Unc 4 · (a) 5 · (b) 4 · (c) 4 · (d) 5 · (e) 5 · (f) 5 — **48/55**.

**Biggest risk:** off-market trading rules are real; the prototype shows the UX and flags the legal question rather than pretending to settle it.

---

## 5. The No Button

**One-line pitch:** Every "not interested" mark gets an optional one-tap reason, and sellers finally see why buyers pass: "84 passed this month — 52 price, 19 layout, 13 area."

**The moment:** A buyer dismissing a listing (one tap, zero effort); a seller or listing agent opening the listing's feedback card a week later.

**Evidence:** post-showing feedback is broken industry-wide — buyer agents book through ShowingTime and then say nothing ([r/realtors, 4 Aug 2026](https://www.reddit.com/r/realtors/comments/1vfnff6/uncommunicative_buyers_agents/), via `research/round1/agent-and-brokerage.md`); sellers wait on market without feedback (agent report §3.2); one seller got no advice between two offers ([Trustpilot, 5 Oct 2026](https://www.trustpilot.com/review/housesigma.com)). HouseSigma already has "not interested" marks and watch counts (brief §3) — a rejection dataset it collects and never uses.

**What exists today:** Compass Reverse Prospecting shows sellers interest signals; nobody shows rejection reasons at scale. Different: it captures the No, not just the Yes, and it is passive — piggybacking an action users already take.

**Already thought of?** Feedback features usually die from low response rates; this one rides an existing gesture, so volume is free. The likely old drawback: rejection data demoralizes sellers. Mitigation: the view is agent-mediated, small samples are suppressed, and reasons are framed as "buyer perception", not verdicts.

**Who gains:** buyers give one tap and get better recommendations; sellers get real pricing evidence; the agent's price-conversation deck writes itself. Ops metric: share of HouseSigma-listed homes with ≥10 reason tags (feedback coverage) — and fewer price-cut arguments.

**The wow:** the seller's bar chart fills live as mock buyers pass; tap the "price" bar and the comparable sold band slides in underneath it.

**4-hour prototype:** (1) not-interested tap → reason chips; (2) seller feedback card with bars and trend; (3) "too few to share" small-sample state; (4) agent view with suggested talking points. Deliberately not built: free text, moderation tooling, real distribution.

**Uncertainty and edge cases:** fewer than 10 responses → suppressed entirely; no free text, so no rude comments to moderate; one user mass-dismissing → per-user weight cap (stated in the UI); rental dismissals excluded from sale statistics; every bar labelled "buyer perception, not fact".

**Data needed:** not-interested marks with timestamps — HouseSigma has them; the reason chip is new but trivial.

**Self-score:** AI 5 · Depth 4 · Judge 5 · Scope 5 · Unc 4 · (a) 4 · (b) 5 · (c) 5 · (d) 5 · (e) 4 · (f) 5 — **51/55**.

**Biggest risk:** sellers may hate hearing the truth; the agent-mediated framing is what keeps it constructive.

---

## 6. Life, Translated

**One-line pitch:** Tell HouseSigma where you live now — city and neighbourhood — and it finds your Toronto twin: the neighbourhood that matches your current life on price, commute, schools and density, shown side by side.

**The moment:** A relocating buyer (Vancouver → Toronto, or arriving from overseas) opens the map with no mental model of the GTA. HouseSigma is expanding into BC, Alberta, Austin, with Nova Scotia next ([About](https://housesigma.com/blog-en/about-us/)) — cross-market arrivals are its growth audience.

**Evidence:** remote clients are real and underserved: a renter moving from Vancouver messaged many agents through the app and got no replies ([Reddit, 23 Jun 2025](https://www.reddit.com/r/TorontoRealEstate/comments/1k6frl3/how_do_you_get_agents_to_help_you_view_a_unit/), via `research/round1/agent-and-brokerage.md`); a remote renter trusted a "turn key" description and arrived to poor condition ([Trustpilot, 23 Dec 2025](https://www.trustpilot.com/review/housesigma.com)). HouseSigma already holds community statistics and demographics per area (brief §3).

**What exists today:** neighbourhood pages and market reports describe one place at a time; Homes.com has 20,000+ neighbourhood videos ([NAHB, 18 Apr 2025](https://www.nahb.org/blog/2025/04/empowering-new-home-buyers-and-builders-with-data-and-exposure)); Redfin shows Local Logic scores. Nobody translates your current life into the new city. Different: relative to you, not absolute stats.

**Already thought of?** Relocation content exists; a data twin was likely seen as too fuzzy to compute. This version picks four concrete signals HouseSigma already has (price band, commute anchor, school scores, density and demographics) and shows its match math openly.

**Who gains:** the relocator gets a mental map in minutes instead of weeks; the agent's first call starts from "the Leslieville of your life" instead of zero. Ops metric: out-of-region sessions → saved-area rate.

**The wow:** type "Kitsilano, Vancouver" and the map dissolves to three GTA twins with match scores and a side-by-side life card.

**4-hour prototype:** (1) twin-finder input; (2) side-by-side twin cards on four signals; (3) map of the three twins; (4) "why this match" expandable math; (5) low-confidence state. Deliberately not built: a real cross-country dataset (mock three cities), cost-of-living beyond housing.

**Uncertainty and edge cases:** unknown origin neighbourhood → ask three questions instead of guessing; a missing signal → greyed out with "no data"; "vibe" is unquantifiable → labelled "inferred from demographics"; every twin carries "visit before deciding" — a match is a starting point, not a recommendation.

**Data needed:** community stats, demographics, sold medians, school scores — all on HouseSigma per community.

**Self-score:** AI 4 · Depth 4 · Judge 4 · Scope 4 · Unc 4 · (a) 5 · (b) 4 · (c) 4 · (d) 4 · (e) 5 · (f) 5 — **47/55**.

**Biggest risk:** cross-city mock data is inherently fake; the demo must own that the matching logic is the product, not the dataset.

---

## 7. The Remote Truth Pack

**One-line pitch:** A standardized remote-viewing condition card the agent fills on their phone — water pressure, the window view at eye level, the hallway, the elevator, under the sink, street noise — so remote clients judge the unglamorous truth, not the listing photos.

**The moment:** A remote buyer or renter chooses "video viewing" in the Schedule Viewing form. **Cluster note:** this touches the viewing cluster; the twist is that it is not a smarter request form and not a post-viewing replay of impressions — it is a fixed, comparable evidence artifact about unit condition that attaches to the listing, designed for the people who get burned worst.

**Evidence:** a remote renter relied on an agent's preview, the listing said "turn key", and the unit was in poor condition ([Trustpilot, 23 Dec 2025](https://www.trustpilot.com/review/housesigma.com)); a rental agent stood silent through a showing ([Trustpilot, 31 Oct 2025](https://www.trustpilot.com/review/housesigma.com)); complaints cluster at rental handoffs (`research/round1/agent-and-brokerage.md` §2.7, §3.3). Idealista built a co-browsing tour room ([Idealista, 25 Mar 2025](https://www.idealista.com/tools/centrodeayuda/en/articulos/virtual-guided-tour/)) and Beike does VR co-viewing (`research/round1/asia-and-chinese-voice.md` A1) — both are tours, not condition evidence.

**What exists today:** seller-package virtual tours show the good angles. Different: a fixed checklist of the twelve shots listings never include, identical across homes, so two units can be compared frame by frame.

**Already thought of?** Agents do ad-hoc FaceTime walkthroughs; a standardized pack was likely seen as extra agent work. This version is one-tap structured — faster than a video call — and doubles as complaint insurance for the brokerage.

**Who gains:** remote clients decide with evidence; the agent gets a clear shot list instead of "show me around"; ops metric: condition-related complaints per 100 remote closings.

**The wow:** the checklist fills live during a mock viewing; the finished pack shows every home's truth in the same twelve frames.

**4-hour prototype:** (1) "remote viewing" mode on the form; (2) agent shot-list screen with tap-to-complete; (3) client pack page with per-item "not captured" states; (4) two homes' packs side by side. Deliberately not built: real video, upload infrastructure, listing-side consent flow.

**Uncertainty and edge cases:** owner or tenant refuses filming → item marked "refused", pack still delivered; poor signal → "not captured"; agent skips items → completion percentage visible to the client; a banner states "not a home inspection"; tenant-occupied privacy flagged per item.

**Data needed:** nothing new — a checklist schema plus mock photos.

**Self-score:** AI 4 · Depth 4 · Judge 4 · Scope 4 · Unc 5 · (a) 4 · (b) 5 · (c) 4 · (d) 4 · (e) 4 · (f) 4 — **46/55**.

**Biggest risk:** adoption depends on agents; the one-tap design is the whole bet.

---

## 8. The Move-Up Mirror

**One-line pitch:** Import the room table from your current home's past listing into My Home, and every listing you browse is measured against the space you already have: "this 'primary' is 60 cm narrower than yours."

**The moment:** A homeowner who claimed their home browses the next place — exactly the bundle customer HouseSigma's 1% fee is built for (list over $699,995 and buy through HouseSigma within six months, [sell page, 6 Mar 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)). **Cluster note:** this touches the room-fit cluster; the twist is that the calibration object is the user's own current home, not a furniture library or a floor plan — two room tables HouseSigma already stores answer the owner-buyer's real question: "is this actually better than what I have?"

**Evidence:** signed-in finding ([`research/round1/coordinator-signed-in-findings.md`](research/round1/coordinator-signed-in-findings.md), 17 Dec 2026): past listings keep full room tables, and they disagree — unit 532-90 Stadium Rd lists "Master 3.80 × 3.30 m" in 2018 and "Primary Bedroom 3.17 × 3.3 m" in 2026; its rooms total 654 sq ft against an 800–899 range. Dossier problem #1: buyers cannot judge size; a realtor-association leader says the top staging complaint is scale (dossier §1). HouseSigma's Redesign Visualizer restyles photos but never measures (coordinator findings). The English user-voice sweep adds two reinforcements: buyers explicitly want side-by-side comparison (8 App Store reviews plus 3 threads, latest 15 Sep 2026), and it notes HouseSigma "holds earlier photos of the same rooms and a room-dimensions table" that most portals do not put to work (`research/round1/english-user-voice.md`).

**What exists today:** absolute fit tools (IKEA Kreativ true-scale, dossier white space #1) ask "does my sofa fit"; nobody answers "is this better than mine". Different: relative, honest, and works on any listing with a room table.

**Already thought of?** Absolute fit tools drown in missing floor plans; a relative mirror needs no floor plan at all. It was likely never framed because "claim your home" and listing room tables lived in different teams (inference).

**Who gains:** the owner-buyer sees upgrade or downgrade per room in seconds; the agent gets bundle clients who arrive with their current home attached. Ops metric: claimed-home owners → bundle consultations.

**The wow:** two room bars slide over each other with Δ cm per room; the 2018-versus-2026 disagreement flashes as a "measure this at the viewing" flag.

**4-hour prototype:** (1) My Home "import your rooms" from a past listing; (2) listing Rooms tab with the mirror overlay; (3) the disagreement ledger across the unit's history; (4) missing-room honesty states. Deliberately not built: floor-plan geometry, furniture, real imports.

**Uncertainty and edge cases:** 2018 vs 2026 dimensions disagree → both shown, flagged "measure at viewing"; room renamed (Master → Primary) → match shown as a suggestion, not a fact; no past listing → manual-entry fallback; summed rooms (654 sq ft) vs the 800–899 range → the gap is explained (bathrooms, closets, halls are not rows), never hidden; a den "combined w/living" is flagged as not a bedroom.

**Data needed:** historical room tables per unit — confirmed present (coordinator finding); the claim-your-home link exists.

**Self-score:** AI 4 · Depth 5 · Judge 4 · Scope 4 · Unc 5 · (a) 5 · (b) 5 · (c) 5 · (d) 4 · (e) 4 · (f) 5 — **50/55**.

**Biggest risk:** fuzzy room-name matching across eras can misfire; the UI must present matches as suggestions the user confirms.

---

## 9. The Agent's Morning Brief

**One-line pitch:** One screen that turns HouseSigma's consumer data into the agent's day: whose watchlist had a price cut overnight, which viewing request is aging, which past client's equity just crossed a sell threshold — each with a one-tap action.

**The moment:** A HouseSigma agent opens the app at 8:30 AM. Today this work lives in memory and inbox, and the client feels the misses as ghosting.

**Evidence:** responsiveness is the top praise — about 56 of 120 recent 5-star Trustpilot reviews mention it — and ghosting is the recurring complaint ([Reddit, Apr and Jun 2025](https://www.reddit.com/r/TorontoRealEstate/comments/1k6frl3/how_do_you_get_agents_to_help_you_view_a_unit/); `research/round1/agent-and-brokerage.md` §2.7). Agent profiles already expose "homes toured" (Sammy Kohn: 743 toured vs 102 sold — [profile](https://housesigma.com/on/agents/sammy-kohn/), agent report §2.2), so showing behaviour is logged. The AI Builder, Operations posting measures success in hours saved and turnaround time ([posting](https://team.housesigma.com/job_posting/ai-builder-operations/)).

**What exists today:** the careers site promises agents a lead claim system and CRM (agent report §2.3); Zillow pushes tour requests by SMS. Different: this brief is generated from the client's own behaviour on HouseSigma — price cut on a watched home — not from lead forms.

**Already thought of?** Internal dashboards surely exist in some form (unknown). The contrarian bet: client-behaviour triggers beat lead queues. The old drawback is dashboard fatigue; the mitigation is one-tap actions and a client-visible payoff — replies arrive before the client feels ignored.

**Who gains:** clients get contacted before they ghost; the agent's day is pre-prioritized; ops metric: median time-to-first-reply and count of requests aging past promise.

**The wow:** the queue re-sorts itself live as mock events stream in — a price cut lands, the three clients watching that home rise to the top, and a draft reply is one tap away.

**4-hour prototype:** (1) the brief queue with reason tags; (2) one-tap actions (send the cut, nudge, reassign); (3) a client-side mirror ("your agent saw this"); (4) empty-queue state. Deliberately not built: real CRM, real event streams, coaching analytics.

**Uncertainty and edge cases:** client opted out → excluded, and the exclusion is shown; trigger already stale → "client viewed it 2h ago" tag; agent on vacation → the queue reroutes visibly; data freshness labelled "as of 6:00 AM"; no surveillance framing — the client mirror shows exactly what is shared.

**Data needed:** watch, toured and notes behaviour, request timestamps, agent capacity — all internal to HouseSigma.

**Self-score:** AI 4 · Depth 5 · Judge 4 · Scope 4 · Unc 4 · (a) 4 · (b) 5 · (c) 4 · (d) 5 · (e) 4 · (f) 4 — **47/55**.

**Biggest risk:** it is an internal tool in a consumer challenge; the client-mirror view keeps it two-sided, matching the Product Builder posting's "keep the two consistent" ([posting](https://team.housesigma.com/job_posting/product-builder/)).

---

## 10. The Family Brief

**One-line pitch:** One tap turns any listing into a bilingual English/中文 share card built for the family group chat — price-history sparkline, catchment with a confidence line, orientation badge, room table, and the three questions to ask — because the decision-makers read Chinese and never open the English desktop site.

**The moment:** The Toronto-based kid finds the home; the parents — often abroad, often funding — need to understand it in Chinese within thirty seconds. The share travels through WeChat, where Chinese buyers actually discuss HouseSigma data.

**Evidence:** HouseSigma's desktop website is English-only while the app has a full Simplified Chinese UI (`research/round1/asia-and-chinese-voice.md`, verified 17 Dec 2026; [CN App Store](https://apps.apple.com/cn/app/housesigma-canada-real-estate/id1255490256)); Chinese users discuss HouseSigma data inside WeChat groups and YorkBBS rather than on-site (asia report §2); catchment verification is step one of the Chinese-family purchase ([jianadada, 7 Dec 2026](https://www.jianadada.com/%e5%8a%a0%e6%8b%bf%e5%a4%a7%e5%8d%8e%e4%ba%ba%e4%b9%b0%e6%88%bf%e9%80%89%e5%ad%a6%e5%8c%ba%e6%88%bf%ef%bc%9a%e5%a4%9a%e4%bc%a6%e5%a4%9a%e5%ad%a6%e5%8c%ba%e6%88%bf%e7%9a%845%e4%b8%aa%e7%83%ad%e9%97%a8/)); orientation is a core chapter in Chinese buying guides ([mingrenrealty, 21 Nov 2026](https://www.mingrenrealty.ca/zh/toronto-condo-floor-orientation-guide/)); only 4 Mandarin and 2 Cantonese agents appear in the 187-agent Ontario directory (`research/round1/agent-and-brokerage.md` §2.2); 51找房 competes Chinese-first on both web and app ([house.51.ca](https://house.51.ca/)).

**What exists today:** the share button sends a link that renders English-only on desktop. Different: the artifact is bilingual, static, chat-native, and carries the trust data — history, catchment confidence, orientation — not just photos.

**Already thought of?** Full site i18n is a large program, likely queued behind the app; a per-listing card was probably seen as too small to matter. That smallness is the point: it routes around the i18n program and turns every share into a bilingual ad with attribution.

**Who gains:** families decide together across languages; the agent receives shares that arrive with the family's questions attached. Ops metric: shares per booked viewing, and bilingual-card shares → matched-lead rate.

**The wow:** tap share and a two-column 中文/English card renders live — sparkline, catchment confidence with its source date, orientation badge — something a parent in Chengdu reads in one glance.

**4-hour prototype:** (1) share-sheet "Family Brief" option; (2) the bilingual card on a mock listing; (3) catchment-confidence and orientation rows with source dates; (4) a "questions for the agent" row that deep-links back. Deliberately not built: full-site translation, WeChat API integration, human translation review.

**Uncertainty and edge cases:** machine-translated fee and legal terms → flagged "machine-translated — confirm with agent"; catchment unverified → the confidence row names its source and date; orientation inferred from the exposure field → labelled "inferred"; Simplified vs Traditional choice respected; any missing field → the row is omitted, never fabricated.

**Data needed:** all listing fields already exist; translation is generative; the attribution link is standard.

**Self-score:** AI 5 · Depth 5 · Judge 4 · Scope 5 · Unc 4 · (a) 4 · (b) 5 · (c) 5 · (d) 4 · (e) 4 · (f) 5 — **50/55**.

**Biggest risk:** translation quality on legal terms; the flag-and-confirm pattern mitigates it, and a human-reviewed glossary is v2.

---

## My top 3

**1. The Crossover (53/55).** The simplest, most demo-able idea in my set, and December 2026 is the exact moment it becomes true: condo prices down 7.4% while rents hold strong means a renter's monthly payment genuinely approaches the cost of owning the same unit. It treats HouseSigma's most neglected user — the renter — as the top of the buyer funnel, and the second-order effect is a brand-new buyer-lead pool from traffic the platform already has and monetizes least.

**2. The Move-Up Mirror (50/55).** Born directly from the signed-in finding that past listings keep disagreeing room tables: the most honest possible calibration for "will my life fit" is the home the user already lives in, and HouseSigma holds both room tables. It serves the exact customer the 1% bundle fee was designed for, and its disagreement ledger turns a data-quality embarrassment into a trust feature — "measure this at the viewing" is the uncertainty criterion made visible.

**3. The No Button (51/55).** The cheapest build with the cleanest second-order effect: HouseSigma already collects "not interested" marks and throws the signal away, while the industry's feedback loop is broken (buyer agents never return showing feedback). One tap turns a dead UI gesture into the seller's first real pricing evidence — and gives the listing agent a data-backed price conversation, which is where deals and listings are won.

## 90-second demo script — The Crossover

**0:00–0:10 — Setup.** Screen: a mock King West lease listing, 1-bed, $2,650/month (labelled "mock data"). Narrator: "Two million users come to HouseSigma for data. The renter is the one user the brokerage spends the least on — same three-field form, worst reviews. Watch what this page is hiding."

**0:10–0:25 — The reveal.** Scroll past the photo grid. Between Key Facts and the Schedule Viewing form sits a new module: **The Crossover — "What if you owned this unit?"** Two big numbers side by side: *Rent $2,650/mo* vs *Own $2,410/mo* (mortgage at a labelled mock 4.5%, 10% down on the building's last firm 1-bed sale at $585K, plus $520 fee and tax). Line beneath: "Your rent is 110% of the cost of owning this unit."

**0:25–0:45 — The user takes control.** Click the assumptions drawer: down-payment slider (5% → 20%), rate stress toggle (+1%), horizon (3/5/7 years). Every number recomputes live; nothing hides. Narrator: "Every assumption is yours to break."

**0:45–1:05 — The aha.** The crossover chart: two cumulative cost lines diverge, the own-line bends under the rent-line at **month 31**, and the area after the crossing floods green — equity. Narrator: "Month 31 is when your rent stops being someone else's mortgage."

**1:05–1:20 — The honesty pass.** Toggle to a second mock unit: its fee is missing, so the module says "fee unknown — using building median, unverified" and the crossover month renders as a fuzzy band, not a point. Third unit: no comparable sale in the building — the module refuses outright: "We can't price this one honestly. Ask us." Narrator: "When it doesn't know, it says so."

**1:20–1:30 — The second-order kicker.** Below the chart: "3 units like this for sale now" — three sale listings with their own crossover math. Narrator: "Every click on this rail is a buyer lead, harvested from rental traffic that today converts at zero. That's the prototype: one module, one neglected user, one new funnel."

## Screen sketch — The Crossover on the lease listing page

Placement: HouseSigma's existing lease listing page, inserted between the Key Facts block and the sticky Schedule Viewing sidebar (both observed surfaces, dossier §5). Desktop web, signed-out state.

```
┌──────────────────────────────────────────────────────────────────┐
│ 521-170 Sumach St · For Lease $2,650/mo          [Watch] [Share] │
│ ┌──────────── photo grid ────────────┐  ┌──────────────────────┐ │
│ │                                    │  │ SCHEDULE VIEWING     │ │
│ │         photos / virtual tour      │  │ name / phone / email │ │
│ │                                    │  │ [Tour with agent]    │ │
│ └────────────────────────────────────┘  └──────────────────────┘ │
│ Key Facts: 1+1 bed · 1 bath · 600-699 ft² · Exposure: West       │
│──────────────────────────────────────────────────────────────────│
│ ╔══ THE CROSSOVER ═══════════════ what if you owned this unit? ═╗│
│ ║                                                              ║│
│ ║   RENT IT              vs              OWN IT                ║│
│ ║   $2,650/mo                       $2,410/mo  ⓘ assumptions   ║│
│ ║                                 (last firm sale in building: ║│
│ ║                                  $585K · 10% down · 4.5%)    ║│
│ ║                                                              ║│
│ ║   Your rent is 110% of the cost of owning this unit.         ║│
│ ║                                                              ║│
│ ║   $/mo cumulative                                            ║│
│ ║    │╲  renting ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─                    ║│
│ ║    │ ╲╲                                                     ║│
│ ║    │  ╲╲___ owning                                          ║│
│ ║    │      ╲________▓▓▓▓▓▓▓▓▓▓▓ (equity, green)               ║│
│ ║    └──────────────┬────────────────────────► months          ║│
│ ║              month 31: crossover                             ║│
│ ║                                                              ║│
│ ║  [ assumptions ▾: down 10% | rate 4.5% (+1% stress) | 5 yrs ]║│
│ ║  ⚠ fee: building median, unverified · comp: unit 521 vs 618  ║│
│ ║                                                              ║│
│ ║  3 units like this for sale now →  [card] [card] [card]      ║│
│ ╚══════════════════════════════════════════════════════════════╝│
│ Listing History · Estimates · Comparables · Community  (existing)│
└──────────────────────────────────────────────────────────────────┘
```

Key components: (1) the two-number hero with an assumptions ⓘ that opens the editable drawer; (2) the crossover chart with the green equity fill — the visual core, pure SVG on mock data; (3) the uncertainty strip (fee provenance, comp identity) always visible, never in a tooltip; (4) the for-sale rail that converts the insight into a buyer lead; (5) the three honesty states (computed / fuzzy band / refusal) that the demo toggles between.

---

*Lab D complete. Pulled `cursor/grok-top-3-ideas-bd92` before and during work; the two late round-1 reports (site teardown, English user-voice sweep) had not landed as of the last pull. The signed-in room-table finding landed mid-round and became concept 8.*
