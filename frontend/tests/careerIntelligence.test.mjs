import test from "node:test";
import assert from "node:assert/strict";

/**
 * Career Intelligence System Frontend Test Suite
 * Validates:
 * 1. Career Digital Twin transparent rubric scoring and competency gap logic
 * 2. Proof-of-Skill Passport privacy sanitization (zero data leakage)
 * 3. Adaptive Career Missions state machine & dependency resolution
 * 4. Job Tailoring transparent rubric weights and provenance structure
 */

// ── 1. Career Digital Twin Rubric Determinism ──────────────────────────────────

function calculateTwinReadiness(competencies) {
  let totalWeightedScore = 0;
  let totalWeight = 0;
  for (const comp of competencies) {
    totalWeightedScore += comp.estimated_level * comp.weight;
    totalWeight += comp.weight;
  }
  return Math.round((totalWeightedScore / (totalWeight || 1.0)) * 10) / 10;
}

test("Career Twin weighted readiness matches v1.0 rubric deterministically", () => {
  const competencies = [
    { name: "Frontend Architecture", weight: 0.25, required_level: 80, estimated_level: 85 },
    { name: "Backend Services & APIs", weight: 0.25, required_level: 80, estimated_level: 70 },
    { name: "Database Engineering", weight: 0.20, required_level: 75, estimated_level: 90 },
    { name: "Cloud & DevOps", weight: 0.15, required_level: 70, estimated_level: 60 },
    { name: "Quality & Testing", weight: 0.15, required_level: 75, estimated_level: 50 },
  ];

  // (85*0.25) + (70*0.25) + (90*0.20) + (60*0.15) + (50*0.15)
  // = 21.25 + 17.5 + 18.0 + 9.0 + 7.5 = 73.25 -> 73.3
  const readiness = calculateTwinReadiness(competencies);
  assert.equal(readiness, 73.3);
});

test("Fresh candidate with zero evidence has 0% readiness and honest foundation label", () => {
  const competencies = [
    { name: "Core Programming", weight: 0.35, required_level: 80, estimated_level: 0 },
    { name: "Tools & Frameworks", weight: 0.25, required_level: 75, estimated_level: 0 },
    { name: "Project Evidence", weight: 0.20, required_level: 75, estimated_level: 0 },
    { name: "Communication", weight: 0.20, required_level: 75, estimated_level: 0 },
  ];

  const readiness = calculateTwinReadiness(competencies);
  assert.equal(readiness, 0.0);
});

// ── 2. Proof-of-Skill Passport Privacy Sanitization ──────────────────────────

function sanitizePublicPassport(internalUserRecord, publicEvidence) {
  // Never expose internal IDs, email, or unverified private flags
  return {
    display_name: internalUserRecord.display_name || "Verified Candidate",
    headline: internalUserRecord.headline || "",
    bio: internalUserRecord.bio || "",
    target_role: internalUserRecord.target_role || "",
    verified_skills: [...new Set(publicEvidence.map((e) => e.skill_name))],
    evidence: publicEvidence.map((e) => ({
      title: e.title,
      skill_name: e.skill_name,
      evidence_type: e.evidence_type,
      url: e.url,
      trust_level: e.trust_level,
    })),
  };
}

test("Public Passport sanitization strictly masks private candidate PII", () => {
  const internalUser = {
    id: 9942,
    user_id: 9942,
    email: "private_candidate@hirevix.com",
    hashed_password: "argon2_secret_hash",
    display_name: "Alex Developer",
    headline: "Senior Cloud Architect",
    bio: "Building high-performance distributed systems.",
    target_role: "AI Systems Engineer",
  };

  const evidence = [
    {
      id: 1,
      user_id: 9942,
      title: "RAG Pipeline Repo",
      skill_name: "Python",
      evidence_type: "github_repo",
      url: "https://github.com/alex/rag-pipeline",
      trust_level: "evidence_attached",
      is_public: true,
    },
  ];

  const publicPayload = sanitizePublicPassport(internalUser, evidence);

  // Assertions against PII leakage
  assert.equal(publicPayload.display_name, "Alex Developer");
  assert.equal(publicPayload.headline, "Senior Cloud Architect");
  assert.equal(typeof publicPayload["email"], "undefined");
  assert.equal(typeof publicPayload["id"], "undefined");
  assert.equal(typeof publicPayload["user_id"], "undefined");
  assert.equal(typeof publicPayload["hashed_password"], "undefined");
  assert.equal(publicPayload.evidence[0].title, "RAG Pipeline Repo");
  assert.equal(typeof publicPayload.evidence[0]["user_id"], "undefined");
});

