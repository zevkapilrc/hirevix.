import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/hero_pattern_screenshots";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function capture() {
  console.log(`Launching Playwright to capture hero pattern screenshots from ${BASE_URL}...`);
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });

    // 1. Homepage Hero
    console.log("Navigating to Homepage...");
    await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(OUT_DIR, "hero-pattern-home-desktop.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("Captured: hero-pattern-home-desktop.png");

    // 2. Pricing Hero
    console.log("Navigating to Pricing...");
    await page.goto(`${BASE_URL}/pricing`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(OUT_DIR, "hero-pattern-pricing-desktop.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("Captured: hero-pattern-pricing-desktop.png");

    // 3. Contact Hero
    console.log("Navigating to Contact...");
    await page.goto(`${BASE_URL}/contact`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(OUT_DIR, "hero-pattern-contact-desktop.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("Captured: hero-pattern-contact-desktop.png");

    // 4. Resume Analyze Hero
    console.log("Navigating to Resume Analyze...");
    await page.goto(`${BASE_URL}/resume/analyze`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(OUT_DIR, "hero-pattern-analyze-desktop.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("Captured: hero-pattern-analyze-desktop.png");

    // 5. Mobile Home Hero (360px)
    console.log("Navigating to Mobile Home...");
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(OUT_DIR, "hero-pattern-home-mobile.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("Captured: hero-pattern-home-mobile.png");

    console.log("All hero pattern screenshots captured successfully!");
  } catch (err) {
    console.error("Capture error:", err);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

capture();
