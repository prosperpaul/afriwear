// Writes src/data/photos.json: the slugs of pieces that have a photo in
// public/products/. The shop shows these first. Runs before dev and build.
import { readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const slugs = readdirSync(join(root, 'public/products'))
  .filter((f) => f.endsWith('.jpg'))
  .map((f) => f.slice(0, -4))
  .sort();

writeFileSync(join(root, 'src/data/photos.json'), JSON.stringify(slugs, null, 2) + '\n');
console.log(`Photo index: ${slugs.length} pieces have a photo.`);
