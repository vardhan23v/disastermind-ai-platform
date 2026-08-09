# Build DisasterMind AI: a deterministic, browser-only React + TypeScript emergency-response simulator featuring a digital-twin Leaflet map, 10 pure agent modules, a seeded 2.5-minute cyclone demo script, Chief AI recommendations with human-in-the-loop approval, and a dark mission-control UI. Zero external APIs, zero backend, zero TypeScript errors, zero ESLint warnings.

## Review

Reviewed before you saw it: Step s3 originally described the eventBus as consumed by the DecisionSupport agent, but step s4 defines that agent as a pure function taking messages as a parameter; the corrected plan makes the engine pass collected messages directly and limits the eventBus to the UI feed.; Step s6 referenced a store.predictedState cache that did not exist in step s3's SimulationStore interface or types, which would leave the timeline slider without future-state data; the corrected plan adds predictedStates and a generatePredictions action to the store.; Step s5 proposed CSS transitions on Leaflet Polygon components for flood expansion, but CSS cannot animate SVG path data, so the signature flood animation would snap between shapes; the corrected plan uses JavaScript coordinate interpolation instead.; process.exit (asserted by "Key simulation and agent files exist") is named nowhere in the task, so this check could only be satisfied by inventing it

## Structure

Files and folders this plan touches or creates:

```
src/
  agents/
    callPrioritizationAgent.ts
    decisionSupportAgent.ts
    evacuationAgent.ts
    floodAgent.ts
    governmentReportAgent.ts
    index.ts
    resourceAgent.ts
    satelliteAgent.ts
    shelterAgent.ts
    socialMediaAgent.ts
    weatherAgent.ts
  components/
    Dashboard/
      AgentFeed.tsx
      AlertBanner.tsx
      AnalyticsBar.tsx
      CitizenPortal.tsx
      DamageAssessment.tsx
      RecommendationPanel.tsx
      ResourcePanel.tsx
      ShelterPanel.tsx
      SitrepGenerator.tsx
      SOSTriageQueue.tsx
      TimelineSlider.tsx
    Map/
      DisasterMap.tsx
      FacilityMarkers.tsx
      FloodLayer.tsx
      RouteLayer.tsx
      SOSPins.tsx
      VehicleMarkers.tsx
      WeatherOverlay.tsx
    UI/
      ConfidenceMeter.tsx
  data/
    cityData.ts
    roadNetwork.ts
  features/
    MissionControl.tsx
  hooks/
    useAgentFeed.ts
    useSimulation.ts
  simulation/
    engine.ts
    eventBus.ts
    scriptedTimeline.ts
    store.ts
  types/
    index.ts
  utils/
    formatting.ts
    geoMath.ts
    seededRandom.ts
  App.tsx
  constants.ts
  index.css
  main.tsx
.prettierrc
eslint.config.js
index.html
package.json
tsconfig.json
vite.config.ts
```

