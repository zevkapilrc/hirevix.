import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

test("Typography Verification: Satoshi, General Sans, and Geist Mono loaded on Specimen", async (t) => {
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

    const res = await page.goto(`${BASE_URL}/typography-specimen`, { waitUntil: "domcontentloaded", timeout: 60000 });
    assert.equal(res?.status(), 200, "Typography specimen page should return 200");
    await page.waitForTimeout(2000);

    await page.evaluate(() => document.fonts.ready);

    const typographyData = await page.evaluate(() => {
      const h1 = document.querySelector("h1");
      const h2 = document.querySelector("h2");
      const body = document.querySelector("p");
      const mono = document.querySelector("code, pre, .font-mono");
      const button = document.querySelector("button");

      return {
        h1Font: h1 ? window.getComputedStyle(h1).fontFamily : "",
        h2Font: h2 ? window.getComputedStyle(h2).fontFamily : "",
        bodyFont: body ? window.getComputedStyle(body).fontFamily : "",
        monoFont: mono ? window.getComputedStyle(mono).fontFamily : "",
        buttonFont: button ? window.getComputedStyle(button).fontFamily : "",
      };
    });

    console.log("Verified Specimen Typography Styles:", typographyData);

    // Verify Satoshi is in heading/display font families
    assert.ok(
      typographyData.h1Font.includes("Satoshi") || typographyData.h1Font.includes("fontSatoshi"),
      `H1 font should include Satoshi, got: ${typographyData.h1Font}`
    );
    assert.ok(
      typographyData.h2Font.includes("Satoshi") || typographyData.h2Font.includes("fontSatoshi"),
      `H2 font should include Satoshi, got: ${typographyData.h2Font}`
    );

    // Verify General Sans is in body font families
    assert.ok(
      typographyData.bodyFont.includes("General Sans") || typographyData.bodyFont.includes("fontGeneralSans") || typographyData.bodyFont.includes("GeneralSans"),
      `Body font should include General Sans, got: ${typographyData.bodyFont}`
    );

    // Verify Geist Mono is in code font families
    assert.ok(
      typographyData.monoFont.includes("Geist Mono") || typographyData.monoFont.includes("fontGeistMono") || typographyData.monoFont.includes("GeistMono"),
      `Code font should include Geist Mono, got: ${typographyData.monoFont}`
    );

    await page.screenshot({ path: "design/screens/typography-specimen-verified.png", fullPage: true });
    console.log("Captured full verification screenshot: design/screens/typography-specimen-verified.png");
  } finally {
    if (browser) await browser.close();
  }
});

test("Typography Verification: Homepage renders Satoshi Headings and General Sans Body", async (t) => {
  let browser;
  try {
    browser = await chromium.launch({ channel: "chrome", headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

    const res = await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    assert.equal(res?.status(), 200, "Homepage should return 200");
    await page.waitForTimeout(2000);

    await page.evaluate(() => document.fonts.ready);

    const homeTypography = await page.evaluate(() => {
      const h1 = document.querySelector("h1");
      const h2 = document.querySelector("h2");
      const body = document.querySelector("p");

      return {
        h1Font: h1 ? window.getComputedStyle(h1).fontFamily : "",
        h2Font: h2 ? window.getComputedStyle(h2).fontFamily : "",
        bodyFont: body ? window.getComputedStyle(body).fontFamily : "",
      };
    });

    console.log("Verified Homepage Typography Styles:", homeTypography);

    assert.ok(
      homeTypography.h1Font.includes("Satoshi") || homeTypography.h1Font.includes("fontSatoshi"),
      `Homepage H1 should use Satoshi, got: ${homeTypography.h1Font}`
    );
    assert.ok(
      homeTypography.bodyFont.includes("General Sans") || homeTypography.bodyFont.includes("fontGeneralSans") || homeTypography.bodyFont.includes("GeneralSans"),
      `Homepage body should use General Sans, got: ${homeTypography.bodyFont}`
    );

    await page.screenshot({ path: "design/screens/homepage-typography-verified.png", fullPage: false });
    console.log("Captured homepage verification screenshot: design/screens/homepage-typography-verified.png");
  } finally {
    if (browser) await browser.close();
  }
});
