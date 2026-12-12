# Roadmap

Live tracker with status checkboxes: https://claude.ai/artifact/A5izWoHZ3k4MYMf3dCca1p
(If this file and the tracker disagree, the tracker wins — ask me to update this file.)

## Build stages
| Stage | When (approx.) | Goal |
|---|---|---|
| 0 | Dec → early Jan | Setup, learn the basics, confirm train/VMU/OSM data, ugly prototype (trains there + back, places, route, weather) |
| 1 | January | Place database: 40–60 checked places near train lines from Vilnius/Kaunas, shown on a map |
| 2 | February | Engine: activity chain → 3 options with trains there and back, route, weather, rules |
| 3 | March (until ~Mar 20) | Usable phone-friendly version, shareable links, report button, 10 private testers |
| — | ~Mar 20 → mid-April | **Exam freeze: no building** |
| 4 | Late April → May | Public beta + weekly "3 train outings" posts |
| 5 | June → August | Field-testing every weekend in Lithuania; buses, berries calendar, fire-ban check, overnight version, accounts |
| 6 | Autumn → | All of Lithuania, Latvia, winter variants, partnerships |

## Features
Priority: **Must** = first working version. **Should** = after it works. **Later** = don't build yet.

| # | Feature / idea | Why it matters | Stage | Priority | Skills it trains | First practice exercise | Data / tools | Diff. |
|---|---|---|---|---|---|---|---|---|
| 1 | Trains there and back (outbound + return) | The main pain: checking trains forward and back by hand | 0–2 | Must | Reading data files, GTFS, dates & times | Print Saturday trains Vilnius → Trakai and back from the timetable file | LTG Link GTFS (or manual timetable) | 3 |
| 2 | Last-train-home warning | Never get stuck in the forest at night | 2 | Must | Time arithmetic, if/else | Given trail end time + walk to station, find the latest train that still works | Train data | 2 |
| 3 | Place database (lakes, beaches, fire pits, rest areas, viewpoints) | The anchors every route is built from | 1 | Must | Databases, SQL basics | Create a places table and add 10 places by hand | Supabase | 2 |
| 4 | Import VMU fire pits & rest areas | Fires are only legal at marked fire pits | 1 | Must | GeoJSON / APIs, cleaning data | Load 20 VMU sites into the places table | VMU map (check terms) | 3 |
| 5 | Import lakes, beaches & paths from OpenStreetMap | Swim spots and trails without typing everything | 1 | Must | Overpass queries, GeoJSON | Query all fire pits and beaches within 5 km of Trakai | OSM / Overpass | 3 |
| 6 | Places near a station (~5 km) | Only show what you can walk to | 1 | Must | Distance, spatial queries | Distance function between two coordinates, then the same in PostGIS | PostGIS | 3 |
| 7 | Map with places and filters | See where hike + swim + fire is possible | 1 | Must | MapLibre, UI components | One marker at Trakai, then all places from the database | MapLibre | 2 |
| 8 | Activity chain input (up to 3, ordered) | The core interaction | 2 | Must | Forms, state, dropdowns | Form with 3 ordered activity dropdowns + time + start city | Next.js / React | 2 |
| 9 | Chain finder: places matching activities in order | Turns "hike → swim → fire" into real places | 2 | Must | Loops, filtering, sorting | From lakes and fire pits, find pairs < 3 km apart | Places table | 4 |
| 10 | Walking route through the chain | Real path, distance, walking time | 2 | Must | Calling an API with a key | Hiking route between 2 points near Trakai, print km + minutes | openrouteservice | 3 |
| 11 | Fit check: walk + activities fit between arrival and last train | Only suggest outings that work | 2 | Must | Logic, time math | Does a 9.5 km route + 1 h swim fit between 09:57 and 19:48? | Trains + route | 3 |
| 12 | Weather per outing | Don't send people out in a storm | 2 | Must | Fetching APIs, JSON | Saturday forecast for Trakai | Open-Meteo | 1 |
| 13 | Ranking + top 3 results | The best 3, not 50 | 2 | Must | Scoring, sorting | Score 5 fake outings and pick the top 3 | Engine | 3 |
| 14 | 3 result cards with a one-line reason | Decide in 10 seconds | 2–3 | Must | UI components | One card: train, route, weather, reason | Next.js | 2 |
| 15 | Rules layer: fire pits only, reserves, border zone | Trust, keeps users out of trouble | 2 | Must | Point-in-polygon | Is a point inside a reserve polygon? | Protected areas, border zone | 3 |
| 16 | Phone-friendly layout (installable web app) | Used on trains and trails | 3 | Must | Responsive CSS, PWA | Make the cards readable on a phone | Tailwind | 2 |
| 17 | "Something was wrong" report button | Keeps data fresh | 3 | Must | Forms, saving to DB | Save a report (place, problem, date) | Supabase | 2 |
| 18 | "Last checked" date + notes per place | Dated info builds trust | 1 | Should | Editing records, dates | Add last_checked and show it on the card | Supabase | 1 |
| 19 | Shareable link per outing | Send the plan to friends | 3 | Should | URL parameters | Rebuild an outing from /outing?from=vilnius&chain=hike-swim-fire | Next.js | 2 |
| 20 | Lithuanian + English versions | Locals and visitors | 3 | Should | i18n | Translate one page + language switch | next-intl or similar | 2 |
| 21 | "Can I go today?" badge | One-glance answer | 3 | Should | Combining data | Show daylight left from sunset time | Open-Meteo | 3 |
| 22 | Simple analytics | Know what people use | 4 | Should | Event tracking | Count searches per day | Plausible / Supabase | 1 |
| 23 | Weekly "3 train outings" post generator | Free content, no filming | 4 | Should | Text from data | Turn this weekend's top 3 into a ready post | Engine | 2 |
| 24 | Intercity & regional buses | Reach much more of Lithuania | 5 | Should | Merging timetable feeds | List departures from Vilnius bus station | Bus data (check access) | 4 |
| 25 | Berry season calendar | Berries + hiking focus | 5 | Should | Date ranges | Which berries are in season on a given date | Own calendar table | 2 |
| 26 | Fire danger / fire ban check | No campfires on banned days | 5 | Should | Reading official data | Find and load today's fire danger level | Official source (to find) | 3 |
| 27 | Overnight version (campsite, morning train) | Campfire-at-the-end vs last train | 5 | Should | Multi-day logic | Day 1 ends at campsite + day 2 morning train | Engine + campsites | 4 |
| 28 | Save & rate outings (accounts) | Bring people back | 5 | Should | Authentication | Sign-in + "save outing" | Supabase Auth | 3 |
| 29 | A-to-B routes between two stations | More options than loops | 2–5 | Should | Graph thinking | Start at station A, end at station B, trains both ways | Trains + route | 4 |
| 30 | Berry likely zones by forest type | Where, not just when | Later | Later | GIS layers | Colour pine forests on the map | Forest data (check) | 5 |
| 31 | Users' own top-3 lists | Community content | Later | Later | User content, moderation | Save 3 outings as a public list | Supabase | 3 |
| 32 | Bike on train variant | Longer distances | Later | Later | Other routing profile | Cycling route instead of walking | openrouteservice | 3 |
| 33 | Winter variants (snow walk, sauna, fire) | Softens the winter dip | 6 | Later | Seasonal logic | Add winter activities | Places table | 2 |
| 34 | Expand to Latvia | Next market, data already open | 6 | Later | Data pipelines | Load Latvia's train GTFS, list departures from Riga | Latvian open GTFS | 4 |
| 35 | Partner farm stays as overnight stops | Overnight option, partnerships | 6 | Later | Partner data | Add 3 farm stays as overnight options | Partners | 2 |

