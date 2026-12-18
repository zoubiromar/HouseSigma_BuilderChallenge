# Round 1 research: the agent and brokerage-operations angle

Agent role: agent and brokerage operations. Research date: 17 December 2026 (Toronto). Every "read" date below is 17 Dec 2026 unless noted.

Rules followed: public pages only, no sign-in, no forms submitted, no API calls, human-paced browsing, no commits other than this one report file. Quotes are paraphrased or under 15 words. Where I infer something, it is labelled **Inference**. Where I could not see something, it is labelled **Unknown**.

---

## 0. The short version (read this if you read nothing else)

1. **The agent touchpoint on HouseSigma is thin.** On a logged-out listing, the only agent surface is a sidebar form. It asks for name, phone and email, plus a pre-filled message. It has no date or time, no budget, no timeline, no financing status and no "who is coming". The rental form is identical. The seller consultation form asks for name, phone, email and property address and nothing else. (Checked on a sale listing and a lease listing.) **Inference:** the agent has to re-ask nearly everything by phone.
2. **Responsiveness is the single biggest swing factor in agent reviews.** In the 120 most recent 5-star Trustpilot reviews (14 Sep to 10 Dec 2026), a loose keyword count finds about 56 that mention responsiveness or quick replies. The recurring complaints elsewhere are ghosting and slow replies (Reddit, April and June 2025), and communication gaps (Trustpilot).
3. **Rentals are over-represented in the complaints.** About 10% of the recent 5-star reviews mention renting. About 6 of the 18 readable 1-to-3-star reviews are rental stories (small sample, rough count). The themes: an agent who only booked showings, who stood silent in the unit, who vanished at the deposit stage, or who failed a remote renter.
4. **The brokerage is the business model, and rival portals are dying.** Wahi's consumer site now redirects to a Royal LePage affiliate (I confirmed the live redirect, dated 13 Nov 2026). A trade-press-style article reports Houseful is winding down too (second-hand, not verified by me). **Inference:** features that turn browsing into booked viewings and closed deals matter more to this panel than features that only improve browsing.
5. **The role posting tells you how the panel will judge.** Success is measured as hours saved, turnaround time and error rates. Accuracy and compliance (deal files, FINTRAC records, commission numbers) must not be traded for speed. Tools are built "with" ops admins, brokerage, finance and coaching so people actually adopt them. A prototype with a consumer view, an agent view and an ops view of the same flow speaks to all of that.
6. **My top three seeds from this angle:** (a) a Smart Viewing Request plus Viewing Day Planner, one flow with three lenses; (b) a Response Promise that shows the client who has their request, with a visible fallback and an ops dashboard; (c) a Deal Tracker for after the offer. Details and scores are in section 4.

---

## 1. What I looked at, and what I could not see

**Looked at (public, logged out):**

- Agent directory: Ontario (187 agents), BC (18), Alberta (6). Three full agent profiles (Sammy Kohn, Ellen Ho, Phil Bailey). Filters and sort options.
- Listing pages: one Scarborough condo for sale (138 Bonis Ave, unit 1621) and one Toronto lease (170 Sumach St, unit 521). Both Schedule Viewing and Contact Agent forms (fields and default text only; nothing typed or submitted).
- Seller pages: `/user/sell`, the seller blog post, the Home Valuation page, and the "Complain About Brokerage Services" FAQ form.
- Careers site: home, "join us" agent page, "get leads" agent page, the Licensed Real Estate Agent posting, and the four corporate postings (AI Builder Operations, Product Builder, VP Strategy and Operations, VP Product).
- FAQ: the VOW pages.
- Trustpilot: summary, the 1-to-3-star filter (2 pages), and 6 pages of 5-star reviews (120 reviews).
- Competitors and context: via public pages and web search (links in section 6).

**Could not see (do not assume):**

- Anything behind sign-in: the bona fide consumer questionnaire fields, the automated chat, the agent-matching message, the client's in-app agent view, "My agent" screens, and any "agent change" screen.
- The agent side: the lead claim system, CRM, learning portal, Agent Toolkit, commission and invoice tooling. I only know them from job-page text and a search-index snapshot.
- Glassdoor (blocked by a Cloudflare check) and Indeed (sign-in wall). I did not get around either. I only have a search-engine excerpt of Glassdoor.
- Where the "homes toured" number on agent profiles comes from.
- The logged-out listing page did not show an "expert agents in the area" module, although `llms.txt` describes one. It may be signed-in only or area-dependent. **Unknown.**

---

## 2. Evidence base (facts, with links and dates)

### 2.1 What the agent and brokerage surfaces show today

