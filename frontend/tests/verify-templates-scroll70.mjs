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
  const consoleErrors = [];
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      consoleErrors.push(String(err));
    });

    // Seed an EMPTY resume in localStorage before loading the builder
    await page.addInitScript(() => {
      const emptyResume = {
        state: {
          templateId: "double-column",
          themeId: "burgundy",
          resumeData: {
            personalInfo: {
              fullName: "",
              professionalTitle: "",
              email: "",
              phone: "",
              location: "",
              linkedin: "",
              github: "",
              portfolio: "",
            },
            summary: "",
            objective: "",
            experience: [],
            education: [],
            skills: { languages: [], frameworks: [], tools: [], technical: [], soft: [] },
            projects: [],
            certifications: [],
            achievements: [],
            training: [],
            languages: [],
          },
        },
        version: 0,
      };
      try {
        window.localStorage.setItem("hirevix-template-engine-storage", JSON.stringify(emptyResume));
        window.localStorage.setItem("cookie_consent_status", "accepted");
      } catch {
        // ignore storage errors
      }
    });

    await page.goto(`${BASE_URL}/resume/builder`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(1000);

    const acceptBtn = page.getByRole("button", { name: /Accept All/i });
    if (await acceptBtn.isVisible().catch(() => false)) {
      await acceptBtn.click();
      await page.waitForTimeout(250);
    }

    await page.getByTestId("rail-tool-templates").click();
    const scroller = page.getByTestId("templates-panel-scroll");
    await scroller.waitFor({ state: "visible", timeout: 15000 });
    await page.waitForTimeout(1500);

    // Screenshot TOP
    await page.screenshot({ path: path.join(OUT_DIR, "templates-top.png") });

    const totalCards = await scroller.locator('[data-testid^="template-thumb-inner-"]').count();
    const maxScroll = await scroller.evaluate((el) => el.scrollHeight - el.clientHeight);

    // Sweep smoothly from top to middle, capture MIDDLE, then continue to BOTTOM
    const midScroll = Math.floor(maxScroll / 2);
    for (let y = 0; y <= midScroll; y += 250) {
      await scroller.evaluate((el, pos) => { el.scrollTop = pos; }, y);
      await page.waitForTimeout(120);
    }
    await scroller.evaluate((el, y) => { el.scrollTop = y; }, midScroll);
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(OUT_DIR, "templates-middle.png") });

    for (let y = midScroll; y <= maxScroll; y += 250) {
      await scroller.evaluate((el, pos) => { el.scrollTop = pos; }, y);
      await page.waitForTimeout(120);
    }
    await scroller.evaluate((el, pos) => { el.scrollTop = pos; }, maxScroll);
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(OUT_DIR, "templates-bottom.png") });

    const results = await scroller.evaluate((el) => {
      const REQUIRED_MARKERS = {
        summary: "Product-minded Senior Software Engineer",
        experience: "Northstar Cloud",
        projects: "TraceFlow OpenTelemetry UI",
        education: "University of Washington",
        skills: "TypeScript",
        achievements: "42% Latency Reduction",
        languages: "Tamil",
      };

      const nodes = Array.from(el.querySelectorAll('[data-testid^="template-thumb-inner-"]'));
      return nodes.map((n) => {
        const id = (n.getAttribute("data-testid") || "").replace("template-thumb-inner-", "");
        const rendered = n.getAttribute("data-thumb-rendered") === "true";
        const hasError = Boolean(n.querySelector('[data-testid^="template-error-"]'));
        const text = (n.textContent || "").replace(/\s+/g, " ").trim();
        const h1Text = (n.querySelector("h1")?.textContent || "").trim();

        const missingSections = [];
        for (const [secKey, marker] of Object.entries(REQUIRED_MARKERS)) {
          if (!text.includes(marker)) {
            missingSections.push(secKey);
          }
        }

        // Check that sections are actually laid out with non-zero bounding height
        const sectionEls = Array.from(n.querySelectorAll("section"));
        const visibleSections = sectionEls.filter((s) => {
          const cs = getComputedStyle(s);
          const r = s.getBoundingClientRect();
          return cs.display !== "none" && cs.visibility !== "hidden" && r.height > 0 && r.width > 0;
        }).length;

        const pass = rendered && !hasError && missingSections.length === 0 && visibleSections >= 5 && h1Text.length > 0;
        return { id, pass, rendered, hasError, h1Text, visibleSections, missingSections };
      });
    });

    const failing = results.filter((r) => !r.pass);
    const uniqueNames = new Set(results.map((r) => r.h1Text.toLowerCase()));

    console.log("TEMPLATE_TABLE_START");
    for (const r of results) {
      console.log(`${r.id} | ${r.pass ? "PASS" : "FAIL"} | sections=${r.visibleSections} | name=${r.h1Text} | missing=${r.missingSections.join(",") || "none"}`);
    }
    console.log("TEMPLATE_TABLE_END");
    console.log(
      JSON.stringify(
        {
          totalCards,
          passed: results.length - failing.length,
          failed: failing.length,
          uniqueCandidateNames: uniqueNames.size,
          consoleErrorCount: consoleErrors.length,
          consoleErrors: consoleErrors.slice(0, 10),
        },
        null,
        2
      )
    );

    assert.equal(failing.length, 0, `Expected 0 failing templates, got ${failing.length}: ${JSON.stringify(failing)}`);
    assert.ok(uniqueNames.size > 15, `Expected diverse candidate names across templates, got ${uniqueNames.size}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("VERIFY_TEMPLATES_70_FAILED:", err);
  process.exit(1);
});
