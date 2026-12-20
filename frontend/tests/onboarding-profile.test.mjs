import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const ROOT = path.resolve(import.meta.dirname, "../..");
const FRONTEND = path.resolve(import.meta.dirname, "..");
const BASE_URL = "http://localhost:3000";

test("Permanent Centralized Profile Rule & Architecture documentation exist cleanly", () => {
  const agents = fs.readFileSync(path.join(ROOT, "AGENTS.md"), "utf8");
  assert.match(agents, /HIREVIX CENTRALIZED PROFILE ARCHITECTURE — PERMANENT RULE/);
  assert.match(agents, /single authoritative source of truth for user-provided career data/i);

  const archDoc = fs.readFileSync(
    path.join(ROOT, "docs/HIREVIX_USER_PROFILE_ARCHITECTURE.md"),
    "utf8"
  );
  assert.match(archDoc, /user_profiles/);
  assert.match(archDoc, /calculate_profile_completion/);
  assert.match(archDoc, /profile_ai_assistant/);

  const aiArchDoc = fs.readFileSync(
    path.join(ROOT, "docs/AI/HIREVIX_AI_CORE_ARCHITECTURE.md"),
    "utf8"
  );
  assert.match(aiArchDoc, /profile_ai_assistant/);
});

test("Onboarding Workspace preserves 10-step flow, fresher conditional path, autosave & Hirevix typography", () => {
  const onboardingFile = fs.readFileSync(
    path.join(FRONTEND, "src/components/auth/CareerOnboardingFlow.tsx"),
    "utf8"
  );
  assert.match(onboardingFile, /Let&apos;s build your career profile\.|Let's build your career profile\./);
  assert.match(onboardingFile, /Your career profile is ready\./);
  assert.match(onboardingFile, /router\.push\("\/"\)/);
  assert.match(onboardingFile, /Are you a fresher or do you have professional work experience\?/);
  assert.match(onboardingFile, /saveOnboardingStep/);
  assert.match(onboardingFile, /parseOnboardingResume/);
  assert.match(onboardingFile, /#174C3C/);
  assert.match(onboardingFile, /type-hero|type-page-heading/);
  // Must not introduce unapproved rogue UI fonts
  assert.doesNotMatch(onboardingFile, /Plus Jakarta Sans|DM Serif Display|Satoshi|General Sans/);
});

test("Profile Workspace, Progressive Onboarding & Feature Integrations consume centralized client", () => {
  const workspace = fs.readFileSync(
    path.join(FRONTEND, "src/components/account/UserProfileWorkspace.tsx"),
    "utf8"
  );
  for (const tab of [
    "Personal Info",
    "Education",
    "Skills",
    "Experience",
    "Projects",
    "Certifications",
    "Career Goals",
    "Job Preferences",
    "Learning & Readiness",
    "Resume & Documents",
    "Privacy & Export",
  ]) {
    assert.ok(workspace.includes(tab), `Missing tab: ${tab}`);
  }
  assert.match(workspace, /ai_suggested/);

  const banner = fs.readFileSync(
    path.join(FRONTEND, "src/components/profile/ProgressiveProfileBanner.tsx"),
    "utf8"
  );
  assert.match(banner, /progressivePatch/);

  const builderPage = fs.readFileSync(
    path.join(FRONTEND, "app/(app)/resume/builder/page.tsx"),
    "utf8"
  );
  assert.match(builderPage, /getFeatureProjection\("resume_builder"\)/);
  assert.match(builderPage, /Update this resume using my latest profile/);

  const authCtx = fs.readFileSync(
    path.join(FRONTEND, "src/context/FirebaseAuthContext.tsx"),
    "utf8"
  );
  assert.match(authCtx, /getOnboardingStatus/);
  assert.match(authCtx, /\/onboarding/);
  assert.match(authCtx, /\/dashboard/);
});

test("Playwright E2E: /onboarding welcome -> Step 1 -> validation & responsive viewport without console errors", async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const consoleErrors = [];
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    const res = await page.goto(`${BASE_URL}/onboarding`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    assert.equal(res?.status(), 200);
    await page.waitForSelector('[data-testid="hirevix-onboarding-workspace"]');

    const welcomeText = await page.textContent("body");
    assert.match(welcomeText || "", /Let's build your career profile\./);
    assert.match(welcomeText || "", /Get Started/);

    // Advance from Welcome -> Step 1
    await page.getByRole("button", { name: /Get Started/i }).click();
    await page.waitForSelector('input[placeholder="Enter your full name"]');

    // Validate required Step 1 error shows cleanly on empty Continue
    await page.getByRole("button", { name: /Continue/i }).click();
    const afterEmptyContinue = await page.textContent("body");
    assert.match(afterEmptyContinue || "", /Please enter your full name\./);

    // Check Mobile responsiveness (390px) has no horizontal overflow
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    assert.equal(overflow, false, "Mobile onboarding should have zero horizontal overflow");

    // Verify /profile route renders gracefully without console errors
    const resProf = await page.goto(`${BASE_URL}/profile`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    assert.equal(resProf?.status(), 200);

    assert.equal(
      consoleErrors.length,
      0,
      `Expected zero console errors on /onboarding and /profile, got: ${consoleErrors.join("; ")}`
    );
  } finally {
    await browser.close();
  }
});