| Surface | What I saw | Source (read 17 Dec 2026) |
| --- | --- | --- |
| Schedule Viewing (sale) | Fields: name, phone, email, message. Default message names the MLS number and unit. No date, time, party size, budget, timeline or pre-approval field. Footer says the info is shared with registered real estate professionals. Label: "Tour with HouseSigma Agent". | [Bonis Ave listing](https://housesigma.com/on/scarborough-real-estate/1621-138-bonis-avenue/home/DO1w3WqdbmOy8Jg0/?id_listing=NkKJ3JJK0E63d4V6) |
| Schedule Viewing (lease) | Same fields and same default message. No move-in date, occupants, pets, income or references. | [Sumach St lease](https://housesigma.com/on/toronto-real-estate/521-170-sumach-st/home/VaD6p780OOn7wRQr/?id_listing=xLkv3V1Oxj67DBNr) |
| Contact Agent (listing and agent profile) | Same three fields. Default message on a listing: wants more information. Default on an agent profile: "questions about real estate". | Same listings; [Sammy Kohn profile](https://housesigma.com/on/agents/sammy-kohn/) |
| Seller consultation | Name, phone, email, property address. Nothing on timeline, condition, goals or photos. | [Sell page](https://housesigma.com/user/sell) |
| Home Valuation tool | Needs login to get the estimate. The page includes a message that there is no community agent in the area when none exists, so a "community agent" concept exists. | [Valuation](https://housesigma.com/home/estimate) |
| Complain About Brokerage Services (FAQ form) | Asks for the agent's name, province, concerns, and "Should we assign another agent for you?" yes/no. So reassignment is a known flow. | [FAQ form](https://housesigma.com/blog-en/faq/contact-us/complain-about-brokerage-services/) |
| In-app "agent change" | iOS release note 7.32.0 (9 Jan 2026) mentions a smoother UI for requesting agent changes. (Seen in a search-engine excerpt of the App Store page; I could not open the version history myself.) | [App Store](https://apps.apple.com/gb/app/housesigma-canada-real-estate/id1255490256) |
| VOW rule | TRREB data viewers get a mandatory bona fide consumer questionnaire, then a matched HouseSigma agent, possibly an automated chat. Those who say they have no interest are restricted. The rule is described as applying to consumers "with whom HouseSigma is providing direct brokerage services". | [VOW FAQ](https://housesigma.com/blog-en/faq/uncategorized/vow-restrictions-for-non-bona-fide-consumers/), [VOW for agents](https://housesigma.com/blog-en/faq/user-account/vow-restrictions-for-real-estate-agents/) |

### 2.2 The agent directory (I counted all Ontario cards, 17 Dec 2026)

Source: [housesigma.com/on/agents](https://housesigma.com/on/agents/). I clicked "show more" until all 187 were visible and tallied the cards on screen. Counts are mine; the filter counts come straight from the page.

- **Size:** 187 agents in Ontario, 18 in BC, 6 in Alberta. The careers-site agent roster lists about 222 names across all provinces ([careers directory](https://team.housesigma.com/directory/)). I do not know why that exceeds 211.
- **Card fields:** photo, role (Sales Representative or Broker; 27 of 187 are Brokers), languages, top city and its share of deals, top property type and its share, "homes sold", and average price over the last 12 months. One button: Contact [Name].
- **Filters:** Area, Language, Average sale price. **Sort:** only "Default" (described as "our default ranking", criteria unexplained) and "Most homes sold". There is no sort or filter for rating, response time, availability, specialty (rentals, pre-construction, first-time buyers, investors), or client reviews.
- **Experience spread (card "homes sold", 182 cards with a figure):** median 39, mean about 45, max 227. Buckets: 0 to 10 sold, 27 agents; 11 to 25, 38; 26 to 50, 58; 51 to 100, 44; over 100, 15.
- **Mismatch worth noticing:** the card's "homes sold" looks lifetime, while the average price is "last 12 months". On the profile pages: Sammy Kohn 102 sold in total, 23 in the last 12 months; Phil Bailey 160 total, 36 in the last 12 months; Ellen Ho 11 total, 2 in the last 12 months. **Inference:** a consumer reading the card may think an agent is busier (or more experienced) than the last 12 months show. Ellen Ho appears third in the default order despite 2 recent sales, so the default ranking is not simply recent volume. **Unknown:** the ranking logic.
- **Language coverage vs the user base:** the filter shows English 187, Hindi 27, Farsi 26, Punjabi 20, Urdu 18, then Arabic, Gujarati, Russian and Turkish at 6 each, Mandarin 4, Cantonese 2. In BC (18 agents): Mandarin 1, Cantonese 1, Taiwanese 1. HouseSigma has a Chinese-language site and a China-based team ([About](https://housesigma.com/blog-en/about-us/)). **Inference:** either Chinese-speaking clients are served by a small group of agents (a capacity bottleneck), or the directory understates languages. Flag for the coordinator as a hypothesis, not a finding.
- **Area counts (overlapping groupings):** GTA 83, Peel 46, Durham 44, Toronto 41, Halton 36, York 34, Kitchener-Waterloo-Cambridge 25, Barrie area 24, Hamilton 20. Average price bands: under $600K 26 agents, $600K to $800K 58, $800K to $1M 31, $1M to $1.5M 31, $1.5M+ 6.
- **Property mix by agent's top type:** detached 127, condo apartment 42, freehold townhouse 6, other or none 12.

**Agent profile (3 profiles read):** total sold, last-12-month count, average price, top cities, a property-type pie, a map with a "homes sold / homes toured" toggle (Sammy: 743 homes toured vs 102 sold; Phil: 502 toured vs 160 sold), sold listings (addresses behind login), a free-text About, and a contact form. No client reviews, response-time figure or availability on any of the three. Sammy's bio cites self-reported "70+ Five-Star Google Reviews"; Phil's bio quotes reviews in his own words. **Inference:** client praise lives on Trustpilot, not on the agent profile, and reviews often name the agent by first name (so attribution is possible but not shown). **Unknown:** what "homes toured" counts. If agents log tours, HouseSigma already holds showing data.

### 2.3 Agent recruitment and what agents are promised

- **Join-us form** ([join page](https://team.housesigma.com/join-us/)): first and last name, email, phone, primary service area (a list covering ON, BC and AB regions), deals closed in the last 12 months (0, 1-5, 6-14, 15-24, 25+), and licensed yes/no. **Inference:** the brokerage segments recruits by production band at the first touch.
- **Headline stats on the live page:** $500M+ yearly volume, 2.4M active users, 100M+ visits per year, 1.3M downloads. These differ from the About page (2M+ registered users, 5M+ monthly visits) and from an older search-index snapshot of the "get leads" page ($461M+, 2.2M, 92M+, 1.2M). The metrics are defined differently or have grown; do not mix them in the product note without choosing one source.
- **Search-index snapshot of the "get leads" page** (the live page now shows only the headline stats and a plans form): clients who "requested to be connected with a rep", a lead claim system giving agents control, weekly virtual training, CRM, a learning portal, an Agent Toolkit, and support scores of 96.6% (timeliness) and 100% (quality). ([get-leads page, as indexed](https://team.housesigma.com/get-leads/), and a [competitor's comparison citing it](https://www.summitly.ca/careers/why-summitly/housesigma), 7 Dec 2026, which is marketing from a rival brokerage.)
- **Seller blog (6 Mar 2026)** says the managing broker for Ontario is Steven Yanni, and that agents are screened and trained ([blog](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/)).
- **Seller package and fee rules** ([Sell page](https://housesigma.com/user/sell)): 1.5% listing fee; 1% only if priced above $699,995 and bought within six months of the listing agreement; if the seller lists first, 1.5% applies and the 0.5% is rebated after the later purchase closes; the fee is listing-side only, and the buyer-side (co-operating) commission is negotiated separately. **Inference:** the rebate creates a long-lived obligation (up to six months plus closing) that ops must track. A calculator or timeline for it is plausible.

### 2.4 Job postings: what the hiring side says it cares about

All read 17 Dec 2026 at team.housesigma.com ([AI Builder, Operations](https://team.housesigma.com/job_posting/ai-builder-operations/), [Product Builder](https://team.housesigma.com/job_posting/product-builder/), [VP Strategy and Operations](https://team.housesigma.com/job_posting/vp-strategy-and-operations/), [VP Product](https://team.housesigma.com/job_posting/1024969/)).

- **AI Builder, Operations:** internal tools for lead assignment and agent management, agent onboarding and performance, deal and commission processing, board fees and invoices, FINTRAC submissions, and leadership reporting. It lists "internal web tools that make work simpler for our agents" as a basic qualification. Reports to the Senior Director of Sales. Success is set as hours saved or turnaround time, tracked by the builder. It says speed must not cost accuracy or compliance for deal files, FINTRAC records or commission numbers. It says people who do the work should help design and adopt the tools. Interview steps: hiring-manager interview with the Senior Director of Sales, then the invitation-only Builder Challenge. **Deliverables for this role: a problem ticket, a solution, a working prototype and a short presentation.** Then a panel with operations and engineering management, then leadership.
- **Product Builder:** includes "problems that touch both sides of the platform, consumers and the realtors who serve them, and keep the two consistent". That is almost exactly the brief for this agent angle.
- **VP, Strategy and Operations:** owns Brokerage Technology, Sales, HR, and Content and PR; accountable for operational KPIs including agent experience, compliance and sales execution.
- **Note for the coordinator:** the shared brief says "pick any part of the website or app" and "two-paragraph product note". The ops posting says the challenge is "a real problem from HouseSigma's operations domain" and lists a problem ticket among the deliverables. Treat the problem ticket as likely required, and make the prototype's problem statement ops-credible.
- **Culture lines that will shape questions:** evidence over assumptions, ownership end to end, deep not surface-level.

### 2.5 Employee and agent sentiment (thin, handle with care)

- A search-engine excerpt of Glassdoor shows 4.6 out of 5 from 19 ratings, 85% would recommend ([Glassdoor snippet](https://www.glassdoor.ca/Overview/Working-at-HouseSigma-EI_IE1896316.11,21.htm)). I could not open Glassdoor.
- One former sales representative review (8 Apr 2026, via search excerpt) praises the leads and the tech, but alleges managers redirect leads to selected agents and switch off leads for underperformers ([Glassdoor Toronto reviews](https://www.glassdoor.com/Reviews/HouseSigma-Toronto-Reviews-EI_IE1896316.0,10_IL.11,18_IC2281069.htm)). **One anecdote, unverified.** If it reflects a wider belief, then lead allocation transparency is an operations pain point. Do not present it as fact.
- A 2022 Reddit thread has a commenter calling the leads low quality, and others advising a new agent to ask about conversion rates ([r/TorontoRealEstate, 19 Oct 2022](https://www.reddit.com/r/TorontoRealEstate/comments/y7nj6x/help_century21_vs_housesigma_as_my_first_brokerage/)). Old and anecdotal.
- A Reddit thread from July 2025 has commenters guessing HouseSigma takes about half of agent commission; the agent in the thread said the brokerage takes almost all of it ([r/TorontoRealEstate, 6 Jul 2025](https://www.reddit.com/r/TorontoRealEstate/comments/1ltffzh/what_percentage_does_house_sigma_realtors_make/)). Unverified. HouseSigma does not publish its agent split (per a rival brokerage's comparison page, 7 Dec 2026).

### 2.6 Consumer perception of matching and responsiveness

- **Reddit, 24 Apr 2025:** a renter or buyer who inquired through the site says nothing happened and a HouseSigma agent ghosted them. An official HouseSigma account replied within the day, offering to find a different agent by direct message and asking which agent was involved. A later commenter (23 Jun 2025), a renter who moved from Vancouver, says they messaged many agents through the app and nobody replied ([thread](https://www.reddit.com/r/TorontoRealEstate/comments/1k6frl3/how_do_you_get_agents_to_help_you_view_a_unit/)).
- **Reddit, 27 Aug 2025:** a commenter says HouseSigma assigns whichever agent is next to get a lead, and a second says the assigned agent may not be the best fit ([thread](https://www.reddit.com/r/TorontoRealEstate/comments/1n1oglf/any_thought_on_this_unit_and_the_price_also_is_it/)). This is a consumer belief, not proof of how routing works.
- **Reddit, 17 Feb 2022:** commenters say you are auto-assigned an agent, can ask for a reassignment, and are not committed unless you sign a buyer representation agreement ([thread](https://www.reddit.com/r/TorontoRealEstate/comments/suzea9/booking_a_viewing_through_housesigma/)).
- **Inference:** the consumer-visible "who is my agent and when will they answer" moment is a trust gap that HouseSigma already knows about (reassignment form, in-app agent change, an official reply on Reddit).

### 2.7 Trustpilot: what clients say (read 17 Dec 2026)

Source: [Trustpilot HouseSigma page](https://www.trustpilot.com/review/housesigma.com).

- **Headline:** 4.9 out of 5, 1,728 reviews, 520 in the last 12 months. Distribution: 97% 5-star, 2% 4-star, under 1% each for 3, 2 and 1 stars. The company invites reviews and replies within 24 hours typically; it replied to 66% of negative reviews. The company-claimed profile is on a paid Trustpilot plan.
- **Review origin:** of the 120 most recent 5-star reviews I read, 98 carry the "Verified" label and 22 are marked "Unprompted". **Inference:** most reviews come from invitation emails after a service, so review volume is driven by closings and rentals, and a review is a rough proxy for completed jobs.
- **Method (so you can discount it):** I read 6 pages of 5-star reviews (120 reviews, 14 Sep to 10 Dec 2026) and counted keyword hits with loose patterns. A review can hit several themes. These are patterns, not measurements.

| Theme in the 120 recent 5-star reviews | Approx. count |
| --- | --- |
| Responsive, quick, available, answered questions | 56 |
| Patient, explains, guides, educates | 41 |
| Stress-free, smooth, easy | 40 |
| Mentions the app, website or platform | 35 |
| Knowledgeable, market expertise | 29 |
| Buying or purchasing | 28 |
| Selling or listing | 24 |
| "Honest", "transparent", trust | 24 |
| First-time buyer | 19 |
| Paperwork, documents, closing, inspections, conditions | 14 |
| Above and beyond | 14 |
| Renting or leasing | 12 |
| Always available or anytime or late | 11 |
| Negotiation | 4 |
| Showings (the word) | 3 |

- **Pattern (inference):** clients praise communication and calm guidance far more than negotiation or showing logistics. Showings are barely named even though they are the core activity. That suggests viewings work when they happen and are only noticed when they fail.
- **Low-star reviews (1 to 3 stars):** the filter shows about 18 readable reviews across two pages (11 on page 1, 7 on page 2, from 2023 to Oct 2026). About 12 are about agent conduct; about 6 involve rentals; 3 are not about agents (site data, a rant). Themes, with dates:
  - Conditional offer terms and a commission rate that changed from 3% to 3.5% were not explained to a seller (14 Oct 2026). HouseSigma replied asking them to email the agent help address.
  - On the buy side after a good sale, the client got no tailored showing options, was taken to estate sales without warning, and felt the agent only did paperwork. The client also said not to use the same agent for sell and buy (5 Oct 2026).
  - A first-time buyer felt stressed, got slow communication with the sellers' side, and was told to do something they could not legally do themselves (Nov 2025).
  - A remote renter relied on an agent's preview, the listing said "turn key", and the unit was in poor condition (23 Dec 2025).
  - Rental showings where the agent stood by silently (31 Oct 2025); the client got a second agent quickly. A rental client says the agent made up cleaning fees and blocked them (30 Sep 2025). A tenant felt rushed to a quick lease and could not get straight answers (Feb 2024). A tenant said the agent only booked showings, went silent at the deposit, and called after 5 weeks (Oct 2023).
  - A client with another agent was refused service. HouseSigma replied that its agents cannot work with clients who already have representation (9 Jul 2025).
- **What this tells ops (inference):** complaints cluster at handoffs (showing to deposit, accepted offer to conditions, sale side to buy side) and in rentals, where the commission is smallest and the work is mostly logistics. HouseSigma's replies are templated and move the case to email, which is a manual workflow.
- **The platform summary text** on the page (AI-written by Trustpilot) praises helpful, patient agents and, in an older snapshot, "coordinating viewings" and "remote clients". I could not verify the older summary on the live page.

### 2.8 Competitors where consumer and agent work together

| Competitor | Pattern worth borrowing | Source (date) |
| --- | --- | --- |
| **Compass Collections** | A shared board of homes (like a Pinterest board). Agent and client both add homes, comment, and get price and status alerts. Family can be invited. Agent sees how often the client opened each home. Agent can turn the board into a tour. Compass says all the back-and-forth that used to run over email, text and calls lives in one place. | [Inman, 21 Mar 2017](https://www.inman.com/2017/03/21/compass-collections-a-new-collaborative-search-tool-attracts-90-adoption/); [Compass client dashboard video, 8 Jul 2025](https://www.youtube.com/watch?v=9otxdOm3Ziw); [Compass demo](https://www.youtube.com/watch?v=hJyzJHlJ5cU) |
| **Redfin tour booking** | "Schedule a tour" with date and time slots (a lightning bolt marks times an agent is free), in-person or video, notes to the local team, "add homes to tour" for multi-home days. First-time users answer short profile questions (working with an agent, first-time buyer, priorities, move date, relocating) and verify identity. Coordinators schedule; associate agents lead tours; same-day tours are offered. Redfin says a tour makes you its customer and may lead to a buyer agreement. On 15 Dec 2026 Redfin launched Ask Redfin, an AI companion that can schedule tours and connect to agents. | [Redfin: Scheduling a Tour (updated 20 Dec 2023)](https://support.redfin.com/hc/en-us/articles/360001432232-Scheduling-a-Tour); [Buying FAQ (1 Jul 2025)](https://support.redfin.com/hc/en-us/articles/360001433192-Buying-FAQ); [Ask Redfin, 15 Dec 2026](https://www.redfin.com/news/meet-ask-redfin/) |
| **Zillow and ShowingTime+** | Real-Time Touring: the buyer picks up to three time slots from the listing agent's availability. One agent at a time gets a call, has five minutes to accept, and the booking syncs to ShowingTime. Only buyers without an agency agreement and who plan to buy within six months, or whom a model rates as likely, enter this flow. Zillow says tour requesters convert at three times the rate of other actions (its claim). My Agent tour requests arrive by SMS with a booking link. Zillow says buyers tour about 8 homes on average. ShowingTime automates post-showing feedback requests with reminders. The Home by ShowingTime app gives buyers tour details, directions and commute time, and sellers instant feedback. Follow Up Boss added a ShowingTime sync in June 2026. | [Real-Time Touring (Jan 2025)](https://www.zillow.com/premier-agent/real-time-touring/); [My Agent tour requests (Jan 2025)](https://www.zillow.com/premier-agent/my-agent-tour-requests/); [ShowingTime for the MLS](https://showingtime.com/solutions/showings-and-offers/showingtime-for-the-mls); [Home by ShowingTime](https://showingtime.com/solutions/showings-and-offers/home-by-showingtime); [Follow Up Boss, 11 Jun 2026](https://help.followupboss.com/hc/en-us/articles/39713359693847-Schedule-ShowingTime-Tours-from-Follow-Up-Boss) |
| **Wahi (Canada)** | In-app showing requests, a co-buyer mode ("Wahi Together"), agent matching with compared fees and profiles, and local showing assistants who meet clients on site while the agent supports remotely. Agents paid only if the deal closes. **The consumer site was redirected to Johnston and Daniel from 13 Nov 2026** (I confirmed the live redirect). The team is pivoting to a business-to-business valuation service. | [Wahi app listing](https://play.google.com/store/apps/details?hl=en_US&id=com.wahi.app); [Wahi agent sign-up](https://wahi.com/ca/en/real-estate/agent-signup); [live redirect](https://wahi.com/ca/en/); [Luxmore, 19 Nov 2026](https://luxmorerealty.com/julie-wei/news/houseful-and-wahi-shut-down-why-vancouver-buyers-and-sellers-should-rethink-where-they-search--1360) (also reports a Houseful wind-down; second-hand) |
| **REALTOR.ca** | Contact a REALTOR or request a showing, now reachable from the photo gallery; refreshed confirmation screen after contacting an agent or requesting a showing (v4.2603, Mar 2026; v4.26064, Jun 2026); favourites, notes, saved searches. No co-buyer room or agent matching per a 2025 comparison from a vendor blog. | [App Store](https://apps.apple.com/us/app/realtor-ca-real-estate-homes/id408873309); [APKMirror notes, 24 Mar 2026](https://www.apkmirror.com/apk/canadian-real-estate-association/realtor-ca-real-estate-homes/realtor-ca-real-estate-homes-4-2603-release/realtor-ca-real-estate-homes-4-2603-android-apk-download/); [Luxexpose, 11 Sep 2025](https://luxexpose.com/the-5-best-real-estate-listing-apps-for-canadians-looking-for-a-home) |
| **Royal LePage app (launched 25 Jun 2026)** | Full-screen listing slideshows, an AI concierge in 22 languages (the App Store page says 15), agent search, booking and request flows. A brokerage blog for agents describes it as turning casual browsers into high-intent leads. | [Royal LePage blog, 25 Jun 2026](https://blog.royallepage.ca/house-hunting-reimagined-meet-the-new-royal-lepage-app/); [Leading Edge blog, 4 Aug 2026](https://royallepageleadingedge.ca/rethinking-proptech-introducing-the-new-ai-driven-royal-lepage-mobile-app/) |
| **Summitly (Coldwell Banker franchise)** | Its AI assistant Zara can book viewings by chat or voice. This is marketing text from a rival brokerage; features unverified. | [Summitly vs HouseSigma, updated 25 Sep 2026](https://www.summitly.ca/why-summitly/housesigma) |
| **Route and tour planners for agents** | TourTime, Realty-Route, ShowingPilot and Techy Broker order stops by drive time, respect each listing agent's access window, flag tight connections, text listing agents an ETA, and give the buyer a no-account itinerary link where buyers add notes and rank favourites. | [TourTime](https://www.tourtime.app/help), [Realty-Route](https://realty-route.com/), [ShowingPilot](https://showingpilot.com/), [Techy Broker](https://techybroker.com/help/tool-buyer-tour-planner) |

- **What agents say about the showing process (anecdote, not data):** a January 2026 r/realtors post describes about 30% of showings as no-shows and puts the cost at about $43K a year (one agent's math). A vendor blog quotes an 18 to 25% no-show range (vendor claim). Commenters advise requiring pre-approval and a signed buyer agreement first. An August 2026 post from a listing agent complains that buyer agents book through ShowingTime then say nothing; replies say post-showing feedback is rarely returned. ([r/realtors, 17 Jan 2026](https://www.reddit.com/r/realtors/comments/1qf7652/did_the_math_on_noshows_im_losing_43k_a_year/); [r/realtors, 4 Aug 2026](https://www.reddit.com/r/realtors/comments/1vfnff6/uncommunicative_buyers_agents/); [Pitchit blog](https://www.pitchit.ai/blog/real-estate-appointment-no-show-statistics).) These are US-heavy and anecdotal. Use only to show the pain exists, not to size it.

---

## 3. Deliverable 1: Journey maps with a HouseSigma agent

Legend: **Fact** = seen in a source above. **Inference** = my reading. **Unknown** = needs an insider.

### 3.1 Buyer journey (sale)

| # | Stage | What happens on HouseSigma today | Likely pain for the client | Likely pain for the agent or ops |
| --- | --- | --- | --- | --- |
| 1 | Browse and hit the wall | Free browsing; sold prices and some details need a free account because boards require it. **Fact.** | Repeated sign-in prompts (user reports in the shared brief). | Not an agent issue, but this is where the lead is created. |
| 2 | Questionnaire and matching (TRREB data) | A mandatory questionnaire, a matched agent and a possible automated chat. **Fact** (fields **Unknown**). | The user came for data and gets routed to an agent. **Inference:** some feel pestered; some answer quickly to get through. | **Inference:** leads arrive with mixed intent. The agent cannot tell a browser from a buyer without calling. Allocation rules are **Unknown**; outsiders believe "next in line" (Reddit, Aug 2025). |
| 3 | First request (Schedule Viewing or Contact Agent) | Three fields plus a pre-filled line. No time, party, budget, timeline. **Fact.** | **Inference:** the user cannot say what they actually want, and gets a phone call asking everything again. | **Inference:** first call is discovery, not scheduling. Every request looks the same to the agent. |
| 4 | First reply | Speed depends on the agent. | Ghosting and no replies reported (Reddit, Apr and Jun 2025). Quick replies are the top praise on Trustpilot. | **Inference:** no visible SLA; ops cannot see a miss until a complaint. **Unknown** what ops sees internally. |
| 5 | Agent fit and agreement | Reassignment form and in-app agent change exist. **Fact.** A buyer representation agreement is the commitment point (Reddit commenters, 2022). | "Is this agent right for me? How do I switch?" | Switching costs agent time and may create ownership disputes. **Unknown.** |
| 6 | Shortlisting and viewing plan | The user keeps watchlists and "toured" marks privately. **Fact** (private notes). Shared watchlists exist (brief). | Hard to tell the agent which five homes matter; times negotiated by text. | **Inference:** agent assembles the route by hand and chases listing-side windows. |
| 7 | Viewing day | Agent drives, opens doors. | Missing context (estate sale not mentioned; "turn key" not true for a remote renter). | **Inference:** no-shows, late arrivals, wrong homes for the budget. |
| 8 | Debrief | Phone or text. | "Which one did we like again?" | **Inference:** the agent's memory is the system of record; nothing structured feeds the next search. |
| 9 | Offer | Offer dates are in the listing text. Conditional vs firm status confuses buyers (Reddit, 13 Apr 2026, in the shared brief). | Time pressure, unclear terms. | **Inference:** the agent re-explains the same offer concepts for every client. |
| 10 | Conditions to closing | Paperwork, deposit, inspection, financing, lawyer. | "What is due and when?" Complaints about confusing paperwork and timelines (Trustpilot, Nov 2025). | Document chasing; FINTRAC-related records, board fees, commission processing sit on the ops side. **Fact** (posting). |
| 11 | After closing | Trustpilot invitation (most recent reviews are marked verified). | Rarely an issue. | Review attribution to the right agent is manual. **Inference.** |

### 3.2 Seller journey

| # | Stage | Today | Likely pain (client) | Likely pain (agent, ops) |
| --- | --- | --- | --- | --- |
| 1 | Curiosity | Valuation tool needs login; "claim your home" exists. **Fact.** | Estimate trust issues (shared brief). | Weak signal of intent. |
| 2 | Consultation request | Name, phone, email, address. **Fact.** | Nothing about why or when they sell. | **Inference:** agent walks in blind. |
| 3 | Plan and fee | 1.5% / 1% bundle rules, co-op commission separate, rebate after later purchase closes. **Fact.** | Complicated rules; one reviewer reports a rate and conditions surprise (Oct 2026). | Ops must track the six-month window and the rebate. **Inference.** |
| 4 | Prep and marketing | Photos, brochures, floor plans, signs, open houses, virtual tours included. **Fact.** Staging is agent-dependent (a seller praised an agent who staged and cleaned). | Not knowing what to do before photos. | Agents vary in how much prep guidance they give. **Inference.** |
| 5 | On market | Featured placement on the home page. **Fact.** | Waiting without feedback. | Collecting buyer feedback is hard industry-wide (r/realtors, Aug 2026). |
| 6 | Offers | Multi-offer decisions. | One reviewer said the agent gave no advice between two offers (Oct 2026). | Advice is not logged. **Inference.** |
| 7 | Conditions and closing | As buyer. | A seller said conditional terms were not explained (Oct 2026). | Compliance and documents. |
| 8 | Next purchase | Bundle rebate depends on this. | "Do I still qualify?" | Cross-sell and revenue timing. |

### 3.3 Rental journey (renter or landlord)

| Stage | Today | Pain |
| --- | --- | --- |
| Find a lease listing | "For Lease" toggle, rent comps, estimated rent. **Fact.** | None specific. |
| Request viewing | Same three-field form as for sale. **Fact.** | **Inference:** no move-in date, occupants, pets or income, so the agent cannot judge fit. |
| Viewing | Agent attends. | Passive agent; unit condition. Remote renters depend on the agent as their eyes (Trustpilot, Dec 2025). |
| Application and deposit | Agent coordinates with the listing side. | Agent vanishes after showings (Oct 2023); fees disputed (Sep 2025). |
| Move-in and after | Not covered. | Complaints surface late and publicly. |

**Inference:** rentals are the lowest-fee work and the most logistics-heavy, so they are where a product can create the most relief per agent hour. The Trustpilot rental stories above are the evidence.

### 3.4 Remote and overseas clients

Remote clients appear in the reviews (a Vancouver mover on Reddit; the "turn key" renter). Language support looks thin for Chinese languages in the directory (section 2.2). **Inference:** this is a service gap, but I have no data on how many clients are remote.

---

## 4. Deliverable 2: Where the consumer UI can ease agents' lives

| Friction (evidence) | Consumer-side UI fix | What the agent or ops gains | Metric a panel would accept |
| --- | --- | --- | --- |
| The first call starts from zero (3-field form). | A progressive "viewing brief" that is pre-filled from the user's own watchlist, notes, saved filters and chat; every field optional; unknown stays visibly unknown. | Agent starts with who, when, what matters. | Share of requests with a time window; first-call-to-booked-viewing rate; minutes per request. |
| Ghosting and slow replies (Reddit, Trustpilot). | A status page after submit: who has the request, promised reply time, automatic fallback. | Ops sees misses before the client posts about them. | Time to first reply; reassign rate; negative review rate per 100 closings. |
| Mixed-intent leads from the questionnaire. | A client-owned readiness card the user can edit and see. | Agent triage in seconds. | Lead-to-viewing conversion by readiness level. |
| Viewing days are built by hand. | Route and timeline planner on the shortlist; itinerary link for the client. | Fewer messages; fewer wrong-time arrivals. | Messages per viewing day; on-time rate; no-show rate. |
| Showings fail on context (estate sale, unit condition). | Per-listing question checklist and a remote-viewing shot list. | Fewer surprises, fewer complaints. | Complaints mentioning condition or surprise terms. |
| Debriefs live in the agent's head. | Post-viewing swipe card feeding the next recommendations. | Structured memory; faster narrowing. | Viewings per offer; time from first viewing to offer. |
| Offers are explained from scratch every time. | An offer intent sheet the client fills before the call. | Faster offers; fewer misunderstandings on terms. | Time from "want to offer" to submitted. |
| Handoffs fail after the offer. | A client deal tracker driven by the agent's one-tap updates, with a deal-ready checklist (including ID). | Fewer "where are we" messages; cleaner compliance trail. | Messages per deal after acceptance; days to complete the document checklist. |
| Fee rules are complex (bundle, rebate, co-op commission). | A timeline calculator that shows the rules and the unknowns. | Fewer disputes; ops can see the rebate clock. | Fee-related complaints; rebate processing time. |
| Rentals get low attention. | A renter pass: one card with move-in date, occupants, pets, income range, documents ready. | Faster qualification; less time per lead. | Rental viewings per signed lease; agent hours per lease. |
| Language fit. | Bilingual brief and thread (client's language on screen, English to the agent). | Any agent can serve more clients. | Share of Chinese-language requests served within promised time. |

---

## 5. Deliverable 3: Fifteen idea seeds

Format for each: pitch; who gains what; where it plugs in; what the 4-hour prototype shows; "already considered?" with reason; the main edge case the prototype should show. Scores at the end are my judgement on six rubric items (1 to 5; higher is better): (a) low chance it was already considered and dropped, (b) eases users' or agents' lives, (c) builds on an existing surface, (d) brokerage panel appeal, (e) visual and interactive wow, (f) feels like a builder's idea rather than a professional's.

**Seed 1. Viewing Day Planner**
- **Pitch:** turn "Watch" and "toured" lists into a day plan. Drag up to six homes into a timeline; see drive time between stops as bars on a map; see each listing's access window (or "to be confirmed"); share one itinerary link.
- **User gains:** one clear plan for the day, shareable with a partner. **Agent gains:** the route and times arrive already ordered; fewer messages.
- **Plugs into:** the watchlist and the Schedule Viewing sidebar. A "Plan a day" button replaces one-home booking.
- **Prototype wow:** animated route on a map, a timeline that re-flows when you drag a stop, conflict warnings (two homes 40 minutes apart in 10 minutes), and an agent-side view of the same plan.
- **Already considered?** Probably not for the consumer side. Real windows need listing-side availability that HouseSigma may not have for other brokerages' listings, so the prototype should request windows rather than pretend to hold them. Competitors: Redfin "add homes to tour", Compass tours, TourTime and similar agent tools.
- **Edge case to show:** a home with no known window; a home that goes under offer mid-planning; two listings in one building.

**Seed 2. Smart Viewing Request**
- **Pitch:** replace the three-field form with a brief the user barely types: preferred windows on a mini calendar, who is coming, two or three suggested questions from the listing (fee inclusions, parking, exposure), and an optional readiness chip. Everything is pre-filled from what the user already did on the site.
- **User gains:** fewer repeated questions. **Agent gains:** a one-screen brief card instead of a name and number.
- **Plugs into:** the Schedule Viewing sidebar on every listing.
- **Prototype wow:** a before/after toggle of the form and the agent's brief card; the card marks missing fields "not provided" and never guesses.
- **Already considered?** Likely considered; the short form probably protects conversion. The difference is that nothing is mandatory and the fields fill themselves, so friction does not rise. Say that in the note.
- **Edge case:** logged-out user (no history to pre-fill); a user with several homes in the cart.

**Seed 3. Readiness Passport**
- **Pitch:** a client-owned profile card (budget range, timeline, areas, must-haves, language, co-buyers, financing status) built from behaviour the user can see and edit, then sent to the matched agent. A completeness ring shows what is missing.
- **User gains:** control and a better match. **Ops gains:** a triage and routing signal replacing guesswork.
- **Plugs into:** the VOW questionnaire step and the account page.
- **Wow:** a card that "flips" between what the user told us and what we inferred, with an edit-in-place pass.
- **Already considered?** The questionnaire exists (contents unknown), so overlap is likely. The difference is transparency: show what was inferred and let the user correct it; label privacy choices.
- **Edge case:** a user who refuses to share; an inference that is wrong.

**Seed 4. Instant-Book Slots on HouseSigma-listed Featured Listings**
- **Pitch:** where HouseSigma itself holds the listing (it gets the Featured placement), show real open viewing slots, e.g. "3 of 8 left this weekend", and let the user book one. For all other listings, keep the request form.
- **User gains:** certainty. **Agent gains:** listing agent controls availability; fewer phone tags. **Ops gains:** a direct link from featured exposure to booked viewings.
- **Plugs into:** the Featured Listing card and listing page.
- **Wow:** a slot grid that fills as other (mock) people book; a seller-side live view.
- **Already considered?** Possibly; seller privacy, safety and showing-instruction rules may be why not. The difference: only for own listings where HouseSigma controls the calendar.
- **Edge case:** the home sells before the slot; a slot cancelled by the seller.

**Seed 5. Response Promise**
- **Pitch:** after a request, show a status ring: "Matched to [agent]. Reply promised in 15 minutes in business hours." If the clock runs out, the ring hands over to the next agent and tells the user. Outside business hours it says so honestly.
- **User gains:** no black hole. **Ops gains:** a visible SLA and a dashboard of misses; ties to the "timeliness" metric HouseSigma already advertises to agents.
- **Plugs into:** the thank-you screen after Schedule Viewing or Contact Agent.
- **Wow:** the countdown ring and the handoff animation; an ops panel with a live queue and a heatmap of response times.
- **Already considered?** Internal timing likely exists (the "timeliness" score suggests measurement). Making it public is the risk: agents may resist public promises, and a miss looks bad. The prototype should show how the promise only appears when capacity is known and degrades to "we are matching you".
- **Edge case:** no agent available; the client replies at midnight.

**Seed 6. Agent Match Studio**
- **Pitch:** instead of "an agent will contact you", show the top three agents with a "why matched" strip drawn from the directory's real fields (languages, share of deals in the user's property type and area, average price band), plus a one-tap "not a fit, switch".
- **User gains:** feels chosen, not assigned. **Ops gains:** the brokerage keeps routing control (suggestions come from a pre-approved capacity list) while reducing reassignment complaints.
- **Plugs into:** the agent directory and the post-questionnaire match step.
- **Wow:** animated cards re-sorting as the user taps preferences; a visible "no good match, here is a broader group" state.
- **Already considered?** Lead assignment is a brokerage lever, and fairness among agents matters, so open choice may have been avoided. This version suggests but does not hand control to the client.
- **Edge case:** Mandarin or Cantonese request with only a few agents (real data point); an agent at capacity.

**Seed 7. Rental Move-In Pass**
- **Pitch:** a wallet-style card a renter builds once: move-in date, occupants, pets, income range, references, documents ready. It attaches to every rental viewing request and can be shared as a link.
- **User gains:** faster approvals. **Agent gains:** qualified rental requests and less back-and-forth per unit.
- **Plugs into:** the For Lease listing page form and the account page.
- **Wow:** a pass that "fills up" with ticks as documents are added; a landlord-facing preview.
- **Already considered?** Rentals are low-fee, so it may have been deprioritised. The difference: it reduces agent hours per lease, which is exactly the cost that makes rentals unattractive.
- **Edge case:** sensitive data; the pass states what is shared and with whom.

**Seed 8. Remote Viewer Shot List**
- **Pitch:** a "show me on video" option where the client picks what to see (water pressure, balcony view at dusk, noise, closet space). The agent gets a shot list on their phone and returns clips and photos into a short viewing report on the listing.
- **User gains:** remote buyers and renters can decide with evidence. **Agent gains:** a structured task instead of a vague video call; documented condition findings.
- **Plugs into:** the Schedule Viewing form as a "video viewing" mode.
- **Wow:** a checklist that completes as clips come in, and a report page with before/after of the shots.
- **Already considered?** Video tours exist in the seller package, but a client-directed shot list is different. Risks: filming consent and listing-agent rules.
- **Edge case:** the owner or tenant refuses filming; poor signal.

**Seed 9. Viewing Debrief**
- **Pitch:** after a viewing the app offers a 30-second swipe card (loved, liked, concern chips, deal-breaker flag, voice note). The result updates a taste profile that re-ranks the remaining shortlist.
- **User gains:** better next suggestions and a memory of why. **Agent gains:** structured feedback in place of a phone summary.
- **Plugs into:** the existing "I've toured this home" mark and My Notes.
- **Wow:** a radar chart of what the user has liked across homes; the shortlist re-sorts live.
- **Already considered?** Toured marks and notes exist, so a basic version may be seen as covered. The difference is structure and feedback to search.
- **Edge case:** user skips it; conflicting partner debriefs.

**Seed 10. Seller Feedback Pulse**
- **Pitch:** aggregate the buyers' own debrief answers (anonymised) into a seller dashboard: how many viewed, common concerns, price perception. The listing agent uses it to propose a price or prep change.
- **User gains:** sellers see what is happening. **Agent gains:** evidence for a price conversation without chasing other agents for feedback.
- **Plugs into:** the seller view of a HouseSigma-listed home (the account's "claim your home" area is the nearest existing surface).
- **Wow:** a live board with chips and trend lines; small-sample warnings.
- **Already considered?** The industry standard is feedback from buyer agents, which agents say they rarely return (r/realtors, Aug 2026). Getting it from the buyer's own app is new, but only works at scale and with consent.
- **Edge case:** fewer than five responses (show "too few to share"); a rude comment.

**Seed 11. Offer Intent Sheet**
- **Pitch:** for listings with an offer date, a countdown room that gathers the client's intent: comfortable range, walk-away price, conditions they will or will not accept, closing date, deposit ready. It sends a one-page sheet to the agent. It does not draft an offer.
- **User gains:** clarity under time pressure. **Agent gains:** the first offer call starts with decisions, not definitions.
- **Plugs into:** listings with an offer date and the mortgage calculator.
- **Wow:** a countdown, sliders with a price history context from listing history, and a plain-language "what conditional means" drawer.
- **Already considered?** Offers are legal and agent territory, which is probably why it was avoided. The framing as intent, not an offer, is the difference.
- **Edge case:** the offer date is in text only; the sheet says "not verified".

**Seed 12. Deal Tracker**
- **Pitch:** after acceptance, a delivery-tracker style timeline: conditions, deposit due, inspection, financing, lawyer, ID verification, closing. The agent advances steps with one tap; the client sees "what is next, who owes what". Sellers on the bundle also see the rebate clock.
- **User gains:** calm. **Agent gains:** fewer "where are we" messages. **Ops gains:** the deal file's state in one place, with the compliance step (ID records) visibly gating the next step.
- **Plugs into:** the account page and agent profile; needs back-office data in reality, so the prototype uses mock data.
- **Wow:** an animated tracker, a three-lens switch (client, agent, ops) over the same deal.
- **Already considered?** Back-office tooling probably exists in some form (**Unknown**), and wiring it to consumers is heavy. In a 4-hour prototype with mock data it is feasible and strongly speaks to the role.
- **Edge case:** a missed deadline; a document rejected; show "unknown" when the agent has not updated.

**Seed 13. Sell and Buy Bundle Planner**
- **Pitch:** an interactive timeline that places the listing date, sale closing and purchase closing on a six-month bar and shows the fee at each combination (1.5% or 1%), the rebate amount, and a clear note that the buyer-side commission is separate. A rebate countdown continues after listing.
- **User gains:** no surprises. **Agent gains:** the rules are explained once, correctly. **Ops gains:** the rebate window becomes data.
- **Plugs into:** the Sell page.
- **Wow:** a draggable timeline with the fee and rebate animating; a "does not qualify" state with the reason.
- **Already considered?** The text exists, so a calculator may have been thought of. The timeline and the visible unknowns are the improvement. It also speaks directly to the commission-surprise complaint.
- **Edge case:** price at or below $699,995; list-then-buy ordering.

**Seed 14. Open House Fast-Pass**
- **Pitch:** a QR check-in for open houses hosted by HouseSigma agents. A signed-in visitor taps to check in, chooses what to share and how often to be contacted, and the agent sees a live visitor board.
- **User gains:** no clipboard, control over follow-up (a Reddit commenter complains about being flooded after sign-ins). **Agent gains:** structured leads and an automatic follow-up.
- **Plugs into:** the open-house tag on a listing and the app.
- **Wow:** a live roster, interest levels from the visitor's watchlist history.
- **Already considered?** Open house sign-in tools are standard in the industry; the account-linked, consent-first version is the difference.
- **Edge case:** logged-out visitor; consent withdrawn.

**Seed 15. Bilingual Brief**
- **Pitch:** the client writes in their language and the agent sees English with a small glossary of real-estate terms, and the reverse. The first-contact brief is also translated.
- **User gains:** service in their language even if few agents speak it. **Agent gains:** serve more clients. **Ops gains:** helps with a possible Chinese-language capacity gap.
- **Plugs into:** the Contact Agent form and SigmaAI chat.
- **Wow:** a split-screen thread with translation toggle and confidence markers on legal terms.
- **Already considered?** Possibly handled by chat translation; legal and accuracy risk is a reason to avoid it. The prototype should show flagged terms and "ask a human" states.
- **Edge case:** untranslatable legal terms; a mixed-language message.

### 5.1 Scores (my judgement; not data)

| # | Seed | (a) | (b) | (c) | (d) | (e) | (f) | Total /30 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Viewing Day Planner | 4 | 5 | 4 | 4 | 5 | 5 | 27 |
| 2 | Smart Viewing Request | 3 | 5 | 5 | 5 | 3 | 4 | 25 |
| 3 | Readiness Passport | 3 | 4 | 4 | 4 | 4 | 4 | 23 |
| 4 | Instant-Book Slots | 3 | 5 | 4 | 5 | 4 | 4 | 25 |
| 5 | Response Promise | 3 | 5 | 4 | 5 | 4 | 4 | 25 |
| 6 | Agent Match Studio | 3 | 4 | 5 | 4 | 4 | 4 | 24 |
| 7 | Rental Move-In Pass | 4 | 4 | 3 | 3 | 4 | 4 | 22 |
| 8 | Remote Viewer Shot List | 4 | 4 | 3 | 3 | 4 | 5 | 23 |
| 9 | Viewing Debrief | 3 | 3 | 4 | 3 | 4 | 4 | 21 |
| 10 | Seller Feedback Pulse | 4 | 4 | 3 | 4 | 4 | 5 | 24 |
| 11 | Offer Intent Sheet | 3 | 4 | 3 | 4 | 3 | 3 | 20 |
| 12 | Deal Tracker | 3 | 5 | 3 | 5 | 5 | 4 | 25 |
| 13 | Bundle Planner | 3 | 4 | 5 | 4 | 3 | 5 | 24 |
| 14 | Open House Fast-Pass | 3 | 3 | 3 | 3 | 3 | 3 | 18 |
| 15 | Bilingual Brief | 3 | 4 | 3 | 4 | 3 | 4 | 21 |

**Also seen, not scored (near misses):** a status-certificate reader for condos (liability and legal-advice risk; overlaps the Grok-1 same-building idea from step 1); a Compass-style shared shortlist board with an agent seat (HouseSigma already has shareable watchlists, so the gain is mostly adding the agent seat and votes).

### 5.2 How I would combine them if the coordinator wants one prototype

The three highest scorers that fit together in one four-hour flow are Seeds 1, 2 and 5: the client plans a viewing day (1), sends a brief that fills itself (2), and sees who has it and when they will reply (5). Build one mock listing set, three lenses (client, agent, ops), and a toggle to show missing and unknown data. Seed 12 is the strongest alternative if the coordinator wants the deal side instead; it fits the ops posting best but needs more mock back-office states.

**Scope guardrail:** if the combined prototype grows past one flow, cut to Seeds 2 and 5 and the ops view only. Deliberately leave out: real scheduling, real availability, payments, legal documents, and any real data.

---

## 6. Deliverable 4: What the brokerage operations panel would most value

Evidence is the posting text and public facts above; the panel's actual preferences are **Unknown**. Everything here is inference from those sources.

1. **Measured operational outcomes.** The posting names hours saved, turnaround time, and error rates. Put a "what we would measure" panel in the prototype: time to first reply, requests with a time window, messages per viewing day, viewings per offer, reassign rate, deal checklist completion.
2. **Accuracy and compliance shown, not claimed.** The posting says deal files, FINTRAC records and commission numbers must not become faster at the cost of being wrong. A prototype that shows audit stamps, "unverified" states and gated steps will read as attention to detail. Avoid pretending to hold data HouseSigma does not (listing windows, agent calendars).
3. **A view for the people who run the brokerage.** The role partners with ops admins, brokerage, finance and coaching. Add an ops lens: a live queue, SLA misses, an agent workload bar, and a lead-quality indicator. The reply to "how would this get adopted?" is "ops admins see their own screen".
4. **Agent adoption by design.** The posting stresses that the users help design the tools and adopt them. Show why an agent would want it: fewer calls, fewer surprises, better prepared clients, not extra data entry. One-tap agent actions matter.
5. **Both sides stay consistent.** The Product Builder posting names consumers and realtors together. Showing the same record from both sides signals that.
6. **Viewings, lead quality and smoother deals.** HouseSigma earns through the brokerage. The Wahi redirect (Nov 2026) shows what happens to portals that browse without closing. Anything that turns a visit into a booked viewing, or a booked viewing into a deal, earns attention.
7. **Handling the unknown.** Official criteria include uncertainty. Show "agent not available", "listing window unknown", "document not uploaded", and "we do not know why this lead has no phone number" in the UI.
8. **Evidence in the problem ticket.** The ops deliverables include a problem ticket. Use verifiable facts: the three-field form, the review counts, the Reddit ghosting posts, and HouseSigma's own reassign form. Mark inferences. The Glassdoor lead-allocation claim is a single anecdote; use it only as a question to ask, never as a finding.
9. **Judgment on what to leave out.** Real scheduling, real calendar integration, payments, ID capture, and legal documents are out of scope for a four-hour prototype; say so, and say what v2 would add (calendar sync with listing-side tools, an agent app, a real queue).
10. **People who will be in the room.** Senior Director of Sales (hiring manager), ops admins, brokerage, finance and coaching, engineering management, then the CEO (the postings list these). **Inference:** the Senior Director of Sales will care most about speed to first contact and viewing volume; ops admins about manual work removed and error reduction; engineering about staying "within the agreed layer" (the posting wording); the CEO about evidence and first-principles reasoning (the culture page).

---

## 7. Open questions for an insider (or for the candidate to flag as assumptions)

1. What fields does the bona fide questionnaire collect, and how is the match made (round robin, claim pool, capacity)?
2. Does HouseSigma log showings, or does "homes toured" come from client marks?
3. How is the agent directory's default ranking set?
4. What does ops see today for lead response time and reassignment?
5. How many Chinese-language clients are there versus agents who speak Mandarin or Cantonese?
6. Do HouseSigma-listed Featured homes have a showing system the brokerage controls?
7. Who tracks the bundle rebate, and how?

---

## 8. Source list (all read or searched on 17 Dec 2026 unless noted)

HouseSigma: [agent directory (ON)](https://housesigma.com/on/agents/), [BC](https://housesigma.com/bc/agents/), [Sammy Kohn](https://housesigma.com/on/agents/sammy-kohn/), [Ellen Ho](https://housesigma.com/on/agents/ellen-ho/), [Phil Bailey](https://housesigma.com/on/agents/phil-bailey/), [Sell page](https://housesigma.com/user/sell), [seller blog, 6 Mar 2026](https://housesigma.com/blog-en/five-great-reasons-why-you-should-sell-your-home-with-housesigma/), [valuation](https://housesigma.com/home/estimate), [About](https://housesigma.com/blog-en/about-us/), [VOW FAQ](https://housesigma.com/blog-en/faq/uncategorized/vow-restrictions-for-non-bona-fide-consumers/), [VOW for agents](https://housesigma.com/blog-en/faq/user-account/vow-restrictions-for-real-estate-agents/), [complaint form](https://housesigma.com/blog-en/faq/contact-us/complain-about-brokerage-services/), [llms.txt](https://housesigma.com/llms.txt), listings linked in section 2.1. Careers: [home](https://team.housesigma.com/), [join us](https://team.housesigma.com/join-us/), [get leads](https://team.housesigma.com/get-leads/), [directory](https://team.housesigma.com/directory/), postings linked in 2.4. Reviews: [Trustpilot](https://www.trustpilot.com/review/housesigma.com), Reddit threads linked in 2.5 and 2.6, Glassdoor excerpts in 2.5. Competitors and agent-pain sources linked in 2.8. Victor Chen on SigmaAI Chat (1 Dec 2026), as cited in the shared brief; the Director of Product also says he will watch how many chats end in a decision the user acts on ([LinkedIn](https://www.linkedin.com/posts/victorchenli_three-months-into-my-role-at-housesigma-activity-7533652160199405568-mGdB)).

**Caveats to carry into the merged report:** Trustpilot counts are from my own keyword tally and a rough count of the low-star filter; the directory tallies are from the 187 cards visible on 17 Dec 2026 and will drift; the older "get leads" text comes from a search-index snapshot; Houseful's wind-down is second-hand; Glassdoor and Indeed were not readable; signed-in HouseSigma surfaces were not seen.
