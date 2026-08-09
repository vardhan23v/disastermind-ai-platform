import { useMemo } from 'react';
import type { DamageReport } from './DamageLogic';
import { formatIndianNumber } from '../../utils/formatting';

export interface DamageAssessmentProps {
  report: DamageReport;
}

export { computeDamageReport } from './DamageLogic';

export function DamageAssessment({ report }: DamageAssessmentProps) {
  const cards = useMemo(
    () => [
      { label: 'Buildings Damaged', value: formatIndianNumber(report.buildingsDamaged), icon: '🏚', color: '#ef4444' },
      { label: 'Roads Destroyed', value: report.roadsDestroyed.toString(), icon: '🛣', color: '#f59e0b' },
      { label: 'Power Loss', value: `${(report.powerLossPct * 100).toFixed(1)}%`, icon: '⚡', color: '#eab308' },
      { label: 'Affected Population', value: formatIndianNumber(report.affectedPopulation), icon: '👥', color: '#06b6d4' },
      { label: 'Flooded Area', value: `${report.floodedAreaKm2.toFixed(1)} km²`, icon: '🌊', color: '#818cf8' },
      { label: 'Est. Economic Loss', value: `₹${formatIndianNumber(report.economicLossINR)}`, icon: '💰', color: '#a855f7' },
    ],
    [report],
  );

  return (
    <div className="damage-assessment">
      <div className="damage-header">
        <h3 className="damage-title">📊 Damage Assessment</h3>
        <span className="damage-subtitle">Post-simulation statistics</span>
      </div>
      <div className="damage-grid">
        {cards.map((c) => (
          <div key={c.label} className="damage-card">
            <span className="damage-card-icon" style={{ color: c.color }}>{c.icon}</span>
            <span className="damage-card-value" style={{ color: c.color }}>{c.value}</span>
            <span className="damage-card-label">{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

