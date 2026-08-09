import type { WorldState, AgentMessage, RecommendationMessage } from '../types';

/**
 * DecisionSupportAgent — analyses the current tick's collected messages and
 * produces actionable recommendations for the Chief AI dashboard.
 * Runs every 4 ticks when critical messages (SOS or flood) are present.
 *
 * Pure function: (worldState, tick, messages) => RecommendationMessage[]
 */
export function decisionSupportAgent(
  _state: WorldState,
  tick: number,
  messages: AgentMessage[],
): RecommendationMessage[] {
  const criticalMessages = messages.filter(
    (m) => m.kind === 'sos' || m.kind === 'flood',
  );
  if (criticalMessages.length === 0 || tick % 4 !== 0) return [];

  return criticalMessages.slice(0, 2).map((m, i) => {
    const relatedIds: string[] =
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