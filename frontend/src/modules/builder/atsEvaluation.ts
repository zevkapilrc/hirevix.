import { ResumeData } from "@/src/modules/templates/types/template-types";
import { ATSMetricsBreakdown, ATSCheckItem } from "./types";

export type ATSFixPriority = "high" | "medium" | "low";

export interface ATSFixTargetPath {
  section:
    | "personalInfo"
    | "summary"
    | "experience"
    | "projects"
    | "skills"
    | "education"
    | "achievements";
  itemIndex?: number;
  bulletIndex?: number;
  field?: string;
}

export interface ATSFixProposal {
  id: string;
  category: string;
  priority: ATSFixPriority;
  title: string;
  target_path: ATSFixTargetPath;
  original_text: string;
  proposed_text: string;
  requires_user_input?: boolean;
  input_placeholder?: string;
  explanation: string;
}

export interface ATSCategoryScoreDetail {
  id: string;
  name: string;
  score: number;
  max: number;
  evidence: string;
}

export interface ATSIssueDetail {
  id: string;
  title: string;
  evidence: string;
  explanation: string;
  section: string;
  priority?: ATSFixPriority;
}

export interface ATSJobMatchResult {
  job_title: string;
  required_qualifications: string[];
  matched_requirements: { requirement: string; evidence: string }[];
  partially_represented: { requirement: string; evidence: string }[];
  missing_keywords: string[];
  skills_requiring_clarification: string[];
  unsupported_notice: string;
}

export interface ATSReportComparison {
  previous_score: number;
  updated_score: number;
  score_delta: number;
  resolved_issues: string[];
  remaining_issues: string[];
  new_warnings: string[];
}

export interface BuilderATSReport {
  report_id: string;
  timestamp: string;
  analysis_type: "general" | "job_specific";
  overall_score: number;
  job_match_score: number | null;
  interpretation: string;
  is_fresher_path: boolean;
  categories: ATSCategoryScoreDetail[];
  critical_issues: ATSIssueDetail[];
  opportunities: ATSIssueDetail[];
  job_match: ATSJobMatchResult | null;
  fixes: ATSFixProposal[];
  comparison: ATSReportComparison | null;
  limitations_notice: string;
}

export interface BuilderATSEvalOptions {
  templateId?: string;
  columnLayout?: string;
  font?: string;
  backgroundPattern?: string;
  atsSafeMode?: boolean;
  jobDescription?: string;
  targetRole?: string;
  previousReport?: BuilderATSReport | null;
}

const ATS_SAFE_FONTS = new Set([
  "inter", "manrope", "roboto", "open sans", "lato", "montserrat",
  "source sans 3", "dm sans", "plus jakarta sans", "work sans",
  "ibm plex sans", "public sans", "noto sans", "arial", "helvetica",
  "aptos", "calibri", "georgia", "times new roman", "eb garamond",
  "merriweather", "source serif 4", "lora",
]);

const ACTION_VERBS = new Set([
  "architected", "engineered", "spearheaded", "delivered", "orchestrated", "automated",
  "optimized", "scaled", "accelerated", "reduced", "launched", "designed", "developed",
  "implemented", "built", "led", "managed", "created", "improved", "increased", "cut",
  "established", "streamlined", "deployed", "integrated", "analyzed", "researched",
  "published", "mentored", "coordinated", "audited", "refactored", "secured",
]);

const PASSIVE_PHRASES = [
  "responsible for", "worked on", "helped with", "helped to",
  "assisted with", "assisted in", "duties included", "tasked with", "was involved in",
];

const CLICHE_PHRASES = [
  "highly motivated and hardworking individual",
  "hardworking individual",
  "team player",
  "go-getter",
  "think outside the box",
  "synergy",
  "self-starter",
];

