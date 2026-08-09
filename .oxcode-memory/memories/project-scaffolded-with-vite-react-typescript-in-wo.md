---
title: Project scaffolded with Vite + React + TypeScript in wo
slug: project-scaffolded-with-vite-react-typescript-in-wo
tags: 
scope: project
updated_at: 2026-08-08T07:13:02.314Z
source: live
hook: Project scaffolded with Vite + React + TypeScript in workspace root, named `fly`
---

• Project scaffolded with Vite + React + TypeScript in workspace root, named `fly`
• Dependencies installed: react, react-dom, leaflet, react-leaflet, recharts, zustand, jspdf, and dev deps typescript, @types/react, @types/react-dom, @types/leaflet, @typescript-eslint/eslint-plugin, @typescript-eslint/parser, eslint, prettier, vite
• Strict TypeScript configuration enabled in tsconfig.app.json with strict: true, noImplicitAny: true, strictNullChecks: true
• ESLint configured via eslint.config.js extending typescript-eslint/recommended with @typescript-eslint/no-explicit-any as error and no-console as warn
• Prettier configured via .prettierrc with semicolons off, single quotes, trailing commas, 100 print width
• index.html created with dark background (#0a0a0f) and title "fly"
• src/index.css implemented with dark mission-control palette: near-black background, cyan/amber accents, red for critical alerts
• All tooling verified to pass: `tsc --noEmit` and `eslint src` both report zero errors
- Created shared domain types in `src/types/index.ts` including `WorldState`, `AgentMessage` (discriminated union), `Vehicle`, `Facility`, `Shelter`, `Hospital`, `SOSRequest`, `Recommendation`, `RouteSegment`, `GeoZone`, and simulation-specific types.
- Defined constants in `src/constants.ts` such as `TICK_MINUTES`, `ZONE_IDS`, `ALERT_LEVELS`, `VEHICLE_COUNTS`, and flood thresholds.
- Implemented seeded random number generator in `src/utils/seededRandom.ts` using mulberry32 with FNV-1a hashing.
- Developed geographic math utilities in `src/utils/geoMath.ts`: haversine distance, point-in-polygon, and position interpolation.
- Added formatting helpers in `src/utils/formatting.ts`: `formatTime`, `formatPercent`, `formatDistance`.
- Generated mock data for a fictional coastal Indian city in `src/data/cityData.ts`: includes `CITY_GEOJSON`, hospitals, shelters, vehicles, and elevation zones; no real personal data used.
- Built road network data in `src/data/roadNetwork.ts` with nodes, edges, travel times, bridge flags, and district information.
- Ensured all generated data and code comply with user constraint: no real phone numbers or personal data.
