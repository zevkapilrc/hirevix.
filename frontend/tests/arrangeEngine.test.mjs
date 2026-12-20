import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

// Minimal module resolver supporting '@/src/...' paths inside pure TS test harness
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
      const candidates = [
        targetRel + ".ts",
        targetRel + ".tsx",
        targetRel,
      ];
      for (const c of candidates) {
        const fp = path.resolve(process.cwd(), c);
        if (fs.existsSync(fp)) {
          if (fp.endsWith(".json")) return JSON.parse(fs.readFileSync(fp, "utf8"));
          return loadTsWithAliases(c, cache);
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
    if (spec === "zustand" || spec === "zustand/middleware") {
      return {
        create: () => () => ({}),
        persist: (fn) => fn,
      };
    }
    return require(spec);
  };

  const fn = new Function("exports", "require", "module", "__filename", "__dirname", outputText);
  fn(mod.exports, customRequire, mod, fullPath, path.dirname(fullPath));
  return mod.exports;
}

const paginator = loadTsWithAliases("src/modules/templates/utils/resumePaginator.ts");
const arrangeMod = loadTsWithAliases("src/modules/builder/layoutArrangeEngine.ts");

function makeBaseSnapshot(overrides = {}) {
  return {
    spacing: "relaxed",
    spacingLevel: 5,
    margins: "wide",
    marginLevel: 5,
    lineHeightLevel: 4,
    paragraphSpacing: "relaxed",
    fontSize: "large",
    columnLayout: "two-col-left",
    leftSections: ["summary", "experience", "projects", "publications", "volunteer", "customSections"],
    rightSections: ["achievements", "skills", "education", "training", "certifications", "languages"],
    ...overrides,
  };
}

const SHORT_FRESHER = {
  personalInfo: { fullName: "Kiran Rao", professionalTitle: "CS Student", email: "k@example.com", phone: "9876543210", location: "Pune" },
  summary: "Final-year CS student building Python & React apps.",
  experience: [],
  projects: [{ id: "p1", name: "Notes Sync", description: "FastAPI markdown note sync", technologies: ["Python", "React"], achievements: ["Synced 200 users"] }],
  education: [{ id: "e1", institution: "COEP", degree: "B.Tech CS", field: "CS", location: "Pune", startDate: "2022", endDate: "2026" }],
  skills: { technical: ["Python", "React", "SQL"], soft: [], tools: [], languages: [], frameworks: [] },
  certifications: [],
  achievements: [],
};

const MULTI_PROJECT_FRESHER = {
  ...SHORT_FRESHER,
  projects: [1, 2, 3].map((i) => ({
    id: `p${i}`,
    name: `Project ${i}`,
    description: "Built distributed API & responsive UI with Postgres storage and caching.",
    technologies: ["Python", "FastAPI", "React", "PostgreSQL"],
    achievements: ["Automated test coverage above 85%", "Reduced response time across endpoints"],
  })),
  skills: {
    technical: ["Python", "FastAPI", "TypeScript", "React", "PostgreSQL", "Docker", "Redis", "Git", "SQL", "Linux"],
    soft: ["Collaboration", "Problem Solving"],
    tools: ["Pytest", "Playwright"],
    languages: [],
    frameworks: ["Next.js"],
  },
  certifications: [
    { id: "c1", name: "AWS Cloud Practitioner", issuer: "AWS", date: "2025" },
    { id: "c2", name: "PCAP Python", issuer: "Python Institute", date: "2025" },
  ],
};

