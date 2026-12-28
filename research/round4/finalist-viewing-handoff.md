# Viewing Relay

**Pitch:** See who has your viewing request, and pass along when you can go without mistaking it for a booking.

## How I addressed the judge

Finalist-specific critique not yet received. The [calibration memo](../round3/judge-calibration.md) informed the cut: one listing, one optional readiness signal, one shared record, no countdown and no booking.

## Problem ticket

**Title:** Make the first rental-viewing handoff visible and actionable.

**Problem:** A renter sends a request for one listing and cannot reliably tell who received it, whether anyone has picked it up, or whether a viewing is being arranged. Public research established what the entry point captures, not what the current post-submit screen or internal queue actually does. **Hypothesis:** Carrying one explicit availability preference on an owner-stamped receipt can eliminate a routine scheduling question and make unresolved requests easier to triage, without adding a required step.

**Who and when:** Start with Toronto condo renters requesting one active listing through HouseSigma's brokerage. The moment starts at receipt, before a human has arranged a visit. The HouseSigma agent needs enough to take a first useful action; an ops admin needs to tell an unassigned request from one where an agent has actually contacted the listing side.

| Claim | Source | Date read in round 1 (Toronto) |
|---|---|---|
| In the sale and lease pages sampled, the sidebar asks for name, phone and email and pre-fills a listing message. It does not collect viewing availability. | [Sumach lease](https://housesigma.com/on/toronto-real-estate/521-170-sumach-st/home/VaD6p780OOn7wRQr/?id_listing=xLkv3V1Oxj67DBNr), [brokerage teardown §2.1](../round1/agent-and-brokerage.md#21-what-the-agent-and-brokerage-surfaces-show-today) | 17 Dec 2026 |
| Silent viewing requests or assigned agents were the top HouseSigma-specific complaint in the 2025–26 sweep: nine mentions, mostly renters. One App Store reviewer reported several unanswered requests and at least four missed rentals. The sample is not a failure rate; the losses are self-reported. | [English user voice, Pain 1](../round1/english-user-voice.md#1-pains-and-delights-ranked), [App Store review feed, 15 Apr 2026 review](https://itunes.apple.com/ca/rss/customerreviews/page=1/id=1255490256/sortby=mostrecent/json) | 17 Dec 2026 |
| HouseSigma says requests go to its brokerage team to assign a HouseSigma agent. A renter in the June 2025 thread did not know the entry point reached that brokerage rather than the listing agent. | [Google Play, 28 Jul 2025 developer reply](https://play.google.com/store/apps/details?id=com.housesigma.android&hl=en_CA), [25 Jun 2025 renter thread](https://www.reddit.com/r/TorontoRealEstate/comments/1ljxe2r/looking_to_rent_1_bedroom_around_king_west_nobody/) (read via search excerpt) | 17 Dec 2026 |
| HouseSigma already offers a reassignment path; an October 2026 reviewer reported that even a switch request sat unanswered. | [Brokerage complaint page](https://housesigma.com/blog-en/faq/contact-us/complain-about-brokerage-services/), [iOS version history, 9 Jan 2026](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256), [English user voice, Pain 1](../round1/english-user-voice.md#1-pains-and-delights-ranked) | 17 Dec 2026 |
| The role reports to Sales, names lead assignment and turnaround as operational work, and asks for a problem ticket and working prototype before an Operations and Engineering panel. | [AI Builder, Operations posting](https://team.housesigma.com/job_posting/ai-builder-operations/), [brokerage research §2.4](../round1/agent-and-brokerage.md#24-job-postings-what-the-hiring-side-says-it-cares-about) | 17 Dec 2026 |

**Existing alternatives:** The current HouseSigma entry is **Listing Overview → Schedule Viewing / Tour with HouseSigma Agent**; the [signed-out teardown](../round1/housesigma-teardown.md#2-listing-page-anatomy-per-listing-type) and [coordinator's listing notes](../round1/coordinator-signed-in-findings.md#1-what-the-signed-in-product-does-today) document the sticky right rail (17 Dec 2026). [Dibz](https://dibz.ca/about/) advertises proposing up to three showing times, [Redfin](https://support.redfin.com/hc/en-us/articles/360001432232-Scheduling-a-Tour) shows scheduling options in its tour flow, and [REALTOR.ca release notes](https://www.apkmirror.com/apk/canadian-real-estate-association/realtor-ca-real-estate-homes/realtor-ca-real-estate-homes-4-2603-release/realtor-ca-real-estate-homes-4-2603-android-apk-download/) describe an updated contact/showing confirmation (all read 17 Dec 2026 in [round-1 competitor](../round1/canadian-competitors.md#1-competitor-findings) and [brokerage research](../round1/agent-and-brokerage.md#28-competitors-where-consumer-and-agent-work-together)). The distinction is what happens *after* receipt: one visible owner and a useful piece of context that survives the handoff, even with no bookable time.

**Impact and assumptions:** A receipt can explain silence; it cannot create rental-agent capacity or compel another brokerage to answer. In the subset where the renter shares a still-useful window and the agent would otherwise ask for it, the first exchange can start with coordination instead of collecting availability. The desk can start with the actual next action if ownership and outbound events are reliable. No public request volume or baseline is available. To size the time gain, use actual eligible requests × measured net handling-minute difference per accepted request, including the cost of recording updates and handling requests that never resolve.

**Primary metric:** Share of unique accepted requests with **no substantive human response delivered** by a fixed internal observation point. Before a pilot, choose the observation point from baseline data and measure it identically in treatment and holdout; it is not shown to users. A human response must convey a useful next action or a verified outcome to the renter. Auto-receipts, assignments, generic waiting copy and outreach logged only to the listing side don't count.

**Two guardrails:** (1) Confirmed-showing share per unique accepted request, counting only appointments verified in the existing workflow, not selected preferences. (2) Combined agent and ops handling minutes per unique accepted request, including unresolved cases and any duplicate work. Use the same observation horizon for both groups; compare comparable staffing, channels and listing types, and group repeat taps on one request. Start with one desk and a matched holdout with comparable coverage; account for requests handled by the same staff rather than treating them as independent.

**Non-goals:** Agent allocation rules, reassignment, rental qualification, replacing existing contact or representation checks, securing a reply by a deadline, booking anything, or claiming the listing is available because it is marked active. No alternate homes, open-house routes or follow-up after the tour.

**Risks and mitigations:**
- A visual time band can look bookable. Keep it on the renter’s side, label it **When I can go**, and keep **No viewing time confirmed** in a separate empty cut-out. Test whether a first-time user knows not to go; do not ship if they think the visit is booked.
- An extra agent update or new queue could cost more than it saves. In a pilot, use evidence from work agents already do; measure incremental minutes. If an event isn't available, leave the state unknown.
- Optional detail must not become a lead score. Empty preferences don't affect priority or eligibility. Send only the selected band to authorized HouseSigma staff. Don't collect income, household details, documents, chat history or private notes.
- **Inference:** HouseSigma may already track some or all of these states internally or in a signed-in receipt. If the receipt already makes ownership clear, prove the optional handoff saves work before shipping anything; a prettier tracker alone isn't worth building.

**Open questions only HouseSigma can answer:**
1. What does the renter see after a real request and when they return? Is there already a stable receipt ID tied to a listing version and permissioned client relationship?
2. Which current routing events mean “accepted” versus “assigned”? Can the desk see a logged outreach event and distinguish it from a human response delivered to the renter?
3. What share of Toronto rental silence is unowned, waiting on the listing side, or off-platform contact not reflected in the system? What does a first request actually cost staff to handle?
4. Who owns an unassigned or stale request under current policy, including after hours? Where can this surface without adding a second inbox or changing assignment rules?

## Product note

The worst HouseSigma-specific problem in the [2025–26 user-voice sweep](../round1/english-user-voice.md#1-pains-and-delights-ranked) was a viewing request going quiet, especially for renters (read 17 Dec 2026, Toronto). Viewing Relay sits at the existing Schedule Viewing handoff. The renter sees whether the request is with the HouseSigma desk or a HouseSigma agent, and can snap one availability tile onto the receipt. The tile is theirs to share; it never becomes a showing time. The agent gets that same tile on the same request, without asking for it again.

The gain is one less round of coordination where the tile answers the first scheduling question, and a way for ops to distinguish a request nobody has picked up from one already being checked. The public reports show why the problem matters, not how common it is. In a Toronto rental pilot, I'd measure the share of requests that get no substantive human response, alongside staff handling time and confirmed showings. If the desk doesn't have capacity or can't record where the request really is, the receipt should say what is unknown; it can't fix that bottleneck by looking busy.

## Prototype spec

**One moment:** A renter returns from clicking **Schedule Viewing** on an active Toronto condo lease. On the recreated HouseSigma desktop listing, the sticky right rail unfolds into the same receipt that replaces the acknowledgement after successful intake; on a narrow screen it unfolds below the listing header. In the demo the button loads an already accepted mock request, so there is no sign-in, contact collection, form or real submission anywhere. Keep **Open viewing request** on the same mock listing after the receipt is closed. No listing-flow redesign.

**Visual core:** A single perforated ticket sits on a short rail with stops **HouseSigma desk** and **HouseSigma agent**. A separate die-cut space says **Viewing time: not confirmed** and always stays empty in this prototype. Drag a striped **When I can go** tile from a personal time ribbon into the ticket's **Share with HouseSigma** notch (equivalent labelled tap/keyboard control). It snaps into the paper, never into the showing cut-out. On an observed assignment the ticket slides to the agent with the tile still visibly attached. Observed outreach draws a dotted line beyond the agent to **Listing side asked**; the ticket does not travel there and the empty cut-out does not fill. The agent still owns the request. No scale on the relay rail, progress percentage, countdown or coloured availability grid. Motion is brief and optional; text, edge shapes and hatching distinguish the states without colour. Use one local CSS ticket and an SVG rail, with a persistent accessible status label.

```text
  HOUSESIGMA DESK ━━━━━━━━━━━ HOUSESIGMA AGENT ········ LISTING SIDE ASKED
                              ╭─ Ticket VR-A ───────────────────╮
  When I can go ── snap ──────▶ ▧ Sat afternoon · My preference  │
                              ╰──────────────────────────────────╯

  ╭  EMPTY CUT-OUT: VIEWING TIME NOT CONFIRMED  ╮
```

**Five interactions, one receipt:** The only renter interactions in the demo are opening the receipt and optionally sharing the tile. The remaining buttons are mock event controls or alternate lenses, not consumer functionality.

| Interaction / on-screen state | Components and result |
|---|---|
| 1. Click **Schedule Viewing** | Receipt unfolds at **HouseSigma desk**. Copy: **“Received by HouseSigma. No agent assigned yet.”** The vacant viewing cut-out reads **“Viewing time: not confirmed.”** Subtext: **“This goes to the HouseSigma brokerage, not the listing agent.”** |
| 2. Snap one tile onto the ticket | Below it, the **When I can go (optional)** ribbon offers two example Toronto dayparts for the mock renter. Pick either by drag or button; the attached tile reads **“Your preference · Not a booking.”** The replacement tile, if selected, replaces the existing preference on the same receipt, not the request. Skip and the same request still proceeds. |
| 3. Replay an assignment | **Simulate agent assignment** on the labelled demo bar. The same ticket, ID and tile slide to the **HouseSigma agent** stop. Copy: **“A HouseSigma agent has your request. Viewing time: not confirmed.”** Being assigned does not mean the agent has contacted anyone. |
| 4. Switch **Renter / Agent / Ops** | Ticket and ID stay pinned. Renter sees whose move it is. Agent sees the listing, shared preference or “not provided,” and **Next: check viewing availability**. Ops sees the recorded owner, receipt and last-event stamps, and next action: **Route to a HouseSigma agent** when unassigned, otherwise **Agent to check availability** or **Agent to follow up with listing side**, as evidenced. Read-only ops lens on this case; no new queue or reassignment button. |
| 5. Replay an agent's recorded outreach | In Agent lens, click **Play recorded outreach (demo)**. Dotted branch appears: **“Your HouseSigma agent contacted the listing side. No viewing time confirmed.”** Renter, agent and ops all see the same evidence, rendered for their role; ops can tell where to direct a follow-up. No SMS, email, calendar event or automated nudge is sent. |

**Uncertainty is displayed on the receipt, not in a tooltip:**

| Condition | Exact UI and behaviour |
|---|---|
| Intake isn't verified, or the receipt cannot be loaded | **“We can't verify this request was received.”** No desk stamp, no ticket movement, no “try again” that submits another request. **Reload receipt** retries the read only. |
| Accepted, no recorded agent assignment (including outside hours) | **“Received by HouseSigma. No agent assigned yet.”** No named agent, reply time, or unverified explanation for the wait. |
| Assigned, no evidence of outreach | **“A HouseSigma agent has your request. We don't have a recorded update from the listing side.”** No dotted branch. If the latest record cannot be read, use the stale treatment below, not “waiting on the listing side.” |
| Recorded outreach, no confirmed visit | **“Your HouseSigma agent contacted the listing side. No viewing time confirmed.”** Do not imply the other brokerage has seen it. **“Don't go to the property until your agent confirms a time.”** |
| Preference skipped or passed | **“No preference shared”** or **“Your preferred time has passed. No viewing was booked.”** Passed tile appears struck through; agent sees **Preference expired**, not a live window; renter may pick another future tile if one is offered. No automatic change to ownership or desk priority. |
| Preference added or changed after outreach | **“You updated when you can go. This isn't a new message to the listing side.”** The agent lens marks the latest tile **“Changed since outreach”**; the old outreach remains historical evidence and is not replayed. |
| Assignment/update source missing, stale or conflicting | If intake itself is known: **“Request received. Current status unverified.”** If available, show **Last recorded update** with its Toronto timestamp as history, de-emphasize the current rail owner, and leave the showing cut-out empty. Ops sees **“Verify ownership in current workflow.”** No wait state inferred from elapsed time alone. |
| Listing confirmed unavailable for this listing ID | **“This listing is no longer available for a viewing. This request is closed.”** Archive the ticket in place, remove the share affordance, and do not carry preferences onto a relist. If current listing status is absent or conflicting, use **“Listing availability unverified”** instead; don't close merely on a stale record. |
| Reopen or double-tap | Show the existing receipt and **“This request is already on file.”** A repeated tile selection or repeated event leaves one receipt and one copy of the event. An already represented or otherwise ineligible renter stops under existing brokerage policy, outside this demo; don't generate a request or imply a relationship. |

**Shared data and boundary:** The mock stores one event stream per request. All three lenses are projections of it. Events determine the last recorded owner, preference and outreach; the UI has no independent status fields to get out of sync. The demo role switch is a presentation control, not a permission model. A production adapter would need verified intake, assignment and outreach records from the existing workflow, listing ID/version and availability status, and renter/agent/ops permissions from HouseSigma. Which events actually exist is unverified. A preference is user-authored, not inferred; an outreach event proves only that HouseSigma recorded outreach. The model contains no public appointment, availability feed or confirmation event. If dates are displayed, format in `America/Toronto` and label them Toronto time. Missing source data and repeated event IDs are tested by passing the same state reducer modified fixtures; unsupported events cannot advance the rail.

**Mock schema (JSON Schema, Draft 2020-12):**

```json
{
  "type": "object",
  "required": ["mock", "id", "listing", "events"],
  "additionalProperties": false,
  "properties": {
    "mock": { "const": true },
    "id": { "type": "string" },
    "listing": {
      "type": "object",
      "required": ["id", "label", "kind"],
      "additionalProperties": false,
      "properties": {
        "id": { "type": "string" },
        "label": { "type": "string" },
        "kind": { "const": "condo_lease" }
      }
    },
    "events": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["id", "type", "at", "source"],
        "additionalProperties": false,
        "properties": {
          "id": { "type": "string" },
          "type": {
            "enum": ["received", "preference_shared", "assigned", "outreach_logged", "listing_unavailable"]
          },
          "at": { "type": "string", "format": "date-time" },
          "source": { "enum": ["house_sigma_intake", "renter", "house_sigma_routing", "house_sigma_agent", "listing_status"] },
          "window": {
            "type": "array",
            "minItems": 2,
            "maxItems": 2,
            "items": { "type": "string", "format": "date-time" }
          }
        },
        "allOf": [
          { "if": { "properties": { "type": { "const": "received" } } }, "then": { "properties": { "source": { "const": "house_sigma_intake" } } } },
          { "if": { "properties": { "type": { "const": "preference_shared" } } }, "then": { "required": ["window"], "properties": { "source": { "const": "renter" } } }, "else": { "not": { "required": ["window"] } } },
          { "if": { "properties": { "type": { "const": "assigned" } } }, "then": { "properties": { "source": { "const": "house_sigma_routing" } } } },
          { "if": { "properties": { "type": { "const": "outreach_logged" } } }, "then": { "properties": { "source": { "const": "house_sigma_agent" } } } },
          { "if": { "properties": { "type": { "const": "listing_unavailable" } } }, "then": { "properties": { "source": { "const": "listing_status" } } } }
        ]
      }
    }
  }
}
```

**Two mock records:** Inspired by the two numbered Toronto condos in the [coordinator's 806 and 532 Stadium examples](../round1/coordinator-signed-in-findings.md#1-what-the-signed-in-product-does-today) and by the layout of the [2A Church lease](../round1/housesigma-teardown.md#c-toronto-condo-for-lease-1207---2a-church-st), all read 17 Dec 2026 (Toronto) by round-1 researchers. Addresses below are fictional labels; rental status, requests, dates and outcomes are synthetic, not claims about those homes or their owners. Start A at its first event; reveal the other events only when their demo actions run. Start B with all its events. A separate mock read result can temporarily hide events for the stale/error tests. Enforce receipt before any event, valid future band with start before end, assignment before outreach, and terminal closure for the original listing ID; ignore duplicate event IDs.

```json
[
  {
    "mock": true,
    "id": "VR-A",
    "listing": { "id": "mock-806", "label": "Suite 806 · Waterfront condo A", "kind": "condo_lease" },
    "events": [
      { "id": "A1", "type": "received", "at": "2026-12-17T19:02:00-05:00", "source": "house_sigma_intake" },
      { "id": "A2", "type": "preference_shared", "at": "2026-12-17T19:03:00-05:00", "source": "renter", "window": ["2026-12-19T13:00:00-05:00", "2026-12-19T16:00:00-05:00"] },
      { "id": "A3", "type": "assigned", "at": "2026-12-18T10:00:00-05:00", "source": "house_sigma_routing" },
      { "id": "A4", "type": "outreach_logged", "at": "2026-12-18T10:20:00-05:00", "source": "house_sigma_agent" }
    ]
  },
  {
    "mock": true,
    "id": "VR-B",
    "listing": { "id": "mock-532", "label": "Suite 532 · Waterfront condo B", "kind": "condo_lease" },
    "events": [
      { "id": "B1", "type": "received", "at": "2026-12-17T20:10:00-05:00", "source": "house_sigma_intake" },
      { "id": "B2", "type": "listing_unavailable", "at": "2026-12-18T09:10:00-05:00", "source": "listing_status" }
    ]
  }
]
```

**What I kept and what I cut:** From [Lab B's One Fact Away](../round2/lab-b-ai-builder.md#1-one-fact-away), keep one decision-changing item instead of a dossier; from [Start Where We Left Off](../round2/lab-b-ai-builder.md#8-start-where-we-left-off), keep explicit sharing and a packet that survives a change of owner. Don't add an AI question, data extraction, or agent-switch flow. From [Lab C's ribbon](../round2/lab-c-spatial-simulation.md#concept-4--space-time-tour--open-house-ribbon), borrow distinct shapes for preference and evidence; drop the map, itinerary, open-house anchors and private time halos. From [Viewing Replay](../round1/canadian-competitors.md#4-ten-four-hour-prototype-seeds), keep the idea that an open item travels with its evidence, but stop before the visit. [Brokerage seeds 1, 2 and 5](../round1/agent-and-brokerage.md#5-deliverable-3-fifteen-idea-seeds) informed the slice; cut multi-home bundling, readiness questionnaires, response promises, automatic escalation and any separate inbox. Those are different jobs or depend on facts not in evidence. No live AI at runtime: guessing intent or interpreting silence adds risk without helping this handoff.

**V2, only if the slice earns it:** With one rental desk, map real intake, assignment and outreach events into the current request workspace and use the existing return surface for the renter's receipt. Pilot only when the sources and coverage are understood. Keep the existing off-platform booking process; a later confirmation display would require an explicit, attributable appointment confirmation, never a hold on another brokerage's calendar.

## 90-second demo

| Demo time | What the panel sees |
|---|---|
| 0–12s | Mock 806 listing with the sticky **Schedule Viewing** action. First click opens the ticket on the HouseSigma desk: **No agent assigned yet**, and an unmistakably empty **Viewing time: not confirmed** cut-out. “We know where it went. We don't know when you can enter the home.” |
| 12–30s | Snap **Sat afternoon · Toronto time** from **When I can go** onto the ticket. The cut-out remains empty. “This is when I can go, not when the home is open. I could skip this.” |
| 30–50s | Play the recorded assignment. The intact ticket slides to **HouseSigma agent**. Switch to Agent: same `VR-A`, same tile, one concrete next step. “The agent can start by checking that window instead of calling just to ask when I’m free.” |
| 50–70s | Play recorded outreach. A dotted branch reaches **Listing side asked** but the ticket stays with HouseSigma. Flip Ops, then Renter. Screen shows the same event and no confirmed time; ops can distinguish “follow up” from “route to an agent.” |
| 70–90s | Via labelled demo fixture switch, show mock 532's closed ticket without an invented slot or replacement request. Return to `VR-A`'s ops lens to finish: “Count requests with no substantive human reply. If it doesn't go down without extra desk work or fewer showings, don't roll it out.” |

## Four-hour build plan with AI tools

**Stack:** Vite, React, TypeScript, CSS, one inline SVG, local fixture JSON and Vitest. One reducer plus one projection function for each role; no external calls, backend, assets requiring licenses, or live AI.

| Time box | Build and AI use |
|---|---|
| 0:00–0:30 | Sketch the one ticket and its two paths; prompt the coding assistant to scaffold the listing rail, demo harness and visual tokens. Hand-check that the first click shows the unknown on desktop and a narrow screen. |
| 0:30–1:20 | Ask AI to turn the schema into typed events, fixtures and reducer tests. Manually check the evidence transitions and add counterexamples: no assignment, no listing-side event, stale/missing record, expired preference, repeated action, withdrawn listing. Keep a fixed mock clock. |
| 1:20–2:30 | Build the ticket and ribbon with AI-generated SVG/CSS drafts. Add drop and equivalent button interactions; run touch and Tab/Enter checks. Confirm the only thing the renter controls is the striped preference tile. |
| 2:30–3:15 | Generate the three projections from the reducer and ask AI for contrasting microcopy for “received,” “assigned” and “contacted.” Hand-edit copy that implies someone has replied, a clock is running or a booking is secure. |
| 3:15–4:00 | Use AI to generate transition tests and adversarial prompts (“Where should I go at 1 pm?”). Run tests and rehearse both fixtures. Have a cold viewer explain who owns the request, whether they should travel, and what was shared. Keep the build local and record the actual AI help used for the panel. |

**If the clock runs short:** Drop decorative photo assets, spring animation and custom drag first; keep the keyboard/touch snap with CSS. Reduce source details to one inline timestamp per lens before cutting anything that proves shared state. Protect the first-click unknown, optional tile, three projections, and one explicit closed case.

## Panel Q&A

1. **CEO — Why does this matter more than a more visual listing page?** The user has already decided to act. The gap is between trusting the listing and trusting HouseSigma to do something with the request. The [user-voice sweep](../round1/english-user-voice.md#1-pains-and-delights-ranked) points to this moment (17 Dec 2026, Toronto), not its prevalence.
2. **CEO — How big is it, and what would make you stop?** The public reports don't supply a rate. Measure the baseline first. If the dominant blocker is rental capacity and the pilot changes neither substantive replies nor staff work, don't scale the UI; fix ownership or capacity.
3. **Senior Director of Sales — What changes for an agent on Tuesday?** On opening the existing request, they see when the renter actually said they could go and can ask the listing side something specific. No new qualification questions, off-platform bookings or public grading of agents.
4. **Senior Director of Sales — Doesn't a nicer tracker reward more low-intent leads?** Sharing is optional, no priority changes, and receipt-only states don't count as responses. Keep confirmed-showing share as a guardrail, not a count of taps or attachments.
5. **Director of Product — Isn't this a delivery tracker with a calendar field?** The movement and the visible gap do the work: the renter's tile travels with the record; another brokerage's permission to enter never does. If viewers can't explain that distinction after a click, simplify the interaction.
6. **Director of Product — Aren't Dibz, the agent-change screen, or SigmaAI already doing this?** Dibz proposes times; agent change is an exception path; SigmaAI is not needed to carry a user-declared preference. Check the current signed-in receipt and internal work item first. If the same record already does this, don't build a second one.
7. **Senior Director of Engineering — What data or platform work would block you?** The listing identifier is observable. A reliable relationship between intake, assignment and outreach is not publicly established. Verify joins, event semantics and permissions with engineering. Omit an unavailable stage; never infer it or use an external calendar.
8. **Senior Director of Engineering — What if two events arrive twice or out of order?** Dedupe on receipt and event ID, apply only valid source-backed transitions and never reopen the original request on a relist. When freshness or ownership can't be reconciled, render the last record as history, not active progress.
9. **Ops admin — Am I now updating a tracker and my usual workspace?** No new queue. The production bet depends on the work surface already recording usable events. Shadow an admin and measure combined staff minutes; if it requires double entry, narrow to the events already captured.
10. **Ops admin — It's after hours and no one has it. Do I have to act now?** The renter sees only “No agent assigned yet,” with no promised time. The desk sees intake and the recorded next action under its existing coverage policy. No automated reassignment or countdown creates a new obligation.

## Self-assessment

| Criterion | /5 | Reason |
|---|---:|---|
| Official: AI fluency | 4 | AI speeds up scaffolding, fixtures and edge-case tests; state logic remains deterministic. |
| Official: product depth | 4 | Exact sticky surface, clear HouseSigma/listing-side boundary, no assumptions about signed-in receipt or calendars. |
| Official: judgment | 5 | Focuses on the highest-ranked HouseSigma-specific pain in the public sweep and one plausible source of repeated work. |
| Official: scope discipline | 5 | One moment, five interactions and a single record; no tours, qualification or booking. |
| Official: uncertainty | 5 | The first render shows a verified receipt and withholds an unverified showing; the rail cannot advance without an event. |
| Candidate: low already-considered risk | 3 | HouseSigma likely considered tracking. A tile that serves both sides is the testable difference; private overlap remains possible. |
| Candidate: makes lives easier | 4 | Can remove a scheduling exchange and clarify what happened; does not solve understaffing. |
| Candidate: builds on what exists | 5 | Extends the Schedule Viewing rail where the renter already acts. |
| Candidate: panel appeal | 5 | Same consumer gesture creates agent-ready context and keeps the ops state legible. |
| Candidate: visual/interactive wow | 4 | The moving ticket and stubbornly empty cut-out tell one story without a dashboard. |
| Candidate: product builder, not realtor | 5 | The interaction is about sharing intent and showing ownership, not practising real estate. |

**49/55. Win probability: 75%, a subjective panel estimate, not a research result.** The first-click unknown and the three lenses help under the [judge's calibration](../round3/judge-calibration.md#22-win-probability-0100); the risk that this looks like a cosmetic tracker still matters. **Biggest remaining risk:** If silence is mostly lack of staffed rental coverage and the desk can't act on an owned request, the demo makes the gap legible but doesn't close it.
