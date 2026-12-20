import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

function loadTsModule(relPath) {
  const fullPath = path.resolve(process.cwd(), relPath);
  const src = fs.readFileSync(fullPath, "utf8");
  const { outputText } = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  const fn = new Function("exports", "require", "module", "__filename", "__dirname", outputText);
  fn(mod.exports, require, mod, fullPath, path.dirname(fullPath));
  return mod.exports;
}

const atsMod = loadTsModule("src/modules/builder/atsEvaluation.ts");
const polishMod = loadTsModule("src/modules/builder/aiPolishEngine.ts");

const SAMPLE_RESUME = {
  personalInfo: {
    fullName: "Aarav Sharma",
    professionalTitle: "Full-Stack Software Engineer",
    email: "aarav.sharma@example.com",
    phone: "+91-9876543210",
    location: "Bengaluru, India",
    linkedin: "",
    github: "",
  },
  summary: "Highly motivated hardworking go-getter engineer building full-stack products.",
  experience: [
    {
      position: "Software Engineer",
      company: "FinEdge Systems",
      startDate: "2023-01",
      endDate: "Present",
      achievements: [
        "Responsible for building checkout REST APIs in Python and FastAPI.",
        "Worked on React performance optimization serving 40,000 monthly active users.",
      ],
    },
  ],
  projects: [
    {
      name: "Realtime Ledger Monitor",
      description: "Built PostgreSQL anomaly alert pipeline in Python.",
      technologies: ["Python", "PostgreSQL", "FastAPI"],
      achievements: ["Processed 10k events per hour reliably."],
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Science",
      institution: "NIT Surathkal",
      endDate: "2022",
      grade: "8.7/10",
    },
  ],
  skills: {
    technical: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Docker"],
    soft: ["Communication"],
  },
};

const FRESHER_RESUME = {
  personalInfo: {
    fullName: "Priya Nair",
    professionalTitle: "Backend Engineer (2026 Graduate)",
    email: "priya@example.com",
    phone: "+91-9811122233",
    location: "Chennai, India",
    linkedin: "https://linkedin.com/in/priya-nair",
    github: "https://github.com/priya-nair",
  },
  summary: "Computer Science graduate focused on Python, FastAPI backend systems, and PostgreSQL.",
  experience: [],
  projects: [
    {
      name: "Distributed Task Runner",
      description: "Engineered Redis-backed FastAPI task runner with retry telemetry.",
      technologies: ["Python", "FastAPI", "Redis", "PostgreSQL"],
      achievements: [
        "Scheduled 500 concurrent worker tasks reliably with idempotent locking.",
        "Added pytest suite covering worker recovery and metrics.",
      ],
    },
    {
      name: "Campus Scheduler API",
      description: "Designed TypeScript and PostgreSQL conflict solver API.",
      technologies: ["TypeScript", "Node.js", "PostgreSQL"],
      achievements: ["Eliminated timetable clashes across 12 university departments."],
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Science",
      institution: "Anna University",
      endDate: "2026",
      grade: "9.1/10",
    },
  ],
  skills: {
    technical: ["Python", "FastAPI", "PostgreSQL", "TypeScript", "Docker", "Git"],
    soft: ["Ownership"],
  },
};

test("10-Category Deterministic General ATS Engine works without JD and avoids hardcoded data", () => {
  const report = atsMod.evaluateBuilderATSReport(SAMPLE_RESUME, {
    templateId: "classic-standard",
    columnLayout: "single",
    font: "Inter",
    atsSafeMode: true,
  });

  assert.equal(report.analysis_type, "general");
  assert.equal(report.job_match_score, null);
  assert.equal(report.categories.length, 10);
  const sum = report.categories.reduce((acc, c) => acc + c.score, 0);
  assert.equal(report.overall_score, Math.round(sum));

  const serializedFixes = JSON.stringify(report.fixes).toLowerCase();
  assert.ok(!serializedFixes.includes("25% improvement"), "Must never fabricate 25% metrics");
  assert.ok(!serializedFixes.includes("your-profile"), "Must never inject fake LinkedIn placeholder");

  const linkedinFix = report.fixes.find((f) => f.target_path?.field === "linkedin");
  assert.ok(linkedinFix, "Should flag missing LinkedIn");
  assert.equal(linkedinFix.requires_user_input, true);
});

test("Fresher fair rubric scores detailed academic projects fairly with zero prior jobs", () => {
  const report = atsMod.evaluateBuilderATSReport(FRESHER_RESUME);
  assert.equal(report.is_fresher_path, true);
  assert.ok(report.overall_score >= 75, `Expected fresher score >= 75, got ${report.overall_score}`);
});