- `package.json` - Project manifest: Vite, React, TS, Leaflet, react-leaflet, Recharts, Zustand, jspdf, eslint, prettier, typescript
- `tsconfig.json` - Strict TypeScript config: strict true, noImplicitAny true, strictNullChecks true
- `vite.config.ts` - Vite configuration for React and static assets
- `eslint.config.js` - ESLint with typescript-eslint/recommended, no-explicit-any as error, no-console as warn
- `.prettierrc` - Prettier formatting rules
- `index.html` - HTML entry point with dark theme meta and root div
- `src/main.tsx` - React 18 root renderer mounting App
- `src/App.tsx` - Top-level router/layout toggling MissionControl and CitizenPortal
- `src/index.css` - Global dark mission-control theme, Tailwind-like utility classes for cyan/amber/red accents, animation keyframes
- `src/types/index.ts` - Shared domain types: WorldState, AgentMessage discriminated union, Vehicle, Facility, SOSRequest, Recommendation, Route, GeoZone
- `src/constants.ts` - Simulation constants: TICK_MINUTES, ZONE_IDS, thresholds, vehicle counts, seed strings
- `src/utils/seededRandom.ts` - Deterministic mulberry32 PRNG for seeded simulation
- `src/utils/geoMath.ts` - Pure geo helpers: haversine, point-in-polygon, line-intersection, interpolatePosition
- `src/utils/formatting.ts` - Formatters for time, distance, occupancy percentages, and currency
- `src/data/cityData.ts` - Mock city GeoJSON, ~15 hospitals, ~10 shelters, ~25 ambulances, road graph nodes/edges, elevation zones
- `src/data/roadNetwork.ts` - Road graph adjacency with travel times, bridge flags, and district mappings
- `src/simulation/store.ts` - Zustand SimulationStore: worldState, tick, isPlaying, speed, predictedStates, startSimulation(seed), reset(), advanceTick(), approveRecommendation(id), dispatchVehicle(sosId), generatePredictions(targetTick)
- `src/simulation/engine.ts` - Deterministic tick processor: runs all 10 agents in order, passes collected messages to DecisionSupport agent, applies scripted timeline events, returns next WorldState
- `src/simulation/eventBus.ts` - Typed pub/sub for AgentMessage[] consumed only by the UI AgentFeed; agents do not subscribe
- `src/simulation/scriptedTimeline.ts` - Exact demo script mapping elapsed seconds to disaster events (cyclone, rainfall, bridge collapse, alert escalations)
- `src/agents/weatherAgent.ts` - Pure agent: (WorldState, tick) => WeatherMessage[] with severity score and time-to-impact
- `src/agents/floodAgent.ts` - Pure agent: predicts flood depth polygons and road submersion per zone
- `src/agents/resourceAgent.ts` - Pure agent: computes hospital/shelter/vehicle capacity statuses
- `src/agents/evacuationAgent.ts` - Pure agent: generates safest/fastest/ambulance/relief routes, recalculates on flooded roads
- `src/agents/satelliteAgent.ts` - Pure agent: detects flood extent, fires, collapsed structures from simulated imagery state
- `src/agents/socialMediaAgent.ts` - Pure agent: generates geolocated incident pins from simulated posts with credibility scores
- `src/agents/callPrioritizationAgent.ts` - Pure agent: scores SOS queue urgency 1-10 with reasoning
- `src/agents/shelterAgent.ts` - Pure agent: matches requesters to best shelter by capacity, distance, and flags
- `src/agents/decisionSupportAgent.ts` - Pure agent: receives collected AgentMessage[] from the engine and outputs ranked RecommendationMessages with confidence and explanation
- `src/agents/governmentReportAgent.ts` - Pure agent: aggregates event log into structured SITREP data
- `src/agents/index.ts` - Barrel export for all agent functions
- `src/hooks/useSimulation.ts` - Hook exposing Zustand store selectors and actions to components
- `src/hooks/useAgentFeed.ts` - Hook returning filtered, chronological AgentMessage stream for the collaboration feed
- `src/components/Map/DisasterMap.tsx` - Main react-leaflet MapContainer with layer toggle state and dark OSM tiles
- `src/components/Map/FloodLayer.tsx` - Animated blue flood polygons expanding per tick using Leaflet Polygon with JavaScript vertex interpolation for smooth morphing and CSS opacity transitions
- `src/components/Map/WeatherOverlay.tsx` - Rainfall heatmap and cyclone track cone rendered as Leaflet layers or canvas overlay
- `src/components/Map/VehicleMarkers.tsx` - Smoothly interpolated ambulance/boat/drone markers moving along routes
- `src/components/Map/SOSPins.tsx` - Pulsing SOS pins with urgency color coding
- `src/components/Map/RouteLayer.tsx` - Colored polylines for civilian, ambulance, and relief routes that recalculate live
- `src/components/Map/FacilityMarkers.tsx` - Hospital/shelter markers with capacity ring indicators (green to red)
- `src/components/Dashboard/AnalyticsBar.tsx` - Top live metrics bar: rescued, pending SOS, hospital capacity %, flooded roads, response time, lives saved
- `src/components/Dashboard/AgentFeed.tsx` - Scrolling inter-agent message stream showing sender, recipient, confidence, and explanation
- `src/components/Dashboard/RecommendationPanel.tsx` - Chief AI recommendation cards with Approve/Modify/Reject and expandable Why section
- `src/components/Dashboard/SOSTriageQueue.tsx` - Priority-sorted SOS queue with urgency badges and one-click dispatch nearest unit
- `src/components/Dashboard/ShelterPanel.tsx` - Shelter cards with live occupancy bars and filters for women-safe/pet-friendly
- `src/components/Dashboard/ResourcePanel.tsx` - Sortable facility capacity table from Resource Agent outputs
- `src/components/Dashboard/TimelineSlider.tsx` - Scrubber from -24h to +24h with distinct dashed styling for predicted future states
- `src/components/Dashboard/AlertBanner.tsx` - City status banner: Green/Yellow/Orange/Red/Purple with escalation animations
- `src/components/Dashboard/CitizenPortal.tsx` - Phone-framed mobile view for SOS, alerts, safe route, and nearest shelter
- `src/components/Dashboard/SitrepGenerator.tsx` - Generate and download PDF SITREP using jsPDF from the simulation event log
- `src/components/Dashboard/DamageAssessment.tsx` - Post-disaster statistics panel: buildings, roads, power loss, affected population, economic loss
- `src/components/UI/ConfidenceMeter.tsx` - Reusable SVG gauge showing confidence percentage
- `src/features/MissionControl.tsx` - Primary EOC layout composing the map, side panels, analytics bar, and simulation controls

