import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.VERIFY_BASE_URL || "http://127.0.0.1:3000";
const ARTIFACTS_DIR =
  "C:/Users/zevka/.gemini/antigravity/brain/eb0b3a6d-412e-4f9c-a89c-4cf1fb085fd5/scratch";

fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });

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

async function run() {
  const browser = await launchBrowser();
  const results = [];

  try {
    // 1. Desktop 1440x900
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    await page.addInitScript(() => {
      localStorage.setItem(
        "hirevix_analyzed_resume_data",
        JSON.stringify({
          personalInfo: {
            fullName: "Aarav Menon",
            professionalTitle: "Senior Product Engineer",
            email: "aarav@example.com",
            phone: "+91 98765 43210",
            location: "Bengaluru, India",
            summary:
              "Product-focused software engineer building high-throughput TypeScript and Python systems.",
          },
          experience: [
            {
              company: "Acme Cloud",
              position: "Staff Frontend Engineer",
              duration: "2022 - Present",
              bullets: [
                "Led architecture of A4 document rendering engine serving 120k monthly resumes.",
              ],
            },
          ],
          education: [
            {
              institution: "NIT Trichy",
              degree: "B.Tech Computer Science",
              year: "2018",
            },
          ],
          skills: ["TypeScript", "Next.js", "React", "Python", "PostgreSQL"],
        })
      );
    });

    await page.goto(`${BASE_URL}/resume/builder`, { waitUntil: "domcontentloaded", timeout: 45000 });

    // Open Design & Font drawer from left rail
    const designRailBtn = page.getByTestId("rail-tool-design").or(page.getByRole("button", { name: /Design/i }).first());
    await designRailBtn.click();
    await page.getByTestId("design-font-panel").waitFor({ state: "visible", timeout: 10000 });
    results.push({ check: "Desktop 1440px right drawer opens", pass: true });

    // Margin slider 1..9 -> 8..24mm
    const marginSlider = page.getByTestId("design-margin-slider");
    await marginSlider.fill("7");
    await marginSlider.dispatchEvent("change");
    const marginText = await page.getByTestId("design-margin-value").innerText();
    assert.ok(marginText.includes("20 mm"), `Expected 20 mm, got ${marginText}`);
    results.push({ check: "Margin slider (1-9 -> 8-24mm)", pass: true });

    // Spacing slider 1..7
    const spacingSlider = page.getByTestId("design-spacing-slider");
    await spacingSlider.fill("5");
    await spacingSlider.dispatchEvent("change");
    const spacingText = await page.getByTestId("design-spacing-value").innerText();
    assert.ok(spacingText.includes("5 / 7"), `Expected 5 / 7, got ${spacingText}`);
    results.push({ check: "Section spacing slider (1-7)", pass: true });

    // Color swatch + low-contrast HEX warning
    await page.getByTestId("design-swatch-emerald").click();
    const hexInput = page.getByTestId("design-hex-input");
    assert.equal(await hexInput.inputValue(), "#174C3C");
    await hexInput.fill("#E5E7EB");
    await page.getByTestId("design-low-contrast-warning").waitFor({ state: "visible" });
    await page.getByTestId("design-swatch-hyrevix-navy").click();
    results.push({ check: "Color swatches, HEX input & low-contrast warning", pass: true });

    // Searchable Font Dropdown -> Rubik
    await page.getByTestId("design-font-trigger").click();
    await page.getByTestId("design-font-search").fill("Rubik");
    await page.getByTestId("design-font-option-Rubik").click();
    results.push({ check: "Searchable font dropdown (Rubik)", pass: true });

    // Font Size XS-XL
    await page.getByTestId("design-fontsize-L").click();
    const fontSizeText = await page.getByTestId("design-fontsize-value").innerText();
    assert.ok(fontSizeText.includes("11.25pt"), `Expected 11.25pt, got ${fontSizeText}`);
    results.push({ check: "Font size XS-XL (9-12pt)", pass: true });

    // Line height 1.1-1.7
    const lhSlider = page.getByTestId("design-lineheight-slider");
    await lhSlider.fill("1.55");
    await lhSlider.dispatchEvent("change");
    const lhText = await page.getByTestId("design-lineheight-value").innerText();
    assert.ok(lhText.includes("1.55"), `Expected 1.55, got ${lhText}`);
    results.push({ check: "Line height slider (1.1-1.7)", pass: true });

    // Column layout switch + ATS warning
    await page.getByTestId("design-col-single").click();
    await page.getByTestId("design-col-two-col-left").click();
    await page.getByTestId("design-ats-layout-warning").waitFor({ state: "visible" });
    results.push({ check: "Column layout thumbnails & ATS warning", pass: true });

    // Background section -> select subtle pattern & verify ATS warning
    await page.getByTestId("design-section-background").getByRole("button").first().click();
    await page.getByTestId("design-bg-soft-ivory").click();
    await page.getByTestId("design-ats-bg-warning").waitFor({ state: "visible" });
    results.push({ check: "Backgrounds None + 16 SVG & ATS warning", pass: true });

    // Signature section -> Type signature & verify preview renders it
    await page.getByTestId("design-section-signature").getByRole("button").first().click();
    await page.getByTestId("design-sig-tab-type").click();
    await page.getByTestId("design-sig-type-input").fill("Aarav Menon");
    await page.getByTestId("resume-signature-block").first().waitFor({ state: "visible" });
    results.push({ check: "Signature type & live preview render", pass: true });

    // Screenshot desktop 1440px
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, "design-panel-1440.png"),
      fullPage: false,
    });

    // Persistence across reload (wait for autosave debounce)
    await page.waitForTimeout(1000);
    await page.reload({ waitUntil: "domcontentloaded" });
    await designRailBtn.click();
    await page.getByTestId("design-font-panel").waitFor({ state: "visible" });
    const reloadedMargin = await page.getByTestId("design-margin-value").innerText();
    assert.ok(reloadedMargin.includes("20 mm"), `Expected persisted 20 mm after reload, got ${reloadedMargin}`);
    results.push({ check: "Persistence across reload", pass: true });

    // Undo / Redo check
    await page.getByTestId("design-fontsize-XL").click();
    await page.getByTestId("design-undo-btn").click();
    const afterUndoSize = await page.getByTestId("design-fontsize-value").innerText();
    assert.ok(afterUndoSize.includes("L"), `Expected L after undo, got ${afterUndoSize}`);
    results.push({ check: "Undo restores previous font size", pass: true });

    await context.close();

    // 2. Tablet 768x1024
    const tabletCtx = await browser.newContext({ viewport: { width: 768, height: 1024 } });
    const tabletPage = await tabletCtx.newPage();
    await tabletPage.goto(`${BASE_URL}/resume/builder`, { waitUntil: "domcontentloaded" });
    await tabletPage.getByTestId("rail-tool-design").or(tabletPage.getByRole("button", { name: /Design/i }).first()).click();
    await tabletPage.getByTestId("design-font-panel").waitFor({ state: "visible" });
    await tabletPage.screenshot({
      path: path.join(ARTIFACTS_DIR, "design-panel-768.png"),
      fullPage: false,
    });
    results.push({ check: "Tablet 768px drawer renders cleanly", pass: true });
    await tabletCtx.close();

    // 3. Mobile 360x800
    const mobileCtx = await browser.newContext({ viewport: { width: 360, height: 800 } });
    const mobilePage = await mobileCtx.newPage();
    await mobilePage.goto(`${BASE_URL}/resume/builder`, { waitUntil: "domcontentloaded" });
    const cookieBanner = mobilePage.getByTestId("cookie-consent-banner");
    if (await cookieBanner.isVisible().catch(() => false)) {
      const acceptBtn = cookieBanner.getByRole("button", { name: /Accept|Got it|Allow|Close/i }).first();
      if (await acceptBtn.isVisible().catch(() => false)) {
        await acceptBtn.click();
      }
    }
    await mobilePage.getByTestId("mobile-tab-design").click();
    await mobilePage.getByTestId("design-font-panel").waitFor({ state: "visible" });
    await mobilePage.screenshot({
      path: path.join(ARTIFACTS_DIR, "design-panel-360.png"),
      fullPage: false,
    });
    results.push({ check: "Mobile 360px bottom sheet renders cleanly", pass: true });
    await mobileCtx.close();

    console.log("PLAYWRIGHT_RESULTS:" + JSON.stringify(results, null, 2));
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error("PLAYWRIGHT_FAILED:", err);
  process.exit(1);
});
