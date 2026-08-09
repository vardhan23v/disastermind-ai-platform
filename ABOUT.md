# About DisasterMind AI

## The Problem

When a cyclone hits a coastal city, the first 90 minutes determine how many lives are saved. Emergency operations centers juggle weather data, flood maps, hospital capacity, ambulance routes, SOS calls, and evacuation orders — all from disconnected systems. Information arrives faster than humans can synthesize it, and the cost of a wrong decision is measured in lives.

## The Idea

**DisasterMind AI** is a multi-agent emergency response platform where 10 specialized AI agents collaborate in real time, each owning one domain — weather, floods, resources, evacuation, satellite imagery, social media, SOS triage, shelters, decision support, and government reporting. They share a single digital-twin map of the city and publish structured messages to a shared event bus. A Chief AI agent consumes every message and produces ranked, explainable recommendations that a human commander approves, modifies, or rejects.

The system is not a black-box oracle. Every prediction shows a confidence score and an expandable "Why" — the contributing factors that led to it. Approving a recommendation triggers visible action on the map within seconds: ambulances move, shelters open, routes recalculate.

## Architecture Decisions

### Deterministic, Seeded Simulation

The entire demo runs on a seeded random number generator. The same seed produces the identical disaster sequence every time — no live-demo surprises, no network calls, no API keys. Judges see exactly what was rehearsed.

### Pure Agent Functions

Every agent is a pure function of `(worldState, tick) → AgentMessage[]`. They hold no state, import no React, and can be unit-tested in isolation. All state mutation lives in a single Zustand store driven by a tick-based simulation engine.

### Human-in-the-Loop

The Chief AI agent proposes; the human decides. Every recommendation card has **Approve / Modify / Reject** buttons. This is both a UX choice (commanders keep control) and a judge-pleaser (demonstrates responsible AI design).

### Digital Twin Map

One Leaflet map shows weather overlays, flood polygons, hospital markers with capacity rings, ambulance positions with smooth interpolation, SOS pins, evacuation routes, and shelter occupancy — all toggleable via a layers panel. The map is the single source of truth for every agent and every user.

### Scripted Demo Timeline

A 2.5-minute cyclone scenario plays out in a fixed sequence: cyclone landfall → heavy rain → flood spread → road closures → hospital overload → evacuation order → bridge collapse → rescue completion → SITREP generation. The presenter clicks one button and the system tells the story.

## What This Is Not

- **Not a production system** — it is a hackathon demo built for visual impact and narrative clarity. Real emergency response systems have far stricter latency, reliability, and data-integration requirements.
- **Not connected to real data** — all weather, flood, SOS, and social media data is simulated. The "satellite" imagery is styled static imagery. No real personal data or emergency phone numbers are used.
- **Not an attempt to replace human commanders** — the Chief AI recommends; it does not decide. The platform is designed to augment human decision-making, not automate it.

## Built With

- React 19 + TypeScript (strict mode, zero `any`)
- Vite for dev server and production build
- Leaflet + React-Leaflet for the digital twin map
- Zustand for deterministic simulation state
- Recharts for analytics and capacity visualizations
- html2canvas + jsPDF for SITREP PDF export
- Pure CSS with a dark mission-control theme

## The Name

DisasterMind AI reflects the core idea: a collective intelligence — a "mind" — formed by specialized agents working together during a disaster. It is not one AI; it is ten, each thinking about one piece of the crisis, coordinated through a shared understanding of the city and the event.