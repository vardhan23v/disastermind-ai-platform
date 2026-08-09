import type { WorldState, AgentMessage } from '../types';
import { applyScriptedEvents } from './scriptedTimeline';
import { DEFAULT_TICK_INTERVAL_MS, VEHICLE_PROPS } from '../constants';

// ─── Agent stubs (deterministic, pure functions) ──────────────────────────────

function runWeatherAgent(state: WorldState, tick: number): AgentMessage[] {
  const windSpeed =
    state.alertLevel === 'red'
      ? 130
      : state.alertLevel === 'orange'
        ? 90
        : 40;
  return [
    {
      kind: 'weather',
      tick,
      rainfallMmH: state.rainfall,
      windSpeedKmH: windSpeed,
      riverLevelM: state.riverLevel,
      alertLevel: state.alertLevel,
    },
  ];
}

function runFloodAgent(state: WorldState, tick: number): AgentMessage[] {
  const newFloods = state.floodPolygons.filter((fp) => fp.firstSeenTick === tick);
  if (newFloods.length === 0) return [];
  return [
    {
      kind: 'flood',
      tick,
      newPolygons: newFloods,
      updatedPolygons: [],
      removedPolygonIds: [],
    },
  ];
}

function runResourceAgent(state: WorldState, tick: number): AgentMessage[] {
  return state.vehicles
    .filter((v) => v.status !== 'idle')
    .slice(0, 3)
    .map((v) => ({
      kind: 'resource' as const,
      tick,
      vehicleId: v.id,
      vehicleStatus: v.status,
      fuel: v.fuel,
      position: v.position,
    }));
}

function runEvacuationAgent(state: WorldState, tick: number): AgentMessage[] {
  if (tick % 3 !== 0 || state.floodPolygons.length === 0) return [];
  // Stub: no evacuations generated yet
  return [];
}

function runSatelliteAgent(state: WorldState, tick: number): AgentMessage[] {
  if (tick % 5 !== 0) return [];
  const center = state.hospitals[0]?.position ?? { lat: 17.385, lng: 83.22 };
  return [
    {
      kind: 'satellite',
      tick,
      imageDataUrl: '',
      bounds: [
        { lat: center.lat - 0.05, lng: center.lng - 0.05 },
        { lat: center.lat + 0.05, lng: center.lng + 0.05 },
      ],
    },
  ];
}

function runSocialMediaAgent(
  state: WorldState,
  tick: number,
  randomValue: number
): AgentMessage[] {
  if (tick % 3 !== 0 || state.sosQueue.length === 0) return [];
  const idx = Math.floor(randomValue * state.sosQueue.length);
  const sos = state.sosQueue[idx];
  return [
    {
      kind: 'social_media',
      tick,
      position: sos.position,
      text: 'Emergency reported in this area',
      handle: '@citizen_reporter',
      credibility: 0.6 + randomValue * 0.3,
    },
  ];
}

function runSOSAgent(state: WorldState, tick: number): AgentMessage[] {
  const newSOS = state.sosQueue.filter((s) => s.receivedTick === tick);
  return newSOS.map((sos) => ({
    kind: 'sos' as const,
    tick,
    request: sos,
  }));
}

function runShelterAgent(state: WorldState, tick: number): AgentMessage[] {
  if (tick % 3 !== 0) return [];
  return state.shelters
    .filter((s) => s.occupied >= s.capacity * 0.8)
    .slice(0, 2)
    .map((s) => ({
      kind: 'shelter' as const,
      tick,
      shelterId: s.id,
      shelterName: s.name,
      status: s.status,
      occupied: s.occupied,
      capacity: s.capacity,
    }));
}

