import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const outDir = path.resolve("design/screens/phase1");
const artifactDir = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c";

async function run() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  console.log("Navigating to http://localhost:3000/privacy...");
  await page.goto("http://localhost:3000/privacy", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2000);

  const footerCount = await page.locator("footer").count();
  console.log("Footer count found:", footerCount);

  if (footerCount > 0) {
    const footer = page.locator("footer").first();
    const f1440 = path.join(outDir, "phase1-footer-1440px.png");
    await footer.screenshot({ path: f1440 });
    console.log("Saved footer 1440px to:", f1440);
    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(f1440, path.join(artifactDir, "phase1-footer-1440px.png"));
    }

    await page.setViewportSize({ width: 360, height: 780 });
    await page.waitForTimeout(1000);
    const f360 = path.join(outDir, "phase1-footer-360px.png");
    await footer.screenshot({ path: f360 });
    console.log("Saved footer 360px to:", f360);
    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(f360, path.join(artifactDir, "phase1-footer-360px.png"));
    }
  }

  await browser.close();
  console.log("Done!");
}

run().catch((e) => {
  console.error("Run error:", e);
  process.exit(1);
});

