import type { WorldState, FloodMessage } from '../types';

/**
 * FloodAgent — detects new flood polygons that appeared this tick.
 * Pure function: (worldState, tick) => FloodMessage[]
 */
export function floodAgent(state: WorldState, tick: number): FloodMessage[] {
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