const SENIOR_EXTENSIVE = {
  personalInfo: { fullName: "Meera Krishnan", professionalTitle: "Principal Staff Architect", email: "m@example.com", phone: "9876500000", location: "Bengaluru" },
  summary: "Principal architect with 11+ years leading multi-region distributed platforms, cloud governance, payment reliability, and global engineering organizations across fintech and developer infrastructure.",
  experience: [1, 2, 3, 4, 5].map((i) => ({
    id: `exp${i}`,
    company: `Enterprise Corp ${i}`,
    position: `Staff Engineer Level ${i}`,
    location: "Bengaluru",
    startDate: `20${14 + i}-01`,
    endDate: `20${16 + i}-01`,
    current: i === 5,
    description: "Led mission-critical distributed storage & API mesh.",
    achievements: [
      "Architected low-latency routing tier handling 25k requests per second at 99.99% SLA.",
      "Mentored 12 engineers and established cross-org RFC standards.",
      "Cut cloud spend by 30% via right-sizing and caching.",
    ],
  })),
  projects: [1, 2].map((i) => ({
    id: `sp${i}`,
    name: `Platform Initiative ${i}`,
    description: "Open-source schema registry and telemetry backbone.",
    technologies: ["Go", "Kubernetes", "Kafka", "PostgreSQL"],
    achievements: ["Adopted by 40 internal teams"],
  })),
  education: [
    { id: "se1", institution: "IISc Bengaluru", degree: "M.Tech", field: "Distributed Systems", location: "Bengaluru", startDate: "2012", endDate: "2014" },
    { id: "se2", institution: "NIT Trichy", degree: "B.Tech", field: "CSE", location: "Trichy", startDate: "2008", endDate: "2012" },
  ],
  skills: MULTI_PROJECT_FRESHER.skills,
  certifications: MULTI_PROJECT_FRESHER.certifications,
  achievements: [{ id: "a1", title: "Architecture Excellence Award", description: "Recognized company-wide", date: "2024" }],
};

test("1. Fresher vs Experienced candidate classification and section prioritization work accurately", () => {
  assert.equal(arrangeMod.classifyCandidateProfile(SHORT_FRESHER), "fresher");
  assert.equal(arrangeMod.classifyCandidateProfile(SENIOR_EXTENSIVE), "experienced");

  const fresherPlan = arrangeMod.computeArrangePlan({
    mode: "balance",
    resumeData: MULTI_PROJECT_FRESHER,
    templateId: "double-column",
    currentConfig: makeBaseSnapshot(),
    domMeasurement: { pageCountRendered: 2, page1ScrollHeight: 1180, page1CapacityPx: 1123, overflowPx: 57, fillPercent: 105, horizontalClip: false, minComputedBodyPx: 11, leftColHeight: 1150, rightColHeight: 620, sectionHeights: {} },
  });

  assert.equal(fresherPlan.candidateProfile, "fresher");
  assert.ok(fresherPlan.appliedSteps.some((s) => s.toLowerCase().includes("education")));
  assert.equal(fresherPlan.validation.contentPreserved, true);
});

test("2. One-Page Fit brings slightly overflowing 2-page resume onto 1 A4 page while protecting >= 9pt readability", () => {
  const oneYrResume = {
    ...SHORT_FRESHER,
    experience: [
      {
        id: "ex1",
        company: "SaaS Startup",
        position: "Software Engineer",
        location: "Bengaluru",
        startDate: "2024-01",
        endDate: "Present",
        current: true,
        achievements: ["Built REST endpoints in FastAPI", "Improved React dashboard state updates"],
      },
    ],
    projects: MULTI_PROJECT_FRESHER.projects.slice(0, 2),
    skills: MULTI_PROJECT_FRESHER.skills,
  };

  const plan = arrangeMod.computeArrangePlan({
    mode: "one_page",
    resumeData: oneYrResume,
    templateId: "double-column",
    currentConfig: makeBaseSnapshot(), // started loose/large/relaxed causing overflow!
    domMeasurement: { pageCountRendered: 2, page1ScrollHeight: 1310, page1CapacityPx: 1123, overflowPx: 187, fillPercent: 117, horizontalClip: false, minComputedBodyPx: 13.5, leftColHeight: 1290, rightColHeight: 750, sectionHeights: {} },
  });

  assert.equal(plan.fittedOnOnePage, true);
  assert.equal(plan.comparison.afterPages, 1);
  assert.ok(plan.nextConfig.marginLevel >= 1);
  assert.ok(plan.nextConfig.spacingLevel <= 2);

  // When overflow exceeds spacing + margin headroom (> 266px), font scale steps down gently from 'large' -> 'standard'
  const heavyOneYrPlan = arrangeMod.computeArrangePlan({
    mode: "one_page",
    resumeData: oneYrResume,
    templateId: "double-column",
    currentConfig: makeBaseSnapshot(),
    domMeasurement: { pageCountRendered: 2, page1ScrollHeight: 1410, page1CapacityPx: 1123, overflowPx: 287, fillPercent: 126, horizontalClip: false, minComputedBodyPx: 13.5, leftColHeight: 1390, rightColHeight: 750, sectionHeights: {} },
  });
  assert.equal(heavyOneYrPlan.fittedOnOnePage, true);
  assert.ok(["small", "medium", "standard"].includes(heavyOneYrPlan.nextConfig.fontSize));
});

