import fs from 'node:fs';
import path from 'node:path';

const REQUIRED_FILES = [
  '.nojekyll',
  'index.html',
  'manifest.webmanifest',
  'sw.js',
  'assets/icon.svg',
  'styles/tokens.css',
  'styles/layout.css',
  'styles/artwork.css',
  'styles/battle.css',
  'styles/story.css',
  'src/main.js',
  'src/core/rng.js',
  'src/core/run-state.js',
  'src/core/narrative.js',
  'src/battle/engine.js',
  'src/data/origins.js',
  'src/data/classes.js',
  'src/data/heroines.js',
  'src/data/cards.js',
  'src/data/relics.js',
  'src/data/enemies.js',
  'src/data/events.js',
  'src/platform/storage.js',
  'src/platform/audio.js',
  'src/ui/ambient-canvas.js',
  'src/ui/artwork.js',
  'src/ui/app-view.js'
];

let errors = 0;

for (const rel of REQUIRED_FILES) {
  if (!fs.existsSync(rel)) {
    console.error(`MISSING FILE: ${rel}`);
    errors += 1;
  }
}

const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));
if (!manifest.name || !manifest.start_url) {
  console.error('INVALID manifest.webmanifest');
  errors += 1;
}

for (const rel of REQUIRED_FILES.filter((f) => f.endsWith('.js'))) {
  const src = fs.readFileSync(rel, 'utf8');
  const importMatches = [...src.matchAll(/from\s+['"](\.[^'"]+)['"]/g)];
  for (const m of importMatches) {
    const resolved = path.normalize(path.join(path.dirname(rel), m[1]));
    if (!fs.existsSync(resolved)) {
      console.error(`BROKEN IMPORT in ${rel}: ${m[1]} -> ${resolved}`);
      errors += 1;
    }
  }
}

if (errors > 0) {
  process.exit(1);
}

console.log(`VERIFY PASSED (${REQUIRED_FILES.length} files & relative ESM graph intact)`);
