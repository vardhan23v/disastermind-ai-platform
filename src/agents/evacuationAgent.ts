import type { WorldState, EvacuationMessage } from '../types';
import { ELEVATION_ZONES } from '../data/cityData';
import { FLOOD_THRESHOLDS } from '../constants';
import { pointInPolygon } from '../utils/geoMath';

/**
 * EvacuationAgent — recommends evacuation for zones where flooding overlaps
 * populated areas. Runs every 3 ticks.
 * Pure function: (worldState, tick) => EvacuationMessage[]
 */
export function evacuationAgent(state: WorldState, tick: number): EvacuationMessage[] {
  if (tick % 3 !== 0 || state.floodPolygons.length === 0) return [];

  const messages: EvacuationMessage[] = [];

  for (const zone of ELEVATION_ZONES) {
    // Skip zones above the low-elevation threshold unless flooding is severe
    if (zone.elevationM > FLOOD_THRESHOLDS.lowElevationM && state.alertLevel !== 'red') {
      continue;
    }

    // Check whether any flood polygon overlaps this zone
    const isFlooded = state.floodPolygons.some((fp) => {
      // Check if any flood vertex lies inside the zone polygon
      return fp.polygon.vertices.some((v) => pointInPolygon(v, zone.polygon));
    });

    if (!isFlooded) continue;

    // Find nearest shelters (up to 3)
    const recommendedShelterIds = state.shelters
      .filter((s) => s.status === 'operational' && s.occupied < s.capacity)
      .slice(0, 3)
      .map((s) => s.id);

    messages.push({
      kind: 'evacuation',
      tick,
      zoneId: zone.id,
      zoneName: zone.name,
      peopleAffected: zone.population,
      recommendedShelterIds,
    });
  }

  return messages;
}