const DOMAIN_TERMS_POOL = [
  "kubernetes", "docker", "terraform", "ci/cd", "graphql", "kafka", "redis",
  "postgresql", "mysql", "mongodb", "aws", "gcp", "azure", "fastapi", "django",
  "spring boot", "react", "next.js", "typescript", "javascript", "python", "java",
  "go", "rust", "c++", "microservices", "distributed systems", "system design",
  "rest api", "restful", "agile", "scrum", "git", "linux", "pytorch", "tensorflow",
  "machine learning", "data structures", "sql", "nosql", "unit testing", "playwright",
  "product management", "roadmap", "stakeholder", "analytics", "excel", "tableau",
  "power bi", "figma", "user research", "financial modeling", "compliance",
];

function cleanBulletDeterministically(input: string): string {
  let out = input.trim().replace(/^[•\-*]\s*/, "").replace(/\s{2,}/g, " ");
  out = out
    .replace(/\bteh\b/gi, "the")
    .replace(/\brecieve\b/gi, "receive")
    .replace(/\bseperate\b/gi, "separate")
    .replace(/\bexperiance\b/gi, "experience")
    .replace(/\bmanagment\b/gi, "management")
    .replace(/\bperformace\b/gi, "performance");
  out = out.replace(/\b(I am|I have|I was|I did|I)\b\s*/gi, "");
  out = out.replace(/\b(my|our)\b\s*/gi, "the ");
  const swaps: [string, string][] = [
    ["responsible for developing", "Engineered"],
    ["responsible for building", "Built"],
    ["responsible for", "Spearheaded"],
    ["worked on", "Developed"],
    ["helped with", "Collaborated to deliver"],
    ["helped to", "Contributed to"],
    ["assisted with", "Supported"],
    ["duties included", "Executed"],
    ["tasked with", "Delivered"],
  ];
  const low = out.toLowerCase();
  for (const [w, s] of swaps) {
    if (low.startsWith(w)) {
      out = s + out.slice(w.length);
      break;
    }
  }
  out = out.trim();
  if (out) {
    out = out.charAt(0).toUpperCase() + out.slice(1);
    if (!/[.!?]$/.test(out)) out += ".";
  }
  return out;
}

export function flattenResumeSkills(skills: ResumeData["skills"]): string[] {
  const out: string[] = [];
  if (Array.isArray(skills)) {
    (skills as unknown as string[]).forEach((s) => s && out.push(String(s).trim()));
  } else if (skills && typeof skills === "object") {
    Object.values(skills).forEach((arr) => {
      if (Array.isArray(arr)) {
        arr.forEach((s) => s && out.push(String(s).trim()));
      }
    });
  }
  return Array.from(new Set(out.filter(Boolean)));
}

/**
 * Shared Deterministic 10-Dimension ATS Evaluation Engine (0..100).
 * Used locally for instant real-time builder scoring & offline fallback, mirrored 1:1 with backend `run_builder_ats_audit`.
 */
