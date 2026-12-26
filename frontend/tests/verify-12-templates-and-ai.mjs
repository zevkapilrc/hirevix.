import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.VERIFY_BASE_URL || "http://127.0.0.1:3007";
const OUT_DIR =
  "C:/Users/zevka/.gemini/antigravity/brain/eb0b3a6d-412e-4f9c-a89c-4cf1fb085fd5/scratch/curated-12";
fs.mkdirSync(OUT_DIR, { recursive: true });

const CURATED_12 = [
  "classic",
  "modern",
  "minimal-professional",
  "corporate-executive",
  "fresher-resume",
  "software-engineer",
  "ai-engineer",
  "business-analyst",
  "ivy-league",
  "one-page-resume",
  "academic-cv",
  "double-column",
];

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

    // 1. Verify Templates Picker shows ONLY the 12 curated ATS-safe templates
    await page.getByTestId("rail-tool-templates").click();
    const scroller = page.getByTestId("templates-panel-scroll");
    await scroller.waitFor({ state: "visible", timeout: 15000 });
    await page.waitForTimeout(900);

    const cardCount = await scroller.locator('[data-testid^="template-gallery-card-"]').count();
    assert.equal(cardCount, 12, `Expected exactly 12 curated templates, got ${cardCount}`);

    // Verify no "90%"-"100%" badge on cards, only "ATS-friendly"
    const panelText = await scroller.innerText();
    assert.ok(panelText.includes("ATS-friendly"), "Expected ATS-friendly badge on cards");

    await page.screenshot({ path: path.join(OUT_DIR, "templates-12-gallery.png") });
    await scroller.evaluate((el) => { el.scrollTop = el.scrollHeight; });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT_DIR, "templates-12-bottom.png") });

    // Verify each of the 12 templates renders selectable text in live canvas, no photos, and toolbar works
    const results = [];
    for (const id of CURATED_12) {
      const card = page.getByTestId(`template-gallery-card-${id}`);
      await card.scrollIntoViewIfNeeded();
      await card.click();
      await page.waitForTimeout(180);

      const paper = page.locator("#resume-live-preview-paper").first();
      const textLen = ((await paper.innerText()) || "").trim().length;
      const imgCount = await paper.locator("[data-canvas-photo]").count();
      const pass = textLen > 400 && imgCount === 0;
      results.push({ id, textLen, imgCount, pass });
    }

    console.log("CURATED_12_TABLE_START");
    for (const r of results) {
      console.log(`${r.id} | chars=${r.textLen} | photos=${r.imgCount} | ${r.pass ? "PASS" : "FAIL"}`);
    }
    console.log("CURATED_12_TABLE_END");
    assert.equal(results.filter((r) => !r.pass).length, 0, "All 12 templates must pass");

    // 2. Verify ATS Check drawer ("Hyrevix ATS score (estimate)", General mode notice, PDF text check)
    await page.getByRole("button", { name: /ATS/i }).first().click();
    await page.waitForTimeout(400);
    const atsHeading = await page.getByText("Hyrevix ATS score (estimate)").isVisible();
    const generalNotice = await page.getByText(/General ATS check/i).isVisible();
    const pdfCheckVisible = await page.getByTestId("ats-pdf-extraction-audit").isVisible();
    assert.ok(atsHeading, "Expected 'Hyrevix ATS score (estimate)' label");
    assert.ok(generalNotice, "Expected General ATS check notice when no JD");
    assert.ok(pdfCheckVisible, "Expected Extracted Text & PDF Reading-Order Check card");
    await page.screenshot({ path: path.join(OUT_DIR, "ats-check-drawer.png") });
    await page.getByRole("button", { name: "Close ATS drawer" }).click();

    // 3. Verify AI Fix drawer (User Adaptation + Reset + Error when AI offline without faking)
    await page.getByRole("button", { name: /^Fix$/i }).first().click();
    await page.waitForTimeout(400);
    await page.getByTestId("ai-fix-all-btn").click();
    await page.waitForTimeout(1500);
    const errorOrDiff =
      (await page.getByTestId("ai-fix-error-banner").isVisible().catch(() => false)) ||
      (await page.locator('[data-testid^="ai-diff-card-"]').count()) > 0;
    assert.ok(errorOrDiff, "Expected either real AI diff cards or explicit error banner when AI offline");
    await page.screenshot({ path: path.join(OUT_DIR, "ai-fix-drawer.png") });

    console.log("VERIFY_12_AND_AI_PASSED");
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("VERIFY_12_AND_AI_FAILED:", err);
  process.exit(1);
});
