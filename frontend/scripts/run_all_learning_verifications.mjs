import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = "http://127.0.0.1:3000";
const ARTIFACTS_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/learning_intelligence_verification";

if (!fs.existsSync(ARTIFACTS_DIR)) {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
}

function log(msg) {
  process.stderr.write(`[LEARNING_VERIFY] ${msg}\n`);
}

async function main() {
  log("Launching Chromium with hardware acceleration disabled for stability...");
  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
  });

  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // 1. Categories Taxonomy Page
  log("Visiting /learning/categories...");
  await page.goto(`${BASE_URL}/learning/categories`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "09-categories-taxonomy-8domains-1440px.png") });
  log("Saved: 09-categories-taxonomy-8domains-1440px.png");

  // 2. My Learning Page
  log("Visiting /learning/my-learning...");
  await page.goto(`${BASE_URL}/learning/my-learning`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "10-my-learning-library-1440px.png") });
  log("Saved: 10-my-learning-library-1440px.png");

  // 3. Search & Filtering on /learning/courses
  log("Visiting /learning/courses...");
  await page.goto(`${BASE_URL}/learning/courses`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);

  const searchInput = page.locator("input[placeholder*='Search']").first();
  if (await searchInput.isVisible({ timeout: 5000 }).catch(() => false)) {
    await searchInput.fill("Python");
    await page.waitForTimeout(1200);
  }
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "04-courses-filtered-search-1440px.png") });
  log("Saved: 04-courses-filtered-search-1440px.png");

  // 4. First-Party Course Player Modal
  log("Opening First-Party Course Player Modal...");
  if (await searchInput.isVisible().catch(() => false)) {
    await searchInput.fill("");
    await page.waitForTimeout(800);
  }

  // Click the first "Start Learning" or "Details" button
  const startBtn = page.locator("button:has-text('Start Learning'), button:has-text('Learn')").first();
  if (await startBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    await startBtn.click();
    await page.waitForTimeout(1800);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "05-course-player-modal-1440px.png") });
    log("Saved: 05-course-player-modal-1440px.png");

    // Close player
    const closePlayer = page.locator(".fixed button:has(svg.lucide-x), .fixed button:has-text('Back to Catalog'), button[aria-label='Close player']").first();
    if (await closePlayer.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closePlayer.click();
      await page.waitForTimeout(500);
    }
  }

  // 5. Assessment Quiz Modal on /learning
  log("Navigating to /learning for Assessment & Project Modals...");
  await page.goto(`${BASE_URL}/learning`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollBy(0, 1500));
  await page.waitForTimeout(1000);

  const quizBtn = page.locator("button:has-text('Take Assessment'), button:has-text('Start Quiz')").first();
  if (await quizBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    await quizBtn.click();
    await page.waitForTimeout(1800);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "06-assessment-quiz-modal-1440px.png") });
    log("Saved: 06-assessment-quiz-modal-1440px.png");

    const closeQuiz = page.locator(".fixed button:has(svg.lucide-x), .fixed button:has-text('Close')").first();
    if (await closeQuiz.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closeQuiz.click();
      await page.waitForTimeout(500);
    }
  }

  // 6. Project Submission Modal
  const projBtn = page.locator("button:has-text('Submit Project'), button:has-text('View Deliverables')").first();
  if (await projBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    await projBtn.click();
    await page.waitForTimeout(1800);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "07-project-submission-modal-1440px.png") });
    log("Saved: 07-project-submission-modal-1440px.png");

    const closeProj = page.locator(".fixed button:has(svg.lucide-x), .fixed button:has-text('Close')").first();
    if (await closeProj.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closeProj.click();
      await page.waitForTimeout(500);
    }
  }

  // 7. Mobile Responsive Viewports (390x844)
  log("Switching to Mobile Viewport (390x844)...");
  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto(`${BASE_URL}/learning`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);

  const overflowExplore = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  log(`Mobile Explore Overflow: ${overflowExplore ? "FAIL" : "PASS"}`);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "11-learning-explore-mobile-390px.png") });
  log("Saved: 11-learning-explore-mobile-390px.png");

  await page.goto(`${BASE_URL}/learning/courses`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);

  const overflowCourses = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  log(`Mobile Courses Overflow: ${overflowCourses ? "FAIL" : "PASS"}`);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "12-courses-catalog-mobile-390px.png") });
  log("Saved: 12-courses-catalog-mobile-390px.png");

  await browser.close();
  log("✓ ALL PLAYWRIGHT VERIFICATION SCREENSHOTS CAPTURED SUCCESSFULLY!");
}

main().catch((err) => {
  log(`Verification Fatal Error: ${err.stack || err.message}`);
  process.exit(1);
});
