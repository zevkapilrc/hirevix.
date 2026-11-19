import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const REPO_ARTIFACT_DIR = path.resolve(process.cwd(), "artifacts/job_intelligence_verification");
const BRAIN_ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/job_intelligence_verification";

async function saveScreenshot(page, filename) {
  const repoPath = path.join(REPO_ARTIFACT_DIR, filename);
  const brainPath = path.join(BRAIN_ARTIFACT_DIR, filename);
  await page.screenshot({ path: repoPath, fullPage: false });
  fs.copyFileSync(repoPath, brainPath);
  console.log(`[PASS] Captured: ${filename}`);
}

async function run() {
  const browser = await chromium.launch({ headless: true, channel: "msedge" });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  await page.goto("http://localhost:3000/jobs", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(4000);

  // 4. Click a job title / card
  const titleEl = page.locator("h3").first();
  await titleEl.click();
  await page.waitForTimeout(1000);
  await saveScreenshot(page, "04_split_view_job_details.png");

  // 5. Click "Apply for Role" button in the right panel
  const applyBtn = page.locator("button:has-text('Apply for Role')").first();
  if (await applyBtn.count() > 0) {
    await applyBtn.click();
    await page.waitForTimeout(1000);
    await saveScreenshot(page, "05_apply_outbound_modal_with_tracker.png");
  }

  await browser.close();
}

run();
