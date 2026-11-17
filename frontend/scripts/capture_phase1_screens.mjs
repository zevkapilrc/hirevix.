import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const outDir = path.resolve("design/screens/phase1");
const artifactDir = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c";

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function capture() {
  console.log("Connecting browser to http://localhost:3000 for Phase 1 verification...");
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
  } catch (e) {
    console.log("Falling back to default chromium:", e.message);
    browser = await chromium.launch({ headless: true });
  }

  const results = [];

  // 1. Desktop 1440px with Mega-Menu Open
  {
    console.log("Capturing Navbar at 1440px with open Mega-Menu...");
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    // Hover on Resume to trigger Mega-Menu
    const resumePill = page.locator('header nav a[href="/resume"]').first();
    if (await resumePill.count() > 0) {
      await resumePill.hover();
      await page.waitForTimeout(700);
    }

    const filename = "phase1-navbar-1440px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 1440, height: 560 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "navbar-desktop-1440px", path: localPath });
    await context.close();
  }

  // 2. Laptop 1024px Default Navbar
  {
    console.log("Capturing Navbar at 1024px...");
    const context = await browser.newContext({
      viewport: { width: 1024, height: 768 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(1500);

    const filename = "phase1-navbar-1024px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 1024, height: 160 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "navbar-laptop-1024px", path: localPath });
    await context.close();
  }

  // 3. Tablet 768px Default Navbar
  {
    console.log("Capturing Navbar at 768px...");
    const context = await browser.newContext({
      viewport: { width: 768, height: 1024 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(1500);

    const filename = "phase1-navbar-768px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, clip: { x: 0, y: 0, width: 768, height: 160 } });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "navbar-tablet-768px", path: localPath });
    await context.close();
  }

  // 4. Mobile 360px with Drawer Open
  {
    console.log("Capturing Navbar Drawer at 360px...");
    const context = await browser.newContext({
      viewport: { width: 360, height: 780 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(1500);

    // Click hamburger button to open mobile menu
    const hamburger = page.locator('header button[aria-label="Toggle mobile navigation menu"]').first();
    if (await hamburger.count() > 0) {
      await hamburger.click();
      await page.waitForTimeout(500);

      // Expand first accordion (Resume)
      const resumeExpand = page.locator('header button[aria-label="Expand Resume section"]').first();
      if (await resumeExpand.count() > 0) {
        await resumeExpand.click();
        await page.waitForTimeout(400);
      }
    }

    const filename = "phase1-navbar-mobile-360px.png";
    const localPath = path.join(outDir, filename);
    await page.screenshot({ path: localPath, fullPage: false });

    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(localPath, path.join(artifactDir, filename));
    }
    results.push({ name: "navbar-mobile-360px", path: localPath });
    await context.close();
  }

  // 5. Desktop 1440px Footer
  {
    console.log("Capturing Footer at 1440px...");
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    const footer = page.locator("footer").first();
    if (await footer.count() > 0) {
      await footer.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const filename = "phase1-footer-1440px.png";
      const localPath = path.join(outDir, filename);
      await footer.screenshot({ path: localPath });

      if (fs.existsSync(artifactDir)) {
        fs.copyFileSync(localPath, path.join(artifactDir, filename));
      }
      results.push({ name: "footer-desktop-1440px", path: localPath });
    }
    await context.close();
  }

  // 6. Mobile 360px Footer
  {
    console.log("Capturing Footer at 360px...");
    const context = await browser.newContext({
      viewport: { width: 360, height: 780 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForTimeout(2000);

    const footer = page.locator("footer").first();
    if (await footer.count() > 0) {
      await footer.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const filename = "phase1-footer-360px.png";
      const localPath = path.join(outDir, filename);
      await footer.screenshot({ path: localPath });

      if (fs.existsSync(artifactDir)) {
        fs.copyFileSync(localPath, path.join(artifactDir, filename));
      }
      results.push({ name: "footer-mobile-360px", path: localPath });
    }
    await context.close();
  }

  await browser.close();
  console.log("Phase 1 screenshot capture complete!");
  console.log(JSON.stringify(results, null, 2));
}

capture().catch((err) => {
  console.error("Capture failed:", err);
  process.exit(1);
});