test("Applying real ATS fixes and Rechecking produces positive score delta and resolved issues", () => {
  const before = atsMod.evaluateBuilderATSReport(SAMPLE_RESUME);
  let updated = JSON.parse(JSON.stringify(SAMPLE_RESUME));

  for (const fix of before.fixes) {
    if (fix.requires_user_input && fix.target_path?.field === "linkedin") {
      updated = atsMod.applyAtsFixToResumeData(updated, fix, "https://linkedin.com/in/aarav-sharma");
    } else if (!fix.requires_user_input) {
      updated = atsMod.applyAtsFixToResumeData(updated, fix);
    }
  }

  const after = atsMod.evaluateBuilderATSReport(updated, { previousReport: before });
  assert.ok(after.comparison, "Comparison must be present when previousReport is passed");
  assert.ok(after.comparison.score_delta > 0, `Expected score improvement, got ${after.comparison.score_delta}`);
  assert.ok(after.comparison.resolved_issues.length >= 1, "At least one issue should resolve");
});

test("Job-Specific ATS mode separates General ATS from Job Match and highlights verified vs missing keywords", () => {
  const report = atsMod.evaluateBuilderATSReport(SAMPLE_RESUME, {
    targetRole: "Backend Infrastructure Engineer",
    jobDescription: "Looking for Python, FastAPI, PostgreSQL, Kubernetes, and Terraform experience.",
  });

  assert.equal(report.analysis_type, "job_specific");
  assert.equal(typeof report.job_match_score, "number");
  assert.ok(report.job_match);
  const matched = report.job_match.matched_requirements.map((m) => m.requirement.toLowerCase());
  const missing = report.job_match.missing_keywords.map((m) => m.toLowerCase());
  assert.ok(matched.some((t) => t.includes("python")));
  assert.ok(missing.some((t) => t.includes("kubernetes") || t.includes("terraform")));
});

test("AI Polish Engine exposes 7 modes, accurate word-level diff, and non-destructive resume patching", () => {
  assert.equal(polishMod.POLISH_MODE_OPTIONS.length, 7);
  assert.equal(polishMod.mapLegacyAiMode("star_bullet"), "achievement");
  assert.equal(polishMod.mapLegacyAiMode("grammar_polish"), "grammar");

  const diff = polishMod.computeWordDiff(
    "Responsible for building checkout APIs",
    "Built scalable checkout APIs"
  );
  assert.ok(diff.originalSegments.some((d) => d.type === "removed"));
  assert.ok(diff.polishedSegments.some((d) => d.type === "added"));

  const patched = polishMod.applyPolishItemsToResumeData(SAMPLE_RESUME, [
    {
      item_id: "exp_0_0",
      section_key: "experience",
      label: "Bullet 1",
      target_path: { section: "experience", itemIndex: 0, bulletIndex: 0 },
      original_text: SAMPLE_RESUME.experience[0].achievements[0],
      polished_text: "Built checkout REST APIs in Python and FastAPI.",
      rationale: "Direct action verb",
      validation_passed: true,
      warnings: [],
      missing_evidence_prompts: [],
      rejected_claims: [],
    },
  ]);

  assert.equal(patched.experience[0].achievements[0], "Built checkout REST APIs in Python and FastAPI.");
  assert.equal(patched.experience[0].achievements[1], SAMPLE_RESUME.experience[0].achievements[1]);
});

test("Preview Watermark Removal: 'Made in Hyrevix Studio' text is completely removed from renderers", () => {
  const filesToCheck = [
    "src/modules/templates/components/ResumeTemplateRenderer.tsx",
    "src/modules/templates/components/CoverLetterTemplateRenderer.tsx",
    "src/modules/templates/components/UniversalTemplateDocRenderer.tsx",
    "src/modules/builder/components/DesignPanel.tsx",
    "src/modules/builder/components/TemplateCustomizerDrawer.tsx",
  ];
  for (const rel of filesToCheck) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), "utf8");
    assert.ok(
      !content.includes("Made in Hyrevix Studio"),
      `${rel} must not contain 'Made in Hyrevix Studio'`
    );
  }
});

test("Canva Studio & Real ATS Template Validation: all 55 templates validated & print preserves resume headers", () => {
  const valPath = path.resolve(
    process.cwd(),
    "src",
    "modules",
    "templates",
    "registry",
    "template-validation-results.json"
  );
  const valJson = JSON.parse(fs.readFileSync(valPath, "utf8"));
  const entries = Object.values(valJson.templates || {});
  assert.ok(entries.length >= 55, `Expected 55+ validated templates, found ${entries.length}`);
  assert.ok(entries.every((e) => e.zeroOverlapClip === true && e.contactExtracted === true));

  const toolbarPath = path.resolve(
    process.cwd(),
    "src",
    "modules",
    "builder",
    "components",
    "CanvasSelectionToolbar.tsx"
  );
  assert.ok(fs.existsSync(toolbarPath), "CanvasSelectionToolbar component must exist");

  const cssSrc = fs.readFileSync(path.resolve(process.cwd(), "app", "globals.css"), "utf8");
  assert.ok(
    cssSrc.includes(':not([data-resume-paper="true"] header)'),
    "globals.css @media print must preserve candidate <header> inside [data-resume-paper='true']"
  );
});
