import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/book_loader_verification";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function run() {
  console.log("Verifying 3D Flipping Book Loader...");
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: 800, height: 600 },
      deviceScaleFactor: 2,
    });

    // 1. Standalone HTML test with exact Uiverse.io CSS
    await page.goto(`${BASE_URL}/test-book-loader.html`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1000);

    // Frame 1: Initial state
    await page.screenshot({
      path: path.join(OUT_DIR, "01-book-loader-frame1.png"),
      fullPage: false,
    });
    console.log("✓ Saved: 01-book-loader-frame1.png");

    // Frame 2: Page mid-flip
    await page.waitForTimeout(1200);
    await page.screenshot({
      path: path.join(OUT_DIR, "02-book-loader-frame2-midflip.png"),
      fullPage: false,
    });
    console.log("✓ Saved: 02-book-loader-frame2-midflip.png");

    // Frame 3: Alternate page flip
    await page.waitForTimeout(1500);
    await page.screenshot({
      path: path.join(OUT_DIR, "03-book-loader-frame3-flip.png"),
      fullPage: false,
    });
    console.log("✓ Saved: 03-book-loader-frame3-flip.png");

    console.log("Book loader visual verification completed successfully!");
  } catch (err) {
    console.error("Error during verification:", err);
  } finally {
    await browser.close();
  }
}

run();
