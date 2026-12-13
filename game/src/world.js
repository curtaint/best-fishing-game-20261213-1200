// world.js — the day's state and rules: clock, weather, purse, creel, log,
// villager memory (deeds), requests, gear, and the four dusk verdicts.
import { DAY_START, DAY_END, SAVE_KEY, phaseOf } from './config.js';
import { SPECIES, speciesOfSpot, priceOf, weightKg } from './species.js';
import { SPOTS, WEATHERS } from './spots.js';
import { VILLAGERS } from './villagers.js';
import { GEAR, gearPower } from './gear.js';

export function newDay(seedDay = 1) {
  return {
    day: seedDay, mins: DAY_START, spot: 0, weather: 0,
    coins: 40, earnedToday: 0, caughtToday: 0, bestToday: null,
    creel: [],                       // {sp, cm, kg, price} unsold fish
    log: {},                         // species index -> {count, bestCm}
    deeds: [],                       // remembered acts, newest last
    hearts: VILLAGERS.map(() => 0),
    requestsDone: VILLAGERS.map((v) => v.requests.map(() => false)),
    owned: ['rod1', 'lure1', 'bait1'],
    equipped: { rod: 'rod1', lure: 'lure1', bait: 'bait1' },
    totalCaught: 0, totalEarned: 0, verdicts: [],
  };
}
export function save(state) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
}
export function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    return s && typeof s.day === 'number' ? Object.assign(newDay(s.day), s) : null;
  } catch (e) { return null; }
}
export const power = (state) => gearPower(state.owned, state.equipped);
export const spotUnlocked = (state, i) => state.totalEarned + state.coins >= SPOTS[i].unlock || i < 2;

export function rollWeather(rng, mins) {
  const phase = phaseOf(mins);
  if (phase === 'dawn' || phase === 'dusk') return rng() < 0.45 ? 4 : Math.floor(rng() * 4);
  return Math.floor(rng() * 4);
}
// Pick what bites: spot pool, rarity weighted by gear, weather, hour and cast depth.
export function rollCatch(state, rng, depth) {
  const p = power(state);
  const weather = WEATHERS[state.weather];
  const phase = phaseOf(state.mins);
  const pool = speciesOfSpot(state.spot);
  let total = 0;
  const weights = pool.map(({ s }) => {
    let w = [46, 26, 15, 8, 3.2][s.rarity];
    w *= Math.pow(1 + (p.lure - 1) * 0.22 + (p.bait - 1) * 0.18, s.rarity);
    if (s.rarity >= 2) w *= weather.rare;
    if (s.fav === phase) w *= 1.9;
    if (depth > 0.72 && s.rarity >= 2) w *= 1.7;      // far casts reach shy fish
    if (depth < 0.3 && s.rarity >= 3) w *= 0.35;
    total += w; return w;
  });
  let roll = rng() * total, idx = 0;
  while (roll > weights[idx]) { roll -= weights[idx]; idx++; }
  const { s, i } = pool[idx];
  const luck = (rng() + rng() + rng()) / 3;            // bell-ish size roll
  const cm = Math.round((s.cm[0] + (s.cm[1] - s.cm[0]) * luck) * 10) / 10;
  return { sp: i, cm, kg: Math.round(weightKg(s, cm) * 100) / 100, price: priceOf(s, cm) };
}
export function recordCatch(state, fish) {
  const sp = SPECIES[fish.sp];
  state.creel.push(fish);
  state.caughtToday++; state.totalCaught++;
  const entry = state.log[fish.sp] || { count: 0, bestCm: 0 };
  entry.count++; entry.bestCm = Math.max(entry.bestCm, fish.cm);
  state.log[fish.sp] = entry;
  if (!state.bestToday || fish.price > state.bestToday.price) state.bestToday = fish;
  state.deeds.push(`Caught a ${fish.cm}cm ${sp.name} at ${SPOTS[state.spot].name}`);
  if (state.deeds.length > 60) state.deeds.shift();
  return entry.count === 1;                            // first of its kind
}
export function sellCreel(state) {
  const sum = state.creel.reduce((n, f) => n + f.price, 0);
  state.coins += sum; state.earnedToday += sum; state.totalEarned += sum;
  state.creel = [];
  if (sum > 0) state.deeds.push(`Sold the day's catch for ${sum} coins`);
  return sum;
}
// Hand matching fish to a villager whose request is open; returns reward or 0.
export function fulfilRequests(state) {
  const done = [];
  VILLAGERS.forEach((v, vi) => {
    v.requests.forEach((req, ri) => {
      if (state.requestsDone[vi][ri]) return;
      const spIdx = SPECIES.findIndex((s) => s.name === req.species);
      const have = state.creel.filter((f) => f.sp === spIdx);
      if (have.length >= req.count) {
        let need = req.count;
        state.creel = state.creel.filter((f) => !(f.sp === spIdx && need-- > 0));
        state.requestsDone[vi][ri] = true;
        state.hearts[vi] = Math.min(5, state.hearts[vi] + 1);
        state.coins += req.reward; state.earnedToday += req.reward; state.totalEarned += req.reward;
        state.deeds.push(`Gave ${v.name} ${req.count}× ${req.species} (+${req.reward})`);
        done.push({ villager: v, req });
      }
    });
  });
  return done;
}
export function buyGear(state, id) {
  const g = GEAR.find((x) => x.id === id);
  if (!g || state.owned.includes(id) || state.coins < g.price) return false;
  state.coins -= g.price;
  state.owned.push(id);
  state.equipped[g.kind] = id;
  state.deeds.push(`Bought the ${g.name}`);
  return true;
}
export function advanceTime(state, mins, rng) {
  state.mins += mins;
  if (rng && rng() < 0.16) state.weather = rollWeather(rng, state.mins);
  return state.mins >= DAY_END;
}
export const VERDICTS = [
  { name: 'A Quiet Day', line: 'Luoluo naps. The river keeps its secrets, and so do you.' },
  { name: 'A Full Creel', line: 'The inn smells of supper. Yusuf pours you the good tea.' },
  { name: 'The Village Feast', line: 'Nine neighbours, one long table, and your fish at the centre.' },
  { name: 'Legend of the Gilded Perch', line: 'They repaint the inn sign tonight. It looks like you now.' },
];
export function duskVerdict(state) {
  const requests = state.requestsDone.flat().filter(Boolean).length;
  const legends = state.creel.concat(state.bestToday ? [state.bestToday] : [])
    .some((f) => SPECIES[f.sp].rarity === 4);
  let rank = 0;
  if (state.caughtToday >= 6 || state.earnedToday >= 180) rank = 1;
  if (requests >= 4 || state.earnedToday >= 450) rank = 2;
  if (legends && (requests >= 3 || state.earnedToday >= 700)) rank = 3;
  return { rank, ...VERDICTS[rank], requests };
}
export function nextDay(state, rng) {
  const verdict = duskVerdict(state);
  const fresh = newDay(state.day + 1);
  fresh.coins = state.coins; fresh.log = state.log; fresh.deeds = state.deeds;
  fresh.hearts = state.hearts; fresh.requestsDone = state.requestsDone;
  fresh.owned = state.owned; fresh.equipped = state.equipped;
  fresh.totalCaught = state.totalCaught; fresh.totalEarned = state.totalEarned;
  fresh.verdicts = state.verdicts.concat(verdict.name);
  fresh.weather = rollWeather(rng, fresh.mins);
  return fresh;
}
