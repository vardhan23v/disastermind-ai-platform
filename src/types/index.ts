// ─── Coordinate & Geo Primitives ───────────────────────────────────────────────

export interface LatLng {
  lat: number;
  lng: number;
}

export interface GeoPolygon {
  /** Ordered ring of vertices (closed: last === first). */
  vertices: LatLng[];
}

export interface FloodPolygon {
  id: string;
  polygon: GeoPolygon;
  /** Water depth in metres at the centroid. */
  depthM: number;
  /** Tick when this polygon first appeared. */
  firstSeenTick: number;
}

export interface GeoZone {
  id: string;
  name: string;
  polygon: GeoPolygon;
  /** Average elevation above sea level in metres. */
  elevationM: number;
  /** Population estimate for the zone. */
  population: number;
}

// ─── Alert Levels ─────────────────────────────────────────────────────────────

export type AlertLevel = 'green' | 'yellow' | 'orange' | 'red';

// ─── Vehicles ─────────────────────────────────────────────────────────────────

export type VehicleKind = 'ambulance' | 'rescue_boat' | 'supply_truck';

export type VehicleStatus = 'idle' | 'dispatched' | 'returning' | 'stuck';

export interface Vehicle {
  id: string;
  kind: VehicleKind;
  position: LatLng;
  status: VehicleStatus;
  /** ID of the SOS request this vehicle is assigned to, if any. */
  assignedSOS: string | null;
  /** Fuel remaining as a fraction 0–1. */
  fuel: number;
  /** Maximum passengers / patients the vehicle can carry. */
  capacity: number;
  /** Current number of passengers / patients aboard. */
  occupants: number;
  /** Target hospital ID when dispatched for medical evacuation. */
  targetHospital?: string;
  /** Target shelter ID when dispatched for evacuation. */
  targetShelter?: string;
}

// ─── Facilities ───────────────────────────────────────────────────────────────

export type FacilityStatus = 'operational' | 'full' | 'compromised' | 'evacuated';

export interface Facility {
  id: string;
  name: string;
  position: LatLng;
  status: FacilityStatus;
  /** Total bed / capacity count. */
  capacity: number;
  /** Currently occupied beds / slots. */
  occupied: number;
}

export interface Hospital extends Facility {
  /** Specialties available. */
  specialties: string[];
  /** Whether the hospital has backup power. */
  hasBackupPower: boolean;
}

export interface Shelter extends Facility {
  /** Whether the shelter is pet-friendly. */
  petFriendly: boolean;
  /** Whether the shelter has wheelchair access. */
  wheelchairAccessible: boolean;
  /** Whether the shelter is designated women-safe. */
  womenSafe: boolean;
  /** Whether the shelter has been opened for evacuees. */
  isOpen?: boolean;
}

// ─── SOS Requests ─────────────────────────────────────────────────────────────

export type SOSPriority = 'critical' | 'high' | 'medium' | 'low';

export type SOSStatus = 'pending' | 'assigned' | 'in_progress' | 'rescued' | 'deceased' | 'cancelled';

export interface SOSRequest {
  id: string;
  position: LatLng;
  priority: SOSPriority;
  status: SOSStatus;
  /** Number of people needing rescue. */
  peopleCount: number;
  /** Tick when the SOS was received. */
  receivedTick: number;
  /** Tick when the SOS was resolved, if applicable. */
  resolvedTick: number | null;
  /** Free-text description from the caller. */
  description: string;
}

// ─── Recommendations ──────────────────────────────────────────────────────────

export type RecommendationStatus = 'proposed' | 'approved' | 'rejected' | 'executed';

export interface Recommendation {
  id: string;
  tick: number;
  title: string;
  description: string;
  status: RecommendationStatus;
  /** Which agent module produced this recommendation. */
  source: string;
  /** Optional IDs of related entities (vehicles, shelters, etc.). */
  relatedIds: string[];
  /** Confidence score 0–100 (computed by UI if absent). */
  confidence?: number;
  /** Human-readable contributing factors for the 'Why' section. */
  factors?: string[];
}

// ─── Route Segment ────────────────────────────────────────────────────────────

export interface RouteSegment {
  from: LatLng;
  to: LatLng;
  /** Travel time in seconds under current conditions. */
  travelTimeS: number;
  /** Distance in metres. */
  distanceM: number;
  /** Whether this segment crosses a bridge. */
  isBridge: boolean;
  /** Whether this segment is currently flooded. */
  isFlooded: boolean;
  /** Whether this segment has been closed by operator decision. */
  isClosed: boolean;
}