export function evaluateBuilderATSReport(
  data: ResumeData,
  options: BuilderATSEvalOptions = {}
): BuilderATSReport {
  const p = data.personalInfo || ({} as ResumeData["personalInfo"]);
  const exps = data.experience || [];
  const edus = data.education || [];
  const projs = data.projects || [];
  const certs = data.certifications || [];
  const summary = (data.summary || "").trim();
  const allSkills = flattenResumeSkills(data.skills);
  const isFresher = exps.length === 0;

  const criticalIssues: ATSIssueDetail[] = [];
  const opportunities: ATSIssueDetail[] = [];
  const fixes: ATSFixProposal[] = [];

  // 1. Document Parsing Compatibility (0..10)
  // Deterministic content/structure baseline — design choices (layout, font, background)
  // are surfaced as advisory notes only and must never alter the ATS score.
  const colLayout = options.columnLayout || "single";
  const fontLower = (options.font || "Inter").toLowerCase();
  const bgPat = options.backgroundPattern || "plain";
  const atsSafe = Boolean(options.atsSafeMode);

  const c1 = 10.0;
  const c1Notes: string[] = [];
  if (colLayout !== "single") {
    c1Notes.push(`Layout '${colLayout}' multi-column reading order (advisory)`);
  } else {
    c1Notes.push("Single-column linear DOM structure");
  }
  if (!ATS_SAFE_FONTS.has(fontLower)) {
    c1Notes.push(`Custom font '${options.font}' fallback note (advisory)`);
  } else {
    c1Notes.push(`ATS-compatible font (${options.font || "Inter"})`);
  }
  if (!atsSafe && bgPat !== "plain") {
    c1Notes.push(`Background pattern '${bgPat}' active (advisory)`);
  }

  // 2. Resume Structure (0..10)
  let c2 = 0;
  const c2Missing: string[] = [];
  if (p.fullName?.trim()) c2 += 2.0;
  if (summary || data.objective?.trim()) c2 += 2.0;
  else c2Missing.push("Summary/Objective missing");
  if (exps.length > 0 || projs.length > 0) c2 += 2.5;
  else c2Missing.push("Experience or Projects missing");
  if (edus.length > 0) c2 += 2.0;
  else c2Missing.push("Education missing");
  if (allSkills.length > 0) c2 += 1.5;
  else c2Missing.push("Skills missing");

  // 3. Contact Information Completeness (0..10)
  let c3 = 0;
  const c3Missing: string[] = [];
  if (p.fullName?.trim() && p.fullName.trim().toLowerCase() !== "your full name") {
    c3 += 3.0;
  } else {
    c3Missing.push("Full name missing");
    criticalIssues.push({
      id: "crit-name",
      title: "Missing Candidate Name",
      evidence: "personalInfo.fullName is empty",
      explanation: "Recruiters and ATS indexes require your legal full name at the top of the page.",
      section: "personalInfo",
    });
  }
  const emailVal = (p.email || "").trim();
  if (emailVal && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailVal)) {
    c3 += 3.0;
  } else {
    c3Missing.push("Email invalid or missing");
    criticalIssues.push({
      id: "crit-email",
      title: "Missing or Invalid Email Address",
      evidence: `personalInfo.email = '${emailVal || "empty"}'`,
      explanation: "Automated application pipelines fail to index profiles without a valid email.",
      section: "personalInfo",
    });
  }
  const phoneVal = (p.phone || "").trim();
  if (phoneVal.replace(/\D/g, "").length >= 7) {
    c3 += 2.0;
  } else {
    c3Missing.push("Phone missing");
    fixes.push({
      id: "fix-missing-phone",
      category: "contact",
      priority: "high",
      title: "Add Direct Phone Number",
      target_path: { section: "personalInfo", field: "phone" },
      original_text: phoneVal,
      proposed_text: "",
      requires_user_input: true,
      input_placeholder: "+91 98765 43210",
      explanation: "Direct phone contact is required by most enterprise recruiter forms.",
    });
  }
  if (p.location?.trim()) c3 += 1.0;
  if (p.linkedin?.trim() || p.github?.trim() || p.portfolio?.trim()) {
    c3 += 1.0;
  } else {
    c3Missing.push("No LinkedIn/GitHub/Portfolio URL");
    fixes.push({
      id: "fix-missing-linkedin",
      category: "contact",
      priority: "medium",
      title: "Add LinkedIn Profile URL",
      target_path: { section: "personalInfo", field: "linkedin" },
      original_text: "",
      proposed_text: "",
      requires_user_input: true,
      input_placeholder: "linkedin.com/in/your-handle",
      explanation: "LinkedIn links improve recruiter verification; enter your authentic handle.",
    });
  }
  if (c3Missing.length > 0 && criticalIssues.every((c) => c.section !== "personalInfo")) {
    opportunities.push({
      id: "opp-contact-links",
      priority: "medium",
      title: "Incomplete Contact & Professional Profile Links",
      evidence: c3Missing.join("; "),
      explanation: "Adding complete phone and LinkedIn/portfolio details maximizes recruiter callback reach.",
      section: "personalInfo",
    });
  }

  // 4. Content Quality (0..10)
  const bullets: { text: string; path: ATSFixTargetPath; label: string }[] = [];
  exps.forEach((exp, ei) => {
    (exp.achievements || []).forEach((b, bi) => {
      if (b?.trim()) {
        bullets.push({
          text: b.trim(),
          path: { section: "experience", itemIndex: ei, bulletIndex: bi },
          label: `${exp.position || "Role"} #${bi + 1}`,
        });
      }
    });
  });
  projs.forEach((proj, pi) => {
    (proj.achievements || []).forEach((b, bi) => {
      if (b?.trim()) {
        bullets.push({
          text: b.trim(),
          path: { section: "projects", itemIndex: pi, bulletIndex: bi },
          label: `Project ${proj.name || pi + 1} #${bi + 1}`,
        });
      }
    });
  });

  let weakHits = 0;
  let pronounHits = 0;
  let typoHits = 0;
  let strongVerbHits = 0;

  for (const b of bullets) {
    const low = b.text.toLowerCase();
    const firstWord = (low.split(/\s+/)[0] || "").replace(/[^a-z]/g, "");
    if (ACTION_VERBS.has(firstWord)) strongVerbHits++;

    if (PASSIVE_PHRASES.some((pw) => low.includes(pw))) {
      weakHits++;
      fixes.push({
        id: `fix-weak-${fixes.length}`,
        category: "content",
        priority: "high",
        title: `Strengthen Passive Phrasing (${b.label})`,
        target_path: b.path,
        original_text: b.text,
        proposed_text: cleanBulletDeterministically(b.text),
        explanation: "Action-verb phrasing increases ATS readability without fabricating metrics.",
      });
    }
    if (/\b(I|me|my|our)\b/i.test(b.text)) pronounHits++;
    if (/\b(teh|recieve|seperate|experiance|managment|performace)\b/i.test(low)) {
      typoHits++;
      fixes.push({
        id: `fix-typo-${fixes.length}`,
        category: "grammar",
        priority: "high",
        title: `Fix Spelling Error (${b.label})`,
        target_path: b.path,
        original_text: b.text,
        proposed_text: cleanBulletDeterministically(b.text),
        explanation: "Corrects verified typo in bullet text.",
      });
    }
  }

  const summaryWords = summary ? summary.split(/\s+/).filter(Boolean).length : 0;
  if (summary && CLICHE_PHRASES.some((c) => summary.toLowerCase().includes(c))) {
    const cleanedSum = summary.replace(
      new RegExp(`\\b(${CLICHE_PHRASES.join("|")})\\b[,.]?\\s*`, "gi"),
      ""
    ).trim();
    if (cleanedSum && cleanedSum !== summary) {
      fixes.push({
        id: "fix-summary-cliche",
        category: "summary",
        priority: "medium",
        title: "Remove Generic Summary Clichés",
        target_path: { section: "summary" },
        original_text: summary,
        proposed_text: cleanedSum.charAt(0).toUpperCase() + cleanedSum.slice(1),
        explanation: "Replaces generic buzzwords with grounded facts from your background.",
      });
    }
  }

  let c4 = !bullets.length && !summary ? 2.0 : 10.0;
  if (bullets.length || summary) {
    c4 -= Math.min(3.5, weakHits * 1.2);
    c4 -= Math.min(2.0, pronounHits * 0.8);
    c4 -= Math.min(2.5, typoHits * 1.5);
    if (summaryWords === 0) c4 -= 1.5;
  }
  c4 = Math.max(0, Math.round(c4 * 10) / 10);

  // 5. Skills Representation & Evidence (0..10)
  const narrativeCorpus = (
    summary + " " +
    exps.map((e) => `${e.description || ""} ${(e.achievements || []).join(" ")}`).join(" ") + " " +
    projs.map((pr) => `${pr.description || ""} ${(pr.technologies || []).join(" ")} ${(pr.achievements || []).join(" ")}`).join(" ")
  ).toLowerCase();

  const evidencedSkills = allSkills.filter((sk) => narrativeCorpus.includes(sk.toLowerCase()));
  const unverifiedSkills = allSkills.filter((sk) => !narrativeCorpus.includes(sk.toLowerCase()));
  let c5 = 0;
  if (allSkills.length >= 10) c5 = evidencedSkills.length >= 4 ? 10 : 9;
  else if (allSkills.length >= 6) c5 = evidencedSkills.length >= 2 ? 8.5 : 7.5;
  else if (allSkills.length >= 1) c5 = 4.5;
  else {
    criticalIssues.push({
      id: "crit-skills",
      title: "No Skills Listed",
      evidence: "0 skills logged across categories",
      explanation: "ATS search queries depend heavily on explicit structured skills.",
      section: "skills",
    });
  }
  if (unverifiedSkills.length > 0) {
    opportunities.push({
      id: "opp-skills-evidence",
      priority: "medium",
      title: "Skills Listed Without Supporting Context",
      evidence: `Present only in skills section: ${unverifiedSkills.slice(0, 5).join(", ")}`,
      explanation: "Reference these skills inside your experience or project bullets where you actually used them.",
      section: "skills",
    });
  }

  // 6. Experience Quality — Fresher-Fair! (0..10)
  const metricRx = /(\d+[%kKmMbB]?|\$\d+|\d+\+|\b\d{2,}\b|\b\d+x\b|\b\d+ms\b)/;
  const quantBullets = bullets.filter((b) => metricRx.test(b.text)).length;
  let c6 = 0;
  let expEvidence = "";
  if (!isFresher) {
    const baseExp = exps.length >= 2 ? 7.0 : 5.5;
    const bonus = (quantBullets >= 2 ? 1.5 : quantBullets === 1 ? 0.8 : 0) + (strongVerbHits >= Math.max(1, Math.floor(bullets.length / 2)) ? 1.5 : 0.5);
    c6 = Math.min(10, Math.round((baseExp + bonus) * 10) / 10);
    expEvidence = `${exps.length} roles documented; ${quantBullets}/${bullets.length} bullets quantified.`;
  } else {
    c6 = Math.min(
      10,
      Math.round((Math.min(5.5, projs.length * 2.5) + (edus.length > 0 ? 2.5 : 0) + (certs.length > 0 || (data.training?.length || 0) > 0 ? 2.0 : 0.5)) * 10) / 10
    );
    expEvidence = `Fresher rubric applied (0 formal jobs): ${projs.length} project(s), ${edus.length} degree(s), ${certs.length} cert(s).`;
    if (projs.length === 0) {
      opportunities.push({
        id: "opp-fresher-projects",
        priority: "high",
        title: "Add Academic or Practical Projects",
        evidence: "0 formal roles and 0 projects listed",
        explanation: "Detailed projects serve as verifiable ATS proof for students and recent graduates.",
        section: "projects",
      });
    }
  }

  // 7. Education Completeness (0..10)
  let c7 = 0;
  if (edus.length > 0) {
    const ed0 = edus[0];
    c7 += ed0.degree?.trim() ? 4.0 : 1.5;
    c7 += ed0.institution?.trim() ? 3.5 : 1.0;
    c7 += ed0.endDate?.trim() || ed0.startDate?.trim() ? 1.5 : 0;
    c7 += ed0.grade?.trim() || certs.length > 0 ? 1.0 : 0;
    c7 = Math.min(10, Math.round(c7 * 10) / 10);
  } else {
    criticalIssues.push({
      id: "crit-edu",
      title: "Education Section Missing",
      evidence: "0 education entries documented",
      explanation: "Degree and institution details are required by baseline eligibility filters.",
      section: "education",
    });
  }

  // 8. Formatting Consistency (0..10)
  let c8 = 10.0;
  const dateModes = new Set<string>();
  exps.forEach((e) => {
    const sd = (e.startDate || "").trim();
    if (sd) dateModes.add(/^\d{4}$/.test(sd) ? "year" : "month_year");
    if (!sd && !e.endDate?.trim()) c8 -= 1.0;
  });
  if (dateModes.size > 1) {
    c8 -= 1.5;
    opportunities.push({
      id: "opp-date-fmt",
      priority: "low",
      title: "Mixed Experience Date Formats",
      evidence: "Mixed year-only and month/year date patterns across work entries",
      explanation: "Standardizing dates improves automated tenure calculations.",
      section: "experience",
    });
  }
  c8 = Math.max(0, Math.round(c8 * 10) / 10);

  // 9. Keyword Relevance (General vs Job-Specific) (0..10)
  let jobMatch: ATSJobMatchResult | null = null;
  let jobMatchScore: number | null = null;
  let c9 = 0;

  if (options.jobDescription && options.jobDescription.trim()) {
    const jdLower = options.jobDescription.toLowerCase();
    const firstLine = options.jobDescription.trim().split(/\r?\n/)[0].slice(0, 100);
    const jdTerms = DOMAIN_TERMS_POOL.filter((t) => {
      const rx = t.length <= 3 ? new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i") : null;
      return rx ? rx.test(jdLower) : jdLower.includes(t);
    });
    const reqQuals: string[] = [];
    if (/\b(bachelor|b\.tech|b\.e\.|master|m\.tech|degree)\b/i.test(jdLower)) {
      reqQuals.push("University degree mentioned in job description");
    }
    const yrM = jdLower.match(/(\d+)\+?\s*years?\s+of\s+(?:experience|work)/i);
    if (yrM) reqQuals.push(`${yrM[1]}+ years experience noted in job description`);

    const skillsLower = new Set(allSkills.map((s) => s.toLowerCase()));
    const fullLower = (narrativeCorpus + " " + Array.from(skillsLower).join(" ")).toLowerCase();
    const matched: { requirement: string; evidence: string }[] = [];
    const partial: { requirement: string; evidence: string }[] = [];
    const missing: string[] = [];
    const clarify: string[] = [];

    for (const term of jdTerms) {
      const inSkills = skillsLower.has(term);
      const inNarr = narrativeCorpus.includes(term);
      if (inSkills && inNarr) {
        matched.push({ requirement: term, evidence: "Evidenced in Skills & Experience/Projects" });
      } else if (fullLower.includes(term)) {
        partial.push({
          requirement: term,
          evidence: inSkills ? "In Skills list only; add role/project context if applicable" : "Mentioned in text but missing from Skills section",
        });
        if (inSkills && !inNarr) clarify.push(term);
      } else {
        missing.push(term);
      }
    }

    const total = Math.max(1, jdTerms.length);
    const cov = (matched.length + 0.6 * partial.length) / total;
    jobMatchScore = jdTerms.length > 0 ? Math.min(100, Math.round(cov * 100)) : 0;
    c9 = Math.round(Math.min(10, cov * 10) * 10) / 10;

    jobMatch = {
      job_title: firstLine || options.targetRole || "Target Role",
      required_qualifications: reqQuals,
      matched_requirements: matched,
      partially_represented: partial,
      missing_keywords: missing,
      skills_requiring_clarification: clarify,
      unsupported_notice: "Never add missing keywords unless you genuinely possess that experience.",
    };
  } else {
    const domainHits = DOMAIN_TERMS_POOL.filter((t) => narrativeCorpus.includes(t) || allSkills.some((s) => s.toLowerCase() === t)).length;
    c9 = Math.min(10, Math.round((domainHits * 0.7 + strongVerbHits * 0.8 + (allSkills.length ? 2.0 : 0)) * 10) / 10);
  }

  // 10. Readability (0..10)
  const wordCounts = bullets.map((b) => b.text.split(/\s+/).length);
  const avgWords = wordCounts.length ? wordCounts.reduce((a, b) => a + b, 0) / wordCounts.length : 0;
  let c10 = 8.0;
  if (!bullets.length && summaryWords === 0) c10 = 3.0;
  else if (bullets.length && avgWords >= 8 && avgWords <= 26) c10 = 9.5;
  else if (bullets.length && avgWords > 26) {
    c10 = 7.0;
    opportunities.push({
      id: "opp-long-bullets",
      priority: "medium",
      title: "Overly Long Experience Bullets",
      evidence: `Average bullet length is ${Math.round(avgWords)} words (ideal: 10–26 words)`,
      explanation: "Tighter bullets improve 6-second recruiter scanning.",
      section: "experience",
    });
  }

  const categories: ATSCategoryScoreDetail[] = [
    { id: "compatibility", name: "Document Parsing Compatibility", score: c1, max: 10, evidence: c1Notes.join("; ") },
    { id: "structure", name: "Resume Structure", score: c2, max: 10, evidence: c2Missing.length ? c2Missing.join("; ") : "All canonical sections present" },
    { id: "contact", name: "Contact Information", score: Math.round(c3 * 10) / 10, max: 10, evidence: c3Missing.length ? c3Missing.join("; ") : "Contact details complete" },
    { id: "content", name: "Content Quality", score: c4, max: 10, evidence: `${strongVerbHits} action verbs, ${weakHits} passive phrases, ${typoHits} typos` },
    { id: "skills", name: "Skills Representation", score: c5, max: 10, evidence: `${allSkills.length} listed; ${evidencedSkills.length} evidenced in bullets/projects` },
    { id: "experience", name: "Experience & Projects Quality", score: c6, max: 10, evidence: expEvidence },
    { id: "education", name: "Education Completeness", score: c7, max: 10, evidence: `${edus.length} degree(s), ${certs.length} certification(s)` },
    { id: "formatting", name: "Formatting Consistency", score: c8, max: 10, evidence: "Chronology and bullet consistency checked" },
    { id: "keywords", name: options.jobDescription?.trim() ? "Keyword Relevance (JD)" : "Domain Terminology", score: c9, max: 10, evidence: jobMatchScore !== null ? `JD match ${jobMatchScore}%` : "General terminology checked (paste JD for job match)" },
    { id: "readability", name: "Readability", score: c10, max: 10, evidence: bullets.length ? `Avg ${Math.round(avgWords)} words/bullet` : `Summary ${summaryWords} words` },
  ];

  const overallScore = Math.min(100, Math.max(0, Math.round(categories.reduce((acc, c) => acc + c.score, 0))));

  let comparison: ATSReportComparison | null = null;
  if (options.previousReport) {
    const prev = options.previousReport;
    const prevTitles = new Set([...prev.critical_issues, ...prev.opportunities].map((x) => x.title));
    const currTitles = new Set([...criticalIssues, ...opportunities].map((x) => x.title));
    comparison = {
      previous_score: prev.overall_score,
      updated_score: overallScore,
      score_delta: overallScore - prev.overall_score,
      resolved_issues: Array.from(prevTitles).filter((t) => !currTitles.has(t)),
      remaining_issues: Array.from(currTitles).filter((t) => prevTitles.has(t)),
      new_warnings: Array.from(currTitles).filter((t) => !prevTitles.has(t)),
    };
  }

  return {
    report_id: `ats_local_${Date.now()}`,
    timestamp: new Date().toISOString(),
    analysis_type: options.jobDescription?.trim() ? "job_specific" : "general",
    overall_score: overallScore,
    job_match_score: jobMatchScore,
    interpretation:
      overallScore >= 85
        ? "Strong ATS structure and verified evidence clarity."
        : overallScore >= 70
        ? "Solid baseline with targeted opportunities below."
        : "Critical structure or content gaps detected — review and apply fixes.",
    is_fresher_path: isFresher,
    categories,
    critical_issues: criticalIssues,
    opportunities,
    job_match: jobMatch,
    fixes,
    comparison,
    limitations_notice:
      "Applicant tracking systems differ across employers (Workday, Greenhouse, Lever, Taleo). No single score guarantees interview selection.",
  };
}

