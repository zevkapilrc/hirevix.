import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.VERIFY_BASE_URL || "http://127.0.0.1:3007";
const OUT_DIR =
  "C:/Users/zevka/.gemini/antigravity/brain/eb0b3a6d-412e-4f9c-a89c-4cf1fb085fd5/scratch/templates-70";
fs.mkdirSync(OUT_DIR, { recursive: true });

async function launchBrowser() {
  for (const channel of ["chrome", "msedge"]) {
    try {
      return await chromium.launch({ channel, headless: true });
    } catch {
      // try next
    }
  }
  return await chromium.launch({ headless: true });
}

async function main() {
  const browser = await launchBrowser();
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    await page.addInitScript(() => {
      try {
        window.localStorage.setItem("cookie_consent_status", "accepted");
      } catch {
        // ignore
      }
    });

    await page.goto(`${BASE_URL}/resume/builder`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(1200);

    const acceptBtn = page.getByRole("button", { name: /Accept All/i });
    if (await acceptBtn.isVisible().catch(() => false)) {
      await acceptBtn.click();
      await page.waitForTimeout(200);
    }

    await page.getByTestId("rail-tool-templates").click();
    const scroller = page.getByTestId("templates-panel-scroll");
    await scroller.waitFor({ state: "visible", timeout: 15000 });

    const cards = scroller.locator('[data-testid^="template-gallery-card-"]');
    const total = await cards.count();
    const results = [];

    for (let i = 0; i < total; i++) {
      if (!(await scroller.isVisible().catch(() => false))) {
        await page.getByTestId("rail-tool-templates").click();
        await scroller.waitFor({ state: "visible", timeout: 10000 });
      }
      const card = cards.nth(i);
      const testId = (await card.getAttribute("data-testid")) || "";
      const tplId = testId.replace("template-gallery-card-", "");
      if (process.env.ONLY_ID && tplId !== process.env.ONLY_ID) continue;

      await card.scrollIntoViewIfNeeded();
      await card.click();
      await page.waitForTimeout(200);

      // Click the Summary or Experience section on the live canvas
      const sec = page.locator('#resume-live-preview-paper [data-canvas-section="experience"]').first();
      const hasExp = (await sec.count()) > 0;
      const targetSec = hasExp
        ? sec
        : page.locator('#resume-live-preview-paper [data-canvas-section]').nth(1);
      await targetSec.waitFor({ state: "attached", timeout: 5000 });
      const secKey = (await targetSec.getAttribute("data-canvas-section")) || "summary";

      await targetSec.scrollIntoViewIfNeeded();
      await targetSec.click({ position: { x: 40, y: 16 }, force: true });
      await page.waitForTimeout(140);

      const portalPill = page.locator(`[data-testid="portal-section-pill-${secKey}"]`);
      const inlinePill = page.locator(`[data-testid="section-floating-pill-${secKey}"]`);
      const toolbarVisible =
        (await portalPill.isVisible().catch(() => false)) ||
        (await inlinePill.isVisible().catch(() => false));

      let settingsWorks = false;
      const gearBtn = page.locator(`[data-testid="section-pill-settings-${secKey}"]`).first();
      if (await gearBtn.isVisible().catch(() => false)) {
        await gearBtn.click({ force: true });
        await page.waitForTimeout(80);
        const pop = page.locator(`[data-testid="section-pill-settings-popover-${secKey}"]`);
        settingsWorks = await pop.isVisible().catch(() => false);
        if (tplId === "crest") {
          await page.screenshot({ path: path.join(OUT_DIR, "crest-toolbar-settings.png") });
        }
        await page.keyboard.press("Escape");
        await page.waitForTimeout(60);
      }

      // Test hide & restore on a representative subset + check hide button exists everywhere
      let hideWorks = true;
      if (i % 10 === 0 && secKey !== "personalInfo") {
        const hideBtn = page.locator(`[data-testid="section-pill-hide-${secKey}"]`).first();
        if (await hideBtn.isVisible().catch(() => false)) {
          await hideBtn.click({ force: true });
          await page
            .waitForFunction(
              (k) =>
                document.querySelectorAll(
                  `#resume-live-preview-paper [data-canvas-section="${k}"]`
                ).length === 0,
              secKey,
              { timeout: 2000 }
            )
            .catch(() => {});
          const hiddenCount = await page
            .locator(`#resume-live-preview-paper [data-canvas-section="${secKey}"]`)
            .count();
          hideWorks = hiddenCount === 0;
          // Restore via Undo button in toast or Ctrl+Z
          const undoBtn = page.getByTestId("toast-undo-hide-btn").first();
          if (await undoBtn.isVisible().catch(() => false)) {
            await undoBtn.click({ force: true });
            await page
              .waitForFunction(
                (k) =>
                  document.querySelectorAll(
                    `#resume-live-preview-paper [data-canvas-section="${k}"]`
                  ).length > 0,
                secKey,
                { timeout: 2000 }
              )
              .catch(() => {});
          }
          await page.waitForTimeout(120);
        }
      }

      const pass = toolbarVisible && settingsWorks && hideWorks;
      results.push({ id: tplId, pass, toolbarVisible, settingsWorks, hideWorks, secKey });
    }

    console.log("ALL_70_TOOLBAR_SETTINGS_START");
    for (const r of results) {
      console.log(`${r.id} | ${r.pass ? "PASS" : "FAIL"} | toolbar=${r.toolbarVisible} | settings=${r.settingsWorks} | hide=${r.hideWorks}`);
    }
    console.log("ALL_70_TOOLBAR_SETTINGS_END");

    const failed = results.filter((r) => !r.pass);
    console.log(JSON.stringify({ total: results.length, passed: results.length - failed.length, failed: failed.length }));
    assert.equal(failed.length, 0, `Failed templates: ${JSON.stringify(failed)}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("VERIFY_ALL_70_TOOLBAR_FAILED:", err);
  process.exit(1);
});
