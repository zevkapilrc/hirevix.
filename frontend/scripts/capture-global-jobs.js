const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  page.on("console", (msg) => console.log("PAGE LOG:", msg.text()));
  page.on("pageerror", (err) => console.error("PAGE ERROR:", err));

  console.log("Navigating to http://localhost:3000/global-jobs...");
  const resp = await page.goto("http://localhost:3000/global-jobs", { waitUntil: "load" });
  console.log("Response status:", resp.status());

  await page.waitForTimeout(2000);
  console.log("Taking screenshot...");
  await page.screenshot({ path: "design/visual_audit/13_global_jobs_hireup.png", timeout: 15000 });
  console.log("Screenshot taken successfully!");

  await browser.close();
})().catch((err) => {
  console.error("Capture script error:", err.message);
  process.exit(1);
});
