import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUTPUT_DIR = path.resolve("./design/screens");
const ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c";

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const ROUTES = [
  { id: "home", path: "/" },
  { id: "analyze", path: "/resume/analyze" },
  { id: "jobs-tracker", path: "/jobs/tracker" },
  { id: "dashboard", path: "/dashboard" },
  { id: "pricing", path: "/pricing" }
];

const BREAKPOINTS = [
  { name: "360px", width: 360, height: 800 },
  { name: "768px", width: 768, height: 1024 },
  { name: "1024px", width: 1024, height: 900 },
  { name: "1440px", width: 1440, height: 900 }
];

async function run() {
  console.log("=== HIREVIX EVIDENCE VERIFICATION & SCREENSHOT HARVESTER ===");
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  
  const overflowResults = [];
  const screenshotManifest = [];

  for (const route of ROUTES) {
    console.log(`\nTesting Route: ${route.id} (${route.path})`);
    for (const bp of BREAKPOINTS) {
      const page = await browser.newPage({
        viewport: { width: bp.width, height: bp.height },
        deviceScaleFactor: 1
      });

      try {
        await page.goto(`${BASE_URL}${route.path}`, { waitUntil: "domcontentloaded", timeout: 60000 });
      } catch (err) {
        console.error(`Failed to load ${route.path} at ${bp.name}:`, err.message);
      }
      await page.waitForTimeout(1000);

      // Check horizontal overflow if 360px
      if (bp.width === 360) {
        const metrics = await page.evaluate(() => {
          const doc = document.documentElement;
          const body = document.body;
          const scrollWidth = Math.max(doc.scrollWidth, body ? body.scrollWidth : 0);
          const clientWidth = doc.clientWidth;
          const innerWidth = window.innerWidth;
          return {
            scrollWidth,
            clientWidth,
            innerWidth,
            hasOverflow: scrollWidth > innerWidth
          };
        });

        overflowResults.push({
          route: route.id,
          path: route.path,
          ...metrics
        });
        console.log(`  [360px Overflow Check] scrollWidth=${metrics.scrollWidth}px, innerWidth=${metrics.innerWidth}px, hasOverflow=${metrics.hasOverflow}`);
      }

      // Screenshot capture
      const fileName = `hirevix-${route.id}-${bp.name}.png`;
      const localPath = path.join(OUTPUT_DIR, fileName);
      await page.screenshot({ path: localPath, fullPage: false });

      // Also copy to artifacts directory
      const artifactPath = path.join(ARTIFACT_DIR, fileName);
      try {
        fs.copyFileSync(localPath, artifactPath);
      } catch (err) {
        // ignore if artifact dir write error
      }

      screenshotManifest.push({
        route: route.id,
        breakpoint: bp.name,
        file: fileName,
        path: localPath
      });
      console.log(`  Saved screenshot: ${fileName}`);

      await page.close();
    }
  }

  await browser.close();

  console.log("\n=== 360PX OVERFLOW SUMMARY ===");
  console.table(overflowResults);

  fs.writeFileSync("overflow_results.json", JSON.stringify(overflowResults, null, 2), "utf8");
  fs.writeFileSync("screenshot_manifest.json", JSON.stringify(screenshotManifest, null, 2), "utf8");
  console.log("Proof successfully saved to overflow_results.json and screenshot_manifest.json");
}

run().catch(err => {
  console.error("Verification failed:", err);
  process.exit(1);
});