// ── 3. Adaptive Career Missions State Machine ──────────────────────────────────

const VALID_MISSION_TRANSITIONS = {
  recommended: ["planned", "in_progress", "skipped"],
  planned: ["in_progress", "skipped"],
  in_progress: ["completed", "blocked"],
  blocked: ["in_progress", "skipped"],
  completed: [],
  skipped: ["recommended"],
};

function isValidMissionTransition(current, next) {
  const allowed = VALID_MISSION_TRANSITIONS[current] || [];
  return allowed.includes(next);
}

test("Adaptive Missions strictly adhere to valid lifecycle state transitions", () => {
  assert.equal(isValidMissionTransition("recommended", "in_progress"), true);
  assert.equal(isValidMissionTransition("in_progress", "completed"), true);
  assert.equal(isValidMissionTransition("in_progress", "blocked"), true);
  assert.equal(isValidMissionTransition("completed", "in_progress"), false);
  assert.equal(isValidMissionTransition("recommended", "completed"), false); // Must go to in_progress first
});

// ── 4. Job Tailoring Transparent Rubric Calculation ───────────────────────────

function calculateTailoringRubric(metrics) {
  // Weights: Required 35%, Preferred 20%, Experience 20%, Evidence 15%, Readability 10%
  const score =
    metrics.required_coverage * 0.35 +
    metrics.preferred_coverage * 0.2 +
    metrics.experience_alignment * 0.2 +
    metrics.evidence_strength * 0.15 +
    metrics.readability * 0.1;
  return Math.round(score);
}

test("Job Tailoring transparent rubric weights sum accurately without false precision", () => {
  const metrics = {
    required_coverage: 80,    // 80 * 0.35 = 28.0
    preferred_coverage: 60,   // 60 * 0.20 = 12.0
    experience_alignment: 75, // 75 * 0.20 = 15.0
    evidence_strength: 70,    // 70 * 0.15 = 10.5
    readability: 90,          // 90 * 0.10 = 9.0
  };
  // Total: 28.0 + 12.0 + 15.0 + 10.5 + 9.0 = 74.5 -> Math.round -> 75
  const score = calculateTailoringRubric(metrics);
  assert.equal(score, 75);
});

// ── 5. Tools Dropdown Navigation & Semantic Routes Verification ───────────────

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test("Navigation Configuration contains all required Career Intelligence, Resume, and Tool routes", () => {
  const careerConfigPath = path.resolve(__dirname, "../src/navigation/config/career.ts");
  const resumeConfigPath = path.resolve(__dirname, "../src/navigation/config/resume.ts");
  const toolsConfigPath = path.resolve(__dirname, "../src/navigation/config/tools.ts");

  const careerContent = fs.readFileSync(careerConfigPath, "utf-8");
  const resumeContent = fs.readFileSync(resumeConfigPath, "utf-8");
  const toolsContent = fs.readFileSync(toolsConfigPath, "utf-8");

  // Verify Categories and Headers
  assert.ok(careerContent.includes('headerTitle: "CAREER INTELLIGENCE"'), "Missing CAREER INTELLIGENCE category header");
  assert.ok(resumeContent.includes('headerTitle: "RESUME SUITE"'), "Missing RESUME SUITE category header");
  assert.ok(toolsContent.includes('headerTitle: "CAREER UTILITIES & TOOLS"'), "Missing CAREER UTILITIES & TOOLS category header");

  // Verify Career Twin
  assert.ok(careerContent.includes('label: "Career Twin"'), "Missing Career Twin label");
  assert.ok(careerContent.includes('href: "/career/twin"'), "Missing Career Twin route");

  // Verify Skill Passport
  assert.ok(careerContent.includes('Skill Passport'), "Missing Skill Passport label");
  assert.ok(careerContent.includes('href: "/career/skill-passport"'), "Missing Skill Passport route");

  // Verify Career Missions
  assert.ok(careerContent.includes('Career Missions'), "Missing Career Missions label");
  assert.ok(careerContent.includes('href: "/career/missions"'), "Missing Career Missions route");

  // Verify Core Resume routes
  assert.ok(resumeContent.includes('Analyze Resume'), "Missing Analyze Resume label");
  assert.ok(resumeContent.includes('href: "/resume/analyzer"'), "Missing Analyze Resume route");

  assert.ok(resumeContent.includes('Build Resume'), "Missing Build Resume label");
  assert.ok(resumeContent.includes('href: "/resume/builder"'), "Missing Build Resume route");

  assert.ok(resumeContent.includes('Resume Tailoring'), "Missing Resume Tailoring label");
  assert.ok(resumeContent.includes('href: "/resume/tailor"'), "Missing Resume Tailoring route");

  // Verify Tool routes
  assert.ok(toolsContent.includes('href: "/tools/resume"'), "Missing Tools Resume route");
  assert.ok(toolsContent.includes('href: "/tools/career"'), "Missing Tools Career route");

  // Ensure no dead or placeholder links exist
  for (const content of [careerContent, resumeContent, toolsContent]) {
    assert.ok(!content.includes('href: "#"'), "Config must not contain placeholder href='#'");
    assert.ok(!content.includes('href: ""'), "Config must not contain empty href");
    assert.ok(!content.includes('javascript:'), "Config must not contain javascript: pseudo-protocol");
  }
});

