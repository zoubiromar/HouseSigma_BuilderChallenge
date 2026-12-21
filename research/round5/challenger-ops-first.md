# Operations-first challenger: Room Truth, Measure Once

**Pick: Room Truth, Measure Once (B), 69% ranked / 80% mechanical.** Use the canvas to point to a question an agent can answer before a visit. If HouseSigma has already checked that exact wall and can share the result, the agent can use it in a human reply without another trip or measurement. If not, the question stays open. This targets an avoidable wait on an answerable request; it cannot staff the rental desk.

**Reading key.** External evidence below was read in round 1 on **17 Dec 2026 (Toronto)**; publication dates are noted where known. I used the repository notes, without opening a signed-in session or making any requests. The [AI Builder, Operations posting](https://team.housesigma.com/job_posting/ai-builder-operations/) names lead assignment and turnaround and reports to the Senior Director of Sales ([brokerage research](../round1/agent-and-brokerage.md#24-job-postings-what-the-hiring-side-says-it-cares-about)). The [verdict](../round3/judge-verdict-1.md#63-winner-and-runner-up) ranks Room Truth 66% and Viewing Relay 61%. These are panel judgments, not observed probabilities. All demonstration requests, permissions and agent actions are local, synthetic fixtures.

## 1. Room Truth, Measure Once · B — upgrade

**Pitch.** Point to the wall that decides whether you need a visit; let your HouseSigma agent answer from a measurement they've already cleared to share.

**Moment.** Mock Toronto condo, **Rooms → To scale → Schedule Viewing**. Start a production pilot on HouseSigma-listed condos, where the brokerage can ask its own listing team whether a recorded measurement is reusable.

**Evidence.** The [806 listing](https://housesigma.com/on/toronto-real-estate/806-90-stadium-rd/home/dXawjy4l6JmyrR18/?id_listing=5VXv3l5a5dVYj2q8) and [mini-audit](../round1/coordinator-signed-in-findings.md#1-what-the-signed-in-product-does-today) show overlapping room rows and a 5.23 m vs 4.91 m living-room side across the 2026 sale and 2020 lease. Not a prevalence estimate. The [App Store, 15 Apr 2026](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=1255490256/sortby=mostrecent/json) and [user-voice sweep](../round1/english-user-voice.md#1-pains-and-delights-ranked) establish silence, not its cause.

**Exists / already thought of?** The [visitor teardown](../round1/housesigma-teardown.md#4-the-room-visualizer) documents text Rooms and photo restyling; [Matterport](https://matterport.com/features/property-intelligence) offers measurements from scans ([global research](../round1/global-competitors.md)). **Inference:** publishing measurements invites stale answers and accuracy complaints. Keep this one private, dated and tied to the exact listing, version and wall. The [finalist](../round4/finalist-room-truth.md#5-prototype-spec) measures after handoff or eventually publishes to listing history; this upgrade uses an existing answer before a visit, or withholds it. No second product.

**Who gains / wow.** First click: overlapping rows become one tile and the disputed side becomes a hatched ruler. One tap turns that marked side into the agent's question. The renter can decide whether to visit after a useful reply; the agent checks the source rather than measuring twice. Ops tests **requests without a useful human reply** at a fixed internal observation point.

**Four-hour prototype.** Reveal band → attach one optional marked side → agent uses an approved measurement in a mock reply → buyer sees a dated tick; ops inspects that same check. Replace free drag/rotate, the slider, the furniture tray and the measurement editor with one fixed arrangement and one reply action. No gallery, forms, live model, drawing of doors or request tracker.

**Unknowns on screen.** Different room match → *Can't match these rooms*; no usable current rows → *Nothing to draw*; stale revision or unapproved source → *No current measurement we can share*; couldn't check → *Still open*. No empty state blocks the usual viewing path.

**Data / biggest risk.** Rooms and listing identifiers are observed; pre-existing wall measurements, permission to reuse and an existing reply surface that can carry them are unverified. If old answers are rare or agents must create a second record, the saved work disappears.

**Build and pilot checks.** Spend 40 min on fixtures and a saved AI run matching room names, 65 on SVG and the optional check, 65 on the three projections of one record, and 70 on tests and rehearsal. The model may suggest a room pair or abstain; code checks units and the arithmetic. No model can approve a source or send a reply. The handoff can be one line in the existing request and reply. The desk sees *Needs a measurement*, *Answer available—not sent*, or *Human reply sent* on that check; no new consumer status page or ops inbox. Use only a note cleared to share for the same unit, listing revision, room and physically identified side. A side on a sketch doesn't establish which actual wall was measured. If the note just says *living room width*, leave it unresolved. The source survives a second request; the first client's identity, furniture and threshold do not travel with it. Count only delivered human replies with an answer or a specific next action the renter can use; no receipt, generic holding message or unconfirmed appointment counts.

**Head-to-head.** For: Room Truth keeps the best visual, but the Sales Director sees the input to a useful first reply by 0:20. A dated tick in a human reply can change the consumer's choice, and a single cleared measurement can do that again. Against: the original still helps whenever the table is usable even if no one has measured anything. Pre-visit reuse may apply to very few requests, especially leases. This is not a general cure for ghosting. Before implementing production reuse, have the desk audit comparable existing requests for shareable, current answers. In a listing-group pilot against Room Truth without reuse, score all accepted requests on the same internal horizon, including unresolved ones. Guard against lower request rates per eligible visitor, fewer confirmed showings per request, or more combined staff handling minutes. No invented baseline.

## 2. Either Door · A — replacement

**Pitch.** Want to see either of two rentals, but don't need both? Give HouseSigma one request with a backup you choose.

**Moment.** **Schedule Viewing** on a Toronto lease; optionally clip one other rental from **Watched Properties** onto the request. The usual one-home path stays.

**Evidence.** A couple reported multiple unanswered rental requests ([App Store, 15 Apr 2026](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=1255490256/sortby=mostrecent/json)); HouseSigma says its brokerage assigns an agent ([Play reply, 28 Jul 2025](https://play.google.com/store/apps/details?id=com.housesigma.android&hl=en_CA), both in [user voice](../round1/english-user-voice.md#1-pains-and-delights-ranked)). **Inference:** some separate requests are substitutes, not a wish to see every home. The complaint doesn't establish how often that's true or how the desk currently handles them.

**Exists / already thought of?** The [Sumach lease rail](https://housesigma.com/on/toronto-real-estate/521-170-sumach-st/home/VaD6p780OOn7wRQr/?id_listing=xLkv3V1Oxj67DBNr) starts with one listing ([brokerage teardown](../round1/agent-and-brokerage.md#21-what-the-agent-and-brokerage-surfaces-show-today)); [Redfin](https://support.redfin.com/hc/en-us/articles/360001432232-Scheduling-a-Tour) adds homes to a tour ([brokerage research](../round1/agent-and-brokerage.md#28-competitors-where-consumer-and-agent-work-together)). **Inference:** multi-stop touring likely lost to scheduling complexity. This is neither a tour bundle nor Viewing Relay's availability ticket. One current action and one explicit backup change the unit of work before routing.

**Who gains / wow.** Two listing cards clip into one hinge: **Try first** and **Only if the first isn't available**. Jam it with an unverified update: the backup cannot swing into action. Customers don't have to chase two cases; the agent has one outreach decision; ops measures **handling minutes per eligible renter**, not per now-bundled ticket.

**Four-hour prototype.** Open rail → clip backup → preview one mock request → replay unverified then exact-listing confirmation → flip the same record across renter, agent and desk. SVG/CSS hinge; no calendar, itinerary, agent selection or real contact.

**Unknowns on screen.** No backup → *One home*; silence → *First home not confirmed; backup not requested*; note about a different unit or a relist → *Doesn't confirm this home*; separate request already open → *Already requested separately*, no auto-merge. The backup never implies a confirmed visit.

**Data / biggest risk.** Listing IDs, saved selections and the renter's explicit choice; production needs a reliable case record and exact-listing evidence. A sequential backup may waste time if both homes are fast-moving, or the desk may already consolidate same-renter work.

**Build and pilot checks.** Spend 40 min on fixtures, 65 on the hinge and keyboard equivalent, 65 on the reducer/lenses and 70 on tests and rehearsal. Use AI to generate adversarial fixtures (relist, duplicate click, wrong unit, unknown outcome); don't let it infer intent or act on a listing. Only a verified unavailable outcome for the exact first listing enables the agent to act on the backup under the same request ID. The update doesn't send outreach by itself. A renter who wants both or wants them pursued in parallel can use the existing path; choosing no backup never changes priority. Test by renter, not ticket: compare net staff minutes across all contacted homes for eligible renters, with no-reply share and at least one confirmed viewing per renter as guardrails. Don't count fewer IDs as time saved.

**Head-to-head.** For: a gesture takes real work out of the lead desk if the choices really are substitutes. The stuck hinge shows a consequential unknown without a calendar or wait-time promise. Against: Room Truth has the documented historical data and doesn't ask renters to accept a sequential tradeoff. Either Door loses if rental silence is mainly low coverage, the existing desk already handles these requests together, or renters genuinely want to see both. It changes what someone has asked for; that is the rationale for dropping the judge's CEO-surface penalty on Relay, not a shinier receipt.

## Scorecards

| Criterion | Room Truth, judge | Measure Once | Either Door |
|---|---:|---|---|
| O1 AI fluency | 4 | 4 — replay an uncertain room match; lock the arithmetic | 3 — build and test with AI; consent and routing stay rules-based |
| O2 Product depth | 5 | 5 — Rooms, listing history and permission-gated reuse at the viewing rail | 4 — Watch, relists and the distinction between HouseSigma and the listing side; internal routing unseen |
| O3 Judgment | 4 | 4 — concrete reply payoff, narrow eligible segment | 4 — directly addresses rental handling, but substitute demand is unproven |
| O4 Scope discipline | 5 | 5 — one marked side and one reply, replacing controls | 5 — one request, one backup, no scheduling |
| O5 Uncertainty | 5 | 5 — disagreement opens the demo; an ambiguous source cannot settle it | 5 — evidence, not silence, moves the hinge |
| C1 Already considered | 3 | 3 — room fit cluster; reusable reply is the new job | 3 — viewing cluster; no other calendar and no tour to plan |
| C2 Easier lives | 4 | 4 — may avoid a trip or another measure; depends on evidence coverage | 4 — may replace an extra work item; sequential handling has a cost |
| C3 Existing surface | 5 | 5 — existing Rooms and Schedule Viewing | 5 — Schedule Viewing, using Watch |
| C4 Brokerage appeal | 4 | 5 — reply from an approved answer, and count unresolved requests without a new desk | 5 — fewer independent actions, measured per renter |
| C5 Visual wow | 4 | 4 — hatch to attributed tick; narrower canvas | 5 — the user's hinge is the request, not decoration |
| C6 Builder, not realtor | 5 | 5 — one evidence-to-answer interaction | 5 — buildable choice with guardrails, no negotiation |
| **Total** | **48/55** | **49/55** | **48/55** |

Using linear interpolation between the [calibration §2](../round3/judge-calibration.md#22-win-probability-0100) anchors: **Measure Once** mean 4.45 → ~69%; **Either Door** 4.36 → ~66%. Each earns +10 for the unknown as the best demo moment, +5 for the same case across client, agent and ops, and +5 for extending the existing surfaces named by the judge without duplicating them. No listed subtraction on current evidence; neither requires a hard-fail cap. **69 + 10 + 5 + 5 = 89 → 80% mechanical** for Measure Once; **66 + 10 + 5 + 5 = 86 → 80% mechanical** for Either Door. The judge ranked Room Truth 14 points below its cap for herding/example risk and Relay 12 below its mechanical score for tracker risk. I retain most of that discretion: **80 − 11 = 69%** for Measure Once (the new payoff is a usable human reply, but the canvas is still the prompt's example), **80 − 12 = 68%** for Either Door (same handoff-cluster skepticism as Relay; optional backup useful only for some renters). These discounts are judgments, not rubric adjustments. Keep Room Truth's full discount and Measure Once ties it. Apply Relay's −10 CEO-surface penalty to Either Door and it falls to 64% after the discount. If the existing workflow already does the work, drop C1 to 2 and apply −20; don't pitch a reskin.

## Kill-shot check — calibration §4

| Flag | Measure Once | Either Door |
|---|---|---|
| 1. Data we don't have | Use eligible room rows and one explicitly synthetic approved note. No inferred wall positions, floor plans, hidden records or exact floor area. | Saved choices and exact listing IDs; no seller or agent calendar, bookable slot, or invented availability. |
| 2. Over-scope | Fixed arrangement, one check, mock reply. No drag engine, gallery, status system or data integration. | A hinge and one record. No maps, calendar sync, messaging or assignment system. |
| 3. Shipped duplicate | Doesn't restyle photos or relaunch Room Truth unchanged: reply from a specific reusable measurement is the new action. | Watch is a source, not a product; does not repeat a shortlist, multi-stop tour or time preference. |
| 4. Brokerage conflict | Featured stays put; measured answer by HouseSigma, no public listing grade. | Both choices stay with HouseSigma; no competing agents, listing demotion or price advice. |
| 5. Dark patterns | Optional, visible sharing; no contacts captured, forced chat or clock. | No mandatory fields, status clock, false scarcity, hidden lead score or fallback triggered by silence. |
| 6. Licence talk | Check a measurement, not habitability, legal status or offer terms. | Try this home, then the backup if needed. No screening or representation advice. |
| 7. Hidden uncertainty | Open on conflicting rows; stale or ambiguous proof never turns into a tick. | Backup physically can't become active on silence or unverified evidence. |
| 8. Another AI chat | AI proposes a match; the canvas and human evidence do the work. | No runtime AI or text summary; AI helps build and test. |
| 9. Staging / fake scale | Only sourced rectangular tiles; no drawing on photos, detector or absolute fit verdict. | No photo modification or scale claim. |
| 10. Internal-only | The buyer points at a side and sees a source-labelled answer; ops reads the same check. | The renter makes the hinge in the existing rail; agent and desk inherit it. |
| 11. Anecdote as market size | Mini-audit supports fixtures, not a rate. Measure actual reply and reuse coverage. | Reviews establish silence, not duplicate workload or substitute intent. |
| 12. Fengshui | None. | None. |
| 13. Invented numbers | Source the room values; label arrangement and result as mock. No agent-time promise. | Fictional cases only; no claimed lead volumes, replies or time saved. |

## 90-second demo — Measure Once

Keep the listing shell. Left: one Room tile with a hatched band and a single threshold mark. Right: the existing **Schedule Viewing** rail, with one optional marked-side question. The demo role control swaps the rail's projection, not the underlying request. Show **Mock demo** throughout.

| Demo time | Click and narration |
|---|---|
| 0:00–0:12 | **To scale** on an 806-shaped mock. The identical living/kitchen rows fold into one tile labelled *Likely the same space*. The dated 4.91 m and 5.23 m records leave a hatched gap. “Our things need the room to be this wide. The records disagree.” |
| 0:12–0:20 | **Attach this question**. The mark appears in the existing viewing rail. “Instead of asking an agent to start from a blank request, I can point at the one side I need checked. Skipping this doesn't block a viewing.” |
| 0:20–0:40 | **Agent** on the demo toggle. Show *Can't match note to this side* for a generic room-width note. Flip to the approved mock note that identifies the exact side on this version. “An old number isn't an answer. This note identifies the side and is cleared to share.” |
| 0:40–0:57 | **Replay human reply** and return to **Client**. A dated point appears over the band. The demo's fixed arrangement needs 5.05 m (3.10 + 1.25 + 0.70 m, all mock); the note shows a synthetic 5.08 m. “That side clears my mark. I'd still want to visit to check the doors. Nothing's booked.” |
| 0:57–1:12 | **Desk** → load a second mock request for that same side. Same approved source, no other customer's details. Then load a conflicting revision: *No current measurement we can share.* “One answer can help twice. Change the listing and we won't silently reuse it.” |
| 1:12–1:30 | Switch to a **mock lease without current room rows**: no drawing, optional *Ask for room size*, usual viewing action remains. “We won't make a renter do homework to get a reply. Test whether more requests get a useful human answer without costing the desk more time. If the real blocker is staffing, this won't fix it.” |