/** Applies a single validated ATS fix proposal cleanly to ResumeData without mutating unrelated fields. */
export function applyAtsFixToResumeData(
  prev: ResumeData,
  fix: ATSFixProposal,
  customValue?: string
): ResumeData {
  const next = JSON.parse(JSON.stringify(prev)) as ResumeData;
  const val = (customValue !== undefined ? customValue : fix.proposed_text).trim();
  if (!val) return prev;

  const tp = fix.target_path;
  if (tp.section === "personalInfo" && tp.field) {
    (next.personalInfo as any)[tp.field] = val;
  } else if (tp.section === "summary") {
    next.summary = val;
  } else if (tp.section === "experience" && typeof tp.itemIndex === "number" && next.experience?.[tp.itemIndex]) {
    if (typeof tp.bulletIndex === "number" && next.experience[tp.itemIndex].achievements) {
      next.experience[tp.itemIndex].achievements[tp.bulletIndex] = val;
    } else if (tp.field === "description") {
      next.experience[tp.itemIndex].description = val;
    }
  } else if (tp.section === "projects" && typeof tp.itemIndex === "number" && next.projects?.[tp.itemIndex]) {
    if (typeof tp.bulletIndex === "number" && next.projects[tp.itemIndex].achievements) {
      next.projects[tp.itemIndex].achievements[tp.bulletIndex] = val;
    } else if (tp.field === "description") {
      next.projects[tp.itemIndex].description = val;
    }
  }
  return next;
}

