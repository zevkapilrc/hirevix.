import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const outDir = path.resolve("design/screens/phase3");
const artifactDir = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c";

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function capture() {
  console.log("Connecting browser to http://localhost:3000 for Phase 3 verification...");
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
  } catch (e) {
    console.log("Falling back to default chromium:", e.message);
    browser = await chromium.launch({ headless: true });
  }

  const results = [];

  // 1. Resume Hub (/resume) at 1440px
  {
    console.log("Capturing /resume at 1440px...");
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/resume", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    const filename = "phase3-resume-hub-1440px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 1440, height: 1100 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "resume-hub-1440px", path: localPath });
    await context.close();
  }

  // 2. Resume Analyzer (/resume/analyzer) at 1024px
  {
    console.log("Capturing /resume/analyzer at 1024px...");
    const context = await browser.newContext({
      viewport: { width: 1024, height: 768 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/resume/analyzer", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(1500);

    const filename = "phase3-resume-analyzer-1024px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 1024, height: 900 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "resume-analyzer-1024px", path: localPath });
    await context.close();
  }

  // 3. My Resumes (/resume/my-resumes) at 768px
  {
    console.log("Capturing /resume/my-resumes at 768px...");
    const context = await browser.newContext({
      viewport: { width: 768, height: 1024 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/resume/my-resumes", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(1500);

    const filename = "phase3-my-resumes-768px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 768, height: 1000 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "my-resumes-768px", path: localPath });
    await context.close();
  }

  // 4. Resume Builder Mobile (/resume/builder) at 360px
  {
    console.log("Capturing /resume/builder at 360px...");
    const context = await browser.newContext({
      viewport: { width: 360, height: 780 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/resume/builder", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    const filename = "phase3-resume-builder-360px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 360, height: 900 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "resume-builder-360px", path: localPath });
    await context.close();
  }

  await browser.close();
  console.log("Phase 3 screenshot capture completed successfully:", results);
}

capture().catch((err) => {
  console.error("Screenshot capture failed:", err);
  process.exit(1);
});

