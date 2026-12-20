# HouseSigma Nearby

[Open the map](https://zoubiromar.github.io/HouseSigma_BuilderChallenge/)

Independent Midtown Toronto prototype. Listings, photos, prices, school examples, bus stops and simulated reach are illustrative. No MLS connection, user account, agent notification or paid provider request is required.

[Open a family comparison](https://zoubiromar.github.io/HouseSigma_BuilderChallenge/?demo=family) with two sample homes in the simulated 20-minute overlap. Choose Compare homes.

## Try it

1. Open **Map layers**. Enable Travel time. Pick a neighbourhood or use the pin button, then add destination B. Mode and minutes are independent. Dark violet is the intersection. Use **Fit areas** if needed. The optional checkbox limits matches to every selected area.
2. Turn on **Nearby places**. Select libraries, EarlyON family programs, groceries, cafés or pharmacies. Choose a pin or browse the location list. Select a home to measure straight-line distance and discover other results in range.
3. Enable **River flooding** and **Development proposals** independently. Inspect the shaded ravines north of Eglinton or open a brown application marker. A proposal is not necessarily approved or built.
4. Select a price and **Compare** twice or use **Compare two visible homes**. The reusable summary never sends a message. Use **Share** for a URL with filters, map centre, layers, preset destinations and picks. Custom pins, search text, watched homes, keys and provider responses are excluded. The map centre itself can be sensitive. Live results may change.
5. Set a price ceiling or room minimum. The left results tab keeps close misses separate. A single difference can qualify within 5% of price, one bedroom or bath short, or at most 250 m outside one reach polygon. This is distance to an edge, not extra minutes. Sale/lease, status, yard, type and date stay strict. Counts describe the viewport, including homes behind panels.

## Deploy and run

The site is entirely inside `docs/`. The included GitHub Actions workflow tests the build and refreshes the dated development excerpt when possible before publishing. Trigger it with Actions → Publish Nearby to GitHub Pages → Run workflow on main to refresh without editing files. The root entry redirects for branch deployments. In [Pages settings](https://github.com/zoubiromar/HouseSigma_BuilderChallenge/settings/pages) choose **Deploy from a branch → main → /docs → Save** if branch publishing is needed. The root README and ideas remain untouched. A current browser with DecompressionStream support and HTTP(S) is required.

```sh
python3 -m http.server 8130 --bind 127.0.0.1 --directory docs
# In a second terminal, with Node 22 or later
node --test tests/*.mjs
```

Open [the local map](http://127.0.0.1:8130/). No package installation or credentials are needed for the map or tests. The tests use provider fixtures and a local-only HTTP server.

## What the layers mean

| Feed | Behaviour and constraints |
| --- | --- |
| [OpenFreeMap](https://openfreemap.org/) and [OpenStreetMap](https://www.openstreetmap.org/copyright) | Adapted basemap from 14 Dec 2026, bounded at zoom 13. The optional business lookup requests six neighbouring zoom-14 vector tiles once per session or refresh. The business area is smaller than the City box. Contributor freshness varies, some names or categories may be missing, and pins are decluttered. The directory gives the full selected list. See Map sources for adapted databases under ODbL 1.0. © OpenStreetMap contributors, OpenMapTiles, OpenFreeMap. |
| [City libraries](https://gis.toronto.ca/arcgis/rest/services/cot_geospatial28/MapServer/28) and [EarlyON](https://gis.toronto.ca/arcgis/rest/services/cot_geospatial22/MapServer/4) | 11 library and 10 family program locations read 19 Dec 2026. Optional CORS refresh uses WGS84 GeoJSON, rejects partial responses and keeps the dated sample on failure. A retrieval date does not establish program availability. |
| [TRCA polygon](https://www.arcgis.com/home/item.html?id=50ee80b4a2dc4d3ebfb71a2fc33d597a) and [companion line](https://services1.arcgis.com/d0ZCwU7eGKVeNiEE/arcgis/rest/services/Floodline_TRCA_Line/FeatureServer/0) | Checked on selection. Input envelope and output use EPSG 4326. Polygons and line records are both required. Geometry is generalized to 0.00003 degrees for display, with holes retained. Blue lines distinguish estimated and engineered limits. Amber indicates other annotations including unmapped spills. River flooding only. No safety, flood probability, parcel or insurance finding. Sewer and urban drainage are excluded. Verify with the [authority](https://trca.ca/conservation/flood-risk-management/flood-plain-map-viewer/). File edits do not date individual studies. |
| [Toronto Development Applications](https://open.toronto.ca/dataset/development-applications/) | Six selected files in the 19 Dec 2026 snapshot. A live refresh looks up the active CKAN resource, checks the City licence, reads up to 500 recent address rows in wards 08, 12 and 15, omits missing coordinates and groups by application number. Older projects and secondary addresses may be missed. Cross-origin CKAN reads failed locally. A dated snapshot remains labelled. A server-side refresh can use the gateway below, or run `node backend/server.mjs --snapshot` and deploy the resulting `docs/applications.json`. Review the output before publishing. Check status at [AIC](https://www.toronto.ca/aic/). |
| [TravelTime](https://docs.traveltime.com/api/reference/isochrones) | Simulation uses shaped distance envelopes without routing. Live service uses arrival_searches for the next Monday–Friday in America/Toronto, including DST. Check holidays and local schedules. Canada is listed in [supported countries](https://docs.traveltime.com/api/overview/supported-countries). Plan access, particular journeys and real-time service are unverified. Changes switch back to simulation. |
| [Google Places](https://developers.google.com/maps/documentation/places/web-service/policies) | Optional dedicated map-free list only. No result caching, map pins, copied provider data or derived rankings. Shows Google Maps and returned third-party credits. Review the public [privacy and terms](docs/privacy.html), pricing and deployment rights before enabling. |
| [Mapbox isochrones](https://docs.mapbox.com/api/navigation/isochrone/) | Optional separate Mapbox GL JS map. This API goes **from** points, with walk, cycle or drive up to 60 minutes. It never filters the inbound results and never draws on the OSM map. Transit is unsupported. Both map loads and contour requests can incur costs. |

The fixed City/TRCA window is longitude −79.44 to −79.34 and latitude 43.69 to 43.74. It is a prototype query area, not a jurisdiction boundary. ArcGIS uses outSR=4326 and GeoJSON longitude then latitude. Toronto development X/Y are interpreted as [NAD83 MTM zone 10](https://epsg.io/2952), using a neighbourhood-scale datum approximation. The catalogue lacks a per-record CRS declaration. Tested against a Toronto GIS point with both coordinate pairs. Null, swapped and implausible values are omitted. The map projection uses the original vector tile origin, not a screenshot. Distances use a local scale and omit routing barriers.

Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/). Contains information made available under the [Toronto and Region Conservation Authority (TRCA)’s Open Data Licence v 1.0](https://trca.ca/about/open-data-licence/). No endorsement is implied.

## Optional gateway

GitHub Pages serves static files. Never put service keys in that folder, a public build variable, storage, a query string or a commit. Rotate any private key disclosed in chat. No secret is supplied in this project.

1. Run `node backend/server.mjs` on a trusted host with Node 22+. It binds only to 127.0.0.1 port 8787. For local testing set `gateway` in `docs/feeds.js` to `http://127.0.0.1:8787` and serve the map at the exact local origin above. The City route works without keys.
2. For deployment, put the loopback server behind a protected HTTPS reverse proxy. Restrict access, use server authentication and persistent quotas at the edge, redact logs and set `APP_ORIGIN=https://zoubiromar.github.io` (no path). Set `gateway` to that HTTPS service origin without a trailing slash. CORS checks the origin, which is shared by all sites on this GitHub account. It is not authentication. If using an authenticated proxy, configure its session transport and CSRF protection first. The sample client sends no cookies. Keep the public demo disconnected until safeguards have been verified.
3. Only after verifying allowed publication, account entitlements, billing limits and endpoint restrictions, inject `TRAVELTIME_APP_ID`, `TRAVELTIME_API_KEY` and/or `GOOGLE_PLACES_API_KEY` through a server-side secret manager. Enable Places API (New) and restrict its key to the correct API and server IPs. The server accepts JSON POST only and uses fixed provider URLs. No secrets are returned. [Google security guidance](https://developers.google.com/maps/api-security-best-practices).
4. Optional Mapbox GL uses only `MAPBOX_PUBLIC_TOKEN`. A public token **is visible to browsers at runtime**. Allow only the deployed URL and minimum scopes, and never use a secret token. Require provider-side restrictions and spending controls. The gateway only limits token delivery, not subsequent Mapbox requests. [Mapbox token guidance](https://docs.mapbox.com/help/dive-deeper/access-tokens/).
5. The gateway blocks metered endpoints unless `ENABLE_PROVIDERS=yes` and `MAX_PROVIDER_UNITS` is a positive integer. The process cap resets on restart and is not a billing limit. Missing configuration returns unavailable. Do not enable these routes under a no-charge requirement without a verified hard limit. Keep routing, Maps terms and third-party attribution under review.

Last checked 19 Dec 2026. Live means a provider response was retrieved in the session, not a guarantee of currency or completeness. Empty space never establishes safety, enrolment or absence of future development.
