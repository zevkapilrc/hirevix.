import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('reference-audit/signals-screens');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];

const routes = [
  { name: 'signals-specimen', path: '/design/signals' },
  { name: 'landing-home', path: '/' },
  { name: 'pricing', path: '/pricing' },
  { name: 'resume-analyze', path: '/resume-ai' },
  { name: 'dashboard', path: '/dashboard' },
];

async function capture() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  
  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    for (const route of routes) {
      const url = `http://localhost:3000${route.path}`;
      console.log(`Capturing ${route.name} at ${vp.name} (${vp.width}x${vp.height})...`);
      try {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
        await page.waitForTimeout(2000); // Allow SVG animations and transitions to stabilize
        const filePath = path.join(outDir, `${route.name}-${vp.name}-${vp.width}px.png`);
        await page.screenshot({ path: filePath, fullPage: false });
        console.log(`Saved ${filePath}`);
      } catch (err) {
        console.error(`Failed to capture ${route.name} at ${vp.name}:`, err.message);
      }
    }
    await context.close();
  }

  await browser.close();
  console.log('All signal screenshots captured successfully!');
}

capture().catch((err) => {
  console.error('Fatal error during capture:', err);
  process.exit(1);
});
