# Concept lab brief (round 2)

You are one of four concept labs working in parallel. Each lab has a different creative lens (in your prompt). A separate judge agent will score every concept as the HouseSigma panel would, then send feedback.

## Read first (in this order)

1. `research/00-brief.md` — mission, rules, rubric.
2. `research/01-dossier.md` — the merged findings. This is your main input.
3. Skim `research/round1/*.md` for evidence and links. Run `git pull origin cursor/grok-top-3-ideas-bd92` first: two more round-1 reports (a HouseSigma site teardown and an English user-voice sweep) may land while you work. Pull again before you finish and use them if they are there.
4. `ideas/grok-top-3.md` — step-1 ideas. They are a floor, not the answer.

You may browse the web (helper in brief §7) to check a competitor or HouseSigma page, but this round is about invention, not more research. Do not sign in anywhere.

## Your job

Invent **10 concepts** for one improvement to the HouseSigma website or app, from your lens. Maximum creativity, grounded in the evidence. Push past the first idea; assume the obvious version already exists somewhere and find the version that would make the panel lean forward.

- **At least 4 of your 10 must not be variations of these known clusters:** room fit / to-scale rooms, unit sunlight, condo building stack, viewing-day planning or post-viewing replay, smarter viewing request / response promise.
- For any concept inside a known cluster, it must have a twist that is clearly better than the dossier's version, and you must say what the twist is.
- Every concept must plug into a named, existing HouseSigma surface (dossier §5) and must be buildable as an interactive front end with mock data in about 4 hours with AI help.
- Favour concepts where the core interaction is itself visual and interactive, so the prototype looks stunning without polish being the point.
- Favour concepts that make users' or agents' lives easier, and that also give the brokerage a measurable gain (agent hours, turnaround time, error rates, booked viewings, lead quality). Dossier §1 item 5 explains why.
- It must not feel like a real estate professional's idea. It should feel like a product builder's.

## Template for each concept (keep each under ~350 words)

- **Name** (six words or fewer) and **one-line pitch**
- **The moment:** when in the user's journey, and which screen
- **Evidence:** the problem and its sources (cite the round-1 file and the original link)
- **What exists today:** on HouseSigma and at competitors, and exactly why this is different
- **Already thought of?** Has HouseSigma likely considered it? Why might it have been dropped? Why does this version avoid that drawback?
- **Who gains:** user benefit; agent benefit; one ops metric
- **The wow:** what the panel sees in the first 10 seconds
- **4-hour prototype:** 3–5 screens or interactions; what is deliberately not built
- **Uncertainty and edge cases:** at least 4, and exactly how the UI shows each
- **Data needed:** and whether HouseSigma likely has it
- **Self-score:** 1–5 on each of the 11 rubric items (brief §6), and the total out of 55
- **Biggest risk**

## After the 10 concepts

1. **Your top 3**, ranked, with two or three sentences each on why.
2. **A 90-second demo script for your #1**: what is on screen, each click, the "aha" moment, and how an unknown or edge case appears during the demo.
3. **A screen sketch for your #1** in words or ASCII: layout, where it sits on the existing HouseSigma page, key components.

## Rules

Same as the brief: cite links with dates for factual claims, label inferences, quotes under 15 words, no sign-ins or forms, no invented numbers (show assumptions).

## Deliverable

Save your full output, unabridged, as `research/round2/<your-lab-slug>.md`. Then:

```bash
git add research/round2/<your-lab-slug>.md
git commit -m "docs(research): add round-2 concepts from <lab name>"
git pull --rebase origin cursor/grok-top-3-ideas-bd92
git push origin HEAD:cursor/grok-top-3-ideas-bd92
```

Commit only your file. Do not open a pull request. Then reply with your top 3 and the file path as your final message.
