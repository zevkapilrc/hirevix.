import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/pricing_verification";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function run() {
  console.log("Starting Pricing Container Verification...");
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });

    // ─────────────────────────────────────────────────────────────
    // 1. LANDING PAGE PRICING SECTION
    // ─────────────────────────────────────────────────────────────
    console.log("Navigating to Landing Page / #pricing...");
    await page.goto(`${BASE_URL}/#pricing`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(3000);

    await page.evaluate(() => {
      const el = document.getElementById("pricing");
      if (el) el.scrollIntoView();
    });
    await page.waitForTimeout(1500);

    const homePricingSection = page.locator("#pricing").first();

    // Verify presence of all 3 plans and texts
    const homeFreePlan = await homePricingSection.locator('text=01 — FREE').count();
    const homeProPlan = await homePricingSection.locator('text=02 — PRO').count();
    const homeMostPopular = await homePricingSection.locator('text=MOST POPULAR').count();
    const homeEnterprisePlan = await homePricingSection.locator('text=03 — ENTERPRISE').count();

    const homeFreePrice = await homePricingSection.locator('text=₹0').first().isVisible();
    const homeProPrice = await homePricingSection.locator('text=₹99').first().isVisible();
    const homeEntPrice = await homePricingSection.locator('text=₹149').first().isVisible();

    console.log("Landing Page Plan Checks:", {
      homeFreePlan: homeFreePlan > 0,
      homeProPlan: homeProPlan > 0,
      homeMostPopular: homeMostPopular > 0,
      homeEnterprisePlan: homeEnterprisePlan > 0,
      homeFreePrice,
      homeProPrice,
      homeEntPrice,
    });

    await homePricingSection.screenshot({
      path: path.join(OUT_DIR, "01-landing-pricing-desktop-1440px.png"),
      animations: "disabled",
    });
    console.log("✓ Saved: 01-landing-pricing-desktop-1440px.png");

    // ─────────────────────────────────────────────────────────────
    // 2. DEDICATED PRICING PAGE (/pricing)
    // ─────────────────────────────────────────────────────────────
    console.log("Navigating to Dedicated Pricing Page /pricing...");
    await page.goto(`${BASE_URL}/pricing`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(2000);

    const pricingMain = page.locator("main#main-content");

    const pricingFreePlan = await pricingMain.locator('text=01 — FREE').count();
    const pricingProPlan = await pricingMain.locator('text=02 — PRO').count();
    const pricingMostPopular = await pricingMain.locator('text=MOST POPULAR').count();
    const pricingEnterprisePlan = await pricingMain.locator('text=03 — ENTERPRISE').count();

    console.log("Pricing Page Plan Checks:", {
      pricingFreePlan: pricingFreePlan > 0,
      pricingProPlan: pricingProPlan > 0,
      pricingMostPopular: pricingMostPopular > 0,
      pricingEnterprisePlan: pricingEnterprisePlan > 0,
    });

    await page.screenshot({
      path: path.join(OUT_DIR, "02-pricing-page-grid-desktop-1440px.png"),
      clip: { x: 0, y: 150, width: 1440, height: 950 },
      animations: "disabled",
    });
    console.log("✓ Saved: 02-pricing-page-grid-desktop-1440px.png");

    // ─────────────────────────────────────────────────────────────
    // 3. MOBILE RESPONSIVENESS (390px)
    // ─────────────────────────────────────────────────────────────
    console.log("Testing Landing Page Mobile (390px)...");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/#pricing`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(2000);
    await page.evaluate(() => document.getElementById("pricing")?.scrollIntoView());
    await page.waitForTimeout(1000);

    const mobilePricing = page.locator("#pricing").first();
    await mobilePricing.screenshot({
      path: path.join(OUT_DIR, "03-landing-pricing-mobile-390px.png"),
      animations: "disabled",
    });
    console.log("✓ Saved: 03-landing-pricing-mobile-390px.png");

    console.log("All Pricing Verifications Completed Successfully!");
  } catch (err) {
    console.error("Verification failed:", err);
  } finally {
    await browser.close();
  }
}

run();
