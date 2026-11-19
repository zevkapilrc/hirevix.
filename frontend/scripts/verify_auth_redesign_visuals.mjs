import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const REPO_ARTIFACT_DIR = "c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/artifacts/auth_redesign_verification";
const BRAIN_ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/auth_redesign_verification";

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
  console.log(`Saved screenshot: ${filename} to both repo and brain directories.`);
}

async function run() {
  console.log("=== Starting Visual E2E Verification for Authentication Redesign ===");
  const browser = await chromium.launch({ headless: true, channel: "msedge" });

  try {
    // -----------------------------------------------------------------
    // 1. DESKTOP VIEWPORT (1440 x 900)
    // -----------------------------------------------------------------
    const desktopContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const desktopPage = await desktopContext.newPage();

    // 1.1 Login Page
    console.log("Capturing Desktop /login...");
    await desktopPage.goto("http://localhost:3000/login", { waitUntil: "domcontentloaded" });
    await desktopPage.waitForTimeout(3000);
    await saveScreenshot(desktopPage, "01-login-desktop-1440px.png");

    // 1.2 Registration Page (/register)
    console.log("Capturing Desktop /register...");
    await desktopPage.goto("http://localhost:3000/register", { waitUntil: "domcontentloaded" });
    await desktopPage.waitForTimeout(3000);
    await saveScreenshot(desktopPage, "02-register-desktop-1440px.png");

    // 1.3 Forgot Password Page (/forgot-password)
    console.log("Capturing Desktop /forgot-password...");
    await desktopPage.goto("http://localhost:3000/forgot-password", { waitUntil: "domcontentloaded" });
    await desktopPage.waitForTimeout(3000);
    await saveScreenshot(desktopPage, "03-forgot-password-desktop-1440px.png");

    // 1.4 Reset Password Page (/reset-password)
    console.log("Capturing Desktop /reset-password...");
    await desktopPage.goto("http://localhost:3000/reset-password", { waitUntil: "domcontentloaded" });
    await desktopPage.waitForTimeout(3000);
    await saveScreenshot(desktopPage, "04-reset-password-desktop-1440px.png");

    // 1.5 Email Verification Page (/verify)
    console.log("Capturing Desktop /verify...");
    await desktopPage.goto("http://localhost:3000/verify", { waitUntil: "domcontentloaded" });
    await desktopPage.waitForTimeout(3000);
    await saveScreenshot(desktopPage, "05-email-verify-desktop-1440px.png");

    await desktopContext.close();

    // -----------------------------------------------------------------
    // 2. MOBILE VIEWPORT (390 x 844)
    // -----------------------------------------------------------------
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const mobilePage = await mobileContext.newPage();

    // 2.1 Mobile Login
    console.log("Capturing Mobile /login (390px)...");
    await mobilePage.goto("http://localhost:3000/login", { waitUntil: "domcontentloaded" });
    await mobilePage.waitForTimeout(3000);
    await saveScreenshot(mobilePage, "06-login-mobile-390px.png");

    // 2.2 Mobile Register
    console.log("Capturing Mobile /register (390px)...");
    await mobilePage.goto("http://localhost:3000/register", { waitUntil: "domcontentloaded" });
    await mobilePage.waitForTimeout(3000);
    await saveScreenshot(mobilePage, "07-register-mobile-390px.png");

    await mobileContext.close();

    console.log("\n=== All Authentication Visual Screenshots Successfully Captured! ===");
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