test("3. Extensive Senior Resume triggers honest Two-Page Exception without shrinking below readable floor or dropping entries", () => {
  const plan = arrangeMod.computeArrangePlan({
    mode: "one_page",
    resumeData: SENIOR_EXTENSIVE,
    templateId: "single-column",
    currentConfig: makeBaseSnapshot({ columnLayout: "single" }),
    domMeasurement: { pageCountRendered: 2, page1ScrollHeight: 1950, page1CapacityPx: 1123, overflowPx: 827, fillPercent: 160, horizontalClip: false, minComputedBodyPx: 11.5, leftColHeight: 1950, rightColHeight: 1950, sectionHeights: {} },
  });

  assert.equal(plan.usedTwoPageException, true);
  assert.equal(plan.comparison.afterPages, 2);
  assert.ok(plan.twoPageReason && plan.twoPageReason.length > 20);
  assert.equal(plan.validation.readabilityProtected, true);
  assert.equal(plan.validation.contentPreserved, true);
});

test("4. Template-Aware Arrangement respects single-column ATS templates and restores defaults cleanly in Reset mode", () => {
  const ivySmart = arrangeMod.computeArrangePlan({
    mode: "smart",
    resumeData: MULTI_PROJECT_FRESHER,
    templateId: "ivy-league",
    currentConfig: makeBaseSnapshot({ columnLayout: "two-col-left" }), // even if drifted, respects fixed 1-col!
  });
  assert.equal(ivySmart.nextConfig.columnLayout, "single");

  const execReset = arrangeMod.computeArrangePlan({
    mode: "reset",
    resumeData: SENIOR_EXTENSIVE,
    templateId: "crest",
    currentConfig: makeBaseSnapshot({ spacingLevel: 1, marginLevel: 1, fontSize: "small" }),
  });
  assert.equal(execReset.nextConfig.marginLevel, 3);
  assert.equal(execReset.nextConfig.fontSize, "standard");
});

test("5. Resume Paginator avoids orphan sliver on Page 2 when tight margin/paragraph spacing fits comfortably", () => {
  const tightPages = paginator.paginateResumeData(
    MULTI_PROJECT_FRESHER,
    "double-column",
    "compact",
    "narrow",
    { fontSize: "medium", marginLevel: 1, lineHeightLevel: 1, paragraphSpacing: "compact" }
  );
  assert.equal(tightPages.length, 1);

  const seniorPages = paginator.paginateResumeData(
    SENIOR_EXTENSIVE,
    "ivy-league",
    "normal",
    "balanced",
    { fontSize: "standard", marginLevel: 3, lineHeightLevel: 2, paragraphSpacing: "normal" }
  );
  assert.equal(seniorPages.length, 2);
  assert.ok(seniorPages[1].experience.length + seniorPages[1].projects.length + seniorPages[1].education.length > 0);
});
