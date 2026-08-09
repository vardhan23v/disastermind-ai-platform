import { useMemo } from 'react';
import { useSimulationStore } from '../../simulation/store';
import { formatTime } from '../../utils/formatting';

export function AlertList() {
  const eventLog = useSimulationStore((s) => s.worldState.eventLog);
  const alerts = useMemo(
    () =>
      eventLog
        .filter((m) => m.kind === 'weather' || m.kind === 'flood' || m.kind === 'evacuation')
        .slice(-20)
        .reverse(),
    [eventLog],
  );

  return (
    <div className="cp-card cp-alerts-card">
      <h4 className="cp-card-title">🔔 Alerts</h4>
      <div className="cp-alert-list">
        {alerts.length === 0 && <p className="cp-empty">No active alerts</p>}
        {alerts.map((msg, i) => (
          <div key={`${msg.kind}-${msg.tick}-${i}`} className="cp-alert-item">
            <span className="cp-alert-time">{formatTime(msg.tick)}</span>
            <span className="cp-alert-kind">{msg.kind.replace('_', ' ')}</span>
            <p className="cp-alert-body">
              {msg.kind === 'weather'
                ? `${msg.rainfallMmH} mm/h rain · ${msg.windSpeedKmH} km/h wind`
                : msg.kind === 'flood'
                  ? `${msg.newPolygons.length} new flood zone(s)`
                  : `Evacuate ${msg.zoneName}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
