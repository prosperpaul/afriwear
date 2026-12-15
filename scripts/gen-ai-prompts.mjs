// Writes docs/AI_PROMPTS.md: one ready-to-paste AI image prompt per piece,
// built from src/data/catalogue.json so every image shares one look.
// Run it with:  pnpm photos:prompts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const catalogue = JSON.parse(readFileSync(join(root, 'src/data/catalogue.json'), 'utf8'));

// Must match slugify() in src/data/products.ts.
const slugify = (v) =>
  v
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// Extra detail for pieces AI tools tend to get wrong.
const extra = {
  'ghana-kaba-and-slit':
    'Two pieces in the same wax-print fabric: a fitted blouse with puffed sleeves and a peplum, and a long, tight ankle-length skirt.',
  'ghana-kente-cloth':
    'Authentic handwoven Ashanti kente strips in gold, green, red and black geometric blocks, worn draped over one shoulder like a toga.',
  'togo-kente-cloth':
    'Authentic handwoven Ewe kente strips with small woven motifs, worn draped over one shoulder like a toga.',
  'lesotho-mokorotlo-hat':
    'The conical woven straw hat with its knotted top, worn with a simple Basotho blanket so the hat is the focus.',
  'lesotho-basotho-blanket':
    'A thick patterned wool Basotho blanket pinned at the shoulder and worn as a cloak.',
  'south-sudan-dinka-beaded-corset':
    'The beaded corset worn over a plain long dress.',
  'botswana-makgabe-beaded-skirt':
    'The beaded skirt worn with a matching modest beaded top.',
  'sao-tome-and-principe-tchiloli-costume':
    'A European-style theatre costume with a cape, mask and ribbons, as worn in Tchiloli street theatre.',
  'uganda-bark-cloth-robe':
    'Rust-brown Buganda bark cloth with its natural fibrous texture, worn as a robe knotted at the shoulder.',
  'niger-tuareg-tagelmust':
    'An indigo veil wrapped around the head and face, with a loose indigo robe.',
};

const model = (category) =>
  category === 'Women' ? 'a Black African woman' : category === 'Men' ? 'a Black African man' : 'a Black African model';

const prompt = (item, slug) =>
  [
    `Full-length fashion catalogue photo of ${model(item.category)} wearing the ${item.name}, traditional wear from ${item.country}.`,
    `${item.description}`,
    extra[slug] ?? '',
    'Accurate, authentic traditional details. Modest styling.',
    'Plain warm beige studio backdrop, soft natural light, whole outfit visible from head to toe, realistic fabric texture.',
    'Portrait 3:4. No text, no logos, no watermark.',
  ]
    .filter(Boolean)
    .join(' ');

const byCountry = new Map();
for (const item of catalogue) {
  if (!byCountry.has(item.country)) byCountry.set(item.country, []);
  byCountry.get(item.country).push(item);
}
const countries = [...byCountry.keys()].sort((a, b) => a.localeCompare(b));

let todo = 0;
let md = `# AI image prompts

One prompt per piece. Paste a prompt into your AI image tool, download the
result, and save it in \`public/products/\` with the exact file name shown.
Then tell Claude, so the piece gets its "Illustration" label.

Tips:
- Use the same tool and settings for every image, so the shop looks consistent.
- Choose **portrait / 3:4** if the tool asks for a size.
- Check the tool's terms allow **commercial use**.
- If a result looks wrong (wrong fabric, wrong shape), generate it again.

Pieces marked ✅ already have a photo and can be skipped.

`;

for (const country of countries) {
  md += `## ${country}\n\n`;
  for (const item of byCountry.get(country)) {
    const slug = `${slugify(item.country)}-${slugify(item.name)}`;
    const has = existsSync(join(root, 'public/products', `${slug}.jpg`));
    if (!has) todo++;
    md += `### ${has ? '✅ ' : ''}${item.name}\n\nFile name: \`${slug}.jpg\`\n\n\`\`\`text\n${prompt(item, slug)}\n\`\`\`\n\n`;
  }
}

writeFileSync(join(root, 'docs/AI_PROMPTS.md'), md);
console.log(`Wrote docs/AI_PROMPTS.md: ${catalogue.length} prompts, ${todo} pieces still need an image.`);
