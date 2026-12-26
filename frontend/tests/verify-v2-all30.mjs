import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.VERIFY_BASE_URL || "http://127.0.0.1:3006";
const REGISTRY_SRC = fs.readFileSync(
  path.resolve(import.meta.dirname, "../src/modules/templates/v2/registry.ts"),
  "utf8"
);
const ALL_IDS = [...REGISTRY_SRC.matchAll(/^\s*id:\s*"([^"]+)"/gm)].map((m) => m[1]);
const FIXTURES = ["short", "medium", "long"];

async function launchBrowser() {
  for (const channel of ["chrome", "msedge"]) {
    try {
      return await chromium.launch({ channel, headless: true });
    } catch {
      // try next browser channel
    }
  }
  return await chromium.launch({ headless: true });
}

async function main() {
  assert.equal(ALL_IDS.length, 30, `Expected 30 templates, found ${ALL_IDS.length}`);
  const browser = await launchBrowser();
  const failures = [];
  let passed = 0;

  try {
    const context = await browser.newContext({ viewport: { width: 1200, height: 1200 } });
    const page = await context.newPage();

    for (const tpl of ALL_IDS) {
      for (const fixture of FIXTURES) {
        try {
          await page.goto(
            `${BASE_URL}/resume/v2-preview?template=${tpl}&fixture=${fixture}&size=a4`,
            { waitUntil: "domcontentloaded", timeout: 30000 }
          );
          await page.waitForSelector(`[data-v2-template-id="${tpl}"]`, { timeout: 10000 });
          const metrics = await page.evaluate((id) => {
            const el = document.querySelector(`[data-v2-template-id="${id}"]`);
            if (!el) return null;
            const visibleHttps = Array.from(el.querySelectorAll("a")).some((a) =>
              /^https?:\/\//i.test((a.textContent || "").trim())
            );
            return {
              sw: el.scrollWidth,
              cw: el.clientWidth,
              sh: el.scrollHeight,
              hasTamil: (el.textContent || "").includes("தமிழ்"),
              visibleHttps,
            };
          }, tpl);

          assert.ok(metrics, "missing root");
          assert.ok(metrics.sw <= metrics.cw + 2, `overflow ${metrics.sw} > ${metrics.cw}`);
          assert.ok(!metrics.visibleHttps, "visible https:// found");
          if (fixture !== "short") assert.ok(metrics.hasTamil, "Tamil missing");
          passed += 1;
        } catch (err) {
          failures.push({ tpl, fixture, error: err instanceof Error ? err.message : String(err) });
        }
      }
    }

    // Verify gallery page loads all 30 live cards
    await page.goto(`${BASE_URL}/resume/v2-gallery`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForSelector('[data-testid="v2-card-hv-ats-ledger"]', { timeout: 10000 });
    const galleryCount = await page.locator('[data-testid^="v2-card-hv-"]').count();
    assert.equal(galleryCount, 30, `Gallery must show 30 live cards, got ${galleryCount}`);

    console.log(
      JSON.stringify({ totalCombos: ALL_IDS.length * FIXTURES.length, passed, failures, galleryCount }, null, 2)
    );
    if (failures.length > 0) process.exit(1);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("VERIFY_V2_ALL30_FAILED:", err);
  process.exit(1);
});
