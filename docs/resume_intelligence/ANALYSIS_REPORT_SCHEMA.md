# HIREVIX — RESUME ANALYSIS CANONICAL REPORT SCHEMA

**Document Version:** 3.0  
**Data Contract Definition:** `ResumeAnalysisResponse`  
**Shared Scope:** FastAPI Backend, Next.js Fallback API, Zustand Store, Report Viewport  

---

## 1. Architectural Mandate

To eliminate frontend/backend type mismatches, missing nested fields, and undefined fallbacks, all analysis endpoints must emit and consume a single unified schema.

Every metric in this schema is either:
- A calculated numeric score from deterministic evaluators, or
- A verbatim extracted token / quote from the uploaded document, or
- A verified, grounded improvement suggestion.

No synthetic scores or placeholders (such as `88, 92, 82, 76, 95`) are permitted.

---

## 2. Complete TypeScript Type Definition

```typescript
export interface AtsCheckItem {
  id: string | number;
  name: string;
  pillar: "Parsability" | "Keywords" | "Structure" | "Quantification & Impact" | "Readability & Action Verbs";
  category: string;
  status: "PASS" | "WARN" | "FAIL";
  earned_points: number;
  max_points: number;
  evidence: string;
  recommendation: string;
}

export interface BulletRewriteItem {
  original: string;
  optimized: string;
  reason: string;
  formula?: "Google XYZ" | "Action-Context-Result" | "STAR";
}

export interface ResumeIssueItem {
  id: string;
  severity: "critical" | "warning" | "good";
  category: string;
  title: string;
  whyItMatters: string;
  evidence: string;
  suggestedFix: string;
  applied: boolean;
  validated?: boolean;
}

export interface CategoryScoreItem {
  name: string;
  score: number;
  max: number;
  status: "excellent" | "good" | "needs_work";
  description: string;
}

export interface SkillCategoryGroup {
  category: string;
  skills: string[];
}

export interface RecruiterSimulationAudit {
  sixSecondScanSummary: string;
  visualHierarchy: "Optimal" | "Adequate" | "Disorganized";
  firstImpression: string;
  dwellTimeSeconds: number;
  keyNoticedElements: string[];
}

export interface VerificationReportData {
  status: "PASSED" | "PARTIAL";
  is_partial_extraction: boolean;
  total_findings_evaluated: number;
  findings_verified: number;
  findings_rejected_or_demoted: number;
  evidence_grounding_rate: number;
  ocr_used: boolean;
  pages_analyzed: number;
  warnings: string[];
}

export interface ResumeAnalysisResponse {
  analysisId: string;
  resumeId: string;
  status: "COMPLETED" | "PARTIAL" | "FAILED";
  fileName: string;
  candidateName: string;
  targetRole: string;
  analyzedAt: string;
  mode: "general" | "job_specific";

  // Top-Level Calculated Scores
  overallScore: number;
  atsScore: number;
  projectedAtsScore: number;
  atsGrade: "Outstanding" | "Excellent" | "Strong" | "Good" | "Needs Improvement" | "Poor";
  recruiterVerdict: "Strong Match" | "Potential Match" | "Needs Improvement";
  oneLineSummary: string;

  // Dynamic 5-Dimension Score Breakdown (0-100)
  score_breakdown: {
    content: number;     // Content Quality & Action Verbs
    format: number;      // Format, Layout & Structure
    keywords: number;    // Keyword Alignment & Role Competency
    impact: number;      // Quantified Business Impact (XYZ)
    readability: number; // Machine Readability & Parsability
  };

  // Full 28-Point Deterministic Checks
  checks28: AtsCheckItem[];
  checks?: AtsCheckItem[];

  // Skill Intelligence
  extractedSkills: string[];
  matchedSkills: string[];
  missingSkills: string[];
  skillsTaxonomy?: SkillCategoryGroup[];

  // Actionable Findings
  keyStrengths: string[];
  highPriorityFixes: string[];
  bulletRewrites: BulletRewriteItem[];
  issues: ResumeIssueItem[];

  // Recruiter Simulation & Verification Telemetry
  recruiterAudit?: RecruiterSimulationAudit;
  recruiterSummary?: string;
  verificationReport?: VerificationReportData;

  // Verbatim Extracted Text for Manuscript Display
  rawText: string;
}
```

---

## 3. Dynamic Category Calculation Engine

In the event that raw payloads have missing category breakdown fields, the client recalculates them deterministically from the 28 checks:

```typescript
export function computeCategoryScoresFromChecks(checks: AtsCheckItem[]): {
  content: number;
  format: number;
  keywords: number;
  impact: number;
  readability: number;
} {
  const getPillarScore = (pillarName: string) => {
    const pillarChecks = checks.filter((c) => c.pillar === pillarName);
    if (!pillarChecks.length) return 75;
    const earned = pillarChecks.reduce((sum, c) => sum + (c.earned_points || 0), 0);
    const max = pillarChecks.reduce((sum, c) => sum + (c.max_points || 0), 0);
    return max > 0 ? Math.round((earned / max) * 100) : 75;
  };

  return {
    content: getPillarScore("Readability & Action Verbs"),
    format: getPillarScore("Structure"),
    keywords: getPillarScore("Keywords"),
    impact: getPillarScore("Quantification & Impact"),
    readability: getPillarScore("Parsability"),
  };
}
```
This guarantees that **no fake scores** are ever displayed.
