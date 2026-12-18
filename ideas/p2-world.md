# S2 phase 2 — world check

2026-12-18, America/Toronto, inside the Phase 2 window. Role: S2. No scores. K10 was not opened. HouseSigma was not opened. The browser and Chrome were not used. Sites whose terms ban automated access were not browsed. Comparisons use `notes/S1.md` and `notes/S2.md` only. The ten behaviours are the ones in the brief, as the product map records them.

## Behaviours

### 1. A valuation form that shows a recruiting message before an address is entered

**Unknown.** S1's Zolo sequence starts with an address already entered: a value range, then an optional custom estimate that the help article says connects the person to an agent for a comparative market analysis. S1's Strata note is a request for a valuation from a listing. S2 has no valuation form. A recruiting line while the address is still empty is not in these notes.

### 2. An estimate that will not explain itself on the number, while a help article explains the method

**Inferred.** These notes do not describe a silent home-value figure whose method lives only in a help article. Rightmove puts a sources control on the comparison reply, and the help text names the listing, Google for the area, and Land Registry sold prices. Google Flights' help attaches a click that lists the factors to the "less than usual" tip, with a separate article for the tips. Zolo's help article calls the range a starting point and not a bank appraisal, and that note stops before saying whether the number itself speaks. The inference is only that those three explanations sit on a reply, a fare tip, or a help article.

### 3. A mortgage calculator that silently switches between list price and an automated estimate

**Unknown.** S1's Zoocasa calculator is a page where the person enters the price. REALTOR.ca's payment calculator is opened from a listing or the app menu. S2's money notes are a credit-linked target price, a preapproval started from chat, an energy-plan comparison, and a checkout price. A calculator that fills from the list price when an estimate is missing, and from the estimate when one exists, is not in these notes.

### 4. Cash flow that treats missing rent as zero

**Unknown.** S1's money cluster past a mortgage payment is land transfer tax, a stress-test payment, cash to close, and legal fees. S2 has no rent line inside a cash-flow sum. Treating a missing rent as zero is not in these notes.

### 5. A map pin that is a type-letter plus price when alone, and a count when clustered, with no legend

**Unknown.** S2's only map-price note is the June 2026 NOS line that Funda's search map would soon show asking prices in the manner of a hotel map, and that note leaves whether it shipped as unknown. It does not mention a type letter, a cluster count, or a legend. S1's map notes are place pins for work or family, a travel-time area, drive times, and transit lines in unaffiliated articles.

### 6. A sold layer described as purple pins at max zoom

**Unknown.** S1 records sold prices as listing facts: REALTOR.ca in some regions, and Zolo's sold history in the Greater Toronto Area, with further regions left unknown. S2 has no sold-pin layer. Purple pins that appear only when the map is zoomed all the way are not in these notes.

### 7. A community recommender framed as investment (school, growth, yield, land) rather than commute

