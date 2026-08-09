import type { Recommendation, WorldState } from '../../types';

export function computeConfidence(rec: Recommendation, worldState: WorldState): number {
  let score = 70;

  if (rec.title.toLowerCase().includes('dispatch') || rec.title.toLowerCase().includes('rescue')) {
    score += Math.min(worldState.rainfall * 0.5, 20);
    if (worldState.alertLevel === 'red') score += 10;
  }

  if (rec.title.toLowerCase().includes('monitor') || rec.title.toLowerCase().includes('flood')) {
    score += Math.min((worldState.riverLevel - 2) * 5, 15);
    if (worldState.floodPolygons.length > 0) score += 10;
  }

  if (rec.title.toLowerCase().includes('evacuat') || rec.title.toLowerCase().includes('shelter')) {
    score += Math.min(worldState.sosQueue.length * 2, 15);
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function computeFactors(_rec: Recommendation, worldState: WorldState): string[] {
  const factors: string[] = [];

  if (worldState.rainfall > 0) {
    factors.push(`${Math.round(worldState.rainfall)} mm/hr rainfall`);
  }

  const riverPct = Math.round((worldState.riverLevel / 5.0) * 100);
  factors.push(`river at ${riverPct}% of critical`);

  if (worldState.alertLevel === 'red') {
    factors.push('RED alert active');
  } else if (worldState.alertLevel === 'orange') {
    factors.push('ORANGE alert active');
  }

  if (worldState.floodPolygons.length > 0) {
    factors.push(`${worldState.floodPolygons.length} flood zone(s) detected`);
  }

  if (worldState.sosQueue.length > 0) {
    const pending = worldState.sosQueue.filter((s) => s.status === 'pending').length;
    if (pending > 0) factors.push(`${pending} pending SOS request(s)`);
  }

  const stuckVehicles = worldState.vehicles.filter((v) => v.status === 'stuck').length;
  if (stuckVehicles > 0) {
    factors.push(`${stuckVehicles} vehicle(s) stuck`);
  }

  return factors;
}
