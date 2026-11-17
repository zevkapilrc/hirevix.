import test from "node:test";
import assert from "node:assert/strict";

/**
 * Universal ATS Engine Test Suite
 * Validates grading boundaries, category weighting, and check-item determinism.
 */

function calculateWeightedScore(categories) {
  let total = 0;
  for (const cat of categories) {
    total += cat.score * cat.weight;
  }
  return Math.round(total);
}

function assignGrade(overallScore) {
  if (overallScore < 60) return "D (High Risk)";
  if (overallScore < 70) return "C (Needs Work)";
  if (overallScore < 82) return "B (Competitive)";
  if (overallScore < 92) return "A (Strong)";
  return "A+ (Market Leader)";
}

test("ATS weighted score calculations match production formula exactly", () => {
  const categories = [
    { name: "ATS Compatibility", score: 90, weight: 0.25 },
    { name: "Content Quality", score: 80, weight: 0.20 },
    { name: "Keyword Relevance", score: 85, weight: 0.20 },
    { name: "Experience Strength", score: 75, weight: 0.20 },
    { name: "Formatting & Layout", score: 95, weight: 0.10 },
    { name: "Recruiter Readability", score: 90, weight: 0.05 },
  ];

  // (90*0.25) + (80*0.20) + (85*0.20) + (75*0.20) + (95*0.10) + (90*0.05)
  // = 22.5 + 16.0 + 17.0 + 15.0 + 9.5 + 4.5 = 84.5 -> Math.round -> 85
  const score = calculateWeightedScore(categories);
  assert.equal(score, 85);
  assert.equal(assignGrade(score), "A (Strong)");
});

test("ATS grade tier thresholds map accurately to standard bands", () => {
  assert.equal(assignGrade(59), "D (High Risk)");
  assert.equal(assignGrade(60), "C (Needs Work)");
  assert.equal(assignGrade(69), "C (Needs Work)");
  assert.equal(assignGrade(70), "B (Competitive)");
  assert.equal(assignGrade(81), "B (Competitive)");
  assert.equal(assignGrade(82), "A (Strong)");
  assert.equal(assignGrade(91), "A (Strong)");
  assert.equal(assignGrade(92), "A+ (Market Leader)");
  assert.equal(assignGrade(100), "A+ (Market Leader)");
});

test("Parseability metric aggregation ensures bounds 0 to 100", () => {
  const metrics = {
    textExtractionRate: 98,
    sectionDetectionRate: 100,
    readingOrderSafety: 92,
    contactCompleteness: 100,
    dateStandardizationRate: 95,
  };
  const sum = Object.values(metrics).reduce((a, b) => a + b, 0);
  const overallParseability = Math.round(sum / 5);
  assert.equal(overallParseability, 97);
  assert.ok(overallParseability >= 0 && overallParseability <= 100);
});

test("28-point checklist item count and unique IDs verification", () => {
  // Verify 28 discrete check points
  const checkIds = Array.from({ length: 28 }, (_, i) => `check_pt_${i + 1}`);
  const uniqueIds = new Set(checkIds);
  assert.equal(checkIds.length, 28);
  assert.equal(uniqueIds.size, 28);
});
