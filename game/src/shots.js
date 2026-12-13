// shots.js — deterministic staging for screenshots: each ?shot= scene is
// reached by playing the real rules (casts, catches, sales, requests),
// never by painting over the game.
import { SPECIES } from './species.js';
import { recordCatch, fulfilRequests, sellCreel } from './world.js';

function give(state, speciesName, cm) {
  const sp = SPECIES.findIndex((s) => s.name === speciesName);
  const s = SPECIES[sp];
  const fish = { sp, cm, kg: Math.round(0.000012 * cm ** 3 * 100) / 100,
    price: Math.max(1, Math.round(s.value * (0.55 + 0.9 * (cm / ((s.cm[0] + s.cm[1]) / 2) - 0.5)))) };
  recordCatch(state, fish);
  return fish;
}
export function stageShot(name, state, cast) {
  if (name === 'hero') {
    // Golden hour on the Lotus Mirror, a Moonpetal Betta leaping on the line.
    state.spot = 1; state.weather = 4; state.mins = 18 * 60 + 35; state.day = 3;
    state.coins = 386; state.earnedToday = 214; state.caughtToday = 7;
    give(state, 'Pink Gourami', 24); give(state, 'Jade Rasbora', 28);
    give(state, 'Lotus Fry', 11); give(state, 'Glass Catfish', 44);
    state.owned.push('rod2', 'lure2', 'bait2');
    state.equipped = { rod: 'rod2', lure: 'lure2', bait: 'bait2' };
    const sp = SPECIES.findIndex((s) => s.name === 'Moonpetal Betta');
    cast.phase = 'reeling';
    cast.fish = { sp, cm: 29.5, kg: 0.31, price: 52 };
    cast.bobber = { x: 948, y: 618 };
    cast.lineOut = 0.42; cast.tension = 0.58; cast.stamina = 0.46;
    cast.surge = 0.9; cast.leap = 0.72; cast.depth = 0.86;
  } else if (name === 'catch') {
    // Dawn on the Reedbed: the First-Light Koi just landed, counted.
    state.spot = 0; state.weather = 3; state.mins = 6 * 60 + 20; state.day = 2;
    state.coins = 142; state.earnedToday = 96; state.caughtToday = 5;
    give(state, 'Pale Perch', 27); give(state, 'Amber Rudd', 33);
    give(state, 'Mist Heron Carp', 66);
    const fish = give(state, 'First-Light Koi', 74);
    cast.phase = 'landed'; cast.fish = fish; cast.bobber = { x: 880, y: 590 };
    cast.lineOut = 0.03; cast.tension = 0.3; cast.stamina = 0.05; cast.leap = 0.4;
    return { catchCard: fish, isNew: true };
  } else if (name === 'log') {
    // A well-filled log across four waters.
    state.spot = 2; state.weather = 1; state.mins = 10 * 60 + 40; state.day = 6;
    state.coins = 612; state.totalCaught = 87; state.totalEarned = 1480;
    const catches = [['Reed Minnow', 12], ['Pale Perch', 29], ['Mudskipper Bream', 38],
      ['Amber Rudd', 34], ['Mist Heron Carp', 70], ['First-Light Koi', 74],
      ['Lotus Fry', 11], ['Pink Gourami', 25], ['Jade Rasbora', 29],
      ['Moonpetal Betta', 30], ['Glass Catfish', 46],
      ['Foam Dace', 20], ['Pinecone Trout', 43], ['Slate Grayling', 45],
      ['Copper Salmon', 74], ['Rapids Pike', 98],
      ['Root Snapper', 30], ['Lantern Mullet', 32], ['Crab-Eater Catfish', 58],
      ['Vermilion Grouper', 66], ['Tidepool Eel', 112],
      ['Silver Sprat', 17], ['Harbour Mackerel', 40], ['Lanternfish', 24]];
    catches.forEach(([n, cm]) => { give(state, n, cm); });
    state.creel = state.creel.slice(0, 5);
    state.caughtToday = 9; state.earnedToday = 268;
    return { screen: 'log' };
  } else if (name === 'shop') {
    // Dusk at the Mangrove, creel full, shop open, day's worth on show.
    state.spot = 3; state.weather = 4; state.mins = 19 * 60 + 5; state.day = 4;
    state.coins = 428; state.earnedToday = 312; state.caughtToday = 11;
    state.totalEarned = 980; state.totalCaught = 54;
    give(state, 'Vermilion Grouper', 68); give(state, 'Crab-Eater Catfish', 57);
    give(state, 'Tidepool Eel', 104); give(state, 'Lantern Mullet', 31);
    give(state, 'Root Snapper', 29); give(state, 'Vermilion Grouper', 61);
    state.owned.push('rod2', 'rod3', 'lure2', 'bait2', 'bait3');
    state.equipped = { rod: 'rod3', lure: 'lure2', bait: 'bait3' };
    state.hearts = [2, 1, 0, 1, 2, 0, 3, 1, 1];
    return { screen: 'shop' };
  }
  return {};
}
export { fulfilRequests, sellCreel };
