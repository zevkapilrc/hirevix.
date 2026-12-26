import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const readRel = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

test("Template registry has >= 70 unique templates across all 7 categories", () => {
  const reg = readRel("src/modules/templates/registry/template-registry.ts");
  // Check 15 base engines + 55 preset tuple entries
  const baseIds = [...reg.matchAll(/^\s*id:\s*"([^"]+)"/gm)].map((m) => m[1]);
  const presetIds = [...reg.matchAll(/^\s*\["([a-z0-9-]+)",\s*"[^"]+"/gm)].map((m) => m[1]);
  const allIds = [...baseIds, ...presetIds];

  assert.ok(allIds.length >= 70, `Expected >= 70 templates, found ${allIds.length}`);
  assert.equal(new Set(allIds).size, allIds.length, "All template IDs must be strictly unique");

  // Verify Overleaf-inspired Academic, Corporate, Student & Specialized categories
  assert.ok(allIds.includes("phd-candidate-cv"));
  assert.ok(allIds.includes("postdoctoral-cv"));
  assert.ok(allIds.includes("university-faculty-cv"));
  assert.ok(allIds.includes("publications-cv"));
  assert.ok(allIds.includes("banking-professional"));
  assert.ok(allIds.includes("legal-professional"));
  assert.ok(allIds.includes("campus-placement"));
  assert.ok(allIds.includes("hybrid-resume"));
  assert.ok(allIds.includes("swiss-editorial"));
});

test("TemplatesPanel provides multi-facet Layout, Photo, ATS and Sort controls", () => {
  const panel = readRel("src/modules/builder/components/TemplatesPanel.tsx");
  assert.match(panel, /data-testid="template-filter-layout"/);
  assert.match(panel, /data-testid="template-filter-photo"/);
  assert.match(panel, /data-testid="template-sort-by"/);
  assert.match(panel, /ResponsiveTemplateThumbnail/);
  assert.match(panel, /ATS-First Only/);
});

test("templateRecommendation.ts uses metadata scoring with zero `any`", () => {
  const rec = readRel("src/modules/templates/utils/templateRecommendation.ts");
  assert.doesNotMatch(rec, /:\s*any\b|\bas\s+any\b/);
  assert.match(rec, /export function recommendTemplatesForUser/);
  assert.match(rec, /atsClassification === "ats_first"/);
});
