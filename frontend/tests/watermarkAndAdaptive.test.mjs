import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

function loadTsWithAliases(relPath, cache = new Map()) {
  const fullPath = path.resolve(process.cwd(), relPath);
  if (cache.has(fullPath)) return cache.get(fullPath).exports;

  const src = fs.readFileSync(fullPath, "utf8");
  const { outputText } = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
      resolveJsonModule: true,
    },
  });

  const mod = { exports: {} };
  cache.set(fullPath, mod);

  const customRequire = (spec) => {
    if (spec.startsWith("@/")) {
      const targetRel = spec.slice(2);
      for (const ext of [".ts", ".tsx", ""]) {
        const fp = path.resolve(process.cwd(), targetRel + ext);
        if (fs.existsSync(fp)) {
          if (fp.endsWith(".json")) return JSON.parse(fs.readFileSync(fp, "utf8"));
          return loadTsWithAliases(targetRel + ext, cache);
        }
      }
    }
    if (spec.startsWith(".")) {
      const baseDir = path.dirname(relPath);
      const joined = path.join(baseDir, spec);
      for (const ext of ["", ".ts", ".tsx", ".json"]) {
        const fp = path.resolve(process.cwd(), joined + ext);
        if (fs.existsSync(fp)) {
          if (fp.endsWith(".json")) return JSON.parse(fs.readFileSync(fp, "utf8"));
          return loadTsWithAliases(joined + ext, cache);
        }
      }
    }
    return require(spec);
  };

  const fn = new Function("exports", "require", "module", "__filename", "__dirname", outputText);
  fn(mod.exports, customRequire, mod, fullPath, path.dirname(fullPath));
  return mod.exports;
}

const watermarkPolicy = loadTsWithAliases("src/modules/builder/watermarkPolicy.ts");
const arrangeEngine = loadTsWithAliases("src/modules/builder/layoutArrangeEngine.ts");

function makeBaseConfig(overrides = {}) {
  return {
    spacing: "normal",
    spacingLevel: 3,
    margins: "balanced",
    marginLevel: 3,
    lineHeightLevel: 3,
    paragraphSpacing: "normal",
    fontSize: "standard",
    columnLayout: "two-col-left",
    leftSections: ["summary", "experience", "projects"],
    rightSections: ["skills", "education", "certifications", "achievements", "languages"],
    ...overrides,
  };
}

test("Free users always render 'Hirevix Studio' watermark even if preference is tampered to false", () => {
  assert.equal(watermarkPolicy.HIREVIX_STUDIO_WATERMARK_TEXT, "Hirevix Studio");
  assert.equal(watermarkPolicy.computeEffectiveShowWatermark(false, true), true);
  assert.equal(watermarkPolicy.computeEffectiveShowWatermark(false, false), true);
  assert.equal(watermarkPolicy.sanitizeWatermarkPreference(false, false), true);
  assert.equal(watermarkPolicy.resolveWatermarkText("Legacy text"), "Hirevix Studio");
});

test("Verified Pro users default watermark ON and can toggle ON or OFF cleanly", () => {
  assert.equal(watermarkPolicy.computeEffectiveShowWatermark(true), true);
  assert.equal(watermarkPolicy.computeEffectiveShowWatermark(true, true), true);
  assert.equal(watermarkPolicy.computeEffectiveShowWatermark(true, false), false);
  assert.equal(watermarkPolicy.sanitizeWatermarkPreference(true, false), false);
  assert.equal(watermarkPolicy.sanitizeWatermarkPreference(true, true), true);
});

test("Short resume content expands comfortable whitespace evenly while staying strictly 1 page", () => {
  const shortResume = {
    personalInfo: { fullName: "Ananya Rao", professionalTitle: "Product Analyst" },
    summary: "Detail-oriented analyst with SQL and experimentation experience.",
    experience: [
      {
        id: "e1",
        jobTitle: "Analyst Intern",
        company: "Acme Analytics",
        startDate: "2024",
        endDate: "Present",
        description: "Built weekly retention cohorts in SQL and Tableau.",
        achievements: ["Built weekly retention cohorts in SQL and Tableau."],
      },
    ],
    education: [{ id: "ed1", degree: "B.Tech CS", institution: "NIT", graduationYear: "2024" }],
    skills: { technical: ["SQL", "Python", "Tableau"] },
  };

  const plan = arrangeEngine.computeArrangePlan({
    mode: "smart",
    resumeData: shortResume,
    templateId: "double-column",
    currentConfig: makeBaseConfig({
      spacing: "compact",
      spacingLevel: 2,
      marginLevel: 2,
      lineHeightLevel: 2,
      paragraphSpacing: "compact",
      fontSize: "small",
    }),
    domMeasurement: {
      page1ScrollHeight: 610,
      page1CapacityPx: 1122,
      fillPercent: 48,
      overflowPx: 0,
      horizontalClip: false,
      renderedPages: 1,
    },
  });

  assert.equal(plan.fittedOnOnePage, true);
  assert.equal(plan.usedTwoPageException, false);
  assert.ok(plan.nextConfig.spacingLevel >= 4, `Expected expanded spacing >=4, got ${plan.nextConfig.spacingLevel}`);
  assert.ok(plan.nextConfig.marginLevel >= 3, `Expected comfortable margin >=3, got ${plan.nextConfig.marginLevel}`);
  assert.equal(plan.nextConfig.fontSize, "standard");
});

