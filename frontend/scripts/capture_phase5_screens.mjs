import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const outDir = path.resolve("design/screens/phase5");
const artifactDir = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c";

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function capture() {
  console.log("Connecting browser to http://localhost:3000 for Phase 5 verification...");
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
  } catch (e) {
    console.log("Falling back to default chromium:", e.message);
    browser = await chromium.launch({ headless: true });
  }

  const results = [];

  // 1. Career Explorer (/career/explorer) at 1440px
  {
    console.log("Capturing /career/explorer at 1440px...");
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/career/explorer", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    const filename = "phase5-career-explorer-1440px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 1440, height: 1100 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "career-explorer-1440px", path: localPath });
    await context.close();
  }

  // 2. Career Roadmap (/career/roadmap) at 1024px
  {
    console.log("Capturing /career/roadmap at 1024px...");
    const context = await browser.newContext({
      viewport: { width: 1024, height: 768 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/career/roadmap", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    const filename = "phase5-career-roadmap-1024px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 1024, height: 1000 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "career-roadmap-1024px", path: localPath });
    await context.close();
  }

  // 3. Career Twin (/career/twin) at 768px
  {
    console.log("Capturing /career/twin at 768px...");
    const context = await browser.newContext({
      viewport: { width: 768, height: 1024 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/career/twin", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    const filename = "phase5-career-twin-768px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 768, height: 1000 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "career-twin-768px", path: localPath });
    await context.close();
  }

  // 4. Adaptive Missions (/career/missions) at 360px
  {
    console.log("Capturing /career/missions at 360px...");
    const context = await browser.newContext({
      viewport: { width: 360, height: 780 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/career/missions", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    const filename = "phase5-career-missions-360px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 360, height: 950 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "career-missions-360px", path: localPath });
    await context.close();
  }

  await browser.close();
  console.log("Phase 5 screenshot capture completed successfully:", results);
}

capture().catch((err) => {
  console.error("Screenshot capture failed:", err);
  process.exit(1);
});

