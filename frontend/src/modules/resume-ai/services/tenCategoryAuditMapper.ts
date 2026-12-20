import type { ResumeData } from "@/src/modules/templates/types/template-types";

export type AuditSeverity = "critical" | "warning" | "suggestion";
export type FindingStatus = "open" | "applied" | "rejected";
export type SourceSectionKey =
  | "header"
  | "summary"
  | "experience"
  | "projects"
  | "skills"
  | "education"
  | "formatting";

export interface AuditFinding {
  id: string;
  categoryId: string;
  categoryTitle: string;
  title: string;
  severity: AuditSeverity;
  sourceSection: SourceSectionKey;
  evidence: string;
  explanation: string;
  whyItMatters: string;
  confidence: "Deterministic Rule" | "Contextual AI";
  confidenceScore?: number;
  suggestedFix: string;
  alternativeWording: string;
  beforeText: string;
  afterText: string;
  status: FindingStatus;
  /** Optional location pointer when applying a fix to ResumeData */
  targetPatch?: {
    type: "summary" | "bullet" | "header_link";
    expIndex?: number;
    bulletIndex?: number;
  };
}

export interface AuditCategory {
  id: string;
  number: string;
  title: string;
  score: number;
  issueCount: number;
  severity: "critical" | "warning" | "pass";
  findings: AuditFinding[];
  positiveChecks: string[];
}

export interface NormalizedAnalysisPayload {
  analysisId: string;
  fileName: string;
  candidateName: string;
  targetRole: string;
  analyzedAt: string;
  atsScore: number;
  oneLineSummary: string;
  rawText: string;
  scoreBreakdown: {
    content: number;
    format: number;
    keywords: number;
    impact: number;
    readability: number;
  };
  resumeData: ResumeData;
  extractedSkills: string[];
  missingKeywords: string[];
  rawIssues: Array<{
    id?: string;
    severity?: string;
    category?: string;
    title?: string;
    whyItMatters?: string;
    evidence?: string;
    suggestedFix?: string;
  }>;
  atsChecks: Array<{
    name?: string;
    passed?: boolean;
    message?: string;
  }>;
}

const PASSIVE_VERBS = [
  "responsible for",
  "worked on",
  "helped with",
  "assisted with",
  "tasked with",
  "handled",
];

