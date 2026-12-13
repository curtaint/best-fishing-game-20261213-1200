// audio.js — WebAudio only: pentatonic plucked-string loop, water, and the
// small sounds of casting, biting, reeling and landing a fish. No files.
let ctx = null, master = null, muted = false, musicTimer = null, step = 0;
const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
const MELODY = [0, 2, 4, 2, 5, 4, 2, 1, 0, 2, 4, 7, 5, 4, 2, 1];

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
  startWater(); startMusic();
}
export function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
  return muted;
}
function tone(freq, dur, type, vol, slideTo) {
  if (!ctx || muted) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, vol, filterFreq, type = 'lowpass') {
  if (!ctx || muted) return;
  const n = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = filterFreq;
  const g = ctx.createGain(), t = ctx.currentTime;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(master); src.start(t);
}
function startWater() {
  const n = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420;
  const g = ctx.createGain(); g.gain.value = 0.16;
  const lfo = ctx.createOscillator(), lg = ctx.createGain();
  lfo.frequency.value = 0.11; lg.gain.value = 0.05;
  lfo.connect(lg); lg.connect(g.gain);
  src.connect(f); f.connect(g); g.connect(master); src.start(); lfo.start();
}
function pluck(freq, vol = 0.12) {
  tone(freq, 1.4, 'triangle', vol);
  tone(freq * 2, 0.5, 'sine', vol * 0.35);
}
function startMusic() {
  if (musicTimer) return;
  musicTimer = setInterval(() => {
    if (!ctx || muted) return;
    const idx = MELODY[step % MELODY.length];
    if (step % 2 === 0) pluck(SCALE[idx], 0.09);
    if (step % 16 === 0) pluck(SCALE[0] / 2, 0.13);
    if (step % 16 === 8) pluck(SCALE[3] / 2, 0.1);
    step++;
  }, 430);
}
export const sfx = {
  cast() { noise(0.35, 0.1, 1800, 'bandpass'); tone(700, 0.3, 'sine', 0.03, 240); },
  plip() { tone(520, 0.16, 'sine', 0.12, 180); noise(0.12, 0.06, 900); },
  bite() { tone(880, 0.12, 'square', 0.05); setTimeout(() => tone(1174, 0.18, 'square', 0.06), 90); },
  reel() { noise(0.07, 0.035, 2600, 'highpass'); },
  strain() { tone(140, 0.22, 'sawtooth', 0.035, 190); },
  splash() { noise(0.45, 0.16, 1100); },
  catch(rarity) {
    [0, 2, 4, 7].slice(0, 2 + rarity).forEach((s, i) =>
      setTimeout(() => pluck(SCALE[s] * 2, 0.14), i * 110));
    if (rarity >= 3) setTimeout(() => tone(1568, 0.9, 'sine', 0.08), 480);
  },
  coin() { tone(1318, 0.1, 'square', 0.05); setTimeout(() => tone(1760, 0.22, 'square', 0.05), 70); },
  quest() { [4, 5, 7].forEach((s, i) => setTimeout(() => pluck(SCALE[s] * 2, 0.13), i * 130)); },
  error() { tone(196, 0.25, 'triangle', 0.09, 147); },
  cat() { tone(660, 0.28, 'sine', 0.07, 990); setTimeout(() => tone(990, 0.3, 'sine', 0.05, 740), 160); },
  bell() { tone(523.25, 2.4, 'sine', 0.1); tone(784, 1.8, 'sine', 0.05); tone(1046.5, 1.2, 'sine', 0.03); },
};
