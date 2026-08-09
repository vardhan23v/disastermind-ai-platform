import type { WorldState, SocialMediaMessage } from '../types';

/**
 * Simple deterministic hash from a tick number (mulberry32-style).
 * Used to pick a pseudo-random SOS entry without external RNG.
 */
function tickHash(tick: number): number {
  let state = (tick * 0x6d2b79f5) | 0;
  state = (state + 0x6d2b79f5) | 0;
  let t = Math.imul(state ^ (state >>> 15), 1 | state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const HANDLES = [
  '@kharapur_live',
  '@coastal_watch',
  '@city_scoop',
  '@monsoon_reporter',
  '@port_side_news',
  '@delta_observer',
  '@market_beat',
  '@uni_watch',
];

const MESSAGE_TEMPLATES = [
  'Water entering our street — send help!',
  'Road completely submerged near the market.',
  'Power lines down on the main road, very dangerous.',
  'People stranded on rooftops, need boats urgently.',
  'Shelter is filling up fast, where else can we go?',
  'Bridge looks unstable, water rising fast underneath.',
  'Elderly neighbours trapped, cannot get out.',
  'Flood water contaminated with sewage, health risk.',
];

/**
 * SocialMediaAgent — generates simulated citizen reports from the affected area.
 * Runs every 2 ticks when there are active SOS requests.
 * Pure function: (worldState, tick) => SocialMediaMessage[]
 */
export function socialMediaAgent(state: WorldState, tick: number): SocialMediaMessage[] {
  if (tick % 2 !== 0 || state.sosQueue.length === 0) return [];

  const hash = tickHash(tick);
  const idx = Math.floor(hash * state.sosQueue.length);
  const sos = state.sosQueue[idx];
  const handleIdx = Math.floor(hash * HANDLES.length) % HANDLES.length;
  const msgIdx = Math.floor((hash * 13.37) % MESSAGE_TEMPLATES.length);

  return [
    {
      kind: 'social_media',
      tick,
      position: sos.position,
      text: MESSAGE_TEMPLATES[msgIdx],
      handle: HANDLES[handleIdx],
      credibility: 0.5 + hash * 0.4,
    },
  ];
}