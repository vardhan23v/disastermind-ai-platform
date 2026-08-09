import { useCallback } from 'react';
import { useSimulationStore } from '../../simulation/store';
import { formatTime } from '../../utils/formatting';
import type { SOSRequest } from '../../types';
import { SOSForm } from './CitizenPortalSOSForm';
import { AlertList } from './CitizenPortalAlerts';
import { SafeRoutePreview } from './CitizenPortalRoute';
import { NearestShelterCard } from './CitizenPortalShelter';

export interface CitizenPortalProps {
  onClose?: () => void;
}

export function CitizenPortal({ onClose }: CitizenPortalProps) {
  const worldState = useSimulationStore((s) => s.worldState);

  const handleSOS = useCallback(
    (sos: SOSRequest) => {
      useSimulationStore.setState((prev) => ({
        worldState: {
          ...prev.worldState,
          sosQueue: [...prev.worldState.sosQueue, sos],
        },
      }));
    },
    [],
  );

  return (
    <div className="citizen-portal-overlay" onClick={onClose}>
      <div className="citizen-portal-phone" onClick={(e) => e.stopPropagation()}>
        <div className="cp-phone-header">
          <button className="cp-close-btn" onClick={onClose} type="button">
            ✕
          </button>
          <span className="cp-phone-title">Citizen Safety</span>
          <span className="cp-phone-time">{formatTime(worldState.tick)}</span>
        </div>

        <div className="cp-phone-screen">
          <div className="cp-alert-bar">
            <span className={`cp-alert-pill cp-alert-${worldState.alertLevel}`}>
              {worldState.alertLevel.toUpperCase()} ALERT
            </span>
          </div>

          <SOSForm onSubmit={handleSOS} />
          <AlertList />
          <SafeRoutePreview />
          <NearestShelterCard />
        </div>

        <div className="cp-phone-home" />
      </div>
    </div>
  );
}

