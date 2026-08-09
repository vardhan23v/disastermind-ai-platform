import type { SOSRequest } from '../../types';

export interface EnrichedSOS extends SOSRequest {
  urgencyScore: number;
  category: string;
  distanceM: number;
}

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  trapped: ['trapped', 'stranded', 'collapsed', 'stuck', 'roof', 'submerged', 'drown'],
  medical: ['injured', 'medical', 'hospital', 'wounded', 'bleeding', 'sick', 'casualt', 'pain', 'unconscious'],
  food: ['food', 'water', 'supply', 'hungry', 'starving', 'ration'],
  infrastructure: ['bridge', 'road', 'power', 'electric', 'building', 'dam', 'levee', 'pipeline'],
};

export function detectCategory(description: string): string {
  const lower = description.toLowerCase();
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((k) => lower.includes(k))) return cat;
  }
  return 'trapped';
}

export function computeUrgency(sos: SOSRequest, alertLevel: string): number {
  let score = 0;
  const priorityMap: Record<string, number> = { critical: 4, high: 3, medium: 2, low: 1 };
  score += priorityMap[sos.priority] ?? 1;

  if (sos.peopleCount >= 20) score += 3;
  else if (sos.peopleCount >= 10) score += 2;
  else if (sos.peopleCount >= 5) score += 1;

  if (sos.status === 'pending') score += 1;
  if (alertLevel === 'red') score += 1;

  return Math.max(1, Math.min(10, score));
}

export function urgencyColor(score: number): string {
  if (score >= 8) return '#ef4444';
  if (score >= 5) return '#f59e0b';
  return '#eab308';
}

export function urgencyBg(score: number): string {
  if (score >= 8) return 'rgba(239, 68, 68, 0.12)';
  if (score >= 5) return 'rgba(245, 158, 11, 0.12)';
  return 'rgba(234, 179, 8, 0.12)';
}
