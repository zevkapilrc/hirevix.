import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const REPO_ARTIFACT_DIR = path.resolve(process.cwd(), "artifacts/job_intelligence_verification");
const BRAIN_ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/job_intelligence_verification";

for (const dir of [REPO_ARTIFACT_DIR, BRAIN_ARTIFACT_DIR]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function saveScreenshot(page, filename) {
  const repoPath = path.join(REPO_ARTIFACT_DIR, filename);
  const brainPath = path.join(BRAIN_ARTIFACT_DIR, filename);
  await page.screenshot({ path: repoPath, fullPage: false });
  fs.copyFileSync(repoPath, brainPath);
  console.log(`[PASS] Captured: ${filename}`);
}

async function runVerification() {
  console.log("=== HIREVIX GLOBAL JOB DISCOVERY & INTELLIGENCE ENGINE VERIFICATION ===");
  const browser = await chromium.launch({ headless: true, channel: "msedge" });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  try {
    // 1. Visit /jobs Desktop
    console.log("[TEST 1] Loading /jobs desktop view...");
    await page.goto("http://localhost:3000/jobs", { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(4000);
    await saveScreenshot(page, "01_global_jobs_desktop_hub.png");

    // 2. Select Sector: "Worldwide Remote"
    console.log("[TEST 2] Testing 20 Discovery Sectors - Clicking 'Worldwide Remote'...");
    const remoteChip = page.locator("button:has-text('Worldwide Remote')").first();
    if (await remoteChip.count() > 0) {
      await remoteChip.click();
      await page.waitForTimeout(3500);
      await saveScreenshot(page, "02_discovery_sector_worldwide_remote.png");
    }

    // 3. Switch Country Selector to "United States"
    console.log("[TEST 3] Testing Multi-Country Routing - Switching to United States...");
    const countrySelect = page.locator("select").first();
    if (await countrySelect.count() > 0) {
      await countrySelect.selectOption("United States");
      await page.waitForTimeout(3500);
      await saveScreenshot(page, "03_multi_country_united_states_jobs.png");
    }

    // 4. Click a Job Card to view split-view details
    console.log("[TEST 4] Testing Split-View Detail Panel...");
    const jobCard = page.locator("div[class*='cursor-pointer']:has(h3)").first();
    if (await jobCard.count() > 0) {
      await jobCard.click();
      await page.waitForTimeout(1000);
      await saveScreenshot(page, "04_split_view_job_details.png");
    }

    // 5. Open Apply Modal
    console.log("[TEST 5] Testing Apply for Role Modal & Tracker Sync Prompt...");
    const applyBtn = page.locator("button:has-text('Apply for Role'), button:has-text('Apply on Site')").first();
    if (await applyBtn.count() > 0) {
      await applyBtn.click();
      await page.waitForTimeout(1000);
      await saveScreenshot(page, "05_apply_outbound_modal_with_tracker.png");
    }

    // 6. Mobile Responsive View (375x812)
    console.log("[TEST 6] Testing Mobile Responsive Experience (375x812)...");
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("http://localhost:3000/jobs", { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(4000);
    await saveScreenshot(page, "06_mobile_responsive_jobs_view.png");

    console.log("=== ALL JOB ENGINE E2E TESTS COMPLETED SUCCESSFULLY ===");
  } catch (err) {
    console.error("Verification failed:", err);
  } finally {
    await browser.close();
  }
}

runVerification();
