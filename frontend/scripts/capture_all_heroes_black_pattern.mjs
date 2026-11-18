import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/all_heroes_black_pattern";

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const PAGES_TO_CAPTURE = [
  { name: "01-home-hero", url: "/", title: "Homepage Hero" },
  { name: "02-pricing-hero", url: "/pricing", title: "Pricing Page Hero" },
  { name: "03-templates-hero", url: "/templates", title: "Templates Page Hero" },
  { name: "04-contact-hero", url: "/contact", title: "Contact Page Hero" },
  { name: "05-resume-analyze-hero", url: "/resume/analyze", title: "Resume AI Analyze Hero" },
  { name: "06-jobs-hero", url: "/jobs", title: "Find Jobs Hero" },
  { name: "07-learning-hero", url: "/learning", title: "Learning Hub Hero" },
  { name: "08-interview-hero", url: "/interview", title: "Interview Arena Hero" },
];

async function capture() {
  console.log(`Starting capture of all hero sections on ${BASE_URL}...`);
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });

    for (const item of PAGES_TO_CAPTURE) {
      console.log(`Navigating to ${item.title} (${item.url})...`);
      try {
        await page.goto(`${BASE_URL}${item.url}`, {
          waitUntil: "domcontentloaded",
          timeout: 30000,
        });
        await page.waitForTimeout(2000);

        // Capture hero viewport
        const filePath = path.join(OUT_DIR, `${item.name}.png`);
        await page.screenshot({
          path: filePath,
          fullPage: false,
          animations: "disabled",
          timeout: 30000,
        });
        console.log(`✓ Successfully captured: ${item.name}.png`);
      } catch (pageErr) {
        console.error(`Error capturing ${item.name}:`, pageErr.message);
      }
    }

    console.log("All hero sections captured successfully!");
  } catch (err) {
    console.error("Capture suite error:", err);
  } finally {
    await browser.close();
  }
}

capture();
