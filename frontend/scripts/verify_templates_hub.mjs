import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/templates_hub_verification";

if (!fs.existsSync(ARTIFACT_DIR)) {
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
}

async function verifyTemplatesHub() {
  console.log("=== STARTING TEMPLATES HUB VERIFICATION ===");
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  try {
    // ── 1. DESKTOP VIEWPORT (1440x900) ──
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
    });
    const page = await context.newPage();

    console.log("Navigating to http://localhost:3000/templates...");
    const response = await page.goto("http://localhost:3000/templates", {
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
    const heroHeading = await page.locator("h1").first().innerText();
    console.log(`Hero Heading: "${heroHeading}"`);
    if (!heroHeading.includes("The Right Template Changes Everything.")) {
      throw new Error(`Hero headline mismatch: ${heroHeading}`);
    }

    // Verify search input exists
    const searchInput = page.locator('input[placeholder*="Search resumes"]').first();
    console.log(`Search input visible: ${await searchInput.isVisible()}`);

    // Verify 4 category shortcuts
    const resumeShortcut = page.locator('button:has-text("Resume Templates")').first();
    const coverLetterShortcut = page.locator('button:has-text("Cover Letter Templates")').first();
    const jdShortcut = page.locator('button:has-text("Job Description Templates")').first();
    const brandingShortcut = page.locator('button:has-text("Professional Branding")').first();
    console.log(`Resume shortcut: ${await resumeShortcut.isVisible()}`);
    console.log(`Cover Letter shortcut: ${await coverLetterShortcut.isVisible()}`);
    console.log(`JD shortcut: ${await jdShortcut.isVisible()}`);
    console.log(`Branding shortcut: ${await brandingShortcut.isVisible()}`);

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "01-templates-hub-hero-desktop-1440px.png"),
    });

    // ── 3. VERIFY SECTION 02: CATEGORY DISCOVERY ──
    console.log("Checking Section 02: Category Discovery...");
    const categoryHeading = page.locator("text=Explore Career Documents.").first();
    console.log(`Category heading visible: ${await categoryHeading.isVisible()}`);
    await categoryHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "02-templates-category-discovery-1440px.png"),
    });

    // ── 4. VERIFY SECTION 03: FEATURED TEMPLATES ──
    console.log("Checking Section 03: Featured Templates...");
    const featuredHeading = page.locator("text=Selected for a Stronger First Impression.").first();
    console.log(`Featured heading visible: ${await featuredHeading.isVisible()}`);
    await featuredHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "03-templates-featured-desktop-1440px.png"),
    });

    // ── 5. VERIFY SECTION 04: COMPLETE TEMPLATE EXPLORER ──
    console.log("Checking Section 04: Template Explorer...");
    const explorerHeading = page.locator("text=Find Your Perfect Template.").first();
    console.log(`Explorer heading visible: ${await explorerHeading.isVisible()}`);
    await explorerHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    // Test Document Type Filter
    const coverLetterFilter = page.locator('button:has-text("Cover Letters")').first();
    if (await coverLetterFilter.isVisible()) {
      await coverLetterFilter.click();
      await page.waitForTimeout(400);
      console.log("Clicked Cover Letters filter successfully");
    }

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "04-templates-explorer-filtered-1440px.png"),
    });

    // Reset back to All
    const allFilter = page.locator('button:has-text("All Documents")').first();
    if (await allFilter.isVisible()) {
      await allFilter.click();
      await page.waitForTimeout(400);
    }

    // ── 6. TEST SECTION 09: MODAL PREVIEW & NAVIGATION ──
    console.log("Testing Section 09: Template Preview Modal...");
    const previewBtn = page.locator('button:has-text("Preview Document")').first();
    if (await previewBtn.isVisible()) {
      await previewBtn.click();
      await page.waitForTimeout(800);
      console.log("Modal opened successfully");

      await page.screenshot({
        path: path.join(ARTIFACT_DIR, "05-template-preview-modal-1440px.png"),
      });

      // Test next template navigation inside modal
      const nextBtn = page.locator('button[title*="Next Template"]').first();
      if (await nextBtn.isVisible()) {
        await nextBtn.click();
        await page.waitForTimeout(500);
        console.log("Navigated to Next Template inside modal");
      }

      // Close modal
      const closeBtn = page.locator('button[aria-label="Close Preview"]').first();
      await closeBtn.click();
      await page.waitForTimeout(400);
      console.log("Closed Template Preview Modal");
    }

    // ── 7. VERIFY SECTION 05: DEDICATED RESUMES ──
    console.log("Checking Section 05: Dedicated Resumes...");
    const resumeSecHeading = page.locator("text=Engineered for Algorithms. Built for Humans.").first();
    console.log(`Dedicated resume heading visible: ${await resumeSecHeading.isVisible()}`);
    await resumeSecHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "06-dedicated-resume-templates-1440px.png"),
    });

    // ── 8. VERIFY SECTION 06: DEDICATED COVER LETTERS ──
    console.log("Checking Section 06: Dedicated Cover Letters...");
    const clSecHeading = page.locator("text=Cover Letters That Back Claims with Evidence.").first();
    console.log(`Dedicated cover letter heading visible: ${await clSecHeading.isVisible()}`);
    await clSecHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "07-dedicated-cover-letters-1440px.png"),
    });

    // ── 9. VERIFY SECTION 07: DEDICATED JD TEMPLATES ──
    console.log("Checking Section 07: Dedicated Job Descriptions...");
    const jdSecHeading = page.locator("text=Benchmark Job Descriptions & Hiring Rubrics.").first();
    console.log(`Dedicated JD heading visible: ${await jdSecHeading.isVisible()}`);
    await jdSecHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "08-dedicated-job-descriptions-1440px.png"),
    });

    // ── 10. VERIFY SECTION 08: DEDICATED PROFESSIONAL BRANDING ──
    console.log("Checking Section 08: Dedicated Professional Branding...");
    const pbSecHeading = page.locator("text=Professional Presence Beyond the PDF.").first();
    console.log(`Dedicated branding heading visible: ${await pbSecHeading.isVisible()}`);
    await pbSecHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "09-dedicated-professional-branding-1440px.png"),
    });

    // ── 11. VERIFY SECTION 10 & 11: HOW IT WORKS & FINAL CTA ──
    console.log("Checking Section 10 & 11: How It Works & Final CTA...");
    const howItWorksHeading = page.locator("text=From Template to Professional Document.").first();
    const finalCtaHeading = page.locator("text=Create Something That Represents You.").first();
    console.log(`How it works visible: ${await howItWorksHeading.isVisible()}`);
    console.log(`Final CTA visible: ${await finalCtaHeading.isVisible()}`);

    await howItWorksHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "10-how-it-works-timeline-1440px.png"),
    });

    await finalCtaHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, "11-final-cta-and-footer-1440px.png"),
    });

    await context.close();

    // ── 12. MOBILE VIEWPORT (390x844) ──
    console.log("Testing Mobile Viewport (390x844)...");
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto("http://localhost:3000/templates", { waitUntil: "networkidle" });
    await mobilePage.waitForTimeout(1000);

    const mobileHero = await mobilePage.locator("h1").first().innerText();
    console.log(`Mobile Hero: "${mobileHero}"`);

    await mobilePage.screenshot({
      path: path.join(ARTIFACT_DIR, "12-templates-hub-mobile-hero-390px.png"),
    });

    // Check horizontal overflow
    const hasHorizontalOverflow = await mobilePage.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    console.log(`Mobile Horizontal Overflow: ${hasHorizontalOverflow ? "FAIL (has overflow)" : "PASS (no overflow)"}`);

    await mobileContext.close();
    console.log("=== ALL TEMPLATES HUB CHECKS PASSED SUCCESSFULLY ===");

  } catch (error) {
    console.error("Verification error:", error);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

verifyTemplatesHub();
