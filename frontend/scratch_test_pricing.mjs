import { chromium } from "playwright";
import assert from "node:assert/strict";

async function testPricing() {
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--disable-gpu", "--no-sandbox"],
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  console.log("Navigating to /pricing...");
  await page.goto("http://127.0.0.1:3000/pricing", { waitUntil: "domcontentloaded" });
  console.log("Loaded /pricing DOM. Waiting for h1...");
  
  const h1 = await page.textContent("h1");
  console.log("H1 TEXT:", h1);
  assert.ok(h1 && h1.length > 0, "Pricing heading exists");

  await page.screenshot({ path: "./design/screens/pricing-desktop-1440.png" });
  console.log("Saved pricing-desktop-1440.png successfully!");
  
  await browser.close();
}

testPricing().catch(console.error);