## Steps

1. **Scaffold Vite + React + TypeScript project and configure strict tooling**
   Initialize the project with Vite (React + TypeScript template) in the workspace root. Install dependencies: react, react-dom, leaflet, react-leaflet, recharts, zustand, jspdf. Install dev dependencies: typescript, @types/react, @types/react-dom, @types/leaflet, @typescript-eslint/eslint-plugin, @typescript-eslint/parser, eslint, prettier, vite. Create tsconfig.json with strict: true, noImplicitAny: true, strictNullChecks: true. Create eslint.config.js extending typescript-eslint/recommended with @typescript-eslint/no-explicit-any set to error and no-console set to warn. Create .prettierrc. Create index.html with a dark background. Create src/main.tsx as the React root renderer and src/index.css with the dark mission-control palette (near-black background, cyan/amber accents, red for critical alerts).

2. **Create shared types, constants, utilities, and mock data**
   Create src/types/index.ts with all domain interfaces: WorldState, AgentMessage (discriminated union with kind literals), Vehicle, Facility, Shelter, Hospital, SOSRequest, Recommendation, RouteSegment, GeoZone, and simulation-specific types. Create src/constants.ts exporting TICK_MINUTES, ZONE_IDS, ALERT_LEVELS, VEHICLE_COUNTS, and flood thresholds. Create src/utils/seededRandom.ts exporting a deterministic mulberry32 PRNG: createSeededRandom(seed: string) => () => number. Create src/utils/geoMath.ts with haversine distance, point-in-polygon, and interpolatePosition. Create src/utils/formatting.ts with formatTime, formatPercent, and formatDistance. Create src/data/cityData.ts exporting realistic mock data for a fictional coastal Indian city: CITY_GEOJSON polygon, HOSPITALS array (~15), SHELTERS array (~10), AMBULANCES array (~25) with start positions, and ELEVATION_ZONES. Create src/data/roadNetwork.ts exporting a road graph (nodes as lat/lng, edges with travel time seconds, bridge flags, district names). Ensure no real phone numbers or personal data are used anywhere.
   Interfaces: function createSeededRandom(seed: string): () => number, function interpolatePosition(a: LatLng, b: LatLng, t: number): LatLng, interface WorldState { tick: number; alertLevel: AlertLevel; rainfall: number; riverLevel: number; floodPolygons: FloodPolygon[]; vehicles: Vehicle[]; hospitals: Hospital[]; shelters: Shelter[]; sosQueue: SOSRequest[]; eventLog: AgentMessage[]; recommendations: Recommendation[]; ... }, type AgentMessage = WeatherMessage | FloodMessage | ResourceMessage | EvacuationMessage | SatelliteMessage | SocialMediaMessage | SOSMessage | ShelterMessage | RecommendationMessage | ReportMessage

