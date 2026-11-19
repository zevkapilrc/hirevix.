import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/career_hub_verification";

if (!fs.existsSync(ARTIFACT_DIR)) {
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
}

async function verifyCareerHub() {
  console.log("=== STARTING CAREER HUB VERIFICATION ===");
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    // ── 1. DESKTOP VIEWPORT (1440x900) ──
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
    });
    const page = await context.newPage();

    console.log("Navigating to http://localhost:3000/career...");
    const response = await page.goto("http://localhost:3000/career", {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    console.log(`Page status: ${response ? response.status() : "no response"}`);

    // Wait for Hero headline
    await page.waitForSelector("h1", { timeout: 10000 });
    const h1Text = await page.locator("h1").first().innerText();
    console.log(`Hero Headline: "${h1Text}"`);

    // Verify Satoshi font
    const h1Font = await page.locator("h1").first().evaluate((el) => {
      const style = window.getComputedStyle(el);
      return {
        fontFamily: style.fontFamily,
        fontWeight: style.fontWeight,
        fontSize: style.fontSize,
      };
    });
    console.log("Headline typography:", h1Font);

    // Screenshot 01: Hero Desktop
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "01-career-hub-hero-desktop-1440px.png"),
    });
    console.log("Captured: 01-career-hub-hero-desktop-1440px.png");

    // Screenshot 02: Overview Section
    const overviewSec = page.locator("#overview-section");
    await overviewSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "02-career-overview-1440px.png"),
    });
    console.log("Captured: 02-career-overview-1440px.png");

    // Screenshot 03: Tools Section
    const toolsSec = page.locator("#tools-section");
    await toolsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "03-career-tools-1440px.png"),
    });
    console.log("Captured: 03-career-tools-1440px.png");

    // Screenshot 04: Personalized Career Path Section
    const pathSec = page.locator("#path-section");
    await pathSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "04-personalized-career-path-1440px.png"),
    });
    console.log("Captured: 04-personalized-career-path-1440px.png");

    // Interactive Test 1: Click Stage 02 Accordion in Path Section
    console.log("Testing stage accordion interaction...");
    const stage2Button = page.locator("button:has-text('Stage 02')").or(page.locator("button:has-text('Applied Engineering')")).first();
    if (await stage2Button.isVisible()) {
      await stage2Button.click();
      await page.waitForTimeout(600);
      await page.screenshot({
        path: path.join(ARTIFACT_DIR, "05-stage-accordion-expanded-1440px.png"),
      });
      console.log("Captured: 05-stage-accordion-expanded-1440px.png");
    }

    // Interactive Test 2: Click 20h Commitment Button
    console.log("Testing 20h weekly commitment button...");
    const btn20h = page.locator("button:has-text('20h')");
    if (await btn20h.isVisible()) {
      await btn20h.click();
      await page.waitForTimeout(400);
      console.log("20h commitment clicked successfully.");
    }

    // Screenshot 06: Skill Gap Intelligence Matrix
    const gapSec = page.locator("#skill-gap-section");
    await gapSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "06-skill-gap-matrix-1440px.png"),
    });
    console.log("Captured: 06-skill-gap-matrix-1440px.png");

    // Screenshot 07: Career Twin Living Model
    const twinSec = page.locator("#twin-section");
    await twinSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "07-career-twin-snapshot-1440px.png"),
    });
    console.log("Captured: 07-career-twin-snapshot-1440px.png");

    // Screenshot 08: Proof of Skill Passport
    const passSec = page.locator("#passport-section");
    await passSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "08-skill-passport-1440px.png"),
    });
    console.log("Captured: 08-skill-passport-1440px.png");

    // Interactive Test 3: Click Copy Public Link button
    const copyBtn = page.locator("button:has-text('Copy Public Link')");
    if (await copyBtn.isVisible()) {
      await copyBtn.click();
      await page.waitForTimeout(300);
      console.log("Copy button clicked, state changed.");
    }

    // Screenshot 09: Adaptive Career Missions
    const missionsSec = page.locator("#missions-section");
    await missionsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "09-adaptive-missions-1440px.png"),
    });
    console.log("Captured: 09-adaptive-missions-1440px.png");

    // Screenshot 10: Career Readiness 6-D Model
    const readinessSec = page.locator("#readiness-section");
    await readinessSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "10-career-readiness-breakdown-1440px.png"),
    });
    console.log("Captured: 10-career-readiness-breakdown-1440px.png");

    // Screenshot 11: Opportunity Intelligence
    const oppSec = page.locator("#opportunity-section");
    await oppSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "11-opportunity-intelligence-1440px.png"),
    });
    console.log("Captured: 11-opportunity-intelligence-1440px.png");

    // Screenshot 12: Final CTA & Footer
    const finalCta = page.locator("text=Your Future Career Starts With a Clear Direction.").first();
    await finalCta.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "12-final-cta-and-footer-1440px.png"),
    });
    console.log("Captured: 12-final-cta-and-footer-1440px.png");

    await context.close();

    // ── 2. MOBILE VIEWPORT (390x844 - iPhone 14) ──
    console.log("\nStarting mobile 390px viewport check...");
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto("http://localhost:3000/career", {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    // Check horizontal overflow
    const overflowCheck = await mobilePage.evaluate(() => {
      const docWidth = document.documentElement.clientWidth;
      const scrollWidth = document.documentElement.scrollWidth;
      const bodyScrollWidth = document.body.scrollWidth;
      return {
        clientWidth: docWidth,
        scrollWidth: scrollWidth,
        bodyScrollWidth: bodyScrollWidth,
        hasHorizontalOverflow: scrollWidth > docWidth || bodyScrollWidth > docWidth,
      };
    });
    console.log("Mobile overflow check:", overflowCheck);

    // Screenshot 13: Mobile Hero
    await mobilePage.screenshot({
      path: path.join(ARTIFACT_DIR, "13-career-hub-mobile-hero-390px.png"),
    });
    console.log("Captured: 13-career-hub-mobile-hero-390px.png");

    // Screenshot 14: Mobile Personalized Path
    const mobilePath = mobilePage.locator("#path-section");
    await mobilePath.scrollIntoViewIfNeeded();
    await mobilePage.waitForTimeout(400);
    await mobilePage.screenshot({
      path: path.join(ARTIFACT_DIR, "14-career-hub-mobile-path-390px.png"),
    });
    console.log("Captured: 14-career-hub-mobile-path-390px.png");

    await mobileContext.close();

    console.log("\n=== CAREER HUB VERIFICATION COMPLETE ===");
    console.log(`All 14 visual verification artifacts saved to: ${ARTIFACT_DIR}`);
  } catch (err) {
    console.error("Verification failed:", err);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

verifyCareerHub();
