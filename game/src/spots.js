// spots.js — the six painted waters, five weathers, and the light each hour brings.
export const SPOTS = [
  { name: 'Dawn Reedbed', tag: 'mist, reeds, first light', unlock: 0,
    sky: ['#f7c98b', '#e88a5e', '#7a5a8c'], water: ['#5e7a72', '#33524c', '#1d3531'],
    far: '#6b5a7d', mid: '#3f5a4a', accent: '#ffb84d', kind: 'reeds' },
  { name: 'Lotus Mirror', tag: 'still water, pink bloom', unlock: 0,
    sky: ['#f9dcc0', '#eeb4c4', '#8fa8c8'], water: ['#7fae9e', '#4a7a6e', '#2c5049'],
    far: '#7d8fb0', mid: '#4a6e5c', accent: '#e88bb0', kind: 'lotus' },
  { name: 'Pine Rapids', tag: 'cold foam, tall pines', unlock: 60,
    sky: ['#cfe4ee', '#8fb8cc', '#4a6e8c'], water: ['#6d9eb0', '#3f6e82', '#24485a'],
    far: '#4a6e7d', mid: '#2e4a3a', accent: '#eef6f2', kind: 'pines' },
  { name: 'Mangrove Dusk', tag: 'roots, lamps, tide', unlock: 150,
    sky: ['#f2a65e', '#c25e4a', '#4a3358'], water: ['#7a6a52', '#4c4234', '#2c2620'],
    far: '#5c3f52', mid: '#33402e', accent: '#ffb84d', kind: 'mangrove' },
  { name: 'Moonlit Shoal', tag: 'open sea, silver schools', unlock: 300,
    sky: ['#8fa8d9', '#4a5a94', '#232a52'], water: ['#4a6e96', '#2c4a6e', '#182c46'],
    far: '#33406e', mid: '#22304e', accent: '#f4e9c8', kind: 'shoal' },
  { name: 'Sunken Bell Deep', tag: 'the drowned chapel bell', unlock: 550,
    sky: ['#d9c9a3', '#8c7a63', '#3d3648'], water: ['#5e7268', '#384c44', '#1f2f2a'],
    far: '#4c4457', mid: '#2e3d36', accent: '#d9a441', kind: 'bell' },
];
export const WEATHERS = [
  { name: 'Clear', icon: '☀', bite: 1.0, rare: 1.0, note: 'Glass-calm. Honest fishing.' },
  { name: 'Breeze', icon: '≋', bite: 1.15, rare: 1.1, note: 'Ripples hide the line.' },
  { name: 'Rain', icon: '☂', bite: 1.3, rare: 1.35, note: 'Fish rise to the drumming.' },
  { name: 'Mist', icon: '≀', bite: 0.9, rare: 1.6, note: 'Shy, splendid things stir.' },
  { name: 'Golden Hour', icon: '✦', bite: 1.2, rare: 1.8, note: 'The water turns to coin-light.' },
];
export function lightAt(mins) {
  // 0 = deep dusk, 1 = full day; drives overlay warmth and sun height.
  const t = (mins - 300) / 960;                    // 05:00 → 21:00
  const arc = Math.sin(Math.max(0, Math.min(1, t)) * Math.PI);
  return { t, arc, warmth: 1 - arc };
}