**Inferred.** A community form whose frame is an investment start, with school, growth, rental yield, and land, is not described. What S1 groups instead is commute or travel time (Royal LePage's travel-time search, Dibz's drive times, Rentals.ca's commute line, REALTOR.ca neighbourhood insights), school-name search in the REW and Royal LePage articles, and Strata building ranks for value, price growth, and rental yield. S2 adds RealAssist mapping a morning from an address (school, coffee, office). Those documented tools are a commute, school, or building-rank frame.

### 8. Help screenshots that show a navigation the product no longer has

**Seen in our notes.** Domain's Check-in help page says the feature has been removed from the Domain app and then still prints the old how-to steps. S2 calls that page internally inconsistent and treats the removal sentence as the live fact. That is help still teaching a path the product no longer has. The note is leftover written steps. It does not describe a screenshot of a header.

### 9. A list headline that stays at the unfiltered total after a keyword filter

**Unknown.** Both files mention filters (pets, a building amenity, a school name). A result headline that stays on the unfiltered total after a keyword is not in these notes.

### 10. A fee (1% / 1.5%) published on a sell page and missing from the agent card

**Unknown.** S2's nearest fee is on a purchase path. Opendoor's help article, updated 30 April 2026, describes Checkout as a self-serve purchase at 1% under the list price with no agent commission, and tells the person to call or email where Checkout is absent. S2 marks the "23 states" count in that article as unverified for 18 December 2026. That note is not a listing-side commission, and it is not an agent card. S1's agent notes (a designation filter, an assistant that names a local agent) include no fee.

## Sparks

Each spark takes one pattern already written in S2 and sets it on one of the behaviours above. It is not a copy of that platform's feature. Verdicts are guesses from these notes and the product map. They are not scores. The purple sold layer (6) and the stuck headline (9) stay as Unknown checks: S2 has no sold-pin pattern and no result-count pattern to twist.

### WD1. The question mark says the FAQ sentence

The question mark beside SigmaEstimate, estimated rent, and yield shows the sentence the FAQ already uses: a starting point from the long-term trend and nearby comparables. That sentence is what the mark shows.

- **Where:** Listing, Home value, the question marks on the October condo (estimate about $633,000, rent about $2,776, yield about 2.98%).
- **Verdict guess:** partly covered. The FAQ already states the method. On that condo the question marks showed no sentence on hover or click.
- **From:** S2, Funda, Virtuele Styler (2026-09-09): the restyled photo carries a label that it is inspiration and can differ from the real room, and that it does not show a renovation. The spark uses the label-on-the-object pattern and HouseSigma's own FAQ sentence. It leaves out the six styles, the slider, and the agent's off switch.

### WD2. The payment names which price it used

The mortgage calculator names the role of the home price it is using, list or estimate, and keeps the other dollar beside that line. On a listing whose estimate is empty, the line reads that the payment is using the list price.

- **Where:** Listing, mortgage calculator, the home-price field. The day-of listing used the list price. The October condo's field was the estimate, about $633,000, against a list price of about $669,000.
- **Verdict guess:** real gap. The walk records the switch and no sentence that names it. Neither outsider file describes this switch.
- **From:** S2, Zillow, Experian-linked BuyAbility (2026-11-17): the link is described with two boundaries, no effect on the credit score and no requirement to take a Zillow Home Loans loan. The spark keeps the "say what this money figure is bound to" pattern and leaves out the credit file.

### WD3. Missing rent stays withheld

When estimated rent reads insufficient data, cash flow leaves that row as it is and withholds the loss circle. The row says the rent figure is withheld in this view.

- **Where:** Listing, mortgage calculator, cash flow, on the day-of condo where rental income was $0 and the circle read as a loss of the whole monthly cost.
- **Verdict guess:** real gap. Missing rent was drawn as zero. Neither outsider file describes a withheld rent row.
- **From:** S2, Matterport, side-by-side beta (help updated 2026-05-13): the automatic measurement overlay is withheld in the comparison even when the parent models have it, and the help says so. The spark keeps the withheld-and-said pattern and leaves out the two synced models.

### WD4. A line that names only this frame's pins

A line under the map names the type letters on the pins in this frame and reads the orange badge as a count of homes in that spot. The line is limited to the letters and the count this frame is showing.

- **Where:** Map search, the teal single pins (type letter plus price; the walk saw C, and earlier D and V) and the orange cluster count.
- **Verdict guess:** unknown. The map notes describe the letter, the price, and the count, and they never mention a legend. The graduation-cap control was not opened, so a key could still sit there.
- **From:** S2, Rightmove, Ask Rightmove help (read 2026-12-18): a sources control on the reply, with the help text naming where those words come from. The spark keeps "name the sources of what is on this screen" and leaves out the five-home table and the extra comparison row.

### WD5. One question before the side panel

Home Valuation asks one question before the side panel: buying, selling, or working as a realtor. The panel waits until an address is entered, and the realtor wording appears when that answer is the one chosen.

- **Where:** Sell, Home Valuation (`/home/estimate`). Signed out, with the address still empty, the side panel already said there was no community agent and asked if the reader is a realtor.
- **Verdict guess:** real gap. The recruiting line is on the empty form. S2 has no valuation form that does this, and S1's agent handoff for a valuation comes after a range or from a listing.
- **From:** S2, Zillow, moving hub (2026-06-23): the hub starts with one question, "Are you buying, selling, both, or just browsing?" The spark keeps the opening question and retargets the answers at this form. It leaves out the four milestones and the tasks that move on their own.

### WD6. The old header names sit under a live picture

The daily-watch article uses the live header as its picture: Map Search, Market Trends, Sell, Agents, Tools, Log In, Join. Under the picture, a short list records Watched List, Notification, Email, and SMS as the retired names.

- **Where:** FAQ, the daily watch email article, whose pictures show the old header.
- **Verdict guess:** real gap. Those pictures and the live header disagree. Domain's page shows that stale help already happens elsewhere; this article still has the old picture.
- **From:** S2, IKEA Kreativ, US help (read 2026-12-18): a published list of what the tool will not place. The spark keeps that list, pointed at the retired header names. It leaves out the room scan, the showroom, and the remix. Domain's Check-in page is the behaviour match in section 8; this spark does not reprint old steps under a removal line.

### WD7. One typed stop beside the investment chips

Recommend Communities keeps School, Growth, Rental Yield, and Land, and adds one stop the person types. The footnote still calls those four a starting point for an investment home, with the typed stop in the same row.

- **Where:** Tools, Recommend Communities (`/home/recommendation`), the investment chips. Start Recommendation was clicked and the page did not change.
- **Verdict guess:** partly covered. The form is already the investment frame. A typed stop is not among the chips. The result screen is unknown, because the click returned nothing.
- **From:** S2, Realtor.com, RealAssist (2026-06-02): from an address, the assistant can map a morning (school, coffee, office). The spark keeps one place the person cares about and leaves out the generated morning.

### WD8. The card states the rate the sell page already prints

The agent card states the rates already printed on Why Sell, and names that page. The line carries the 1% bundle (list price over $699,995, both deals inside six months) and the 1.5% listing side, including the rebate when the listing is charged first.

- **Where:** Agents directory cards, and the local-agent rows on a listing. The directory cards showed title, languages, city, deal mix, homes sold, average price, and Contact, and no fee.
- **Verdict guess:** partly covered. Why Sell already publishes both rates and the conditions. The card the walk saw does not carry them. Opendoor's 1% is a different fee, on a purchase checkout.
- **From:** S2, Opendoor, make-an-offer help (updated 2026-04-30): the checkout rate is written on the buy path, and where that path is absent the person is told to call or email. The spark keeps "the rate is written on the surface where the person meets the next step." It leaves out the self-serve purchase, the 1% under list, and the no-commission checkout.

## In short

Nine behaviours have no matching feature in S1 or S2: the empty valuation pitch, the silent estimate, the calculator's price switch, rent-as-zero, the type-letter pin, purple sold pins, the investment recommender, the stuck headline, and the fee missing from the agent card. Two of those (the estimate's silence, the investment frame) have a labelled inference from a neighbouring pattern. One behaviour is already in the notes: Domain's Check-in help still prints the old steps after saying the feature was removed. The eight sparks are WD1 through WD8 above. No scores.
