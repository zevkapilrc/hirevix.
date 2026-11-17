import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const outDir = path.resolve("design/screens/phase0");
const artifactDir = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c";

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const viewports = [
  { name: "mobile", width: 360, height: 780 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "laptop", width: 1024, height: 768 },
  { name: "desktop", width: 1440, height: 900 },
];

async function capture() {
  console.log("Connecting browser to http://localhost:3000/design-system...");
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
  } catch (e) {
    console.log("Falling back to default chromium:", e.message);
    browser = await chromium.launch({ headless: true });
  }

  const results = [];

  for (const vp of viewports) {
    console.log(`Capturing /design-system at ${vp.name} (${vp.width}x${vp.height})...`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    try {
      await page.goto("http://localhost:3000/design-system", {
        waitUntil: "domcontentloaded",
        timeout: 20000,
      });
      await page.waitForTimeout(1500);

      const filename = `phase0-design-system-${vp.width}px.png`;
      const localPath = path.join(outDir, filename);
      await page.screenshot({ path: localPath, fullPage: false });

      // Copy to artifact directory for embedding in reports
      if (fs.existsSync(artifactDir)) {
        const artifactPath = path.join(artifactDir, filename);
        fs.copyFileSync(localPath, artifactPath);
      }

      console.log(`Saved screenshot: ${localPath}`);
      results.push({ name: vp.name, width: vp.width, height: vp.height, path: localPath });
    } catch (err) {
      console.error(`Error capturing ${vp.name}:`, err.message);
    } finally {
      await context.close();
    }
  }

  await browser.close();

  console.log("Phase 0 screenshot capture complete!");
  console.log(JSON.stringify(results, null, 2));
}

capture().catch((err) => {
  console.error("Capture failed:", err);
  process.exit(1);
});
