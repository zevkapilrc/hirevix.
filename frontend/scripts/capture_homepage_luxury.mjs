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
      await page.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.waitForTimeout(1500);

      // 01. Hero Viewport
      await page.screenshot({
        path: path.join(OUT_DIR, "01-home-hero-desktop-1440.png"),
        fullPage: false,
        animations: "disabled",
        timeout: 15000,
      });
      console.log("Captured: 01-home-hero-desktop-1440.png");

      // 02. Problem Strip
      const problemSection = page.locator("#problem-strip");
      if (await problemSection.count() > 0) {
        await problemSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await problemSection.screenshot({
          path: path.join(OUT_DIR, "02-problem-strip-desktop.png"),
          animations: "disabled",
          timeout: 15000,
        });
        console.log("Captured: 02-problem-strip-desktop.png");
      }

      // 03. Next Best Action
      const nbaSection = page.locator("#next-best-action");
      if (await nbaSection.count() > 0) {
        await nbaSection.scrollIntoViewIfNeeded();
      } else {
        await page.evaluate(() => window.scrollBy(0, 800));
      }
      await page.waitForTimeout(500);
      await page.screenshot({
        path: path.join(OUT_DIR, "03-next-best-action-desktop.png"),
        animations: "disabled",
        timeout: 15000,
      });
      console.log("Captured: 03-next-best-action-desktop.png");

      // 04. Feature Bento
      const bentoSection = page.locator("#features");
      if (await bentoSection.count() > 0) {
        await bentoSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await page.screenshot({
          path: path.join(OUT_DIR, "04-feature-bento-desktop.png"),
          animations: "disabled",
          timeout: 15000,
        });
        console.log("Captured: 04-feature-bento-desktop.png");
      }

      // 05. Recruiter Skim Demo
      const skimSection = page.locator("#recruiter-skim-demo");
      if (await skimSection.count() > 0) {
        await skimSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await skimSection.screenshot({
          path: path.join(OUT_DIR, "05-recruiter-skim-demo-desktop.png"),
          animations: "disabled",
          timeout: 15000,
        });
        console.log("Captured: 05-recruiter-skim-demo-desktop.png");
      }

      // 06. JD Demo
      const jdSection = page.locator("#jd-interactive-demo");
      if (await jdSection.count() > 0) {
        await jdSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await jdSection.screenshot({
          path: path.join(OUT_DIR, "06-jd-interactive-demo-desktop.png"),
          animations: "disabled",
          timeout: 15000,
        });
        console.log("Captured: 06-jd-interactive-demo-desktop.png");
      }

      // 07. Who We Serve
      const whoSection = page.locator("#who-we-serve");
      if (await whoSection.count() > 0) {
        await whoSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await whoSection.screenshot({
          path: path.join(OUT_DIR, "07-who-we-serve-desktop.png"),
          animations: "disabled",
          timeout: 15000,
        });
        console.log("Captured: 07-who-we-serve-desktop.png");
      }

      // 08. Pricing & Final CTA
      const pricingSection = page.locator("#pricing");
      if (await pricingSection.count() > 0) {
        await pricingSection.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await page.screenshot({
          path: path.join(OUT_DIR, "08-pricing-desktop.png"),
          animations: "disabled",
          timeout: 15000,
        });
        console.log("Captured: 08-pricing-desktop.png");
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
      await page.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.waitForTimeout(1500);

      // 09. Mobile Hero Viewport
      await page.screenshot({
        path: path.join(OUT_DIR, "09-home-hero-mobile-360.png"),
        fullPage: false,
        animations: "disabled",
        timeout: 15000,
      });
      console.log("Captured: 09-home-hero-mobile-360.png");

      // 10. Mobile Problem Strip
      const problemSectionMobile = page.locator("#problem-strip");
      if (await problemSectionMobile.count() > 0) {
        await problemSectionMobile.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await problemSectionMobile.screenshot({
          path: path.join(OUT_DIR, "10-problem-strip-mobile-360.png"),
          animations: "disabled",
          timeout: 15000,
        });
        console.log("Captured: 10-problem-strip-mobile-360.png");
      }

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
