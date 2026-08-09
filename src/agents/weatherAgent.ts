import type { WorldState, WeatherMessage } from '../types';

/**
 * WeatherAgent — reports current meteorological conditions every tick.
 * Pure function: (worldState, tick) => WeatherMessage[]
 */
export function weatherAgent(state: WorldState, tick: number): WeatherMessage[] {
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