// ─── Agent Messages (discriminated union) ─────────────────────────────────────

export interface WeatherMessage {
  kind: 'weather';
  tick: number;
  rainfallMmH: number;
  windSpeedKmH: number;
  riverLevelM: number;
  alertLevel: AlertLevel;
}

export interface FloodMessage {
  kind: 'flood';
  tick: number;
  newPolygons: FloodPolygon[];
  updatedPolygons: FloodPolygon[];
  removedPolygonIds: string[];
}

export interface ResourceMessage {
  kind: 'resource';
  tick: number;
  vehicleId: string;
  vehicleStatus: VehicleStatus;
  fuel: number;
  position: LatLng;
}

export interface EvacuationMessage {
  kind: 'evacuation';
  tick: number;
  zoneId: string;
  zoneName: string;
  /** Number of people advised to evacuate. */
  peopleAffected: number;
  recommendedShelterIds: string[];
}

export interface SatelliteMessage {
  kind: 'satellite';
  tick: number;
  /** Base64-encoded or data-URI image snapshot. */
  imageDataUrl: string;
  /** Bounding box of the image. */
  bounds: [LatLng, LatLng];
}

export interface SocialMediaMessage {
  kind: 'social_media';
  tick: number;
  position: LatLng;
  text: string;
  /** Fictional handle, never a real person. */
  handle: string;
  /** 0–1 credibility score assigned by the social-media agent. */
  credibility: number;
}

export interface SOSMessage {
  kind: 'sos';
  tick: number;
  request: SOSRequest;
}

export interface ShelterMessage {
  kind: 'shelter';
  tick: number;
  shelterId: string;
  shelterName: string;
  status: FacilityStatus;
  occupied: number;
  capacity: number;
}

export interface RecommendationMessage {
  kind: 'recommendation';
  tick: number;
  recommendation: Recommendation;
}

export interface ReportMessage {
  kind: 'report';
  tick: number;
  title: string;
  summary: string;
  /** Key metrics for the dashboard. */
  metrics: ReportMetrics;
}

export type AgentMessage =
  | WeatherMessage
  | FloodMessage
  | ResourceMessage
  | EvacuationMessage
  | SatelliteMessage
  | SocialMediaMessage
  | SOSMessage
  | ShelterMessage
  | RecommendationMessage
  | ReportMessage;

// ─── Report Metrics ───────────────────────────────────────────────────────────

export interface ReportMetrics {
  totalSOS: number;
  resolvedSOS: number;
  activeVehicles: number;
  stuckVehicles: number;
  shelterOccupancy: number;
  hospitalOccupancy: number;
  evacuatedPeople: number;
  floodedAreaKm2: number;
}

// ─── World State ──────────────────────────────────────────────────────────────

export interface WorldState {
  tick: number;
  alertLevel: AlertLevel;
  rainfall: number;
  riverLevel: number;
  floodPolygons: FloodPolygon[];
  vehicles: Vehicle[];
  hospitals: Hospital[];
  shelters: Shelter[];
  sosQueue: SOSRequest[];
  eventLog: AgentMessage[];
  recommendations: Recommendation[];
  /** IDs of road edges that have been closed by operator decision. */
  closedRoadIds: string[];
  /** Whether the simulation is actively running. */
  isRunning: boolean;
  /** Simulation speed multiplier (1 = real-time, 60 = 1 tick per second). */
  speed: number;
}

// ─── Simulation Config ────────────────────────────────────────────────────────

export interface SimulationConfig {
  /** Seed string for the deterministic PRNG. */
  seed: string;
  /** Total ticks in the scenario. */
  totalTicks: number;
  /** Tick interval in milliseconds at 1× speed. */
  tickIntervalMs: number;
  /** Initial alert level. */
  initialAlertLevel: AlertLevel;
}

// ─── Road Network ─────────────────────────────────────────────────────────────

export interface RoadNode {
  id: string;
  position: LatLng;
  district: string;
}

export interface RoadEdge {
  id: string;
  from: string;
  to: string;
  /** Travel time in seconds under normal conditions. */
  travelTimeS: number;
  /** Distance in metres. */
  distanceM: number;
  /** Whether this edge crosses a bridge. */
  isBridge: boolean;
  /** Whether this edge is one-way. */
  oneWay: boolean;
  /** Whether this edge has been closed by operator decision. */
  isClosed?: boolean;
}

export interface RoadGraph {
  nodes: Record<string, RoadNode>;
  edges: RoadEdge[];
}