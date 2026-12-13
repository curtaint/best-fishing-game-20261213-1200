// fish-art.js — every species drawn from its own colours and pattern:
// stripes, bars, spots, scales, veils, whiskers, rays, eels and gilding.
export function drawFish(c, sp, x, y, len, angle, flip = 1, t = 0) {
  c.save(); c.translate(x, y); c.rotate(angle); c.scale(flip, 1);
  const h = len * (sp.pattern === 'ray' ? 0.62 : sp.pattern === 'eel' ? 0.2 : 0.36);
  const wig = Math.sin(t * 9) * len * 0.03;
  // tail
  c.fillStyle = sp.fin;
  c.beginPath();
  c.moveTo(-len * 0.42, 0);
  c.quadraticCurveTo(-len * 0.66, -h * 0.85 + wig, -len * 0.7, -h * 0.95 + wig);
  c.quadraticCurveTo(-len * 0.58, wig * 0.4, -len * 0.7, h * 0.95 + wig);
  c.quadraticCurveTo(-len * 0.66, h * 0.85 + wig, -len * 0.42, 0);
  c.fill();
  // body
  const g = c.createLinearGradient(0, -h / 2, 0, h / 2);
  g.addColorStop(0, sp.body); g.addColorStop(0.55, sp.body); g.addColorStop(1, sp.belly);
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(len * 0.5, 0);
  c.quadraticCurveTo(len * 0.28, -h * 0.58, -len * 0.1, -h * 0.5);
  c.quadraticCurveTo(-len * 0.42, -h * 0.34, -len * 0.46, 0);
  c.quadraticCurveTo(-len * 0.42, h * 0.34, -len * 0.1, h * 0.5);
  c.quadraticCurveTo(len * 0.28, h * 0.58, len * 0.5, 0);
  c.fill();
  c.strokeStyle = 'rgba(26,19,12,0.55)'; c.lineWidth = Math.max(1.2, len * 0.012); c.stroke();
  c.save(); c.clip();
  drawPattern(c, sp, len, h, t);
  // sheen
  const sheen = c.createLinearGradient(-len / 2, -h / 2, len / 2, h / 2);
  sheen.addColorStop(0, 'rgba(255,255,255,0.28)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0)');
  c.fillStyle = sheen; c.fillRect(-len / 2, -h / 2, len, h);
  c.restore();
  // dorsal + pectoral fins
  c.fillStyle = sp.fin; c.globalAlpha = 0.9;
  c.beginPath();
  c.moveTo(len * 0.12, -h * 0.48);
  c.quadraticCurveTo(-len * 0.08, -h * (sp.pattern === 'veil' ? 1.05 : 0.82), -len * 0.3, -h * 0.4);
  c.quadraticCurveTo(-len * 0.05, -h * 0.34, len * 0.12, -h * 0.48);
  c.fill();
  c.beginPath();
  c.ellipse(len * 0.08, h * 0.22, len * 0.13, h * 0.3, 0.7 + Math.sin(t * 7) * 0.15, 0, Math.PI * 2);
  c.fill(); c.globalAlpha = 1;
  // gill + eye + mouth
  c.strokeStyle = 'rgba(26,19,12,0.4)'; c.lineWidth = Math.max(1, len * 0.01);
  c.beginPath(); c.arc(len * 0.3, 0, h * 0.34, -1.1, 1.1); c.stroke();
  c.fillStyle = '#fff8ea';
  c.beginPath(); c.arc(len * 0.36, -h * 0.14, Math.max(2.4, len * 0.045), 0, Math.PI * 2); c.fill();
  c.fillStyle = '#1a130c';
  c.beginPath(); c.arc(len * 0.375, -h * 0.14, Math.max(1.4, len * 0.026), 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(26,19,12,0.65)';
  c.beginPath(); c.arc(len * 0.47, h * 0.06, len * 0.045, 0.4, 2.2); c.stroke();
  if (sp.pattern === 'whiskers') {
    c.strokeStyle = sp.fin; c.lineWidth = Math.max(1.2, len * 0.014);
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(len * 0.46, h * 0.1);
      c.quadraticCurveTo(len * 0.62, h * 0.1 + s * h * 0.3, len * 0.58, h * 0.1 + s * h * 0.62); c.stroke();
    }
  }
  c.restore();
}
function drawPattern(c, sp, len, h, t) {
  c.fillStyle = sp.fin; c.strokeStyle = sp.fin;
  if (sp.pattern === 'stripe') {
    c.globalAlpha = 0.55; c.fillRect(-len * 0.46, -h * 0.1, len * 0.92, h * 0.2);
  } else if (sp.pattern === 'bars') {
    c.globalAlpha = 0.5;
    for (let i = 0; i < 5; i++) c.fillRect(len * (0.28 - i * 0.17), -h / 2, len * 0.07, h);
  } else if (sp.pattern === 'spots') {
    c.globalAlpha = 0.55;
    for (let i = 0; i < 26; i++) {
      const px = -len * 0.42 + ((i * 37) % 83) / 83 * len * 0.82;
      const py = -h * 0.36 + ((i * 53) % 71) / 71 * h * 0.72;
      c.beginPath(); c.arc(px, py, len * 0.022 + (i % 3) * len * 0.008, 0, Math.PI * 2); c.fill();
    }
  } else if (sp.pattern === 'scales' || sp.pattern === 'armor' || sp.pattern === 'gilded') {
    c.globalAlpha = 0.4; c.lineWidth = Math.max(1, len * 0.008);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) {
      c.beginPath();
      c.arc(len * (0.36 - i * 0.1) + (r % 2) * len * 0.05, -h * 0.36 + r * h * 0.24, len * 0.055, 0.15, Math.PI - 0.15);
      c.stroke();
    }
    if (sp.pattern === 'gilded') {
      c.globalAlpha = 0.85; c.fillStyle = '#fff3cf';
      for (let i = 0; i < 12; i++) {
        const px = -len * 0.4 + ((i * 41) % 79) / 79 * len * 0.8;
        const py = -h * 0.3 + ((i * 29) % 61) / 61 * h * 0.6;
        star(c, px, py, len * 0.03);
      }
    }
  } else if (sp.pattern === 'patches') {
    c.globalAlpha = 0.75;
    const blobs = [[0.24, -0.18, 0.16], [-0.02, 0.16, 0.2], [-0.3, -0.12, 0.14], [0.05, -0.3, 0.11]];
    for (const [bx, by, br] of blobs) {
      c.beginPath(); c.ellipse(len * bx, h * by, len * br, h * br * 1.5, 0.4, 0, Math.PI * 2); c.fill();
    }
  } else if (sp.pattern === 'glow') {
    c.globalAlpha = 0.95; c.fillStyle = '#ffe9a8';
    for (let i = 0; i < 7; i++) {
      c.beginPath(); c.arc(len * (0.34 - i * 0.12), h * 0.18, len * 0.028, 0, Math.PI * 2); c.fill();
    }
    const halo = c.createRadialGradient(0, 0, 0, 0, 0, len * 0.55);
    halo.addColorStop(0, 'rgba(255,233,168,0.35)'); halo.addColorStop(1, 'rgba(255,233,168,0)');
    c.fillStyle = halo; c.fillRect(-len / 2, -h, len, h * 2);
  } else if (sp.pattern === 'ghost') {
    c.globalAlpha = 0.35; c.fillStyle = '#ffffff';
    c.fillRect(-len / 2, -h / 2, len, h);
  } else if (sp.pattern === 'veil') {
    c.globalAlpha = 0.45;
    for (let i = 0; i < 6; i++) c.fillRect(len * (0.3 - i * 0.14), -h / 2, len * 0.045, h);
  }
  c.globalAlpha = 1;
}
export function star(c, x, y, r) {
  c.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2, rr = i % 2 ? r * 0.38 : r;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}
