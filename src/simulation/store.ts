import { create } from 'zustand';
import type { WorldState } from '../types';
import { processTick } from './engine';
import { eventBus } from './eventBus';
import { createSeededRandom } from '../utils/seededRandom';
import { haversineDistance } from '../utils/geoMath';
import {
  DEFAULT_TICK_INTERVAL_MS,
  SCENARIO_TOTAL_TICKS,
} from '../constants';
import { ALL_VEHICLES, HOSPITALS, SHELTERS } from '../data/cityData';

// ─── Pending action types ─────────────────────────────────────────────────────

interface PendingAction {
  type: 'dispatch_vehicle';
  sosId: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function cloneState(state: WorldState): WorldState {
  return structuredClone(state);
}

function createInitialState(): WorldState {
  return {
    tick: 0,
    alertLevel: 'green',
    rainfall: 0,
    riverLevel: 2.0,
    floodPolygons: [],
    vehicles: ALL_VEHICLES.map((v) => ({ ...v, position: { ...v.position } })),
    hospitals: HOSPITALS.map((h) => ({
      ...h,
      position: { ...h.position },
      specialties: [...h.specialties],
    })),
    shelters: SHELTERS.map((s) => ({ ...s, position: { ...s.position } })),
    sosQueue: [],
    eventLog: [],
    recommendations: [],
    closedRoadIds: [],
    isRunning: false,
    speed: 1,
  };
}

function dispatchVehicleToSOS(state: WorldState, sosId: string): WorldState {
  const sos = state.sosQueue.find((s) => s.id === sosId);
  if (!sos || sos.status !== 'pending') return state;

  const availableAmbulance = state.vehicles
    .filter((v) => v.kind === 'ambulance' && v.status === 'idle' && v.fuel > 0.1)
    .sort((a, b) => {
      const distA = haversineDistance(a.position, sos.position);
      const distB = haversineDistance(b.position, sos.position);
      return distA - distB;
    })[0];

  if (!availableAmbulance) return state;

  return {
    ...state,
    vehicles: state.vehicles.map((v) =>
      v.id === availableAmbulance.id
        ? { ...v, status: 'dispatched' as const, assignedSOS: sosId }
        : v
    ),
    sosQueue: state.sosQueue.map((s) =>
      s.id === sosId ? { ...s, status: 'assigned' as const } : s
    ),
  };
}

function applyPendingActions(state: WorldState, actions: PendingAction[]): WorldState {
  return actions.reduce((s, action) => {
    if (action.type === 'dispatch_vehicle') {
      return dispatchVehicleToSOS(s, action.sosId);
    }
    return s;
  }, state);
}

// ─── Timer management ─────────────────────────────────────────────────────────

let tickInterval: ReturnType<typeof setInterval> | null = null;

function restartTimer(get: () => SimulationStore) {
  if (tickInterval) {
    clearInterval(tickInterval);
    tickInterval = null;
  }
  const state = get();
  if (!state.isPlaying) return;

  const intervalMs = DEFAULT_TICK_INTERVAL_MS / state.speed;
  tickInterval = setInterval(() => {
    const current = get();
    if (current.isPlaying && current.tick < SCENARIO_TOTAL_TICKS) {
      current.advanceTick();
    } else if (current.tick >= SCENARIO_TOTAL_TICKS && tickInterval) {
      clearInterval(tickInterval);
      tickInterval = null;
    }
  }, intervalMs);
}

// ─── Store interface ──────────────────────────────────────────────────────────

export interface SimulationStore {
  worldState: WorldState;
  tick: number;
  isPlaying: boolean;
  speed: number;
  predictedStates: WorldState[];
  seed: string;
  pendingActions: PendingAction[];

