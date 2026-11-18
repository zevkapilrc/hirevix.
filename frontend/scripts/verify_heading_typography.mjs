import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/typography_verification";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function run() {
  console.log("Verifying Uniform Normal-Bold Heading Typography...");
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });

    const routes = [
      { path: "/", name: "01-home-page-headings.png" },
      { path: "/pricing", name: "02-pricing-page-headings.png" },
      { path: "/career", name: "03-career-page-headings.png" },
      { path: "/interview", name: "04-interview-page-headings.png" },
      { path: "/jobs", name: "05-jobs-page-headings.png" },
    ];

    for (const r of routes) {
      console.log(`Checking ${r.path}...`);
      await page.goto(`${BASE_URL}${r.path}`, { waitUntil: "domcontentloaded", timeout: 90000 });
      await page.waitForTimeout(1500);

      // Inspect h1 and h2 computed styles
      const headingStyles = await page.evaluate(() => {
        const h1 = document.querySelector("h1");
        const h2 = document.querySelector("h2");
        return {
          h1: h1 ? {
            text: h1.innerText.slice(0, 40),
            fontWeight: window.getComputedStyle(h1).fontWeight,
            fontFamily: window.getComputedStyle(h1).fontFamily,
          } : null,
          h2: h2 ? {
            text: h2.innerText.slice(0, 40),
            fontWeight: window.getComputedStyle(h2).fontWeight,
            fontFamily: window.getComputedStyle(h2).fontFamily,
          } : null,
        };
      });

      console.log(`Styles on ${r.path}:`, JSON.stringify(headingStyles, null, 2));

      await page.screenshot({
        path: path.join(OUT_DIR, r.name),
        clip: { x: 0, y: 0, width: 1440, height: 800 },
        animations: "disabled",
      });
      console.log(`✓ Saved: ${r.name}`);
    }

    console.log("Typography verification completed successfully!");
  } catch (err) {
    console.error("Error during typography verification:", err);
  } finally {
    await browser.close();
  }
}

run();
