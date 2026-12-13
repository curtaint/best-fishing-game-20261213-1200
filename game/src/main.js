// main.js — The Gilded Perch: 6 painted waters, 36 species, 9 villagers who
// remember your catch, 18 requests, 12 gear upgrades, 5 weathers and
// 4 dusk verdicts. Fish dawn to dusk with Luoluo the grey tabby aboard.
import { W, H, PAL } from './config.js';
import { SPOTS } from './spots.js';
import { SPECIES } from './species.js';
import { paintScene, finishPainting, text } from './painter.js';
import { drawBoatAndCrew, rodTip } from './boat.js';
import { drawFish } from './fish-art.js';
import { newCast, startAim, releaseCast, updateCast, hookFish, fishScreenPos } from './fishing.js';
import { newDay, load, save, recordCatch, sellCreel, fulfilRequests, buyGear,
  advanceTime, nextDay, rollWeather } from './world.js';
import { hits, clearHits, drawTopBar, drawSpotTabs, drawPrompt, drawCastMeter,
  drawTensionMeter, drawCatchCard, drawLogPanel, drawShopPanel, drawFolkPanel,
  drawSummaryPanel } from './hud.js';
import { initAudio, toggleMute, sfx } from './audio.js';
import { makeRng } from './random.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const rng = makeRng(Number(params.get('seed') || 20261213));

let state = shot ? newDay(1) : (load() || newDay(1));
if (!shot && state.mins >= 21 * 60) state = nextDay(state, rng);
let cast = newCast();
let screen = 'fish';           // fish | log | shop | folk | summary
let holding = false, catchCard = null, catchIsNew = false, catchCardT = 0;
let toast = '', toastT = 0, mood = 'calm', frozen = false;

if (shot) {
  const staged = stageShot(shot, state, cast);
  if (staged.screen) screen = staged.screen;
  if (staged.catchCard) { catchCard = staged.catchCard; catchIsNew = staged.isNew; catchCardT = 99; }
  frozen = true;
}
function say(msg, secs = 3.2) { toast = msg; toastT = secs; }
function persist() { if (!shot) save(state); }

function press() {
  initAudio();
  if (screen !== 'fish') return;
  if (cast.phase === 'ready' || cast.phase === 'lost') { startAim(cast); holding = true; }
  else if (cast.phase === 'bite') { if (hookFish(cast)) { sfx.splash(); holding = true; } }
  else if (cast.phase === 'reeling') holding = true;
  else if (cast.phase === 'landed') dismissCatch();
}
function release() {
  if (cast.phase === 'aiming' && holding) {
    releaseCast(cast, state, rng); sfx.cast();
    advanceTime(state, 4, rng);
  }
  holding = false;
}
function dismissCatch() {
  catchCard = null; catchCardT = 0;
  cast = newCast();
  const done = fulfilRequests(state);
  for (const d of done) {
    sfx.quest();
    say(`${d.villager.name} remembers this: request kept, +${d.req.reward} coins!`, 4.5);
  }
  if (state.mins >= 21 * 60) { screen = 'summary'; sfx.bell(); }
  persist();
}
function onLanded() {
  catchIsNew = recordCatch(state, cast.fish);
  catchCard = cast.fish; catchCardT = 6;
  mood = 'joy'; sfx.catch(SPECIES[cast.fish.sp].rarity); sfx.cat();
  advanceTime(state, 9, rng);
  persist();
}
function handleEvents(events) {
  for (const e of events) {
    if (e === 'plip') sfx.plip();
    else if (e === 'nibble') sfx.plip();
    else if (e === 'bite') { sfx.bite(); sfx.splash(); }
    else if (e === 'reel') sfx.reel();
    else if (e === 'surge') sfx.strain();
    else if (e === 'leap') sfx.splash();
    else if (e === 'snap' || e === 'lost') { sfx.error(); mood = 'calm'; advanceTime(state, 6, rng); }
    else if (e === 'landed') onLanded();
  }
}
function doAction(action) {
  initAudio();
  if (action.startsWith('screen:')) { screen = action.slice(7); return; }
  if (action.startsWith('spot:')) {
    const i = Number(action.slice(5));
    if (i !== state.spot && cast.phase !== 'reeling') {
      state.spot = i; cast = newCast(); catchCard = null;
      advanceTime(state, 25, rng);
      say(`Rowed to ${SPOTS[i].name} — ${SPOTS[i].tag}.`, 3);
      if (state.mins >= 21 * 60) { screen = 'summary'; sfx.bell(); }
      persist();
    }
    return;
  }
  if (action === 'sell') {
    const sum = sellCreel(state);
    if (sum) { sfx.coin(); say(`Yusuf counts out ${sum} coins. “The day was worth it.”`, 3.6); }
    persist(); return;
  }
  if (action.startsWith('buy:')) {
    if (buyGear(state, action.slice(4))) { sfx.coin(); say('New gear, equipped and gleaming.', 2.6); }
    else { sfx.error(); say('Not enough coins yet — the creel must provide.', 2.6); }
    persist(); return;
  }
  if (action.startsWith('equip:')) {
    const g = action.slice(6);
    state.equipped[g.replace(/\d/, '')] = g;
    sfx.coin(); persist(); return;
  }
  if (action === 'nextday') {
    state = nextDay(state, rng);
    cast = newCast(); screen = 'fish'; catchCard = null;
    say(`Day ${state.day} dawns. Luoluo is already watching the water.`, 3.6);
    persist();
  }
}
canvas.addEventListener('pointerdown', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
  const hit = [...hits].reverse().find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h);
  if (hit) { doAction(hit.action); return; }
  press();
});
window.addEventListener('pointerup', release);
window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (e.code === 'Space') { e.preventDefault(); press(); }
  else if (e.key === '1') screen = 'fish';
  else if (e.key === '2') screen = 'log';
  else if (e.key === '3') screen = 'shop';
  else if (e.key === '4') screen = 'folk';
  else if (e.key === 'm' || e.key === 'M') say(toggleMute() ? 'Sound off.' : 'Sound on.', 1.6);
  else if (e.key === 'Escape') screen = 'fish';
});
window.addEventListener('keyup', (e) => { if (e.code === 'Space') release(); });

