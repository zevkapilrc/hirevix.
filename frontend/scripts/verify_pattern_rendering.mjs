import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/pattern_visibility_verified";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function verify() {
  console.log(`Checking pattern visibility on ${BASE_URL}...`);
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });

    // 1. Homepage Hero
    console.log("Loading Homepage...");
    await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1500);

    // Verify pattern element exists and is visible
    const patternInfo = await page.evaluate(() => {
      const el = document.querySelector(".bg-hero-trellis-pattern");
      if (!el) return null;
      const s = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return {
        exists: true,
        bg: s.backgroundImage,
        opacity: s.opacity,
        zIndex: s.zIndex,
        filter: s.filter,
        mixBlendMode: s.mixBlendMode,
        width: rect.width,
        height: rect.height,
        top: rect.top,
      };
    });

    console.log("Homepage Pattern Info:", patternInfo);

    await page.screenshot({
      path: path.join(OUT_DIR, "01-home-hero-pattern-visible.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("Captured: 01-home-hero-pattern-visible.png");

    // Close-up of the hero background texture
    const heroSection = page.locator("section").first();
    if (await heroSection.count() > 0) {
      await heroSection.screenshot({
        path: path.join(OUT_DIR, "02-home-hero-section-closeup.png"),
        animations: "disabled",
        timeout: 30000,
      });
      console.log("Captured: 02-home-hero-section-closeup.png");
    }

    // 2. Pricing Page
    console.log("Loading Pricing Page...");
    await page.goto(`${BASE_URL}/pricing`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(OUT_DIR, "03-pricing-hero-pattern-visible.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("Captured: 03-pricing-hero-pattern-visible.png");

    // 3. Contact Page
    console.log("Loading Contact Page...");
    await page.goto(`${BASE_URL}/contact`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(OUT_DIR, "04-contact-hero-pattern-visible.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("Captured: 04-contact-hero-pattern-visible.png");

    console.log("All pattern verification screenshots saved successfully!");
  } catch (err) {
    console.error("Verification error:", err);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

verify();
