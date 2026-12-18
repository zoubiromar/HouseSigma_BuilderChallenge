# Grok — top 3 ideas

Research date: 17 December 2026 (Toronto). Assistant: the Grok Build cloud agent, running Claude Opus 5.5 (the step-1 answer wrongly gave the model as Grok 4.7; the Grok-1 to Grok-3 IDs are kept so references still work). Step 1 only: no prototype.

Public sources only. No HouseSigma account. Claims below are tied to a link. Inferences are marked. Impact figures that are not in a source are labeled as assumptions.

> **Update, 18 Dec 2026: this list is superseded by [`grok-best-improvement.md`](grok-best-improvement.md)** (Room Truth). Later competitor checks weaken Grok-1. On 17 Dec 2026, [Strata](https://strata.ca/toronto/55-front-st-e-the-berczy) and [Condos.ca](https://condos.ca/toronto/the-berczy-55-front-st-e) building pages for The Berczy already showed unit history, fee inclusions, sale and lease $/ft², and a warning when sales are too few to show a trend ([research](../research/round1/canadian-competitors.md)). Grok-1's same-building comparison is therefore less new than it reads below. The rest of this file is the original step-1 answer, unchanged.

**Top pick:** Grok-1, Same building, then decide.

## How to read this

These are three different problems: judging one condo against its own building, trusting search and alerts when the sticker price lies, and reading a sold history that has a hole in it. They are meant to be merged with the other assistants' lists and ranked.

| ID | Name | Who | Evidence | Build | Why it is here |
| --- | --- | --- | --- | --- | --- |
| Grok-1 | Same building, then decide | Condo buyers, and the agent on the viewing | Medium | ~4 hours | The December 2026 condo market is the decision. The listing page still compares a unit with homes nearby. |
| Grok-2 | Budget, not the sticker | Buyers using search and alerts | Strong on the symptom | ~4 hours | 2026 reviews say the price cap does not hold. Featured listings are also how HouseSigma sells its own listings. |
| Grok-3 | When the sold record stops | Buyers who came for history | Strong that holes appear; medium on the cause | ~4 hours | Two large 2026 threads. The page should name the hole and refuse to invent the price. |

Scores are 1 to 5 against the challenge criteria: AI fluency, product depth, judgment, scope, uncertainty.

---

## Grok-1 — Same building, then decide

**One-line pitch:** On a condo listing, judge the unit against the other units in that building, and send the unanswered questions with the viewing request.

**User problem:** GTA condo buyers are choosing in a soft market. In TRREB's November 2026 report, released 3 December 2026, Toronto condo apartments averaged $650,092, down 7.4% from a year earlier, on 780 sales, down 11.0%. GTA condo apartments: 1,163 sales, average $612,726, price down 7.8%. Across the GTA, 4,471 homes sold, down 9.9%, average price $991,853, down 4.6%, with 22,396 active listings. Source: [TRREB Market Watch, November 2026](https://trreb.ca/wp-content/files/market-stats/market-watch/mw2611.pdf).

The Bank of Canada raised the overnight rate to 2.75% on 9 December 2026, the second increase in a row, and said housing activity was still subdued. Source: [Bank of Canada](https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/).

A Globe and Mail report on 2 December 2026, read as an excerpt, describes condo sellers cutting prices and, in some cases, accepting less than an earlier offer, while leases were still finding tenants. Source: [Globe and Mail](https://www.theglobeandmail.com/real-estate/toronto/article-gta-condos-price-cuts-lower-offers/).

Royal LePage's research lead told Canadian Mortgage Professional on 16 December 2026 that much of the inventory is small product built for investors, while many first-time buyers are now in their late 30s or early 40s and need space to live and work. Source: [Canadian Mortgage Professional](https://www.mpamag.com/ca/mortgage-industry/industry-trends/why-torontos-condo-market-slump-will-likely-stretch-into-2027/601230).

A HouseSigma user on 26 January 2022 asked for the building's average price per square foot, and for ownership cost that knows whether the fee includes water. Source: [r/HouseSigma](https://www.reddit.com/r/HouseSigma/comments/sd7tm8/feature_request_for_the_app/).

How often: every condo the buyer shortlists. HouseSigma's share of that traffic is not public.

**Not already on HouseSigma:** Checked 17 December 2026.

- [llms.txt](https://housesigma.com/llms.txt) lists nearby comparable homes, rental yield, and a cash-flow calculator. It does not describe a same-building list.
- The live listing [810-1660 Bloor Street West](https://housesigma.com/on/toronto-real-estate/810-1660-bloor-street-w/home/4KAX7NOLnWo3eRPJ/) labels comps "Homes near." Building permits on that page already say the records belong to the building address, not to one unit, and that a permit does not show the work was finished.
- A site search for a same-building feature returned package sales of several units together. That is a different object.
- SigmaAI Chat was made available to everyone on 1 December 2026 ([Victor Chen](https://www.linkedin.com/posts/victorchenli_three-months-into-my-role-at-housesigma-activity-7533652160199405568-mGdB)). Chat can discuss a listing. This idea is a saved table and a note that travels with the viewing request.

Assumption: a signed-in active listing does not already show this module. A screenshot can kill the idea. See the checks at the end.

A competing write-up marked HouseSigma's "other units in the building" as not confirmed on 13 October 2026. That source sells its own app, so it is a hint, not proof. Source: [Dibz](https://dibz.ca/blog/condos-ca-alternatives/).

**What the prototype shows:**

1. A condo for sale with the list price, the SigmaEstimate, and a strip: 6 for sale in the building, 4 firm sales in six months.
2. A table of those units: floor, size, fee, price per square foot, days on market, parking. Empty fields stay empty.
3. This unit against the building median, including a cheaper unit that is smaller and has a higher fee.
4. Three unknowns turned into questions, and a button that attaches them to a viewing request.
5. A building with one prior sale, where the page stops and says the comparison is too thin.

**Deliberately not built:** Building amenity pages, floor plans, a status-certificate reader, mortgage pre-approval, and anything outside one mock Toronto building.

**Edge cases and uncertainty:**

- Size is a range or missing, so price per square foot is withheld and the unit stays out of the median.
- The fee is missing, or the remarks mention heat and the structured field does not. The row says the fee is incomplete, and the question is added to the viewing note.
- A sale in the building is still conditional. It is listed and kept out of the firm median. Buyers already confuse conditional with firm ([r/TorontoRealEstate, 13 April 2026](https://www.reddit.com/r/TorontoRealEstate/comments/1skf7rz/housesigma_sold_price_accuracy/)).
- The visitor is signed out. Counts can show. Prices cannot. The page asks for sign-in and does not invent a sold price. That wall is what the Bloor listing did.
- Two towers share one street address. The page asks which tower instead of merging them.
- Parking is leased, or sold apart from the unit. The price is marked "unit only" when the listing says so, and left unknown when it does not.
- A city permit stays on the building. It is not assigned to the unit. The live listing already prints this limit.

**Impact:** Condo buyers, and the HouseSigma agent who gets the viewing. The economic unit is a Toronto condo around $650,092 (TRREB, November 2026). HouseSigma's published listing fee is 1.5%, or 1% when the home is listed over $699,995 and the seller also buys through a HouseSigma agent within six months ([sell page, 6 March 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)). On $650,092, 1.5% is about $9,750. That is the size of one listing fee, not a forecast.

Assumption: a buyer who can see the building drops one or two mismatched showings and books the one that can work. Showing volume is not public, so this is not a revenue number. The business link is a viewing request that arrives with the open questions. A Trustpilot review on 6 November 2025 said a rental showing had an agent who added no advice ([Trustpilot](https://www.trustpilot.com/review/housesigma.com)).

**Data a real version needs:** A stable building key, unit and floor, square feet, fee, parking, locker, firm versus conditional, and property days on market. HouseSigma already gets most of this from the boards. What is included in the fee, and any special assessment, usually lives in the remarks or a status certificate. Those stay as questions.

**v2 and success metrics:** v2 adds the same pattern for a rental in the building, and a size band so a 500-square-foot unit is not compared with an 850-square-foot one. Metrics: the share of condo viewing requests that include at least one building question, and the share of those viewings that become a second showing or an offer.

**Scores:** AI fluency 4. A fixed layout and mock listings are what a coding assistant builds quickly; the unknown-rules have to be written so the demo cannot fill a blank fee. Depth 5. It uses the 2026 condo split, nearby-versus-building, the sign-in wall, and the permit caveat already on the page. Judgment 4. The market case is current; the direct user request is from 2022. Scope 5. One building and five interactions fit an afternoon. Uncertainty 5. The thin-data screen is the point. Evidence medium. About 4 hours.

**Biggest risk:** SigmaAI, or a signed-in listing, already puts the same building on the page. Then this is a layout change, not a new idea.

---

## Grok-2 — Budget, not the sticker

**One-line pitch:** Search results and alerts split homes that fit the buyer's budget from sticker prices and from HouseSigma's own featured listings.

**User problem:** Active buyers, on the map and in email alerts.

- A Google Play review on 10 April 2026 said a cap under $1 million still filled the map with homes above it. HouseSigma replied that day that the filter worked in their test, and asked the user to refresh and email support.
- A review on 27 April 2026 said a cap under $650,000 still produced emails for homes over $700,000 and over $1 million, and that it worked about 80% of the time.
- Source for both: [Google Play](https://play.google.com/store/apps/details?id=com.housesigma.android&hl=en). These are 2 of 6 written 2026 reviews retrieved by search, not a sample of the roughly 15,700 reviews on the listing.

On 9 March 2026 a Reddit user said the map was mostly featured homes outside their filters. A commenter said featured listings show no matter what the filters are. A commenter who said they work at HouseSigma said featured listings are the brokerage's own. The full thread could not be opened; this is from the search snippet. Source: [r/TorontoRealEstate](https://www.reddit.com/r/TorontoRealEstate/comments/1roku5i/housesigma_what_dont_i_get/). The map bug was not reproduced in this research.

The sticker is a weak guide to the sale price, which is why a filter on list price keeps failing people even when the software is "working":

- June 2025: a home listed at $1.2 million, then terminated and relisted at $899,000, with the estimate described as the same small percentage under the new ask. [r/TorontoRealEstate](https://www.reddit.com/r/TorontoRealEstate/comments/1l8izjv/how_do_you_accurately_estimate_the_price_of_a/).
- August 2025: users described the estimate as sticking to the list price, including a cut from $710,000 to $625,000. [r/HouseSigmaBlunders](https://www.reddit.com/r/HouseSigmaBlunders/comments/1n00owi/do_you_trust_the_housesigma_valuations/).
- A Play review on 27 November 2026 said the estimate's percentage barely changed after a large price change. Same Play listing as above.
- HouseSigma's current FAQ says the estimate is a starting point from long-term trends and nearby sales, and that no automated valuation is perfect. It does not mention the asking price. [FAQ](https://housesigma.com/blog-en/faq/change-data-on-housesigma/the-estimated-values-are-not-correct/). The valuation page still calls SigmaEstimate beta. [Home valuation](https://housesigma.com/home/estimate/).
- In 2019 HouseSigma replied on Reddit that asking price is one of the factors, and that prediction with it is statistically better, with outliers like a $1 list price. [r/HouseSigma](https://www.reddit.com/r/HouseSigma/comments/dmm5xj/rant_can_you_guys_please_improve_your_prediction/). That reply is seven years old. The 2025 and 2026 reports are the reason to treat sticker-anchoring as still believed by users.

On the Bloor listing, the estimate was already blanked as "questionable." So the product sometimes refuses. The complaint is the cases where it shows a confident number that moves with the ask.

**Not already on HouseSigma:** Saved filters, alerts, and SigmaEstimate are live ([llms.txt](https://housesigma.com/llms.txt)). The sell page of 6 March 2026 says a HouseSigma listing gets Featured status on the app and desktop home screens so it reaches two million-plus users. That is a distribution product. This idea is a result list that labels a featured home and a teaser ask for what they are. SigmaAI can turn a sentence into filters. It does not fix an alert that already used the sticker.

**What the prototype shows:**

1. A $700,000 cap with two piles: matches, and featured homes outside the cap, labeled as HouseSigma listings.
2. A home listed at $599,000 whose recent firm sales are near $780,000, filed under "likely over budget," with those sales named.
3. A home cut from $749,000 to $689,000 that enters the budget because the firm sales support it.
4. An alert inbox: three kept, two held back, each with a one-line reason.
5. A new listing with no firm sale nearby in 90 days, marked "can't tell," with a switch to include it anyway.

**Deliberately not built:** A new valuation model, real email delivery, a full map of Ontario, and any change to how featured placement is sold to sellers.

**Edge cases and uncertainty:**

- A featured home that fits the cap stays in the match list with a featured label. A relevant HouseSigma listing keeps its audience. The separate row is only for featured homes outside the filter.
- The buyer can include teaser prices on purpose.
- Conditional sales are shown and kept out of the "likely price."
- A rental search uses the rent, not a purchase cap.
- No square feet and no nearby firm sale: the home stays in "can't tell" even if the ask is inside the cap.
- The budget is the purchase price. A high fee is noted and is not silently added. That math is Grok-1.
- A $1 ask is treated as "no sticker," not as a $1 home. That is the 2019 outlier HouseSigma already acknowledged.

**Impact:** Anyone filtering or subscribing. There is no public count of alerts that break the cap, so none is invented. The app is rated 4.8 from 57K ratings on the Canadian App Store and about 4.8 from 15.7K reviews on Google Play, read 17 December 2026. This is a sharp failure inside a product people otherwise rate highly.

The business tension is the point. Featured placement is a published reason to list at 1.5% or 1% ([sell page](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)). Hiding those listings would fight the listing offer. Separating them keeps the offer and gives the buyer a list they can use. Alerts people trust are what bring them back to book a viewing.

**Data a real version needs:** List price, price cuts, firm sold comps, and a flag for "this is our listing." HouseSigma has all three. It also needs a written rule for when comps are too few.

**v2 and success metrics:** v2 learns from homes the user already marks toured or not interested. Metrics: the share of alert emails the user opens, and the share of opened alerts that were still inside the cap once the home sold firm. The second one uses sold outcomes the boards already send.

**Scores:** AI fluency 4. The two piles and the inbox are a small front end with mock cards. Depth 4. It ties the filter complaints to featured-as-a-listing-product and to sticker-price games. Judgment 4. The pain is real, and the wrong fix would hurt sellers. Scope 4. Search plus inbox is enough. A new valuation model would be too much. Uncertainty 4. The "can't tell" pile is on screen. Evidence strong for the symptom, medium for featured listings bypassing filters, because that was not reproduced. About 4 hours.

**Biggest risk:** HouseSigma's April 2026 reply may be right, and the reviews may be a bug, a stale app, or a price range. The prototype should be shaped so a real filter log can kill it.

---

## Grok-3 — When the sold record stops

**One-line pitch:** When a sold price or the photos vanish, say the public record is incomplete, show what remains, and refuse to guess the price.

**User problem:** Buyers who use HouseSigma for history. That history is why the product spread after the 2018 sold-data ruling ([Globe and Mail, 23 August 2018](https://www.theglobeandmail.com/business/article-supreme-courts-refusal-to-hear-trebs-home-sales-data-appeal-levels/), excerpt).

- 23 March 2026: a thread with 98 points and 82 comments asked why history had been removed. Commenters said they still saw it on MLS. One said the site was hiding it to force a conversation with an agent. Full thread not opened; search snippet. [r/TorontoRealEstate](https://www.reddit.com/r/TorontoRealEstate/comments/1s1sntn/ive_never_seen_historical_data_removed_on/).
- 25 August 2026: a thread with 66 points and 52 comments said prices and photos of homes sold under the ask were disappearing. Commenters disagreed on the cause: an owner request, the MLS stopping syndication, or privacy rules. [r/HouseSigmaBlunders](https://www.reddit.com/r/HouseSigmaBlunders/comments/1vy5gvs/agents_are_removing_homes_sold_under_asking/).
- HouseSigma's FAQ says sold prices come from the boards, and that support will help an owner take photos down for privacy. It does not say the company deletes sold prices. [FAQ](https://housesigma.com/blog-en/faq/looking-for-properties/why-you-have-my-home-price-on-the-website/).
- On the Bloor listing, address and price were behind sign-in. That is a third state, and it is not the same as a deleted record.
- RECO Bulletin 5.4 is about a brokerage advertising a completed sale, including the price, and whose written consent is required. It is not, by itself, the rule for what an MLS feed may show. [RECO](https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-bulletin-5-4-advertising-sold-property/).

TRREB said on 3 December 2026 that November buyers still had negotiating power on price. A missing under-ask sale is then exactly the comp people need. How many listings lose history is not public. Two large threads in 2026 are the evidence that buyers are seeing it.

A related, different failure: on 22 July 2025 a buyer found their own purchase listed $25,000 higher. 107 points, 89 comments. HouseSigma replied that the figure is the MLS entry as typed. [r/TorontoRealEstate](https://www.reddit.com/r/TorontoRealEstate/comments/1m64bhb/house_sigma_lying_about_sale_price_for_a_place_we/). One bad number made that buyer doubt the rest of the site. Grok-3 is about a missing number, not a wrong one. Both land on the same trust problem.

**Not already on HouseSigma:** Listing history, property days on market, and the sign-in wall are live. No public state was found that names which kind of hole the user is looking at. Assumption: the empty history looks like "no history." A screenshot can correct that.

SigmaAI answering "what did it sell for?" would be a worse version if it filled the blank.

**What the prototype shows:**

1. A complete history, as the control.
2. The same home after a sale, with price and photos gone. If the system knows the cause, it uses one of three labels: owner privacy request, feed stopped, or sign-in required.
3. If the cause is unknown, the page says the public record is incomplete and lists those possibilities without picking one.
4. What remains: dates still on the page, firm sales of similar homes, assessment if the page has it.
5. A disabled control where a user would expect "estimate the missing price," with a line on why a guess would invent a number someone asked to remove, or a number the board has not released.

**Deliberately not built:** Any reconstruction of a removed price, a scrape of other sites, an agent-only MLS view inside the consumer app, and a new takedown flow. The FAQ already sends photo takedowns to support.

**Edge cases and uncertainty:**

- Sign-in required and truly removed get different screens.
- A lease is labeled a lease.
- One of three past listings is missing. The other two stay, and the gap is marked.
- The viewer is the owner. The page links the existing photo-takedown help.
- Texas listings follow different display rules. The Play listing's 19 November 2026 notes say Austin listings must show brokerage and source, and that sold prices follow local rules. The mock is an Ontario home, with a banner if a board does not publish sold prices.
- Property days on market appear only when the remaining dates support them. Otherwise the field says they cannot be computed.
- The RECO advertising bulletin is mentioned as a rule for ads, with a line that it does not prove why this listing changed.

**Impact:** Buyers who are one bad record away from distrusting every sold price. HouseSigma's about page says the purpose is trustworthy data, and that the company was first in Canada to make sold prices public ([About](https://housesigma.com/blog-en/about-us/)). The share of listings affected is unknown. Assumption: the harm is trust in the comps that remain, not the count of takedowns.

For the brokerage, an agent can offer to check the board record. The page has to say that this check does not put the price back on the public site. Otherwise it matches the March 2026 accusation that the hole exists to force a conversation.

**Data a real version needs:** A reason code, which support may already store when photos come down; a syndication flag from the board feed; and the sign-in state, which already exists. The public page must not recreate a price it no longer has the right to show.

**v2 and success metrics:** v2 is internal: counts of removals by reason, so leadership can see whether under-ask sales are over-represented. That fits the operations role and stays off the public page. Metrics: the share of incomplete histories that display a cause, and the rate of "this sold price looks wrong" support mail.

**Scores:** AI fluency 3. The easy use of AI is to fill the hole. The prototype is only good if it will not. Depth 5. Sign-in, a privacy takedown, syndication, and advertising consent are different rules that users currently fold into one story. Judgment 4. Trust is the product, and a clumsy version looks like the company fighting a client's privacy. Scope 4. Three states of one history module fit an afternoon. Uncertainty 5. Refusing to guess is the demo. Evidence strong that holes appear, medium on why. About 4 hours.

**Biggest risk:** Compliance may not want a public screen about removals. The version to build explains the hole and does not argue with the takedown.

---

## Top pick

Build Grok-1. Toronto condo buyers are sorting a large, cheaper inventory, and the listing opened on 17 December 2026 still compares a unit with homes nearby rather than with the other units in its building. That comparison changes the offer, and it gives a HouseSigma agent a viewing with the real questions attached.

Grok-2 has the strongest fresh user complaints. Grok-3 has the strongest trust story. Grok-1 is the one to build because the market makes the building the decision, the gap was visible on a live page, and the scope stays inside one screen.

## Ideas considered and dropped

- **Rent-control badge.** One post on 4 January 2026 with 1 point. Commenters already filter on year built elsewhere. The legal test is first residential occupancy after 15 November 2018, plus separate rules for new units in houses ([Ontario](https://www.ontario.ca/page/residential-rent-increases)). A year filter would mislabel homes. Ontario only.
- **Another AI chat.** SigmaAI Chat was on for everyone on 1 December 2026. App notes show a Chat tab in November 2026.
- **Removing the sign-in wall.** The VOW page says TRREB data is for people who may buy, sell, or rent, and may use the brokerage ([VOW FAQ](https://housesigma.com/blog-en/faq/uncategorized/vow-restrictions-for-non-bona-fide-consumers/)). The App Store developer reply on 15 July 2024 said the boards require re-authentication.
- **School-boundary map.** On the Bloor listing, the catchment list includes Keele Street Public School at 0.3 km and St. Josaphat Catholic School at 7.5 km. A 30 November 2023 comment asked for boundaries instead of distant schools ([thread](https://www.reddit.com/r/TorontoRealEstate/comments/1872r8x/real_estate_enthusiasts_wanted/)). Doing this honestly is a boundary-data project, and the far school might be a real wide boundary.
- **Seller cut, hold, or pull slider.** Close. Valuation, predicted days on market, and SigmaEstimate already sit on that job. The useful piece, ignoring the asking price, is already required inside Grok-2.
- **Listing export.** A 2023 comment asked for Excel. The VOW rules restrict commercial use.
- **Dark mode, tracking, blank screens.** Real Play reviews from 14 and 27 November 2026. Engineering fixes. This challenge does not score them.

## Checks that would kill an idea

Signed-in screenshots, from the candidate's account:

1. An active Toronto condo. From the estimate down through the comps. Does a same-building list already exist? Does the fee say what it includes? Does SigmaEstimate show a range, or a single number just under the ask?
2. SigmaAI on that condo. What it answers to "how does this unit compare with the others in the building?" and "does this ask fit a $700,000 budget?"
3. A map search capped at $700,000, and one alert email that arrived over the cap. Do featured homes above the cap stay on the map?
4. A listing whose old photos or sold price disappeared. The empty history, exactly as it reads.
5. An active listing, showing whether predicted days on market and the cash-flow panel are present. If cash flow already compares the building, Grok-1 changes.