3. **Build the deterministic simulation core**
   Create src/simulation/store.ts using Zustand with the SimulationStore interface. It holds worldState, tick, isPlaying, speed, predictedStates: WorldState[], and actions: startSimulation(seed) seeds the RNG and resets to initial state; reset() restores pre-disaster state; advanceTick() calls the engine and commits the next state; approveRecommendation(id) marks a recommendation approved and appends dispatch actions to a pendingActions queue; dispatchVehicle(sosId) assigns the nearest available ambulance; generatePredictions(targetTick) runs the engine forward deterministically from the current seed to pre-compute future states for the timeline slider without mutating the current tick. Create src/simulation/engine.ts exporting processTick(state: WorldState, tick: number, rng: () => number): WorldState. It runs each pure agent function in deterministic order, collects their output messages into an array, passes that array to the DecisionSupport agent as its messages parameter, and applies any pendingActions (e.g., moving ambulances, opening shelters). Create src/simulation/eventBus.ts as a lightweight typed pub/sub for AgentMessage[] consumed only by the UI AgentFeed component; agents do not subscribe to it. Create src/simulation/scriptedTimeline.ts exporting a SCRIPTED_EVENTS array mapping elapsed demo seconds (0-150) to partial WorldState mutations: cyclone appearance at 0s, heavy rain at 20s, flood expansion at 40s, Ring Road flood at 60s, Hospital A 90% capacity at 80s, bridge collapse at 120s, rain easing at 140s. The engine applies these mutations at the correct tick based on simulation speed.
   Interfaces: interface SimulationStore { worldState: WorldState; tick: number; isPlaying: boolean; speed: number; predictedStates: WorldState[]; startSimulation(seed: string): void; reset(): void; advanceTick(): void; approveRecommendation(id: string): void; dispatchVehicle(sosId: string): void; generatePredictions(targetTick: number): void; }, function processTick(state: WorldState, tick: number, rng: () => number): WorldState, function applyScriptedEvents(state: WorldState, simulatedSec: number): Partial<WorldState>

4. **Implement all 10 pure agent functions**
   Create one file per agent under src/agents/. Each exports a pure function with no React imports and no side effects. WeatherAgent, FloodAgent, ResourceAgent, EvacuationAgent, SatelliteAgent, SocialMediaAgent, CallPrioritizationAgent, and ShelterAgent each take (worldState: WorldState, tick: number) => AgentMessage[]. DecisionSupportAgent takes (worldState: WorldState, tick: number, messages: AgentMessage[]) => RecommendationMessage[]; it receives the current tick's collected messages from the engine, not from the event bus. GovernmentReportAgent takes (worldState: WorldState, tick: number, log: AgentMessage[]) => ReportMessage[]. Export all from src/agents/index.ts.
   Interfaces: function weatherAgent(state: WorldState, tick: number): WeatherMessage[], function floodAgent(state: WorldState, tick: number): FloodMessage[], function resourceAgent(state: WorldState, tick: number): ResourceMessage[], function evacuationAgent(state: WorldState, tick: number): EvacuationMessage[], function satelliteAgent(state: WorldState, tick: number): SatelliteMessage[], function socialMediaAgent(state: WorldState, tick: number): SocialMediaMessage[], function callPrioritizationAgent(state: WorldState, tick: number): SOSMessage[], function shelterAgent(state: WorldState, tick: number): ShelterMessage[], function decisionSupportAgent(state: WorldState, tick: number, messages: AgentMessage[]): RecommendationMessage[], function governmentReportAgent(state: WorldState, tick: number, log: AgentMessage[]): ReportMessage[]

