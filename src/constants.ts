import type { AlertLevel } from './types';

// ─── Time ─────────────────────────────────────────────────────────────────────

/** One simulation tick represents 2.5 real-world minutes. */
export const TICK_MINUTES = 2.5;

/** Total ticks in the standard cyclone scenario (2.5 hours). */
export const SCENARIO_TOTAL_TICKS = 60;

/** Default tick interval in milliseconds at 1× speed. */
export const DEFAULT_TICK_INTERVAL_MS = 2_500;

// ─── Zone IDs ─────────────────────────────────────────────────────────────────

export const ZONE_IDS = [
  'zone_old_port',
  'zone_fishermans_colony',
  'zone_market_district',
  'zone_civil_lines',
  'zone_medical_quarter',
  'zone_university_area',
  'zone_industrial_estate',
  'zone_suburban_north',
  'zone_suburban_south',
  'zone_coastal_highway',
  'zone_river_delta',
  'zone_mangrove_belt',
] as const;

export type ZoneId = (typeof ZONE_IDS)[number];

// ─── Alert Levels ─────────────────────────────────────────────────────────────

export const ALERT_LEVELS: readonly AlertLevel[] = ['green', 'yellow', 'orange', 'red'];

export const ALERT_THRESHOLDS = {
  /** Rainfall in mm/h to escalate from green → yellow. */
  rainfallYellow: 30,
  /** Rainfall in mm/h to escalate from yellow → orange. */
  rainfallOrange: 60,
  /** Rainfall in mm/h to escalate from orange → red. */
  rainfallRed: 100,
  /** River level in metres to escalate from green → yellow. */
  riverYellow: 3.0,
  /** River level in metres to escalate from yellow → orange. */
  riverOrange: 5.0,
  /** River level in metres to escalate from orange → red. */
  riverRed: 7.0,
} as const;

// ─── Flood Thresholds ─────────────────────────────────────────────────────────

export const FLOOD_THRESHOLDS = {
  /** Rainfall mm/h above which low-lying zones begin to flood. */
  rainfallFloodStart: 40,
  /** River level in metres above which riverine flooding begins. */
  riverFloodStart: 3.5,
  /** Elevation in metres below which a zone is considered low-lying. */
  lowElevationM: 5,
  /** Depth in metres at which a road segment is considered impassable. */
  impassableDepthM: 0.5,
} as const;

// ─── Vehicle Counts ───────────────────────────────────────────────────────────

export const VEHICLE_COUNTS = {
  ambulances: 25,
  rescue_boats: 8,
  supply_trucks: 6,
} as const;

// ─── Vehicle Properties ───────────────────────────────────────────────────────

export const VEHICLE_PROPS = {
  ambulance: {
    capacity: 2,
    fuelCapacity: 1.0,
    fuelBurnPerTick: 0.008,
    speedKmH: 60,
  },
  rescue_boat: {
    capacity: 6,
    fuelCapacity: 1.0,
    fuelBurnPerTick: 0.012,
    speedKmH: 25,
  },
  supply_truck: {
    capacity: 10,
    fuelCapacity: 1.0,
    fuelBurnPerTick: 0.01,
    speedKmH: 45,
  },
} as const;

// ─── Facility Defaults ────────────────────────────────────────────────────────

export const HOSPITAL_DEFAULT_CAPACITY = 200;
export const SHELTER_DEFAULT_CAPACITY = 500;

// ─── Map Defaults ─────────────────────────────────────────────────────────────

/** Default centre of the fictional coastal city (near 17°N, 83°E — east coast of India). */
export const MAP_CENTER = { lat: 17.385, lng: 83.22 };

export const MAP_DEFAULT_ZOOM = 13;

// ─── Agent Tick Intervals ─────────────────────────────────────────────────────

/** How often (in ticks) each agent module runs. */
export const AGENT_INTERVALS = {
  weather: 1,
  flood: 1,
  resource: 2,
  evacuation: 3,
  satellite: 5,
  social_media: 2,
  sos: 1,
  shelter: 3,
  recommendation: 4,
  report: 10,
} as const;