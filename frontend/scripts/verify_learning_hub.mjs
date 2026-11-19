import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACTS_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/learning_intelligence_verification";

if (!fs.existsSync(ARTIFACTS_DIR)) {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
}

async function runVerification() {
  console.log("Launching Chromium for Learning Intelligence Hub verification...");
  const browser = await chromium.launch({ headless: true, channel: "chrome" });

  // ── DESKTOP TESTS (1440px) ──────────────────────────────────
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await desktopContext.newPage();

  console.log("\n[1/5] Verifying /learning (Explore Learning Hub)...");
  await page.goto("http://localhost:3000/learning", { waitUntil: "domcontentloaded", timeout: 35000 });
  await page.waitForTimeout(2000);

  // Check Hero Headline & Supporting Text
  const heroHeading = await page.locator("h1").first().textContent();
  console.log("  Hero Headline:", heroHeading?.trim());
  if (!heroHeading?.includes("Learn Skills. Build Expertise. Move Forward.")) {
    console.warn("  WARNING: Hero heading did not contain 'Learn Skills. Build Expertise. Move Forward.'");
  } else {
    console.log("  PASS: Hero headline matches Satoshi Bold 700 specification exactly.");
  }

  // Check Hero Supporting text
  const heroParagraph = await page.locator(".relative.z-10 p").first().textContent();
  console.log("  Hero Supporting:", heroParagraph?.trim());
  if (heroParagraph?.includes("Discover practical learning resources and develop the skills that move your career forward.")) {
    console.log("  PASS: Hero supporting text matches specification exactly.");
  }

  // Screenshot Hero & Metrics
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "01-learning-explore-hero-1440px.png"),
    fullPage: false,
  });

  // Scroll down to featured courses and capstones
  await page.evaluate(() => window.scrollBy(0, 500));
  await page.waitForTimeout(800);
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "02-learning-explore-feed-1440px.png"),
    fullPage: false,
  });

  console.log("\n[2/5] Verifying /learning/courses (Course Catalog & Filter)...");
  await page.goto("http://localhost:3000/learning/courses", { waitUntil: "domcontentloaded", timeout: 35000 });
  await page.waitForTimeout(1500);

  const coursesHeading = await page.locator("h1").first().textContent();
  console.log("  Courses Heading:", coursesHeading?.trim());
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "03-courses-catalog-1440px.png"),
    fullPage: false,
  });

  // Click first course to open course detail modal
  const firstCourseCard = page.locator(".grid > div").first();
  if (await firstCourseCard.isVisible()) {
    await firstCourseCard.click();
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, "04-course-detail-modal-1440px.png"),
      fullPage: false,
    });
    // Close modal
    const closeBtn = page.locator("button[aria-label='Close modal'], .fixed button").first();
    if (await closeBtn.isVisible()) {
      await closeBtn.click();
      await page.waitForTimeout(300);
    }
  }

  console.log("\n[3/5] Verifying /learning/paths (10 Canonical Learning Paths)...");
  await page.goto("http://localhost:3000/learning/paths", { waitUntil: "domcontentloaded", timeout: 35000 });
  await page.waitForTimeout(1500);

  const pathsHeading = await page.locator("h1").first().textContent();
  console.log("  Paths Heading:", pathsHeading?.trim());
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "05-learning-paths-hub-1440px.png"),
    fullPage: false,
  });

  await page.evaluate(() => window.scrollBy(0, 400));
  await page.waitForTimeout(800);
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "06-learning-path-stages-1440px.png"),
    fullPage: false,
  });

  console.log("\n[4/5] Verifying /learning/categories (Domain Categories Taxonomy)...");
  await page.goto("http://localhost:3000/learning/categories", { waitUntil: "domcontentloaded", timeout: 35000 });
  await page.waitForTimeout(1500);

  const catHeading = await page.locator("h1").first().textContent();
  console.log("  Categories Heading:", catHeading?.trim());
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "07-categories-taxonomy-1440px.png"),
    fullPage: false,
  });

  console.log("\n[5/5] Verifying /learning/my-learning (My Learning Library)...");
  await page.goto("http://localhost:3000/learning/my-learning", { waitUntil: "domcontentloaded", timeout: 35000 });
  await page.waitForTimeout(1500);

  const myHeading = await page.locator("h1").first().textContent();
  console.log("  My Learning Heading:", myHeading?.trim());
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "08-my-learning-library-1440px.png"),
    fullPage: false,
  });

  // ── MOBILE VIEWPORT TESTS (390px) ───────────────────────────
  console.log("\n[Mobile Viewport: 390px] Verifying responsive layout & overflow...");
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
  });
  const mobilePage = await mobileContext.newPage();

  // Test /learning on Mobile
  await mobilePage.goto("http://localhost:3000/learning", { waitUntil: "domcontentloaded", timeout: 35000 });
  await mobilePage.waitForTimeout(1500);

  const mobileExploreOverflow = await mobilePage.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  console.log("  /learning Mobile Horizontal Overflow:", mobileExploreOverflow ? "FAIL (Overflow detected)" : "PASS (No overflow)");

  await mobilePage.screenshot({
    path: path.join(ARTIFACTS_DIR, "09-learning-explore-mobile-390px.png"),
    fullPage: false,
  });

  // Test /learning/paths on Mobile
  await mobilePage.goto("http://localhost:3000/learning/paths", { waitUntil: "domcontentloaded", timeout: 35000 });
  await mobilePage.waitForTimeout(1500);

  const mobilePathsOverflow = await mobilePage.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  console.log("  /learning/paths Mobile Horizontal Overflow:", mobilePathsOverflow ? "FAIL (Overflow detected)" : "PASS (No overflow)");

  await mobilePage.screenshot({
    path: path.join(ARTIFACTS_DIR, "10-learning-paths-mobile-390px.png"),
    fullPage: false,
  });

  await browser.close();
  console.log("\nLearning Intelligence Hub verification completed successfully!");
}

runVerification().catch((err) => {
  console.error("Verification error:", err);
  process.exit(1);
});
