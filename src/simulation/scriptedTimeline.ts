import type { WorldState, FloodPolygon, SOSRequest } from '../types';

export interface ScriptedEvent {
  atSec: number;
  mutate: (state: WorldState) => Partial<WorldState>;
}

// ─── Flood polygons ───────────────────────────────────────────────────────────

const FLOOD_OLD_PORT: FloodPolygon = {
  id: 'flood_old_port',
  polygon: {
    vertices: [
      { lat: 17.410, lng: 83.183 },
      { lat: 17.414, lng: 83.198 },
      { lat: 17.407, lng: 83.203 },
      { lat: 17.402, lng: 83.193 },
      { lat: 17.404, lng: 83.183 },
      { lat: 17.410, lng: 83.183 },
    ],
  },
  depthM: 1.2,
  firstSeenTick: 16,
};

const FLOOD_FISHERMANS: FloodPolygon = {
  id: 'flood_fishermans',
  polygon: {
    vertices: [
      { lat: 17.403, lng: 83.203 },
      { lat: 17.410, lng: 83.198 },
      { lat: 17.413, lng: 83.210 },
      { lat: 17.406, lng: 83.216 },
      { lat: 17.398, lng: 83.210 },
      { lat: 17.403, lng: 83.203 },
    ],
  },
  depthM: 0.9,
  firstSeenTick: 16,
};

const FLOOD_RING_NORTH: FloodPolygon = {
  id: 'flood_ring_north',
  polygon: {
    vertices: [
      { lat: 17.393, lng: 83.243 },
      { lat: 17.398, lng: 83.238 },
      { lat: 17.403, lng: 83.248 },
      { lat: 17.406, lng: 83.258 },
      { lat: 17.398, lng: 83.263 },
      { lat: 17.390, lng: 83.256 },
      { lat: 17.393, lng: 83.243 },
    ],
  },
  depthM: 0.6,
  firstSeenTick: 24,
};

const FLOOD_MANGROVE: FloodPolygon = {
  id: 'flood_mangrove',
  polygon: {
    vertices: [
      { lat: 17.346, lng: 83.193 },
      { lat: 17.353, lng: 83.198 },
      { lat: 17.358, lng: 83.193 },
      { lat: 17.356, lng: 83.183 },
      { lat: 17.348, lng: 83.180 },
      { lat: 17.346, lng: 83.193 },
    ],
  },
  depthM: 1.5,
  firstSeenTick: 24,
};

const FLOOD_BRIDGE_NORTH: FloodPolygon = {
  id: 'flood_bridge_north',
  polygon: {
    vertices: [
      { lat: 17.383, lng: 83.255 },
      { lat: 17.387, lng: 83.258 },
      { lat: 17.386, lng: 83.262 },
      { lat: 17.382, lng: 83.260 },
      { lat: 17.383, lng: 83.255 },
    ],
  },
  depthM: 2.0,
  firstSeenTick: 48,
};

const SOS_BRIDGE_COLLAPSE: SOSRequest = {
  id: 'sos_bridge_collapse',
  position: { lat: 17.385, lng: 83.258 },
  priority: 'critical',
  status: 'pending',
  peopleCount: 12,
  receivedTick: 48,
  resolvedTick: null,
  description: 'Bridge collapsed, multiple vehicles stranded',
};

// ─── Scripted event timeline (0 – 150 demo seconds) ───────────────────────────

export const SCRIPTED_EVENTS: ScriptedEvent[] = [
  {
    atSec: 0,
    mutate: () => ({
      alertLevel: 'orange' as const,
      rainfall: 45,
      riverLevel: 3.2,
    }),
  },
  {
    atSec: 20,
    mutate: () => ({
      alertLevel: 'red' as const,
      rainfall: 85,
      riverLevel: 5.0,
    }),
  },
  {
    atSec: 40,
    mutate: () => ({
      floodPolygons: [FLOOD_OLD_PORT, FLOOD_FISHERMANS],
    }),
  },
  {
    atSec: 60,
    mutate: (state) => ({
      floodPolygons: [FLOOD_RING_NORTH, FLOOD_MANGROVE],
      vehicles: state.vehicles.map((v) =>
        v.id === 'amb_11' ? { ...v, status: 'stuck' as const } : v
      ),
    }),
  },
  {
    atSec: 80,
    mutate: (state) => ({
      hospitals: state.hospitals.map((h) =>
        h.id === 'hosp_govt_general'
          ? { ...h, occupied: Math.round(h.capacity * 0.9), status: 'full' as const }
          : h
      ),
    }),
  },
  {
    atSec: 120,
    mutate: () => ({
      floodPolygons: [FLOOD_BRIDGE_NORTH],
      sosQueue: [SOS_BRIDGE_COLLAPSE],
    }),
  },
  {
    atSec: 140,
    mutate: () => ({
      alertLevel: 'orange' as const,
      rainfall: 40,
      riverLevel: 4.0,
    }),
  },
];

// ─── Event applicator ─────────────────────────────────────────────────────────

export function applyScriptedEvents(
  state: WorldState,
  simulatedSec: number
): Partial<WorldState> {
  const applicable = SCRIPTED_EVENTS.filter((e) => e.atSec <= simulatedSec);
  if (applicable.length === 0) return {};

  let result: Partial<WorldState> = {};
  const floodPolygons = [...state.floodPolygons];
  const sosQueue = [...state.sosQueue];

  for (const event of applicable) {
    const mutation = event.mutate(state);

    if (mutation.alertLevel !== undefined)
      result = { ...result, alertLevel: mutation.alertLevel };
    if (mutation.rainfall !== undefined)
      result = { ...result, rainfall: mutation.rainfall };
    if (mutation.riverLevel !== undefined)
      result = { ...result, riverLevel: mutation.riverLevel };
    if (mutation.vehicles !== undefined)
      result = { ...result, vehicles: mutation.vehicles };
    if (mutation.hospitals !== undefined)
      result = { ...result, hospitals: mutation.hospitals };
    if (mutation.shelters !== undefined)
      result = { ...result, shelters: mutation.shelters };

    if (mutation.floodPolygons) {
      for (const fp of mutation.floodPolygons) {
        if (!floodPolygons.some((p) => p.id === fp.id)) {
          floodPolygons.push(fp);
        }
      }
    }
    if (mutation.sosQueue) {
      for (const sos of mutation.sosQueue) {
        if (!sosQueue.some((s) => s.id === sos.id)) {
          sosQueue.push(sos);
        }
      }
    }
  }

  return {
    ...result,
    floodPolygons,
    sosQueue,
  };
}
