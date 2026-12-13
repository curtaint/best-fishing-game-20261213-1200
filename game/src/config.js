// config.js — canvas size, the locked painted palette, and day-clock constants.
export const W = 1280, H = 800;
export const PAL = {
  ink: '#1a130c', paper: '#efe3c2', paperDim: '#d8c69a', gold: '#d9a441',
  lamp: '#ffb84d', ember: '#e2703a', vermilion: '#b3402e', bamboo: '#7fa36b',
  night: '#14101c', fogBlue: '#5a6f8f', deepBlue: '#2e3d55', cream: '#f4e3c0',
};
export const RARITY = [
  { name: 'Common', color: '#b9c4c9', stars: 1 },
  { name: 'Fine', color: '#7fa36b', stars: 2 },
  { name: 'Rare', color: '#5a8fd9', stars: 3 },
  { name: 'Gilded', color: '#d9a441', stars: 4 },
  { name: 'Legend', color: '#e2703a', stars: 5 },
];
export const DAY_START = 5 * 60;    // 05:00 dawn
export const DAY_END = 21 * 60;     // 21:00 dusk verdict
export const SAVE_KEY = 'gilded-perch-save-v1';
export function clockLabel(mins) {
  const h = Math.floor(mins / 60), m = Math.floor(mins % 60);
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
}
export function phaseOf(mins) {
  if (mins < 7.5 * 60) return 'dawn';
  if (mins < 11 * 60) return 'morning';
  if (mins < 15 * 60) return 'midday';
  if (mins < 18.5 * 60) return 'afternoon';
  return 'dusk';
}
