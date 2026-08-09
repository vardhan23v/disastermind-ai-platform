import { useCallback, useMemo, useRef } from 'react';
import type { ChangeEvent } from 'react';
import { formatTime } from '../../utils/formatting';
import { SCENARIO_TOTAL_TICKS } from '../../constants';

export interface TimelineSliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (tick: number) => void;
}

export function TimelineSlider({ min, max, value, onChange }: TimelineSliderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const pct = useMemo(() => {
    if (max <= min) return 0;
    return ((value - min) / (max - min)) * 100;
  }, [value, min, max]);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      onChange(Number(e.target.value));
    },
    [onChange],
  );

  const isFuture = value > SCENARIO_TOTAL_TICKS;

  return (
    <div className={`timeline-slider ${isFuture ? 'timeline-future' : ''}`}>
      <div className="timeline-labels">
        <span className="timeline-label">{formatTime(min)}</span>
        <span className="timeline-label timeline-label-now">
          {value <= SCENARIO_TOTAL_TICKS ? formatTime(value) : `+${formatTime(value)}`}
        </span>
        <span className="timeline-label">{formatTime(max)}</span>
      </div>

      <div className="timeline-track">
        <div className="timeline-fill" style={{ width: `${pct}%` }} />
        <div className="timeline-now-marker" />
        <input
          ref={inputRef}
          type="range"
          className="timeline-input"
          min={min}
          max={max}
          value={value}
          onChange={handleChange}
          aria-label="Timeline scrubber"
        />
      </div>

      <div className="timeline-ticks">
        {Array.from({ length: 7 }, (_, i) => {
          const tick = Math.round(min + ((max - min) / 6) * i);
          return (
            <span key={i} className="timeline-tick">
              {formatTime(tick)}
            </span>
          );
        })}
      </div>

      {isFuture && (
        <div className="timeline-prediction-badge">PREDICTION</div>
      )}
    </div>
  );
}