// species.js — the 36 fish of the six waters: rarity, size, worth, colours,
// fight, favourite hours and weather. Six species live in each water.
const S = (name, spot, rarity, cm, value, body, belly, fin, pattern, fight, fav, blurb) =>
  ({ name, spot, rarity, cm, value, body, belly, fin, pattern, fight, fav, blurb });

export const SPECIES = [
  // 0 · Dawn Reedbed
  S('Reed Minnow', 0, 0, [6, 14], 2, '#9db38a', '#e8ecd2', '#6f8a5c', 'stripe', 1, 'dawn', 'Darts between reed shadows at first light.'),
  S('Pale Perch', 0, 0, [14, 30], 5, '#b7c48e', '#f0eed4', '#7d9159', 'bars', 2, 'morning', 'Bold at breakfast, shy by noon.'),
  S('Mudskipper Bream', 0, 1, [20, 42], 11, '#a98a5e', '#e6d3ac', '#7a5c38', 'spots', 3, 'midday', 'Tastes the mud, then your bait.'),
  S('Amber Rudd', 0, 1, [18, 36], 13, '#c98d4b', '#f4dfae', '#96591f', 'stripe', 3, 'afternoon', 'Scales catch the sun like small coins.'),
  S('Mist Heron Carp', 0, 2, [38, 74], 34, '#8fa3a8', '#e3e8dd', '#5d737c', 'scales', 5, 'dawn', 'Only surfaces when the mist is thick.'),
  S('First-Light Koi', 0, 3, [44, 82], 88, '#e8e2d2', '#fff6e0', '#d96f3a', 'patches', 6, 'dawn', 'Villagers swear it brings a lucky day.'),
  // 1 · Lotus Mirror
  S('Lotus Fry', 1, 0, [5, 12], 2, '#c9a7b8', '#f6e3ea', '#9a7288', 'stripe', 1, 'morning', 'Hides under the broadest leaves.'),
  S('Pink Gourami', 1, 0, [12, 26], 6, '#d99aab', '#f9e6ec', '#b05f78', 'bars', 2, 'midday', 'Fans its fins at passing shadows.'),
  S('Jade Rasbora', 1, 1, [15, 30], 14, '#6fae8f', '#dff0d8', '#41785c', 'stripe', 3, 'afternoon', 'A green ribbon in still water.'),
  S('Moonpetal Betta', 1, 2, [16, 32], 38, '#7a6fc0', '#d9d2f4', '#4a3f8f', 'veil', 4, 'dusk', 'Flares like a flower opening at dusk.'),
  S('Glass Catfish', 1, 2, [24, 48], 42, '#cfd8d4', '#ffffff', '#93a8a2', 'ghost', 4, 'dusk', 'Nearly see-through; Luoluo stares at it.'),
  S('Empress Lotus Carp', 1, 4, [58, 108], 210, '#e3b7c9', '#fdf0f4', '#b3402e', 'patches', 8, 'dawn', 'The mirror pond keeps one queen.'),
  // 2 · Pine Rapids
  S('Foam Dace', 2, 0, [10, 22], 4, '#a8b8b4', '#eef2ea', '#6d857f', 'stripe', 2, 'morning', 'Rides the white water for fun.'),
  S('Pinecone Trout', 2, 1, [22, 46], 18, '#8a6a4a', '#ecd9b8', '#5c4028', 'spots', 4, 'morning', 'Speckled like the forest floor.'),
  S('Slate Grayling', 2, 1, [24, 48], 20, '#7d8fa3', '#e2e8ee', '#4c5f75', 'veil', 4, 'midday', 'Its sail fin flashes violet.'),
  S('Copper Salmon', 2, 2, [40, 80], 52, '#c07a52', '#f2dcc4', '#8a4a2c', 'scales', 6, 'afternoon', 'Leaps the falls twice before biting.'),
  S('Rapids Pike', 2, 3, [55, 105], 96, '#5f7a52', '#d8e2bc', '#3c5531', 'bars', 7, 'dusk', 'Waits behind one particular rock.'),
  S('Old Pine Sturgeon', 2, 4, [90, 170], 260, '#6b6f66', '#d9dcc9', '#454a3e', 'armor', 9, 'dawn', 'Older than the bridge, say the ferrymen.'),
  // 3 · Mangrove Dusk
  S('Root Snapper', 3, 0, [14, 32], 7, '#b87a62', '#f0d8c2', '#84503c', 'bars', 3, 'afternoon', 'Clicks its teeth among the roots.'),
  S('Lantern Mullet', 3, 0, [16, 34], 8, '#9aa78e', '#ecead2', '#68755a', 'stripe', 3, 'dusk', 'Eyes shine when lamps are lit.'),
  S('Crab-Eater Catfish', 3, 1, [30, 62], 26, '#7a6a58', '#e0d2ba', '#50422f', 'whiskers', 5, 'dusk', 'Whiskers first, questions later.'),
  S('Vermilion Grouper', 3, 2, [36, 72], 58, '#c2553a', '#f4d2ae', '#8a3120', 'spots', 6, 'afternoon', 'Wears the sunset all day long.'),
  S('Tidepool Eel', 3, 3, [60, 120], 110, '#4f6a6e', '#cfe0da', '#2e474c', 'eel', 7, 'dusk', 'Ties itself in knots to escape.'),
  S('Mangrove Kingfish', 3, 4, [70, 132], 240, '#3f7a8c', '#d8ecf0', '#d9a441', 'scales', 9, 'dusk', 'A crown of gold spines. Handle gently.'),
  // 4 · Moonlit Shoal
  S('Silver Sprat', 4, 0, [8, 18], 3, '#c3ccd4', '#f4f7fa', '#8d9aa6', 'stripe', 1, 'dusk', 'Moves in schools like poured mercury.'),
  S('Harbour Mackerel', 4, 0, [20, 42], 9, '#6d8fa8', '#e8f0f4', '#40617c', 'bars', 3, 'morning', 'Fast, striped, always hungry.'),
  S('Lanternfish', 4, 1, [12, 26], 22, '#5a6f9e', '#dbe4f6', '#36486e', 'glow', 3, 'dusk', 'Carries its own small lamp.'),
  S('Moon Wrasse', 4, 2, [26, 54], 48, '#8a7fc4', '#e6e0fa', '#574a96', 'patches', 5, 'dusk', 'Sleeps buried in sand by day.'),
  S('Ghost Ray', 4, 3, [70, 140], 130, '#aebac2', '#f2f5f7', '#76858f', 'ray', 8, 'dusk', 'Glides under the boat like a pale kite.'),
  S('Starfall Tuna', 4, 4, [95, 185], 320, '#3c5a7d', '#dce8f2', '#d9a441', 'scales', 10, 'dusk', 'Said to fall from the sky once a year.'),
  // 5 · Sunken Bell Deep
  S('Bell Fry', 5, 0, [6, 15], 5, '#a89a7d', '#efe6cc', '#77683f', 'stripe', 1, 'midday', 'Rings faintly against the hull.'),
  S('Bronze Chub', 5, 1, [20, 44], 24, '#b08a4f', '#f0deb4', '#7a5a28', 'scales', 4, 'midday', 'Polished by deep, cold water.'),
  S('Choir Loach', 5, 2, [28, 56], 55, '#8c7a9e', '#e8def2', '#5c4a70', 'spots', 5, 'afternoon', 'Hums in groups below the bell.'),
  S('Sunken Bell Carp', 5, 3, [50, 96], 140, '#c9a24d', '#f7ead0', '#8a6a24', 'armor', 8, 'dawn', 'Its scales chime when it turns.'),
  S('Drowned Saint Eel', 5, 3, [80, 150], 165, '#5e7a72', '#dfeee6', '#37544b', 'eel', 8, 'dusk', 'The bell-ringers leave it offerings.'),
  S('The Gilded Perch', 5, 4, [66, 124], 400, '#e8c25e', '#fff3cf', '#b3402e', 'gilded', 10, 'dawn', 'The fish on the inn sign. It is real.'),
];
export const speciesOfSpot = (spot) => SPECIES.map((s, i) => ({ s, i })).filter((x) => x.s.spot === spot);
export function weightKg(sp, cm) {
  const k = 0.000012 * (1 + sp.rarity * 0.12);
  return Math.max(0.02, k * cm * cm * cm);
}
export function priceOf(sp, cm) {
  const mid = (sp.cm[0] + sp.cm[1]) / 2;
  return Math.max(1, Math.round(sp.value * (0.55 + 0.9 * (cm / mid - 0.5))));
}
