# Refinement brief (round 4)

You are turning one finalist into a build-ready package that the candidate could take straight into a four-hour build. A judge is scoring the concept pool in parallel; I will forward its critique of your finalist when it lands. When it arrives, apply every instruction it gives.

## Read first

1. `research/00-brief.md`, `research/01-dossier.md`, `research/round1/*.md` (especially `coordinator-signed-in-findings.md`, `english-user-voice.md`, `agent-and-brokerage.md`, `housesigma-teardown.md`).
2. `research/round3/judge-calibration.md` — how the panel judge thinks. Treat its red flags as hard constraints.
3. The concept files named in your prompt (`research/round2/*.md`).
4. Pull `cursor/grok-top-3-ideas-bd92` before you start and again before you finish; `research/round3/judge-verdict-1.md` may land while you work.

## Deliverable: `research/round4/<your-slug>.md`

1. **Name and one-line pitch.** Six words or fewer for the name. Plain language.
2. **How you addressed the judge** (once its critique arrives): one line per instruction.
3. **Problem ticket** (the AI Builder posting lists a problem ticket as a deliverable): title; problem statement; who is affected and when; evidence table (claim, source link, date read); what exists today on HouseSigma and at competitors; impact with explicit assumptions and no invented volumes; one primary metric and two guardrail metrics; non-goals; risks; open questions only HouseSigma can answer.
4. **Product note**: exactly two paragraphs, 220 words or fewer in total. The single biggest problem it solves and how big the impact is.
5. **Prototype spec**: where it lives on the existing HouseSigma page (name the surface); 3–5 screens or states with components and interactions; every uncertainty and edge-case state and exactly what the UI shows; the client, agent and ops view of the same record if relevant; mock data as a JSON schema plus 2–3 sample records modelled on real public listing patterns (label them mock; reuse the 806 and 532 - 90 Stadium Rd patterns from the coordinator findings where useful); what is deliberately not built; v2.
6. **90-second demo script**: the first click must reveal an unknown or an edge case; say what is on screen at each beat.
7. **Four-hour build plan with AI tools**: stack, sequence, time boxes, how AI is used at each step (generation, fixtures, edge-case tests, copy), and what gets cut if the clock runs short.
8. **Panel Q&A**: the 10 hardest questions the CEO, the Senior Director of Sales, the Director of Product, the Senior Director of Engineering and an ops admin would ask, with crisp answers.
9. **Self-assessment**: the 11 criteria (1–5 each) plus a win probability, and the single biggest remaining risk.

## Rules

Cite links with dates for factual claims; label inferences; quotes under 15 words; no sign-ins or forms anywhere; no invented numbers (assumptions shown). Do not fake data HouseSigma can't have (dossier §7). Keep it one afternoon's scope.

Commit only your file: `git add research/round4/<slug>.md && git commit -m "docs(research): add round-4 package for <name>" && git pull --rebase origin cursor/grok-top-3-ideas-bd92 && git push origin HEAD:cursor/grok-top-3-ideas-bd92`. No pull request. Then reply with a short summary. Aim to finish in about 25 minutes.
