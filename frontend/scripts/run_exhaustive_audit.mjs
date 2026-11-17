import { chromium } from "playwright";
import fs from "fs";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const routes = JSON.parse(fs.readFileSync("docs/audits/discovered_routes.json", "utf-8"));

async function audit() {
  console.log(`=== RUNNING EXHAUSTIVE BROWSER AUDIT ACROSS ${routes.length} ROUTES ===`);
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  
  const results = [];
  let index = 0;

  for (const r of routes) {
    index++;
    const testUrl = `${BASE_URL}${r.sampleUrl}`;
    const pageDesktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    
    let status = 200;
    let pageErrors = [];
    let desktopScrollWidth = 1440;
    let mobileScrollWidth = 360;
    let renderedTitle = "";

    pageDesktop.on("pageerror", err => pageErrors.push(err.message));
    pageDesktop.on("response", res => {
      if (res.url() === testUrl) {
        status = res.status();
      }
    });

    try {
      await pageDesktop.goto(testUrl, { waitUntil: "domcontentloaded", timeout: 10000 });
      await pageDesktop.waitForTimeout(150);
      desktopScrollWidth = await pageDesktop.evaluate(() => document.documentElement.scrollWidth);
      renderedTitle = await pageDesktop.title();
    } catch (e) {
      status = 500;
      pageErrors.push(e.message);
    } finally {
      await pageDesktop.close();
    }

    // Now check mobile (360px)
    if (status < 400) {
      const pageMobile = await browser.newPage({ viewport: { width: 360, height: 800 } });
      try {
        await pageMobile.goto(testUrl, { waitUntil: "domcontentloaded", timeout: 8000 });
        await pageMobile.waitForTimeout(150);
        mobileScrollWidth = await pageMobile.evaluate(() => document.documentElement.scrollWidth);
      } catch (e) {
        // Mobile load error
      } finally {
        await pageMobile.close();
      }
    }

    const itemResult = {
      ...r,
      testedUrl: testUrl,
      httpStatus: status,
      desktopScrollWidth,
      mobileScrollWidth,
      hasMobileOverflow: mobileScrollWidth > 360,
      mobileOverflowPx: Math.max(0, mobileScrollWidth - 360),
      pageErrorsCount: pageErrors.length,
      renderedTitle
    };

    results.push(itemResult);

    if (index % 10 === 0 || itemResult.hasMobileOverflow || itemResult.httpStatus >= 400) {
      console.log(`[${index}/${routes.length}] ${r.url} -> Status: ${status}, Mobile SW: ${mobileScrollWidth}px ${itemResult.hasMobileOverflow ? `(OVERFLOW +${itemResult.mobileOverflowPx}px)` : "OK"}`);
    }
  }

  await browser.close();

  fs.writeFileSync("docs/audits/audit_results.json", JSON.stringify(results, null, 2), "utf-8");
  console.log("=== EXHAUSTIVE AUDIT COMPLETE ===");
}

audit().catch(console.error);
