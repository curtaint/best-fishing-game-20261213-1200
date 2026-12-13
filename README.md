[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/curtaint/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/curtaint/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

# The Gilded Perch — 6 painted waters, 36 species, 9 villagers who remember your catch, 18 requests, 12 gear upgrades, 5 weathers, 4 dusk verdicts

Fish dawn to dusk with Luoluo the grey tabby supervising from the bow.
Cast into six painted waters — Dawn Reedbed, Lotus Mirror, Pine Rapids,
Mangrove Dusk, Moonlit Shoal and the Sunken Bell Deep — read the nibbles,
hook on the splash, and reel against a tension line that snaps if you
bully a surging fish. Sell the creel at Yusuf's tackle shop, upgrade rods,
lures and baits, fill the 36-species angler's log, and keep the requests of
nine neighbours who remember every fish you gave them. At 21:00 the day is
counted and one of four dusk verdicts is pronounced.

Entry for make.fun `best-fishing-game-20261213-1200` ($100, top 50 paid).
Static desktop browser game: no network, no build step, keyboard + mouse.

## Play

```sh
node serve.ts   # then open http://localhost:8080
```

Or open `game/index.html` in desktop Chrome.

- **Hold / release** SPACE or mouse: aim the cast, throw into the golden arc
- **Press** on the BITE splash to hook; **hold to reel, ease off on surges**
- **1/2/3/4** or tabs: Fish · Log · Shop · Villagers; **M** mutes
- Click a water on the left to row there (25 minutes); new waters open as
  you earn. Progress saves in localStorage; each day runs 05:00–21:00.

## What's inside (all numbers true)

- 6 waters with their own palettes, silhouettes and species pools
- 36 species, 5 rarity tiers, size/weight/worth, favourite hours, fight
- 9 villagers with portraits, hearts, memory of your deeds, 18 requests
- 12 gear upgrades (4 rods, 4 lures, 4 baits) that change cast, tension,
  bite speed and rare-fish luck
- 5 weathers (Clear, Breeze, Rain, Mist, Golden Hour) that move the odds
- Dawn-to-dusk clock, 4 dusk verdicts, WebAudio music + water + effects
- Source split one job per file under `game/src/` (painter, boat, fish-art,
  species, spots, villagers, gear, world, fishing, hud, audio, shots, main)

## Hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` are real renders of the game's own code
(`?shot=hero|catch|log|shop`, staged by playing the real rules).
MIT licensed.
