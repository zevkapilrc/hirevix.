const path = require("path");
const fs = require("fs");

async function main() {
  const pw = require(path.join(__dirname, "../frontend/node_modules/playwright"));
  const outputDir = path.join(__dirname, "../design/screens");

  const routes = [
    { slug: "home", path: "/" },
    { slug: "analyze", path: "/resume/analyze" },
    { slug: "templates", path: "/templates" },
    { slug: "tools", path: "/tools" },
    { slug: "pricing", path: "/pricing" },
    { slug: "maintenance", path: "/maintenance" },
  ];

  const browser = await pw.chromium.launch({ channel: "msedge", headless: true });
  const context = await browser.newContext({ viewport: { width: 360, height: 800 } });
  const page = await context.newPage();

  for (const r of routes) {
    const filename = `${r.slug}-360x800.png`;
    const filePath = path.join(outputDir, filename);
    console.log(`Capturing ${r.slug} at 360x800...`);
    try {
      await page.goto(`http://localhost:3000${r.path}`, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.waitForTimeout(1000);
      await page.screenshot({ path: filePath });
      console.log(`  [OK] Saved ${filename}`);
    } catch (e) {
      console.warn(`  [WARN] ${filename}:`, e.message);
    }
  }

  await browser.close();
  console.log("360x800 capture done.");
}

main();
