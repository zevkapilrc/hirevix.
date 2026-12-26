import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.VERIFY_BASE_URL || "http://127.0.0.1:3006";
const OUT_DIR =
  "C:/Users/zevka/.gemini/antigravity/brain/eb0b3a6d-412e-4f9c-a89c-4cf1fb085fd5/scratch/v2-batch0-v2";

fs.mkdirSync(OUT_DIR, { recursive: true });

const TEMPLATES = ["hv-ats-ledger", "hv-modern-split", "hv-ivy-scholar"];
const FIXTURES = ["short", "medium", "long"];

async function launchBrowser() {
  for (const channel of ["chrome", "msedge"]) {
    try {
      return await chromium.launch({ channel, headless: true });
    } catch {
      // try next channel
    }
  }
  return await chromium.launch({ headless: true });
}

async function main() {
  const browser = await launchBrowser();
  const report = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1200, height: 1200 } });
    const page = await context.newPage();

    for (const tpl of TEMPLATES) {
      for (const fixture of FIXTURES) {
        const url = `${BASE_URL}/resume/v2-preview?template=${tpl}&fixture=${fixture}&size=a4`;
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
        await page.waitForSelector(`[data-v2-template-id="${tpl}"]`, { timeout: 15000 });

        const metrics = await page.evaluate((id) => {
          const el = document.querySelector(`[data-v2-template-id="${id}"]`);
          if (!el) return null;
          const sections = Array.from(el.querySelectorAll("[data-v2-section]")).map(
            (n) => n.getAttribute("data-v2-section")
          );
          const mainSections = Array.from(el.querySelectorAll("main [data-v2-section]")).map(
            (n) => n.getAttribute("data-v2-section")
          );
          const visibleLinks = Array.from(el.querySelectorAll("a")).map((a) => ({
            text: a.textContent?.trim() || "",
            href: a.getAttribute("href") || "",
          }));
          const hasVisibleHttps = visibleLinks.some((l) => /^https?:\/\//i.test(l.text));
          return {
            scrollWidth: el.scrollWidth,
            clientWidth: el.clientWidth,
            scrollHeight: el.scrollHeight,
            hasTamil: (el.textContent || "").includes("தமிழ்"),
            sections,
            mainSections,
            hasVisibleHttps,
            sampleLink: visibleLinks.find((l) => l.href.startsWith("https://")) || null,
          };
        }, tpl);

        assert.ok(metrics, `${tpl}/${fixture} missing root`);
        assert.ok(
          metrics.scrollWidth <= metrics.clientWidth + 2,
          `${tpl}/${fixture} horizontal overflow: ${metrics.scrollWidth} > ${metrics.clientWidth}`
        );
        assert.ok(!metrics.hasVisibleHttps, `${tpl}/${fixture} still displays https:// in visible link text`);

        if (tpl === "hv-ivy-scholar") {
          assert.equal(metrics.sections[0], "education", "hv-ivy-scholar must place Education first");
        }
        if (tpl === "hv-modern-split" && fixture !== "short") {
          assert.ok(metrics.mainSections.includes("education"), "hv-modern-split must place Education in main column");
          assert.ok(metrics.mainSections.includes("certifications"), "hv-modern-split must place Certifications in main column");
        }

        if (fixture === "medium") {
          await page.locator(`[data-v2-template-id="${tpl}"]`).screenshot({
            path: path.join(OUT_DIR, `${tpl}-preview.png`),
          });
          const pdfBuf = await page.pdf({
            format: "A4",
            printBackground: true,
          });
          fs.writeFileSync(path.join(OUT_DIR, `${tpl}.pdf`), pdfBuf);
        }

        if (fixture === "long") {
          const pdfBuf = await page.pdf({
            format: "A4",
            printBackground: true,
          });
          fs.writeFileSync(path.join(OUT_DIR, `${tpl}-long.pdf`), pdfBuf);
        }

        report.push({
          template: tpl,
          fixture,
          width: `${metrics.scrollWidth}/${metrics.clientWidth}`,
          heightPx: metrics.scrollHeight,
          estPagesA4: Math.max(1, Math.ceil((metrics.scrollHeight - 4) / 1123)),
          hasTamil: metrics.hasTamil,
          firstSection: metrics.sections[0],
          hasVisibleHttps: metrics.hasVisibleHttps,
          pass: true,
        });
      }
    }

    console.log("V2_BATCH0_V2_RESULTS=" + JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("V2_BATCH0_V2_FAILED:", err);
  process.exit(1);
});
