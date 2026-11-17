import { chromium } from "playwright";
import path from "path";

async function run() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  await page.goto("http://localhost:3000/pricing", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  
  const footer = await page.$("footer");
  if (footer) {
    await footer.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const outPath = path.resolve("reference-audit/phase1-screens/footer_navy_1440.png");
    await footer.screenshot({ path: outPath });
    console.log("Saved footer screenshot:", outPath);
  } else {
    console.log("Footer not found");
  }

  await browser.close();
}

run().catch((e) => console.error(e));

