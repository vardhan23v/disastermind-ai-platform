import type { WorldState, AgentMessage, ReportMessage } from '../types';

/**
 * GovernmentReportAgent — produces a periodic situation report summarising
 * key metrics across the entire response operation.
 * Runs every 10 ticks.
 *
 * Pure function: (worldState, tick, log) => ReportMessage[]
 */
export function governmentReportAgent(
  state: WorldState,
  tick: number,
  _log: AgentMessage[],
): ReportMessage[] {
  void _log; // consumed by the engine; signature required by contract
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