import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUTPUT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/audit_screenshots";

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const AUDIT_TARGETS = [
  // Priority 1
  { name: "01-home", path: "/" },
  { name: "02-resume-builder", path: "/resume/builder" },
  { name: "03-resume-analyze", path: "/resume/analyzer" },
  { name: "04-resume-report-demo", path: "/resume/report/demo" },
  { name: "05-resume-templates", path: "/templates/resume" },
  { name: "06-resume-tailor", path: "/resume/tailor" },

  // Priority 2
  { name: "07-career-explorer", path: "/career/explorer" },
  { name: "08-career-roadmap", path: "/career/roadmap" },
  { name: "09-career-twin", path: "/career/twin" },
  { name: "10-skill-passport", path: "/career/skill-passport" },
  { name: "11-interview-mock", path: "/interview/mock" },
  { name: "12-interview-questions", path: "/interview/questions" },

  // Priority 3
  { name: "13-jobs-find", path: "/jobs" },
  { name: "14-jobs-tracker", path: "/jobs/tracker" },
  { name: "15-learning-courses", path: "/learning/courses" },
  { name: "16-tools-hub", path: "/tools" },

  // Priority 4
  { name: "17-dashboard", path: "/dashboard" },
  { name: "18-pricing", path: "/pricing" },
  { name: "19-login", path: "/login" },
  { name: "20-profile", path: "/profile" },
  { name: "21-settings", path: "/settings" },
  { name: "22-subscription", path: "/subscription" },
];

async function capture() {
  console.log("=== STARTING VISUAL AUDIT SCREENSHOT CAPTURE ===");
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  for (const target of AUDIT_TARGETS) {
    try {
      // 1. Desktop (1440x900)
      const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await desktopPage.goto(`${BASE_URL}${target.path}`, { waitUntil: "networkidle", timeout: 60000 });
      await desktopPage.waitForTimeout(600);
      const desktopFile = path.join(OUTPUT_DIR, `${target.name}-desktop-1440.png`);
      await desktopPage.screenshot({ path: desktopFile, fullPage: false });
      await desktopPage.close();

      // 2. Mobile (360x800)
      const mobilePage = await browser.newPage({ viewport: { width: 360, height: 800 } });
      await mobilePage.goto(`${BASE_URL}${target.path}`, { waitUntil: "networkidle", timeout: 60000 });
      await mobilePage.waitForTimeout(600);
      const mobileFile = path.join(OUTPUT_DIR, `${target.name}-mobile-360.png`);
      await mobilePage.screenshot({ path: mobileFile, fullPage: false });
      await mobilePage.close();

      console.log(`[OK] Captured: ${target.name} (${target.path})`);
    } catch (err) {
      console.error(`[ERROR] Failed to capture ${target.name}:`, err.message);
    }
  }

  await browser.close();
  console.log("=== VISUAL AUDIT CAPTURE COMPLETE ===");
}

capture().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});