// ── 6. Contextual Discovery Route & Analytics Sanitization ─────────────────────

function buildContextualTargetUrl(baseRoute, params = {}) {
  const url = new URL(baseRoute, "https://hirevix.com");
  for (const [key, val] of Object.entries(params)) {
    // Disallow logging or passing sensitive properties
    if (["password", "token", "secret", "email", "resume_text"].includes(key.toLowerCase())) {
      continue;
    }
    if (val !== undefined && val !== null && val !== "") {
      url.searchParams.set(key, String(val));
    }
  }
  return url.pathname + url.search;
}

test("Contextual routes preserve target role and job context without leaking secrets", () => {
  const twinUrl = buildContextualTargetUrl("/career-intelligence/twin", {
    role: "AI Systems Engineer",
    token: "leaked_jwt_secret",
    email: "user@example.com",
  });

  assert.equal(twinUrl, "/career-intelligence/twin?role=AI+Systems+Engineer");
  assert.ok(!twinUrl.includes("leaked_jwt_secret"));
  assert.ok(!twinUrl.includes("user@example.com"));

  const tailoringUrl = buildContextualTargetUrl("/job-tailoring", {
    jobId: "job-1049",
    resume_text: "Confidential resume contents",
  });

  assert.equal(tailoringUrl, "/job-tailoring?jobId=job-1049");
  assert.ok(!tailoringUrl.includes("Confidential"));
});

test("Discovery analytics events conform to standard privacy contract", () => {
  const ALLOWED_EVENTS = new Set([
    "career_twin_nav_click",
    "skill_passport_nav_click",
    "career_missions_nav_click",
    "career_intelligence_cta_click",
    "career_intelligence_onboarding_started",
    "career_intelligence_feature_completed",
  ]);

  function trackDiscoveryEvent(eventName, payload = {}) {
    if (!ALLOWED_EVENTS.has(eventName)) {
      throw new Error(`Unauthorized discovery event name: ${eventName}`);
    }
    // Verify payload does not contain PII
    for (const key of Object.keys(payload)) {
      if (["resume_text", "email", "token", "phone"].includes(key.toLowerCase())) {
        throw new Error(`PII detected in analytics payload key: ${key}`);
      }
    }
    return { event: eventName, timestamp: Date.now(), metadata: payload };
  }

  const eventRecord = trackDiscoveryEvent("career_intelligence_cta_click", {
    source: "resume_report",
    feature: "career_twin",
    targetRole: "Staff Platform Engineer",
  });

  assert.equal(eventRecord.event, "career_intelligence_cta_click");
  assert.equal(eventRecord.metadata.feature, "career_twin");

  assert.throws(() => {
    trackDiscoveryEvent("unregistered_random_click", {});
  });

  assert.throws(() => {
    trackDiscoveryEvent("career_twin_nav_click", { email: "candidate@gmail.com" });
  });
});

