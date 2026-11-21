import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = "http://127.0.0.1:3000";
const ARTIFACTS_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/learning_intelligence_verification";

if (!fs.existsSync(ARTIFACTS_DIR)) {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
}

function log(msg) {
  process.stderr.write(`[CAPTURE] ${msg}\n`);
}

async function main() {
  log("Launching Chromium...");
  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--no-sandbox", "--disable-gpu"],
  });

  // 1. Desktop Page
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // 04: Filtered search on /learning?tab=courses
  log("1. Visiting /learning?tab=courses for Filtered Search...");
  await page.goto(`${BASE_URL}/learning?tab=courses`, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForTimeout(1500);

  const searchInput = page.locator("input[placeholder*='Search']").first();
  if (await searchInput.isVisible({ timeout: 5000 }).catch(() => false)) {
    await searchInput.fill("Python");
    await page.waitForTimeout(1000);
  }
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "04-courses-filtered-search-1440px.png") });
  log("Saved: 04-courses-filtered-search-1440px.png");

  // 05: Course Player Modal
  log("2. Launching Course Player Modal...");
  if (await searchInput.isVisible().catch(() => false)) {
    await searchInput.fill("");
    await page.waitForTimeout(600);
  }

  const startBtn = page.locator("button:has-text('Start Learning'), button:has-text('Learn')").first();
  if (await startBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    await startBtn.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "05-course-player-modal-1440px.png") });
    log("Saved: 05-course-player-modal-1440px.png");

    const closeBtn = page.locator(".fixed button:has(svg.lucide-x), .fixed button:has-text('Back to Catalog'), button[aria-label='Close player']").first();
    if (await closeBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closeBtn.click();
      await page.waitForTimeout(500);
    }
  }

  // 06 & 07: Assessment Quiz and Project modals on /learning
  log("3. Visiting /learning for Quiz and Project Modals...");
  await page.goto(`${BASE_URL}/learning`, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollBy(0, 1500));
  await page.waitForTimeout(800);

  const quizBtn = page.locator("button:has-text('Take Assessment'), button:has-text('Start Quiz')").first();
  if (await quizBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    await quizBtn.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "06-assessment-quiz-modal-1440px.png") });
    log("Saved: 06-assessment-quiz-modal-1440px.png");

    const closeQuiz = page.locator(".fixed button:has(svg.lucide-x), .fixed button:has-text('Close')").first();
    if (await closeQuiz.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closeQuiz.click();
      await page.waitForTimeout(500);
    }
  }

  const projBtn = page.locator("button:has-text('Submit Project'), button:has-text('View Deliverables')").first();
  if (await projBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    await projBtn.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "07-project-submission-modal-1440px.png") });
    log("Saved: 07-project-submission-modal-1440px.png");

    const closeProj = page.locator(".fixed button:has(svg.lucide-x), .fixed button:has-text('Close')").first();
    if (await closeProj.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closeProj.click();
      await page.waitForTimeout(500);
    }
  }

  // 2. Mobile Responsive (390x844)
  log("4. Capturing Mobile Viewports...");
  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto(`${BASE_URL}/learning`, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "11-learning-explore-mobile-390px.png") });
  log("Saved: 11-learning-explore-mobile-390px.png");

  await page.goto(`${BASE_URL}/learning?tab=courses`, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "12-courses-catalog-mobile-390px.png") });
  log("Saved: 12-courses-catalog-mobile-390px.png");

  await browser.close();
  log("✓ ALL SCREENSHOTS CAPTURED!");
}

main().catch((err) => {
  log(`Error: ${err.stack || err.message}`);
  process.exit(1);
});
