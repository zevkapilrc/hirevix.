import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const OUT_DIR = path.resolve("reference-audit/phase7-screens");
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const VIEWPORTS = [
  { name: "desktop_1440", width: 1440, height: 900 },
  { name: "tablet_768", width: 768, height: 1024 },
  { name: "mobile_390", width: 390, height: 844 },
];

const TARGETS = [
  { name: "about", url: "http://localhost:3000/about" },
  { name: "terms", url: "http://localhost:3000/terms" },
  { name: "privacy", url: "http://localhost:3000/privacy" },
  { name: "refund", url: "http://localhost:3000/refund" },
  { name: "institution", url: "http://localhost:3000/institution" },
  { name: "offline", url: "http://localhost:3000/offline" },
  { name: "maintenance", url: "http://localhost:3000/maintenance" },
  { name: "admin_login", url: "http://localhost:3000/admin/login" },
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
        await page.goto(target.url, { waitUntil: "domcontentloaded", timeout: 60000 });
        await page.waitForTimeout(2000);

        const outPath = path.join(OUT_DIR, `${target.name}_${vp.name}.png`);
        await page.screenshot({ path: outPath, fullPage: false, timeout: 60000 });
        console.log(`Saved screenshot: ${outPath}`);
      } catch (err) {
        console.error(`Failed ${target.name} [${vp.name}]:`, err.message);
      }
    }
    await context.close();
  }

  await browser.close();
  console.log("Phase 7 screenshots captured successfully!");
}

capture().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
