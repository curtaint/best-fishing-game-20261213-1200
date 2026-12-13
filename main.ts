// The Gilded Perch — entrypoint for make.fun best-fishing-game-20261213-1200.
// Copies game/ and screenshots/ to the output directory and writes
// dossier.json with the vendored make.fun library. The game itself is plain
// static files under game/ (index.html + ES modules, no build, no network):
// 6 painted waters, 36 species, 9 villagers who remember your catch,
// 18 requests, 12 gear upgrades, 5 weathers, 4 dusk verdicts, and Luoluo
// the grey tabby supervising from the bow.
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: node serve.ts  →  http://localhost:8080
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError,
  GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written to', out);
} catch (err) {
  if (err instanceof DossierError) console.error('dossier:', err.message);
  throw err;
}
void DOSSIER_MAX_BYTES; void DOSSIER_MAX_IMAGES;
void GAME_PATH_MAX_BYTES; void INDEX_HTML_MAX_BYTES;