function drawLineAndBobber(t) {
  const bend = cast.phase === 'reeling' ? 0.35 + cast.tension * 0.65
    : cast.phase === 'aiming' ? 0.25 + cast.power * 0.3 : 0.12;
  const tip = rodTip(bend);
  tip.y += Math.sin(t * 1.15) * 4;
  if (cast.bobber && cast.phase !== 'ready' && cast.phase !== 'aiming') {
    const b = cast.bobber;
    const bobY = cast.phase === 'waiting' || cast.phase === 'bite'
      ? b.y + Math.sin(t * 2.6) * 3 - (cast.phase === 'bite' ? 12 : cast.nibbles * 3) : b.y;
    const sag = cast.phase === 'reeling' ? 6 + (1 - cast.tension) * 40 : 46;
    let endX = b.x, endY = bobY;
    if ((cast.phase === 'reeling' || cast.phase === 'landed') && cast.fish) {
      const pos = fishScreenPos(cast, t);
      const len = 90 + cast.fish.cm * 1.5;
      endX = pos.x - len * 0.44; endY = pos.y - 4;   // line meets the fish's mouth
    }
    c.strokeStyle = cast.phase === 'reeling' && cast.tension > 0.75
      ? 'rgba(255,120,90,0.95)' : 'rgba(250,246,230,0.9)';
    c.lineWidth = cast.phase === 'reeling' ? 2.2 : 1.6;
    c.beginPath(); c.moveTo(tip.x, tip.y);
    c.quadraticCurveTo((tip.x + endX) / 2, Math.max(tip.y, endY) + sag - 60, endX, endY);
    c.stroke();
    if (cast.phase === 'waiting' || cast.phase === 'bite' || cast.phase === 'flying') {
      c.fillStyle = PAL.vermilion;
      c.beginPath(); c.arc(b.x, bobY, 8, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff6e0';
      c.beginPath(); c.arc(b.x, bobY - 3, 8, Math.PI, 0); c.fill();
      c.strokeStyle = 'rgba(26,19,12,0.6)'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(b.x, bobY, 8, 0, Math.PI * 2); c.stroke();
      if (cast.phase !== 'flying') {
        c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2;
        for (let i = 0; i < 3; i++) {
          const r = 16 + i * 15 + Math.sin(t * 2.4 + i) * 4;
          c.beginPath(); c.ellipse(b.x, bobY + 7, r, r * 0.26, 0, 0, Math.PI * 2); c.stroke();
        }
      }
      if (cast.phase === 'bite') {
        text(c, '!', b.x, bobY - 34 - Math.abs(Math.sin(t * 9)) * 10, 44, '#ffd98f', 'center', '900');
        splash(c, b.x, bobY + 6, t, 1.2);
      }
    }
  }
  return bend;
}
function splash(c2, x, y, t, scale = 1) {
  c2.fillStyle = 'rgba(240,250,252,0.9)';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI - Math.PI;
    const d = (26 + (i % 5) * 13) * scale;
    const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.75 - Math.abs(Math.sin(t * 5 + i)) * 8;
    c2.beginPath(); c2.arc(px, py, 2.6 + (i % 3), 0, Math.PI * 2); c2.fill();
  }
  c2.strokeStyle = 'rgba(255,255,255,0.65)'; c2.lineWidth = 2.4;
  c2.beginPath(); c2.ellipse(x, y + 4, 52 * scale, 13 * scale, 0, 0, Math.PI * 2); c2.stroke();
}
function drawHookedFish(t) {
  if (!cast.fish || (cast.phase !== 'reeling' && cast.phase !== 'landed')) return;
  const sp = SPECIES[cast.fish.sp];
  const pos = fishScreenPos(cast, t);
  const len = 90 + cast.fish.cm * 1.5;
  if (pos.leaping || cast.phase === 'landed') {
    splash(c, pos.x, (cast.bobber ? cast.bobber.y : 600) + 8, t, 1.15);
    drawFish(c, sp, pos.x, pos.y, len, -0.5 + Math.sin(t * 7) * 0.14, -1, t);
  } else {
    c.save(); c.globalAlpha = 0.55;
    drawFish(c, sp, pos.x, pos.y + 26, len * 0.92, 0.12, -1, t);
    c.restore();
    splash(c, pos.x, pos.y + 8, t, 0.7);
  }
}
let last = performance.now(), elapsed = shot ? 3.7 : 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!frozen) {
    elapsed += dt;
    if (screen === 'fish') {
      const events = [];
      updateCast(cast, state, dt, holding, rng, events);
      handleEvents(events);
      if (catchCardT > 0) { catchCardT -= dt; if (catchCardT <= 0 && cast.phase === 'landed') dismissCatch(); }
    }
    if (toastT > 0) toastT -= dt;
    if (mood === 'joy' && cast.phase !== 'landed') mood = 'calm';
    if (cast.phase === 'reeling' && cast.tension > 0.72) mood = 'strain';
    else if (cast.phase !== 'landed') mood = 'calm';
  }
  const t = elapsed;
  clearHits();
  paintScene(c, SPOTS[state.spot], state.mins, ['Clear', 'Breeze', 'Rain', 'Mist', 'Golden Hour'][state.weather], t);
  const bend = drawLineAndBobber(t);
  drawHookedFish(t);
  drawBoatAndCrew(c, t, bend, mood);
  finishPainting(c, t);
  drawTopBar(c, state, screen);
  if (screen === 'fish') {
    drawSpotTabs(c, state);
    if (cast.phase === 'aiming') drawCastMeter(c, cast);
    if (cast.phase === 'reeling') drawTensionMeter(c, cast);
    if (catchCard) drawCatchCard(c, catchCard, catchIsNew, state, t);
    drawPrompt(c, cast, state);
  } else if (screen === 'log') drawLogPanel(c, state, t);
  else if (screen === 'shop') drawShopPanel(c, state, t);
  else if (screen === 'folk') drawFolkPanel(c, state, t);
  else if (screen === 'summary') drawSummaryPanel(c, state, t);
  if (toastT > 0 && toast) {
    c.font = '600 19px Georgia, serif';
    const wdt = c.measureText(toast).width + 42;
    c.fillStyle = 'rgba(20,14,24,0.85)';
    c.beginPath(); c.roundRect(W / 2 - wdt / 2, 112, wdt, 40, 11); c.fill();
    c.strokeStyle = PAL.gold; c.lineWidth = 1.5; c.stroke();
    text(c, toast, W / 2, 138, 19, PAL.cream, 'center', '600');
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
