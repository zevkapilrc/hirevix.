import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUTPUT_DIR = path.resolve("./design/visual_audit");

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const ROUTES = [
  { name: "01_homepage_desktop", url: "/", viewport: { width: 1440, height: 900 } },
  { name: "01_homepage_mobile", url: "/", viewport: { width: 390, height: 844 } },
  { name: "02_resume_suite", url: "/resume", viewport: { width: 1440, height: 900 } },
  { name: "02b_resume_builder", url: "/resume/builder", viewport: { width: 1440, height: 900 } },
  { name: "02c_resume_analyzer", url: "/resume/analyzer", viewport: { width: 1440, height: 900 } },
  { name: "02d_resume_tailor", url: "/resume/tailor", viewport: { width: 1440, height: 900 } },
  { name: "03_templates", url: "/templates", viewport: { width: 1440, height: 900 } },
  { name: "03b_templates_resume", url: "/templates/resume", viewport: { width: 1440, height: 900 } },
  { name: "04_career_growth", url: "/career", viewport: { width: 1440, height: 900 } },
  { name: "04b_career_explorer", url: "/career/explorer", viewport: { width: 1440, height: 900 } },
  { name: "05_find_jobs", url: "/jobs", viewport: { width: 1440, height: 900 } },
  { name: "06_interview_arena", url: "/interview", viewport: { width: 1440, height: 900 } },
  { name: "06b_interview_questions", url: "/interview/questions", viewport: { width: 1440, height: 900 } },
  { name: "07_learning_hub", url: "/learning", viewport: { width: 1440, height: 900 } },
  { name: "08_ai_tools", url: "/tools", viewport: { width: 1440, height: 900 } },
  { name: "09_dashboard", url: "/dashboard", viewport: { width: 1440, height: 900 } },
  { name: "10_login", url: "/login", viewport: { width: 1440, height: 900 } },
  { name: "11_signup", url: "/signup", viewport: { width: 1440, height: 900 } },
  { name: "12_pricing", url: "/pricing", viewport: { width: 1440, height: 900 } },
];

async function run() {
  console.log(`Starting visual audit against ${BASE_URL}...`);
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const results = [];

  for (const route of ROUTES) {
    const page = await browser.newPage({ viewport: route.viewport });
    const errors = [];
    const missingAssets = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });

    page.on("response", (resp) => {
      if (resp.status() >= 400 && !resp.url().includes("favicon")) {
        missingAssets.push({ url: resp.url(), status: resp.status() });
      }
    });

    try {
      console.log(`Auditing ${route.name} (${route.url})...`);
      const response = await page.goto(`${BASE_URL}${route.url}`, {
        waitUntil: "domcontentloaded",
        timeout: 30000,
      });

      await page.waitForTimeout(1000);

      // Extract visual inspection details
      const pageDetails = await page.evaluate(() => {
        const h1 = document.querySelector("h1");
        const h1Style = h1 ? window.getComputedStyle(h1) : null;
        const bodyStyle = window.getComputedStyle(document.body);

        const images = Array.from(document.querySelectorAll("img")).map((img) => ({
          src: img.src,
          alt: img.alt,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          visible: img.offsetWidth > 0 && img.offsetHeight > 0,
        }));

        const primaryBtns = Array.from(
          document.querySelectorAll("button, a")
        ).filter((el) => {
          const bg = window.getComputedStyle(el).backgroundColor;
          return bg.includes("105, 65, 245") || bg.includes("112, 71, 235") || bg.includes("84, 39, 217");
        }).length;

        const cards = document.querySelectorAll("[class*='rounded-'], [class*='border']").length;

        return {
          title: document.title,
          h1Text: h1 ? h1.textContent.trim().replace(/\s+/g, " ") : null,
          h1Font: h1Style ? h1Style.fontFamily : null,
          h1Color: h1Style ? h1Style.color : null,
          bodyFont: bodyStyle.fontFamily,
          imagesCount: images.length,
          brokenImages: images.filter((img) => img.naturalWidth === 0).length,
          primaryBtnsCount: primaryBtns,
          cardsCount: cards,
        };
      });

      // Capture clean viewport screenshot
      const screenPath = path.join(OUTPUT_DIR, `${route.name}.png`);
      await page.screenshot({
        path: screenPath,
        fullPage: false,
        animations: "disabled",
        timeout: 10000,
      });

      results.push({
        route: route.url,
        name: route.name,
        status: response ? response.status() : "UNKNOWN",
        pageDetails,
        screenPath,
        errors: errors.slice(0, 5),
        missingAssets,
      });

      console.log(`✔ Captured ${route.name} (Status: ${response?.status()}, H1: "${pageDetails.h1Text?.slice(0, 30)}...")`);
    } catch (err) {
      console.error(`❌ Error on ${route.name}:`, err.message);
      results.push({
        route: route.url,
        name: route.name,
        status: "ERROR",
        error: err.message,
      });
    } finally {
      await page.close();
    }
  }

  await browser.close();

  // Write audit summary JSON
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "audit_summary.json"),
    JSON.stringify(results, null, 2),
    "utf-8"
  );

  console.log(`Visual audit finished! Results saved to ${OUTPUT_DIR}/audit_summary.json`);
}

run().catch((err) => {
  console.error("Visual audit runner failed:", err);
  process.exit(1);
});
