// fishing.js — cast, wait, bite, and the tension reel: hold to gain line,
// ease off when the fish surges, or the line sings and snaps.
import { SPECIES } from './species.js';
import { WEATHERS } from './spots.js';
import { power, rollCatch } from './world.js';

export function newCast() {
  return {
    phase: 'ready',      // ready | aiming | flying | waiting | bite | reeling | landed | lost
    power: 0, powerDir: 1, depth: 0,
    bobber: null, waitFor: 0, biteWindow: 0, nibbles: 0,
    fish: null, lineOut: 0, tension: 0, stamina: 1, surge: 0, surgeTimer: 0,
    leap: 0, message: '', messageT: 0,
  };
}
export function startAim(cast) { cast.phase = 'aiming'; cast.power = 0; cast.powerDir = 1; }
export function releaseCast(cast, state, rng) {
  const p = power(state);
  cast.depth = Math.min(1, cast.power * (0.72 + p.rod * 0.09));
  cast.phase = 'flying';
  cast.bobber = { x: 668, y: 300, vx: 260 + cast.depth * 340, vy: -240 - cast.depth * 90, t: 0 };
  cast.fish = rollCatch(state, rng, cast.depth);
  const sp = SPECIES[cast.fish.sp];
  const biteSpeed = WEATHERS[state.weather].bite * (0.8 + p.bait * 0.14);
  cast.waitFor = Math.max(1.1, (2.2 + rng() * 4.5 + sp.rarity * 0.8) / biteSpeed);
  cast.nibbles = 0;
}
export function updateCast(cast, state, dt, holding, rng, events) {
  const p = power(state);
  if (cast.messageT > 0) cast.messageT -= dt;
  switch (cast.phase) {
    case 'aiming':
      cast.power += cast.powerDir * dt * 0.85;
      if (cast.power >= 1) { cast.power = 1; cast.powerDir = -1; }
      if (cast.power <= 0) { cast.power = 0; cast.powerDir = 1; }
      break;
    case 'flying': {
      const b = cast.bobber;
      b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 620 * dt;
      const waterY = 520 + cast.depth * 150;
      if (b.y >= waterY) {
        b.y = waterY; cast.phase = 'waiting'; events.push('plip');
      }
      break;
    }
    case 'waiting': {
      cast.waitFor -= dt;
      if (cast.waitFor < 1.6 && cast.nibbles === 0) { cast.nibbles = 1; events.push('nibble'); }
      if (cast.waitFor < 0.7 && cast.nibbles === 1) { cast.nibbles = 2; events.push('nibble'); }
      if (cast.waitFor <= 0) {
        cast.phase = 'bite';
        cast.biteWindow = 0.85 + p.lure * 0.09;
        events.push('bite');
      }
      break;
    }
    case 'bite':
      cast.biteWindow -= dt;
      if (cast.biteWindow <= 0) {
        cast.phase = 'lost'; cast.message = 'It slipped the hook… cast again.';
        cast.messageT = 2.6; events.push('lost');
      }
      break;
    case 'reeling': {
      const sp = SPECIES[cast.fish.sp];
      cast.surgeTimer -= dt;
      if (cast.surgeTimer <= 0) {
        cast.surge = rng() < 0.42 ? 0.7 + rng() * 0.9 : 0;
        cast.surgeTimer = 0.9 + rng() * 1.1;
        if (cast.surge > 0) events.push('surge');
      }
      const fight = sp.fight * (0.55 + cast.fish.cm / sp.cm[1] * 0.7);
      if (holding) {
        cast.lineOut -= dt * (0.16 + p.rod * 0.035) * (cast.surge ? 0.35 : 1);
        cast.tension += dt * (0.34 + fight * 0.05 + cast.surge * 0.85) / (0.8 + p.rod * 0.16);
        cast.stamina -= dt * 0.055 * (1 + p.rod * 0.12);
        events.push('reel');
      } else {
        cast.tension -= dt * 0.85;
        cast.lineOut += dt * 0.028 * fight * (cast.surge ? 2.1 : 1);
        cast.stamina -= dt * 0.012;
      }
      cast.tension = Math.max(0, cast.tension);
      cast.lineOut = Math.max(0, Math.min(1.15, cast.lineOut));
      cast.leap = Math.max(0, cast.leap - dt * 1.4);
      if (rng() < dt * (0.25 + cast.surge * 0.5) && cast.lineOut > 0.25) {
        cast.leap = 1; events.push('leap');
      }
      if (cast.tension >= 1) {
        cast.phase = 'lost';
        cast.message = `The line snapped! The ${sp.name} keeps your lure.`;
        cast.messageT = 3; events.push('snap');
      } else if (cast.lineOut >= 1.12) {
        cast.phase = 'lost';
        cast.message = `It ran for the deep and won. The ${sp.name} escapes.`;
        cast.messageT = 3; events.push('lost');
      } else if (cast.lineOut <= 0.02 || cast.stamina <= 0) {
        cast.phase = 'landed'; events.push('landed');
      }
      break;
    }
    default: break;
  }
}
export function hookFish(cast) {
  if (cast.phase !== 'bite') return false;
  cast.phase = 'reeling';
  cast.lineOut = 0.55 + cast.depth * 0.4;
  cast.tension = 0.22; cast.stamina = 1; cast.surge = 0; cast.surgeTimer = 1.2;
  return true;
}
export function fishScreenPos(cast, t) {
  // Where the hooked fish shows: near the bobber, leaping when it surges.
  const bx = cast.bobber ? cast.bobber.x : 940;
  const by = cast.bobber ? cast.bobber.y : 600;
  const pull = cast.phase === 'reeling' ? (1 - cast.lineOut) : 0;
  const x = bx - pull * (bx - 560);
  const leapH = cast.leap > 0 ? Math.sin(cast.leap * Math.PI) * 120 : 0;
  return { x, y: by - leapH + Math.sin(t * 6) * 4, leaping: leapH > 26 };
}
