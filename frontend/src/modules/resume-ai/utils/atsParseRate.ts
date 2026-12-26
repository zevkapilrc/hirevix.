import type { ResumeData } from "@/src/modules/templates/types/template-types";
import type { AuditCategory, AuditFinding } from "../services/tenCategoryAuditMapper";

export interface ParseFieldCheck {
  id: string;
  label: string;
  extracted: boolean;
  detail: string;
}

export interface AtsParseRateResult {
  parseRate: number; // 0..100 integer computed from real extraction
  extractedCount: number;
  totalFields: number;
  hasGarbledChars: boolean;
  checks: ParseFieldCheck[];
}

export interface FourCategoryGroup {
  id: "content" | "sections" | "ats_essentials" | "tailoring";
  title: string;
  description: string;
  issueCount: number;
  score: number;
  checks: Array<{
    id: string;
    title: string;
    issueCount: number;
    score: number;
    findings: AuditFinding[];
    positiveChecks: string[];
  }>;
  faqs: Array<{ q: string; a: string }>;
}

export function computeRealAtsParseRate(
  resumeData: ResumeData,
  rawText = ""
): AtsParseRateResult {
  const info = resumeData.personalInfo || ({} as ResumeData["personalInfo"]);
  const exp = Array.isArray(resumeData.experience) ? resumeData.experience : [];
  const edu = Array.isArray(resumeData.education) ? resumeData.education : [];
  const rawSkills = resumeData.skills;
  const skillCount = Array.isArray(rawSkills)
    ? rawSkills.length
    : (rawSkills?.technical?.length || 0) +
      (rawSkills?.languages?.length || 0) +
      (rawSkills?.frameworks?.length || 0) +
      (rawSkills?.tools?.length || 0) +
      (rawSkills?.soft?.length || 0);

  const hasExpDates = exp.some((e) => Boolean(e.startDate || e.endDate));
  const hasExpBullets = exp.some(
    (e) =>
      Array.isArray(e.achievements) &&
      e.achievements.some((a) => String(a || "").trim().length > 8)
  );
  const hasEduDetails = edu.some((ed) => Boolean(ed.institution && ed.degree));
  const hasGarbledChars = /\uFFFD/.test(rawText);
  const textLayerClean = rawText.trim().length > 0 ? !hasGarbledChars : exp.length > 0 || edu.length > 0;

  const checks: ParseFieldCheck[] = [
    {
      id: "full_name",
      label: "Candidate Name",
      extracted: Boolean(info.fullName && info.fullName.trim().length >= 2),
      detail: info.fullName?.trim() || "Not detected",
    },
    {
      id: "email",
      label: "Email Address",
      extracted: Boolean(info.email && /@/.test(info.email)),
      detail: info.email?.trim() || "Missing email anchor",
    },
    {
      id: "phone",
      label: "Phone Number",
      extracted: Boolean(info.phone && /\d{7,}/.test(info.phone.replace(/\D/g, ""))),
      detail: info.phone?.trim() || "Not detected",
    },
    {
      id: "location",
      label: "Location",
      extracted: Boolean(info.location && info.location.trim().length >= 2),
      detail: info.location?.trim() || "Optional, not detected",
    },
    {
      id: "summary",
      label: "Professional Summary",
      extracted: Boolean(resumeData.summary && resumeData.summary.trim().length >= 25),
      detail: resumeData.summary?.trim()
        ? `${resumeData.summary.trim().split(/\s+/).length} words extracted`
        : "Not detected",
    },
    {
      id: "experience_entries",
      label: "Work Experience Entries",
      extracted: exp.length > 0,
      detail: exp.length > 0 ? `${exp.length} role(s) parsed` : "No roles extracted",
    },
    {
      id: "experience_dates",
      label: "Experience Dates",
      extracted: exp.length > 0 ? hasExpDates : false,
      detail: hasExpDates ? "Date ranges extracted" : "Missing or unparseable dates",
    },
    {
      id: "experience_bullets",
      label: "Experience Bullets",
      extracted: exp.length > 0 ? hasExpBullets : false,
      detail: hasExpBullets ? "Bullet points preserved" : "No bullet descriptions detected",
    },
    {
      id: "education",
      label: "Education Credentials",
      extracted: hasEduDetails,
      detail: hasEduDetails ? `${edu.length} degree(s) parsed` : "Missing degree or institution",
    },
    {
      id: "skills",
      label: "Skills Taxonomy",
      extracted: skillCount >= 3,
      detail: skillCount > 0 ? `${skillCount} skill(s) extracted` : "No skills detected",
    },
    {
      id: "text_layer",
      label: "Clean UTF-8 Text Layer",
      extracted: textLayerClean,
      detail: hasGarbledChars
        ? "Replacement characters detected — OCR/encoding issue"
        : "Clean selectable text",
    },
  ];

  const extractedCount = checks.filter((c) => c.extracted).length;
  const totalFields = checks.length;
  const parseRate = totalFields > 0 ? Math.round((extractedCount / totalFields) * 100) : 0;

  return {
    parseRate,
    extractedCount,
    totalFields,
    hasGarbledChars,
    checks,
  };
}

