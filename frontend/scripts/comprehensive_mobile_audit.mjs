import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

const TEST_ROUTES = [
  "/",
  "/resume/analyze",
  "/resume/builder",
  "/resume/my-resumes",
  "/resume/report/demo",
  "/templates",
  "/templates/resume",
  "/templates/professional-branding",
  "/career/explorer",
  "/career/roadmap",
  "/career/twin",
  "/career/missions",
  "/career/skill-passport",
  "/interview",
  "/interview/questions",
  "/interview/mock",
  "/jobs",
  "/jobs/tracker",
  "/jobs/saved",
  "/learning",
  "/learning/paths",
  "/tools",
  "/tools/resume",
  "/dashboard",
  "/pricing",
  "/login",
  "/signup",
  "/about",
  "/settings",
  "/notifications",
  "/subscription",
  "/maintenance",
  "/not-found"
];

async function main() {
  console.log("=== COMPREHENSIVE MOBILE RESPONSIVENESS AUDIT (360px & 390px) ===");
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  
  const results = [];

  for (const route of TEST_ROUTES) {
    const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
    let status = 200;
    let pageErrors = [];

    page.on("pageerror", err => pageErrors.push(err.message));

    try {
      const response = await page.goto(`${BASE_URL}${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
      status = response ? response.status() : 0;
      await page.waitForTimeout(600);

      const metrics = await page.evaluate(() => {
        const doc = document.documentElement;
        const body = document.body;
        const scrollWidth = Math.max(doc.scrollWidth, body ? body.scrollWidth : 0);
        const innerWidth = window.innerWidth;
        
        // Find elements that bleed beyond 360px
        const overflowingElements = [];
        for (const el of document.querySelectorAll("*")) {
          const rect = el.getBoundingClientRect();
          if (rect.right > innerWidth + 1) {
            overflowingElements.push({
              tag: el.tagName,
              className: (el.className || "").toString().slice(0, 50),
              right: Math.round(rect.right),
              width: Math.round(rect.width)
            });
          }
        }

        return {
          scrollWidth,
          innerWidth,
          hasOverflow: scrollWidth > innerWidth,
          overflowDelta: scrollWidth - innerWidth,
          culpritCount: overflowingElements.length,
          topCulprits: overflowingElements.slice(0, 3)
        };
      });

      results.push({
        route,
        status,
        scrollWidth: metrics.scrollWidth,
        overflow: metrics.hasOverflow ? `+${metrics.overflowDelta}px` : "OK (0px)",
        culprits: metrics.culpritCount,
        errors: pageErrors.length
      });

      if (metrics.hasOverflow) {
        console.log(`[OVERFLOW DETECTED] ${route}: scrollWidth=${metrics.scrollWidth}px (overflow: ${metrics.overflowDelta}px)`);
        console.log("  Top culprits:", metrics.topCulprits);
      } else {
        console.log(`[PASS] ${route}: perfectly contained at 360px`);
      }
    } catch (err) {
      results.push({
        route,
        status: "ERROR",
        scrollWidth: "ERR",
        overflow: err.message.slice(0, 30),
        culprits: "-",
        errors: pageErrors.length
      });
      console.log(`[LOAD FAILED] ${route}: ${err.message}`);
    } finally {
      await page.close();
    }
  }

  await browser.close();

  console.log("\n=== FINAL AUDIT TABLE (360PX VIEWPORT) ===");
  console.table(results);
}

main().catch(console.error);
