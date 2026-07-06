// Generates public/products/README.md — the photo download checklist —
// straight from src/data/catalogue.json so the list can never drift from the
// catalogue. Run it with:  node scripts/gen-photo-list.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const catalogue = JSON.parse(
  readFileSync(join(root, 'src/data/catalogue.json'), 'utf8'),
);

// Must match slugify() in src/data/products.ts.
const slugify = (v) =>
  v
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// Group items by country.
const byCountry = new Map();
for (const item of catalogue) {
  if (!byCountry.has(item.country)) byCountry.set(item.country, []);
  byCountry.get(item.country).push(item);
}
const countries = [...byCountry.keys()].sort((a, b) => a.localeCompare(b));

let md = `# 📸 Product Photo Checklist

Drop a photo for each item into **this folder** using the **exact filename** in
the \`File name\` column. The store picks it up automatically — no code changes.
Until a file exists, that item shows a branded "photo coming soon" tile.

**Total items: ${catalogue.length} across ${countries.length} countries.**

## Where to get free, legal photos

- **Pexels** — https://www.pexels.com
- **Unsplash** — https://unsplash.com
- **Pixabay** — https://pixabay.com

Search the garment name (and country if needed), pick a **portrait** photo,
save it as the file name shown, keep it **under ~400 KB** (shrink at
https://squoosh.app). \`.jpg\` is expected.

---

`;

for (const country of countries) {
  const items = byCountry.get(country);
  md += `### ${country} (${items.length})\n\n`;
  md += `| ✅ | Item | File name | Search terms |\n`;
  md += `| -- | ---- | --------- | ------------ |\n`;
  for (const item of items) {
    const file = `${slugify(item.country)}-${slugify(item.name)}.jpg`;
    const terms = `"${item.name}", "${item.country} traditional"`;
    md += `| ☐ | ${item.name} | \`${file}\` | ${terms} |\n`;
  }
  md += `\n`;
}

writeFileSync(join(root, 'public/products/README.md'), md);
console.log(
  `Wrote public/products/README.md — ${catalogue.length} items, ${countries.length} countries.`,
);
