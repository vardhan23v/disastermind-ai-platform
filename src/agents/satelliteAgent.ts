import type { WorldState, SatelliteMessage } from '../types';

/**
 * SatelliteAgent — produces a satellite snapshot every 5 ticks.
 * In this browser-only simulator the image data is a placeholder;
 * the bounds cover the city area.
 * Pure function: (worldState, tick) => SatelliteMessage[]
 */
export function satelliteAgent(state: WorldState, tick: number): SatelliteMessage[] {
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