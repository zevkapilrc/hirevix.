import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/navbar_verification";

async function run() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });

    const page = await context.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 30000 });

    // 1. Authenticated /learning page
    console.log("Checking /learning authenticated...");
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

    await page.goto(`${BASE_URL}/learning`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: path.join(OUT_DIR, "09-auth-navbar-learning-page.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("✓ Saved: 09-auth-navbar-learning-page.png");

    // 2. Mobile Viewport Public (Before Login)
    console.log("Checking Mobile Public Viewport...");
    const publicPage = await context.newPage();
    await publicPage.setViewportSize({ width: 375, height: 812 });
    await publicPage.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await publicPage.evaluate(() => {
      localStorage.removeItem("auth-storage");
    });
    await publicPage.reload({ waitUntil: "domcontentloaded" });
    await publicPage.waitForTimeout(1000);

    // Open mobile menu
    const menuBtn = publicPage.locator("button[aria-label='Toggle mobile navigation menu']").first();
    await menuBtn.click();
    await publicPage.waitForTimeout(600);

    await publicPage.screenshot({
      path: path.join(OUT_DIR, "10-public-navbar-mobile-drawer.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("✓ Saved: 10-public-navbar-mobile-drawer.png");

    // 3. Mobile Viewport Authenticated (After Login)
    console.log("Checking Mobile Authenticated Viewport...");
    await publicPage.evaluate(() => {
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
    await publicPage.goto(`${BASE_URL}/dashboard`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await publicPage.waitForTimeout(1000);

    const authMenuBtn = publicPage.locator("button[aria-label='Toggle mobile navigation menu']").first();
    await authMenuBtn.click();
    await publicPage.waitForTimeout(600);

    await publicPage.screenshot({
      path: path.join(OUT_DIR, "11-auth-navbar-mobile-drawer.png"),
      fullPage: false,
      animations: "disabled",
      timeout: 30000,
    });
    console.log("✓ Saved: 11-auth-navbar-mobile-drawer.png");

    console.log("Mobile and learning verifications done!");
  } catch (e) {
    console.error("Error:", e);
  } finally {
    await browser.close();
  }
}

run();