5. **Build the digital-twin map and all visual layers**
   Create src/components/Map/DisasterMap.tsx using react-leaflet MapContainer with OpenStreetMap tiles and a dark CSS filter. Add a layers toggle panel. Create src/components/Map/FloodLayer.tsx rendering Leaflet Polygon components from worldState.floodPolygons. To achieve smooth expansion — the signature visual — interpolate polygon vertex coordinates in JavaScript between the previous tick and current tick using requestAnimationFrame, because CSS transitions cannot animate SVG path data; apply CSS opacity transitions only for fade-in/fade-out. Create src/components/Map/WeatherOverlay.tsx rendering the cyclone track cone and rainfall heatmap as Leaflet SVG overlays or a canvas layer. Create src/components/Map/VehicleMarkers.tsx reading worldState.vehicles and interpolating positions along their assigned routes using requestAnimationFrame for smooth movement between ticks. Create src/components/Map/SOSPins.tsx rendering custom divIcon markers that pulse with CSS keyframes, color-coded by urgency. Create src/components/Map/RouteLayer.tsx rendering Polylines for each active route type with distinct colors. Create src/components/Map/FacilityMarkers.tsx rendering CircleMarkers for hospitals/shelters with capacity ring colors (green to red). Wire DisasterMap into src/features/MissionControl.tsx.
   Interfaces: function DisasterMap({ worldState, activeLayers }: DisasterMapProps): JSX.Element, function FloodLayer({ polygons }: FloodLayerProps): JSX.Element, function VehicleMarkers({ vehicles }: VehicleMarkersProps): JSX.Element, function SOSPins({ sosQueue }: SOSPinsProps): JSX.Element, function RouteLayer({ routes }: RouteLayerProps): JSX.Element, function FacilityMarkers({ hospitals, shelters }: FacilityMarkersProps): JSX.Element

6. **Build simulation playback controls and timeline slider**
   Create src/features/MissionControl.tsx as the main layout grid: map center, right-side panel for feeds, bottom timeline, top analytics. Add a prominent 'Simulate Cyclone' button that calls store.startSimulation('disaster-demo-seed') and begins the 2.5-minute scripted playback. Add a Reset button calling store.reset(). Add play/pause and speed controls (1x, 2x, 4x). Create src/components/Dashboard/TimelineSlider.tsx as a range input scrubbing from -24h to +24h. When scrubbing to future ticks, render predicted layers (flood, weather) with dashed/translucent styling by reading from store.predictedStates, which is populated by generatePredictions. Connect controls to the useSimulation hook.
   Interfaces: function MissionControl(): JSX.Element, function useSimulation(): SimulationStore, function TimelineSlider({ min, max, value, onChange }: TimelineSliderProps): JSX.Element

7. **Build Agent Collaboration feed, Analytics Bar, and Confidence Meter**
   Create src/components/Dashboard/AgentFeed.tsx consuming the AgentMessage stream via useAgentFeed. Render messages as cards showing sender agent, recipient agent (if any), timestamp, confidence badge, and expandable explanation. Style inter-agent communication arrows (e.g., Weather → Flood). Create src/components/Dashboard/AnalyticsBar.tsx as a fixed top bar displaying live metrics from worldState: people rescued, pending SOS count, average hospital capacity %, flooded road count, average response time, estimated lives saved. Use requestAnimationFrame for count-up animations. Create src/components/UI/ConfidenceMeter.tsx as a small SVG semi-circle gauge accepting a 0-100 score. Mount all three in MissionControl.
   Interfaces: function AgentFeed({ messages }: AgentFeedProps): JSX.Element, function useAgentFeed(): AgentMessage[], function AnalyticsBar({ stats }: AnalyticsBarProps): JSX.Element, function ConfidenceMeter({ score }: ConfidenceMeterProps): JSX.Element

8. **Build Chief AI recommendations with human-in-the-loop approval**
   Create src/components/Dashboard/RecommendationPanel.tsx reading worldState.recommendations from the DecisionSupport agent. Each card shows the action title, ConfidenceMeter, expandable 'Why' section listing contributing factors (e.g., '110mm/hr rainfall + river at 108%'), and Approve/Modify/Reject buttons. Implement approveRecommendation(id) in the Zustand store: when approved, update worldState by setting ambulance targets (vehicles receive targetHospital/targetShelter), opening shelters (shelter.isOpen = true), and closing roads (road.isClosed = true). These mutations flow reactively to VehicleMarkers and RouteLayer, causing visible map changes within 2 seconds. Rejected recommendations are hidden. Modified recommendations open a simple inline text edit (simulated) that updates the explanation text.
   Interfaces: function RecommendationPanel({ recommendations }: RecommendationPanelProps): JSX.Element, function approveRecommendation(id: string): void, function rejectRecommendation(id: string): void

