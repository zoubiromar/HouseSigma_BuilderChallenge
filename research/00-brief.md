# Shared brief for every research agent

Read this whole file before you start. Your role-specific task is in your own prompt.

## 1. The mission

The candidate is applying for **AI Builder, Operations** at HouseSigma, a Canadian real estate platform and brokerage. The role reports to the Senior Director of Sales. HouseSigma invited the candidate to its **Builder Challenge**, the stage before a final round with the CEO (Joseph Zeng) and senior leadership. Deadline: 31 December 2026.

The challenge:

- Pick any part of the HouseSigma website or app that could be meaningfully improved: a feature that should exist, a flow to redesign, or a problem to solve differently.
- Use AI tools to build an **interactive prototype** (web or mobile; not a static mockup or video). A working front end with mock data is enough.
- They judge efficiency, not hours. A tight prototype built in an afternoon beats a polished weekend build. Over-scoping counts against you.
- Submission: the prototype plus a two-paragraph product note on the single biggest problem it solves and how big the impact is.
- If the candidate advances, they walk the CEO and leadership through what they built, why that idea, what v2 looks like, how to measure success, and how to bring it to life.

**Official scoring (5 criteria):**

1. AI fluency: how well AI was used to build it fast.
2. Depth of product understanding: real nuances of HouseSigma, not surface-level observations.
3. Judgment in picking the idea: worth improving; shows understanding of the product and its users.
4. Scope discipline: right scope for the time, and what was deliberately left out.
5. Handling uncertainty: how the prototype deals with edge cases, unknowns, and cases where it doesn't have the right answer.

Not scored: visual polish, code quality, feature count.

**The candidate's own criteria (apply these to every idea):**

- **Already thought of?** Is this something HouseSigma likely already considered and dropped because it wasn't beneficial or had drawbacks? Say why, and what would make this version different.
- **Makes lives easier.** Does it improve or simplify the experience of users (buyers, sellers, renters, investors, owners) or HouseSigma's agents? This matters a lot.
- **Builds on what exists.** Can it be added on top of, or alongside, the current HouseSigma interface? Name the exact surface it plugs into. A plus if yes.
- **Panel appeal.** Would it impress a panel that includes brokerage operations leadership? It does not have to be niche to their team; it should show creativity and attention to detail. Bonus if it also helps booked viewings, lead quality, or smoother deals.
- **Not a real estate professional's idea.** They want to see a product builder's creativity and ability to build on something, more than real estate domain expertise. Ideas with room to flex visually and interactively in the UI are better.
- **Learn from competitors.** Look at how competitors built their platforms and borrow, remix, or leapfrog patterns.
- **Creativity beats technicality.** Example of the bar: if the site had floor plans, a strong idea would turn them into a visual walkthrough with measuring tools and the ability to drop in simple furniture to see how it fits. Aim for ideas whose prototype would look stunning and still be buildable as a front end with mock data in about four hours with AI help.

## 2. Rules (non-negotiable)

- Public information only. **Do not sign in, create accounts, submit forms, contact agents, book anything, or post anywhere.**
- Read websites the way a visitor would, at a human pace. Do not scrape at scale. Do not call HouseSigma's API directly (its robots.txt disallows the API). Do not get around bot checks or paywalls. If a site blocks you, note it and move on.
- Every factual claim gets a link and the date you read it (today is 17 December 2026; times in America/Toronto). Label inferences as inferences. Do not invent numbers; if you estimate, show assumptions.
- Paraphrase sources. Keep any quote under 15 words.
- Write in plain language.
- **Do not commit, push, or open pull requests.** Keep scratch files outside the repository (for example under `/tmp`). Your deliverable is your final message.

## 3. What HouseSigma is (verified 17 Dec 2026)

