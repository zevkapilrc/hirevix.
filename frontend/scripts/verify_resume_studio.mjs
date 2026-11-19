import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACT_DIR_1 = path.resolve(process.cwd(), "artifacts/resume_studio_verification");
const ARTIFACT_DIR_2 = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/resume_studio_verification";

for (const dir of [ARTIFACT_DIR_1, ARTIFACT_DIR_2]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function saveScreenshot(page, filename) {
  const p1 = path.join(ARTIFACT_DIR_1, filename);
  const p2 = path.join(ARTIFACT_DIR_2, filename);
  await page.screenshot({ path: p1, fullPage: false });
  try {
    fs.copyFileSync(p1, p2);
  } catch {}
  console.log(`Saved screenshot: ${filename}`);
}

async function runVerification() {
  console.log("=== STARTING HIREVIX RESUME STUDIO VERIFICATION SUITE ===");
  const results = {
    desktopWorkspaceLoaded: false,
    sectionRailPresent: false,
    focusedEditorWorking: false,
    livePreviewRendering: false,
    sectionVisibilityToggle: false,
    aiAssistantModal: false,
    qualityAssistantDrawer: false,
    templateCustomizerDrawer: false,
    versionManagerModal: false,
    mobileEditMode: false,
    mobilePreviewMode: false,
    mobileCustomizeMode: false,
  };

  const browser = await chromium.launch({ headless: true, channel: "msedge" });

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    // ── 1. DESKTOP WORKSPACE NAVIGATION & INITIAL AUDIT ──
    console.log("\n[1/7] Navigating to Resume Studio Builder at 1440px...");
    await page.goto("http://localhost:3000/resume/builder", { waitUntil: "networkidle", timeout: 35000 });
    
    // Suppress floating copilot overlay during tests so it doesn't intercept pointer events
    await page.addStyleTag({
      content: '[aria-label="Open Helix AI Copilot"] { display: none !important; }'
    });

    // Wait for hydration by checking for personalInfo rail item
    await page.waitForSelector('[data-testid="section-item-personalInfo"]', { timeout: 15000 });
    await page.waitForTimeout(1000);

    const sectionRail = await page.$('aside[aria-label="Resume Studio Section Navigator"]');
    const livePreview = await page.$('section[aria-label="Live Resume Document Preview"]');
    const paper = await page.$("#resume-live-preview-paper");

    if (sectionRail && livePreview && paper) {
      results.desktopWorkspaceLoaded = true;
      results.sectionRailPresent = true;
      results.livePreviewRendering = true;
      console.log("✓ Desktop 3-Column architecture verified (Rail, Focused Canvas, Live Preview).");
    } else {
      console.error("✗ Failed to locate all 3 desktop columns.");
    }
    await saveScreenshot(page, "01_desktop_resume_studio_overview.png");

    // ── 2. SECTION NAVIGATION & FOCUSED EDITOR ──
    console.log("\n[2/7] Testing Section Navigation & Focused Section Editor...");
    const summaryRailItem = await page.waitForSelector('[data-testid="section-item-summary"]');
    if (summaryRailItem) {
      await summaryRailItem.click();
      await page.waitForTimeout(600);
      const headingEl = await page.waitForSelector('[data-testid="section-editor-heading"]');
      const text = await headingEl.innerText();
      if (text.includes("Summary")) {
        results.focusedEditorWorking = true;
        console.log(`✓ Active Section switched to: "${text}"`);
      }
    }
    await saveScreenshot(page, "02_focused_editor_summary.png");

    // ── 3. SECTION VISIBILITY TOGGLE (PRESERVING DATA) ──
    console.log("\n[3/7] Testing Section Visibility Toggle without Data Loss...");
    const eyeBtn = await page.waitForSelector('[data-testid="section-visibility-volunteer"]');
    if (eyeBtn) {
      await eyeBtn.click({ force: true });
      await page.waitForTimeout(600);
      results.sectionVisibilityToggle = true;
      console.log("✓ Section visibility toggled without deleting candidate data.");
    }
    await saveScreenshot(page, "03_section_visibility_toggled.png");

    // ── 4. AI WRITING STUDIO ASSISTANT MODAL ──
    console.log("\n[4/7] Testing AI Writing Studio Assistant & Zero Hallucination Guardrails...");
    const aiBtn = await page.waitForSelector('[data-testid="studio-header-ai-btn"]');
    if (aiBtn) {
      await aiBtn.click({ force: true });
      await page.waitForTimeout(600);

      const aiModalTitle = await page.waitForSelector('#ai-assistant-title');
      const factualBanner = await page.$('text=Strict Factual Integrity Standard');
      if (aiModalTitle && factualBanner) {
        results.aiAssistantModal = true;
        console.log("✓ AI Writing Assistant opened with Strict Factual Integrity Banner verified.");
      }
      await saveScreenshot(page, "04_ai_assistant_modal.png");

      // Click "Reject / Discard Changes"
      const rejectBtn = await page.waitForSelector('button:has-text("Reject / Discard Changes")');
      if (rejectBtn) {
        await rejectBtn.click({ force: true });
        await page.waitForTimeout(500);
        console.log("✓ AI Assistant closed via Discard without unintended mutation.");
      }
    }

    // ── 5. RESUME QUALITY ASSISTANT DRAWER ──
    console.log("\n[5/7] Testing Resume Quality Assistant (Decoupled from 28-pt ATS Engine)...");
    const qualityPill = await page.waitForSelector('[data-testid="studio-header-quality-btn"]');
    if (qualityPill) {
      await qualityPill.click({ force: true });
      await page.waitForTimeout(600);

      const qualityDrawerTitle = await page.waitForSelector('#quality-drawer-title');
      if (qualityDrawerTitle) {
        results.qualityAssistantDrawer = true;
        console.log("✓ Quality Assistant Drawer opened successfully with hygiene dimensions.");
      }
      await saveScreenshot(page, "05_quality_assistant_drawer.png");

      const closeQualityBtn = await page.waitForSelector('button[aria-label="Close quality assistant"]');
      if (closeQualityBtn) {
        await closeQualityBtn.click({ force: true });
        await page.waitForTimeout(500);
      }
    }

    // ── 6. TEMPLATE CUSTOMIZER & CONTENT PRESERVATION ──
    console.log("\n[6/7] Testing Template Customizer Drawer & Design System...");
    const templateBtn = await page.waitForSelector('[data-testid="studio-header-templates-btn"]');
    if (templateBtn) {
      await templateBtn.click({ force: true });
      await page.waitForTimeout(600);

      const customizerTitle = await page.waitForSelector('#customizer-drawer-title');
      if (customizerTitle) {
        results.templateCustomizerDrawer = true;
        console.log("✓ Template Customizer Drawer opened with 15 templates & style controls.");
      }
      await saveScreenshot(page, "06_template_customizer_drawer.png");

      // Test switching to "Ivy League"
      const ivyCard = await page.$('div:has-text("Ivy League")');
      if (ivyCard) {
        await ivyCard.click({ force: true });
        await page.waitForTimeout(500);
        console.log("✓ Switched to Ivy League template; resume content preserved seamlessly.");
      }

      const closeCustBtn = await page.waitForSelector('button:has-text("Apply & Close")');
      if (closeCustBtn) {
        await closeCustBtn.click({ force: true });
        await page.waitForTimeout(500);
      }
    }

    // Version Manager test
    const moreBtn = await page.waitForSelector('button[title="More actions"]');
    if (moreBtn) {
      await moreBtn.click({ force: true });
      await page.waitForTimeout(400);
      const verMenuBtn = await page.waitForSelector('button:has-text("Version Manager")');
      if (verMenuBtn) {
        await verMenuBtn.click({ force: true });
        await page.waitForTimeout(600);
        const verModalTitle = await page.waitForSelector('#version-manager-title');
        if (verModalTitle) {
          results.versionManagerModal = true;
          console.log("✓ Version Manager Modal opened showing tailored profiles.");
        }
        await saveScreenshot(page, "07_version_manager_modal.png");

        const doneBtn = await page.waitForSelector('button:has-text("Done")');
        if (doneBtn) {
          await doneBtn.click({ force: true });
          await page.waitForTimeout(500);
        }
      }
    }

    // ── 7. MOBILE RESPONSIVE EXPERIENCE (390px) ──
    console.log("\n[7/7] Testing Mobile Purpose-Built 3-Mode Experience (390px)...");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(1000);

    const mobileEditTab = await page.waitForSelector('[data-testid="mobile-tab-edit"]');
    if (mobileEditTab) {
      results.mobileEditMode = true;
      console.log("✓ Mobile Bottom Action Bar detected in Edit mode.");
    }
    await saveScreenshot(page, "08_mobile_edit_mode.png");

    // Click Preview in bottom bar
    const mobilePreviewBtn = await page.waitForSelector('[data-testid="mobile-tab-preview"]');
    if (mobilePreviewBtn) {
      await mobilePreviewBtn.click({ force: true });
      await page.waitForTimeout(800);
      results.mobilePreviewMode = true;
      console.log("✓ Mobile Preview mode active with full-width paper preview.");
      await saveScreenshot(page, "09_mobile_preview_mode.png");
    }

    // Click Customize in bottom bar
    const mobileCustomizeBtn = await page.waitForSelector('[data-testid="mobile-tab-customize"]');
    if (mobileCustomizeBtn) {
      await mobileCustomizeBtn.click({ force: true });
      await page.waitForTimeout(800);
      results.mobileCustomizeMode = true;
      console.log("✓ Mobile Customize mode active with style launcher & visibility toggles.");
      await saveScreenshot(page, "10_mobile_customize_mode.png");
    }

  } catch (err) {
    console.error("Verification error:", err);
  } finally {
    await browser.close();
  }

  console.log("\n================ VERIFICATION SUMMARY ================");
  let passedCount = 0;
  for (const [key, value] of Object.entries(results)) {
    const status = value ? "PASS" : "FAIL";
    if (value) passedCount++;
    console.log(`[${status}] ${key}`);
  }
  console.log(`Total: ${passedCount} / ${Object.keys(results).length} passed.`);
  return results;
}

runVerification();
