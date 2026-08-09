import { useMemo } from 'react';
import { useSimulationStore } from '../../simulation/store';

export function SafeRoutePreview() {
  const closedRoadIds = useSimulationStore((s) => s.worldState.closedRoadIds);
  const floodPolygons = useSimulationStore((s) => s.worldState.floodPolygons);

  const status = useMemo(() => {
    if (floodPolygons.length === 0) return 'safe' as const;
    if (closedRoadIds.length > 5) return 'blocked' as const;
    return 'caution' as const;
  }, [closedRoadIds.length, floodPolygons.length]);

  const statusConfig = {
    safe: { label: 'Safe', color: '#10b981', icon: '✓' },
    caution: { label: 'Use Caution', color: '#f59e0b', icon: '!' },
    blocked: { label: 'Blocked', color: '#ef4444', icon: '✕' },
  }[status];

  return (
    <div className="cp-card cp-route-card">
      <h4 className="cp-card-title">🛣 Safe Route</h4>
      <div className="cp-route-status" style={{ color: statusConfig.color }}>
        <span className="cp-route-icon">{statusConfig.icon}</span>
        <span className="cp-route-label">{statusConfig.label}</span>
      </div>
      <div className="cp-route-visual">
        <div className="cp-route-line" style={{ borderColor: statusConfig.color }}>
          <div className="cp-route-dot cp-route-start" />
          <div className="cp-route-dot cp-route-end" />
        </div>
        <div className="cp-route-labels">
          <span>You</span>
          <span>Shelter</span>
        </div>
      </div>
      {status === 'blocked' && (
        <p className="cp-route-warn">Major roads closed. Follow official diversion.</p>
      )}
    </div>
  );
}