function classifyCategory(cat: AuditCategory): FourCategoryGroup["id"] {
  const key = `${cat.id} ${cat.title}`.toLowerCase();
  if (key.includes("keyword") || key.includes("tailor") || key.includes("jd") || key.includes("match") || key.includes("role")) {
    return "tailoring";
  }
  if (key.includes("format") || key.includes("ats") || key.includes("parse") || key.includes("readab") || key.includes("layout") || key.includes("credib")) {
    return "ats_essentials";
  }
  if (key.includes("contact") || key.includes("section") || key.includes("education") || key.includes("experience") || key.includes("project") || key.includes("summary") || key.includes("skill")) {
    return "sections";
  }
  return "content";
}

export function groupIntoFourReportCategories(
  categories: AuditCategory[]
): FourCategoryGroup[] {
  const buckets: Record<FourCategoryGroup["id"], AuditCategory[]> = {
    content: [],
    sections: [],
    ats_essentials: [],
    tailoring: [],
  };

  for (const cat of categories) {
    buckets[classifyCategory(cat)].push(cat);
  }

  const defs: Array<{
    id: FourCategoryGroup["id"];
    title: string;
    description: string;
    faqs: Array<{ q: string; a: string }>;
  }> = [
    {
      id: "content",
      title: "Content",
      description: "Quantified impact, active phrasing, clarity, and evidence density.",
      faqs: [
        {
          q: "Why does quantified impact matter?",
          a: "Recruiters scan bullets in seconds. Specific outcomes (time saved, scale, latency, revenue) show scope without adding fluff.",
        },
        {
          q: "Can I add numbers I don't have?",
          a: "No. Never invent metrics. Use verified counts (team size, projects shipped, frequency) or qualitative impact.",
        },
      ],
    },
    {
      id: "sections",
      title: "Sections",
      description: "Contact anchors, Experience, Education, Summary, Projects & Skills.",
      faqs: [
        {
          q: "Which section headings do ATS parsers recognize reliably?",
          a: "Use standard headings: Summary, Experience, Education, Skills, Projects, and Certifications.",
        },
        {
          q: "Should I include a photo or full street address?",
          a: "City/country is enough for most roles, and photos can break older text-only parsers.",
        },
      ],
    },
    {
      id: "ats_essentials",
      title: "ATS Essentials",
      description: "Parse rate, UTF-8 text layer, layout safety, and readability.",
      faqs: [
        {
          q: "How is the ATS parse rate calculated?",
          a: "It measures the percentage of real resume fields (name, email, phone, dates, bullets, education, skills, clean text layer) actually extracted from your document.",
        },
        {
          q: "Does a single-column layout parse better?",
          a: "Yes. Legacy ATS systems read left-to-right across the full page, so single-column layouts preserve reading order reliably.",
        },
      ],
    },
    {
      id: "tailoring",
      title: "Tailoring",
      description: "Keyword coverage and alignment with your target role or job description.",
      faqs: [
        {
          q: "Should I stuff keywords into a hidden block?",
          a: "No. Modern ATS platforms and recruiters penalize hidden text. Only include skills you can defend in an interview.",
        },
      ],
    },
  ];

  return defs.map((def) => {
    const items = buckets[def.id];
    const issueCount = items.reduce((acc, c) => acc + c.issueCount, 0);
    const score =
      items.length > 0
        ? Math.round(items.reduce((acc, c) => acc + c.score, 0) / items.length)
        : 100;

    return {
      id: def.id,
      title: def.title,
      description: def.description,
      issueCount,
      score,
      checks: items.map((c) => ({
        id: c.id,
        title: c.title,
        issueCount: c.issueCount,
        score: c.score,
        findings: c.findings,
        positiveChecks: c.positiveChecks,
      })),
      faqs: def.faqs,
    };
  });
}