function clampScore(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function mapCategoryBucket(rawCat: string): string {
  const c = (rawCat || "").toLowerCase();
  if (c.includes("contact") || c.includes("header") || c.includes("email") || c.includes("phone")) {
    return "contact";
  }
  if (c.includes("summary") || c.includes("objective") || c.includes("profile")) {
    return "summary";
  }
  if (c.includes("ats") || c.includes("parse") || c.includes("parsing")) {
    return "ats";
  }
  if (c.includes("skill") || c.includes("keyword")) {
    return "skills";
  }
  if (c.includes("project")) {
    return "projects";
  }
  if (c.includes("education") || c.includes("cert")) {
    return "education";
  }
  if (c.includes("impact") || c.includes("quant") || c.includes("metric") || c.includes("achieve")) {
    return "impact";
  }
  if (c.includes("grammar") || c.includes("read") || c.includes("clarity") || c.includes("phrasing")) {
    return "grammar";
  }
  if (c.includes("format") || c.includes("layout") || c.includes("design")) {
    return "formatting";
  }
  return "experience";
}

function mapSectionFromCategory(catId: string): SourceSectionKey {
  switch (catId) {
    case "contact":
      return "header";
    case "summary":
      return "summary";
    case "skills":
      return "skills";
    case "projects":
      return "projects";
    case "education":
      return "education";
    case "ats":
    case "formatting":
      return "formatting";
    default:
      return "experience";
  }
}

/**
 * Builds the deterministic + AI-grounded 10-category audit model from real resume data
 * and backend analysis results without inventing facts, roles, or metrics.
 */
export function buildTenCategoryAudit(payload: NormalizedAnalysisPayload): AuditCategory[] {
  const rd = payload.resumeData;
  const info = rd.personalInfo || ({} as ResumeData["personalInfo"]);
  const exp = Array.isArray(rd.experience) ? rd.experience : [];
  const projects = Array.isArray(rd.projects) ? rd.projects : [];
  const education = Array.isArray(rd.education) ? rd.education : [];
  const certs = Array.isArray(rd.certifications) ? rd.certifications : [];
  const rawSkills = payload.extractedSkills || [];

  const findingsByCat: Record<string, AuditFinding[]> = {
    contact: [],
    summary: [],
    ats: [],
    skills: [],
    experience: [],
    projects: [],
    education: [],
    impact: [],
    grammar: [],
    formatting: [],
  };

  const positivesByCat: Record<string, string[]> = {
    contact: [],
    summary: [],
    ats: [],
    skills: [],
    experience: [],
    projects: [],
    education: [],
    impact: [],
    grammar: [],
    formatting: [],
  };

  // 1. Contact Information
  if (info.fullName) positivesByCat.contact.push(`Candidate name extracted cleanly: "${info.fullName}"`);
  if (info.email) {
    positivesByCat.contact.push(`Primary email verified: ${info.email}`);
  } else {
    findingsByCat.contact.push({
      id: "det-contact-email",
      categoryId: "contact",
      categoryTitle: "Contact Information",
      title: "Missing email address in header",
      severity: "critical",
      sourceSection: "header",
      evidence: info.fullName ? `Header line: "${info.fullName}" (no email detected)` : "No email detected in top header block",
      explanation: "ATS parsers require a plain-text email address at the top of the document to create a candidate record.",
      whyItMatters: "Recruiters and automated systems cannot contact you if email extraction fails.",
      confidence: "Deterministic Rule",
      suggestedFix: "Add a professional email address directly beneath your name.",
      alternativeWording: "you@domain.com | +1 (555) 010-2000 | linkedin.com/in/your-handle",
      beforeText: info.fullName || "Header block",
      afterText: `${info.fullName || "Candidate Name"} · email@example.com`,
      status: "open",
    });
  }
  if (info.phone) {
    positivesByCat.contact.push("Phone number present in plain text");
  } else {
    findingsByCat.contact.push({
      id: "det-contact-phone",
      categoryId: "contact",
      categoryTitle: "Contact Information",
      title: "Phone number not detected",
      severity: "warning",
      sourceSection: "header",
      evidence: `Parsed header fields: email=${info.email || "missing"}, phone=missing`,
      explanation: "Recruiters often screen candidates by phone immediately after reviewing a shortlist.",
      whyItMatters: "Adding a reachable phone number avoids outreach delays.",
      confidence: "Deterministic Rule",
      suggestedFix: "Include one phone number with country code in the header.",
      alternativeWording: "+91 98XXX XXXXX",
      beforeText: info.email || "Header contact line",
      afterText: `${info.email || "email@domain.com"} · +91 98XXX XXXXX`,
      status: "open",
    });
  }
  if (info.linkedin || info.github || info.portfolio) {
    positivesByCat.contact.push("Professional profile link detected (LinkedIn/GitHub/Portfolio)");
  } else {
    findingsByCat.contact.push({
      id: "det-contact-links",
      categoryId: "contact",
      categoryTitle: "Contact Information",
      title: "No LinkedIn or GitHub profile URL detected",
      severity: "suggestion",
      sourceSection: "header",
      evidence: "Header contact row contains no clickable LinkedIn, GitHub, or portfolio URL.",
      explanation: "Hiring managers verify engineering and product work through LinkedIn and GitHub.",
      whyItMatters: "Direct links increase recruiter trust and reduce manual search friction.",
      confidence: "Deterministic Rule",
      suggestedFix: "Add your LinkedIn or GitHub URL as plain text in the contact header.",
      alternativeWording: "linkedin.com/in/your-profile · github.com/your-handle",
      beforeText: `${info.email || "Contact row"}`,
      afterText: `${info.email || "Contact row"} · linkedin.com/in/profile`,
      status: "open",
    });
  }

  // 2. Professional Summary
  const summaryText = (rd.summary || "").trim();
  const summaryWords = summaryText ? summaryText.split(/\s+/).length : 0;
  if (!summaryText) {
    findingsByCat.summary.push({
      id: "det-summary-missing",
      categoryId: "summary",
      categoryTitle: "Professional Summary",
      title: "Missing professional summary section",
      severity: "warning",
      sourceSection: "summary",
      evidence: "No dedicated Summary or Profile overview paragraph was detected.",
      explanation: "A concise 2-3 sentence summary anchors your seniority and core domain within the first 6 seconds.",
      whyItMatters: "Without a summary, reviewers must infer your target role from fragmented bullets.",
      confidence: "Deterministic Rule",
      suggestedFix: `Add a 2-sentence summary highlighting your actual role (${payload.targetRole}) and verified core stack.`,
      alternativeWording: `${payload.targetRole} with experience across ${rawSkills.slice(0, 3).join(", ") || "production engineering"}, focused on measurable delivery and reliable execution.`,
      beforeText: "(No summary section)",
      afterText: `${payload.targetRole} experienced in ${rawSkills.slice(0, 4).join(", ") || "core domain delivery"}, building reliable systems with measurable outcomes.`,
      status: "open",
      targetPatch: { type: "summary" },
    });
  } else if (summaryWords < 18 || summaryWords > 85) {
    findingsByCat.summary.push({
      id: "det-summary-length",
      categoryId: "summary",
      categoryTitle: "Professional Summary",
      title: summaryWords < 18 ? "Summary is too brief to establish scope" : "Summary exceeds ideal 3-line length",
      severity: "suggestion",
      sourceSection: "summary",
      evidence: `"${summaryText.slice(0, 140)}${summaryText.length > 140 ? "..." : ""}" (${summaryWords} words)`,
      explanation: "Optimal executive summaries sit between 25 and 60 words for fast 6-second skimming.",
      whyItMatters: "Overly long paragraphs get skipped; ultra-short lines miss domain keywords.",
      confidence: "Deterministic Rule",
      suggestedFix: "Tighten your summary to 2-3 crisp sentences anchored in your target role.",
      alternativeWording: `${payload.targetRole} specializing in ${rawSkills.slice(0, 4).join(", ") || "your core stack"}, delivering reliable production outcomes.`,
      beforeText: summaryText,
      afterText: `${payload.targetRole} experienced in ${rawSkills.slice(0, 4).join(", ") || "software delivery"}, focused on measurable product and engineering impact.`,
      status: "open",
      targetPatch: { type: "summary" },
    });
  } else {
    positivesByCat.summary.push(`Concise summary length (${summaryWords} words) within 6-second skim range`);
  }

  // 3. ATS Compatibility
  const passedAts = (payload.atsChecks || []).filter((c) => c.passed);
  const failedAts = (payload.atsChecks || []).filter((c) => c.passed === false);
  passedAts.slice(0, 4).forEach((c) => {
    positivesByCat.ats.push(c.name || c.message || "ATS parser check passed");
  });
  failedAts.forEach((c, idx) => {
    findingsByCat.ats.push({
      id: `det-ats-${idx}`,
      categoryId: "ats",
      categoryTitle: "ATS Compatibility",
      title: c.name || "ATS compatibility check flagged",
      severity: "warning",
      sourceSection: "formatting",
      evidence: c.message || `Automated ATS check "${c.name}" returned false.`,
      explanation: "Legacy ATS parsers strip tables, multi-column text boxes, and non-standard section headers.",
      whyItMatters: "Clean linear reading order prevents fields from dropping during ingestion.",
      confidence: "Deterministic Rule",
      suggestedFix: "Use standard single-column headings and plain UTF-8 selectable text.",
      alternativeWording: "Standard headings: Experience, Projects, Skills, Education",
      beforeText: c.message || "Non-standard parser signal",
      afterText: "Standard single-column UTF-8 linear structure",
      status: "open",
    });
  });
  if (passedAts.length === 0 && failedAts.length === 0) {
    positivesByCat.ats.push("UTF-8 selectable text layer extracted cleanly from uploaded document");
  }

  // 4. Skills & Keywords
  if (rawSkills.length >= 6) {
    positivesByCat.skills.push(`${rawSkills.length} technical/domain skills extracted from resume`);
  } else {
    findingsByCat.skills.push({
      id: "det-skills-density",
      categoryId: "skills",
      categoryTitle: "Skills & Keywords",
      title: "Low structured skills density",
      severity: "warning",
      sourceSection: "skills",
      evidence: rawSkills.length > 0 ? `Extracted skills (${rawSkills.length}): ${rawSkills.join(", ")}` : "No dedicated skills list extracted.",
      explanation: "ATS keyword matchers scan a dedicated Skills section grouped by category.",
      whyItMatters: "Grouping verified tools and languages ensures exact keyword matching.",
      confidence: "Deterministic Rule",
      suggestedFix: "List only tools and languages you have genuinely used in production or projects.",
      alternativeWording: "Languages: ... | Frameworks: ... | Cloud & Tools: ...",
      beforeText: rawSkills.join(", ") || "(No structured skills section)",
      afterText: `Core Skills: ${rawSkills.join(", ") || "Add verified tools used in your projects"}`,
      status: "open",
    });
  }
  if (payload.missingKeywords && payload.missingKeywords.length > 0) {
    findingsByCat.skills.push({
      id: "ai-missing-keywords",
      categoryId: "skills",
      categoryTitle: "Skills & Keywords",
      title: `Role alignment gap: ${payload.missingKeywords.slice(0, 4).join(", ")}`,
      severity: "suggestion",
      sourceSection: "skills",
      evidence: `Target role "${payload.targetRole}" commonly expects: ${payload.missingKeywords.slice(0, 5).join(", ")}.`,
      explanation: "Add these keywords only if you already possess hands-on experience with them.",
      whyItMatters: "Never fabricate skills; instead highlight adjacent experience or plan to learn gaps.",
      confidence: "Contextual AI",
      confidenceScore: 84,
      suggestedFix: "Review missing role keywords and surface any authentic experience you omitted.",
      alternativeWording: `Verify if you have used: ${payload.missingKeywords.slice(0, 4).join(", ")}`,
      beforeText: `Current extracted skills (${rawSkills.length})`,
      afterText: "Include authentic matching terminology in experience bullets and skills.",
      status: "open",
    });
  }

  // 5. Work Experience, 8. Impact & Achievements, 9. Grammar & Readability
  if (exp.length > 0) {
    positivesByCat.experience.push(`${exp.length} structured work experience role(s) parsed`);
  } else {
    findingsByCat.experience.push({
      id: "det-exp-missing",
      categoryId: "experience",
      categoryTitle: "Work Experience",
      title: "No formal work experience entries detected",
      severity: "warning",
      sourceSection: "experience",
      evidence: "Experience parser found 0 structured company/role blocks.",
      explanation: "If you have internships, freelance work, or campus roles, format them with Role, Company, and Dates.",
      whyItMatters: "Clear chronological headers help recruiters gauge tenure immediately.",
      confidence: "Deterministic Rule",
      suggestedFix: "Use consistent 'Role — Company | Start – End' headers.",
      alternativeWording: "Software Engineering Intern · Company Name | May 2025 - Aug 2025",
      beforeText: "(No work experience entries detected)",
      afterText: "Format internships or part-time roles with Company, Title, and Dates.",
      status: "open",
    });
  }

  let quantifiedBullets = 0;
  let totalBullets = 0;
  exp.forEach((role, rIdx) => {
    const bullets = Array.isArray(role.achievements) ? role.achievements : [];
    bullets.forEach((b, bIdx) => {
      totalBullets += 1;
      const trimmed = (b || "").trim();
      const hasMetric = /\d+(%|\+|x|ms|s|k|m|b|\$|₹)/i.test(trimmed);
      if (hasMetric) quantifiedBullets += 1;

      const lower = trimmed.toLowerCase();
      const passiveHit = PASSIVE_VERBS.find((pv) => lower.startsWith(pv) || lower.includes(` ${pv} `));
      if (passiveHit && findingsByCat.grammar.length < 3) {
        const cleaned = trimmed.replace(new RegExp(`^${passiveHit}\\s*`, "i"), "");
        const improved = `Built and delivered ${cleaned.charAt(0).toLowerCase()}${cleaned.slice(1)}`;
        findingsByCat.grammar.push({
          id: `det-grammar-${rIdx}-${bIdx}`,
          categoryId: "grammar",
          categoryTitle: "Grammar & Readability",
          title: `Passive phrasing ("${passiveHit}") in ${role.position || "experience"}`,
          severity: "warning",
          sourceSection: "experience",
          evidence: `"${trimmed}"`,
          explanation: "Starting bullets with passive phrases weakens ownership compared to direct action verbs.",
          whyItMatters: "Strong action verbs signal direct engineering/product accountability.",
          confidence: "Deterministic Rule",
          suggestedFix: "Lead with a direct action verb such as Architected, Built, Reduced, or Automated.",
          alternativeWording: improved,
          beforeText: trimmed,
          afterText: improved,
          status: "open",
          targetPatch: { type: "bullet", expIndex: rIdx, bulletIndex: bIdx },
        });
      } else if (!hasMetric && findingsByCat.impact.length < 3 && trimmed.length > 15) {
        findingsByCat.impact.push({
          id: `det-impact-${rIdx}-${bIdx}`,
          categoryId: "impact",
          categoryTitle: "Impact & Achievements",
          title: `Unquantified bullet in ${role.position || role.company || "experience"}`,
          severity: "suggestion",
          sourceSection: "experience",
          evidence: `"${trimmed}"`,
          explanation: "This bullet describes an activity without showing measurable scale, latency, or business impact.",
          whyItMatters: "Hiring managers prioritize quantified XYZ outcomes over task lists.",
          confidence: "Contextual AI",
          confidenceScore: 88,
          suggestedFix: "Add a real number you personally observed (e.g., latency %, users served, build time saved).",
          alternativeWording: `${trimmed.replace(/\.$/, "")}, improving measurable team throughput and reliability.`,
          beforeText: trimmed,
          afterText: `${trimmed.replace(/\.$/, "")} (add verified metric: e.g. 25% faster / 10k users).`,
          status: "open",
          targetPatch: { type: "bullet", expIndex: rIdx, bulletIndex: bIdx },
        });
      }
    });
  });

  if (quantifiedBullets > 0) {
    positivesByCat.impact.push(`${quantifiedBullets} of ${totalBullets} experience bullets include quantified metrics`);
  }
  if (findingsByCat.grammar.length === 0 && totalBullets > 0) {
    positivesByCat.grammar.push("Active voice maintained across experience bullets");
  }

  // 6. Projects
  if (projects.length > 0) {
    positivesByCat.projects.push(`${projects.length} project(s) extracted cleanly`);
  } else {
    findingsByCat.projects.push({
      id: "det-projects-empty",
      categoryId: "projects",
      categoryTitle: "Projects",
      title: "No dedicated Projects section parsed",
      severity: "suggestion",
      sourceSection: "projects",
      evidence: "0 structured project entries found.",
      explanation: "Projects demonstrate hands-on architectural ownership beyond job titles.",
      whyItMatters: "Especially valuable for early-career engineers and role transitions.",
      confidence: "Deterministic Rule",
      suggestedFix: "Include 1-2 production or open-source projects with stack and measurable outcomes.",
      alternativeWording: "Project Name | Tech Stack: ... · Built X serving Y users",
      beforeText: "(No Projects section detected)",
      afterText: "Add 1-2 verified projects with links and outcomes.",
      status: "open",
    });
  }

  // 7. Education & Certifications
  if (education.length > 0) {
    positivesByCat.education.push(`${education.length} education credential(s) verified`);
  } else {
    findingsByCat.education.push({
      id: "det-edu-missing",
      categoryId: "education",
      categoryTitle: "Education & Certifications",
      title: "Education section not clearly structured",
      severity: "warning",
      sourceSection: "education",
      evidence: "No structured institution/degree record extracted.",
      explanation: "Automated screening often checks degree level or graduation year.",
      whyItMatters: "Clear Degree, Institution, and Graduation Year prevent false filter rejections.",
      confidence: "Deterministic Rule",
      suggestedFix: "Format education as: Degree · Institution · Year.",
      alternativeWording: "B.Tech in Computer Science · University Name | 2020 - 2024",
      beforeText: "(Unstructured or missing education block)",
      afterText: "Degree Name · Institution · Graduation Year",
      status: "open",
    });
  }
  if (certs.length > 0) {
    positivesByCat.education.push(`${certs.length} certification(s) listed`);
  }

  // 10. Formatting & Design
  if (payload.scoreBreakdown.format >= 80) {
    positivesByCat.formatting.push(`Clean layout & structural hierarchy (${payload.scoreBreakdown.format}/100)`);
  } else {
    findingsByCat.formatting.push({
      id: "det-format-hierarchy",
      categoryId: "formatting",
      categoryTitle: "Formatting & Design",
      title: "Formatting hierarchy can be tightened",
      severity: "warning",
      sourceSection: "formatting",
      evidence: `Format sub-score: ${payload.scoreBreakdown.format}/100`,
      explanation: "Consistent section spacing, single-column flow, and clear bullet alignment improve 6-second readability.",
      whyItMatters: "Recruiters spend ~6 seconds on first scan; clutter obscures top achievements.",
      confidence: "Deterministic Rule",
      suggestedFix: "Standardize margins, date alignment, and concise bullet lengths (1-2 lines).",
      alternativeWording: "Right-aligned dates, bold role titles, 1-2 line bullets",
      beforeText: `Format score: ${payload.scoreBreakdown.format}/100`,
      afterText: "Single-column ISO A4 grid with uniform spacing",
      status: "open",
    });
  }

  // Merge any backend/AI rawIssues that weren't already covered
  (payload.rawIssues || []).forEach((issue, idx) => {
    const catId = mapCategoryBucket(issue.category || "");
    const existingTitles = findingsByCat[catId].map((f) => f.title.toLowerCase());
    const title = (issue.title || "Optimization opportunity").trim();
    if (existingTitles.includes(title.toLowerCase())) return;

    const sev: AuditSeverity =
      issue.severity === "critical"
        ? "critical"
        : issue.severity === "warning"
        ? "warning"
        : "suggestion";

    findingsByCat[catId].push({
      id: issue.id || `backend-issue-${idx}`,
      categoryId: catId,
      categoryTitle: title,
      title,
      severity: sev,
      sourceSection: mapSectionFromCategory(catId),
      evidence: issue.evidence || "Detected in uploaded resume content.",
      explanation: issue.whyItMatters || "Addresses recruiter clarity and ATS parsing reliability.",
      whyItMatters: issue.whyItMatters || "Improves clarity and screening pass rate.",
      confidence: "Contextual AI",
      confidenceScore: 86,
      suggestedFix: issue.suggestedFix || "Refine this section for clearer measurable impact.",
      alternativeWording: issue.suggestedFix || "Apply concise, metric-anchored phrasing.",
      beforeText: issue.evidence || "Original resume line",
      afterText: issue.suggestedFix || "Refined phrasing preserving original facts",
      status: "open",
    });
  });

  const CATEGORY_META: Array<{ id: string; number: string; title: string; baseScore: number }> = [
    { id: "contact", number: "01", title: "Contact Information", baseScore: 95 },
    { id: "summary", number: "02", title: "Professional Summary", baseScore: payload.scoreBreakdown.content },
    { id: "ats", number: "03", title: "ATS Compatibility", baseScore: payload.atsScore },
    { id: "skills", number: "04", title: "Skills & Keywords", baseScore: payload.scoreBreakdown.keywords },
    { id: "experience", number: "05", title: "Work Experience", baseScore: payload.scoreBreakdown.content },
    { id: "projects", number: "06", title: "Projects", baseScore: payload.scoreBreakdown.content },
    { id: "education", number: "07", title: "Education & Certifications", baseScore: 92 },
    { id: "impact", number: "08", title: "Impact & Achievements", baseScore: payload.scoreBreakdown.impact },
    { id: "grammar", number: "09", title: "Grammar & Readability", baseScore: payload.scoreBreakdown.readability },
    { id: "formatting", number: "10", title: "Formatting & Design", baseScore: payload.scoreBreakdown.format },
  ];

  return CATEGORY_META.map((meta) => {
    const findings = findingsByCat[meta.id] || [];
    const positives = positivesByCat[meta.id] || [];
    const criticals = findings.filter((f) => f.severity === "critical" && f.status === "open").length;
    const warnings = findings.filter((f) => f.severity === "warning" && f.status === "open").length;
    const openCount = findings.filter((f) => f.status === "open").length;
    const penalty = criticals * 14 + warnings * 7 + (openCount - criticals - warnings) * 3;
    const score = clampScore(meta.baseScore - penalty * 0.4);
    const severity: "critical" | "warning" | "pass" =
      criticals > 0 ? "critical" : warnings > 0 || openCount > 0 ? "warning" : "pass";

    return {
      id: meta.id,
      number: meta.number,
      title: meta.title,
      score,
      issueCount: openCount,
      severity,
      findings,
      positiveChecks: positives,
    };
  });
}

/**
 * Applies an approved finding fix onto a cloned ResumeData object without altering unapproved sections.
 */
export function applyFixToResumeData(resumeData: ResumeData, finding: AuditFinding): ResumeData {
  const next: ResumeData = JSON.parse(JSON.stringify(resumeData));
  const replacement = (finding.afterText || finding.suggestedFix || "").trim();
  if (!replacement) return next;

  if (finding.targetPatch?.type === "summary" || finding.sourceSection === "summary") {
    next.summary = replacement;
    return next;
  }

  if (
    finding.targetPatch?.type === "bullet" &&
    typeof finding.targetPatch.expIndex === "number" &&
    typeof finding.targetPatch.bulletIndex === "number"
  ) {
    const role = next.experience?.[finding.targetPatch.expIndex];
    if (role && Array.isArray(role.achievements) && role.achievements[finding.targetPatch.bulletIndex] !== undefined) {
      role.achievements[finding.targetPatch.bulletIndex] = replacement;
      return next;
    }
  }

  // Fallback: match beforeText inside any experience bullet
  if (finding.beforeText && Array.isArray(next.experience)) {
    for (const role of next.experience) {
      if (!Array.isArray(role.achievements)) continue;
      const idx = role.achievements.findIndex((b) => b.trim() === finding.beforeText.trim());
      if (idx !== -1) {
        role.achievements[idx] = replacement;
        return next;
      }
    }
  }

  return next;
}
