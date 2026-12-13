// boat.js — the little wooden boat, the fisher with a face and a bent rod,
// and Luoluo the grey tabby who supervises every cast from the bow.
import { PAL } from './config.js';
import { lantern } from './painter.js';

export const BOAT = { x: 318, y: 592 };       // hull centre on the water
export const HAND = { x: 402, y: 452 };       // rod grip
export function rodTip(bend) {                // bend 0..1 under load
  return { x: 668 - bend * 66, y: 296 + bend * 88 };
}
export function drawBoatAndCrew(c, t, bend, mood) {
  const bob = Math.sin(t * 1.15) * 4;
  const tilt = Math.sin(t * 0.9) * 0.012;
  // reflection
  c.save(); c.globalAlpha = 0.22; c.translate(0, (BOAT.y + 46) * 2); c.scale(1, -1);
  drawHull(c, bob, tilt); c.restore();
  // wake rings
  c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const r = 150 + i * 44 + Math.sin(t * 1.6 + i) * 7;
    c.beginPath(); c.ellipse(BOAT.x, BOAT.y + 44, r, r * 0.14, 0, 0.15, Math.PI - 0.15); c.stroke();
  }
  drawHull(c, bob, tilt);
  drawFisher(c, bob, bend, mood);
  drawLuoluo(c, bob, t, mood);
  lantern(c, 168, BOAT.y - 118 + bob, t);
  c.strokeStyle = '#4a3421'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(168, BOAT.y - 132 + bob); c.lineTo(168, BOAT.y + 6 + bob); c.stroke();
  // creel basket with the day's catch peeking out
  c.fillStyle = '#a87c4a';
  c.beginPath(); c.ellipse(452, BOAT.y - 6 + bob, 34, 24, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#7a5a34'; c.lineWidth = 2.4;
  for (let i = -2; i <= 2; i++) {
    c.beginPath(); c.moveTo(452 + i * 13, BOAT.y - 28 + bob); c.lineTo(452 + i * 15, BOAT.y + 14 + bob); c.stroke();
  }
  c.fillStyle = '#c9d4ce';
  c.beginPath(); c.ellipse(438, BOAT.y - 30 + bob, 17, 7, -0.5, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(422, BOAT.y - 30 + bob); c.lineTo(410, BOAT.y - 42 + bob); c.lineTo(412, BOAT.y - 20 + bob); c.fill();
}
function drawHull(c, bob, tilt) {
  c.save(); c.translate(BOAT.x, BOAT.y + bob); c.rotate(tilt);
  const g = c.createLinearGradient(0, -34, 0, 52);
  g.addColorStop(0, '#8a5c38'); g.addColorStop(0.5, '#6e4628'); g.addColorStop(1, '#4a2e1a');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(-196, -30);
  c.quadraticCurveTo(-168, 34, -84, 48);
  c.quadraticCurveTo(40, 60, 150, 40);
  c.quadraticCurveTo(204, 26, 222, -38);
  c.quadraticCurveTo(120, -16, 0, -14);
  c.quadraticCurveTo(-120, -16, -196, -30);
  c.fill();
  c.strokeStyle = 'rgba(26,19,12,0.6)'; c.lineWidth = 2.6; c.stroke();
  c.strokeStyle = 'rgba(40,24,12,0.55)'; c.lineWidth = 2;
  for (const yy of [-4, 12, 28]) {
    c.beginPath(); c.moveTo(-178, yy - 8);
    c.quadraticCurveTo(0, yy + 12, 196, yy - 14); c.stroke();
  }
  c.fillStyle = '#a87c4a'; c.fillRect(-196, -36, 418, 9);       // gunwale
  c.fillStyle = PAL.vermilion; c.fillRect(-196, -27, 418, 4); // painted stripe
  c.fillStyle = '#7a5a34';
  c.fillRect(-120, -22, 74, 10); c.fillRect(52, -22, 74, 10);  // benches
  c.restore();
}
function drawFisher(c, bob, bend, mood) {
  const x = 356, y = BOAT.y - 24 + bob;   // seat
  const lean = bend * 0.16 - 0.03;
  c.save(); c.translate(x, y); c.rotate(-lean);
  // legs (seated, boots on hull)
  c.strokeStyle = '#3d4a5c'; c.lineWidth = 17; c.lineCap = 'round';
  c.beginPath(); c.moveTo(2, -6); c.quadraticCurveTo(38, 2, 44, 26); c.stroke();
  c.beginPath(); c.moveTo(-8, -4); c.quadraticCurveTo(20, 10, 22, 32); c.stroke();
  c.fillStyle = '#2c2018';
  c.beginPath(); c.ellipse(50, 30, 15, 8, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(28, 36, 15, 8, 0, 0, Math.PI * 2); c.fill();
  // coat
  const coat = c.createLinearGradient(0, -128, 0, 0);
  coat.addColorStop(0, '#c2553a'); coat.addColorStop(1, '#93392a');
  c.fillStyle = coat;
  c.beginPath();
  c.moveTo(-30, 2); c.quadraticCurveTo(-38, -72, -20, -112);
  c.quadraticCurveTo(0, -128, 24, -114);
  c.quadraticCurveTo(38, -66, 30, 2);
  c.quadraticCurveTo(0, 12, -30, 2); c.fill();
  c.strokeStyle = 'rgba(26,19,12,0.5)'; c.lineWidth = 2.2; c.stroke();
  c.fillStyle = PAL.cream; c.fillRect(-4, -112, 9, 108);      // shirt placket
  c.fillStyle = PAL.gold;
  for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(0, -96 + i * 26, 3.4, 0, Math.PI * 2); c.fill(); }
  // scarf
  c.fillStyle = '#e8c25e';
  c.beginPath(); c.ellipse(2, -116, 22, 10, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(-16, -112); c.quadraticCurveTo(-34, -84, -26, -58);
  c.lineTo(-12, -62); c.quadraticCurveTo(-16, -88, -6, -108); c.fill();
  // head with a face
  c.fillStyle = '#f0c49c';
  c.beginPath(); c.ellipse(4, -146, 25, 29, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(26,19,12,0.45)'; c.lineWidth = 1.8; c.stroke();
  c.fillStyle = '#4a2e1c';                                     // hair under hat
  c.beginPath(); c.ellipse(-8, -156, 20, 20, 0.4, Math.PI * 0.7, Math.PI * 1.75); c.fill();
  // straw hat
  c.fillStyle = '#e3c078';
  c.beginPath(); c.ellipse(4, -168, 46, 12, -0.06, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#b08a3e'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#d9ae5e';
  c.beginPath(); c.ellipse(2, -178, 26, 17, 0, Math.PI, 0); c.fill();
  c.fillStyle = PAL.vermilion; c.fillRect(-24, -176, 52, 7);
  // face: eyes, brows, nose, mouth by mood
  c.fillStyle = PAL.ink;
  const eyeY = -148;
  if (mood === 'joy') {
    c.strokeStyle = PAL.ink; c.lineWidth = 2.6;
    for (const ex of [12, 26]) { c.beginPath(); c.arc(ex, eyeY + 2, 4.6, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); }
  } else {
    c.beginPath(); c.arc(13, eyeY, 3, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(27, eyeY, 3, 0, Math.PI * 2); c.fill();
  }
  c.strokeStyle = '#4a2e1c'; c.lineWidth = 2.6;
  const browLift = mood === 'strain' ? 3 : mood === 'joy' ? -3 : 0;
  c.beginPath(); c.moveTo(7, eyeY - 9 + browLift); c.lineTo(18, eyeY - 11 - browLift); c.stroke();
  c.beginPath(); c.moveTo(22, eyeY - 11 - browLift); c.lineTo(32, eyeY - 9 + browLift); c.stroke();
  c.strokeStyle = 'rgba(150,90,60,0.8)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(22, eyeY + 4); c.quadraticCurveTo(26, eyeY + 10, 21, eyeY + 13); c.stroke();
  c.strokeStyle = '#8a4a3a'; c.lineWidth = 2.6;
  c.beginPath();
  if (mood === 'joy') c.arc(19, eyeY + 15, 8, 0.15, Math.PI - 0.5);
  else if (mood === 'strain') { c.moveTo(13, eyeY + 21); c.quadraticCurveTo(19, eyeY + 17, 26, eyeY + 21); }
  else c.arc(19, eyeY + 13, 7, 0.3, Math.PI - 0.9);
  c.stroke();
  c.fillStyle = 'rgba(226,112,58,0.35)';                      // cheek warmth
  c.beginPath(); c.ellipse(8, eyeY + 13, 6, 4, 0, 0, Math.PI * 2); c.fill();
  // arms to the rod grip
  c.strokeStyle = '#a8462f'; c.lineWidth = 15;
  c.beginPath(); c.moveTo(22, -102); c.quadraticCurveTo(48, -88, 46, -116 + bend * 8); c.stroke();
  c.strokeStyle = '#93392a';
  c.beginPath(); c.moveTo(14, -96); c.quadraticCurveTo(34, -70, 30, -96 + bend * 6); c.stroke();
  c.fillStyle = '#f0c49c';
  c.beginPath(); c.arc(46, -116 + bend * 8, 8.5, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(30, -96 + bend * 6, 8, 0, Math.PI * 2); c.fill();
  c.restore();
  drawRod(c, bob, bend);
}
function drawRod(c, bob, bend) {
  const grip = { x: HAND.x, y: HAND.y + bob };
  const tip = rodTip(bend); tip.y += bob;
  const mid = { x: (grip.x + tip.x) / 2 + 26, y: (grip.y + tip.y) / 2 - 58 + bend * 40 };
  c.strokeStyle = '#5c3a1e'; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(grip.x - 34, grip.y + 26);
  c.quadraticCurveTo(grip.x, grip.y, mid.x, mid.y); c.stroke();
  c.lineWidth = 4;
  c.beginPath(); c.moveTo(mid.x, mid.y);
  c.quadraticCurveTo((mid.x + tip.x) / 2, (mid.y + tip.y) / 2 - 12, tip.x, tip.y); c.stroke();
  // guides + reel
  c.strokeStyle = PAL.gold; c.lineWidth = 2;
  for (const f of [0.35, 0.6, 0.85]) {
    const gx = grip.x + (tip.x - grip.x) * f, gy = grip.y + (tip.y - grip.y) * f - Math.sin(f * Math.PI) * 34;
    c.beginPath(); c.arc(gx, gy + 5, 4.5, 0, Math.PI * 2); c.stroke();
  }
  c.fillStyle = '#33404e';
  c.beginPath(); c.arc(grip.x - 6, grip.y + 18, 13, 0, Math.PI * 2); c.fill();
  c.strokeStyle = PAL.gold; c.lineWidth = 2.6;
  c.beginPath(); c.arc(grip.x - 6, grip.y + 18, 13, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.moveTo(grip.x - 6, grip.y + 18); c.lineTo(grip.x + 8, grip.y + 30); c.stroke();
}
export function drawLuoluo(c, bob, t, mood) {
  const x = 502, y = BOAT.y - 34 + bob;
  const tailWave = Math.sin(t * (mood === 'joy' ? 7 : 2.2)) * 12;
  c.save(); c.translate(x, y);
  // tail with tabby rings
  c.strokeStyle = '#8d9299'; c.lineWidth = 11; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-26, 6);
  c.quadraticCurveTo(-58, -6, -56 + tailWave, -44); c.stroke();
  c.strokeStyle = '#5c6167'; c.lineWidth = 11;
  for (const f of [0.45, 0.72]) {
    const tx = -26 + (-30 + tailWave) * f, ty = 6 - 50 * f * f;
    c.beginPath(); c.moveTo(tx - 4, ty + 3); c.lineTo(tx + 4, ty - 3); c.stroke();
  }
  // body, sitting upright, chest cream
  const g = c.createLinearGradient(0, -52, 0, 18);
  g.addColorStop(0, '#9aa0a6'); g.addColorStop(1, '#767c83');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(-30, 16); c.quadraticCurveTo(-36, -30, -12, -48);
  c.quadraticCurveTo(14, -56, 26, -34);
  c.quadraticCurveTo(34, -4, 28, 16);
  c.quadraticCurveTo(0, 24, -30, 16); c.fill();
  c.strokeStyle = 'rgba(26,19,12,0.45)'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#e8e4da';
  c.beginPath(); c.ellipse(8, -16, 14, 26, 0.1, 0, Math.PI * 2); c.fill();
  // tabby stripes on back
  c.strokeStyle = 'rgba(70,76,84,0.8)'; c.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    c.beginPath(); c.moveTo(-28 + i * 4, -34 + i * 13);
    c.quadraticCurveTo(-14, -30 + i * 13, -6, -34 + i * 13); c.stroke();
  }
  // front legs + paws
  c.strokeStyle = '#868c93'; c.lineWidth = 10;
  c.beginPath(); c.moveTo(14, -8); c.lineTo(16, 14); c.stroke();
  c.beginPath(); c.moveTo(26, -8); c.lineTo(28, 14); c.stroke();
  c.fillStyle = '#e8e4da';
  c.beginPath(); c.ellipse(17, 17, 8, 5, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(29, 17, 8, 5, 0, 0, Math.PI * 2); c.fill();
  // head, ears, face
  c.fillStyle = '#9aa0a6';
  c.beginPath(); c.ellipse(8, -66, 24, 21, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(26,19,12,0.45)'; c.lineWidth = 2; c.stroke();
  for (const s of [-1, 1]) {
    c.fillStyle = '#8d9299';
    c.beginPath();
    c.moveTo(8 + s * 18, -80); c.lineTo(8 + s * 24, -102); c.lineTo(8 + s * 4, -86); c.fill(); c.stroke();
    c.fillStyle = '#e8a8b8';
    c.beginPath();
    c.moveTo(8 + s * 16, -82); c.lineTo(8 + s * 20, -95); c.lineTo(8 + s * 8, -85); c.fill();
  }
  c.strokeStyle = 'rgba(70,76,84,0.85)'; c.lineWidth = 3.4;   // forehead M stripes
  for (const dx of [-8, 0, 8]) {
    c.beginPath(); c.moveTo(8 + dx, -86); c.lineTo(8 + dx * 0.8, -76); c.stroke();
  }
  c.fillStyle = '#e8e4da';
  c.beginPath(); c.ellipse(12, -56, 13, 9, 0, 0, Math.PI * 2); c.fill();
  // green eyes
  for (const ex of [0, 17]) {
    c.fillStyle = '#7fae5c';
    c.beginPath(); c.ellipse(8 + ex - 8, -68, 5.4, 6.4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = PAL.ink;
    if (mood === 'joy') {
      c.strokeStyle = PAL.ink; c.lineWidth = 2.4;
      c.beginPath(); c.arc(ex, -66, 4.6, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    } else {
      c.beginPath(); c.ellipse(ex, -68, 1.9, 5, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(ex + 1.6, -71, 1.5, 0, Math.PI * 2); c.fill();
    }
  }
  c.fillStyle = '#d98a9a';                                     // nose + mouth
  c.beginPath(); c.moveTo(9, -60); c.lineTo(15, -60); c.lineTo(12, -56); c.fill();
  c.strokeStyle = '#6e4a52'; c.lineWidth = 1.8;
  c.beginPath(); c.arc(9, -55, 3.4, 0.2, Math.PI * 0.9); c.stroke();
  c.beginPath(); c.arc(15, -55, 3.4, Math.PI * 0.1, Math.PI - 0.2); c.stroke();
  c.strokeStyle = 'rgba(240,240,240,0.85)'; c.lineWidth = 1.4; // whiskers
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(12 + s * 8, -58 + i * 3);
    c.quadraticCurveTo(12 + s * 26, -60 + i * 4, 12 + s * 38, -56 + i * 6); c.stroke();
  }
  // red collar + bell
  c.strokeStyle = PAL.vermilion; c.lineWidth = 6;
  c.beginPath(); c.arc(8, -50, 17, 0.25, Math.PI - 0.25); c.stroke();
  c.fillStyle = PAL.gold;
  c.beginPath(); c.arc(12, -34, 5.6, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#8a6a24'; c.lineWidth = 1.4; c.stroke();
  c.restore();
}
