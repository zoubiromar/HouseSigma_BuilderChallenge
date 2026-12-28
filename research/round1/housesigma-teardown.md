# HouseSigma visitor teardown (round 1)

Read on 17 December 2026, America/Toronto, as a signed-out visitor. Desktop at 1440x900 with a desktop browser. Phone at 390x844 with an iPhone user agent and touch. No sign-in, no forms, no API calls. Every page below was read by hand at human pace.

Notes on method:

- "Gated" means the visitor sees a blur, asterisks, "Sign-in required" or "Login Required" instead of the value.
- Phone results depend on the user agent. With a desktop browser squeezed to 390 px, HouseSigma serves the desktop site at about 1024 px wide, which overflows. With an iPhone user agent it serves a separate mobile web layout. Phone notes below use the iPhone layout.
- Inferences are labeled "Inference". Quotes are under 15 words.

Headline findings:

1. The "room visualizer" is the app's **Redesign Visualizer** (app 7.37.0, 28 May 2026). It is not on the website at all, desktop or phone. On the web, photos open in a plain viewer with no Redesign button and no room labels.
2. Web and phone web are two different products. Phone web has a **Precon** tile and a working pre-construction map at `/on/precon-map/`. The same URL returns **Page Not Found** on desktop, and desktop has no pre-construction entry point.
3. Gating is uneven. On a sold listing, the original description is masked, yet the AI summary of the same description is readable. On Market Trends, city charts are blurred, but the same headline numbers sit in the page text and in the map page's public structured data.
4. Missing data is often shown as a wrong value instead of an unknown. Examples: masked comparables shown as "0 Bedroom (-2)", program schools shown as 0/10, and a Calgary cash flow that reports a 110% break-even down payment because rent is unknown and treated as $0.
5. Exclusive assignments (HouseSigma's own inventory, first row on the home page) and pre-construction pages are thin and confusing on the numbers a buyer actually needs: cash to close, deposit timing, stale occupancy dates.

---

## 1. Feature inventory

| Surface | What it does | Gated for a visitor? | Notes |
| --- | --- | --- | --- |
| Root landing [housesigma.com](https://housesigma.com/) | Light page that links to the provinces | No | The working home page is `/on/` (or `/bc/`, `/ab/`). |
| Home [/on/](https://housesigma.com/on/) | Hero ("Browse 23 years of sales history"), search box, rotating infographic banner, "Personalize Listings" chips, curated rows, local stats chart, agent strip | Partly | Rows: Exclusive Precon Assignment, Newly Listed, Best For Rental Investment, Best For Schools, Featured Listings, Sold Below Bought, High Returns, Just Sold. Sold rows are blurred. "Sold Below Bought" and "High Returns" show a percentage while the price is gated. |
| Header search | Address, street, or listing number lookup | No | A sentence such as "2 bedroom condo near subway under 700k" returns three "not found" lines (address, listing, community). No natural-language or SigmaAI mode for visitors on web. |
| Province switcher | ON, BC, AB | No | No Texas option in the switcher. |
| Map Search [/on/map/](https://housesigma.com/on/map/) | Map with clusters and pins, list column, filters | Partly | Pins show a type letter plus price (for example "C 0.6M", "D", "V"). Gated cards say "Login Required". |
| Map filters | For Sale / For Lease, property type, price, Active (All / conditional), Sold with day window (for example 90d), De-listed, More | No | Price is a slider with fixed steps, no typed values. "More" has keywords, beds (exact), baths, garage, basement (finished, separate entrance, walk-out), rental yield, school score, max maintenance fee, open house, listing type (All, Resale, Excl. Assignment), square footage, lot front, lot size. No exposure, floor, pets, days on market or price-drop filter. |
| Map layers | Street or satellite, "Previously Sold Listings" toggle, school button (graduation cap), locate, zoom | No (layers); school pins show scores or "-" | No transit layer. |
| Watched Areas (draw an area) | Saved area alerts | Yes, opens sign-in | |
| Building cluster popup | At high zoom, clicking a numbered circle opens "N Listings in Selected" | Partly | At 375 King St W it listed units from 375 King and 393 King together. |
| Listing page (resale) | Photos, header, history, key facts, details, rooms, description and AI summary, Home Value, climate, permits, comparables, popularity, agent proof, notes, mortgage, cash flow, schools, community stats, demographics, FAQ, Schedule Viewing | Partly | Full anatomy in section 2. |
| Photo gallery (desktop) | Full-screen viewer with thumbnails and a "Schedule Viewing" button | Not on active listings; sold listings blur photos | No room labels, no Redesign button. |
| Photo gallery (phone web) | Vertical photo list with a Virtual Tour button; tap opens a counter viewer ("4/27") | Same | No Redesign button, including on interior shots. |
| Virtual Tour link | Opens third-party tour (vision360tours.ca on the condo) | No | External site. |
| SigmaEstimate block | Estimate, estimate date, estimated rent, rental yield, rental days on market, School / Growth / Rental star ratings, map | No on active listings | Shows "Insufficient data" when missing (Calgary, assignment). On a sold listing it shows "Estimated Sold Price" in place of the real price. |
| AI summary | Bullet summary next to the original description, "AI" tag on the Summary tab | No | Stays in English in Chinese mode. Readable on sold listings where the original is masked. |
| Climate Risk | Precipitation risk by 2050, rating plus mm change, source ClimateCheck | No | Seen on Toronto, Pickering, Nanaimo. Absent on the Calgary listing and on assignment and pre-construction pages. |
| Building permit records | Count of City of Toronto permits for the building address, latest permit and city status | No | Toronto only. Absent (no empty state) in Pickering. |
| Assessment History | Year, land, building, total from public records | No | Seen on BC listing only. |
| Comparables | Tabs: Sold Comparables, Similar for Sale, Rent Comparables ("Homes near") | Sold comps masked | Masked comps show "0 Bedroom (-2)". |
| Listing Popularity | Score out of 100 with Cold / Medium / Hot bar, current vs similar listings | No | "Similar listings" for an $838,000 2-bed started with a $439,900 1-bed. |
| Agent proof | "178 Transactions in Waterfront Communities C1 by HouseSigma Agents" map, top local agents with deals and tours | No | Lead surface. |
| My Notes | "Write a note", "I've toured this home" | Yes on use | |
| Mortgage Calculator | Price, term, rate, down payment | No | Defaults to the SigmaEstimate as price, 6% rate, 20% down, 25 years. |
| Cash Flow Analysis | Mortgage, monthly payment, break-even down payment, tax, maintenance, rent, cash flow circle | No | Treats unknown rent as $0. |
| Catchment Schools | Score out of 10, distance, language/program, grades, rank history by year | No | Program rows (French Immersion, Gifted) show 0/10. |
| Community Statistics | Median price, new listings, median days on market, 1/5/10-year change, charts | Headline numbers visible on listing pages | Same kind of charts are blurred on Market Trends. |
| Demographics | Statistics Canada 2021 dissemination area: population, age, income, renters, immigrants, education, and tabs | No | Loads only when scrolled into view. |
| FAQ block | Generated Q&A about the listing | No | SEO content. Not on lease or assignment pages. |
| Schedule Viewing / Contact Agent form | Sidebar form, prefilled message with listing number and address | Form (not submitted) | Sold pages switch to "Contact HouseSigma Agent" with "buy/sell something similar". |
| Exclusive assignment page | Project, builder, occupancy, builder price, Deposit tab | No | See section 2. |
| Pre-construction project page | Header, floor plan table (For Sale / Sold Out), floor plan viewer, Key Facts / Details / Deposit And Fees | No | Reachable by direct URL or search engine on desktop. |
| Pre-construction map | Map of projects with "C 0.54M+" style pins, Selling Now / Upcoming / Sold Out | No | Works on phone web only. Desktop URL is a 404. |
| Market Trends [/on/market-trends/](https://housesigma.com/on/market-trends/toronto-real-estate) | 5/10/15-year view, city, community, type; 8 charts | Yes, all 8 charts and headline numbers blurred | Includes "Investor Demand (Rent Ratio)": share of sold homes listed for lease right after purchase. |
| Agents directory [/on/agents/](https://housesigma.com/on/agents/) | 187 agents, filters for area, language, average sale price | No | Cards: top city, top type, homes sold, average price. |
| Agent profile | Homes sold, average price, top cities, property type pie, homes toured, deal map, About | Sold list gated | No on-site reviews seen. |
| Sell menu | My Home, Home Valuation, Why Sell with HouseSigma? | | |
| My Home | Claim and track your home | Visitor is redirected to the home page with no message | |
| Home Valuation [/home/estimate](https://housesigma.com/home/estimate) | Address and home attributes form | Yes, "Log In to Get Estimate" | States the estimate is still in beta. |
| Why Sell [/user/sell](https://housesigma.com/user/sell) | Featured listing status, local agents, 1% bundle or 1.5% sell-only | No | Cites "over 2 million active users". |
| Tools menu | Blog, Recommend Communities, Contact Us | | No calculators in the menu. |
| Recommend Communities [/home/recommendation](https://housesigma.com/home/recommendation) | Price, goals (School, Growth, Rental Yield, Land), type, cities | Results blank for visitor | No message on the blank results page. |
| Chinese toggle (footer 中文) | Switches UI language | No | Partial translation. |
| llms.txt [link](https://housesigma.com/llms.txt) | Plain description of the product for AI crawlers | No | Linked in the footer. |
| Mobile web home | Tiles: For Sale & Sold, Precon, Rental, More (My Home, Home Valuation, Recommend Communities, Blog, Agents) | Partly | App-or-browser sheet on every entry. |
| Texas | `/tx/` returns a 404; `/tx/austin-real-estate/map/` shows the Ontario map with a Texas brokerage footer | n/a | No Texas listing was reachable on web. |

---

## 2. Listing page anatomy per listing type

Section order as rendered top to bottom on desktop. All share the same header (sticky tabs: Overview, Listing History, Estimates, Comparables, Schools, Community; Watch or Save; Share; menu) and a right-hand sticky form.

### A. Toronto condo for sale: [1907 - 375 King St W](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)

1. Photo mosaic (27 photos), "View Listing In Full Map", Virtual Tour button
2. Header: status, address, community, type, price $838,000, "Added in Nov 2026", beds / baths / garage
3. Listing History (13 rows: leased, sold, terminated; prices of past rows gated) and Price Changes tab
4. Key Facts / Details / Rooms tabs
5. Description: Original and Summary (AI)
6. Home Value (SigmaEstimate $795,100, rent $3,323, yield 2.52%, rental days on market 37, star ratings, map)
7. "Receive updates" watch strip
8. Climate Risk (precipitation HIGH)
9. Building permit records (7 active City of Toronto records; latest Interior Alterations, applied Nov 26, 2020)
10. Comparables: Sold, Similar for Sale, Rent
11. Listing Popularity (63/100) with similar listings
12. "178 Transactions in Waterfront Communities C1 by HouseSigma Agents" plus top local agents
13. My Notes
14. Mortgage Calculator
15. Cash Flow Analysis
16. Catchment Schools
17. Community Statistics
18. Demographics by Statistics Canada
19. FAQ
20. Popular cities links; right rail "Schedule Viewing"

Phone web order differs: header with SigmaEstimate near the price, history, key facts, description, **Listing Popularity moved up**, agent proof, My Notes, then SigmaEstimate, Home Value, Climate, permits, Rental Analysis, Similar For Sale, Mortgage, Cash Flow, Schools, Community.

### B. GTA freehold for sale: [745 Marksbury Rd, Pickering](https://housesigma.com/on/pickering-real-estate/745-marksbury-road/home/BGMnKYq9VbjYw1Qr/?id_listing=nbq6y12mMkB7o9DA)

Same order as the condo, minus Building permit records (outside Toronto, no empty state) and minus Virtual Tour. Listed by HouseSigma Inc. itself. Popularity 97/100. "6 Transactions in West Shore by HouseSigma Agents".

### C. Toronto condo for lease: [1207 - 2A Church St](https://housesigma.com/on/toronto-real-estate/1207-2a-church-st/home/NAKv53DRbZVyMnxB/?id_listing=amgL7AxERrmyZ1MW)

1. Photos, header ($3,300, "Added 3 days ago")
2. Listing History (prior leased and terminated rows gated)
3. Key Facts / Details / Rooms
4. Description: Original and Summary
5. Climate Risk
6. Comparables (Sold, Similar for Sale, Rent)
7. Listing Popularity
8. My Notes
9. Catchment Schools
10. Community Statistics, Demographics
11. Popular cities; right rail "Schedule Viewing"

Missing compared with a sale: Home Value, mortgage, cash flow, agent proof map, FAQ, building permits.

### D. Sold condo as a visitor: [662 Sheppard Ave E, North York](https://housesigma.com/on/north-york-real-estate/706-662-sheppard-avenue-e/home/dXze3eKlkXgy8m9K/?id_listing=jAXw7QlQ5rdyQOzg)

1. Blurred photo mosaic with a "Login Required" card over it (5 photos)
2. Header: address without unit, "Estimated Sold Price: $1,266,800", "Join or Log in to see price", beds masked, "0 Bathrooms", "0 Garage"
3. Listing History (single Sold row, price gated)
4. Key Facts / Details / Rooms, every value replaced by asterisks except data source, status change ("6 hours ago") and updated date
5. Description: Original masked with asterisks; **Summary (AI) fully readable**
6. Home Value
7. Climate Risk
8. Comparables
9. Listing Popularity
10. Agent proof (36 transactions in Bayview Village)
11. My Notes, Mortgage, Cash Flow
12. Catchment Schools, Community Statistics, Demographics
13. Popular cities; right rail "Contact HouseSigma Agent"

The Watch button becomes Save. The URL slug keeps the unit number ("706-662-...") that the heading hides.

### E. BC condo for sale: [402 - 6715 Dover Rd, Nanaimo](https://housesigma.com/bc/nanaimo-real-estate/402-6715-dover-rd/home/wJKR7P8NNNO7XeLP/?id_listing=AKv53DxBjwJ3MnxB)

Same order as the Toronto condo, plus **Assessment History** (after My Notes, before Mortgage) and minus building permits. Data source VREB. History rows show the start date to visitors (Ontario rows leave dates blank).

### F. Calgary detached for sale: [162 Saratoga Close NE](https://housesigma.com/ab/calgary-real-estate/162-saratoga-close-ne/home/nM697k5a6DgYbmwe/?id_listing=aD6p780ApOw7wRQr)

Same as the freehold, but **no Climate Risk** and no Assessment History. Home Value shows "Insufficient data" for estimate, rent, yield and rental days on market. Data source Pillar 9.

### G. Exclusive pre-construction assignment: [11 Yonge St (SkyTower at Pinnacle One Yonge)](https://housesigma.com/on/toronto-real-estate/assign-210-11-yonge-st/home/Xawjy41vBxN7rR18/?id_listing=JKdOYrBOOBjY54lW)

1. Renderings (8 photos), badges "For Sale" and "Exclusive Assignment"
2. Header: $558,000, "Listed in Nov 2026", no unit number
3. Listing History: For Sale $558,000 (2026-11-13) and "Sold by Builder" $780,000
4. Key Facts / Details / **Deposit** tabs (Deposit replaces Rooms)
5. Description (no AI summary tab)
6. Home Value (estimate "Insufficient data"; rent $2,193; yield 4.08%; rental days on market 33)
7. Comparables, Listing Popularity, agent proof (178 transactions)
8. My Notes, Mortgage, Cash Flow
9. Catchment Schools, Community Statistics, Demographics
10. Popular cities; right rail "Schedule Viewing"

No climate risk, no FAQ, no rooms, no floor plan in the header tiles.

### H. Pre-construction project: [Junction House, 2720 Dundas St W](https://housesigma.com/on/toronto-real-estate/2720-dundas-street-west/precon/4JjAXw7Q213QOzgm)

1. Renderings (8 photos), badges "Sold Out" and "Precon Project"
2. Header: project, address, Condo, "Est. Completion 2023", 1-3.5 beds, 1-2.5 baths, 512-2325 sqFt
3. Floor Plans: For Sale tab ("No floor plans for sale") and Sold Out (71) table: name, price (blank), beds, baths, sqft, floor plan thumbnail
4. Key Facts / Details / Deposit And Fees
5. Project description
6. Disclaimer that data comes from a third party
7. Right rail "Contact HouseSigma Agent"

Clicking a thumbnail opens a full-screen floor plan viewer (1/71) with a thumbnail strip and "Contact agent". The page has no map section, schools, community stats, comparables, climate, AI summary or calculators. Tabs: Overview and Floor Plans only.

---

## 3. Data fields observed per listing type

**Toronto condo for sale (PROPTX):**

- Key facts: Tax ($4,739 / 2026), Property Type, Maintenance ($880/month), Included Utility (Water, Heat), Building Age ("-"), Size ("852 feet² (from listing description; MLS® 800–899)"), Price/sqft ($984), Exposure, Parking, Locker, Listing #, Data Source, Listing Brokerage, Days on Site, Added to HouseSigma, Updated on, Market Demand gauge.
- Details: Property Type, Style, Community, Municipality, Bedrooms, Bathrooms, Bathrooms Detail, Kitchens, Rooms, Cooling, Heating Type, Heating Fuel, Size range, Construction, Amenities, Driveway, Garage Type, Garage, Parking Places, Total Parking Space, Property Features, Pets Allowed, Cross Street.
- Rooms: name, dimensions in metres, level ("Flat"), features (for example "Window Floor to Ceiling, Open Concept, Hardwood Floor").
- Value: SigmaEstimate, Estimated Date, Estimated Rent, Rental Yield, Rental DOM, School / Growth / Rental stars.

**GTA freehold for sale:** adds Lot Size (53 x 120 feet), Frontage, Depth, Lot Size Code, Fronting on, Basement Type, Sewer. Rooms have level "Ground". Kitchen and Dining both show 7.09 x 5.29 m (one combined room listed twice).

**Lease:** same field set as the condo sale, but Tax "$- / -", Maintenance "-", Building Age "-". No field for furnished, lease term, availability date, or what utilities the rent covers. Adds Fireplace and Bathrooms Detail.

**Sold (visitor):** labels only. Values masked, including Included Utility, Exposure, Locker, room names and sizes. Visible: Data Source, Status Change, Updated on, Estimated Sold Price.

**BC condo (VREB):** Tax, Maintenance, Year Built (1990), exact Size (893 ft²), Price/sqft, Parking, plus Water, Stories Total, Roof, Construction, Exterior Feature, Foundation Type, Utilities list, **Association Fee / Frequency / Includes**, Association Amenities, Flooring, Parking Features, Lot Features, **Accessibility Features**, Ownership (Freehold/Strata), Sewer, Acreage, **Zoning (R8)**, **View**. Rooms with level "Main". Assessment History (land, building, total for 2022 to 2026). No exposure or locker.

**Calgary detached (Pillar 9):** Tax ($3,903 / 2026), Year Built (1994), exact size (1044.82 ft²), Price/sqft, Frontage (42 feet), Parking, Basement. Rooms include a basement kitchen and basement bedrooms (a second suite, inference), and one room (Laundry) without a level.

**Exclusive assignment:** Project Name, Builder(s), Occupancy Date ("Spring/ Summer 2026"), Property Type, Size (550), Exposure (E), Parking, Locker, Builder Price ($780,000), Listing # (HSE prefix), Data Source "Exclusive", Ownership Type, Bedroom Full, Bathroom. Deposit tab: Deposit Paid ($156,980), Deposit Structure ($39,245, a single figure with no schedule).

**Pre-construction project:** Project Name, Builder(s), Occupancy Date, Est Completion Date, # of Units (151), # of Floors (71), Sqft Range, Maintenance/sqft, Sale Started; Details: Architect, Marketer, Listing ID, ranges, Selling Status, Has Locker, Amenities, Data Source; Deposit And Fees: Deposit Structure (schedule text), Parking Cost, Storage Cost, Development Levies. Floor plans: name, price, beds, baths, sqft, image.

Board differences matter: Ontario uses "Maintenance" and size ranges; BC uses "Association Fee" and exact sizes; Calgary uses exact sizes with decimals.

---

## 4. The room visualizer

**What it is.** HouseSigma's app release 7.37.0 (App Store, 28 May 2026) adds a "Redesign Visualizer": tap "Redesign" on any listing photo to preview the room with different flooring, wall finishes, and styling. [App Store version history](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256), read 17 Dec 2026. The Android build with the same note is dated 17 May 2026 on a mirror. [APK mirror](https://www.apk20.com/apk/rKPIyetimUd/3689), read 17 Dec 2026.

**What I saw on screen (web).** Nothing that matches it.

- Desktop listing page: the photo mosaic opens a full-screen viewer with thumbnails and a "Schedule Viewing" button. No Redesign, no style options, no room labels on photos. Checked on the condo and freehold above.
- Phone web: "See all photos" opens a vertical photo list with a Virtual Tour button. Tapping a kitchen photo opens a black viewer with a counter ("4/27") and a close button. No Redesign.
- The page text and loaded page markup on the condo contain no "visualiz" or "redesign" string.
- The Rooms tab is a text table of names, sizes in metres, level and features. It is not linked to photos.

**What I could not verify.** I did not install the app (no sign-in, no phone), so I cannot say whether the app feature is gated, which photos qualify, how many styles exist, or whether it shows before and after. Anything beyond the release note would be a guess.

**Implications (inference).** The visualizer changes finishes on a photo. It does not answer space questions (does my sofa fit, how big is the second bedroom), and it is invisible to every web visitor. The data for a space tool already sits on the page in the Rooms table and, for pre-construction, in 71 ungated floor plan images.

---

## 5. Friction and opportunity observations

All read 17 Dec 2026 as a visitor.

1. **Natural-language search does nothing on web.** Typing "2 bedroom condo near subway under 700k" in the home search returned "Address not found", "Listing not found" and "Community not found". No hint that SigmaAI exists. [Home](https://housesigma.com/on/)
2. **Pre-construction is phone-only on web.** The phone home has a Precon tile that opens `/on/precon-map/?status=selling-now` with project pins. The same URL on desktop returns "Page Not Found". Desktop nav (Map Search, Market Trends, Sell, Agents, Tools) has no pre-construction entry. [Precon map](https://housesigma.com/on/precon-map/?status=selling-now)
3. **Pre-construction data errors with no warning.** Junction House shows "Est. Completion 2023" and "# of Floors: 71" for a 151-unit building whose rendering shows about eight storeys (inference from the photo). The For Sale tab says "No floor plans for sale" on a "Sold Out" project. [Junction House](https://housesigma.com/on/toronto-real-estate/2720-dundas-street-west/precon/4JjAXw7Q213QOzgm)
4. **Assignment numbers do not add up for a buyer.** 11 Yonge lists at $558,000 against a builder price of $780,000, with $156,980 deposit paid and a "Deposit Structure" of $39,245 shown as one number. The label repeats itself ("Deposit Paid: Deposit Paid: $156,980"). Occupancy "Spring/ Summer 2026" is already past. Nothing explains what the buyer pays and when. [11 Yonge](https://housesigma.com/on/toronto-real-estate/assign-210-11-yonge-st/home/Xawjy41vBxN7rR18/?id_listing=JKdOYrBOOBjY54lW)
5. **Unknown rent becomes $0 and produces nonsense.** The Calgary listing has no rent estimate, so Cash Flow shows a 110% break-even down payment and a red "-$2,980" cash flow circle. [162 Saratoga Close NE](https://housesigma.com/ab/calgary-real-estate/162-saratoga-close-ne/home/nM697k5a6DgYbmwe/?id_listing=aD6p780ApOw7wRQr)
6. **Mortgage calculator silently uses the estimate, not the price.** The condo lists at $838,000 but the calculator starts at the SigmaEstimate $795,100, at a 6% default rate, giving $4,099 a month. No label says which price is used. [Condo](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)
7. **Masked values rendered as zeros.** Sold comparables show "0 Bedroom (-2)", "0 Bathroom (-2)", "0 Garage (-1)". The differences are real; the zeros are placeholders. Sold headers show "0 Bathrooms" too. [Condo](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV), [Sold](https://housesigma.com/on/north-york-real-estate/706-662-sheppard-avenue-e/home/dXze3eKlkXgy8m9K/?id_listing=jAXw7QlQ5rdyQOzg)
8. **Program schools scored 0/10.** Holy Rosary (French Immersion) shows 0 of 10 while its own history shows a 2025 rank of 175/2995 and score 9.47. St. Mary appears twice: 3.9 (English) and 0 (French Immersion). The list mixes 0.5 km and 6.7 km schools. [Condo](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)
9. **The AI summary leaks what the gate hides.** On the sold listing the original description is asterisks, but the AI summary lists the upgrades, built-ins, sound system and laundry room in plain text. The heading hides the unit number; the URL slug includes it. [Sold](https://housesigma.com/on/north-york-real-estate/706-662-sheppard-avenue-e/home/dXze3eKlkXgy8m9K/?id_listing=jAXw7QlQ5rdyQOzg)
10. **Market Trends gating is inconsistent.** All eight Toronto charts and the headline numbers are blurred, yet the page text still contains the November median ($860,000) and the 1/5/10-year changes. The map page publishes GTA medians, days on market and counts in public structured data, and listing pages show community stats freely. [Market Trends](https://housesigma.com/on/market-trends/toronto-real-estate), [Map](https://housesigma.com/on/map/)
11. **Lease pages have no lease fields.** No furnished flag, term, availability date or what the rent includes. Tax shows "$- / -", Maintenance "-". [2A Church St](https://housesigma.com/on/toronto-real-estate/1207-2a-church-st/home/NAKv53DRbZVyMnxB/?id_listing=amgL7AxERrmyZ1MW)
12. **Building cluster mixes buildings.** At zoom 16, the "6 Listings in Selected" popup for 375 King St W included a unit at 393 King St W. The left list still said 3993 Toronto listings, not the viewport. [Toronto map](https://housesigma.com/on/toronto-real-estate/map/?status=for-sale&lat=43.6440&lon=-79.3960&zoom=16)
13. **"Newest" is not newest.** The map list under "Newest" mixed "today", "24 days ago" and "7 days ago", and the Ontario-wide view opened on gated "Sold Conditional" cards, so a visitor's first screen is blurred. [Map](https://housesigma.com/on/map/)
14. **"Similar listings" sorted by popularity, not similarity.** For an $838,000 2-bed, the first similar listing is a $439,900 1-bed (popularity 75). [Condo](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)
15. **Blank results with no explanation.** Recommend Communities (Toronto, Detached, School) returns a page with only "Recommendations" and "Edit settings". My Home sends a visitor to the home page silently. [Recommendations](https://housesigma.com/home/recommendation/summary?price=0,6000000&investment=school&property_type=D.&city=10343)
16. **Bad URLs fail silently.** A malformed listing URL renders header and footer only, titled "Housesigma". `/on/nowhere-real-estate/map/` and `/tx/austin-real-estate/map/` both fall back to the Ontario map; the Texas one adds a TREC brokerage footer over Ontario data. `/tx/` is a 404. [Texas map URL](https://housesigma.com/tx/austin-real-estate/map/)
17. **Chinese mode is half translated.** Nav and some headings switch (地图找房, 关键数据, 学区信息), but "Comparables", "Listing Popularity", "Mortgage Calculator", "Tools", "Log in" and the AI summary stay English. [Condo in 中文 mode](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)
18. **Gate text leaks into sentences.** "Listed for $838,000 on Sign-in required" appears above Rooms and Home Value. [Condo](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)
19. **Room data contradicts itself.** Freehold Kitchen and Dining are both 7.09 x 5.29 m; parking shows 8 total while the description mentions room for fewer cars. [745 Marksbury](https://housesigma.com/on/pickering-real-estate/745-marksbury-road/home/BGMnKYq9VbjYw1Qr/?id_listing=nbq6y12mMkB7o9DA)
20. **Home page details.** The agent row's link text reads "HosueSigma Agent Directory" (typo) while the screen says "Our Agent Team". The local stats chart plots sold counts against a dollar axis with no second axis. "Sold Below Bought" shows a loss percentage next to a gated price. [Home](https://housesigma.com/on/)
21. **Missing sections without explanation.** Calgary has no Climate Risk; Pickering has no permits; assignment and pre-construction pages drop climate, AI summary and FAQ. No "not available here" note. [Calgary](https://housesigma.com/ab/calgary-real-estate/162-saratoga-close-ne/home/nM697k5a6DgYbmwe/?id_listing=aD6p780ApOw7wRQr)
22. **App interstitial on every phone entry.** The "See HouseSigma in... App / Browser" sheet covers the home and map on first load. [Home on phone](https://housesigma.com/on/)
23. **Valuation is fully gated.** The Home Valuation form ends in "Log In to Get Estimate" and says the estimate is still in beta. Active listings show a SigmaEstimate to visitors anyway. [Valuation](https://housesigma.com/home/estimate)

---

## 6. Plug-in surfaces

Places a new feature could attach without redesigning the site:

- **Listing page, Key Facts / Details / Rooms tabs.** A fourth tab or an expansion of Rooms (room boxes, fit checks). The Deposit tab on assignments shows tabs already vary by listing type.
- **Listing page, Home Value block.** Five metric tiles plus three star ratings; room for a range, a confidence note, or an "unknown" state.
- **Mortgage Calculator and Cash Flow Analysis.** Input fields already exist; an honest-unknowns or scenario layer fits here.
- **Comparables tabs** (Sold, Similar for Sale, Rent). A new tab such as "Same building" or "Same floor plan".
- **Listing Popularity card.** Already ranks listings; could carry a "why" explanation.
- **Climate Risk and Building permit records cards.** Small cards that could feed a property timeline.
- **Catchment Schools list.** Rank history per school is already loaded; room for program labels, walk time, trend lines.
- **My Notes** ("Write a note", "I've toured this home"). Natural home for viewing checklists.
- **Schedule Viewing / Contact Agent sidebar.** Prefilled message box; anything that adds questions to the viewing request plugs in here.
- **Photo gallery viewer.** Full-screen viewer with a thumbnail strip and a "Schedule Viewing" button; room labels or a link to the Rooms table could sit here.
- **Pre-construction floor plan viewer.** Full-screen plan image with thumbnails and "Contact agent".
- **Pre-construction Deposit And Fees tab** and **assignment Deposit tab.**
- **Map cluster popup** ("N Listings in Selected") and **Map Settings panel** (street, satellite, previously sold toggle, school button).
- **Map "More" filter panel.**
- **Home page curated rows** (Exclusive Precon Assignment, Best For Schools, Sold Below Bought, High Returns, and so on).
- **Phone web home tiles** (For Sale & Sold, Precon, Rental, More).
- **Market Trends page** (chart cards with an existing "Login Required" state).
- **Agent profile** (homes toured, deal map, About).
- **Home Valuation and Why Sell pages** (seller funnel).
- **Recommend Communities** (goal chips: School, Growth, Rental Yield, Land).
- **Chinese toggle** (UI language switch already in the footer).

---

## 7. Ten idea seeds

Each seed names the observation it grows from, the surface it plugs into, the "already thought of" risk, panel appeal, and whether a four-hour interactive front end with mock data is realistic. These go beyond the step 1 trio (same-building comps, budget-vs-sticker, sold-record holes); where a seed touches one of those, it says so.

### 1. Floor Plan Studio for pre-construction

- **Observation:** Junction House exposes 71 floor plan images to visitors, in a viewer that only zooms. The table already gives plan name, beds, baths and sqft. Desktop has no pre-construction entry at all.
- **Idea:** Open a plan, see it scaled from its stated sqft, measure any wall, drop a sofa, bed, desk or dining table, and compare two plans side by side ("JH_1B_R vs JH_1D_C"). Save the layout to the "Contact agent" message.
- **Surface:** Pre-construction floor plan viewer; "Contact agent" button.
- **Already thought of?** The Redesign Visualizer restyles photos; it does not handle space or plans. Risk: this is close to the brief's own example, so judges may expect it. The difference is pairing it with HouseSigma's actual 71-plan catalogue and the precon gap on desktop.
- **Uncertainty in UI:** "Scale estimated from 512 sq ft; walls may be off by about 5%" badge; plans without a sqft figure open in view-only mode.
- **Panel appeal:** High visual wow; feeds precon leads, which are hard to qualify.
- **Prototype:** Yes. Two or three mock plans traced as SVG, draggable furniture, a measuring line.

### 2. Cash to close for exclusive assignments

- **Observation:** 11 Yonge: list $558,000, builder price $780,000, deposit paid $156,980, "Deposit Structure $39,245", occupancy already past. Junction House shows parking cost, storage cost and development levies on another tab.
- **Idea:** A waterfall that turns an assignment into "what you pay, to whom, and when": payment to the assignor, deposit credit, balance owed to the builder at closing, levies, occupancy fees. Slider for closing date; flags when occupancy is stale or a figure is ambiguous.
- **Surface:** Assignment Deposit tab; Schedule Viewing message.
- **Already thought of?** Low risk; the current tab is two raw numbers. HouseSigma may avoid it for liability; showing ranges and "ask the agent" flags rather than advice addresses that.
- **Panel appeal:** Strong. Exclusive assignments are HouseSigma's own inventory and the first home page row; clearer numbers mean better-qualified leads.
- **Prototype:** Yes. Mock two assignments, one with clean data, one with stale occupancy and a missing deposit schedule.

### 3. "Will it fit?" on the Rooms tab

- **Observation:** Every resale listing has a Rooms table with sizes (for example Living 3.1 x 3.98 m, Bedroom 2 3.01 x 2.76 m). The data has quirks: combined rooms listed twice (7.09 x 5.29 m kitchen and dining), missing levels, masked sizes on sold listings.
- **Idea:** Render rooms as scaled boxes grouped by level. Drag your own furniture (with your own measurements) into a room; it turns red when it does not fit with walking clearance. Combined rooms are merged and labeled.
- **Surface:** Key Facts / Rooms tab; My Notes.
- **Already thought of?** Not the same as the Redesign Visualizer (finishes vs space). Boxes are not a floor plan, and the UI says so.
- **Uncertainty in UI:** "Room shape unknown; shown as a rectangle"; "Kitchen and dining share one measurement"; "Size not available" for gated or missing rows.
- **Panel appeal:** Ties to the December 2026 buyer who needs space to live and work; helps a buyer decide before booking.
- **Prototype:** Yes, the cheapest wow on this list.

### 4. Honest cash flow

- **Observation:** Calgary: unknown rent becomes $0, producing a 110% break-even down payment. Condo: the calculator uses the estimate rather than the list price, at 6%.
- **Idea:** The calculator shows which price it uses (toggle list / estimate / your offer), uses rent comparables as a range when the estimate is missing, refuses to compute break-even when rent is unknown, and shows a band rather than one number.
- **Surface:** Mortgage Calculator and Cash Flow Analysis.
- **Already thought of?** Medium risk; they may consider the calculator "educational" and good enough. The pitch is that a wrong number on a listing page costs trust.
- **Panel appeal:** Medium. Investors are a large share of condo traffic (inference from the "Investor Demand (Rent Ratio)" metric and the curated investment rows).
- **Prototype:** Yes, but less visual. Best as a supporting edge-case screen inside another idea.

### 5. Renter's checklist for lease listings

- **Observation:** The lease page has no furnished flag, term, availability date or what rent includes; Tax "$- / -". The brief notes a renter complaint about an agent who added nothing at a showing.
- **Idea:** A checklist card that lists what the listing does not say, lets the renter tick what matters (pets, parking, hydro, move-in date), and sends those as questions with the viewing request so the agent arrives prepared.
- **Surface:** Lease listing Key Facts; Schedule Viewing form.
- **Already thought of?** Low risk. It does not need new data, only honesty about missing data.
- **Panel appeal:** Viewings and lead quality, directly.
- **Prototype:** Yes, but visually modest.

### 6. Property life story timeline

- **Observation:** One condo has 13 history rows (leased, sold, terminated), 7 building permits (latest applied 2020, still in inspection), a 2050 rainfall projection, and an assessment history on BC pages. They sit in separate cards far apart.
- **Idea:** One horizontal timeline you scrub: when it sold, when it was rented, when permits were filed, what the climate projection says, with gaps marked as gaps.
- **Surface:** Listing History area, Climate and permit cards.
- **Already thought of?** Overlaps with step 1's sold-record idea (holes in history). Different angle: it combines sources rather than explaining gaps.
- **Uncertainty in UI:** "Permit belongs to the building, not this unit"; gated rows shown as blank segments.
- **Panel appeal:** Good visual; moderate lead value.
- **Prototype:** Yes.

### 7. School program and walk-time explorer

- **Observation:** Program rows show 0/10 even for a school ranked 175 of 2995; catchment lists mix 0.5 km and 6.7 km; map school pins show a score or "-".
- **Idea:** Group schools by program (English, French Immersion, Gifted), show walk or transit time rings on a small map, and draw each school's rank trend as a sparkline from the history already on the page. "No score for this program" replaces 0.
- **Surface:** Catchment Schools list and map school layer.
- **Already thought of?** Schools exist; this is a fix plus visualization. Moderate risk they plan boundary maps already.
- **Panel appeal:** Families are high-intent buyers; moderate.
- **Prototype:** Yes, with mock schools.

### 8. Bilingual listing with a term glossary

- **Observation:** Chinese mode translates navigation but leaves the AI summary, several headings and many field labels in English. Agents list Cantonese and Mandarin in the directory.
- **Idea:** Side-by-side English and Chinese AI summary, and tap-to-explain for Canadian terms that confuse newcomers (locker, maintenance fee, assignment, conditional, catchment). The agent can share the bilingual version with a client.
- **Surface:** Description block; footer language toggle.
- **Already thought of?** Medium risk; they may plan full translation. The glossary layer is the new part.
- **Panel appeal:** Agents serving Chinese-speaking clients; moderate wow.
- **Prototype:** Yes, mostly text.

### 9. Building stack on the map

- **Observation:** The cluster popup lists units "in Selected" but mixed 375 and 393 King St W, and shows no floors.
- **Idea:** Click a tower and see a vertical stack: floors as rows, units as cells colored by for sale, leased or sold, with price per square foot on hover.
- **Surface:** Map cluster popup.
- **Already thought of?** This is a visual remix of step 1's same-building idea; include only as the visual front end for it.
- **Panel appeal:** Strong visual; condo-heavy GTA.
- **Prototype:** Yes, with one mock building.

### 10. A locked state that sells instead of hides

- **Observation:** Visitors see asterisks, "0 Bedroom (-2)", "Listed for ... on Sign-in required", blank recommendation results, and blurred charts whose numbers are in the page anyway.
- **Idea:** Replace masks with a designed locked state: ghost shape of what you would see, a one-line reason (board rules), and a preview of one unlocked insight. Unknowns are labeled as unknowns, never zeros.
- **Surface:** Every gated card, comparables, Market Trends, Recommend Communities.
- **Already thought of?** High risk; gating follows board (VOW) rules and HouseSigma tunes sign-up conversion closely. Also overlaps with step 1's sold-record idea.
- **Panel appeal:** Sign-ups feed the lead funnel; moderate wow.
- **Prototype:** Yes, but it looks like a design fix, not a product.

**Strongest seeds for a four-hour build (inference):** 1 (Floor Plan Studio), 2 (Cash to close for assignments) and 3 (Will it fit?). They plug into existing surfaces, have visible edge cases, and look good interactively.

---

## Sources read (all on 17 December 2026, America/Toronto)

- [HouseSigma Ontario home](https://housesigma.com/on/)
- [Map Search](https://housesigma.com/on/map/), [Toronto map at zoom 16](https://housesigma.com/on/toronto-real-estate/map/?status=for-sale&lat=43.6440&lon=-79.3960&zoom=16)
- [Condo for sale, 375 King St W](https://housesigma.com/on/toronto-real-estate/1907-375-king-st-w/home/b1DBW7Rrx5R7qlAp/?id_listing=0A9X3j648VK3vgxV)
- [Freehold for sale, 745 Marksbury Rd](https://housesigma.com/on/pickering-real-estate/745-marksbury-road/home/BGMnKYq9VbjYw1Qr/?id_listing=nbq6y12mMkB7o9DA)
- [Lease, 2A Church St](https://housesigma.com/on/toronto-real-estate/1207-2a-church-st/home/NAKv53DRbZVyMnxB/?id_listing=amgL7AxERrmyZ1MW)
- [Sold, 662 Sheppard Ave E](https://housesigma.com/on/north-york-real-estate/706-662-sheppard-avenue-e/home/dXze3eKlkXgy8m9K/?id_listing=jAXw7QlQ5rdyQOzg)
- [BC condo, 6715 Dover Rd](https://housesigma.com/bc/nanaimo-real-estate/402-6715-dover-rd/home/wJKR7P8NNNO7XeLP/?id_listing=AKv53DxBjwJ3MnxB)
- [Calgary detached, 162 Saratoga Close NE](https://housesigma.com/ab/calgary-real-estate/162-saratoga-close-ne/home/nM697k5a6DgYbmwe/?id_listing=aD6p780ApOw7wRQr)
- [Exclusive assignment, 11 Yonge St](https://housesigma.com/on/toronto-real-estate/assign-210-11-yonge-st/home/Xawjy41vBxN7rR18/?id_listing=JKdOYrBOOBjY54lW), [Exclusive assignments list](https://housesigma.com/on/listings/exclusive-precon-assignment/)
- [Pre-construction, Junction House](https://housesigma.com/on/toronto-real-estate/2720-dundas-street-west/precon/4JjAXw7Q213QOzgm), [Precon map (phone web only)](https://housesigma.com/on/precon-map/?status=selling-now)
- [Market Trends, Toronto](https://housesigma.com/on/market-trends/toronto-real-estate)
- [Agents directory](https://housesigma.com/on/agents/), [Agent profile example](https://housesigma.com/on/agents/sammy-kohn/)
- [Home Valuation](https://housesigma.com/home/estimate), [Why Sell](https://housesigma.com/user/sell), [Recommend Communities](https://housesigma.com/home/recommendation)
- [llms.txt](https://housesigma.com/llms.txt)
- [Texas map URL test](https://housesigma.com/tx/austin-real-estate/map/)
- [App Store version history (Redesign Visualizer, 7.37.0)](https://apps.apple.com/ca/app/housesigma-canada-real-estate/id1255490256), [APK mirror note](https://www.apk20.com/apk/rKPIyetimUd/3689)
- [Third-party virtual tour linked from the condo](https://tours.vision360tours.ca/375-king-street-west-toronto/nb/)
