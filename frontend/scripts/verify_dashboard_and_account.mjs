import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/dashboard_verification";

if (!fs.existsSync(ARTIFACT_DIR)) {
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
}

async function runVerification() {
  console.log("Starting Playwright verification for Dashboard & User Account Center...");
  const browser = await chromium.launch({ headless: true, channel: "msedge" });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });

  // Inject authenticated mock candidate into localStorage
  await context.addInitScript(() => {
    localStorage.setItem(
      "ciq-career-profile",
      JSON.stringify({
        state: {
          profile: {
            personalInfo: { name: "Alex Rivera", email: "alex.rivera@hirevix.com" },
            targetRoles: ["Senior Full Stack Engineer"],
            skills: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "System Design"],
          },
          activeTargetRole: "Senior Full Stack Engineer",
        },
      })
    );
    localStorage.setItem(
      "ciq-saved-jobs",
      JSON.stringify({
        state: {
          savedJobs: {
            "job-1": {
              id: "job-1",
              title: "Senior Full Stack Engineer",
              company: "Stripe",
              location: "Remote",
              workMode: "Remote",
              salaryDisplay: "$150,000 - $180,000",
              status: "Saved",
              savedAt: new Date().toISOString(),
              applicationUrl: "https://stripe.com/jobs",
            },
            "job-2": {
              id: "job-2",
              title: "Tech Lead - Platform Engineering",
              company: "Airbnb",
              location: "San Francisco, CA",
              workMode: "Hybrid",
              salaryDisplay: "$170,000 - $210,000",
              status: "Interview",
              savedAt: new Date().toISOString(),
              applicationUrl: "https://airbnb.com/careers",
            },
          },
        },
      })
    );
    localStorage.setItem(
      "ciq-learning-store",
      JSON.stringify({
        state: {
          enrolledPathIds: ["path-fullstack-arch", "path-system-design"],
          completedModuleIds: ["mod-sys-1", "mod-sys-2", "mod-ts-adv"],
          savedResourceIds: ["res-perf-1", "res-cache-2"],
        },
      })
    );
  });

  const page = await context.newPage();

  try {
    // 1. Visit /dashboard on desktop (1440px)
    console.log("Navigating to http://localhost:3000/dashboard...");
    await page.goto("http://localhost:3000/dashboard", { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(3000);

    // Verify key titles and texts
    const pageText = await page.textContent("body");
    console.log("Checking dashboard text presence...");
    const hasDashboardTitle = pageText.includes("Your Career Dashboard");
    const hasWelcome = pageText.includes("Welcome back");
    const hasSupporting = pageText.includes("Everything you're building, learning and working toward");
    const hasQuickActions = pageText.includes("Quick Actions");
    const hasJourney = pageText.includes("Your Career Journey");
    const hasNextActions = pageText.includes("Personalized Next Actions");
    const hasTimeline = pageText.includes("Activity Timeline");
    const hasWeeklyProgress = pageText.includes("Weekly Momentum");

    console.log({
      hasDashboardTitle,
      hasWelcome,
      hasSupporting,
      hasQuickActions,
      hasJourney,
      hasNextActions,
      hasTimeline,
      hasWeeklyProgress,
    });

    // Capture desktop screenshots
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "01-dashboard-hero-and-quickactions-1440px.png"),
      fullPage: false,
    });

    // Scroll to modules section
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "02-dashboard-connected-modules-1440px.png"),
      fullPage: false,
    });

    // Scroll to journey section
    await page.evaluate(() => window.scrollTo(0, 950));
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "03-dashboard-journey-and-next-actions-1440px.png"),
      fullPage: false,
    });

    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "04-dashboard-timeline-and-momentum-1440px.png"),
      fullPage: false,
    });

    // Full page screenshot
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "05-dashboard-fullpage-1440px.png"),
      fullPage: true,
    });

    // 2. Test UserAccountDropdown interaction
    console.log("Testing UserAccountDropdown menu...");
    const dropdownTrigger = page.locator("#hirevix-profile-dropdown-trigger");
    if (await dropdownTrigger.isVisible()) {
      await dropdownTrigger.click();
      await page.waitForTimeout(500);

      const dropdownPopup = page.locator("div[role='menu']");
      const isPopupVisible = await dropdownPopup.isVisible();
      console.log("Dropdown popup visible:", isPopupVisible);

      await page.screenshot({
        path: path.join(ARTIFACT_DIR, "10-user-account-dropdown-expanded-1440px.png"),
        fullPage: false,
      });

      // Dismiss by clicking outside
      await page.mouse.click(200, 200);
      await page.waitForTimeout(300);
    }

    // 3. Visit /dashboard/progress
    console.log("Navigating to http://localhost:3000/dashboard/progress...");
    await page.goto("http://localhost:3000/dashboard/progress", { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "07-my-progress-overview-1440px.png"),
      fullPage: false,
    });

    // Click on "Competency Matrix" tab
    const matrixTab = page.locator("button:has-text('Competency Matrix')");
    if (await matrixTab.isVisible()) {
      await matrixTab.click();
      await page.waitForTimeout(800);
      await page.screenshot({
        path: path.join(ARTIFACT_DIR, "08-my-progress-competency-matrix-1440px.png"),
        fullPage: false,
      });
    }

    // 4. Visit /dashboard/saved
    console.log("Navigating to http://localhost:3000/dashboard/saved...");
    await page.goto("http://localhost:3000/dashboard/saved", { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "09-saved-items-library-1440px.png"),
      fullPage: false,
    });

    // 5. Test Mobile Viewport (390px)
    console.log("Testing mobile viewport at 390px...");
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const mobilePage = await mobileContext.newPage();

    await mobilePage.goto("http://localhost:3000/dashboard", { waitUntil: "domcontentloaded", timeout: 60000 });
    await mobilePage.waitForTimeout(2000);

    await mobilePage.screenshot({
      path: path.join(ARTIFACT_DIR, "06-dashboard-mobile-390px.png"),
      fullPage: true,
    });

    // Test mobile drawer account links
    const hamburger = mobilePage.locator("button[aria-label='Toggle mobile navigation menu']");
    if (await hamburger.isVisible()) {
      await hamburger.click();
      await mobilePage.waitForTimeout(500);
      await mobilePage.screenshot({
        path: path.join(ARTIFACT_DIR, "11-navbar-mobile-drawer-account-links-390px.png"),
      });
    }

    console.log("All Playwright verification steps completed successfully!");
  } catch (err) {
    console.error("Verification encountered an error:", err);
  } finally {
    await browser.close();
  }
}

runVerification();
