// villagers.js — nine neighbours who remember what you caught and gave them,
// each with two requests (18 in all) and lines that change with your deeds.
export const VILLAGERS = [
  { name: 'Mara the Baker', color: '#c98d6b', hair: '#5c3a24', hat: 'scarf',
    hello: 'Morning! The ovens are lit — bring me something for the fish pies?',
    thanks: 'You remembered my pies. The whole street will smell of this.',
    requests: [
      { species: 'Pale Perch', count: 2, reward: 30, text: 'Two Pale Perch for today’s pies.' },
      { species: 'Amber Rudd', count: 1, reward: 55, text: 'One Amber Rudd — its colour sells the loaf.' }] },
  { name: 'Old Fen, Ferryman', color: '#8a7a63', hair: '#d8d2c2', hat: 'straw',
    hello: 'River’s honest today. Mind the reeds by the bend.',
    thanks: 'Hah. You fish like your grandfather. I remember him too.',
    requests: [
      { species: 'Mist Heron Carp', count: 1, reward: 90, text: 'A Mist Heron Carp, if the mist allows.' },
      { species: 'Copper Salmon', count: 1, reward: 120, text: 'One Copper Salmon for the crossing feast.' }] },
  { name: 'Sister Wren', color: '#a8b8c9', hair: '#3a3f52', hat: 'veil',
    hello: 'The chapel bell sleeps under the deep. We still ring a small one.',
    thanks: 'Bless your patience. The choir will sing of this fish.',
    requests: [
      { species: 'Choir Loach', count: 1, reward: 130, text: 'A Choir Loach for the feast of bells.' },
      { species: 'Glass Catfish', count: 1, reward: 95, text: 'A Glass Catfish — to show the children wonder.' }] },
  { name: 'Tomas the Smith', color: '#9e6a52', hair: '#2c2018', hat: 'cap',
    hello: 'Strong arms, stronger fish. That’s the trade.',
    thanks: 'Good weight. I’ll forge you a hook that remembers this.',
    requests: [
      { species: 'Rapids Pike', count: 1, reward: 150, text: 'A Rapids Pike — proof against my apprentice.' },
      { species: 'Bronze Chub', count: 2, reward: 110, text: 'Two Bronze Chub. They shine like my work.' }] },
  { name: 'Ines the Painter', color: '#c4a3b8', hair: '#6e3a52', hat: 'beret',
    hello: 'I paint what the water gives. Today it owes me violet.',
    thanks: 'That colour! I shall name the painting after you.',
    requests: [
      { species: 'Moonpetal Betta', count: 1, reward: 100, text: 'A Moonpetal Betta, before the light goes.' },
      { species: 'Moon Wrasse', count: 1, reward: 120, text: 'A Moon Wrasse for my night panel.' }] },
  { name: 'Captain Rook', color: '#7d8fa3', hair: '#22262e', hat: 'tricorn',
    hello: 'Retired, not rusted. The shoal still knows my name.',
    thanks: 'A fine catch, sailor. The log will carry your name.',
    requests: [
      { species: 'Harbour Mackerel', count: 3, reward: 70, text: 'Three Harbour Mackerel for the crew’s supper.' },
      { species: 'Ghost Ray', count: 1, reward: 220, text: 'A Ghost Ray. I’ve chased one for thirty years.' }] },
  { name: 'Little Pip', color: '#e0b48a', hair: '#8a5a2c', hat: 'none',
    hello: 'I can hold my breath for a whole minute! Nearly.',
    thanks: 'WOW. Can I keep it in the bucket? Can I? Thank you!',
    requests: [
      { species: 'Lotus Fry', count: 2, reward: 25, text: 'Two Lotus Fry for my bucket aquarium.' },
      { species: 'Lanternfish', count: 1, reward: 80, text: 'A Lanternfish! It has its OWN lamp!' }] },
  { name: 'Grandma Sol', color: '#b8a58c', hair: '#efe8da', hat: 'bun',
    hello: 'Sit, sit. Tea first, then tell me what the river said.',
    thanks: 'You always bring the river home with you, child.',
    requests: [
      { species: 'First-Light Koi', count: 1, reward: 160, text: 'A First-Light Koi for luck, before my birthday.' },
      { species: 'Empress Lotus Carp', count: 1, reward: 380, text: 'The Empress herself. Only if she chooses you.' }] },
  { name: 'Yusuf the Innkeeper', color: '#a37a52', hair: '#1f1a14', hat: 'fez',
    hello: 'The Gilded Perch on my sign? Painted from life, friend.',
    thanks: 'Tonight the inn eats like royalty — and so do you.',
    requests: [
      { species: 'Vermilion Grouper', count: 1, reward: 130, text: 'A Vermilion Grouper for the travellers’ table.' },
      { species: 'The Gilded Perch', count: 1, reward: 900, text: 'The Gilded Perch itself. Name your price in soup.' }] },
];
export const REQUEST_TOTAL = VILLAGERS.reduce((n, v) => n + v.requests.length, 0);
