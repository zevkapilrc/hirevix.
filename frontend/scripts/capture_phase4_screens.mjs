import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const outDir = path.resolve("design/screens/phase4");
const artifactDir = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c";

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function capture() {
  console.log("Connecting browser to http://localhost:3000 for Phase 4 verification...");
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
  } catch (e) {
    console.log("Falling back to default chromium:", e.message);
    browser = await chromium.launch({ headless: true });
  }

  const results = [];

  // 1. Templates Hub (/templates) at 1440px
  {
    console.log("Capturing /templates at 1440px...");
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/templates", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    const filename = "phase4-templates-hub-1440px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 1440, height: 1100 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "templates-hub-1440px", path: localPath });
    await context.close();
  }

  // 2. Resume Templates Gallery (/templates/resume) at 1024px
  {
    console.log("Capturing /templates/resume at 1024px...");
    const context = await browser.newContext({
      viewport: { width: 1024, height: 768 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/templates/resume", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    const filename = "phase4-templates-resume-1024px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 1024, height: 1000 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "templates-resume-1024px", path: localPath });
    await context.close();
  }

  // 3. Cover Letter Templates (/templates/cover-letter) at 768px
  {
    console.log("Capturing /templates/cover-letter at 768px...");
    const context = await browser.newContext({
      viewport: { width: 768, height: 1024 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/templates/cover-letter", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(1500);

    const filename = "phase4-templates-coverletter-768px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 768, height: 1000 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "templates-coverletter-768px", path: localPath });
    await context.close();
  }

  // 4. Templates Mobile (/templates/resume) at 360px
  {
    console.log("Capturing /templates/resume at 360px...");
    const context = await browser.newContext({
      viewport: { width: 360, height: 780 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/templates/resume", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(1500);

    const filename = "phase4-templates-mobile-360px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 360, height: 950 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "templates-mobile-360px", path: localPath });
    await context.close();
  }

  await browser.close();
  console.log("Phase 4 screenshot capture completed successfully:", results);
}

capture().catch((err) => {
  console.error("Screenshot capture failed:", err);
  process.exit(1);
});

