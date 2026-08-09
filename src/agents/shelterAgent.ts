import type { WorldState, ShelterMessage } from '../types';

/**
 * ShelterAgent — reports shelters that are near or at capacity.
 * Runs every 3 ticks.
 * Pure function: (worldState, tick) => ShelterMessage[]
 */
export function shelterAgent(state: WorldState, tick: number): ShelterMessage[] {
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