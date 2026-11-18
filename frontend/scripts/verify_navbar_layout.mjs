import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/navbar_layout_verification";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function run() {
  console.log("Starting Navbar Layout Verification...");
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });

    // ─────────────────────────────────────────────────────────────
    // 1. PUBLIC STATE (Before Login) on Desktop 1440px & 1920px
    // ─────────────────────────────────────────────────────────────
    console.log("Navigating to public home page (1440px)...");
    await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1500);

    const searchBarCount = await page.locator('header button:has-text("Search"), header button:has-text("⌘K")').count();
    console.log(`Search bar buttons in navbar: ${searchBarCount} (Expected: 0)`);

    const metrics1440 = await page.evaluate(() => {
      const logo = document.querySelector('header a[href="/"]');
      const nav = document.querySelector('header nav[aria-label="Primary Navigation"]');
      const login = document.querySelector('header a[href="/login"]');
      const signup = document.querySelector('header a[href="/signup"]');
      const logoRect = logo ? logo.getBoundingClientRect() : null;
      const navRect = nav ? nav.getBoundingClientRect() : null;
      const loginRect = login ? login.getBoundingClientRect() : null;
      const signupRect = signup ? signup.getBoundingClientRect() : null;

      const pageCenter = window.innerWidth / 2;
      const navCenter = navRect ? (navRect.left + navRect.width / 2) : null;

      return {
        viewportWidth: window.innerWidth,
        pageCenter,
        logoLeft: logoRect?.left,
        navCenter,
        offsetFromPageCenter: navCenter ? Math.abs(navCenter - pageCenter) : null,
        loginLeft: loginRect?.left,
        signupRight: signupRect?.right,
      };
    });
    console.log("Layout Metrics (1440px Public):", JSON.stringify(metrics1440, null, 2));

    await page.screenshot({
      path: path.join(OUT_DIR, "01-navbar-desktop-1440px.png"),
      clip: { x: 0, y: 0, width: 1440, height: 120 },
    });
    console.log("✓ Saved: 01-navbar-desktop-1440px.png");

    await page.setViewportSize({ width: 1920, height: 900 });
    await page.waitForTimeout(800);

    const metrics1920 = await page.evaluate(() => {
      const logo = document.querySelector('header a[href="/"]');
      const nav = document.querySelector('header nav[aria-label="Primary Navigation"]');
      const signup = document.querySelector('header a[href="/signup"]');
      const logoRect = logo ? logo.getBoundingClientRect() : null;
      const navRect = nav ? nav.getBoundingClientRect() : null;
      const signupRect = signup ? signup.getBoundingClientRect() : null;

      const pageCenter = window.innerWidth / 2;
      const navCenter = navRect ? (navRect.left + navRect.width / 2) : null;

      return {
        viewportWidth: window.innerWidth,
        pageCenter,
        logoLeft: logoRect?.left,
        navCenter,
        offsetFromPageCenter: navCenter ? Math.abs(navCenter - pageCenter) : null,
        signupRight: signupRect?.right,
      };
    });
    console.log("Layout Metrics (1920px Public):", JSON.stringify(metrics1920, null, 2));

    await page.screenshot({
      path: path.join(OUT_DIR, "02-navbar-desktop-1920px.png"),
      clip: { x: 0, y: 0, width: 1920, height: 120 },
    });
    console.log("✓ Saved: 02-navbar-desktop-1920px.png");

    // ─────────────────────────────────────────────────────────────
    // 2. AUTHENTICATED STATE (After Login)
    // ─────────────────────────────────────────────────────────────
    console.log("Testing Authenticated State...");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.evaluate(() => {
      window.__useAuthStore?.getState().setAuth(
        {
          id: "usr_test_auth",
          name: "Alex Chen",
          email: "alex.chen@example.com",
          role: "user",
          tier: "pro",
        },
        "mock-token-xyz"
      );
    });
    await page.waitForTimeout(1000);

    const metricsAuth = await page.evaluate(() => {
      const logo = document.querySelector('header a[href="/"]');
      const nav = document.querySelector('header nav[aria-label="Primary Navigation"]');
      const avatar = document.querySelector('header button[aria-label="User account menu"]');
      const logoRect = logo ? logo.getBoundingClientRect() : null;
      const navRect = nav ? nav.getBoundingClientRect() : null;
      const avatarRect = avatar ? avatar.getBoundingClientRect() : null;

      const pageCenter = window.innerWidth / 2;
      const navCenter = navRect ? (navRect.left + navRect.width / 2) : null;

      return {
        viewportWidth: window.innerWidth,
        pageCenter,
        logoLeft: logoRect?.left,
        navCenter,
        offsetFromPageCenter: navCenter ? Math.abs(navCenter - pageCenter) : null,
        avatarRight: avatarRect?.right,
      };
    });
    console.log("Layout Metrics (1440px Authenticated):", JSON.stringify(metricsAuth, null, 2));

    await page.screenshot({
      path: path.join(OUT_DIR, "03-navbar-authenticated-1440px.png"),
      clip: { x: 0, y: 0, width: 1440, height: 120 },
    });
    console.log("✓ Saved: 03-navbar-authenticated-1440px.png");

    // ─────────────────────────────────────────────────────────────
    // 3. MOBILE VIEW (390px)
    // ─────────────────────────────────────────────────────────────
    console.log("Testing Mobile View (390px)...");
    await page.evaluate(() => window.__useAuthStore?.getState().clearAuth());
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(800);

    await page.screenshot({
      path: path.join(OUT_DIR, "04-navbar-mobile-390px.png"),
      clip: { x: 0, y: 0, width: 390, height: 120 },
    });
    console.log("✓ Saved: 04-navbar-mobile-390px.png");

    console.log("All Navbar Layout Verifications Completed Successfully!");
  } catch (err) {
    console.error("Verification failed:", err);
  } finally {
    await browser.close();
  }
}

run();
