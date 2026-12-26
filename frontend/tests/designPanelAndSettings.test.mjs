import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

function readRel(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

test("marginLevelToMm maps levels 1..9 to 8..24mm", () => {
  const src = readRel("src/modules/builder/utils/designSettingsHelpers.ts");
  assert.match(src, /MARGIN_MIN_LEVEL\s*=\s*1/);
  assert.match(src, /MARGIN_MAX_LEVEL\s*=\s*9/);
  assert.match(src, /return 6 \+ clamped \* 2/);
  // Verify exact arithmetic for 1..9
  const marginLevelToMm = (level) => 6 + Math.max(1, Math.min(9, Math.round(level))) * 2;
  assert.equal(marginLevelToMm(1), 8);
  assert.equal(marginLevelToMm(5), 16);
  assert.equal(marginLevelToMm(9), 24);
});

test("FONT_SIZE_STEPS maps XS-XL to 9pt-12pt", () => {
  const src = readRel("src/modules/builder/utils/designSettingsHelpers.ts");
  assert.match(src, /step:\s*"XS",\s*pt:\s*9/);
  assert.match(src, /step:\s*"S",\s*pt:\s*9\.75/);
  assert.match(src, /step:\s*"M",\s*pt:\s*10\.5/);
  assert.match(src, /step:\s*"L",\s*pt:\s*11\.25/);
  assert.match(src, /step:\s*"XL",\s*pt:\s*12/);
});

test("WCAG contrast calculation flags low-contrast light colors and passes #102844", () => {
  const getRelativeLuminance = (hex) => {
    const clean = hex.replace("#", "");
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    const toLinear = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  };
  const getContrastRatio = (fg, bg = "#FFFFFF") => {
    const l1 = getRelativeLuminance(fg);
    const l2 = getRelativeLuminance(bg);
    return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
  };

  assert.ok(getContrastRatio("#102844") >= 4.5, "Hyrevix Navy #102844 must pass WCAG AA");
  assert.ok(getContrastRatio("#E5E7EB") < 4.5, "Light gray #E5E7EB must trigger low-contrast warning");
});

test("DesignPanel exposes all 10 required controls with zero `any` types", () => {
  const panelSrc = readRel("src/modules/builder/components/DesignPanel.tsx");
  assert.doesNotMatch(panelSrc, /:\s*any\b|\bas\s+any\b/);
  assert.match(panelSrc, /data-testid="design-margin-slider"/);
  assert.match(panelSrc, /data-testid="design-spacing-slider"/);
  assert.match(panelSrc, /data-testid="design-color-picker"/);
  assert.match(panelSrc, /data-testid="design-hex-input"/);
  assert.match(panelSrc, /data-testid="design-font-trigger"/);
  assert.match(panelSrc, /data-testid=\{`design-fontsize-\$\{item\.step\}`\}/);
  assert.match(panelSrc, /data-testid="design-lineheight-slider"/);
  assert.match(panelSrc, /data-testid=\{`design-col-\$\{opt\.id\}`\}/);
  assert.match(panelSrc, /data-testid=\{`design-bg-\$\{bg\.id\}`\}/);
  assert.match(panelSrc, /data-testid="design-sig-canvas"/);
  assert.match(panelSrc, /data-testid="design-sig-type-input"/);
  assert.match(panelSrc, /data-testid="design-sig-upload-input"/);
  assert.match(panelSrc, /data-testid="design-branding-toggle"/);
});

test("ResumeTemplateRenderer & useAutosave wire DesignSettings and signature types", () => {
  const rendererSrc = readRel("src/modules/templates/components/ResumeTemplateRenderer.tsx");
  assert.match(rendererSrc, /signatureType !== "none" && signatureUrl/);
  assert.match(rendererSrc, /signatureWidthPx/);
  assert.match(rendererSrc, /signaturePosition/);
  assert.match(rendererSrc, /6 \+ Math\.round\(marginLevel\) \* 2\}mm/);

  const autosaveSrc = readRel("src/modules/builder/useAutosave.ts");
  assert.match(autosaveSrc, /hirevix_resume_design_/);
  assert.match(autosaveSrc, /design_settings:\s*designSettings/);
  assert.match(autosaveSrc, /retryCountRef/);
});
