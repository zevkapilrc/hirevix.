import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const REPO_ARTIFACT_DIR = "c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/artifacts/mobile_responsive_verification";
const BRAIN_ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/mobile_responsive_verification";

for (const dir of [REPO_ARTIFACT_DIR, BRAIN_ARTIFACT_DIR]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function saveScreenshot(page, filename) {
  const repoPath = path.join(REPO_ARTIFACT_DIR, filename);
  const brainPath = path.join(BRAIN_ARTIFACT_DIR, filename);
  await page.screenshot({ path: repoPath, fullPage: false });
  fs.copyFileSync(repoPath, brainPath);
  console.log(`[SCREENSHOT] Saved: ${filename}`);
}

const VIEWPORTS = [
  { name: "320px (iPhone SE 1st Gen)", width: 320, height: 568, category: "mobile" },
  { name: "360px (Samsung Galaxy S8)", width: 360, height: 740, category: "mobile" },
  { name: "375px (iPhone SE 2/3)", width: 375, height: 667, category: "mobile" },
  { name: "390px (iPhone 12/13/14/15)", width: 390, height: 844, category: "mobile" },
  { name: "414px (iPhone 11/XR)", width: 414, height: 896, category: "mobile" },
  { name: "430px (iPhone 14/15 Pro Max)", width: 430, height: 932, category: "mobile" },
  { name: "768px (iPad Portrait)", width: 768, height: 1024, category: "tablet" },
  { name: "820px (iPad Air Portrait)", width: 820, height: 1180, category: "tablet" },
  { name: "1024px (iPad Pro / Laptop)", width: 1024, height: 768, category: "laptop" },
  { name: "1280px (Desktop)", width: 1280, height: 800, category: "desktop" },
  { name: "1440px (Desktop Pro)", width: 1440, height: 900, category: "desktop" },
  { name: "1920px (FHD Ultrawide)", width: 1920, height: 1080, category: "ultrawide" },
];

const TEST_ROUTES = [
  { path: "/", name: "Homepage", type: "marketing" },
  { path: "/pricing", name: "Pricing", type: "marketing" },
  { path: "/templates", name: "Templates Directory", type: "marketing" },
  { path: "/login", name: "Login Split-Screen", type: "auth" },
  { path: "/dashboard", name: "Candidate Dashboard", type: "product" },
  { path: "/career", name: "Career Explorer", type: "product" },
  { path: "/career/roadmap", name: "Career Roadmap Timeline", type: "product" },
  { path: "/jobs", name: "Job Discovery", type: "product" },
  { path: "/jobs/tracker", name: "Application Tracker Pipeline", type: "product" },
  { path: "/interview", name: "Interview Arena", type: "product" },
  { path: "/interview/mock", name: "Mock Interview Simulation", type: "product-fullscreen" },
  { path: "/learning", name: "Learning Hub", type: "product" },
  { path: "/admin/overview", name: "Super Admin Overview", type: "admin" },
  { path: "/admin/payments", name: "Admin Payments Ledger", type: "admin" },
];

async function run() {
  console.log("===================================================================");
  console.log("   HIREVIX COMPLETE MOBILE-FIRST RESPONSIVE VERIFICATION SUITE   ");
  console.log("===================================================================");

  console.log("Warming up routes in Next.js development server...");
  for (const r of TEST_ROUTES) {
    try {
      const res = await fetch(`http://localhost:3000${r.path}`);
      console.log(`  [WARMUP] ${r.path.padEnd(20)} -> Status ${res.status}`);
    } catch (e) {
      console.warn(`  [WARMUP ERROR] ${r.path}: ${e.message}`);
    }
  }
  console.log("Warmup complete. Commencing 12-viewport test suite...\n");

  const browser = await chromium.launch({ headless: true, channel: "msedge" });
  const results = [];

  try {
    for (const vp of VIEWPORTS) {
      console.log(`\n>>> Testing Viewport: ${vp.name} (${vp.width}x${vp.height}) <<<`);
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 2,
      });

      const page = await context.newPage();

      for (const route of TEST_ROUTES) {
        const url = `http://localhost:3000${route.path}`;
        try {
          let navSuccess = false;
          for (let attempt = 1; attempt <= 2 && !navSuccess; attempt++) {
            try {
              await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
              await page.waitForTimeout(600);
              navSuccess = true;
            } catch (e) {
              if (attempt === 2) throw e;
              console.log(`  [RETRY] Retrying ${route.path}...`);
              await page.waitForTimeout(1500);
            }
          }

          // Evaluate Horizontal Overflow:
          const overflowCheck = await page.evaluate(() => {
            const docWidth = document.documentElement.clientWidth;
            const scrollWidth = document.documentElement.scrollWidth;
            const bodyWidth = document.body.clientWidth;
            const bodyScrollWidth = document.body.scrollWidth;

            const maxScroll = Math.max(scrollWidth, bodyScrollWidth);
            const clientW = Math.min(docWidth, bodyWidth);
            const delta = maxScroll - clientW;

            return {
              clientW,
              maxScroll,
              delta,
              hasOverflow: delta > 2, // Allow 2px tolerance for subpixel antialiasing
            };
          });

          // Evaluate Bottom Nav Presence / Suppression:
          const navStatus = await page.evaluate(() => {
            const bottomNav = document.querySelector('nav[aria-label="Mobile Bottom Navigation"]');
            if (!bottomNav) return "not_rendered";
            const rect = bottomNav.getBoundingClientRect();
            const isVisible = rect.height > 0 && rect.width > 0;
            return isVisible ? "visible" : "hidden";
          });

          // Check expectation
          let navCompliance = "PASS";
          if (vp.width >= 1024) {
            // Should be hidden on desktop
            if (navStatus === "visible") {
              navCompliance = "WARN_DESKTOP_VISIBLE";
            }
          } else {
            // On mobile (< 1024px)
            if (route.type === "admin" || route.type === "auth" || route.type === "product-fullscreen") {
              if (navStatus === "visible") {
                navCompliance = "FAIL_SHOULD_BE_SUPPRESSED";
              }
            }
          }

          const status = !overflowCheck.hasOverflow ? "PASSED" : "OVERFLOW_DETECTED";
          results.push({
            viewport: vp.name,
            width: vp.width,
            route: route.path,
            name: route.name,
            status,
            delta: overflowCheck.delta,
            bottomNav: navStatus,
            navCompliance,
          });

          console.log(
            `  [${status === "PASSED" ? "PASS" : "FAIL"}] ${route.path.padEnd(20)} | W:${vp.width}px | Overflow: ${overflowCheck.delta}px | BottomNav: ${navStatus}`
          );

          // Capture Key Representative Screenshots
          const shouldCapture =
            (vp.width === 320 && (route.path === "/" || route.path === "/pricing" || route.path === "/dashboard")) ||
            (vp.width === 390 && (route.path === "/" || route.path === "/pricing" || route.path === "/templates" || route.path === "/login" || route.path === "/dashboard" || route.path === "/career/roadmap" || route.path === "/jobs/tracker" || route.path === "/interview/mock" || route.path === "/learning" || route.path === "/admin/overview" || route.path === "/admin/payments")) ||
            (vp.width === 768 && (route.path === "/dashboard" || route.path === "/pricing" || route.path === "/admin/overview")) ||
            (vp.width === 1440 && (route.path === "/" || route.path === "/dashboard" || route.path === "/career/roadmap" || route.path === "/admin/overview"));

          if (shouldCapture) {
            const cleanPath = route.path === "/" ? "homepage" : route.path.replace(/\//g, "-").replace(/^-/, "");
            const filename = `${cleanPath}-${vp.width}px.png`;
            await saveScreenshot(page, filename);
          }
        } catch (err) {
          console.error(`  [ERROR] Failed testing ${route.path} at ${vp.width}px:`, err.message);
          results.push({
            viewport: vp.name,
            width: vp.width,
            route: route.path,
            name: route.name,
            status: "ERROR: " + err.message,
            delta: -1,
            bottomNav: "unknown",
            navCompliance: "ERROR",
          });
        }
      }

      await context.close();
    }

    console.log("\n===================================================================");
    console.log("                     TEST RESULTS SUMMARY                          ");
    console.log("===================================================================");
    const totalTests = results.length;
    const passedTests = results.filter((r) => r.status === "PASSED").length;
    const overflowTests = results.filter((r) => r.status === "OVERFLOW_DETECTED").length;
    const errorTests = results.filter((r) => r.status.startsWith("ERROR")).length;

    console.log(`Total Route-Viewport Tests: ${totalTests}`);
    console.log(`Passed (Zero Overflow):     ${passedTests} / ${totalTests} (${Math.round((passedTests / totalTests) * 100)}%)`);
    console.log(`Overflows Detected:         ${overflowTests}`);
    console.log(`Errors:                     ${errorTests}`);

    // Output JSON results for report generator
    const targetJsonPath = path.resolve(process.cwd(), "..", "docs/mobile_responsive/test_results.json");
    const fallbackJsonPath = path.resolve(process.cwd(), "docs/mobile_responsive/test_results.json");
    const jsonPath = fs.existsSync(path.dirname(targetJsonPath)) ? targetJsonPath : fallbackJsonPath;
    fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
    fs.writeFileSync(jsonPath, JSON.stringify(results, null, 2));
    console.log(`\nSaved full test matrix to ${jsonPath}`);
  } finally {
    await browser.close();
  }
}

run().catch((e) => {
  console.error("Verification suite failed:", e);
  process.exit(1);
});
