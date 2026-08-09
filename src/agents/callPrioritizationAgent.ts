import type { WorldState, SOSMessage } from '../types';

/**
 * CallPrioritizationAgent — surfaces newly received SOS requests for this tick.
 * Pure function: (worldState, tick) => SOSMessage[]
 */
export function callPrioritizationAgent(state: WorldState, tick: number): SOSMessage[] {
  const newSOS = state.sosQueue.filter((s) => s.receivedTick === tick);
  return newSOS.map((sos) => ({
    kind: 'sos' as const,
    tick,
    request: sos,
  }));
}