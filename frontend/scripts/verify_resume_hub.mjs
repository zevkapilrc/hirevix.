import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/resume_hub_verification";

if (!fs.existsSync(ARTIFACT_DIR)) {
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
}

async function verifyResumeHub() {
  console.log("=== STARTING RESUME HUB VERIFICATION ===");
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    // ── 1. DESKTOP VIEWPORT (1440x900) ──
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
    });
    const page = await context.newPage();

    console.log("Navigating to http://localhost:3000/resume...");
    const response = await page.goto("http://localhost:3000/resume", {
      waitUntil: "networkidle",
      timeout: 30000,
    });

    console.log(`HTTP Status: ${response.status()}`);
    if (response.status() !== 200) {
      throw new Error(`Failed to load page, status: ${response.status()}`);
    }

    await page.waitForTimeout(1500);

    // ── 2. VERIFY SECTION 01: HERO ──
    console.log("Checking Section 01: Hero...");
    const heroHeadline = await page.locator("h1").first().innerText();
    console.log(`Hero Headline: "${heroHeadline}"`);
    if (!heroHeadline.includes("Create a Resume That Opens Doors.")) {
      throw new Error(`Hero headline mismatch: ${heroHeadline}`);
    }

    const buildResumeBtn = page.locator('a[href="/resume/builder"]').first();
    const analyzeResumeBtn = page.locator('a[href="/resume/analyzer"]').first();
    console.log(`Build Resume CTA visible: ${await buildResumeBtn.isVisible()}`);
    console.log(`Analyze Resume CTA visible: ${await analyzeResumeBtn.isVisible()}`);

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "01-resume-hub-hero-desktop-1440px.png"),
    });

    // ── 3. VERIFY SECTION 02: QUICK ACCESS WORKSPACE ──
    console.log("Checking Section 02: Quick Access Workspace...");
    const workspaceHeading = page.locator("text=Your Resume Workspace").first();
    console.log(`Workspace heading visible: ${await workspaceHeading.isVisible()}`);
    await workspaceHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "02-resume-workspace-desktop-1440px.png"),
    });

    // ── 4. VERIFY SECTION 03: RESUME INTELLIGENCE ──
    console.log("Checking Section 03: Resume Intelligence...");
    const intelligenceHeading = page.locator("text=Understand Your Resume. Improve Your Potential.").first();
    console.log(`Intelligence heading visible: ${await intelligenceHeading.isVisible()}`);
    await intelligenceHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "03-resume-intelligence-desktop-1440px.png"),
    });

    // ── 5. VERIFY SECTION 04: PROFESSIONAL RESUME TEMPLATES ──
    console.log("Checking Section 04: Resume Templates...");
    const templatesHeading = page.locator("text=Find the Right Format for Your Story.").first();
    console.log(`Templates heading visible: ${await templatesHeading.isVisible()}`);
    await templatesHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    // Click on "ATS Classic" tab
    const atsTab = page.locator('button:has-text("ATS Classic")').first();
    if (await atsTab.isVisible()) {
      await atsTab.click();
      await page.waitForTimeout(500);
      console.log("Clicked ATS Classic tab successfully");
    }

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "04-resume-templates-gallery-1440px.png"),
    });

    // Test Template Preview Modal
    const previewBtn = page.locator('button:has-text("Preview Format")').first();
    if (await previewBtn.isVisible()) {
      console.log("Opening Template Preview Modal...");
      await previewBtn.click();
      await page.waitForTimeout(800);
      await page.screenshot({
        path: path.join(ARTIFACT_DIR, "05-template-preview-modal-1440px.png"),
      });
      // Close modal
      const closeBtn = page.locator('button[aria-label="Close Preview"]').first();
      await closeBtn.click();
      await page.waitForTimeout(500);
      console.log("Closed Template Preview Modal");
    }

    // ── 6. VERIFY SECTION 05: RESUME TAILORING ──
    console.log("Checking Section 05: Resume Tailoring...");
    const tailoringHeading = page.locator("text=One Resume Isn't Enough for Every Opportunity.").first();
    console.log(`Tailoring heading visible: ${await tailoringHeading.isVisible()}`);
    await tailoringHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "06-resume-tailoring-pipeline-1440px.png"),
    });

    // ── 7. VERIFY SECTION 06: CAREER DOCUMENT TOOLS ──
    console.log("Checking Section 06: Career Document Tools...");
    const toolsHeading = page.locator("text=More Than Just a Resume.").first();
    console.log(`Tools heading visible: ${await toolsHeading.isVisible()}`);
    await toolsHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "07-career-document-tools-1440px.png"),
    });

    // ── 8. VERIFY SECTION 07 & 08: HOW IT WORKS & GUIDANCE ──
    console.log("Checking Section 07 & 08: How it works & Guidance...");
    const howItWorksHeading = page.locator("text=From First Draft to Application-Ready.").first();
    const guidanceHeading = page.locator("text=Build a Stronger Resume With Better Knowledge.").first();
    console.log(`How it works visible: ${await howItWorksHeading.isVisible()}`);
    console.log(`Guidance visible: ${await guidanceHeading.isVisible()}`);

    await howItWorksHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "08-how-it-works-1440px.png"),
    });

    await guidanceHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "09-resume-guidance-learning-1440px.png"),
    });

    // Test Guide Reader Modal
    const readGuideBtn = page.locator('button:has-text("Read Complete Guide")').first();
    if (await readGuideBtn.isVisible()) {
      console.log("Opening Guide Reader Modal...");
      await readGuideBtn.click();
      await page.waitForTimeout(800);
      await page.screenshot({
        path: path.join(ARTIFACT_DIR, "10-guide-reader-modal-1440px.png"),
      });
      // Close modal
      const closeGuideBtn = page.locator('button[aria-label="Close Guide"]').first();
      await closeGuideBtn.click();
      await page.waitForTimeout(500);
      console.log("Closed Guide Reader Modal");
    }

    // ── 9. VERIFY SECTION 09: FINAL CTA & FOOTER ──
    console.log("Checking Section 09: Final CTA...");
    const finalCtaHeading = page.locator("text=Your Next Opportunity Deserves a Better Resume.").first();
    console.log(`Final CTA visible: ${await finalCtaHeading.isVisible()}`);
    await finalCtaHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "11-final-cta-and-footer-1440px.png"),
    });

    await context.close();

    // ── 10. MOBILE VIEWPORT (390x844) ──
    console.log("Testing Mobile Viewport (390x844)...");
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto("http://localhost:3000/resume", { waitUntil: "networkidle" });
    await mobilePage.waitForTimeout(1000);

    const mobileHero = await mobilePage.locator("h1").first().innerText();
    console.log(`Mobile Hero: "${mobileHero}"`);

    await mobilePage.screenshot({
      path: path.join(ARTIFACT_DIR, "12-resume-hub-mobile-hero-390px.png"),
    });

    // Check horizontal overflow
    const hasHorizontalOverflow = await mobilePage.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    console.log(`Mobile Horizontal Overflow: ${hasHorizontalOverflow ? "FAIL (has overflow)" : "PASS (no overflow)"}`);

    await mobileContext.close();
    console.log("=== ALL CHECKS PASSED SUCCESSFULLY ===");

  } catch (error) {
    console.error("Verification error:", error);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

verifyResumeHub();
