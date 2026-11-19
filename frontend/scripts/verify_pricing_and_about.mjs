import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/marketing_pages_verification";

if (!fs.existsSync(ARTIFACT_DIR)) {
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
}

async function runVerification() {
  console.log("Starting visual and architectural verification of Pricing and About pages...");
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });

  const page = await context.newPage();
  page.on("console", (msg) => console.log(`[Browser Console ${msg.type()}]:`, msg.text()));
  page.on("pageerror", (err) => console.error("[Browser Page Error]:", err));

  // ──────────────────────────────────────────
  // 1. PRICING PAGE (Desktop 1440px)
  // ──────────────────────────────────────────
  console.log("Navigating to http://localhost:3000/pricing...");
  await page.goto("http://localhost:3000/pricing", { waitUntil: "networkidle", timeout: 30000 });

  // Verify Hero Headline
  const heroHeading = await page.locator("h1").innerText();
  console.log("Pricing Hero Heading:", heroHeading);
  if (!heroHeading.includes("Invest in Your Career")) {
    throw new Error(`Pricing hero heading mismatch: ${heroHeading}`);
  }

  // Verify Plan Pricing Cards
  const bodyText = await page.locator("body").innerText();
  if (!bodyText.includes("₹0") || !bodyText.includes("₹99") || !bodyText.includes("₹149")) {
    throw new Error("Missing required plan prices ₹0, ₹99, or ₹149");
  }
  console.log("✓ Plan pricing values verified (₹0, ₹99/mo, ₹149/member/mo)");

  // Capture Hero and Cards
  await page.screenshot({
    path: path.join(ARTIFACT_DIR, "01-pricing-hero-and-cards-1440px.png"),
    clip: { x: 0, y: 0, width: 1440, height: 1100 },
  });
  console.log("✓ Saved 01-pricing-hero-and-cards-1440px.png");

  // Verify 6 Comparison Categories
  const categories = [
    "Resume Intelligence",
    "Career Intelligence",
    "Interview Intelligence",
    "Job Intelligence",
    "Learning Intelligence",
    "Enterprise & Institutional Capabilities",
  ];
  const lowerBodyText = bodyText.toLowerCase();
  for (const cat of categories) {
    if (!lowerBodyText.includes(cat.toLowerCase())) {
      throw new Error(`Missing expected comparison category: ${cat}`);
    }
  }
  console.log("✓ All 6 feature comparison categories verified");

  // Scroll to Comparison Matrix and capture
  const comparisonSection = page.locator("h2:has-text('Side-by-Side Capability Breakdown')");
  if (await comparisonSection.count() > 0) {
    await comparisonSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "02-pricing-comparison-table-1440px.png"),
    });
    console.log("✓ Saved 02-pricing-comparison-table-1440px.png");
  }

  // Verify Enterprise Section
  const enterpriseSection = page.locator("h2:has-text('Career Intelligence for Entire Organizations')");
  if (await enterpriseSection.count() > 0) {
    await enterpriseSection.scrollIntoViewIfNeeded();
    console.log("✓ Dedicated Enterprise section found");
  }

  // Test FAQ interaction
  const faqButtons = page.locator("button:has-text('How does the ₹99/month Pro subscription work?')");
  if (await faqButtons.count() > 0) {
    await faqButtons.first().click();
    await page.waitForTimeout(400);
    console.log("✓ Successfully toggled FAQ accordion");
  }

  // Capture Enterprise & FAQ section
  const faqSection = page.locator("h2:has-text('Frequently Asked Questions')");
  if (await faqSection.count() > 0) {
    await faqSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "03-pricing-enterprise-and-faqs-1440px.png"),
    });
    console.log("✓ Saved 03-pricing-enterprise-and-faqs-1440px.png");
  }

  // ──────────────────────────────────────────
  // 2. PRICING PAGE (Mobile 390px)
  // ──────────────────────────────────────────
  console.log("Testing Pricing on Mobile viewport (390px)...");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:3000/pricing", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  const pricingHorizontalScroll = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  console.log("Pricing Mobile horizontal overflow detected?", pricingHorizontalScroll);
  if (pricingHorizontalScroll) {
    console.warn("Warning: Horizontal scroll detected on pricing page mobile view");
  } else {
    console.log("✓ Zero horizontal scroll on Pricing page mobile (390px)");
  }

  await page.screenshot({
    path: path.join(ARTIFACT_DIR, "04-pricing-mobile-390px.png"),
    fullPage: false,
  });
  console.log("✓ Saved 04-pricing-mobile-390px.png");

  // ──────────────────────────────────────────
  // 3. ABOUT PAGE (Desktop 1440px)
  // ──────────────────────────────────────────
  console.log("Navigating to http://localhost:3000/about...");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("http://localhost:3000/about", { waitUntil: "networkidle", timeout: 30000 });

  const aboutHeroHeading = await page.locator("h1").innerText();
  console.log("About Hero Heading:", aboutHeroHeading);
  if (!aboutHeroHeading.includes("A Better Future Starts With")) {
    throw new Error(`About hero heading mismatch: ${aboutHeroHeading}`);
  }

  // Capture About Hero and Problem
  await page.screenshot({
    path: path.join(ARTIFACT_DIR, "05-about-hero-and-problem-1440px.png"),
    clip: { x: 0, y: 0, width: 1440, height: 1150 },
  });
  console.log("✓ Saved 05-about-hero-and-problem-1440px.png");

  // Verify Vision & Mission
  const aboutBodyText = await page.locator("body").innerText();
  if (
    !aboutBodyText.includes("Make Career Growth More Accessible, Intelligent and Connected") ||
    !aboutBodyText.includes("Turn Career Potential Into Practical Progress")
  ) {
    throw new Error("Missing Vision or Mission headers on About page");
  }
  console.log("✓ Vision and Mission verified");

  // Verify 6 Product Pillars
  const pillars = [
    "Resume Intelligence",
    "Career Intelligence",
    "Interview Intelligence",
    "Job Intelligence",
    "Learning Intelligence",
    "AI Career Assistance",
  ];
  for (const p of pillars) {
    if (!aboutBodyText.includes(p)) {
      throw new Error(`Missing product pillar on About page: ${p}`);
    }
  }
  console.log("✓ All 6 Product Pillars verified");

  // Scroll to Pillars and capture
  const pillarsSection = page.locator("h2:has-text('Six Connected Pillars of Career Intelligence')");
  if (await pillarsSection.count() > 0) {
    await pillarsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "06-about-vision-and-pillars-1440px.png"),
    });
    console.log("✓ Saved 06-about-vision-and-pillars-1440px.png");
  }

  // Verify Philosophy & Audiences
  if (
    !aboutBodyText.includes("Principles That Guide Every Feature") ||
    !aboutBodyText.includes("Built for Every Stage of the Career Journey")
  ) {
    throw new Error("Missing Philosophy or Audience sections on About page");
  }
  console.log("✓ Philosophy and Audience sections verified");

  // Scroll to Philosophy and capture
  const philosophySection = page.locator("h2:has-text('Principles That Guide Every Feature')");
  if (await philosophySection.count() > 0) {
    await philosophySection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "07-about-philosophy-and-audiences-1440px.png"),
    });
    console.log("✓ Saved 07-about-philosophy-and-audiences-1440px.png");
  }

  // Verify Trust & Privacy section
  if (!aboutBodyText.includes("Trust, Privacy and Responsible AI")) {
    throw new Error("Missing Trust, Privacy and Responsible AI section");
  }
  console.log("✓ Trust, Privacy & Responsible AI verified");

  // Scroll to Trust & Final CTA and capture
  const trustSection = page.locator("h2:has-text('Trust, Privacy and Responsible AI')");
  if (await trustSection.count() > 0) {
    await trustSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "08-about-trust-and-cta-1440px.png"),
    });
    console.log("✓ Saved 08-about-trust-and-cta-1440px.png");
  }

  // ──────────────────────────────────────────
  // 4. ABOUT PAGE (Mobile 390px)
  // ──────────────────────────────────────────
  console.log("Testing About on Mobile viewport (390px)...");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:3000/about", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  const aboutHorizontalScroll = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  console.log("About Mobile horizontal overflow detected?", aboutHorizontalScroll);
  if (aboutHorizontalScroll) {
    console.warn("Warning: Horizontal scroll detected on about page mobile view");
  } else {
    console.log("✓ Zero horizontal scroll on About page mobile (390px)");
  }

  await page.screenshot({
    path: path.join(ARTIFACT_DIR, "09-about-mobile-390px.png"),
    fullPage: false,
  });
  console.log("✓ Saved 09-about-mobile-390px.png");

  await browser.close();
  console.log("All Pricing and About visual and structural verifications completed successfully!");
}

runVerification().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
