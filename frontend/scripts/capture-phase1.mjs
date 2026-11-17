import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const OUT_DIR = path.resolve("reference-audit/phase1-screens");
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const VIEWPORTS = [
  { name: "desktop_1440", width: 1440, height: 900 },
  { name: "tablet_768", width: 768, height: 1024 },
  { name: "mobile_390", width: 390, height: 844 },
];

const TARGETS = [
  { name: "landing", url: "http://localhost:3000/" },
  { name: "design_system", url: "http://localhost:3000/design-system" },
  { name: "pricing", url: "http://localhost:3000/pricing" },
];

async function capture() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    for (const target of TARGETS) {
      try {
        console.log(`Navigating to ${target.url} [${vp.name}]...`);
        await page.goto(target.url, { waitUntil: "domcontentloaded", timeout: 25000 });
        await page.waitForTimeout(1500);

        const outPath = path.join(OUT_DIR, `${target.name}_${vp.name}.png`);
        await page.screenshot({ path: outPath, fullPage: false, animations: "disabled" });
        console.log(`Saved screenshot: ${outPath}`);
      } catch (err) {
        console.error(`Failed ${target.name} [${vp.name}]:`, err.message);
      }
    }
    await context.close();
  }

  await browser.close();
  console.log("Phase 1 screenshots captured successfully!");
}

capture();
