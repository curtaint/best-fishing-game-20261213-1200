// painter.js — the painted look: layered sky, jittered silhouettes, brush
// strokes, sun-path on water, mist, grain and vignette. Every scene is drawn
// from the spot's palette so the six waters each read as their own painting.
import { W, H, PAL } from './config.js';
import { lightAt } from './spots.js';
import { makeRng } from './random.js';

export const HORIZON = 438;

export function paintScene(c, spot, mins, weather, t) {
  const light = lightAt(mins);
  paintSky(c, spot, light, t);
  paintFarShore(c, spot, t);
  paintWater(c, spot, light, weather, t);
  paintMidShore(c, spot, t);
  if (weather === 'Mist') paintMist(c, t);
  if (weather === 'Rain') paintRain(c, t);
}
function paintSky(c, spot, light, t) {
  const g = c.createLinearGradient(0, 0, 0, HORIZON);
  g.addColorStop(0, spot.sky[2]); g.addColorStop(0.55, spot.sky[1]); g.addColorStop(1, spot.sky[0]);
  c.fillStyle = g; c.fillRect(0, 0, W, HORIZON + 2);
  // sun / moon on its arc
  const sx = 180 + light.t * (W - 360);
  const sy = HORIZON - 60 - light.arc * 250;
  const glow = c.createRadialGradient(sx, sy, 0, sx, sy, 340);
  glow.addColorStop(0, 'rgba(255,214,150,0.85)');
  glow.addColorStop(0.25, 'rgba(255,184,77,0.38)');
  glow.addColorStop(1, 'rgba(255,184,77,0)');
  c.fillStyle = glow; c.fillRect(0, 0, W, HORIZON + 2);
  c.fillStyle = light.t > 0.82 ? '#f4e9c8' : '#fff3cf';
  c.beginPath(); c.arc(sx, sy, light.t > 0.82 ? 34 : 44, 0, Math.PI * 2); c.fill();
  if (light.t > 0.82) { // crescent shadow + stars at dusk
    const rng = makeRng(77);
    c.fillStyle = 'rgba(255,248,224,0.8)';
    for (let i = 0; i < 70; i++) {
      const x = rng() * W, y = rng() * 300;
      c.globalAlpha = 0.25 + rng() * 0.6;
      c.fillRect(x, y, 2, 2);
    }
    c.globalAlpha = 1;
  }
  // painted clouds: stacked soft ellipses with warm under-light
  const rng = makeRng(spot.name.length * 131 + 7);
  for (let i = 0; i < 9; i++) {
    const cx = rng() * W + Math.sin(t * 0.02 + i) * 14;
    const cy = 40 + rng() * 220, cw = 130 + rng() * 240;
    for (let k = 0; k < 7; k++) {
      const px = cx + (rng() - 0.5) * cw, py = cy + (rng() - 0.5) * 26;
      const r = 26 + rng() * 44;
      const cg = c.createRadialGradient(px, py, 0, px, py, r);
      cg.addColorStop(0, 'rgba(255,240,220,0.34)');
      cg.addColorStop(0.7, 'rgba(255,220,200,0.14)');
      cg.addColorStop(1, 'rgba(255,220,200,0)');
      c.fillStyle = cg;
      c.beginPath(); c.ellipse(px, py, r * 1.7, r * 0.55, 0, 0, Math.PI * 2); c.fill();
    }
  }
  // birds
  c.strokeStyle = 'rgba(26,19,12,0.55)'; c.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const bx = ((i * 231 + t * 14) % (W + 120)) - 60;
    const by = 90 + (i % 3) * 44 + Math.sin(t * 1.4 + i * 2) * 6;
    const flap = Math.sin(t * 6 + i * 1.7) * 5;
    c.beginPath();
    c.moveTo(bx - 13, by + flap); c.quadraticCurveTo(bx - 4, by - 4, bx, by);
    c.quadraticCurveTo(bx + 4, by - 4, bx + 13, by + flap);
    c.stroke();
  }
  brushStrokes(c, 0, 0, W, HORIZON, 90, 'rgba(255,255,255,0.05)', 11);
}
function ridge(c, baseY, amp, color, seed, jag) {
  const rng = makeRng(seed);
  const pts = [];
  for (let x = -20; x <= W + 20; x += 46) {
    const y = baseY + (rng() - 0.5) * amp + Math.sin(x * 0.004 + seed) * amp * 0.5;
    pts.push([x, y - (jag ? rng() * jag : 0)]);
  }
  const g = c.createLinearGradient(0, baseY - amp, 0, HORIZON);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(20,16,28,0.55)');
  c.fillStyle = g; c.beginPath(); c.moveTo(-20, HORIZON + 4);
  for (const [x, y] of pts) c.lineTo(x, y);
  c.lineTo(W + 20, HORIZON + 4); c.closePath(); c.fill();
  // sunlit facet strokes along the crest — painted, not geometric
  c.strokeStyle = 'rgba(255,220,170,0.4)'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath();
  pts.forEach(([x, y], i) => { if (i % 2 === 0) { c.moveTo(x, y + 3); c.lineTo(x + 30, y + 16); } });
  c.stroke();
  c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 5;
  c.beginPath();
  pts.forEach(([x, y], i) => { if (i % 3 === 1) { c.moveTo(x, y + 12); c.lineTo(x + 22, y + 52); } });
  c.stroke();
}
function paintFarShore(c, spot, t) {
  ridge(c, HORIZON - 118, 66, spot.far, spot.name.length * 17 + 3, 0);
  c.globalAlpha = 0.55;
  ridge(c, HORIZON - 66, 44, spot.mid, spot.name.length * 29 + 5, spot.kind === 'pines' ? 26 : 8);
  c.globalAlpha = 1;
  if (spot.kind === 'bell') { // drowned chapel tower breaking the surface
    c.fillStyle = '#3d3648';
    c.fillRect(1010, HORIZON - 150, 54, 152);
    c.beginPath(); c.moveTo(1002, HORIZON - 148); c.lineTo(1037, HORIZON - 196); c.lineTo(1072, HORIZON - 148); c.fill();
    c.fillStyle = PAL.lamp;
    c.beginPath(); c.arc(1037, HORIZON - 112, 13, Math.PI, 0); c.fillRect(1024, HORIZON - 112, 26, 30); c.fill();
    c.strokeStyle = 'rgba(244,227,192,0.8)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(1037, HORIZON - 196); c.lineTo(1037, HORIZON - 214);
    c.moveTo(1029, HORIZON - 206); c.lineTo(1045, HORIZON - 206); c.stroke();
  }
  if (spot.kind === 'shoal') { // distant sails
    for (const [x, s] of [[180, 1], [1080, 0.7], [880, 0.5]]) {
      c.fillStyle = 'rgba(244,233,200,0.85)';
      c.beginPath(); c.moveTo(x, HORIZON - 8); c.lineTo(x, HORIZON - 8 - 58 * s); c.lineTo(x + 34 * s, HORIZON - 8); c.fill();
      c.fillStyle = '#22304e'; c.fillRect(x - 22 * s, HORIZON - 8, 66 * s, 7 * s);
    }
  }
}
function paintWater(c, spot, light, weather, t) {
  const g = c.createLinearGradient(0, HORIZON, 0, H);
  g.addColorStop(0, spot.water[0]); g.addColorStop(0.4, spot.water[1]); g.addColorStop(1, spot.water[2]);
  c.fillStyle = g; c.fillRect(0, HORIZON, W, H - HORIZON);
  // sun path: shimmering dashes under the sun
  const sx = 180 + light.t * (W - 360);
  const rng = makeRng(4242);
  for (let i = 0; i < 130; i++) {
    const y = HORIZON + 8 + rng() * (H - HORIZON - 30);
    const spread = 26 + (y - HORIZON) * 0.55;
    const x = sx + (rng() - 0.5) * spread * 2 + Math.sin(t * 1.6 + i * 2.3) * 7;
    const wdt = 12 + rng() * 46 * (0.4 + (y - HORIZON) / 300);
    c.fillStyle = `rgba(255,205,130,${0.10 + rng() * 0.30})`;
    c.beginPath(); c.ellipse(x, y, wdt, 2.2, 0, 0, Math.PI * 2); c.fill();
  }
  // general ripple strokes
  for (let i = 0; i < 150; i++) {
    const y = HORIZON + 6 + rng() * (H - HORIZON - 16);
    const x = rng() * W + Math.sin(t * 0.9 + i) * 9;
    const wdt = 16 + rng() * 70;
    c.strokeStyle = rng() > 0.5 ? 'rgba(255,255,255,0.13)' : 'rgba(10,24,28,0.16)';
    c.lineWidth = 1.6 + rng() * 1.6;
    c.beginPath(); c.moveTo(x - wdt / 2, y);
    c.quadraticCurveTo(x, y - 2.5, x + wdt / 2, y); c.stroke();
  }
  brushStrokes(c, 0, HORIZON, W, H - HORIZON, 110, 'rgba(255,255,255,0.045)', 23);
  brushStrokes(c, 0, HORIZON, W, H - HORIZON, 70, 'rgba(0,0,0,0.05)', 31);
}
function paintMidShore(c, spot, t) {
  const rng = makeRng(spot.name.length * 53 + 9);
  if (spot.kind === 'reeds' || spot.kind === 'mangrove') {
    for (let i = 0; i < 90; i++) {
      const x = rng() * W, base = HORIZON + 16 + rng() * 60;
      const hgt = 60 + rng() * 110, lean = Math.sin(t * 0.8 + i) * 6 + (rng() - 0.5) * 16;
      c.strokeStyle = i % 3 ? 'rgba(46,74,52,0.85)' : 'rgba(96,124,74,0.9)';
      c.lineWidth = 2.4 + rng() * 2;
      c.beginPath(); c.moveTo(x, base);
      c.quadraticCurveTo(x + lean * 0.4, base - hgt * 0.6, x + lean, base - hgt); c.stroke();
      if (i % 4 === 0) { c.fillStyle = '#6e4a2c'; c.fillRect(x + lean - 3, base - hgt - 16, 6, 20); }
    }
  }
  if (spot.kind === 'lotus') {
    for (let i = 0; i < 26; i++) {
      const x = 60 + rng() * (W - 120), y = HORIZON + 40 + rng() * 250;
      const r = 22 + rng() * 40 * (0.5 + (y - HORIZON) / 300);
      c.fillStyle = i % 2 ? 'rgba(74,122,92,0.92)' : 'rgba(96,148,104,0.92)';
      c.beginPath(); c.ellipse(x, y, r, r * 0.34, 0, 0.35, Math.PI * 2 - 0.35); c.fill();
      c.strokeStyle = 'rgba(30,60,40,0.5)'; c.lineWidth = 1.4; c.stroke();
      if (i % 3 === 0) lotusFlower(c, x + r * 0.4, y - 8, 13 + rng() * 9);
    }
  }
  if (spot.kind === 'pines') {
    for (let i = 0; i < 22; i++) {
      const x = rng() * W, base = HORIZON + 8 + rng() * 26, hgt = 90 + rng() * 130;
      pineTree(c, x, base, hgt, i % 2 ? '#24402e' : '#2e4f38');
    }
    c.fillStyle = 'rgba(238,246,242,0.75)'; // foam seams
    for (let i = 0; i < 40; i++) {
      const y = HORIZON + 20 + rng() * 280, x = rng() * W;
      c.beginPath(); c.ellipse(x, y, 26 + rng() * 60, 3, 0, 0, Math.PI * 2); c.fill();
    }
  }
  if (spot.kind === 'mangrove') {
    for (const x of [70, 190, 1120, 1210]) {
      c.strokeStyle = '#33402e'; c.lineWidth = 13;
      c.beginPath(); c.moveTo(x, HORIZON + 60); c.quadraticCurveTo(x + 14, HORIZON - 60, x - 8, HORIZON - 150); c.stroke();
      c.lineWidth = 6;
      for (let rI = 0; rI < 5; rI++) {
        c.beginPath(); c.moveTo(x, HORIZON + 20);
        c.quadraticCurveTo(x + (rI - 2) * 26, HORIZON + 52, x + (rI - 2) * 40, HORIZON + 92); c.stroke();
      }
      c.fillStyle = 'rgba(51,74,46,0.95)';
      c.beginPath(); c.ellipse(x - 8, HORIZON - 168, 92, 44, 0, 0, Math.PI * 2); c.fill();
      lantern(c, x + 30, HORIZON - 96, t);
    }
  }
  if (spot.kind === 'shoal' || spot.kind === 'bell') {
    for (let i = 0; i < 14; i++) { // rocks
      const x = rng() * W, y = HORIZON + 26 + rng() * 200, r = 14 + rng() * 34;
      c.fillStyle = 'rgba(38,48,62,0.9)';
      c.beginPath(); c.ellipse(x, y, r, r * 0.42, 0, Math.PI, 0); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.35)';
      c.beginPath(); c.ellipse(x, y + 3, r * 1.15, r * 0.16, 0, 0, Math.PI * 2); c.fill();
    }
  }
}
export function lotusFlower(c, x, y, r) {
  for (let i = -2; i <= 2; i++) {
    c.fillStyle = i === 0 ? '#f6c9da' : '#e88bb0';
    c.beginPath();
    c.ellipse(x + i * r * 0.42, y - Math.abs(i) * -r * 0.1, r * 0.34, r * 0.72, i * 0.42, 0, Math.PI * 2);
    c.fill();
  }
  c.fillStyle = PAL.gold;
  c.beginPath(); c.arc(x, y - r * 0.18, r * 0.22, 0, Math.PI * 2); c.fill();
}
function pineTree(c, x, base, hgt, color) {
  c.fillStyle = '#3a2a1c'; c.fillRect(x - 3, base - hgt * 0.24, 6, hgt * 0.24);
  c.fillStyle = color;
  for (let i = 0; i < 4; i++) {
    const wdt = hgt * (0.42 - i * 0.085), y = base - hgt * (0.2 + i * 0.2);
    c.beginPath(); c.moveTo(x - wdt / 2, y); c.lineTo(x, y - hgt * 0.3); c.lineTo(x + wdt / 2, y); c.fill();
  }
}
export function lantern(c, x, y, t) {
  const flick = 0.85 + Math.sin(t * 7 + x) * 0.15;
  const g = c.createRadialGradient(x, y, 0, x, y, 52 * flick);
  g.addColorStop(0, 'rgba(255,184,77,0.55)'); g.addColorStop(1, 'rgba(255,184,77,0)');
  c.fillStyle = g; c.fillRect(x - 56, y - 56, 112, 112);
  c.fillStyle = '#e2703a';
  c.beginPath(); c.ellipse(x, y, 11, 14, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffd98f';
  c.beginPath(); c.ellipse(x, y, 6, 9, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = PAL.ink; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(x, y - 14); c.lineTo(x, y - 30); c.stroke();
}
function paintMist(c, t) {
  for (let i = 0; i < 5; i++) {
    const y = HORIZON - 40 + i * 62;
    const x = Math.sin(t * 0.12 + i * 1.9) * 90;
    const g = c.createLinearGradient(0, y - 34, 0, y + 34);
    g.addColorStop(0, 'rgba(240,244,246,0)');
    g.addColorStop(0.5, 'rgba(240,244,246,0.34)');
    g.addColorStop(1, 'rgba(240,244,246,0)');
    c.fillStyle = g; c.fillRect(x - 120, y - 34, W + 240, 68);
  }
}
function paintRain(c, t) {
  c.strokeStyle = 'rgba(220,235,245,0.4)'; c.lineWidth = 1.4;
  const rng = makeRng(Math.floor(t * 9));
  c.beginPath();
  for (let i = 0; i < 130; i++) {
    const x = rng() * (W + 80) - 40, y = rng() * H;
    c.moveTo(x, y); c.lineTo(x - 5, y + 17);
  }
  c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.3)';
  for (let i = 0; i < 26; i++) {
    const x = rng() * W, y = HORIZON + 20 + rng() * 300, r = 4 + rng() * 12;
    c.beginPath(); c.ellipse(x, y, r, r * 0.3, 0, 0, Math.PI * 2); c.stroke();
  }
}
export function brushStrokes(c, x, y, w, h, n, color, seed) {
  const rng = makeRng(seed * 977 + 13);
  c.strokeStyle = color; c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const px = x + rng() * w, py = y + rng() * h, len = 24 + rng() * 90;
    c.lineWidth = 2 + rng() * 5;
    c.beginPath(); c.moveTo(px, py);
    c.quadraticCurveTo(px + len / 2, py + (rng() - 0.5) * 7, px + len, py + (rng() - 0.5) * 4);
    c.stroke();
  }
}
export function finishPainting(c, t) {
  // warm glaze, grain, vignette — the varnish over the whole canvas
  const glaze = c.createLinearGradient(0, 0, 0, H);
  glaze.addColorStop(0, 'rgba(255,190,110,0.06)');
  glaze.addColorStop(1, 'rgba(30,20,60,0.10)');
  c.fillStyle = glaze; c.fillRect(0, 0, W, H);
  const rng = makeRng(20261213);
  c.fillStyle = 'rgba(255,246,224,0.05)';
  for (let i = 0; i < 900; i++) c.fillRect(rng() * W, rng() * H, 1.6, 1.6);
  const v = c.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, 'rgba(10,6,16,0)'); v.addColorStop(1, 'rgba(10,6,16,0.42)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}
export function panel(c, x, y, w, h, title) {
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#f7ecd0'); g.addColorStop(1, '#e8d5a8');
  c.fillStyle = g;
  roundRect(c, x, y, w, h, 14); c.fill();
  c.shadowColor = 'transparent';
  c.strokeStyle = '#7a5a34'; c.lineWidth = 3; roundRect(c, x, y, w, h, 14); c.stroke();
  c.strokeStyle = 'rgba(179,64,46,0.65)'; c.lineWidth = 1.4;
  roundRect(c, x + 7, y + 7, w - 14, h - 14, 10); c.stroke();
  if (title) {
    c.fillStyle = PAL.ink; c.textAlign = 'center';
    c.font = '700 27px Georgia, "Times New Roman", serif';
    c.fillText(title, x + w / 2, y + 42);
    c.fillStyle = PAL.vermilion;
    c.fillRect(x + w / 2 - 52, y + 54, 104, 3);
  }
  c.restore();
}
export function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function text(c, str, x, y, size, color, align = 'left', weight = '400', font = 'Georgia, serif') {
  c.fillStyle = color; c.textAlign = align;
  c.font = `${weight} ${size}px ${font}`;
  c.fillText(str, x, y);
}
