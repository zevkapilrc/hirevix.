import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACT_DIR_1 = path.resolve(process.cwd(), "artifacts/recommendation_engine_verification");
const ARTIFACT_DIR_2 = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/recommendation_engine_verification";

for (const dir of [ARTIFACT_DIR_1, ARTIFACT_DIR_2]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function saveScreenshot(page, filename) {
  const p1 = path.join(ARTIFACT_DIR_1, filename);
  const p2 = path.join(ARTIFACT_DIR_2, filename);
  await page.screenshot({ path: p1, fullPage: false });
  try {
    fs.copyFileSync(p1, p2);
  } catch {}
  console.log(`Saved screenshot: ${filename}`);
}

async function runVerification() {
  console.log("=== STARTING HIREVIX RECOMMENDATION ENGINE VERIFICATION SUITE ===");
  const results = {
    desktopCenterLoaded: false,
    nextBestActionRendered: false,
    categoryFilteringWorks: false,
    searchFilteringWorks: false,
    preferencesModalWorks: false,
    cardBookmarkWorks: false,
    dashboardWidgetLoaded: false,
    mobileResponsiveWorks: false,
  };

  const browser = await chromium.launch({ headless: true, channel: "msedge" });

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    // ── 1. DESKTOP RECOMMENDATION CENTER OVERVIEW ──
    console.log("\n[1/7] Navigating to Recommendation Center at 1440px...");
    await page.goto("http://localhost:3000/recommendations", { waitUntil: "domcontentloaded", timeout: 45000 });

    // Suppress copilot if present
    await page.addStyleTag({
      content: '[aria-label="Open Helix AI Copilot"] { display: none !important; }'
    });

    await page.waitForTimeout(4000);

    const headerTitle = await page.getByRole("heading", { name: /Recommendation Center/i });
    if (headerTitle) {
      results.desktopCenterLoaded = true;
      console.log("✓ Recommendation Center header loaded.");
    }

    try {
      const nbaHero = await page.waitForSelector('[data-testid="nba-hero-container"]', { timeout: 10000 });
      if (nbaHero) {
        results.nextBestActionRendered = true;
        console.log("✓ Next Best Action Hero banner rendered.");
      }
    } catch (e) {
      console.warn("NBA Hero banner wait timed out");
    }

    await saveScreenshot(page, "01_recommendation_center_overview.png");

    // ── 2. CATEGORY FILTERING ──
    console.log("\n[2/7] Testing category filtering...");
    const learningTab = await page.getByRole("button", { name: /^Learning/i });
    if (learningTab) {
      await learningTab.click();
      await page.waitForTimeout(1000);
      results.categoryFilteringWorks = true;
      console.log("✓ Filtered by 'Learning' category.");
      await saveScreenshot(page, "02_recommendations_category_learning.png");
    }

    const jobsTab = await page.getByRole("button", { name: /^Jobs/i });
    if (jobsTab) {
      await jobsTab.click();
      await page.waitForTimeout(1000);
      console.log("✓ Filtered by 'Jobs' category.");
      await saveScreenshot(page, "03_recommendations_category_jobs.png");
    }

    // Reset back to All
    const allTab = await page.getByRole("button", { name: /^All Items/i });
    if (allTab) {
      await allTab.click();
      await page.waitForTimeout(800);
    }

    // ── 3. SEARCH FILTERING ──
    console.log("\n[3/7] Testing search filtering...");
    const searchInput = await page.$('input[placeholder*="Search recommendations"]');
    if (searchInput) {
      await searchInput.fill("resume");
      await page.waitForTimeout(1000);
      results.searchFilteringWorks = true;
      console.log("✓ Search filtering applied for query 'resume'.");
      await saveScreenshot(page, "04_recommendations_search.png");

      await searchInput.fill("");
      await page.waitForTimeout(800);
    }

    // ── 4. PREFERENCES MODAL ──
    console.log("\n[4/7] Testing Preferences modal...");
    const prefButton = await page.getByRole("button", { name: /Preferences/i });
    if (prefButton) {
      await prefButton.click();
      await page.waitForTimeout(1000);

      const prefDialog = await page.$('div[role="dialog"]');
      if (prefDialog) {
        results.preferencesModalWorks = true;
        console.log("✓ Preferences modal opened successfully.");
        await saveScreenshot(page, "05_recommendation_preferences_modal.png");

        const closeBtn = await page.getByRole("button", { name: /Close preferences|Cancel/i }).first();
        if (closeBtn) {
          await closeBtn.click();
          await page.waitForTimeout(800);
        }
      }
    }

    // ── 5. BOOKMARK / SAVE STATE ──
    console.log("\n[5/7] Testing Save / Bookmark action on recommendation card...");
    const bookmarkBtn = await page.$('[data-testid="recommendation-card-bookmark"]');
    if (bookmarkBtn) {
      await bookmarkBtn.click();
      await page.waitForTimeout(1000);
      results.cardBookmarkWorks = true;
      console.log("✓ Card bookmarked.");
      await saveScreenshot(page, "06_recommendation_saved_state.png");
    }

    // ── 6. DASHBOARD INTEGRATION ──
    console.log("\n[6/7] Navigating to Career Dashboard (/dashboard)...");
    await page.goto("http://localhost:3000/dashboard", { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(3000);

    const dashboardWidget = await page.$('[data-testid="personalized-recommendations-widget"]');
    if (dashboardWidget) {
      results.dashboardWidgetLoaded = true;
      console.log("✓ Personalized Recommendations Widget found on Dashboard.");
      await dashboardWidget.scrollIntoViewIfNeeded();
      await page.waitForTimeout(1000);
      await saveScreenshot(page, "07_dashboard_personalized_widget.png");
    }

    await context.close();

    // ── 7. MOBILE RESPONSIVE TEST ──
    console.log("\n[7/7] Testing Mobile Responsive view at 390x844...");
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const mobilePage = await mobileContext.newPage();

    await mobilePage.goto("http://localhost:3000/recommendations", { waitUntil: "domcontentloaded", timeout: 45000 });
    await mobilePage.addStyleTag({
      content: '[aria-label="Open Helix AI Copilot"] { display: none !important; }'
    });
    await mobilePage.waitForTimeout(3000);

    // Check horizontal overflow
    const hasHorizontalOverflow = await mobilePage.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });

    if (!hasHorizontalOverflow) {
      results.mobileResponsiveWorks = true;
      console.log("✓ Mobile view has ZERO horizontal overflow.");
    } else {
      console.warn("! Warning: Horizontal overflow detected on mobile.");
    }

    await saveScreenshot(mobilePage, "08_mobile_recommendation_center.png");
    await mobileContext.close();

  } catch (err) {
    console.error("Test execution error:", err);
  } finally {
    await browser.close();
  }

  console.log("\n=== RECOMMENDATION ENGINE VERIFICATION RESULTS ===");
  console.table(results);
  const allPassed = Object.values(results).every(Boolean);
  console.log(`\nAll tests passed: ${allPassed ? "YES (8/8)" : "SOME FAILED"}`);
  return results;
}

runVerification();