  startSimulation(seed: string): void;
  reset(): void;
  advanceTick(): void;
  approveRecommendation(id: string): void;
  rejectRecommendation(id: string): void;
  modifyRecommendation(id: string, newDescription: string): void;
  dispatchVehicle(sosId: string): void;
  generatePredictions(targetTick: number): void;
  togglePlayback(): void;
  setSpeed(speed: number): void;
}

// ─── Zustand store ────────────────────────────────────────────────────────────

export const useSimulationStore = create<SimulationStore>((set, get) => ({
  worldState: createInitialState(),
  tick: 0,
  isPlaying: false,
  speed: 1,
  predictedStates: [],
  seed: 'default',
  pendingActions: [],

  startSimulation: (seed: string) => {
    const initialState = createInitialState();
    initialState.isRunning = true;
    set({
      worldState: initialState,
      tick: 0,
      isPlaying: true,
      speed: 1,
      predictedStates: [],
      seed,
      pendingActions: [],
    });
    restartTimer(get);
  },

  reset: () => {
    if (tickInterval) {
      clearInterval(tickInterval);
      tickInterval = null;
    }
    const initialState = createInitialState();
    set({
      worldState: initialState,
      tick: 0,
      isPlaying: false,
      predictedStates: [],
      pendingActions: [],
    });
  },

  advanceTick: () => {
    const { worldState, tick, seed, pendingActions } = get();
    const nextTick = tick + 1;

    // Create RNG advanced to current tick (deterministic)
    const rng = createSeededRandom(seed);
    for (let i = 0; i < tick; i++) {
      rng();
    }

    let nextState = processTick(worldState, nextTick, rng);
    nextState = applyPendingActions(nextState, pendingActions);

    const newMessages = nextState.eventLog.slice(worldState.eventLog.length);
    eventBus.publish(newMessages);

    set({
      worldState: nextState,
      tick: nextTick,
      pendingActions: [],
    });
  },

  approveRecommendation: (id: string) => {
    const { worldState, pendingActions } = get();
    const rec = worldState.recommendations.find((r) => r.id === id);
    if (!rec || rec.status !== 'proposed') return;

    const newPending: PendingAction[] = [...pendingActions];
    let nextVehicles = worldState.vehicles;
    let nextShelters = worldState.shelters;
    let nextClosedRoadIds = [...worldState.closedRoadIds];

    // Dispatch / rescue → assign nearest idle ambulance to SOS and set target hospital
    if (
      rec.title.toLowerCase().includes('dispatch') ||
      rec.title.toLowerCase().includes('rescue')
    ) {
      const sosId = rec.relatedIds.find((rid) =>
        worldState.sosQueue.some((s) => s.id === rid)
      );
      if (sosId) {
        newPending.push({ type: 'dispatch_vehicle', sosId });
        const nearestHospital = worldState.hospitals
          .filter((h) => h.status !== 'evacuated')
          .sort((a, b) => {
            const sos = worldState.sosQueue.find((s) => s.id === sosId);
            if (!sos) return 0;
            return (
              haversineDistance(a.position, sos.position) -
              haversineDistance(b.position, sos.position)
            );
          })[0];
        if (nearestHospital) {
          nextVehicles = nextVehicles.map((v) =>
            v.assignedSOS === sosId
              ? { ...v, targetHospital: nearestHospital.id }
              : v
          );
        }
      }
    }

    // Evacuation / shelter → open related shelters
    if (
      rec.title.toLowerCase().includes('evacuat') ||
      rec.title.toLowerCase().includes('shelter')
    ) {
      nextShelters = nextShelters.map((s) =>
        rec.relatedIds.includes(s.id) ? { ...s, isOpen: true } : s
      );
    }

    // Monitor flood / bridge → close related road edges (bridges or flood-adjacent)
    if (
      rec.title.toLowerCase().includes('monitor') ||
      rec.title.toLowerCase().includes('close') ||
      rec.title.toLowerCase().includes('bridge')
    ) {
      for (const rid of rec.relatedIds) {
        if (rid.startsWith('e_') && !nextClosedRoadIds.includes(rid)) {
          nextClosedRoadIds.push(rid);
        }
      }
    }

    set({
      worldState: {
        ...worldState,
        vehicles: nextVehicles,
        shelters: nextShelters,
        closedRoadIds: nextClosedRoadIds,
        recommendations: worldState.recommendations.map((r) =>
          r.id === id ? { ...r, status: 'approved' as const } : r
        ),
      },
      pendingActions: newPending,
    });
  },

  rejectRecommendation: (id: string) => {
    const { worldState } = get();
    const rec = worldState.recommendations.find((r) => r.id === id);
    if (!rec || rec.status !== 'proposed') return;

    set({
      worldState: {
        ...worldState,
        recommendations: worldState.recommendations.map((r) =>
          r.id === id ? { ...r, status: 'rejected' as const } : r
        ),
      },
    });
  },

  modifyRecommendation: (id: string, newDescription: string) => {
    const { worldState } = get();
    const rec = worldState.recommendations.find((r) => r.id === id);
    if (!rec || rec.status !== 'proposed') return;

    set({
      worldState: {
        ...worldState,
        recommendations: worldState.recommendations.map((r) =>
          r.id === id ? { ...r, description: newDescription } : r
        ),
      },
    });
  },

  dispatchVehicle: (sosId: string) => {
    const { worldState } = get();
    const newState = dispatchVehicleToSOS(worldState, sosId);
    set({ worldState: newState });
  },

  generatePredictions: (targetTick: number) => {
    const { worldState, tick, seed } = get();
    if (targetTick <= tick) {
      set({ predictedStates: [] });
      return;
    }

    // Create RNG advanced to current tick (same as actual run)
    const rng = createSeededRandom(seed);
    for (let i = 0; i < tick; i++) {
      rng();
    }

    let state = cloneState(worldState);
    const predictions: WorldState[] = [];

    for (let t = tick + 1; t <= targetTick; t++) {
      state = processTick(state, t, rng);
      predictions.push(cloneState(state));
    }

    set({ predictedStates: predictions });
  },

  togglePlayback: () => {
    const { isPlaying } = get();
    const newPlaying = !isPlaying;
    set({ isPlaying: newPlaying });
    if (newPlaying) {
      restartTimer(get);
    } else if (tickInterval) {
      clearInterval(tickInterval);
      tickInterval = null;
    }
  },

  setSpeed: (speed: number) => {
    set({ speed });
    const { isPlaying } = get();
    if (isPlaying) {
      restartTimer(get);
    }
  },
}));
