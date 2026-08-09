/**
 * Deterministic mulberry32 PRNG.
 *
 * Usage:
 *   const rng = createSeededRandom('cyclone-alpha');
 *   const n = rng(); // 0..1
 *
 * Based on Tommy Ettinger's mulberry32 algorithm — fast, high-quality, seedable.
 */
export function createSeededRandom(seed: string): () => number {
  // Hash the string seed into a 32-bit integer using FNV-1a.
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  // Ensure non-zero state (mulberry32 requires state > 0).
  let state = (h >>> 0) || 1;

  return function mulberry32(): number {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}