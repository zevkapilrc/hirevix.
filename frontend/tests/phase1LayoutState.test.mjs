import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const readRel = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

test("layoutState.ts defines single source of truth with zero `any`", () => {
  const src = readRel("src/modules/templates/utils/layoutState.ts");
  assert.doesNotMatch(src, /:\s*any\b|\bas\s+any\b/);
  assert.match(src, /export interface ResumeLayoutState/);
  assert.match(src, /export function createInitialLayoutState/);
  assert.match(src, /export function moveSectionInLayout/);
  assert.match(src, /export function addPageToLayout/);
  assert.match(src, /export function removeEmptyPagesFromLayout/);
  assert.match(src, /export function syncLegacyFromLayout/);
});

test("Left rail replaces AI with Fix Mistakes, removes ATS, adds Preview", () => {
  const rail = readRel("src/modules/builder/components/StudioLeftRail.tsx");
  assert.match(rail, /id:\s*"fix-mistakes",\s*label:\s*"Fix Mistakes"/);
  assert.match(rail, /id:\s*"preview",\s*label:\s*"Preview"/);
  assert.doesNotMatch(rail, /id:\s*"ai"/);
  assert.doesNotMatch(rail, /id:\s*"check"/);
});

test("StudioHeader has green Download, Cloud save button, no duplicate tools or Offline label", () => {
  const header = readRel("src/modules/builder/components/StudioHeader.tsx");
  assert.match(header, /bg-\[#174C3C\]/);
  assert.match(header, /data-testid="studio-cloud-save-btn"/);
  assert.doesNotMatch(header, />Offline</);
  assert.doesNotMatch(header, /data-testid="toolbar-fix-mistakes"/);
  assert.doesNotMatch(header, /data-testid="toolbar-rearrange"/);
  assert.doesNotMatch(header, /data-testid="toolbar-templates"/);
  assert.doesNotMatch(header, /data-testid="toolbar-design"/);
});

test("ResumeStudioWorkspace removes right rail and persists user activity", () => {
  const studio = readRel("src/modules/builder/ResumeStudioWorkspace.tsx");
  assert.doesNotMatch(studio, /data-testid="studio-right-rail"/);
  assert.match(studio, /hirevix_resume_last_activity/);
  assert.match(studio, /tool === "fix-mistakes"/);
  assert.match(studio, /tool === "preview"/);
});
