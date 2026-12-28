# Coordinator findings: HouseSigma signed in, plus primary sources

Grok, coordinator. Read on 17 December 2026 between about 11:00 and 11:55 PM Toronto time. The candidate signed in to HouseSigma on the agent's desktop browser; I only read pages. I did not submit forms, contact agents, mark homes as toured, watch listings, or change settings. Screens referenced below were taken in that session.

## 1. What the signed-in product does today

**Listing page (for-sale condo, [806 - 90 Stadium Rd](https://housesigma.com/on/toronto-real-estate/806-90-stadium-rd/home/dXawjy4l6JmyrR18/?id_listing=5VXv3l5a5dVYj2q8)).** Section order: photo grid (with a "Virtual Tour" button that opens an external Matterport link) → title, price, beds/baths → SigmaAI chips ("Is it priced fairly?", "How does it compare to nearby listings?", "What should I watch out for?") → Listing History with full past events back to 2010 → Key Facts / Details / Rooms tabs → Home Value (SigmaEstimate, estimated rent, rental yield, rental days on market, School / Growth / Rental stars) → building permits (City of Toronto open data, with honest caveats) → Comparables (Sold / Similar for Sale / Rent) → Listing Popularity → My Notes and "I've toured this home" → Mortgage Calculator → Cash Flow Analysis → Catchment Schools → Community Statistics → FAQ. A sticky **Schedule Viewing** form ("Tour with HouseSigma Agent") sits on the right with name and email prefilled; phone is required.

**Key facts include structured fields people keep asking for elsewhere:** maintenance with **Included Utility** ("Water, Heat, Building Insurance"), **Exposure** ("West"), size as a **range** ("700-799 feet²"), parking, locker, Property Days on Market (37) vs Days on Market (1) after a terminate-and-relist, and Predicted Days on Market. Houses show **Fronting on** (e.g. "East"), lot frontage and depth.

**Rooms tab is plain text.** Example rows: "Living Room (5.23 x 4.75 m) Level: Main", "Kitchen (5.23 x 4.75 m)", "Primary Bedroom (3.69 x 2.95 m)", with a Metres/Feet toggle and feature tags on other listings ("Combined w/Living", "W/O To Balcony", "W/O To Sunroom"). No drawing, no scale, no comparison.

**Room data quirks seen live (useful edge cases):**
- 806 - 90 Stadium: living room and kitchen have identical dimensions (one open space listed twice). Summing every row gives 799 sq ft, the top of its 700–799 range. Counting the shared space once gives 532 sq ft.
- [532 - 90 Stadium](https://housesigma.com/on/toronto-real-estate/532-90-stadium-rd/home/ZNkKJ3JepVN7d4V6/): listed 2+1; den is 2.33 × 2.15 m, "Combined w/Living". A queen bed physically fits with 30 cm left at the foot, below the ~60 cm people need to walk. Rooms total 654 sq ft against an 800–899 range (bathrooms, closets and halls are not rows).
- 745 Marksbury Rd (HouseSigma's own listing): kitchen and dining both 7.09 × 5.29 m ("Combined w/Living" / "Combined w/Kitchen").
- No bathroom rows on several listings. Leased listings may have no room rows at all.
- **Past listings keep their room tables, and they can disagree.** Opening the 2018 sale of the same unit 532 - 90 Stadium (listed $739,000, sold $725,000; reached by clicking the listing ID in Listing History) shows a full room table. It lists "Master 3.80 × 3.30 m" with an ensuite; the 2026 listing lists "Primary Bedroom 3.17 × 3.3 m" (3.17 is exactly Bedroom 2's width, so likely a data-entry copy). Living room 5.80 × 3.69 m (2018) vs 5.8 × 3.6 m (2026). Implications (inference): HouseSigma's history can **cross-check room sizes across listings of the same unit** (agreement = confidence, disagreement = "measure this at the showing"), and a homeowner who claims their home could **import their own rooms from its past listing** to compare any listing against the space they live in now.
- BC (Victoria) listings carry room rows but hide them until the viewer accepts that board's agreement.

**Mini-audit: do a unit's own listings agree on room sizes?** Read-only, signed in, about 11:45–11:55 PM Toronto on 17 Dec 2026. Six condo units in three buildings in Toronto's "Niagara" community, opening each past listing from Listing History. Small, non-random sample; counts are not rates.

| Unit | Records compared | What the room tables say |
| --- | --- | --- |
| 532 - 90 Stadium Rd | 2026 vs 2018 | Primary 3.17 × 3.3 m vs Master 3.80 × 3.30 m (63 cm apart) |
| 806 - 90 Stadium Rd | 2026 (for sale, listed 16 Dec; rechecked 18 Dec) vs 2020 (lease) | Living 5.23 × 4.75 vs 4.91 × 4.73 (32 cm); Bedroom 2 2.92 × 2.95 vs 2.93 × 2.75 (20 cm); primary within 6 cm |
| 123 - 637 Lake Shore Blvd W | 2026/2021 vs 2012/2011 | 2021 and 2026 identical; 2012: den 4.37 × 2.57 vs 3.38 × 2.62 (99 cm), master 3.58 × 4.27 vs 3.81 × 3.5, living measured as one 7.01 m space vs split into living and dining |
| 409 - 21 Grand Magazine St | 2026 vs 2020 vs 2019 | Agree across all three; only room names change ("Br" → "Master" → "Primary Bedroom") |
| 1908 - 90 Stadium Rd | 2026 vs 2013 | 2026 listing has no room rows; the 2013 sale has them |
| 905 - 90 Stadium Rd | 2026 relists | Same table each time; living, dining and kitchen all about 6.57 × 4.92 m (one open space listed three times) |

Takeaways: across eras and listing agents, disagreements over 10 cm showed up in 3 of the 5 units that had older room tables; one unit agreed; recent relists by the same brokerage copy the table, so they agree by construction. Identical rows for an open living/dining/kitchen space appeared in 5 of 6 units. A current listing with no rows can still have rows in its history.

**Extension, about 11:58 PM on 17 Dec to 12:06 AM on 18 Dec, Toronto (same session), eight more listings in five more buildings outside downtown Toronto:**

| Unit | Area | Records compared | What the room tables say |
| --- | --- | --- | --- |
| 580 - 23 Cox Blvd | Markham (Unionville) | 2026 vs 2018 | Living 6.00 × 3.21 m vs 6.25 × 3.21 m (25 cm); 2018 lists living and dining identical |
| 370 - 23 Cox Blvd | Markham | 2026, 2022, 2019, 2017 | Agree; living and dining identical (6 × 4.1 m) in every record |
| 1607 - 33 Cox Blvd | Markham | 2026, 2025, 2021 | Agree within 6 cm; living and dining identical |
| 1117 - 33 Cox Blvd | Markham | 2026 relists only | Same table (no older record to compare) |
| 906 - 33 Cox Blvd | Markham | 2026 vs 2010 vs 2006 | 2026 listing has no room rows; 2006 and 2010 sales have them (living and dining identical) |
| 706 - 662 Sheppard Ave E | North York | current only | No older record with rooms |
| 3502 - 117 McMahon Dr | North York | 2026 vs 2020 | Agree within 5 cm; living, dining and kitchen all 6.71 × 4.22 m in both |
| 902 - 3883 Quartz Rd | Mississauga | 2026 sale, 2025 and 2024 leases | No room rows in any of the three listings |

**HouseSigma's own listings (Featured row), checked about 12:10 AM on 18 Dec, Toronto.** Four homes listed by HouseSigma Inc.: [745 Marksbury Rd, Pickering](https://housesigma.com/on/pickering-real-estate/745-marksbury-road/home/BGMnKYq9VbjYw1Qr/?id_listing=nbq6y12mMkB7o9DA) lists kitchen and dining with identical dimensions (7.09 × 5.29 m); [80 Yorkshire St N, Guelph](https://housesigma.com/on/guelph-real-estate/80-yorkshire-st-n/home/amgL7A41xomyZ1MW/?id_listing=JKdOYrBOKPoY54lW) lists a basement laundry with exactly the main kitchen's dimensions (5.1 × 3.5 m), which may be a copy or may be true; [94 Alma St, Port Colborne](https://housesigma.com/on/port-colborne-real-estate/94-alma-street/home/N0A9X3jzaLL3vgxV/?id_listing=K8OgYBzRNqwYJmG2) lists a 3.9 × 3.4 m bathroom (unusually large; worth a check, not an error by itself); [726 Rouncey Rd, Kanata](https://housesigma.com/on/kanata-real-estate/726-rouncey-road/home/DO1w3Wq1Apwy8Jg0/?id_listing=nbq6y12mxZE7o9DA) looks clean. The Guelph and Kanata listings include bathroom and powder-room rows, unlike most Toronto condo rows seen, so room-table depth varies by board.

**Combined sample: 14 listings, 8 buildings (downtown Toronto, North York, Markham, Mississauga).** Small and non-random; counts are not rates.
- Of the 8 units with room tables from different years, **4 disagreed by more than 10 cm** somewhere (25 cm to 99 cm) and 4 agreed within 6 cm.
- **10 of 14** listed one open living/dining(/kitchen) space as two or three identical rooms in at least one record.
- **3 of 14 current listings had no room rows**; for 2 of those, an older listing of the same unit had them.

**Second extension, about 12:37–12:45 AM on 18 Dec, Toronto (same session, read only), six more listings in two buildings in areas the first sample missed (Etobicoke, Scarborough).** Found through the site's own search box; each unit's past listings opened from Listing History.

| Unit | Area | Records compared | What the room tables say |
| --- | --- | --- | --- |
| [1604 - 2230 Lake Shore Blvd W](https://housesigma.com/on/etobicoke-real-estate/1604-2230-lake-shore-blvd-w/home/obqB176WLBK3ZajD/?id_listing=9w8o3mjj8AkYGKjm) | Etobicoke (Mimico) | 2026 vs 2021 vs 2016 sales | Disagree. Primary bedroom 3.35 × 4.81 m (2026) vs 3.35 × 3.53 m (2021): 1.28 m apart on one side. Bedroom 2 4.02 × 3.52 m vs 3.35 × 3.05 m. The 2016 "Master" (3.51 × 3.38 m) has exactly the size 2021 gives the kitchen. 2016 lists living and dining identical (6.4 × 4.8 m). |
| [1807 - 2230 Lake Shore Blvd W](https://housesigma.com/on/etobicoke-real-estate/1807-2230-lake-shore-blvd-w/home/dXawjy4ObpWYrR18/?id_listing=GMnKYqxq6G53w1Qr) | Etobicoke | 2026 vs two 2013 listings | Agree exactly: the 2026 table repeats 2013's numbers room for room, only "Master" and "2nd Br" renamed. Living and dining identical (5.82 × 3.14 m) in all three. |
| [407 - 2230 Lake Shore Blvd W](https://housesigma.com/on/etobicoke-real-estate/407-2230-lake-shore-blvd-w/home/damgL7Akb92YZ1MW/?id_listing=XeEn7XKnXEDyrPo8) | Etobicoke | 2026 sale, 2021 sale, 2020 lease | Agree exactly (copied). The 2020 lease has no dining row; 2021 and 2026 add one identical to the living room (6.61 × 3.02 m). |
| [1504 - 50 Town Centre Ct](https://housesigma.com/on/scarborough-real-estate/1504-50-town-centre-crt/home/weQp5yOwAwgyd0ZE/?id_listing=aD6p7802vnz7wRQr) | Scarborough (Bendale) | 2026 sale vs 2025 lease and 2025 sale | Disagree, all within the 2025 mandatory-dimensions era. 2025: one living/dining/kitchen space 7.64 × 3.36 m (three identical rows), bedroom 3.36 × 3.36 m, no den. 2026: living/dining/kitchen 4.33 × 4.12 m (three identical rows), den 3.24 × 2.08 m, bedroom 3.12 × 2.91 m. Inference: 4.33 + 3.24 ≈ 7.6 m, so the 2026 den may be part of the space 2025 listed as living. |
| [3904 - 50 Town Centre Ct](https://housesigma.com/on/scarborough-real-estate/3904-50-town-centre-crt/home/knbq6y1K1ND3o9DA/?id_listing=B5bO3x8K2Q63kWVP) | Scarborough | 2026 lease, 2026 lease, 2024 lease | Agree exactly (copied); living, dining and kitchen all 4.42 × 4.11 m in every record. |
| [709 - 50 Town Centre Ct](https://housesigma.com/on/scarborough-real-estate/709-50-town-centre-crt/home/VgAaOyLmnZK7GxMb/?id_listing=0A9X3j64oLE3vgxV) | Scarborough | 2026 lease vs 2022 lease | Rooms listed by name, level and tags ("Combined w/Dining", "Large Closet") but **no dimensions** in either record. |

Also rechecked [1908 - 90 Stadium Rd](https://housesigma.com/on/toronto-real-estate/1908-90-stadium-rd/home/02Zpj39DNeV7DrK8/?id_listing=eQp5yOwEXDVyd0ZE) at about 12:44 AM: the "Room details" header is followed directly by "Home Value", so no rows at all. "No room rows" above came from a parser that only reads rows with dimensions. 709 shows a second form: rooms listed without sizes. "No room sizes" covers both.

**Demo fixtures rechecked, about 12:43–12:45 AM on 18 Dec, Toronto:**
- **806:** living room and kitchen are still both 5.23 × 4.75 m; current listing for sale since 16 Dec 2026.
- **[532](https://housesigma.com/on/toronto-real-estate/532-90-stadium-rd/home/ZNkKJ3JepVN7d4V6/?id_listing=nbq6y12m0qj7o9DA):** primary 3.17 × 3.3 m (2026) vs Master 3.8 × 3.3 m (2018 sale). It also has two identical 2015 listings, terminated June and August, with Master 3.7 × 3.22 m, den 2.46 × 2.18 m and kitchen 3.09 × 2.74 m. That makes three independent records once the copy counts once.
- **1908:** no rows in 2026; the 2013 sale lists living and dining identical (5.19 × 4.51 m) and Master 3.35 × 2.7 m.
- **745 Marksbury:** kitchen and dining still both 7.09 × 5.29 m ("Combined w/Living"; "Open Concept, Combined w/Kitchen"), listed 7 Dec 2026.
- **[123 - 637 Lake Shore Blvd W](https://housesigma.com/on/toronto-real-estate/123-637-lake-shore-blvd-w/home/knbq6y1dQkMYo9DA/?id_listing=aD6p780opEw7wRQr)** (about 12:47 AM): den 4.37 × 2.57 m (2011 and 2012 listings, identical) vs 3.38 × 2.62 m (2021 sale; repeated in the 2026 listing). 2012 lists living and dining as one 7.01 × 3.58 m space twice; 2021 splits it into living 3.99 × 3.5 m and dining 3.38 × 2.47 m. The primary also differs (3.58 × 4.27 m vs 3.81 × 3.5 m).

Two patterns the second batch adds:
- **Agreement can be a copy.** In 1807, 407 and 3904 the newest table repeats an older one number for number, once across 13 years (1807: 2013 to 2026). Agreeing records are not always independent measurements.
- **A "+1" den can appear or vanish between listings** (1504). This is the same one-space-vs-two-rooms pattern as 123 - 637 Lake Shore Blvd W.

**Combined sample, updated: 20 listings, 10 buildings (downtown Toronto, North York, Etobicoke, Scarborough, Markham, Mississauga).** Small and non-random; counts are not rates.
- Of the **13 units with room tables from different years, 6 disagreed by more than 10 cm** somewhere (25 cm to 1.28 m). The other 7 agreed within 6 cm, and in at least 3 of those the newest table was a number-for-number copy of an older one.
- **15 of 20** listed one open living/dining(/kitchen) space as two or three identical rooms in at least one record.
- **4 of 20 current listings showed no room sizes**; for 2 of those, an older listing of the same unit had them.
- PropTx made room dimensions mandatory from 1 March 2025, yet 4 current listings show no sizes on HouseSigma, and 1504's two post-rule records disagree. Inference: the rule doesn't cover every listing, or not every value reaches the page, and it doesn't make the numbers consistent.

**Room Visualizer = "Redesign Visualizer" (app only).** iOS 7.37.0, 28 May 2026: tap "Redesign" on a listing photo to preview different flooring, wall finishes and styling. It is an aesthetic restyle of a photo, not a to-scale tool. Not present on the web listing page. ([App Store version history](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256))

**Staged photo with no label.** On 806 - 90 Stadium, the hero photo shows a furnished room; the other 43 photos show the same unit empty. No "virtually staged" text appears anywhere on the HouseSigma page or in image alt text (inference that it is staged; checked 17 Dec 2026).

**Comparables for a 2-bed condo are mostly 1-bed units 1.0–1.4 km away.** The Sold Comparables for 806 - 90 Stadium (2 bed, 2 bath, 700–799 sq ft) open with 1+1 and 1-bed units of 500–599 sq ft (e.g. $440,000 and $482,000), marked "(-1)". Meanwhile two-bedroom units in the **same building** (905 sold conditional $889,900; 532 for sale $849,000) appear only lower down, under "Similar listings" beside the popularity bar.

**SigmaAI.** Search box placeholder: "Type address, Listing # or Ask SigmaAI anything". Suggestions: "3-bed condo under $1.2M near transit", "Family home with a big backyard, quiet street", "Investment condo, strong rental cash flow". My query "2-bed condo under 750k in Liberty Village Toronto" opened a full-screen chat that **showed its raw reasoning** while working (at one point it reasoned about "Niagara Falls" before settling on the TRREB community "Niagara"), took **44 seconds**, returned **2 listings**, and explained honestly that "Liberty Village" is not a searchable area. The resulting listing page showed a "SIGMAAI MATCH — Why it fits your search" card that assumed I was a first-time buyer.
On a listing, "What should I watch out for?" produced an excellent but very long answer in a side panel: a two-year on/off listing pattern, comps that don't support the price, parking claims that don't reconcile, **kitchen and dining with identical dimensions counted twice**, a small primary bedroom, half-finished basement, and ClimateCheck precipitation risk. The depth is there; it is delivered as a wall of text.

**Watched area.** Tabs: Properties, Notes, Toured, Areas, Communities, Recently Viewed, with notification settings. Toured is a flat list with For Sale / Sold / De-listed tabs; empty state tells you to open the triple-dot menu and choose "I've toured this home". No ratings, photos, checklists, or comparison.

**Map search.** Filters: type, price, status, sold, de-listed, and More: keywords, beds, baths, parking, basement (finished / separate entrance / walk-out), rental yield, school score, max maintenance fee, **open house (today / tomorrow / 7 days)**, listing type (resale / exclusive assignment), square footage, lot frontage, lot size. Map settings: street/satellite, previously-sold toggle; school layer with elementary/secondary, public/Catholic, score ≥ 7. Maps use MapLibre + OpenStreetMap. No exposure, floor, year-built, commute or pet filters.

**Agents directory.** 187 agents in Ontario, 18 in BC, 6 in Alberta; cards show languages, top city and property type with % of deals, homes sold and average price over 12 months.

**My Home (Claim Your Home).** Empty state: "No homes claimed yet. Claim your home to track its value over time and get personalized insights." **Sell** page: Featured Listing status, 1% bundle / 1.5% sell-only, package includes floor plans and virtual tours.

**Language.** The website footer has an English / 中文 switch (not clicked). The app is fully bilingual.

## 2. What HouseSigma shipped in 2025–2026 (iOS release notes)

| Date | Release |
| --- | --- |
| 22 Aug 2025 | Sold listings with a HouseSigma agent highlighted; Watch Listing becomes Watch Property (relist alerts) |
| 27 Aug / 12 Sep 2025 | Track which homes you've toured |
| 25 Sep 2025 | Map filters for rental yield and school score |
| 28 Oct 2025 | Map cards drop School/Growth/Rental badges, add square footage |
| 9 Jan 2026 | Photo browser fixes; Not Interested syncs across devices; smoother agent-change requests |
| 27 Feb 2026 | Sort favourites by date and price |
| 22 Apr 2026 | Real-time price-change notifications |
| 28 May 2026 | Redesign Visualizer |
| 16 Jul 2026 | Claim Your Home and My Home page |
| 4 Nov / 20 Nov 2026 | SigmaAI one Chat entry on Home, then a Chat tab with an expandable panel |

Inference: the roadmap is AI chat first, then engagement loops (toured, price alerts, My Home) and visual AI (Redesign). Spatial truth (scale, layout, light) is untouched.

## 3. Primary-source facts that shape the ideas

- **Room dimensions are mandatory on Toronto-area MLS listings.** PropTx (TRREB's MLS) began enforcing dimensions for every room on 1 March 2025 and added a room-height field. Above-grade finished square footage and its source became mandatory on 18 February 2025, but **square footage fields are visible only to brokers and salespeople and do not flow to public websites**. That is why the public sees "700–799". ([OnePoint, 5 Feb 2025](https://www.onepointar.ca/post/proptx-q1-system-enhancements); [KW Portfolio, 12 Feb 2025](https://www.kwportfolio.ca/trreb-updates/new-mandatory-fields-take-effect-february-18); [PropTx field list](https://proptx.ca/files/PropTx_Phase_2_Field_Additions_and_Enhancements.pdf))
- **RECO, 22 Oct 2026 and 4 Dec 2026:** virtual staging and AI-modified images must reflect permanent features and be clearly labelled; "no doubt for consumers about what is real". ([Guidance](https://www.reco.on.ca/agents-and-brokerages/reco-bulletins/reco-guidance-use-of-artificial-intelligence/); [For the Record, Dec 2026](https://www.reco.on.ca/news/for-the-record-december-2026/)) Money.ca (28 Nov 2026) adds that AI labels are hard to spot on some listing sites. ([link](https://money.ca/real-estate/ai-edited-home-listings-canada-ontario-disclosure))
- **Scale is the staging complaint.** OnePoint Association's president-elect: virtual staging can make it seem a queen fits when the room can't take a single bed. ([Cottage Life, 16 Dec 2026](https://cottagelife.com/realestate/real-estate-council-of-ontario-stepping-in-to-put-better-safeguards-on-ai-generated-photos-of-property-listings/))
- **Redfin Sunscore, 11 May 2026:** 0–100 exterior sunlight score with Shadowmap. Reviewers note it does not measure a condo unit's floor, windows or interior light. ([Redfin](https://www.redfin.com/news/press-releases/sunscore-launches-on-redfin-to-show-homebuyers-how-much-sunlight-a-home-gets/); [The Close, 16 Jun 2026](https://theclose.com/news-redfin-sunscore-agents/))
- **Houseful (RBC) and Wahi wound down their consumer portals in November 2026.** Zolo's founding president: traffic doesn't always become a business. ([REM, 13 Nov 2026](https://realestatemagazine.ca/two-major-canadian-real-estate-search-portals-wind-down/)) Inference: the panel will value features that turn browsing into a relationship with a HouseSigma agent, without a dark pattern.

## 4. User evidence found directly

- r/TorontoRealEstate, 25 May 2026 (34 points, 30 comments): square-footage ranges are too vague to judge livability; a 20% swing decides whether a kitchen table fits; few floor plans; wide-angle photos. ([link](https://www.reddit.com/r/TorontoRealEstate/comments/1tne77m/why_is_the_sqfootage_in_the_listings_so_vague/))
- r/TorontoRealEstate, 22 Mar 2026 (92 points, 44 comments): "1+1" units marketed as two bedrooms; one commenter found one floor plan in 20 listings. ([link](https://www.reddit.com/r/TorontoRealEstate/comments/1s10yhh/buyers_beware_realtors_continue_to_post_11_as_2/))
- r/TorontoRealEstate, 26 Aug 2024 (195 points, 43 comments): most resale condos post no floor plan. ([link](https://www.reddit.com/r/TorontoRealEstate/comments/1f20kfn/i_have_a_question_for_the_realtors_who_post_condo/))
- r/FirstTimeHomeBuyer, 27 Apr 2026: after eight viewings, photos, voice memos and a spreadsheet "made no sense two weeks later". ([link](https://www.reddit.com/r/FirstTimeHomeBuyer/comments/1swoxrs/house_tracking_suggestions/))
- r/RealEstateCanada, 11 Mar 2026: a buyer built Realty-Tour.ca after 50+ showings blurred together; a commenter notes BC's Paragon MLS does similar. ([link](https://www.reddit.com/r/RealEstateCanada/comments/1rrag6f/i_visited_50_houses_and_couldnt_remember_which/))
- Exposure and sunlight threads are frequent (e.g. r/TorontoRenting, 19 Aug 2025; r/askTO, 6 Aug 2024): what's south of the unit matters more than the compass word. ([link](https://www.reddit.com/r/TorontoRenting/comments/1mup8da/south_or_north_facing_windows/), [link](https://www.reddit.com/r/askTO/comments/1elq9t2/how_important_are_south_facing_windows/))

## 5. Corrections to other round-1 reports

- HouseSigma **does** show orientation: "Exposure" on condos and "Fronting on" on houses (the Asia report says it has no orientation field).
- The HouseSigma **website** has an English / 中文 switch in the footer (the Asia report says the web is English-only).
