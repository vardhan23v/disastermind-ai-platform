import { useState, useCallback, useMemo } from 'react';
import type { WorldState } from '../../types';
import { generateSitrepPdf } from './SitrepPdf';

export interface SitrepGeneratorProps {
  worldState: WorldState;
}

export function SitrepGenerator({ worldState }: SitrepGeneratorProps) {
  const [generating, setGenerating] = useState(false);

  const handleGenerate = useCallback(() => {
    setGenerating(true);
    setTimeout(() => {
      const doc = generateSitrepPdf(worldState);
      doc.save(`sitrep_tick_${worldState.tick}.pdf`);
      setGenerating(false);
    }, 50);
  }, [worldState]);

  const reportCount = useMemo(
    () => worldState.eventLog.filter((m) => m.kind === 'report').length,
    [worldState.eventLog],
  );

  return (
    <div className="sitrep-generator">
      <div className="sitrep-header">
        <h3 className="sitrep-title">📋 SITREP Generator</h3>
        <span className="sitrep-count">{reportCount} reports in log</span>
      </div>
      <p className="sitrep-desc">
        Generate a formatted PDF situation report from the current simulation state.
      </p>
      <button
        className="sitrep-btn"
        onClick={handleGenerate}
        disabled={generating || worldState.eventLog.length === 0}
        type="button"
      >
        {generating ? 'Generating…' : 'Generate & Download PDF'}
      </button>
    </div>
  );
}