- Platform + brokerage (HouseSigma Inc., Brokerage, Markham, Ontario). Founded 2018 by Joseph Zeng (CEO) and Reed Zhao. Over 2 million registered users and over 5 million monthly web visits. [About](https://housesigma.com/blog-en/about-us/)
- Coverage: Ontario, British Columbia, Alberta (Calgary, Edmonton); Austin, Texas listings recently added; Nova Scotia described as next. English and Chinese. Team in North America and China. [About](https://housesigma.com/blog-en/about-us/), [Google Play](https://play.google.com/store/apps/details?hl=en&id=com.housesigma.android), [Product Builder posting](https://team.housesigma.com/job_posting/product-builder/)
- Ratings: iOS 4.8 from about 57K ratings (Canada); Google Play 4.8 from about 15.7K reviews, 500K+ downloads; Trustpilot 4.9 from 1,724 reviews (mostly about agents). [App Store](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256), [Trustpilot](https://www.trustpilot.com/review/housesigma.com)
- Money: the data brings users in; revenue comes from the brokerage. Listing fee 1.5%, or 1% if listed over $699,995 and the seller also buys through a HouseSigma agent within six months. HouseSigma's own listings get "Featured Listing" placement on the home page. Seller package includes professional photos, brochures, **floor plans**, signage, open houses, **virtual tours**. [Sell page, 6 Mar 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)
- Sold prices and addresses need a free account because of real estate board (VOW) rules. TRREB data viewers get a bona fide consumer questionnaire, are matched with a HouseSigma agent, and may be prompted by an automated chat. [VOW FAQ](https://housesigma.com/blog-en/faq/uncategorized/vow-restrictions-for-non-bona-fide-consumers/)
- SigmaAI Chat (an AI real estate agent in chat) was made available to everyone on 1 Dec 2026. App notes: 7.42.0 (4 Nov) one Chat entry on Home; 7.44.0 (20 Nov) new Chat tab on iPhone. [Victor Chen, Director of Product](https://www.linkedin.com/posts/victorchenli_three-months-into-my-role-at-housesigma-activity-7533652160199405568-mGdB)
- AI Builder, Operations role scope: internal tools for lead assignment and agent management, agent onboarding and performance, deal and commission processing, board fees and invoices, FINTRAC submissions, and leadership reporting. [Posting](https://team.housesigma.com/job_posting/ai-builder-operations/)
- Company culture page says AI is embedded in every team ("AI-native"). [Careers](https://team.housesigma.com/)

**Already on HouseSigma (do not propose these as new; a clearly better version is fine if you say exactly what is different):**

- Map search with many filters, saved filters, alerts for drawn areas, communities and listings, shareable watchlists, private notes on listings, "toured" and "not interested" marks, recently viewed.
- Listing pages: full listing history (incl. expired, terminated, relisted), property days on market that doesn't reset on a quick relist, SigmaEstimate (AI home value with a range), estimated rent, rental yield, predicted days on market, key facts, AI summary of the description, assessment history, building permits (City of Toronto open data), catchment schools with scores, community statistics and demographics, a market demand gauge, climate risk by 2050, **a room visualizer**, a mortgage calculator, a cash flow analysis, listing popularity index, nearby comparables ("Homes near").
- SigmaAI: chat about any listing with starter prompts, insight cards on listings, natural-language search that turns a sentence into filters, general questions on sold prices/values/neighbourhoods, shareable answers, questions that run on a schedule, AI-first support with handoff to a human.
- Home valuation tool, "claim your home" to track value, Sell with HouseSigma, agent directory with sales stats, verified client reviews, market reports (median prices, investment ratio, GTA heat map), pre-construction projects, exclusive pre-construction assignments, "Sold Below Bought" discovery, Schedule Viewing and Contact Agent forms on listings.

## 4. Market context (late 2025 to Dec 2026)

- Bank of Canada raised the overnight rate to 2.75% on 9 Dec 2026, the second hike in a row; housing activity "still subdued". [BoC](https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/)
- TRREB November 2026 (released 3 Dec 2026): 4,471 GTA sales (−9.9% y/y); average $991,853 (−4.6%); 22,396 active listings. Toronto condo apartments: 780 sales (−11.0%), average $650,092 (−7.4%). [TRREB Market Watch](https://trreb.ca/wp-content/files/market-stats/market-watch/mw2611.pdf)
- Condo slump expected to last into 2027; lots of small investor units; first-time buyers now often late 30s to early 40s and need space. [Canadian Mortgage Professional, 16 Dec 2026](https://www.mpamag.com/ca/mortgage-industry/industry-trends/why-torontos-condo-market-slump-will-likely-stretch-into-2027/601230)
- Condo sellers cutting prices; rental market described as strong. [Globe and Mail, 2 Dec 2026](https://www.theglobeandmail.com/real-estate/toronto/article-gta-condos-price-cuts-lower-offers/)

## 5. User pain already found (step 1 research)

- Price filter / alerts show homes above the user's cap; featured listings appear outside filters (Google Play 10 Apr and 27 Apr 2026; Reddit 9 Mar 2026).
- SigmaEstimate distrusted; users say it tracks the asking price (Reddit Jun 2025, Aug 2025; Play 27 Nov 2026). HouseSigma sometimes blanks estimates as "questionable".
- Sold prices/photos disappear with no explanation of why (Reddit 23 Mar 2026, 98 pts; 25 Aug 2026, 66 pts).
- Condo comps are "homes near", not the same building (live listing check).
- Repeated sign-in prompts; sign-in wall (VOW rules).
- Catchment school list mixes a 0.3 km school with a 7.5 km one; users want boundary maps (Reddit 2023).
- Missing listings vs REALTOR.ca; slow photos (Reddit 9 Mar 2026).
- Android: no dark mode, blank screens, duplicate login prompts (Play 27 Nov 2026).
- Rental showing with an agent who added nothing (Trustpilot 6 Nov 2025).

Step 1 produced three ideas (see `ideas/grok-top-3.md`): same-building condo comparison, budget-vs-sticker search and alerts, and explaining holes in the sold record. **Your job is to go beyond these.** They are a floor, not the answer.

## 6. Ranking rubric used by the judge

Each idea gets 1–5 on:

- The five official criteria (AI fluency, product depth, judgment, scope discipline, uncertainty handling).
- Six candidate criteria: (a) low risk of "already considered and dropped" (or a credible reason this version avoids the old drawback); (b) makes users' or agents' lives easier; (c) builds on an existing HouseSigma surface; (d) brokerage panel appeal (creativity + attention to detail; viewings/leads/deals bonus); (e) visual and interactive "wow" in a ~4-hour front-end prototype with mock data; (f) feels like a product builder's idea, not a real estate professional's.

Hard constraints: interactive front end, mock data, about 4 hours with AI help, one clear problem, unknowns and edge cases visible in the UI.

## 7. Browser helper (for agents that need to see websites)

This VM has Google Chrome with a remote debugging port. Launch it once if it is not running:

```bash
DISPLAY=:1 google-chrome --no-first-run --no-default-browser-check "about:blank" >/tmp/chrome.log 2>&1 &
sleep 3; curl -s http://127.0.0.1:9399/json/version
```

Then install the driver and save the helper below as `/tmp/cdp/browse.js`:

```bash
mkdir -p /tmp/cdp && cd /tmp/cdp && npm init -y >/dev/null && npm i playwright-core@1
```

```js
// node /tmp/cdp/browse.js <cmd> [args]
// cmds: goto <url> [waitMs] | shot <out.png> [full] | text [maxChars] | url | click <css|text=...> [waitMs]
//       scroll <y> | eval <js> | viewport <w> <h> | tabs
const { chromium } = require('playwright-core');
(async () => {
  const [cmd, ...a] = process.argv.slice(2);
  const b = await chromium.connectOverCDP('http://127.0.0.1:9399');
  const c = b.contexts()[0] || (await b.newContext());
  const p = c.pages()[0] || (await c.newPage());
  try {
    if (cmd === 'goto') { await p.goto(a[0], { waitUntil: 'domcontentloaded', timeout: 60000 }); await p.waitForTimeout(+(a[1] || 4000)); console.log(p.url(), '|', await p.title()); }
    else if (cmd === 'shot') { await p.screenshot({ path: a[0], fullPage: a[1] === 'full' }); console.log('saved', a[0]); }
    else if (cmd === 'text') { const t = await p.evaluate(() => document.body.innerText); const m = +(a[0] || 20000); console.log(t.slice(0, m)); }
    else if (cmd === 'url') { console.log(p.url(), '|', await p.title()); }
    else if (cmd === 'click') { const t = a[0]; if (t.startsWith('text=')) await p.getByText(t.slice(5)).first().click({ timeout: 15000 }); else await p.locator(t).first().click({ timeout: 15000 }); await p.waitForTimeout(+(a[1] || 2500)); console.log(p.url()); }
    else if (cmd === 'scroll') { await p.evaluate(y => window.scrollTo(0, +y), a[0]); await p.waitForTimeout(1200); }
    else if (cmd === 'eval') { console.log(JSON.stringify(await p.evaluate(a[0]), null, 2)?.slice(0, 20000)); }
    else if (cmd === 'viewport') { await p.setViewportSize({ width: +a[0], height: +a[1] }); }
    else if (cmd === 'tabs') { for (const pg of c.pages()) console.log(pg.url()); }
  } finally { await b.close().catch(() => {}); }
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
```

Use `shot` and then read the PNG with your file-reading tool to actually look at the page. Look at real UIs: layout, interactions, empty states, and how they handle missing data. You may also use the `computerUse` subagent type if it is available to you.
