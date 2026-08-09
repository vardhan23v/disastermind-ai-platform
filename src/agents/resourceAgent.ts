import type { WorldState, ResourceMessage } from '../types';

/**
 * ResourceAgent — reports status of active (non-idle) vehicles.
 * Pure function: (worldState, tick) => ResourceMessage[]
 */
export function resourceAgent(state: WorldState, tick: number): ResourceMessage[] {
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