9. **Build SOS Triage, Shelter, and Resource panels**
   Create src/components/Dashboard/SOSTriageQueue.tsx rendering worldState.sosQueue sorted by CallPrioritization agent urgency score descending. Use color coding: red for 8-10, orange for 5-7, yellow for 1-4. Each row shows location, category (trapped/medical/food/infrastructure), transcript summary, and a 'Dispatch Nearest Unit' button that calls store.dispatchVehicle(sosId), assigning the closest available ambulance and updating its target in worldState. Create src/components/Dashboard/ShelterPanel.tsx showing shelter cards with live occupancy progress bars, distance, and toggle filters for women-safe and pet-friendly flags. Create src/components/Dashboard/ResourcePanel.tsx showing a sortable table of hospitals and fire stations with beds, ICU, O2, and ambulance availability. All panels read from the Zustand store and update live as the simulation ticks.
   Interfaces: function SOSTriageQueue({ sosQueue }: SOSTriageQueueProps): JSX.Element, function dispatchVehicle(sosId: string): void, function ShelterPanel({ shelters }: ShelterPanelProps): JSX.Element, function ResourcePanel({ facilities }: ResourcePanelProps): JSX.Element

10. **Build Citizen Portal, SITREP PDF generator, Damage Assessment, and Alert Banner**
   Create src/components/Dashboard/AlertBanner.tsx reading worldState.alertLevel and displaying Green/Yellow/Orange/Red/Purple with smooth background transitions. Create src/components/Dashboard/CitizenPortal.tsx as a phone-framed view (CSS border-radius and shadow) accessible from App.tsx. It includes a simulated SOS form with photo + location, incoming alert list, safe route preview, and nearest shelter card. Create src/components/Dashboard/SitrepGenerator.tsx with a 'Generate SITREP' button that uses jsPDF to build a formatted PDF from worldState.eventLog: timeline, resources deployed, SOS handled, casualties prevented, forecast, and actions taken. Provide a Download PDF button. Create src/components/Dashboard/DamageAssessment.tsx showing post-simulation statistics: buildings damaged, roads destroyed, power loss %, affected population, and estimated economic loss in ₹. These are computed by the GovernmentReport agent and rendered as cards.
   Interfaces: function AlertBanner({ level }: AlertBannerProps): JSX.Element, function CitizenPortal(): JSX.Element, function SitrepGenerator({ worldState }: SitrepGeneratorProps): JSX.Element, function generateSitrepPdf(worldState: WorldState): jsPDF, function DamageAssessment({ report }: DamageAssessmentProps): JSX.Element

11. **Integrate all features into App.tsx and apply final theme polish**
   Wire src/App.tsx to render MissionControl as the default view and a toggle/button to open CitizenPortal as an overlay or secondary route. Ensure the dark mission-control theme is applied globally: near-black backgrounds (#0a0a0f), cyan (#00f0ff) and amber (#ffb700) accents, red (#ff2a2a) for critical. Use Inter or Space Grotesk via Google Fonts in index.html. Ensure all text is large enough for projection (minimum 14px UI, 24px headlines). Add a persistent 'Simulation / Demo' watermark in the bottom-right corner. Verify every agent output on screen includes a confidence score and expandable explanation. Ensure no component file exceeds ~150 lines; split any oversized component into sub-components. Extract all business logic from JSX into hooks or agent modules. Remove any console.log statements.
   Interfaces: function App(): JSX.Element

12. **Verify zero TypeScript errors, zero ESLint warnings, and deterministic demo**
   Run npm run build to confirm TypeScript compiles with zero errors. Run npm run lint to confirm zero ESLint warnings. Do a manual sanity check by starting the dev server, clicking 'Simulate Cyclone', and verifying the exact 2.5-minute sequence: cyclone at 0s, rain at 20s, flood at 40s, route recalc at 60s, Hospital A 90% at 80s, Chief recommendation appears and can be approved causing ambulances to move and Shelter 4 to open, bridge collapse at 120s, alert Red, rain easing at 140s, analytics update, and SITREP generation at end. Click Reset and confirm instant restoration. Verify that two runs with the same seed produce identical initial states and tick outputs.

## Acceptance checks

- TypeScript compiles with zero errors (`npm run build`)
- ESLint passes with zero warnings (`npm run lint`)

---

Written by OxCode for you to read. Editing this file does not change the run: use the comment box on the plan card to ask for changes.
