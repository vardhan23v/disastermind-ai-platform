import type { AlertLevel } from '../../types';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AlertBannerProps {
  level: AlertLevel | 'purple';
}

// ─── Alert level config ───────────────────────────────────────────────────────

interface LevelConfig {
  label: string;
  color: string;
  bg: string;
  border: string;
}

const LEVEL_CONFIG: Record<AlertLevel | 'purple', LevelConfig> = {
  green: {
    label: 'ALL CLEAR',
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.12)',
    border: 'rgba(16, 185, 129, 0.35)',
  },
  yellow: {
    label: 'YELLOW ALERT',
    color: '#eab308',
    bg: 'rgba(234, 179, 8, 0.12)',
    border: 'rgba(234, 179, 8, 0.35)',
  },
  orange: {
    label: 'ORANGE ALERT',
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.12)',
    border: 'rgba(245, 158, 11, 0.35)',
  },
  red: {
    label: 'RED ALERT',
    color: '#ef4444',
    bg: 'rgba(239, 68, 68, 0.12)',
    border: 'rgba(239, 68, 68, 0.35)',
  },
  purple: {
    label: 'CATASTROPHE',
    color: '#a855f7',
    bg: 'rgba(168, 85, 247, 0.12)',
    border: 'rgba(168, 85, 247, 0.35)',
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

export function AlertBanner({ level }: AlertBannerProps) {
  const config = LEVEL_CONFIG[level] ?? LEVEL_CONFIG.green;

  return (
    <div
      className="alert-banner"
      style={{
        background: config.bg,
        borderColor: config.border,
        color: config.color,
      }}
    >
      <span className="alert-banner-pulse" style={{ background: config.color }} />
      <span className="alert-banner-label">{config.label}</span>
      <span className="alert-banner-level">{level.toUpperCase()}</span>
    </div>
  );
}