## Learning path (do in order)
| Step | Skill | Why | First exercise | Unlocks # | Hours |
|---|---|---|---|---|---|
| 1 | Terminal + git basics | Save work, undo mistakes | Project folder, commit a README, push to GitHub | All | 3 |
| 2 | Build and publish a web page | Get things online early | Publish an "Outing planner – coming soon" page | 16 | 3 |
| 3 | JavaScript / TypeScript basics | Everything is written in it | Function that filters places by type | 9, 13 | 8 |
| 4 | Fetching APIs + JSON | Weather, routes, map data | Saturday weather for Trakai from Open-Meteo | 10, 12 | 3 |
| 5 | Dates and times | Trains, last train, fit check | Minutes between 09:57 and 19:48 | 1, 2, 11 | 3 |
| 6 | Reading data files (CSV, GTFS) | Timetables come as files | List all LTG Link stations from the stops file | 1, 24 | 6 |
| 7 | Geo basics: coordinates, distance, GeoJSON | Everything is a place on a map | Distance Vilnius → Trakai from coordinates | 6, 9 | 4 |
| 8 | Databases + SQL (Supabase / PostGIS) | Store places, reports, users | Places table, query "all lakes" | 3, 6, 17, 18 | 8 |
| 9 | OpenStreetMap / Overpass | Import lakes, beaches, fire pits | All fire pits within 5 km of Trakai | 5 | 4 |
| 10 | Web maps (MapLibre) | Show places and routes | One marker, then a route line | 7 | 5 |
| 11 | UI components + forms (React / Next.js) | Input, cards, report button | The 3-activity form | 8, 14, 17 | 8 |
| 12 | Algorithms: search + scoring | Chain finder, top 3 | Lake → fire pit pairs under 3 km | 9, 13 | 6 |
| 13 | Point-in-polygon | Reserve and border warnings | Is a point inside a polygon? | 15 | 3 |
| 14 | Responsive design + PWA | Phone use | Cards readable on a phone | 16 | 3 |
| 15 | Authentication + user data | Saved outings | Sign-in with Supabase Auth | 28, 31 | 4 |
