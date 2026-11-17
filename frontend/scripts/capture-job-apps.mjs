import { chromium } from "playwright";
import path from "path";

async function run() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/templates/job-applications", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.resolve("reference-audit/phase4-screens/templates_job_applications_desktop_1440.png") });
  await browser.close();
  console.log("SUCCESS_JOB_APPS_DESKTOP");
}
run().catch(console.error);

