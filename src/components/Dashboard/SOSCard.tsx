import type { EnrichedSOS } from './SOSTriageLogic';
import { formatDistance } from '../../utils/formatting';
import { urgencyColor, urgencyBg } from './SOSTriageLogic';

interface SOSCardProps {
  sos: EnrichedSOS;
  onDispatch: (id: string) => void;
}

export function SOSCard({ sos, onDispatch }: SOSCardProps) {
  return (
    <div className={`sos-card ${sos.status !== 'pending' ? 'sos-card-resolved' : ''}`}>
      <div className="sos-card-header">
        <span
          className="sos-urgency-badge"
          style={{ color: urgencyColor(sos.urgencyScore), background: urgencyBg(sos.urgencyScore) }}
        >
          {sos.urgencyScore}
        </span>
        <span className="sos-category">{sos.category}</span>
        <span className="sos-people">{sos.peopleCount} people</span>
        <span className={`sos-status-badge sos-status-${sos.status}`}>
          {sos.status.replace('_', ' ')}
        </span>
      </div>

      <div className="sos-card-body">
        <p className="sos-description">{sos.description}</p>
        <div className="sos-meta">
          <span className="sos-meta-item">
            📍 {sos.position.lat.toFixed(3)}, {sos.position.lng.toFixed(3)}
          </span>
          {sos.distanceM !== Infinity && (
            <span className="sos-meta-item">🚑 nearest {formatDistance(sos.distanceM)}</span>
          )}
          {sos.distanceM === Infinity && (
            <span className="sos-meta-item sos-meta-warn">🚑 no units available</span>
          )}
        </div>
      </div>

      {sos.status === 'pending' && (
        <div className="sos-card-actions">
          <button
            className="sos-btn sos-btn-dispatch"
            onClick={() => onDispatch(sos.id)}
            type="button"
            disabled={sos.distanceM === Infinity}
          >
            Dispatch Nearest Unit
          </button>
        </div>
      )}
    </div>
  );
}
