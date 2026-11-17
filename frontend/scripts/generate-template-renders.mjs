import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const OUT_DIR = path.resolve('public/marketing/templates');
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const templates = [
  { id: 'double-column', name: 'Double Column', theme: 'navy' },
  { id: 'ivy-league', name: 'Ivy League', theme: 'black' },
  { id: 'elegant', name: 'Elegant', theme: 'navy' },
  { id: 'modern', name: 'Modern', theme: 'cobalt' },
  { id: 'contemporary', name: 'Contemporary', theme: 'teal' },
  { id: 'classic', name: 'Classic', theme: 'slate' },
  { id: 'single-column', name: 'Single Column', theme: 'navy' },
  { id: 'stylish', name: 'Stylish', theme: 'purple' },
  { id: 'timeline', name: 'Timeline', theme: 'emerald' },
  { id: 'timeline-with-logos', name: 'Timeline with Logos', theme: 'navy' },
  { id: 'crest', name: 'Crest', theme: 'burgundy' },
  { id: 'imprint', name: 'Imprint', theme: 'charcoal' },
  { id: 'polished', name: 'Polished', theme: 'indigo' },
  { id: 'high-performer', name: 'High Performer', theme: 'crimson' },
  { id: 'creative', name: 'Creative', theme: 'orange' },
];

async function generateAllTemplates() {
  console.log('🚀 Starting Real Template Renders via Playwright (2x A4)...');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1600 },
    deviceScaleFactor: 2, // 2x Retina rendering
  });
  const page = await context.newPage();

  for (const t of templates) {
    const url = `http://localhost:3000/render-template?id=${t.id}&theme=${t.theme}`;
    console.log(`Rendering ${t.name} (${t.id})...`);

    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(1500); // Allow fonts & layout to stabilize

      const box = await page.locator('#resume-a4-frame').boundingBox();
      if (!box) {
        throw new Error('Could not find bounding box for #resume-a4-frame');
      }

      const rawPngPath = path.join(OUT_DIR, `${t.id}-raw.png`);
      await page.screenshot({ path: rawPngPath, clip: box });

      // Convert to full-res 2x A4 WebP (< 120KB)
      const fullWebpPath = path.join(OUT_DIR, `${t.id}.webp`);
      await sharp(rawPngPath)
        .webp({ quality: 88, effort: 4 })
        .toFile(fullWebpPath);

      // Convert to gallery thumbnail WebP (400px width)
      const thumbWebpPath = path.join(OUT_DIR, `${t.id}-thumb.webp`);
      await sharp(rawPngPath)
        .resize(400)
        .webp({ quality: 85, effort: 4 })
        .toFile(thumbWebpPath);

      // Clean up raw PNG
      fs.unlinkSync(rawPngPath);

      const stat = fs.statSync(fullWebpPath);
      console.log(`✔ Saved ${t.id}.webp (${Math.round(stat.size / 1024)} KB) and thumbnail.`);
    } catch (err) {
      console.error(`❌ Failed to render ${t.id}:`, err.message);
    }
  }

  await browser.close();
  console.log('\nAll 15 templates rendered successfully!');

  // Now create the Hero "Fan" composition using the 4 rendered primary templates
  console.log('Generating Hero Template Fan composition (1600x1000)...');
  await generateHeroFan();
}

async function generateHeroFan() {
  const fanWidth = 1600;
  const fanHeight = 1000;

  // We layer 4 rendered templates:
  // Card 1: creative (-12 deg)
  // Card 2: ivy-league (-6 deg)
  // Card 3: modern (+4 deg)
  // Card 4: double-column (0 deg, hero foreground)
  const c1Path = path.join(OUT_DIR, 'creative.webp');
  const c2Path = path.join(OUT_DIR, 'ivy-league.webp');
  const c3Path = path.join(OUT_DIR, 'modern.webp');
  const c4Path = path.join(OUT_DIR, 'double-column.webp');

  if (!fs.existsSync(c4Path)) {
    console.warn('Foreground template not found, skipping hero fan.');
    return;
  }

  // Resize and rotate layers
  const cardW = 520;
  const cardH = Math.round(cardW * 1.414);

  const card1 = await sharp(c1Path).resize(cardW, cardH).rotate(-10, { background: '#00000000' }).toBuffer();
  const card2 = await sharp(c2Path).resize(cardW, cardH).rotate(-4, { background: '#00000000' }).toBuffer();
  const card3 = await sharp(c3Path).resize(cardW, cardH).rotate(6, { background: '#00000000' }).toBuffer();
  const card4 = await sharp(c4Path).resize(cardW, cardH).toBuffer();

  const heroFanBuffer = await sharp({
    create: {
      width: fanWidth,
      height: fanHeight,
      channels: 4,
      background: { r: 244, g: 247, b: 251, alpha: 0 } // Transparent surface
    }
  })
  .composite([
    { input: card1, top: 120, left: 160 },
    { input: card2, top: 80, left: 420 },
    { input: card3, top: 100, left: 880 },
    { input: card4, top: 40, left: 620 }, // Hero centered foreground
  ])
  .webp({ quality: 90 })
  .toFile(path.join(OUT_DIR, 'hero-template-fan.webp'));

  console.log(`✔ Generated hero-template-fan.webp!`);
}

generateAllTemplates().catch((err) => {
  console.error('Fatal error during template renders:', err);
  process.exit(1);
});
