# Outing planner (Lithuania → Baltics)

## What this project is
A web app that plans outdoor day trips in Lithuania **by train**. The user picks up to 3 activities
in order (e.g. hike → swim → campfire), a start city, a date and how much time they have.
The app returns **3 ready-made outings**, each with:
- the train there **and the last train back** (the core pain this app solves),
- a walking route that passes the activities in the chosen order,
- the weather,
- rule warnings (fires only at official fire pits, strict reserves, border zone).

Focus for the first versions: **berries + hiking + swimming + campfire**, starting from **Vilnius and Kaunas, trains only**.
Later: buses, all of Lithuania, then Latvia and Estonia.

Full feature list and learning path: see @docs/ROADMAP.md
Live tracker (source of truth for status): https://claude.ai/artifact/A5izWoHZ3k4MYMf3dCca1p

## About me (the developer)
- I'm a first-time coder, learning while I build. I study law and have ~2–3 h/day (more during breaks).
- I work on **Windows**, with VS Code and Claude Code in the Claude desktop app.
- I speak Lithuanian, English and French. Explain things to me in English unless I ask otherwise.

## How to work with me
- **One small task at a time.** If I ask for something big, propose a plan of small steps first.
- **Explain what you write**: which files you created and why, in plain words. I want to learn, not just get code.
- **Suggest a git commit after each working step**, with a clear message.
- **Stay in scope.** Don't build features marked "Should" or "Later" in the roadmap unless I ask.
- **Prefer simple, boring solutions** over clever ones. Few dependencies.
- Before deleting or rewriting a lot of code, tell me and wait for my OK.
- If you're unsure how a Lithuanian rule, train detail or data source works, say so instead of guessing.

## Tech choices (current plan)
- Web app: Next.js + TypeScript, Tailwind CSS. Mobile-friendly first (used on phones, on trains).
- Database: Supabase (Postgres + PostGIS for geographic queries).
- Map: MapLibre with OpenStreetMap / Protomaps tiles.
- Walking routes: openrouteservice (foot-hiking profile, free tier).
- Weather: Open-Meteo (free tier is **non-commercial only** — needs a paid plan once the app earns money).
- Hosting: a free tier that allows the project's use (check commercial terms before monetising).
- Budget: under ~€100/year. Avoid paid services unless I approve.

## Data sources (check licences before using)
- Trains: LTG Link timetable (GTFS) — access to be confirmed; fallback: a few lines typed in by hand.
- Fire pits / rest areas: VMU (state forest enterprise) recreation map — reuse terms to be confirmed.
- Lakes, beaches, paths, fire pits: OpenStreetMap (ODbL licence → attribution required).
- City buses: open GTFS via stops.lt. Intercity/regional buses: later, access to be confirmed.
- Latvia (later): national train and intercity bus GTFS are open data.

## Rules the app must respect
- Campfires **only** at official, marked fire pits.
- No suggestions inside strict nature reserves; warn near the Belarus/Russia border zone.
- Never identify mushrooms or say anything is edible. Berry/mushroom info is about season and conditions only.
- Show "last checked" dates on places; never present uncertain info as certain.

## Current stage
Stage 0 — setup and checking the data (see ROADMAP.md, "Build stages").
