# best-fishing-game-20261213-1200 — submission-ready, NOT submitted

Prepared locally 2026-12-13 evening. No submission, no GitHub push, no
account/credential use. One approval + the steps below finish it.

## Competition (verified on official page + kit RULES.txt)

- Opens 2026-12-13T12:00Z (20:00 CST), deadline **2026-12-14T12:00Z (20:00 CST)**
- $100 escrowed, free entry, top 50 paid $20/$11/$7/$5/$3/$2×9/$1×36
- Blind rounds; AI judge compares screenshots + source outline pairwise
- Kit downloaded without account: `~/workspace/make-fun/best-fishing-game-20261213-1200-kit/`

## Game

**Title:** The Gilded Perch — 6 painted waters, 36 species, 9 villagers who
remember your catch, 18 requests, 12 gear upgrades, 5 weathers, 4 dusk verdicts

All numbers true: 6 spots, 36 species (5 rarity tiers), 9 villagers with
deeds memory + hearts, 18 requests, 12 gear (4 rods/4 lures/4 baits),
5 weathers, 4 dusk verdicts, dawn–dusk clock, tension reel minigame,
catch log/almanac, shop with sell-the-creel, WebAudio music/SFX,
localStorage save, Luoluo the grey tabby aboard.

## Verification done

- `node --check` all 13 source files pass; ~96 KB source (dossier text cap 160 KiB)
- Headless rules simulation: 300 casts → 187 landed / 113 lost (tension
  management matters), requests/sell/buy/verdict all exercised
- 4 real screenshots (1280×800 JPEG, 111–146 KiB each, ≤256 KiB cap),
  zero console errors, visually inspected and iterated twice:
  1-hero (line + leaping fish + tension meters), 2-catch (counted catch
  card), 3-log (24/36 species almanac), 4-shop (day's worth + 12 upgrades)
- `MAKEFUN_OUTPUT_DIR=out node main.ts` → dossier.json 782,081 bytes
- Kit check: **6 passed, 1 failed (transcripts_present — expected, bundle
  pending), 16 skipped, 5 at submission** (repo public/owner/created-after-
  open/commit/duplicate — all resolve on push)
- Local git: 2 commits, HEAD `af4ab55` (full sha in report); `.makefun/owner.json`
  carries the user's payout wallet from the previous entry

## Remaining steps (parent agent, after user approval)

1. Create public repo `curtaint/best-fishing-game-20261213-1200` (must be
   created after 2026-12-13T12:00Z — creating now satisfies this), push:
   `git remote add origin https://github.com/curtaint/best-fishing-game-20261213-1200.git && git push -u origin main`
2. Bundle transcripts (this subagent session `52cbea3a-4125-44fd-b3fa-1fd3bbc1bc9c`
   + parent), from kit dir:
   `node cli/makefun.mjs bundle --repo ~/workspace/make-fun/best-fishing-game-20261213-1200 --system-prompt <file> --effort <level> --out transcripts.tar.gz`
3. Re-run check with `--transcripts transcripts.tar.gz` (must pass).
4. Submit from kit dir before 2026-12-14 20:00 CST:
   `node cli/makefun.mjs submit --competition best-fishing-game-20261213-1200 --repo-url https://github.com/curtaint/best-fishing-game-20261213-1200 --commit <HEAD sha> --title "The Gilded Perch — 6 painted waters, 36 species, 9 villagers who remember your catch, 18 requests, 12 gear upgrades, 5 weathers, 4 dusk verdicts" --bundle transcripts.tar.gz --keypair ../makefun-keypair.json`
