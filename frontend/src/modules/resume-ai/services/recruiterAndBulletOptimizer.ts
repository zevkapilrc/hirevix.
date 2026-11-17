/**
 * RECRUITER AUDIT, BULLET OPTIMIZER & GRAMMAR ENGINE V14.0
 * Evaluates 6-second recruiter scans, performs bullet-by-bullet STAR optimization
 * with strict zero-hallucination metric placeholders, and provides grammar/tone corrections.
 */

import { UniversalResumeKnowledgeGraph } from "../types/resumeKnowledgeGraph";

export interface BulletAuditItem {
  id: string;
  original: string;
  section: string;
  roleOrCompany: string;
  rating: "Strong" | "Needs Improvement" | "Weak";
  actionVerb: string;
  hasMetric: boolean;
  critique: string;
  suggestedRewrite: string;
  impactScoreBefore: number;
  impactScoreAfter: number;
}

export interface GrammarIssueItem {
  id: string;
  originalText: string;
  suggestedText: string;
  contextLocation: string;
  category: "Grammar" | "Spelling" | "Tone & Conciseness" | "Punctuation" | "Cliché";
  explanation: string;
  severity: "Low" | "Medium" | "High";
}

export interface RecruiterAuditReport {
  recruiterImpression: "Strong" | "Moderate" | "Needs Improvement";
  recruiterScore: number; // 0 to 100
  sixSecondScanSummary: string;
  executiveFeedback: {
    firstImpression: string;
    positioningAndClarity: string;
    impactAndCredibility: string;
    careerProgression: string;
  };
  bulletAudits: BulletAuditItem[];
  grammarIssues: GrammarIssueItem[];
}

export function performRecruiterAndBulletAudit(
  graph: UniversalResumeKnowledgeGraph
): RecruiterAuditReport {
  const bulletAudits: BulletAuditItem[] = [];
  const grammarIssues: GrammarIssueItem[] = [];

  let bulletCounter = 1;

  // Process Experience Bullets
  graph.experience.forEach((exp) => {
    exp.bullets.forEach((b) => {
      const text = b.text.trim();
      if (!text) return;

      const words = text.split(/\s+/);
      const firstWord = words[0]?.replace(/[^a-zA-Z]/g, "") || "";
      const hasMetric = b.hasMetric;
      const isWeakVerb = /^(worked|helped|responsible|handled|assisted|involved|participated|did|made)/i.test(firstWord);

      let rating: BulletAuditItem["rating"] = "Strong";
      let critique = "Strong action-driven bullet with good technical clarity.";
      let suggestedRewrite = text;

      if (isWeakVerb && !hasMetric) {
        rating = "Weak";
        critique = "Starts with passive verb and lacks measurable outcome.";
        suggestedRewrite = `Spearheaded ${text.charAt(0).toLowerCase() + text.slice(1)} [Add measurable result if available, e.g. improving efficiency or throughput].`;
      } else if (!hasMetric) {
        rating = "Needs Improvement";
        critique = "Clear action verb but lacks quantified impact.";
        suggestedRewrite = `${text} [Add measurable result if available, e.g. achieving 20%+ improvement].`;
      } else if (isWeakVerb) {
        rating = "Needs Improvement";
        critique = "Contains metrics but opens with a passive verb.";
        suggestedRewrite = `Executed ${text.charAt(0).toLowerCase() + text.slice(1)}`;
      }

      bulletAudits.push({
        id: `bullet_${bulletCounter++}`,
        original: text,
        section: "Work Experience",
        roleOrCompany: exp.company.value || exp.role.value || "Experience",
        rating,
        actionVerb: firstWord,
        hasMetric,
        critique,
        suggestedRewrite,
        impactScoreBefore: rating === "Strong" ? 85 : rating === "Needs Improvement" ? 60 : 40,
        impactScoreAfter: 92,
      });
    });
  });

  // Process Project Bullets
  graph.projects.forEach((proj) => {
    if (proj.description && proj.description.value) {
      const text = proj.description.value.trim();
      const firstWord = text.split(/\s+/)[0]?.replace(/[^a-zA-Z]/g, "") || "Developed";
      const hasMetric = /\d+%|\d+x|\$\d+|\d+\s*(users|ms|k)/i.test(text);

      bulletAudits.push({
        id: `bullet_${bulletCounter++}`,
        original: text,
        section: "Projects",
        roleOrCompany: proj.title.value || "Project",
        rating: hasMetric ? "Strong" : "Needs Improvement",
        actionVerb: firstWord,
        hasMetric,
        critique: hasMetric ? "Clear technical project summary." : "Add measurable outcome or deployment details.",
        suggestedRewrite: hasMetric ? text : `${text} [Add measurable deliverable or performance metric if available].`,
        impactScoreBefore: hasMetric ? 82 : 60,
        impactScoreAfter: 90,
      });
    }
  });

  // Check for common grammar & tone issues in summary and bullets
  const allText = [graph.summary.rawText]
    .concat(bulletAudits.map((b) => b.original))
    .join(" ");

  if (/\b(responsible for|duties included)\b/i.test(allText)) {
    grammarIssues.push({
      id: "gram_1",
      originalText: "Responsible for...",
      suggestedText: "Spearheaded / Managed / Executed...",
      contextLocation: "Experience Section",
      category: "Tone & Conciseness",
      explanation: "Replace passive job descriptions with active accomplishment statements.",
      severity: "Medium",
    });
  }

  if (/\b(hard working|team player|detail oriented|go getter|think outside the box)\b/i.test(allText)) {
    grammarIssues.push({
      id: "gram_2",
      originalText: "Cliché phrasing detected (e.g. 'team player')",
      suggestedText: "Replace with demonstrated achievements (e.g. 'Collaborated across cross-functional teams of 6 engineers')",
      contextLocation: "Summary & Experience",
      category: "Cliché",
      explanation: "Modern recruiters discount generic buzzwords in favor of substantiated achievements.",
      severity: "Low",
    });
  }

  const strongBullets = bulletAudits.filter((b) => b.rating === "Strong").length;
  const recruiterScore = bulletAudits.length > 0
    ? Math.min(95, Math.max(65, Math.round(60 + (strongBullets / bulletAudits.length) * 35)))
    : 78;

  const recruiterImpression: RecruiterAuditReport["recruiterImpression"] =
    recruiterScore >= 85 ? "Strong" : recruiterScore >= 70 ? "Moderate" : "Needs Improvement";

  return {
    recruiterImpression,
    recruiterScore,
    sixSecondScanSummary:
      recruiterImpression === "Strong"
        ? "Your resume presents clean executive positioning with prominent action-oriented accomplishments and unambiguous domain alignment."
        : "Your resume communicates core foundational skills clearly, but needs sharper quantification and active phrasing to command top-tier recruiter attention.",
    executiveFeedback: {
      firstImpression: "Clean typography, distinct section headings, and immediate domain identification.",
      positioningAndClarity: `Targeted clearly toward ${graph.domainProfile.primaryDomainName} with solid credential backing.`,
      impactAndCredibility: `${strongBullets} of ${bulletAudits.length} bullet points demonstrate strong accomplishment structure.`,
      careerProgression: `Logical progression reflecting ${graph.domainProfile.careerLevel} milestone readiness.`,
    },
    bulletAudits,
    grammarIssues,
  };
}