function runDecisionSupportAgent(
  _state: WorldState,
  tick: number,
  messages: AgentMessage[]
): AgentMessage[] {
  const criticalMessages = messages.filter(
    (m) => m.kind === 'sos' || m.kind === 'flood'
  );
  if (criticalMessages.length === 0 || tick % 4 !== 0) return [];

  return criticalMessages.slice(0, 2).map((m, i) => {
    const relatedIds =
      m.kind === 'sos'
        ? [m.request.id]
        : m.kind === 'flood'
          ? m.newPolygons.map((p) => p.id)
          : [];
    return {
      kind: 'recommendation' as const,
      tick,
      recommendation: {
        id: `rec_${tick}_${i}`,
        tick,
        title: m.kind === 'sos' ? 'Dispatch rescue team' : 'Monitor flood zone',
        description:
          m.kind === 'sos'
            ? 'SOS request requires immediate response'
            : 'Flood levels rising in affected area',
        status: 'proposed' as const,
        source: 'decision_support',
        relatedIds,
      },
    };
  });
}

function runReportAgent(state: WorldState, tick: number): AgentMessage[] {
  if (tick % 10 !== 0) return [];
  return [
    {
      kind: 'report',
      tick,
      title: 'Situation Report',
      summary: `Tick ${tick} situation update`,
      metrics: {
        totalSOS: state.sosQueue.length,
        resolvedSOS: state.sosQueue.filter((s) => s.status === 'rescued').length,
        activeVehicles: state.vehicles.filter((v) => v.status === 'dispatched').length,
        stuckVehicles: state.vehicles.filter((v) => v.status === 'stuck').length,
        shelterOccupancy: state.shelters.reduce((sum, s) => sum + s.occupied, 0),
        hospitalOccupancy: state.hospitals.reduce((sum, h) => sum + h.occupied, 0),
        evacuatedPeople: 0,
        floodedAreaKm2: state.floodPolygons.length * 0.5,
      },
    },
  ];
}

// ─── Tick processor ───────────────────────────────────────────────────────────

export function processTick(
  state: WorldState,
  tick: number,
  rng: () => number
): WorldState {
  // Consume exactly one deterministic random value per tick
  const randomValue = rng();

  const simulatedSec = tick * (DEFAULT_TICK_INTERVAL_MS / 1000);
  const scripted = applyScriptedEvents(state, simulatedSec);

  let nextState: WorldState = { ...state, ...scripted, tick };

  // Run pure agent functions in deterministic order
  const messages: AgentMessage[] = [];

  messages.push(...runWeatherAgent(nextState, tick));
  messages.push(...runFloodAgent(nextState, tick));
  messages.push(...runResourceAgent(nextState, tick));
  messages.push(...runEvacuationAgent(nextState, tick));
  messages.push(...runSatelliteAgent(nextState, tick));
  messages.push(...runSocialMediaAgent(nextState, tick, randomValue));
  messages.push(...runSOSAgent(nextState, tick));
  messages.push(...runShelterAgent(nextState, tick));
  messages.push(...runDecisionSupportAgent(nextState, tick, messages));
  messages.push(...runReportAgent(nextState, tick));

  // Apply fuel burn for active vehicles
  const updatedVehicles = nextState.vehicles.map((v) => {
    if (v.status === 'dispatched' || v.status === 'returning') {
      const burn = VEHICLE_PROPS[v.kind].fuelBurnPerTick;
      const newFuel = Math.max(0, v.fuel - burn);
      if (newFuel <= 0) {
        return { ...v, fuel: 0, status: 'stuck' as const };
      }
      return { ...v, fuel: newFuel };
    }
    return v;
  });

  // Extract recommendations from messages
  const newRecommendations = messages
    .filter((m): m is AgentMessage & { kind: 'recommendation' } => m.kind === 'recommendation')
    .map((m) => m.recommendation);

  return {
    ...nextState,
    vehicles: updatedVehicles,
    eventLog: [...nextState.eventLog, ...messages],
    recommendations: [...nextState.recommendations, ...newRecommendations],
    closedRoadIds: nextState.closedRoadIds ?? [],
  };
}
