import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/black_pattern_main_hero";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function capture() {
  console.log(`Capturing Main Hero with Black Pattern Overlay on ${BASE_URL}...`);
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });

    console.log("Navigating to Homepage...");
    await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1500);

    // 1. Full Desktop Hero Viewport (1440 x 900)
    await page.screenshot({
      path: path.join(OUT_DIR, "01-main-hero-black-pattern-desktop.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("Captured: 01-main-hero-black-pattern-desktop.png");

    // 2. Focused Hero Section element screenshot
    const heroSection = page.locator("section").first();
    if (await heroSection.count() > 0) {
      await heroSection.screenshot({
        path: path.join(OUT_DIR, "02-main-hero-black-pattern-closeup.png"),
        animations: "disabled",
        timeout: 30000,
      });
      console.log("Captured: 02-main-hero-black-pattern-closeup.png");
    }

    // 3. Mobile Viewport (360 x 780)
    console.log("Navigating to Mobile...");
    await page.setViewportSize({ width: 360, height: 780 });
    await page.waitForTimeout(800);
    await page.screenshot({
      path: path.join(OUT_DIR, "03-main-hero-black-pattern-mobile.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("Captured: 03-main-hero-black-pattern-mobile.png");

    console.log("All main hero black pattern screenshots saved successfully!");
  } catch (err) {
    console.error("Capture error:", err);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

capture();
