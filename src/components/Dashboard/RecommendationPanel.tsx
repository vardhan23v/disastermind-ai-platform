import { useMemo } from 'react';
import type { Recommendation } from '../../types';
import { useSimulationStore } from '../../simulation/store';
import { RecommendationCard } from './RecommendationCard';

export interface RecommendationPanelProps {
  recommendations: Recommendation[];
}

export function RecommendationPanel({ recommendations }: RecommendationPanelProps) {
  const worldState = useSimulationStore((s) => s.worldState);

  const visible = useMemo(
    () => recommendations.filter((r) => r.status !== 'rejected'),
    [recommendations],
  );

  return (
    <div className="rec-panel">
      <div className="rec-panel-header">
        <h3>Chief AI Recommendations</h3>
        <span className="rec-panel-count">
          {visible.filter((r) => r.status === 'proposed').length} pending
        </span>
      </div>

      <div className="rec-panel-list">
        {visible.length === 0 && (
          <div className="rec-panel-empty">
            <p>No active recommendations</p>
            <span className="rec-panel-hint">
              Recommendations appear when agents detect critical events.
            </span>
          </div>
        )}

        {visible.map((rec) => (
          <RecommendationCard key={rec.id} rec={rec} worldState={worldState} />
        ))}
      </div>
    </div>
  );
}

