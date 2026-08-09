/**
 * Format a tick number into a human-readable time string.
 * Each tick = 2.5 minutes. The scenario starts at 06:00.
 */
export function formatTime(tick: number): string {
  const totalMinutes = tick * 2.5 + 6 * 60; // start at 06:00
  const hours = Math.floor(totalMinutes / 60) % 24;
  const minutes = Math.floor(totalMinutes % 60);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

/**
 * Format a fraction (0–1) as a percentage string, e.g. "73%".
 */
export function formatPercent(value: number, decimals = 0): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

/**
 * Format a distance in metres to a human-readable string.
 * Uses km for values >= 1000 m.
 */
export function formatDistance(metres: number): string {
  if (metres >= 1000) {
    return `${(metres / 1000).toFixed(1)} km`;
  }
  return `${Math.round(metres)} m`;
}

/**
 * Format a number with Indian-style comma grouping (e.g. "1,23,456").
 */
export function formatIndianNumber(n: number): string {
  const [intPart, decPart] = n.toFixed(0).split('.');
  const last3 = intPart.slice(-3);
  const rest = intPart.slice(0, -3);
  const grouped = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3 : last3;
  return decPart ? `${grouped}.${decPart}` : grouped;
}

/**
 * Format a duration in seconds to a human-readable string.
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${Math.round(seconds)}s`;
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  if (mins < 60) return `${mins}m ${secs}s`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return `${hrs}h ${remMins}m`;
}