/**
 * Backward-compatible summary wrapper consumed by StudioHeader score badge and legacy drawers.
 * Powered strictly by `evaluateBuilderATSReport` (zero duplicate logic!).
 */
export function evaluateResumeATS(data: ResumeData, options: BuilderATSEvalOptions = {}): ATSMetricsBreakdown {
  const full = evaluateBuilderATSReport(data, options);
  const byId = Object.fromEntries(full.categories.map((c) => [c.id, Math.round(c.score * 10)]));
  const bullets = (data.experience || []).flatMap((e) => e.achievements || []).filter((b) => b?.trim());
  const quant = bullets.filter((b) => /(\d+[%kKmMbB]?|\$\d+|\d+\+)/.test(b)).length;

  const checks: ATSCheckItem[] = full.categories.map((cat) => ({
    id: `chk-${cat.id}`,
    label: cat.name,
    pass: cat.score >= 7,
    scoreContribution: Math.round(cat.score),
    category: (["contact", "summary", "experience", "skills", "education", "formatting"].includes(cat.id)
      ? cat.id
      : "formatting") as ATSCheckItem["category"],
    detail: cat.evidence,
  }));

  return {
    overallScore: full.overall_score,
    compatibility: byId.compatibility ?? 80,
    contentQuality: byId.content ?? 75,
    keywordMatch: byId.keywords ?? 75,
    impact: byId.experience ?? 75,
    readability: byId.readability ?? 80,
    categories: {
      compatibility: byId.compatibility ?? 80,
      contentQuality: byId.content ?? 75,
      keywordMatch: byId.keywords ?? 75,
      impact: byId.experience ?? 75,
      readability: byId.readability ?? 80,
    },
    checks,
    totalBullets: bullets.length,
    quantifiedBullets: quant,
    keyRecommendations: [
      ...full.critical_issues.map((i) => i.explanation),
      ...full.opportunities.map((o) => o.explanation),
    ],
  };
}
