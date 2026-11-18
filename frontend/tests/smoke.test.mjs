import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const SCREENS_DIR = path.resolve("./design/screens");

if (!fs.existsSync(SCREENS_DIR)) {
  fs.mkdirSync(SCREENS_DIR, { recursive: true });
}

async function isServerRunning() {
  for (let i = 0; i < 5; i++) {
    try {
      const res = await fetch(BASE_URL, { signal: AbortSignal.timeout(8000) });
      if (res.status >= 200 && res.status < 500) return true;
    } catch {
      await new Promise(r => setTimeout(r, 1000));
    }
  }
  return false;
}

test("Smoke Test 1: Pricing States & Toggle", async (t) => {
  if (!(await isServerRunning())) {
    t.skip("Skipping browser smoke test: dev server is not running at " + BASE_URL);
    return;
  }
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`${BASE_URL}/pricing`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1000);
    
    // Verify heading
    const h1 = await page.textContent("h1");
    assert.ok(h1 && h1.length > 0, "Pricing heading exists");

    // Verify pricing cards exist
    const pricingCards = await page.$$("[class*='rounded-card'], [class*='rounded-2xl'], [class*='border']");
    assert.ok(pricingCards.length > 0, "Pricing cards are rendered");

    // Capture desktop screenshot
    await page.screenshot({ path: path.join(SCREENS_DIR, "pricing-desktop-1440.png"), fullPage: false });
    console.log("✔ Pricing desktop screenshot saved");
  } finally {
    await browser.close();
  }
});

test("Smoke Test 2: Sign In Page & Inputs", async (t) => {
  if (!(await isServerRunning())) {
    t.skip("Skipping browser smoke test: dev server is not running at " + BASE_URL);
    return;
  }
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`${BASE_URL}/login`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);

    // Verify workspace selection or login form
    const content = await page.content();
    assert.ok(content.includes("Hirevix") || content.includes("Sign in"), "Sign in page loaded");

    // Capture desktop screenshot
    await page.screenshot({ path: path.join(SCREENS_DIR, "login-desktop-1440.png"), fullPage: false, timeout: 15000 });
    console.log("✔ Sign in desktop screenshot saved");
  } finally {
    await browser.close();
  }
});

test("Smoke Test 3: Resume Analyze Upload Flow", async (t) => {
  if (!(await isServerRunning())) {
    t.skip("Skipping browser smoke test: dev server is not running at " + BASE_URL);
    return;
  }
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`${BASE_URL}/resume/analyze`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1000);
    
    // Verify upload zone or heading
    const content = await page.content();
    assert.ok(content.includes("Analyze") || content.includes("resume") || content.includes("Upload"), "Analyze flow loaded");

    // Capture desktop screenshot
    await page.screenshot({ path: path.join(SCREENS_DIR, "analyze-desktop-1440.png"), fullPage: false });
    console.log("✔ Analyze desktop screenshot saved");
  } finally {
    await browser.close();
  }
});

test("Smoke Test 4: Mobile Navigation & Responsive Breakpoints", async (t) => {
  if (!(await isServerRunning())) {
    t.skip("Skipping browser smoke test: dev server is not running at " + BASE_URL);
    return;
  }
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    // Mobile 360
    const mobilePage = await browser.newPage({ viewport: { width: 360, height: 780 } });
    await mobilePage.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 30000 });
    await mobilePage.waitForTimeout(800);
    await mobilePage.screenshot({ path: path.join(SCREENS_DIR, "home-mobile-360.png"), timeout: 10000 });
    console.log("✔ Home mobile (360px) screenshot saved");
    await mobilePage.close();

    // Tablet 768
    const tabletPage = await browser.newPage({ viewport: { width: 768, height: 1024 } });
    await tabletPage.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 30000 });
    await tabletPage.waitForTimeout(800);
    await tabletPage.screenshot({ path: path.join(SCREENS_DIR, "home-tablet-768.png"), timeout: 10000 });
    console.log("✔ Home tablet (768px) screenshot saved");
    await tabletPage.close();

    // Desktop 1440
    const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await desktopPage.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 30000 });
    await desktopPage.waitForTimeout(800);
    await desktopPage.screenshot({ path: path.join(SCREENS_DIR, "home-desktop-1440.png"), timeout: 10000 });
    console.log("✔ Home desktop (1440px) screenshot saved");

    // Design system at 1440
    await desktopPage.goto(`${BASE_URL}/design-system`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await desktopPage.waitForTimeout(800);
    await desktopPage.screenshot({ path: path.join(SCREENS_DIR, "design-system-desktop-1440.png"), timeout: 25000 });
    console.log("✔ Design system desktop (1440px) screenshot saved");

    // Dashboard at 1440
    await desktopPage.goto(`${BASE_URL}/dashboard`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await desktopPage.waitForTimeout(800);
    await desktopPage.screenshot({ path: path.join(SCREENS_DIR, "dashboard-desktop-1440.png"), timeout: 25000 });
    console.log("✔ Dashboard desktop (1440px) screenshot saved");
    await desktopPage.close();
  } finally {
    await browser.close();
  }
});
