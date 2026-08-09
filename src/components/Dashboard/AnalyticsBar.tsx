import type { WorldState } from '../../types';
import { formatPercent } from '../../utils/formatting';
import { useCountUp } from '../../hooks/useCountUp';

export interface AnalyticsBarProps {
  stats: WorldState;
}

interface MetricDef {
  key: string;
  label: string;
  compute: (state: WorldState) => number;
  format: (value: number) => string;
  color: string;
}

const METRICS: MetricDef[] = [
  {
    key: 'rescued',
    label: 'People Rescued',
    compute: (s) =>
      s.sosQueue
        .filter((sos) => sos.status === 'rescued')
        .reduce((sum, sos) => sum + sos.peopleCount, 0),
    format: (v) => v.toLocaleString(),
    color: '#10b981',
  },
  {
    key: 'pending',
    label: 'Pending SOS',
    compute: (s) => s.sosQueue.filter((sos) => sos.status === 'pending').length,
    format: (v) => v.toLocaleString(),
    color: '#ef4444',
  },
  {
    key: 'hospitalCap',
    label: 'Hospital Capacity',
    compute: (s) => {
      const totalCap = s.hospitals.reduce((sum, h) => sum + h.capacity, 0);
      if (totalCap === 0) return 0;
      return s.hospitals.reduce((sum, h) => sum + h.occupied, 0) / totalCap;
    },
    format: (v) => formatPercent(v),
    color: '#f59e0b',
  },
  {
    key: 'floodedRoads',
    label: 'Flooded Roads',
    compute: (s) => s.floodPolygons.length * 3,
    format: (v) => v.toLocaleString(),
    color: '#06b6d4',
  },
  {
    key: 'avgResponse',
    label: 'Avg Response Time',
    compute: (s) => {
      const resolved = s.sosQueue.filter(
        (sos) => sos.status === 'rescued' && sos.resolvedTick !== null,
      );
      if (resolved.length === 0) return 0;
      const totalTicks = resolved.reduce(
        (sum, sos) => sum + ((sos.resolvedTick as number) - sos.receivedTick),
        0,
      );
      return (totalTicks / resolved.length) * 2.5;
    },
    format: (v) => (v === 0 ? '—' : `${v.toFixed(1)} min`),
    color: '#818cf8',
  },
  {
    key: 'livesSaved',
    label: 'Est. Lives Saved',
    compute: (s) => {
      const rescued = s.sosQueue
        .filter((sos) => sos.status === 'rescued')
        .reduce((sum, sos) => sum + sos.peopleCount, 0);
      return Math.round(rescued * 0.85);
    },
    format: (v) => v.toLocaleString(),
    color: '#34d399',
  },
];

function MetricTile({ def, state }: { def: MetricDef; state: WorldState }) {
  const raw = def.compute(state);
  const animated = useCountUp(raw);
  const displayValue =
    def.key === 'hospitalCap' || def.key === 'avgResponse'
      ? animated
      : Math.round(animated);

  return (
    <div className="analytics-tile">
      <span className="analytics-tile-label">{def.label}</span>
      <span className="analytics-tile-value" style={{ color: def.color }}>
        {def.format(displayValue)}
      </span>
    </div>
  );
}

export function AnalyticsBar({ stats }: AnalyticsBarProps) {
  return (
    <div className="analytics-bar">
      {METRICS.map((def) => (
        <MetricTile key={def.key} def={def} state={stats} />
      ))}
    </div>
  );
}
