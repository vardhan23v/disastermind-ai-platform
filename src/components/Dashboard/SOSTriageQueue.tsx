import { useMemo, useCallback } from 'react';
import type { SOSRequest } from '../../types';
import { useSimulationStore } from '../../simulation/store';
import { haversineDistance } from '../../utils/geoMath';
import { detectCategory, computeUrgency, type EnrichedSOS } from './SOSTriageLogic';
import { SOSCard } from './SOSCard';

export interface SOSTriageQueueProps {
  sosQueue: SOSRequest[];
}

export function SOSTriageQueue({ sosQueue }: SOSTriageQueueProps) {
  const alertLevel = useSimulationStore((s) => s.worldState.alertLevel);
  const vehicles = useSimulationStore((s) => s.worldState.vehicles);
  const dispatchVehicle = useSimulationStore((s) => s.dispatchVehicle);

  const enriched = useMemo<EnrichedSOS[]>(() => {
    return sosQueue
      .map((sos) => {
        const idleAmbulances = vehicles.filter(
          (v) => v.kind === 'ambulance' && v.status === 'idle' && v.fuel > 0.1,
        );
        const nearestDist =
          idleAmbulances.length > 0
            ? Math.min(...idleAmbulances.map((v) => haversineDistance(v.position, sos.position)))
            : Infinity;

        return {
          ...sos,
          urgencyScore: computeUrgency(sos, alertLevel),
          category: detectCategory(sos.description),
          distanceM: nearestDist,
        };
      })
      .sort((a, b) => b.urgencyScore - a.urgencyScore);
  }, [sosQueue, alertLevel, vehicles]);

  const handleDispatch = useCallback(
    (sosId: string) => {
      dispatchVehicle(sosId);
    },
    [dispatchVehicle],
  );

  const pendingCount = enriched.filter((s) => s.status === 'pending').length;

  return (
    <div className="sos-panel">
      <div className="sos-panel-header">
        <h3>SOS Triage Queue</h3>
        <span className="sos-panel-count">
          {pendingCount} pending / {enriched.length} total
        </span>
      </div>

      <div className="sos-panel-list">
        {enriched.length === 0 && (
          <div className="sos-panel-empty">
            <p>No active SOS requests</p>
            <span className="sos-panel-hint">
              SOS requests appear when citizens report emergencies.
            </span>
          </div>
        )}

        {enriched.map((sos) => (
          <SOSCard key={sos.id} sos={sos} onDispatch={handleDispatch} />
        ))}
      </div>
    </div>
  );
}

