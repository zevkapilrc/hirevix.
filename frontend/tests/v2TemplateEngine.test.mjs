import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const readRel = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

test("v2 template engine modules and gallery have zero `any` types", () => {
  for (const rel of [
    "src/modules/templates/v2/types.ts",
    "src/modules/templates/v2/fixtures.ts",
    "src/modules/templates/v2/registry.ts",
    "src/modules/templates/v2/ResumeRenderer.tsx",
    "app/resume/v2-preview/page.tsx",
    "app/resume/v2-gallery/page.tsx",
  ]) {
    const src = readRel(rel);
    assert.doesNotMatch(src, /:\s*any\b|\bas\s+any\b/, `${rel} must not use any`);
  }
});

test("Registry exports exactly 30 unique ORIGINAL templates across all 7 categories", () => {
  const reg = readRel("src/modules/templates/v2/registry.ts");
  const ids = [...reg.matchAll(/^\s*id:\s*"([^"]+)"/gm)].map((m) => m[1]);
  assert.equal(ids.length, 30, `Expected exactly 30 templates, got ${ids.length}`);
  assert.equal(new Set(ids).size, 30, "All 30 template IDs must be strictly unique");

  const counts = {
    ats: ids.filter((id) => id.startsWith("hv-ats-")).length,
    modern: ids.filter((id) => id.startsWith("hv-modern-")).length,
    academic: ids.filter((id) => id.startsWith("hv-ivy-")).length,
    creative: ids.filter((id) => id.startsWith("hv-creative-")).length,
    photo: ids.filter((id) => id.startsWith("hv-photo-")).length,
    timeline: ids.filter((id) => id.startsWith("hv-timeline-")).length,
    student: ids.filter((id) => id.startsWith("hv-student-")).length,
  };
  assert.deepEqual(counts, {
    ats: 6,
    modern: 5,
    academic: 5,
    creative: 4,
    photo: 3,
    timeline: 3,
    student: 4,
  });
});

test("ResumeRenderer supports A4/Letter, clean links, print rules, and intact short sections", () => {
  const src = readRel("src/modules/templates/v2/ResumeRenderer.tsx");
  assert.match(src, /hasSectionContent/);
  assert.match(src, /displayLink/);
  assert.match(src, /data-v2-on-dark/);
  assert.match(src, /keepIntact/);
  assert.match(src, /@page/);
  assert.match(src, /overflowWrap:\s*"anywhere"/);
});