test("Moderate resume content preserves clean balanced single-page rhythm", () => {
  const moderateResume = {
    personalInfo: { fullName: "Rohan Mehta", professionalTitle: "Full Stack Engineer" },
    summary: "Senior engineer shipping React and FastAPI systems for 4+ years.",
    experience: [
      {
        id: "e1",
        jobTitle: "Senior Software Engineer",
        company: "FinStack",
        startDate: "2022",
        endDate: "Present",
        description: "Led checkout API optimization.",
        achievements: [
          "Led checkout API optimization reducing P95 latency by 38% across 120K daily users.",
          "Designed automated PDF generation pipeline with zero downtime.",
        ],
      },
      {
        id: "e2",
        jobTitle: "Software Engineer",
        company: "CloudScale",
        startDate: "2020",
        endDate: "2022",
        description: "Built role-based React dashboards and Postgres migrations.",
        achievements: ["Built role-based React dashboards and Postgres migrations."],
      },
    ],
    projects: [{ id: "p1", name: "QueryLens", description: "SQL plan analyzer CLI." }],
    education: [{ id: "ed1", degree: "B.E. Computer Science", institution: "BMSCE", graduationYear: "2020" }],
    skills: { technical: ["TypeScript", "React", "Next.js", "Python", "FastAPI", "PostgreSQL"] },
  };

  const plan = arrangeEngine.computeArrangePlan({
    mode: "smart",
    resumeData: moderateResume,
    templateId: "double-column",
    currentConfig: makeBaseConfig({ spacingLevel: 3, marginLevel: 3, paragraphSpacing: "normal" }),
    domMeasurement: {
      page1ScrollHeight: 910,
      page1CapacityPx: 1122,
      fillPercent: 81,
      overflowPx: 0,
      horizontalClip: false,
      renderedPages: 1,
    },
  });

  assert.equal(plan.fittedOnOnePage, true);
  assert.equal(plan.nextConfig.paragraphSpacing, "normal");
  assert.ok(plan.nextConfig.spacingLevel >= 2 && plan.nextConfig.spacingLevel <= 4);
});

test("Extensive overflowing resume respects >= 9.5pt readability floor and activates 2-page continuation instead of unreadable cramming", () => {
  const hugeExperience = Array.from({ length: 8 }, (_, idx) => ({
    id: `e${idx}`,
    jobTitle: `Principal Architect Role ${idx + 1}`,
    company: `Enterprise Systems Corp ${idx + 1}`,
    startDate: "2016",
    endDate: "2025",
    description: "Architected global platform reliability initiatives.",
    achievements: Array.from(
      { length: 5 },
      (__, b) =>
        `Led global platform reliability initiative #${b + 1} reducing tail latency by ${15 + b}% across multi-region clusters.`
    ),
  }));

  const massiveResume = {
    personalInfo: { fullName: "Vikram Deshmukh", professionalTitle: "Principal Platform Architect" },
    summary: "Extensive enterprise career spanning distributed systems, ML infrastructure, and engineering leadership.",
    experience: hugeExperience,
    projects: [
      { id: "p1", name: "EdgeMesh", description: "Global traffic routing engine." },
      { id: "p2", name: "StreamVault", description: "Petabyte event log store." },
    ],
    education: [
      { id: "ed1", degree: "M.Tech Distributed Systems", institution: "IISc", graduationYear: "2015" },
    ],
    skills: {
      technical: ["Go", "Rust", "Kubernetes", "Terraform", "Kafka", "PostgreSQL", "PyTorch", "gRPC", "Redis"],
    },
  };

  const plan = arrangeEngine.computeArrangePlan({
    mode: "smart",
    resumeData: massiveResume,
    templateId: "double-column",
    currentConfig: makeBaseConfig({ fontSize: "large", spacingLevel: 5, marginLevel: 4 }),
    domMeasurement: {
      page1ScrollHeight: 2050,
      page1CapacityPx: 1122,
      fillPercent: 182,
      overflowPx: 928,
      horizontalClip: false,
      renderedPages: 2,
    },
  });

  assert.equal(plan.usedTwoPageException, true);
  assert.ok(["medium", "small", "standard"].includes(plan.nextConfig.fontSize));
  assert.equal(plan.validation.readabilityProtected, true);
  assert.equal(plan.validation.contentPreserved, true);
});
