import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const routes = JSON.parse(fs.readFileSync("docs/audits/discovered_routes.json", "utf-8"));

const SCREENSHOT_DIR_MOBILE = "frontend/design/verification_screens/mobile_360";
const SCREENSHOT_DIR_DESKTOP = "frontend/design/verification_screens/desktop_1440";

fs.mkdirSync(SCREENSHOT_DIR_MOBILE, { recursive: true });
fs.mkdirSync(SCREENSHOT_DIR_DESKTOP, { recursive: true });

function sanitizeFilename(url) {
  let name = url.replace(/^\//, "").replace(/\//g, "_").replace(/\[/g, "").replace(/\]/g, "");
  return name || "root";
}

const VIEWPORTS = [
  { name: "mobile_360", width: 360, height: 800 },
  { name: "mobile_390", width: 390, height: 844 },
  { name: "tablet_768", width: 768, height: 1024 },
  { name: "tablet_1024", width: 1024, height: 768 },
  { name: "desktop_1440", width: 1440, height: 900 }
];

async function runVerification() {
  console.log(`=== RUNNING ULTRA-FAST MULTI-VIEWPORT VERIFICATION ACROSS ${routes.length} ROUTES ===`);
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  const results = new Array(routes.length);
  let completedCount = 0;
  const CONCURRENCY = 4;

  let currentIndex = 0;

  async function worker(workerId) {
    while (currentIndex < routes.length) {
      const idx = currentIndex++;
      const r = routes[idx];
      const testUrl = `${BASE_URL}${r.sampleUrl}`;
      const filenameBase = sanitizeFilename(r.url);

      const routeResult = {
        index: idx + 1,
        url: r.url,
        sampleUrl: r.sampleUrl,
        category: r.category,
        filePath: r.filePath,
        viewports: {},
        hasAnyOverflow: false,
        maxOverflowPx: 0,
        httpStatus: 200,
        consoleErrors: [],
        failedRequests: [],
        visualScore: 10,
        visualObservations: [],
        screenshots: {
          mobile: `${SCREENSHOT_DIR_MOBILE}/${filenameBase}.png`,
          desktop: `${SCREENSHOT_DIR_DESKTOP}/${filenameBase}.png`
        }
      };

      let page;
      try {
        page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
        const consoleErrors = [];
        page.on("console", msg => {
          if (msg.type() === "error") consoleErrors.push(msg.text());
        });

        const navResponse = await page.goto(testUrl, { waitUntil: "domcontentloaded", timeout: 10000 });
        if (navResponse) {
          routeResult.httpStatus = navResponse.status();
        }
        await page.waitForTimeout(60);

        for (const vp of VIEWPORTS) {
          await page.setViewportSize({ width: vp.width, height: vp.height });
          await page.waitForTimeout(40);

          const metrics = await page.evaluate((vpWidth) => {
            const docEl = document.documentElement;
            const body = document.body;
            const scrollWidth = Math.max(docEl.scrollWidth, body ? body.scrollWidth : 0);
            const clientWidth = docEl.clientWidth;
            const overflowPx = Math.max(0, scrollWidth - clientWidth);

            let worstElement = null;
            let worstRight = 0;
            const allEls = document.querySelectorAll("*");
            for (let i = 0; i < Math.min(allEls.length, 300); i++) {
              const el = allEls[i];
              const rect = el.getBoundingClientRect();
              const style = window.getComputedStyle(el);
              const isScrollContainer = style.overflowX === "auto" || style.overflowX === "scroll";
              if (!isScrollContainer && rect.right > vpWidth + 1) {
                if (rect.right > worstRight) {
                  worstRight = rect.right;
                  worstElement = el.tagName.toLowerCase() + (el.className ? "." + String(el.className).split(" ")[0] : "");
                }
              }
            }

            const hasHeading = !!document.querySelector("h1, h2, h3");
            const hasInteractive = !!document.querySelector("button, a, input");

            return {
              scrollWidth,
              clientWidth,
              overflowPx,
              hasOverflow: overflowPx > 0,
              worstElement,
              hasHeading,
              hasInteractive
            };
          }, vp.width);

          routeResult.viewports[vp.name] = {
            width: vp.width,
            scrollWidth: metrics.scrollWidth,
            clientWidth: metrics.clientWidth,
            overflowPx: metrics.overflowPx,
            hasOverflow: metrics.hasOverflow,
            worstElement: metrics.worstElement
          };

          if (metrics.hasOverflow) {
            routeResult.hasAnyOverflow = true;
            if (metrics.overflowPx > routeResult.maxOverflowPx) {
              routeResult.maxOverflowPx = metrics.overflowPx;
            }
          }

          if (vp.name === "mobile_360") {
            await page.screenshot({ path: routeResult.screenshots.mobile, fullPage: false, timeout: 5000 }).catch(() => {});
          } else if (vp.name === "desktop_1440") {
            await page.screenshot({ path: routeResult.screenshots.desktop, fullPage: false, timeout: 5000 }).catch(() => {});
            if (!metrics.hasHeading) routeResult.visualObservations.push("No explicit heading found");
          }
        }

        routeResult.consoleErrors = [...new Set(consoleErrors)];

      } catch (err) {
        routeResult.httpStatus = 500;
        routeResult.error = err.message;
      } finally {
        if (page) await page.close().catch(() => {});
      }

      // Compute visual score
      let score = 10;
      if (routeResult.hasAnyOverflow) score -= 4;
      if (routeResult.httpStatus >= 400) score -= 5;
      if (routeResult.consoleErrors.length > 0) score -= 1;
      if (routeResult.visualObservations.length > 0) score -= 1;
      routeResult.visualScore = Math.max(1, score);

      results[idx] = routeResult;
      completedCount++;

      if (completedCount % 10 === 0 || routeResult.hasAnyOverflow || routeResult.httpStatus >= 400) {
        console.log(`[Worker ${workerId}] [${completedCount}/${routes.length}] ${r.url} -> 360px: ${routeResult.viewports.mobile_360?.overflowPx || 0}px, 390px: ${routeResult.viewports.mobile_390?.overflowPx || 0}px, 768px: ${routeResult.viewports.tablet_768?.overflowPx || 0}px, 1440px: ${routeResult.viewports.desktop_1440?.overflowPx || 0}px, Status: ${routeResult.httpStatus}`);
      }
    }
  }

  const workers = Array.from({ length: CONCURRENCY }, (_, i) => worker(i + 1));
  await Promise.all(workers);
  await browser.close();

  fs.writeFileSync("docs/audits/exhaustive_verification_results.json", JSON.stringify(results, null, 2), "utf-8");
  console.log("=== INDEPENDENT VERIFICATION COMPLETED ===");
  console.log(`Total Routes Verified: ${results.length}`);
  const overflows = results.filter(r => r.hasAnyOverflow);
  console.log(`Total Overflows Detected Across All 5 Viewports: ${overflows.length}`);
}

runVerification().catch(console.error);
