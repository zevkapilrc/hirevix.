import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/homepage_luxury_screenshots";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function capture() {
  console.log(`Launching Playwright to capture luxury homepage from ${BASE_URL}...`);
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    // 1. Desktop Viewport (1440px)
    {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();
      await page.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForTimeout(1500);

      // Hero Viewport
      await page.screenshot({
        path: path.join(OUT_DIR, "01-home-hero-desktop-1440.png"),
        fullPage: false,
        timeout: 60000,
      });
      console.log("Captured: 01-home-hero-desktop-1440.png");

      // Scroll to Next Best Action
      await page.evaluate(() => window.scrollBy(0, 850));
      await page.waitForTimeout(800);
      await page.screenshot({
        path: path.join(OUT_DIR, "02-next-best-action-desktop.png"),
        fullPage: false,
        timeout: 60000,
      });
      console.log("Captured: 02-next-best-action-desktop.png");

      // Scroll to Feature Bento
      const bentoSection = page.locator("#features");
      if (await bentoSection.count() > 0) {
        await bentoSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(800);
        await page.screenshot({
          path: path.join(OUT_DIR, "03-feature-bento-desktop.png"),
          fullPage: false,
          timeout: 60000,
        });
        console.log("Captured: 03-feature-bento-desktop.png");
      }

      // Scroll to Recruiter Skim Demo
      const skimSection = page.locator("#recruiter-skim-demo");
      if (await skimSection.count() > 0) {
        await skimSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(800);
        await skimSection.screenshot({
          path: path.join(OUT_DIR, "04-recruiter-skim-demo-desktop.png"),
          fullPage: false,
          timeout: 60000,
        });
        console.log("Captured: 04-recruiter-skim-demo-desktop.png");
      }

      // Scroll to JD Demo
      const jdSection = page.locator("#jd-interactive-demo");
      if (await jdSection.count() > 0) {
        await jdSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(800);
        await jdSection.screenshot({
          path: path.join(OUT_DIR, "05-jd-interactive-demo-desktop.png"),
          fullPage: false,
          timeout: 60000,
        });
        console.log("Captured: 05-jd-interactive-demo-desktop.png");
      }

      // Scroll to Pricing & Final CTA
      const pricingSection = page.locator("#pricing");
      if (await pricingSection.count() > 0) {
        await pricingSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(800);
        await page.screenshot({
          path: path.join(OUT_DIR, "06-pricing-desktop.png"),
          fullPage: false,
          timeout: 60000,
        });
        console.log("Captured: 06-pricing-desktop.png");
      }

      await context.close();
    }

    // 2. Mobile Viewport (360px)
    {
      const context = await browser.newContext({
        viewport: { width: 360, height: 780 },
        deviceScaleFactor: 1,
        isMobile: true,
      });
      const page = await context.newPage();
      await page.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForTimeout(1500);

      // Mobile Hero Viewport
      await page.screenshot({
        path: path.join(OUT_DIR, "07-home-hero-mobile-360.png"),
        fullPage: false,
        timeout: 60000,
      });
      console.log("Captured: 07-home-hero-mobile-360.png");

      // Mobile Next Best Action
      await page.evaluate(() => window.scrollBy(0, 800));
      await page.waitForTimeout(800);
      await page.screenshot({
        path: path.join(OUT_DIR, "08-next-best-action-mobile-360.png"),
        fullPage: false,
        timeout: 60000,
      });
      console.log("Captured: 08-next-best-action-mobile-360.png");

      await context.close();
    }

    console.log("All luxury screenshots captured successfully!");
  } catch (err) {
    console.error("Capture error:", err);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

capture();
