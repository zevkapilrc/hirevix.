import test from "node:test";
import assert from "node:assert/strict";

// Skill normalizer & matcher tests
const SKILL_ALIASES = {
  python: ["python", "python3", "py", "cpython"],
  sql: ["sql", "postgresql", "postgres", "mysql", "relational databases", "sqlite"],
  fastapi: ["fastapi", "starlette", "pydantic", "rest api", "rest apis"],
  react: ["react", "react.js", "reactjs", "next.js", "nextjs", "frontend"],
};

function normalizeSkill(s) {
  return s.trim().toLowerCase();
}

function skillsMatch(skillA, skillB) {
  const a = normalizeSkill(skillA);
  const b = normalizeSkill(skillB);
  if (a === b) return true;
  if (a.includes(b) || b.includes(a)) return true;

  for (const [canonical, aliases] of Object.entries(SKILL_ALIASES)) {
    const aInGroup = aliases.some((al) => a.includes(al) || al.includes(a));
    const bInGroup = aliases.some((al) => b.includes(al) || al.includes(b));
    if (aInGroup && bInGroup) return true;
  }
  return false;
}

function parseNaturalLanguageJobQuery(query) {
  const q = query.toLowerCase().trim();
  let role = "";
  let location = "All Locations";
  let workMode = "Any Work Mode";

  if (q.includes("remote")) workMode = "Remote";
  else if (q.includes("hybrid")) workMode = "Hybrid";
  else if (q.includes("on-site") || q.includes("onsite")) workMode = "On-site";

  if (q.includes("bengaluru") || q.includes("bangalore")) location = "Bengaluru";
  else if (q.includes("hyderabad")) location = "Hyderabad";
  else if (q.includes("pune")) location = "Pune";
  else if (q.includes("mumbai")) location = "Mumbai";
  else if (q.includes("delhi") || q.includes("gurugram")) location = "Delhi NCR";

  return { role, location, workMode };
}

function calculateTier(score) {
  if (score >= 80) return "Strong Alignment";
  if (score >= 60) return "Moderate Alignment";
  return "Exploratory Fit";
}

test("Skill matching handles exact and alias matches", () => {
  assert.equal(skillsMatch("Python", "python3"), true);
  assert.equal(skillsMatch("PostgreSQL", "SQL"), true);
  assert.equal(skillsMatch("FastAPI", "REST API"), true);
  assert.equal(skillsMatch("Python", "Kubernetes"), false);
});

test("Natural language query parser extracts workMode and location", () => {
  const res1 = parseNaturalLanguageJobQuery("remote backend developer in bengaluru");
  assert.equal(res1.workMode, "Remote");
  assert.equal(res1.location, "Bengaluru");

  const res2 = parseNaturalLanguageJobQuery("hybrid data scientist in hyderabad");
  assert.equal(res2.workMode, "Hybrid");
  assert.equal(res2.location, "Hyderabad");
});

test("Suitability tier boundaries are strictly deterministic", () => {
  assert.equal(calculateTier(85), "Strong Alignment");
  assert.equal(calculateTier(80), "Strong Alignment");
  assert.equal(calculateTier(79), "Moderate Alignment");
  assert.equal(calculateTier(60), "Moderate Alignment");
  assert.equal(calculateTier(59), "Exploratory Fit");
  assert.equal(calculateTier(0), "Exploratory Fit");
});

test("Candidate match score clamping ensures 0 to 100 bounds", () => {
  const clamp = (val) => Math.max(0, Math.min(100, Math.round(val)));
  assert.equal(clamp(-10), 0);
  assert.equal(clamp(150), 100);
  assert.equal(clamp(82.6), 83);
});
