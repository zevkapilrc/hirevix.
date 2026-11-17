import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/resume/report/demo", { waitUntil: "networkidle", timeout: 60000 });
  const title = await page.title();
  const text = await page.evaluate(() => document.body.innerText.slice(0, 300));
  console.log("Title:", title, "\nText excerpt:", text);
  await browser.close();
}

main().catch(console.error);

