const path = require("path");
const fs = require("fs");

async function main() {
  let chromium;
  try {
    const pw = require(path.join(__dirname, "../frontend/node_modules/playwright"));
    chromium = pw.chromium;
  } catch (err) {
    console.error("Could not load playwright:", err.message);
    process.exit(1);
  }

  const outputDir = path.join(__dirname, "../design/screens");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const breakpoints = [
    { name: "360x800", width: 360, height: 800 },
    { name: "390x844", width: 390, height: 844 },
    { name: "768x1024", width: 768, height: 1024 },
    { name: "1280x800", width: 1280, height: 800 },
    { name: "1920x1080", width: 1920, height: 1080 },
  ];

  const routes = [
    { slug: "home", path: "/" },
    { slug: "analyze", path: "/resume/analyze" },
    { slug: "templates", path: "/templates" },
    { slug: "tools", path: "/tools" },
    { slug: "pricing", path: "/pricing" },
    { slug: "about", path: "/about" },
    { slug: "signin", path: "/signin" },
    { slug: "maintenance", path: "/maintenance" },
    { slug: "design-system", path: "/design-system" },
  ];

  console.log("Launching Microsoft Edge headless via Playwright...");
  const browser = await chromium.launch({
    channel: "msedge",
    headless: true,
  });

  const baseUrl = "http://localhost:3000";

  for (const bp of breakpoints) {
    console.log(`\n=== Capturing breakpoint: ${bp.name} (${bp.width}x${bp.height}) ===`);
    const context = await browser.newContext({
      viewport: { width: bp.width, height: bp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    for (const r of routes) {
      const url = `${baseUrl}${r.path}`;
      const filename = `${r.slug}-${bp.name}.png`;
      const filePath = path.join(outputDir, filename);

      try {
        console.log(`Navigating to ${url}...`);
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 15000 });
        await page.waitForTimeout(1000); // Allow animations & fonts to settle
        await page.screenshot({ path: filePath, fullPage: false });
        console.log(`  [OK] Saved ${filename}`);
      } catch (e) {
        console.warn(`  [WARN] Failed to capture ${r.slug} at ${bp.name}:`, e.message);
      }
    }

    await context.close();
  }

  await browser.close();
  console.log("\nAll screenshot tasks completed successfully.");
}

main().catch((err) => {
  console.error("Capture process error:", err);
  process.exit(1);
});
