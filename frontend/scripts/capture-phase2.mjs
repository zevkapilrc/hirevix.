import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const OUT_DIR = path.resolve("reference-audit/phase2-screens");
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const VIEWPORTS = [
  { name: "desktop_1440", width: 1440, height: 900 },
  { name: "tablet_768", width: 768, height: 1024 },
  { name: "mobile_390", width: 390, height: 844 },
];

async function capture() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    try {
      console.log(`Navigating to http://localhost:3000/ [${vp.name}]...`);
      await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForTimeout(2000);

      // Hero Viewport Screenshot
      const heroPath = path.join(OUT_DIR, `landing_hero_${vp.name}.png`);
      await page.screenshot({ path: heroPath, fullPage: false, timeout: 60000 });
      console.log(`Saved hero screenshot: ${heroPath}`);

      // Scroll to Bento / Demos
      await page.evaluate(() => window.scrollBy(0, 1400));
      await page.waitForTimeout(800);
      const bentoPath = path.join(OUT_DIR, `landing_bento_${vp.name}.png`);
      await page.screenshot({ path: bentoPath, fullPage: false, timeout: 60000 });
      console.log(`Saved bento screenshot: ${bentoPath}`);

      // Scroll to Pricing / FAQ / CTA
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight - 1600));
      await page.waitForTimeout(800);
      const ctaPath = path.join(OUT_DIR, `landing_cta_${vp.name}.png`);
      await page.screenshot({ path: ctaPath, fullPage: false, timeout: 60000 });
      console.log(`Saved cta screenshot: ${ctaPath}`);
    } catch (err) {
      console.error(`Failed landing [${vp.name}]:`, err.message);
    }
    await context.close();
  }

  await browser.close();
  console.log("Phase 2 screenshots captured successfully!");
}

capture().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
