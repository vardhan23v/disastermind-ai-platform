# DisasterMind AI

**Multi-agent emergency response platform** — 10 specialized AI agents collaborate in real time to help governments, rescue teams, hospitals, and citizens make life-saving decisions during a disaster.

Built as a deterministic, browser-only React + TypeScript simulation. Zero external APIs, zero backend, zero surprises during a live demo.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) and click **⚡ Simulate Cyclone** to run the full 2.5-minute scripted demo.

## Architecture

```
src/
  agents/        — 10 pure agent functions, one per file
  simulation/    — tick engine, seeded RNG, event bus, scripted timeline
  components/    — Dashboard panels, Map layers, UI primitives
  features/      — MissionControl (main dashboard), CitizenPortal
  types/         — shared interfaces, discriminated unions
  data/          — mock GeoJSON, hospitals, shelters, road graph
  utils/         — geo math, formatting, seeded random
```

### The 10 Agents

| # | Agent | Role |
|---|-------|------|
| 1 | Weather Intelligence | Cyclone track, rainfall, severity scoring |
| 2 | Flood Prediction | Depth per zone, spread polygons, road flooding |
| 3 | Emergency Resource | Hospital/ambulance capacity tracking |
| 4 | Smart Evacuation | Route calculation with live flood rerouting |
| 5 | Satellite Vision | Before/after damage detection |
| 6 | Social Media Intelligence | Geolocated incident pins from simulated posts |
| 7 | Call Prioritization | SOS triage with urgency scoring |
| 8 | Shelter Recommendation | Best-match shelter with occupancy tracking |
| 9 | Decision Support (Chief AI) | Ranked recommendations with Approve/Modify/Reject |
| 10 | Government Report | Auto-generated SITREP with PDF export |

### Simulation Engine

- **Deterministic & seeded** — same seed produces identical demo every run
- **Tick-based** — 1 tick = 5 simulated minutes
- **Scripted timeline** — 2.5-minute cyclone scenario with escalating events
- **Human-in-the-loop** — Chief AI recommendations require explicit approval

## Demo Script

| Time | Event |
|------|-------|
| 0:00 | Cyclone appears offshore; alert Yellow |
| 0:20 | Heavy rain; river rises; alert → Orange |
| 0:40 | Flood polygons expand; first SOS pins |
| 1:00 | Ring Road floods; evacuation reroutes |
| 1:20 | Hospital A at 90%; Chief AI recommends evacuation |
| 1:40 | Ambulances deploy; Shelter 4 opens |
| 2:00 | Bridge collapse; alert → Red |
| 2:20 | Rain eases; 340 rescued |
| 2:30 | Generate SITREP → PDF |

## Tech Stack

- **React 19 + TypeScript** (strict mode, zero `any`)
- **Vite** — dev server and build
- **Leaflet + React-Leaflet** — digital twin map
- **Zustand** — simulation state management
- **Recharts** — analytics and charts
- **html2canvas + jsPDF** — SITREP PDF export

## Code Quality

- TypeScript strict mode — no `any`, no `@ts-ignore`
- ESLint + Prettier — zero warnings
- Agents are pure functions of `(worldState, tick) → AgentMessage[]`
- All state mutation confined to the simulation store