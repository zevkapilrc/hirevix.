import { chromium } from "playwright";

async function run() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  for (const r of ["/career/explorer", "/career/roadmap"]) {
    await page.goto("http://localhost:3000" + r, { waitUntil: "networkidle", timeout: 60000 });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    console.log(r, "scrollWidth:", sw, sw === 360 ? "PASS" : "FAIL OVERFLOW: " + (sw - 360) + "px");
  }
  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
