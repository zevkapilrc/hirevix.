import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = "http://127.0.0.1:3000";
const ARTIFACTS_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/learning_intelligence_verification";

function log(msg) {
  process.stderr.write(`[MODALS] ${msg}\n`);
}

async function main() {
  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--no-sandbox", "--disable-gpu"],
  });

  // 1. Desktop for Quiz & Project
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  log("Visiting /learning?tab=explore...");
  await page.goto(`${BASE_URL}/learning?tab=explore`, { waitUntil: "domcontentloaded", timeout: 35000 });
  await page.waitForTimeout(2000);

  // Scroll down to assessments section
  await page.evaluate(() => window.scrollBy(0, 1500));
  await page.waitForTimeout(1000);

  // Quiz Modal
  log("Opening Assessment Quiz Modal...");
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

  // Project Modal
  log("Opening Project Submission Modal...");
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

  await page.close();

  // 2. Mobile Viewport (390x844)
  log("Creating mobile page...");
  const mobilePage = await browser.newPage();
  await mobilePage.setViewportSize({ width: 390, height: 844 });

  log("Visiting /learning?tab=explore on Mobile...");
  await mobilePage.goto(`${BASE_URL}/learning?tab=explore`, { waitUntil: "domcontentloaded", timeout: 35000 });
  await mobilePage.waitForTimeout(1500);
  await mobilePage.screenshot({ path: path.join(ARTIFACTS_DIR, "11-learning-explore-mobile-390px.png") });
  log("Saved: 11-learning-explore-mobile-390px.png");

  log("Visiting /learning?tab=courses on Mobile...");
  await mobilePage.goto(`${BASE_URL}/learning?tab=courses`, { waitUntil: "domcontentloaded", timeout: 35000 });
  await mobilePage.waitForTimeout(1500);
  await mobilePage.screenshot({ path: path.join(ARTIFACTS_DIR, "12-courses-catalog-mobile-390px.png") });
  log("Saved: 12-courses-catalog-mobile-390px.png");

  await mobilePage.close();
  await browser.close();
  log("✓ Modals and Mobile screenshots captured successfully!");
}

main().catch((err) => {
  log(`Error: ${err.stack || err.message}`);
  process.exit(1);
});
