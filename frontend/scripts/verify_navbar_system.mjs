import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/navbar_verification";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function runVerification() {
  console.log(`Starting comprehensive Navbar system verification on ${BASE_URL}...`);
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    // ─────────────────────────────────────────────────────────────
    // 1. PUBLIC NAVBAR (BEFORE LOGIN)
    // ─────────────────────────────────────────────────────────────
    console.log("Testing 1: Public Navbar (Before Login) on / ...");
    await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    // Verify public pillars
    const publicNavText = await page.locator("nav[aria-label='Primary Navigation']").innerText();
    console.log("Public Primary Navigation Items found:\n", publicNavText);

    // Capture Public Navbar initial state
    await page.screenshot({
      path: path.join(OUT_DIR, "01-public-navbar-desktop.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("✓ Saved: 01-public-navbar-desktop.png");

    // Hover on Tools to open Tools Dropdown
    console.log("Testing 2: Hovering on Tools to verify Tools Dropdown (Career, Interview, Jobs, Tools)...");
    const toolsBtn = page.locator("nav[aria-label='Primary Navigation'] >> text=Tools").first();
    await toolsBtn.hover();
    await page.waitForTimeout(1000);

    await page.screenshot({
      path: path.join(OUT_DIR, "02-public-navbar-tools-dropdown.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("✓ Saved: 02-public-navbar-tools-dropdown.png");

    // Test sticky scroll on homepage
    console.log("Testing 3: Testing Sticky Navbar during scroll on / ...");
    await page.evaluate(() => window.scrollTo(0, 800));
    await page.waitForTimeout(1000);

    // Check header position
    const headerBounding = await page.locator("header").boundingBox();
    console.log("Header bounding box after 800px scroll:", headerBounding);

    await page.screenshot({
      path: path.join(OUT_DIR, "03-public-navbar-sticky-scrolled.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("✓ Saved: 03-public-navbar-sticky-scrolled.png");

    // ─────────────────────────────────────────────────────────────
    // 2. AUTHENTICATED NAVBAR (AFTER LOGIN)
    // ─────────────────────────────────────────────────────────────
    console.log("Testing 4: Authenticated Navbar (After Login)...");
    // Mock authenticated user in localStorage / authStore or navigate to /dashboard
    await page.evaluate(() => {
      localStorage.setItem(
        "auth-storage",
        JSON.stringify({
          state: {
            user: {
              id: "usr_test_auth",
              name: "Alex Chen",
              email: "alex.chen@example.com",
              role: "user",
              tier: "pro",
            },
            token: "mock-jwt-token-12345",
            isAuthenticated: true,
          },
          version: 0,
        })
      );
    });

    await page.goto(`${BASE_URL}/dashboard`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(2500);

    const authNavText = await page.locator("nav[aria-label='Primary Navigation']").first().innerText();
    console.log("Authenticated Primary Navigation Items found:\n", authNavText);

    await page.screenshot({
      path: path.join(OUT_DIR, "04-auth-navbar-dashboard.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("✓ Saved: 04-auth-navbar-dashboard.png");

    // Click Profile Avatar Menu
    console.log("Testing 5: Clicking Profile Avatar Menu...");
    const avatarBtn = page.locator("button[aria-label='User account menu']").first();
    if (await avatarBtn.count() > 0) {
      await avatarBtn.click();
      await page.waitForTimeout(800);

      await page.screenshot({
        path: path.join(OUT_DIR, "05-auth-navbar-profile-menu.png"),
        fullPage: false,
        animations: "disabled",
        timeout: 30000,
      });
      console.log("✓ Saved: 05-auth-navbar-profile-menu.png");
    }

    // Test sticky scroll on authenticated page
    console.log("Testing 6: Testing Sticky Navbar during scroll on /dashboard ...");
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(800);

    await page.screenshot({
      path: path.join(OUT_DIR, "06-auth-navbar-sticky-scrolled.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("✓ Saved: 06-auth-navbar-sticky-scrolled.png");

    // Verify other authenticated pages (/interview, /jobs, /learning)
    console.log("Testing 7: Testing Navbar on /jobs in Authenticated State...");
    await page.goto(`${BASE_URL}/jobs`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: path.join(OUT_DIR, "07-auth-navbar-jobs-page.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("✓ Saved: 07-auth-navbar-jobs-page.png");

    console.log("Testing 8: Testing Navbar on /interview in Authenticated State...");
    await page.goto(`${BASE_URL}/interview`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: path.join(OUT_DIR, "08-auth-navbar-interview-page.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("✓ Saved: 08-auth-navbar-interview-page.png");

    console.log("All Navbar system verifications completed successfully!");
  } catch (err) {
    console.error("Verification error:", err);
  } finally {
    await browser.close();
  }
}

runVerification();
