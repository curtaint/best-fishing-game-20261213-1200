// hud.js — top bar (day clock, weather, purse, creel), spot tabs, tension
// meter, catch card, and the four parchment panels: log, shop, villagers,
// and the dusk summary that shows what the day was worth.
import { W, H, PAL, RARITY, clockLabel, phaseOf } from './config.js';
import { SPOTS, WEATHERS } from './spots.js';
import { SPECIES } from './species.js';
import { VILLAGERS, REQUEST_TOTAL } from './villagers.js';
import { GEAR } from './gear.js';
import { panel, roundRect, text } from './painter.js';
import { drawFish, star } from './fish-art.js';
import { spotUnlocked, duskVerdict } from './world.js';

export const hits = [];   // {x,y,w,h,action} rebuilt every frame
function hit(x, y, w, h, action) { hits.push({ x, y, w, h, action }); }
export function clearHits() { hits.length = 0; }

export function drawTopBar(c, state, screen) {
  c.fillStyle = 'rgba(20,14,24,0.72)';
  c.fillRect(0, 0, W, 58);
  c.fillStyle = PAL.gold; c.fillRect(0, 58, W, 2);
  text(c, 'The Gilded Perch', 22, 38, 26, PAL.cream, 'left', '700');
  text(c, `Day ${state.day}`, 252, 38, 19, PAL.paperDim);
  // clock arc
  const cx = 430, cy = 30;
  c.strokeStyle = 'rgba(244,227,192,0.35)'; c.lineWidth = 5;
  c.beginPath(); c.arc(cx, cy, 19, Math.PI, 0); c.stroke();
  const frac = (state.mins - 300) / 960;
  c.strokeStyle = PAL.lamp;
  c.beginPath(); c.arc(cx, cy, 19, Math.PI, Math.PI + frac * Math.PI); c.stroke();
  c.fillStyle = '#fff3cf';
  c.beginPath(); c.arc(cx + Math.cos(Math.PI + frac * Math.PI) * 19,
    cy + Math.sin(Math.PI + frac * Math.PI) * 19, 5, 0, Math.PI * 2); c.fill();
  text(c, `${clockLabel(state.mins)} · ${phaseOf(state.mins)}`, 462, 38, 19, PAL.cream);
  const w = WEATHERS[state.weather];
  text(c, `${w.icon} ${w.name}`, 648, 38, 19, PAL.cream);
  text(c, `◉ ${state.coins} coins`, 830, 38, 20, PAL.gold, 'left', '700');
  const creelValue = state.creel.reduce((n, f) => n + f.price, 0);
  text(c, `Creel ${state.creel.length} fish · ${creelValue}c`, 1010, 38, 18, PAL.cream);
  const tabs = [['fish', 'Fish'], ['log', 'Log'], ['shop', 'Shop'], ['folk', 'Villagers']];
  tabs.forEach(([id, label], i) => {
    const x = W - 396 + i * 98, y = 66;
    c.fillStyle = screen === id ? PAL.vermilion : 'rgba(20,14,24,0.72)';
    roundRect(c, x, y, 90, 34, 8); c.fill();
    c.strokeStyle = PAL.gold; c.lineWidth = 1.4; roundRect(c, x, y, 90, 34, 8); c.stroke();
    text(c, label, x + 45, y + 23, 17, PAL.cream, 'center', '700');
    hit(x, y, 90, 34, 'screen:' + id);
  });
}
export function drawSpotTabs(c, state) {
  SPOTS.forEach((spot, i) => {
    const x = 18, y = 116 + i * 62, w = 196, h = 54;
    const open = spotUnlocked(state, i);
    c.fillStyle = state.spot === i ? 'rgba(179,64,46,0.92)' : 'rgba(20,14,24,0.66)';
    roundRect(c, x, y, w, h, 10); c.fill();
    c.strokeStyle = state.spot === i ? PAL.gold : 'rgba(217,164,65,0.5)';
    c.lineWidth = state.spot === i ? 2.4 : 1.2;
    roundRect(c, x, y, w, h, 10); c.stroke();
    text(c, open ? spot.name : `🔒 ${spot.name}`, x + 13, y + 24, 17.5, PAL.cream, 'left', '700');
    text(c, open ? spot.tag : `earn ${spot.unlock}c to open`, x + 13, y + 44, 13.5, PAL.paperDim);
    if (open) hit(x, y, w, h, 'spot:' + i);
  });
}
export function drawPrompt(c, cast, state) {
  let msg = '';
  if (cast.phase === 'ready') msg = 'Hold SPACE or mouse to aim the cast — release to throw';
  else if (cast.phase === 'aiming') msg = 'Release at the golden arc for a far cast…';
  else if (cast.phase === 'waiting') msg = cast.nibbles ? 'Nibble… nibble… wait for the splash!' : 'The bobber drifts. Luoluo watches. Wait…';
  else if (cast.phase === 'bite') msg = 'BITE! Press SPACE / click NOW to hook it!';
  else if (cast.phase === 'reeling') msg = 'Hold to reel — ease off when it surges, or the line snaps!';
  if (cast.messageT > 0 && cast.message) msg = cast.message;
  if (!msg) return;
  c.font = '600 20px Georgia, serif';
  const wdt = c.measureText(msg).width + 44;
  c.fillStyle = cast.phase === 'bite' ? 'rgba(179,64,46,0.94)' : 'rgba(20,14,24,0.78)';
  roundRect(c, W / 2 - wdt / 2, H - 62, wdt, 42, 12); c.fill();
  c.strokeStyle = PAL.gold; c.lineWidth = 1.6;
  roundRect(c, W / 2 - wdt / 2, H - 62, wdt, 42, 12); c.stroke();
  text(c, msg, W / 2, H - 34, 20, PAL.cream, 'center', '600');
}
export function drawCastMeter(c, cast) {
  const x = 470, y = 640, w = 340, h = 20;
  text(c, 'CAST', x, y - 10, 15, PAL.cream, 'left', '700');
  c.fillStyle = 'rgba(20,14,24,0.75)'; roundRect(c, x, y, w, h, 9); c.fill();
  const g = c.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, '#7fa36b'); g.addColorStop(0.72, PAL.gold); g.addColorStop(1, PAL.vermilion);
  c.fillStyle = g; roundRect(c, x + 3, y + 3, (w - 6) * cast.power, h - 6, 7); c.fill();
  c.strokeStyle = '#fff3cf'; c.lineWidth = 2;
  c.strokeRect(x + w * 0.74, y - 3, w * 0.2, h + 6);
  text(c, 'golden arc', x + w * 0.84, y - 10, 14, '#ffe9a8', 'center', '700');
}
export function drawTensionMeter(c, cast) {
  const x = 1146, y = 168, w = 34, h = 300;
  text(c, 'LINE', x + w / 2, y - 14, 15, PAL.cream, 'center', '700');
  c.fillStyle = 'rgba(20,14,24,0.78)'; roundRect(c, x, y, w, h, 10); c.fill();
  const danger = cast.tension > 0.75;
  const g = c.createLinearGradient(0, y + h, 0, y);
  g.addColorStop(0, '#7fa36b'); g.addColorStop(0.6, PAL.gold); g.addColorStop(1, PAL.vermilion);
  c.fillStyle = g;
  const fill = Math.min(1, cast.tension) * (h - 8);
  roundRect(c, x + 4, y + h - 4 - fill, w - 8, fill, 7); c.fill();
  c.strokeStyle = danger ? '#ff5a3a' : PAL.gold; c.lineWidth = danger ? 3.4 : 1.6;
  roundRect(c, x, y, w, h, 10); c.stroke();
  if (danger) text(c, 'EASE OFF!', x + w / 2, y + h + 28, 19, '#ff8a6a', 'center', '800');
  // fish stamina + distance
  text(c, 'FISH', x + 66, y - 14, 15, PAL.cream, 'center', '700');
  c.fillStyle = 'rgba(20,14,24,0.78)'; roundRect(c, x + 50, y, 32, h, 10); c.fill();
  c.fillStyle = '#5a8fd9';
  const sf = Math.max(0, cast.stamina) * (h - 8);
  roundRect(c, x + 54, y + h - 4 - sf, 24, sf, 7); c.fill();
  c.strokeStyle = PAL.gold; c.lineWidth = 1.6; roundRect(c, x + 50, y, 32, h, 10); c.stroke();
  text(c, `${Math.round(cast.lineOut * 38)}m out`, x + 41, y + h + 28, 16, PAL.cream, 'center', '700');
  if (cast.surge > 0) text(c, '⚡ SURGE', x + 41, y - 40, 20, '#ffe9a8', 'center', '800');
}
export function drawCatchCard(c, fish, isNew, state, t) {
  const sp = SPECIES[fish.sp], rar = RARITY[sp.rarity];
  const x = 726, y = 112, w = 492, h = 356;
  panel(c, x, y, w, h, isNew ? '✦ New species! ✦' : 'Caught!');
  // sunburst behind fish
  c.save(); c.translate(x + w / 2, y + 168);
  c.fillStyle = 'rgba(217,164,65,0.20)';
  for (let i = 0; i < 12; i++) {
    c.rotate(Math.PI / 6);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(190, -26); c.lineTo(190, 26); c.fill();
  }
  c.restore();
  drawFish(c, sp, x + w / 2, y + 162, 252, -0.14, 1, t);
  text(c, sp.name, x + w / 2, y + 256, 32, PAL.ink, 'center', '800');
  c.fillStyle = rar.color;
  for (let i = 0; i < rar.stars; i++) star(c, x + w / 2 - (rar.stars - 1) * 15 + i * 30, y + 280, 11);
  text(c, `${rar.name} · ${fish.cm} cm · ${fish.kg} kg · worth ${fish.price} coins`,
    x + w / 2, y + 308, 19, '#5c4632', 'center', '700');
  text(c, `Catch #${state.caughtToday} today · creel holds ${state.creel.length} fish`,
    x + w / 2, y + h - 16, 16.5, PAL.vermilion, 'center', '700');
}
export function drawLogPanel(c, state, t) {
  const x = 196, y = 84, w = 888, h = 648;
  panel(c, x, y, w, h, `The Angler's Log — ${Object.keys(state.log).length} of 36 species`);
  SPOTS.forEach((spot, si) => {
    const colX = x + 36 + (si % 3) * 292, rowY = y + 92 + Math.floor(si / 3) * 272;
    text(c, spot.name, colX, rowY, 19, PAL.vermilion, 'left', '800');
    SPECIES.forEach((sp, i) => {
      if (sp.spot !== si) return;
      const row = SPECIES.filter((s) => s.spot === si).indexOf(sp);
      const ry = rowY + 16 + row * 38;
      const entry = state.log[i];
      if (entry) {
        drawFish(c, sp, colX + 34, ry + 12, 62, 0, 1, t);
        text(c, sp.name, colX + 76, ry + 10, 16.5, PAL.ink, 'left', '700');
        text(c, `×${entry.count} · best ${entry.bestCm}cm`, colX + 76, ry + 29, 14, '#7a5a34');
        c.fillStyle = RARITY[sp.rarity].color;
        star(c, colX + 256, ry + 12, 9);
      } else {
        c.globalAlpha = 0.32;
        drawFish(c, { ...sp, body: '#4a4238', belly: '#4a4238', fin: '#38302a' }, colX + 34, ry + 12, 62, 0, 1, t);
        c.globalAlpha = 1;
        text(c, '? ? ?', colX + 76, ry + 16, 16.5, '#8a7658', 'left', '700');
        text(c, `loves ${sp.fav}`, colX + 76, ry + 33, 13.5, '#a08a64');
      }
    });
  });
  text(c, `Lifetime: ${state.totalCaught} fish · ${state.totalEarned} coins earned · Day ${state.day}`,
    x + w / 2, y + h - 22, 17, '#5c4632', 'center', '700');
}
export function drawShopPanel(c, state, t) {
  const x = 196, y = 84, w = 888, h = 648;
  const creelValue = state.creel.reduce((n, f) => n + f.price, 0);
  panel(c, x, y, w, h, "Yusuf's Tackle Shop — what the day was worth");
  // sell box
  c.fillStyle = 'rgba(217,164,65,0.22)';
  roundRect(c, x + 36, y + 78, w - 72, 74, 12); c.fill();
  c.strokeStyle = PAL.gold; c.lineWidth = 2; roundRect(c, x + 36, y + 78, w - 72, 74, 12); c.stroke();
  text(c, `Creel: ${state.creel.length} fish worth ${creelValue} coins · Purse: ${state.coins} coins · Earned today: ${state.earnedToday}c`,
    x + w / 2, y + 108, 20, PAL.ink, 'center', '800');
  const bx = x + w / 2 - 150, by = y + 118;
  c.fillStyle = creelValue ? PAL.vermilion : '#9a8a72';
  roundRect(c, bx, by, 300, 30, 9); c.fill();
  text(c, creelValue ? `SELL THE CATCH  (+${creelValue})` : 'CREEL EMPTY — GO FISH', x + w / 2, by + 21, 16.5, '#fff6e0', 'center', '800');
  if (creelValue) hit(bx, by, 300, 30, 'sell');
  const kinds = [['rod', 'Rods — cast & control'], ['lure', 'Lures — shy & rare fish'], ['bait', 'Baits — bite speed & legends']];
  kinds.forEach(([kind, label], ki) => {
    const colX = x + 36 + ki * 292;
    text(c, label, colX, y + 192, 17.5, PAL.vermilion, 'left', '800');
    GEAR.filter((g) => g.kind === kind).forEach((g, gi) => {
      const gy = y + 206 + gi * 102;
      const owned = state.owned.includes(g.id);
      const equipped = state.equipped[kind] === g.id;
      c.fillStyle = equipped ? 'rgba(127,163,107,0.30)' : 'rgba(255,252,240,0.55)';
      roundRect(c, colX, gy, 272, 92, 11); c.fill();
      c.strokeStyle = equipped ? '#5c7a4a' : '#b89a68'; c.lineWidth = equipped ? 2.6 : 1.4;
      roundRect(c, colX, gy, 272, 92, 11); c.stroke();
      text(c, g.name, colX + 14, gy + 28, 18.5, PAL.ink, 'left', '800');
      c.fillStyle = PAL.gold;
      for (let s = 0; s < g.power; s++) star(c, colX + 20 + s * 22, gy + 50, 8);
      text(c, g.note, colX + 14, gy + 76, 13.5, '#7a5a34');
      const label2 = equipped ? 'EQUIPPED' : owned ? 'EQUIP' : `${g.price} coins`;
      c.fillStyle = equipped ? '#5c7a4a' : owned ? PAL.vermilion : (state.coins >= g.price ? PAL.vermilion : '#9a8a72');
      roundRect(c, colX + 168, gy + 12, 92, 30, 8); c.fill();
      text(c, label2, colX + 214, gy + 32, 14.5, '#fff6e0', 'center', '800');
      if (!equipped) hit(colX, gy, 272, 92, (owned ? 'equip:' : 'buy:') + g.id);
    });
  });
}
export function drawFolkPanel(c, state, t) {
  const x = 150, y = 84, w = 980, h = 648;
  const doneCount = state.requestsDone.flat().filter(Boolean).length;
  panel(c, x, y, w, h, `Nine neighbours who remember — ${doneCount} of ${REQUEST_TOTAL} requests kept`);
  VILLAGERS.forEach((v, vi) => {
    const colX = x + 30 + (vi % 3) * 318, rowY = y + 82 + Math.floor(vi / 3) * 182;
    c.fillStyle = 'rgba(255,252,240,0.55)';
    roundRect(c, colX, rowY, 302, 170, 12); c.fill();
    c.strokeStyle = '#b89a68'; c.lineWidth = 1.4; roundRect(c, colX, rowY, 302, 170, 12); c.stroke();
    drawPortrait(c, v, colX + 42, rowY + 52);
    text(c, v.name, colX + 84, rowY + 34, 17.5, PAL.ink, 'left', '800');
    c.fillStyle = PAL.vermilion;
    for (let s = 0; s < 5; s++) {
      c.globalAlpha = s < state.hearts[vi] ? 1 : 0.22;
      text(c, '♥', colX + 84 + s * 20, rowY + 58, 17, PAL.vermilion);
    }
    c.globalAlpha = 1;
    const remembered = state.deeds.filter((d) => d.includes(v.name.split(' ')[0])).slice(-1)[0];
    wrapText(c, remembered ? `“${v.thanks}”` : `“${v.hello}”`, colX + 16, rowY + 84, 272, 14.5, '#5c4632', 2);
    v.requests.forEach((req, ri) => {
      const done = state.requestsDone[vi][ri];
      const spIdx = SPECIES.findIndex((s) => s.name === req.species);
      const have = state.creel.filter((f) => f.sp === spIdx).length;
      const ry = rowY + 122 + ri * 24;
      text(c, done ? '✓' : '○', colX + 16, ry, 16, done ? '#5c7a4a' : PAL.vermilion, 'left', '800');
      text(c, `${req.species} ×${req.count}  (+${req.reward}c)${done ? ' — kept!' : have ? ` · in creel: ${have}` : ''}`,
        colX + 38, ry, 15, done ? '#5c7a4a' : PAL.ink, 'left', done ? '700' : '400');
    });
  });
  const last = state.deeds[state.deeds.length - 1];
  if (last) text(c, `Latest deed remembered: ${last}`, x + w / 2, y + h - 20, 16, '#5c4632', 'center', '700');
}
function drawPortrait(c, v, x, y) {
  c.fillStyle = v.color;
  c.beginPath(); c.ellipse(x, y + 34, 26, 18, 0, Math.PI, 0); c.fill();   // shoulders
  c.fillStyle = '#f0c49c';
  c.beginPath(); c.ellipse(x, y, 21, 24, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(26,19,12,0.45)'; c.lineWidth = 1.6; c.stroke();
  c.fillStyle = v.hair;
  if (v.hat === 'bun') { c.beginPath(); c.arc(x, y - 26, 10, 0, Math.PI * 2); c.fill(); }
  c.beginPath(); c.ellipse(x, y - 14, 21, 13, 0, Math.PI, 0); c.fill();
  if (v.hat === 'straw') { c.fillStyle = '#e3c078'; c.beginPath(); c.ellipse(x, y - 16, 34, 8, 0, 0, Math.PI * 2); c.fill(); }
  if (v.hat === 'tricorn') { c.fillStyle = '#2c3442'; c.beginPath(); c.ellipse(x, y - 18, 32, 10, 0, Math.PI, 0); c.fill(); }
  if (v.hat === 'fez') { c.fillStyle = PAL.vermilion; c.fillRect(x - 14, y - 38, 28, 20); }
  if (v.hat === 'scarf') { c.fillStyle = PAL.vermilion; c.beginPath(); c.ellipse(x, y - 16, 23, 12, 0, Math.PI, 0); c.fill(); }
  if (v.hat === 'beret') { c.fillStyle = '#6e3a52'; c.beginPath(); c.ellipse(x + 5, y - 20, 22, 8, -0.2, 0, Math.PI * 2); c.fill(); }
  if (v.hat === 'cap') { c.fillStyle = '#4a4238'; c.beginPath(); c.ellipse(x, y - 16, 22, 10, 0, Math.PI, 0); c.fill(); c.fillRect(x, y - 18, 26, 5); }
  if (v.hat === 'veil') { c.fillStyle = 'rgba(240,244,248,0.85)'; c.beginPath(); c.ellipse(x, y - 12, 24, 18, 0, Math.PI, 0); c.fill(); }
  c.fillStyle = PAL.ink;
  c.beginPath(); c.arc(x - 7, y + 1, 2.4, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(x + 7, y + 1, 2.4, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#8a4a3a'; c.lineWidth = 2;
  c.beginPath(); c.arc(x, y + 8, 6.5, 0.3, Math.PI - 0.3); c.stroke();
  c.fillStyle = 'rgba(226,112,58,0.35)';
  c.beginPath(); c.ellipse(x - 12, y + 8, 5, 3.4, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(x + 12, y + 8, 5, 3.4, 0, 0, Math.PI * 2); c.fill();
}
export function drawSummaryPanel(c, state, t) {
  const v = duskVerdict(state);
  const x = 300, y = 96, w = 680, h = 600;
  panel(c, x, y, w, h, `Dusk — Day ${state.day} is counted`);
  text(c, v.name, x + w / 2, y + 108, 38, PAL.vermilion, 'center', '800');
  wrapText(c, v.line, x + 70, y + 146, w - 140, 19, '#5c4632', 2, 'center');
  if (state.bestToday) {
    const sp = SPECIES[state.bestToday.sp];
    drawFish(c, sp, x + w / 2, y + 252, 320, -0.1, 1, t);
    text(c, `Finest catch: ${sp.name} · ${state.bestToday.cm}cm · ${state.bestToday.price}c`,
      x + w / 2, y + 330, 20, PAL.ink, 'center', '800');
  }
  const rows = [
    ['Fish caught today', state.caughtToday],
    ['Coins earned today', state.earnedToday + 'c'],
    ['Requests kept (all days)', v.requests + ' of ' + REQUEST_TOTAL],
    ['Species in the log', Object.keys(state.log).length + ' of 36'],
    ['Purse for tomorrow', state.coins + 'c'],
  ];
  rows.forEach(([label, value], i) => {
    const ry = y + 384 + i * 36;
    text(c, label, x + 110, ry, 19, '#5c4632');
    text(c, String(value), x + w - 110, ry, 19, PAL.ink, 'right', '800');
    c.strokeStyle = 'rgba(122,90,52,0.35)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(x + 110, ry + 10); c.lineTo(x + w - 110, ry + 10); c.stroke();
  });
  const bx = x + w / 2 - 170, by = y + h - 66;
  c.fillStyle = PAL.vermilion; roundRect(c, bx, by, 340, 46, 12); c.fill();
  text(c, 'SLEEP — BEGIN DAY ' + (state.day + 1), x + w / 2, by + 30, 19, '#fff6e0', 'center', '800');
  hit(bx, by, 340, 46, 'nextday');
}
export function wrapText(c, str, x, y, maxW, size, color, maxLines, align = 'left') {
  c.font = `italic 400 ${size}px Georgia, serif`;
  const words = str.split(' ');
  const lines = []; let line = '';
  for (const word of words) {
    if (c.measureText(line + ' ' + word).width > maxW && line) { lines.push(line); line = word; }
    else line = line ? line + ' ' + word : word;
  }
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((l, i) =>
    text(c, l, align === 'center' ? x + maxW / 2 : x, y + i * (size + 5), size, color, align, '400', 'Georgia, serif'));
}
