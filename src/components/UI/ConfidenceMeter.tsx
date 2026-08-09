import { useMemo } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ConfidenceMeterProps {
  /** Confidence score 0–100 */
  score: number;
  /** Optional size in pixels (default 60) */
  size?: number;
  /** Optional label below the gauge */
  label?: string;
}

// ─── SVG semi-circle gauge ────────────────────────────────────────────────────

const RADIUS = 40;
const STROKE_WIDTH = 6;
const VIEWBOX_SIZE = 100;
const CENTER = VIEWBOX_SIZE / 2;
const ARC_Y = CENTER + 10; // shift down slightly for semi-circle look

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 180) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function ConfidenceMeter({ score, size = 60, label }: ConfidenceMeterProps) {
  const clamped = Math.max(0, Math.min(100, score));

  const color = useMemo(() => {
    if (clamped >= 90) return '#10b981';
    if (clamped >= 70) return '#f59e0b';
    return '#ef4444';
  }, [clamped]);

  // Arc goes from 180° (left) to 0° (right) — a half-circle
  const startAngle = 180;
  const endAngle = 0;
  const fillAngle = startAngle + (clamped / 100) * (endAngle - startAngle);

  const bgArc = describeArc(CENTER, ARC_Y, RADIUS, startAngle, endAngle);
  const fillArc = describeArc(CENTER, ARC_Y, RADIUS, startAngle, fillAngle);

  // Needle position
  const needle = polarToCartesian(CENTER, ARC_Y, RADIUS - 2, fillAngle);

  return (
    <div className="confidence-meter" style={{ width: size, height: size + 16 }}>
      <svg
        viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
        width={size}
        height={size}
        className="confidence-meter-svg"
      >
        {/* Background arc */}
        <path
          d={bgArc}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
        />

        {/* Filled arc */}
        <path
          d={fillArc}
          fill="none"
          stroke={color}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          className="confidence-meter-fill"
        />

        {/* Needle dot */}
        <circle
          cx={needle.x}
          cy={needle.y}
          r={3}
          fill={color}
          className="confidence-meter-needle"
        />

        {/* Score text */}
        <text
          x={CENTER}
          y={ARC_Y + 4}
          textAnchor="middle"
          className="confidence-meter-score"
          fill={color}
          fontSize="18"
          fontWeight="700"
          fontFamily="var(--font-mono, monospace)"
        >
          {clamped}
        </text>

        {/* Percentage sign */}
        <text
          x={CENTER}
          y={ARC_Y + 18}
          textAnchor="middle"
          className="confidence-meter-pct"
          fill="rgba(255,255,255,0.4)"
          fontSize="9"
          fontWeight="600"
          fontFamily="var(--font-mono, monospace)"
        >
          %
        </text>
      </svg>

      {label && <span className="confidence-meter-label">{label}</span>}
    </div>
  );
}