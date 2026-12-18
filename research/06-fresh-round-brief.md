# Round 7 brief: start over, off the floor-plan path

Written by the coordinator, 18 December 2026, about 9:15 AM (America/Toronto). Read this whole file before doing anything.

## 1. Why this round exists

The candidate reviewed the first search and said it was too limited to the example he gave (floor plans turned into a visual tour with measurement tools and furniture). He wants ideas he did not introduce. He is right: the first search's winner, Room Truth, sits next to that example, and the judge docked it for exactly that ("brief's homework").

This round starts again. Room Truth is **archived**, not the baseline. Nothing in this round is scored against it, built on it, or framed as an upgrade of it.

## 2. Your job

Spend your whole window on **analysis**. Generate ideas freely, including ones that sound silly, then test each one against the live HouseSigma site: does the site already have a way around the problem? Only an idea that survives that test is a real gap. Then move on. You will cover several ideas; you will not camp on the first good one.

Output one report file (path given in your prompt). It has two parts:

**Part A — the trail.** One entry per idea you actually tested, in the order you tested them, 6 to 10 entries. For each:
- **Idea**, in one sentence, and the minute mark you started it (rough is fine).
- **The problem it attacks**, and who has it.
- **Site test.** What you opened on HouseSigma (URLs) and what you found. Say plainly whether the site already handles it, handles it badly, or doesn't handle it.
- **Verdict:** KILL (site already does it, or the problem isn't real) / PARK (real, but weak, crowded, or unprovable) / KEEP (real gap, and the idea is worth a prototype).
- Two sentences on why.

**Part B — your best KEEP.** Exactly one. Write it up properly:
- Name (six words or fewer) and a one-line pitch.
- The problem, with evidence: a link and the date you read it for every factual claim. Label inferences. No invented numbers.
- What the prototype shows: 3 to 5 interactions, and the one moment that would make a panel stop scrolling.
- Deliberately not built: the cuts that keep it to one afternoon.
- Why it is not something the candidate already handed us (see the banned list).
- The biggest risk, said honestly.

If you finish with zero KEEPs, say so and give your strongest PARK. Do not rescue a weak idea.

## 3. Hard rules

- **Banned territory.** Do not propose anything about: floor plans, room dimensions, to-scale drawings, furniture fitting, beds, desks, measurement, staged or AI photos, virtual tours, 3D walkthroughs, or sunlight and shadows. These were all explored in round 1–6 and they orbit the candidate's own example. Also leave alone the runner-up already on file (a receipt for viewing requests). If your best instinct lands in banned territory, note it in the trail in one line and move on.
- **Public information only.** Don't sign in, create accounts, submit forms, contact agents, or post anywhere. Read pages the way a visitor would. Don't scrape at scale, don't call HouseSigma's API, and don't get around any bot check. If a page won't load, write that down and move on.
- **Evidence.** Every factual claim gets a link and the date you read it. Paraphrase; keep any quote under 15 words. Write in plain language.
- **Git.** Commit and push ONLY your own report file, to branch `cursor/grok-top-3-ideas-bd92`. Pull with rebase first (`git pull --rebase origin cursor/grok-top-3-ideas-bd92`) both before you start writing and right before you commit, so you never overwrite another agent's file. No force push. No pull request. Do not edit any other file.

## 4. What HouseSigma already has (so you don't "discover" it)

Verified on the live site 17–18 Dec 2026, desktop web unless noted:
- Listing page: photo grid, SigmaAI chips ("Is it priced fairly?", "How does it compare?", "What should I watch out for?"), full listing history back years, Key Facts / Details / Rooms tabs, Home Value (SigmaEstimate, estimated rent, yield), building permits, comparables, listing popularity, notes, "I've toured this home", mortgage calculator, cash flow analysis, catchment schools, community statistics, FAQ.
- Sticky **Schedule Viewing** form: name, phone, email, message. Contact Agent and the seller form are the same three fields.
- Map search, filters, price alerts, Watch, a Toured list with no ratings and no compare.
- SigmaAI chat: long text answers with visible reasoning. An **AI summary** of the listing description, readable even on sold listings whose description is masked.
- Claim Your Home / My Home, and a 1% sell-side bundle.
- App only: a Redesign Visualizer that restyles a photo's finishes. Not on the web.
- Pre-construction: a project page with floor plans; the precon map works on phone web and returns "Page Not Found" on desktop.
- Exclusive assignment pages with deposit figures.
- Footer language switch: English / 中文 (the Chinese side is roughly half translated).

Known rough edges, already documented, so don't spend your window re-proving them: missing data sometimes renders as a wrong value (unknown rent as $0, masked comps as "0 Bedroom", school scores as 0/10); comparables for a 2-bed open with 1-beds far away; sold prices are what HouseSigma is loved for.

## 5. How to think

- Start from a **person and a moment**, not from a feature. A renter on a Tuesday night. A couple who disagree. Someone's parents helping from another city. A first-time buyer who doesn't know what a listing is leaving out. A seller watching their own listing. An agent with 40 minutes and 12 requests.
- Test the moment on the site before you fall in love with it. Open the page where that person would be and see what they can actually do.
- Silly is allowed at the start of an entry. It has to survive the site test to become a KEEP.
- Prefer ideas that are obvious in hindsight and that make a reviewer say "why doesn't it do that already?"
- The candidate wants creativity and a prototype that looks striking. A good idea that demos as a wall of text will lose to a good idea with one strong visual moment. Find the moment, don't decorate.

## 6. Report header

Begin your file with: slug, your assigned territory, model if you know it, start and end time (America/Toronto), and the list of pages you opened.
