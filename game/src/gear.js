// gear.js — the shop: 12 upgrades (4 rods, 4 lures, 4 baits) that change
// cast distance, tension headroom, bite speed and rare-fish luck.
export const GEAR = [
  { id: 'rod1', kind: 'rod', name: 'Reed Rod', price: 0, power: 1, note: 'Bent by hand at dawn.' },
  { id: 'rod2', kind: 'rod', name: 'Pine Rod', price: 80, power: 2, note: 'Longer casts, calmer line.' },
  { id: 'rod3', kind: 'rod', name: 'Split-Bamboo Rod', price: 220, power: 3, note: 'Sings under strain, never snaps.' },
  { id: 'rod4', kind: 'rod', name: 'Bell-Bronze Rod', price: 520, power: 4, note: 'Cast from the sunken chapel’s bronze.' },
  { id: 'lure1', kind: 'lure', name: 'Worm & Hope', price: 0, power: 1, note: 'The classic. The honest.' },
  { id: 'lure2', kind: 'lure', name: 'Copper Spoon', price: 70, power: 2, note: 'Flashes like a fleeing sprat.' },
  { id: 'lure3', kind: 'lure', name: 'Glass Minnow', price: 200, power: 3, note: 'Shy fish cannot resist it.' },
  { id: 'lure4', kind: 'lure', name: 'Gilded Fly', price: 480, power: 4, note: 'Tied with thread of real gold.' },
  { id: 'bait1', kind: 'bait', name: 'Bread Crumb', price: 0, power: 1, note: 'Mara’s day-old loaf.' },
  { id: 'bait2', kind: 'bait', name: 'Honey Dough', price: 60, power: 2, note: 'Sweetens every bite.' },
  { id: 'bait3', kind: 'bait', name: 'River Shrimp', price: 180, power: 3, note: 'Big mouths come running.' },
  { id: 'bait4', kind: 'bait', name: 'Moonpetal Paste', price: 440, power: 4, note: 'Legends lean closer to smell it.' },
];
export const gearById = (id) => GEAR.find((g) => g.id === id);
export function gearPower(owned, equipped) {
  const p = { rod: 1, lure: 1, bait: 1 };
  for (const kind of ['rod', 'lure', 'bait']) {
    const g = gearById(equipped[kind]);
    if (g && owned.includes(g.id)) p[kind] = g.power;
  }
  return p;
}
