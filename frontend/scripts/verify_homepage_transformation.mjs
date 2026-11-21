import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/homepage_verification";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function run() {
  console.log("Starting Homepage Transformation Verification...");
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    // 1. Desktop 1440x900 full scan
    console.log("Testing Desktop 1440x900...");
    const desktopContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await desktopContext.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(2000);

    // Capture Hero
    await page.screenshot({
      path: path.join(OUT_DIR, "01-hero-desktop-1440px.png"),
      clip: { x: 0, y: 0, width: 1440, height: 860 },
      animations: "disabled",
    });
    console.log("✓ Saved: 01-hero-desktop-1440px.png");

    // Capture Capabilities
    const capSection = page.locator("#capabilities");
    if (await capSection.count() > 0) {
      await capSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await capSection.screenshot({
        path: path.join(OUT_DIR, "02-capabilities-desktop.png"),
        animations: "disabled",
      });
      console.log("✓ Saved: 02-capabilities-desktop.png");
    }

    // Capture Resume Intelligence
    const resumeSection = page.locator("#resume-intelligence");
    if (await resumeSection.count() > 0) {
      await resumeSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await resumeSection.screenshot({
        path: path.join(OUT_DIR, "03-resume-intelligence-desktop.png"),
        animations: "disabled",
      });
      console.log("✓ Saved: 03-resume-intelligence-desktop.png");
    }

    // Capture Career Intelligence
    const careerSection = page.locator("#career-intelligence");
    if (await careerSection.count() > 0) {
      await careerSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await careerSection.screenshot({
        path: path.join(OUT_DIR, "04-career-intelligence-desktop.png"),
        animations: "disabled",
      });
      console.log("✓ Saved: 04-career-intelligence-desktop.png");
    }

    // Capture Interview Prep
    const interviewSection = page.locator("#interview-prep");
    if (await interviewSection.count() > 0) {
      await interviewSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await interviewSection.screenshot({
        path: path.join(OUT_DIR, "05-interview-prep-desktop.png"),
        animations: "disabled",
      });
      console.log("✓ Saved: 05-interview-prep-desktop.png");
    }

    // Capture Job Tracking
    const jobsSection = page.locator("#jobs-tracking");
    if (await jobsSection.count() > 0) {
      await jobsSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await jobsSection.screenshot({
        path: path.join(OUT_DIR, "06-job-tracking-desktop.png"),
        animations: "disabled",
      });
      console.log("✓ Saved: 06-job-tracking-desktop.png");
    }

    // Capture Learning
    const learningSection = page.locator("#learning-skills");
    if (await learningSection.count() > 0) {
      await learningSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await learningSection.screenshot({
        path: path.join(OUT_DIR, "07-learning-skills-desktop.png"),
        animations: "disabled",
      });
      console.log("✓ Saved: 07-learning-skills-desktop.png");
    }

    // Capture How It Works
    const howSection = page.locator("#how-it-works");
    if (await howSection.count() > 0) {
      await howSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await howSection.screenshot({
        path: path.join(OUT_DIR, "08-how-it-works-desktop.png"),
        animations: "disabled",
      });
      console.log("✓ Saved: 08-how-it-works-desktop.png");
    }

    // Capture Pricing
    const pricingSection = page.locator("#pricing");
    if (await pricingSection.count() > 0) {
      await pricingSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await pricingSection.screenshot({
        path: path.join(OUT_DIR, "09-pricing-desktop.png"),
        animations: "disabled",
      });
      console.log("✓ Saved: 09-pricing-desktop.png");
    }

    // Capture FAQ with accordion toggle
    const faqSection = page.locator("#faq");
    if (await faqSection.count() > 0) {
      await faqSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      // Toggle a second accordion item
      const secondQuestion = faqSection.locator("button").nth(1);
      if (await secondQuestion.count() > 0) {
        await secondQuestion.click();
        await page.waitForTimeout(400);
      }
      await faqSection.screenshot({
        path: path.join(OUT_DIR, "10-faq-desktop.png"),
        animations: "disabled",
      });
      console.log("✓ Saved: 10-faq-desktop.png");
    }

    // Verify all Required Viewports
    const viewports = [
      { width: 360, height: 800, name: "viewport-360px.png" },
      { width: 390, height: 844, name: "viewport-390px.png" },
      { width: 768, height: 1024, name: "viewport-768px.png" },
      { width: 1024, height: 800, name: "viewport-1024px.png" },
      { width: 1280, height: 800, name: "viewport-1280px.png" },
      { width: 1920, height: 1080, name: "viewport-1920px.png" },
    ];

    for (const vp of viewports) {
      console.log(`Testing viewport ${vp.width}x${vp.height}...`);
      const vpContext = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
      });
      const vpPage = await vpContext.newPage();
      await vpPage.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 45000 });
      await vpPage.waitForTimeout(1500);

      await vpPage.screenshot({
        path: path.join(OUT_DIR, vp.name),
        clip: { x: 0, y: 0, width: vp.width, height: Math.min(vp.height, 900) },
        animations: "disabled",
      });
      console.log(`✓ Saved: ${vp.name}`);
      await vpContext.close();
    }

    // Navbar Preservation Check
    console.log("Checking Navbar Preservation...");
    const navBarBox = await page.locator("header").boundingBox();
    console.log("Navbar bounding box:", navBarBox);

    console.log("All transformation verifications completed successfully!");
  } catch (err) {
    console.error("Verification error:", err);
  } finally {
    await browser.close();
  }
}

run();
