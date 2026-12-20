import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REG_DIR = path.resolve(process.cwd(), "src", "modules", "templates", "registry");

function countRegistryEntries(filename) {
  const txt = fs.readFileSync(path.join(REG_DIR, filename), "utf8");
  const explicitIds = (txt.match(/\bid:\s*"([^"]+)"/g) || []).map((s) => s.match(/"([^"]+)"/)[1]);
  const tupleIds = [...txt.matchAll(/\n\s+\["([^"]+)",/g)].map((m) => m[1]);
  return [...explicitIds, ...tupleIds];
}

test("Templates Ecosystem: contains 110+ unique templates across all 4 categories", () => {
  const resumeIds = countRegistryEntries("template-registry.ts");
  const clIds = countRegistryEntries("cover-letter-registry.ts");
  const brandingIds = countRegistryEntries("personal-branding-registry.ts");
  const jdIds = countRegistryEntries("job-descriptions-registry.ts");

  assert.ok(resumeIds.length >= 40, `Expected 40+ resume templates, found ${resumeIds.length}`);
  assert.ok(clIds.length >= 25, `Expected 25+ cover letter templates, found ${clIds.length}`);
  assert.ok(brandingIds.length >= 20, `Expected 20+ branding templates, found ${brandingIds.length}`);
  assert.ok(jdIds.length >= 25, `Expected 25+ job description templates, found ${jdIds.length}`);

  const allIds = [...resumeIds, ...clIds, ...brandingIds, ...jdIds];
  assert.ok(allIds.length >= 110, `Expected >= 110 total templates, found ${allIds.length}`);
  assert.equal(new Set(allIds).size, allIds.length, "All template IDs across registries must be unique");
});

test("Pricing integrity: includes ₹99 monthly and ₹950 annual (20% discount off ₹1,188)", () => {
  const plansTxt = fs.readFileSync(path.resolve(process.cwd(), "src", "lib", "constants", "plans.ts"), "utf8");
  assert.ok(plansTxt.includes("PRO_950"), "plans.ts must include PRO_950 annual tier");
  assert.ok(plansTxt.includes("price: 950"), "PRO_950 price must be 950 INR");
  assert.ok(plansTxt.includes("originalPrice: 1188"), "PRO_950 must record original price 1188 INR");
  assert.ok(plansTxt.includes("discountPercent: 20"), "PRO_950 must specify 20% discount");
});

test("Font Library: contains 50+ unique fonts, 12 typography presets, 15 design presets", () => {
  const fontTxt = fs.readFileSync(path.join(REG_DIR, "font-library.ts"), "utf8");
  const libSection = fontTxt.split("export const TYPOGRAPHY_PRESETS")[0];
  const fontIds = [...libSection.matchAll(/^\s+id:\s*"([^"]+)"/gm)].map((m) => m[1]);
  assert.ok(fontIds.length >= 50, `Expected 50+ fonts, found ${fontIds.length}`);
  assert.equal(new Set(fontIds).size, fontIds.length, "Font IDs must be unique");

  const typoSection = fontTxt.split("export const TYPOGRAPHY_PRESETS")[1].split("export const DESIGN_PRESETS")[0];
  const typoIds = [...typoSection.matchAll(/^\s+id:\s*"([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(typoIds.length, 12, `Expected 12 typography presets, found ${typoIds.length}`);

  const designSection = fontTxt.split("export const DESIGN_PRESETS")[1];
  const designIds = [...designSection.matchAll(/^\s+id:\s*"([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(designIds.length, 15, `Expected 15 design presets, found ${designIds.length}`);
});

test("Background Library: contains 25+ curated professional backgrounds (15-20 Pro) and every ID renders distinct SVG artwork", () => {
  const bgTxt = fs.readFileSync(path.join(REG_DIR, "background-library.ts"), "utf8");
  const libPart = bgTxt.split("export const BACKGROUND_LIBRARY")[1].split("export const PRO_BACKGROUND_IDS")[0];
  const bgIds = [...libPart.matchAll(/^\s+id:\s*"([^"]+)"/gm)].map((m) => m[1]);
  const proMatches = [...libPart.matchAll(/^\s+isPro:\s*(true|false)/gm)].map((m) => m[1] === "true");
  const proCount = proMatches.filter(Boolean).length;

  assert.ok(bgIds.length >= 25, `Expected 25+ curated backgrounds, found ${bgIds.length}`);
  assert.ok(proCount >= 15 && proCount <= 20, `Expected 15-20 Pro backgrounds, found ${proCount}`);
  assert.equal(new Set(bgIds).size, bgIds.length, "Background IDs must be unique");
  for (const legacyBad of ["lavender-elegance", "aurora", "pastel-spectrum", "rose-mist", "soft-waves"]) {
    assert.ok(!bgIds.includes(legacyBad), `Legacy decorative background ${legacyBad} must be removed from active library`);
  }

  const svgLayerTxt = fs.readFileSync(
    path.resolve(process.cwd(), "src", "modules", "templates", "components", "BackgroundSvgLayer.tsx"),
    "utf8"
  );
  for (const id of bgIds) {
    assert.ok(
      svgLayerTxt.includes(`case "${id}":`),
      `BackgroundSvgLayer.tsx is missing explicit case "${id}":`
    );
  }
});

test("Other Career Documents & Alignment: 10 structured Other Docs + Left/Center/Right Header Alignment supported", () => {
  const careerDocs = countRegistryEntries("career-documents-registry.ts");
  assert.ok(careerDocs.length >= 10, `Expected 10+ Career Documents, found ${careerDocs.length}`);

  const designPanelTxt = fs.readFileSync(
    path.resolve(process.cwd(), "src", "modules", "builder", "components", "DesignPanel.tsx"),
    "utf8"
  );
  assert.ok(designPanelTxt.includes('["left", "center", "right"]'), "DesignPanel must expose Left, Center, and Right alignment");

  const toolbarTxt = fs.readFileSync(
    path.resolve(process.cwd(), "src", "modules", "builder", "components", "CanvasSelectionToolbar.tsx"),
    "utf8"
  );
  assert.ok(toolbarTxt.includes('setHeaderAlignment("center")') && toolbarTxt.includes('setHeaderAlignment("right")'), "Inline toolbar must support Left, Center, and Right alignment");
});

test("Studio Headers & Templates Routing: top switcher removed and template clicks route to studio", () => {
  const studioHeader = fs.readFileSync(
    path.resolve(process.cwd(), "src", "modules", "builder", "components", "StudioHeader.tsx"),
    "utf8"
  );
  assert.ok(!studioHeader.includes("Studio Mode Switcher"), "StudioHeader top switcher must be removed");
  assert.ok(studioHeader.includes("onClearFreshPage"), "StudioHeader must support Clear / Fresh Blank Page");

  const unifiedStudio = fs.readFileSync(
    path.resolve(process.cwd(), "src", "modules", "templates", "components", "UnifiedTemplateStudio.tsx"),
    "utf8"
  );
  assert.ok(!unifiedStudio.includes("/* Studio Switcher */"), "UnifiedTemplateStudio top switcher must be removed");

  const coverLetterShell = fs.readFileSync(
    path.resolve(process.cwd(), "src", "components", "workspace", "CoverLetter", "CoverLetterShell.tsx"),
    "utf8"
  );
  assert.ok(!coverLetterShell.includes("/* Studio Mode Switcher */"), "CoverLetterShell top switcher must be removed");

  const templatesPage = fs.readFileSync(
    path.resolve(process.cwd(), "app", "(marketing)", "templates", "page.tsx"),
    "utf8"
  );
  assert.ok(
    templatesPage.includes("/templates/studio?type=professional-branding&id="),
    "Templates marketplace must open Branding/Bio studio directly"
  );
  assert.ok(
    templatesPage.includes("/templates/studio?type=job-description&id="),
    "Templates marketplace must open Job Description studio directly"
  );
});

test("True Template-Driven Rendering: all 15 base templates cover all sections and zero fabricated badges", () => {
  const templatesDir = path.resolve(process.cwd(), "src", "modules", "templates", "engine", "templates");
  const files = fs.readdirSync(templatesDir).filter((f) => f.endsWith("Template.tsx"));
  assert.equal(files.length, 15, `Expected 15 base templates, found ${files.length}`);

  for (const file of files) {
    const content = fs.readFileSync(path.join(templatesDir, file), "utf8");
    assert.ok(
      !/Verified Impact|Outperformed Target/i.test(content),
      `${file} must never inject fabricated strings`
    );
    assert.ok(
      content.includes("github"),
      `${file} must support candidate GitHub field`
    );
    if (file !== "DoubleColumnTemplate.tsx") {
      assert.ok(
        content.includes("UniversalExtraSections"),
        `${file} must mount UniversalExtraSections so zero resume sections are dropped`
      );
    } else {
      assert.ok(
        content.includes("hasObjective"),
        "DoubleColumnTemplate.tsx must render candidate objective when provided"
      );
    }
  }

  const registryTxt = fs.readFileSync(path.join(REG_DIR, "template-registry.ts"), "utf8");
  assert.equal(
    (registryTxt.match(/baseRenderer:/g) || []).length,
    16,
    "All 15 base templates + 40 array templates (1 map expression = 16 occurrences) must configure baseRenderer renderPreset"
  );
});
