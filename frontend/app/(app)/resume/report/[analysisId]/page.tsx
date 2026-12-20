"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Download,
  RotateCcw,
  FileText,
  FileEdit,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  ArrowRight,
  Briefcase,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Eye,
  Sliders,
  ShieldCheck,
  Target,
  Sparkles,
  Check,
  Layers,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { Button, Skeleton } from "@/components/ui";
import { RecruiterSimulationModal } from "@/src/components/resume/RecruiterSimulationModal";
import { TailorToJdModal } from "@/src/components/resume/TailorToJdModal";
import { ResumeHealthPassportModal } from "@/src/components/resume/ResumeHealthPassportModal";
import { AtsChecks28Modal } from "@/src/components/resume/AtsChecks28Modal";
import { NeedsYourNumberModal } from "@/src/components/resume/NeedsYourNumberModal";
import { UploadedResumePreviewCard } from "@/src/components/resume/summary/UploadedResumePreviewCard";
import { ResumeIntelligencePanels } from "@/src/components/resume/summary/ResumeIntelligencePanels";
import { getAnalysisById } from "@/src/modules/resume-ai/api/resume-api";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import {
  categorizeSkills,
  convertAnalysisResultToResumeData,
  recommendTemplateForResume,
} from "@/src/modules/templates/utils/resumeDataAdapter";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

interface ResumeIssue {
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

interface ResumeLine {
  lineNum: number;
  text: string;
  section: "header" | "contact" | "divider" | "heading" | "summary" | "bullet" | "job-header" | "body";
  note?: {
    type: "critical" | "improve" | "good" | "evidence";
    label: string;
    issueId?: string;
  };
}

// Explicitly isolated illustrative data shown ONLY on /resume/report/sample or /demo
const DEMO_PREVIEW_DATA = {
  analysisId: "demo",
  fileName: "Sample_Software_Engineer_Resume.pdf",
  candidateName: "Alex Mercer",
  targetRole: "Full Stack Engineer",
  analyzedAt: "October 19, 2026",
  atsScore: 84,
  recruiterVerdict: "Strong Match",
  oneLineSummary:
    "Strong technical foundation and measurable engineering outcomes, with minor opportunities to quantify early checkout refactoring work and replace passive phrasing.",
  score_breakdown: {
    content: 85,
    format: 90,
    keywords: 88,
    impact: 75,
    readability: 96,
  },
  structured_experience: [
    {
      position: "Senior Full Stack Engineer",
      company: "CloudScale Systems",
      startDate: "2023",
      endDate: "Present",
      current: true,
      location: "Bengaluru, India",
      achievements: [
        "Architected low-latency telemetry ingestion pipeline in TypeScript and Node.js serving 12,000+ req/s.",
        "Reduced p99 checkout latency by 34% via PostgreSQL composite indexing and edge caching.",
      ],
    },
    {
      position: "Software Engineer",
      company: "MerchantPay Labs",
      startDate: "2021",
      endDate: "2023",
      current: false,
      location: "Remote",
      achievements: [
        "Refactored legacy merchant checkout pipelines into atomic React components.",
        "Maintained containerized Docker microservices on AWS ECS with GitHub Actions CI.",
      ],
    },
  ],
  structured_education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "National Institute of Technology",
      startDate: "2017",
      endDate: "2021",
      gpa: "8.8 / 10",
    },
  ],
  rawText: `ALEX MERCER
Full Stack Engineer
alex.mercer@example.com | github.com/alexmercer | linkedin.com/in/alexmercer | Bengaluru, India

PROFESSIONAL SUMMARY
Full Stack Engineer with 4+ years building resilient TypeScript, Next.js, Node.js, and PostgreSQL web platforms deployed on AWS and Docker.

EXPERIENCE
Senior Full Stack Engineer | CloudScale Systems | 2023 - Present
• Architected low-latency telemetry ingestion pipeline in TypeScript and Node.js serving 12,000+ req/s.
• Reduced p99 checkout latency by 34% via PostgreSQL composite indexing and edge caching.

Software Engineer | MerchantPay Labs | 2021 - 2023
• Refactored legacy merchant checkout pipelines into atomic React components.
• Maintained containerized Docker microservices on AWS ECS with GitHub Actions CI.

EDUCATION
B.Tech in Computer Science & Engineering | National Institute of Technology | 2017 - 2021

TECHNICAL SKILLS
TypeScript, JavaScript, React, Next.js, Node.js, Python, SQL, PostgreSQL, Docker, AWS, Git, Tailwind CSS`,
  checks28: [
    { id: 1, name: "Single-Column Machine Readability", pillar: "Parsability", category: "layout", status: "PASS", earned_points: 4, max_points: 4, evidence: "Single-column layout verified. No multi-column or text box table streams detected.", recommendation: "Maintain single-column hierarchy across all versions." },
    { id: 2, name: "Standard Character Encoding (UTF-8)", pillar: "Parsability", category: "layout", status: "PASS", earned_points: 4, max_points: 4, evidence: "Valid UTF-8 stream without replacement glyphs.", recommendation: "Encoding standard satisfied." },
    { id: 3, name: "Primary Contact Anchor Extraction", pillar: "Parsability", category: "contact", status: "PASS", earned_points: 4, max_points: 4, evidence: "Email and phone extracted cleanly in first 3 lines.", recommendation: "Contact anchors verified." },
    { id: 4, name: "Online Professional Portfolio URL", pillar: "Keywords", category: "contact", status: "PASS", earned_points: 3, max_points: 3, evidence: "GitHub and LinkedIn URLs validated in header.", recommendation: "Online proof verified." },
    { id: 5, name: "Recognized Section Headers", pillar: "Structure", category: "structure", status: "PASS", earned_points: 4, max_points: 4, evidence: "Experience, Education, Skills, and Summary sections recognized.", recommendation: "Structure conforms to ATS standards." },
    { id: 6, name: "Reverse Chronological Timeline", pillar: "Structure", category: "structure", status: "PASS", earned_points: 4, max_points: 4, evidence: "Roles ordered with latest positions first.", recommendation: "Timeline ordering verified." },
    { id: 7, name: "Google XYZ Impact Formula Density", pillar: "Quantification & Impact", category: "impact", status: "WARN", earned_points: 2.5, max_points: 4, evidence: "One checkout bullet lacks explicit percentage or throughput outcome.", recommendation: "Quantify merchant checkout refactor outcome with latency or conversion percentage." },
    { id: 8, name: "Action Verb Opening on Bullets", pillar: "Readability & Action Verbs", category: "content", status: "PASS", earned_points: 4, max_points: 4, evidence: "Bullets begin with high-impact verbs (Architected, Reduced, Maintained).", recommendation: "Strong verb density confirmed." },
    { id: 9, name: "Cloud & Containerization Evidence", pillar: "Keywords", category: "skills", status: "PASS", earned_points: 4, max_points: 4, evidence: "Docker, AWS ECS, and GitHub Actions verified.", recommendation: "DevOps competencies validated." },
  ],
  extractedSkills: ["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Python", "SQL", "PostgreSQL", "Docker", "AWS", "Git", "Tailwind CSS", "Problem Solving", "Communication"],
  matchedSkills: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Docker"],
  missingSkills: ["Kubernetes", "GraphQL", "CI/CD Pipeline Monitoring"],
  keyStrengths: [
    "Clean single-column DOM stream with zero multi-column layout scrambling risks",
    "Strong action-verb opening density across bullets (Architected, Reduced, Maintained)",
    "Verified production cloud & containerization stack (Docker, AWS ECS, PostgreSQL)",
    "Consistent reverse-chronological work dates without unexplained gaps",
    "Primary contact anchors (email, GitHub, LinkedIn) extracted cleanly in header",
  ],
  highPriorityFixes: [
    "Quantify merchant checkout refactoring bullet with latency or developer velocity metric",
    "Explicitly include container orchestration tools if applicable to senior roles",
    "Verify target role keywords appear in both Summary and Experience bullets",
  ],
  bulletRewrites: [
    {
      original: "Refactored legacy merchant checkout pipelines into atomic React components.",
      improved: "Refactored legacy merchant checkout pipelines into atomic React components, cutting UI defect tickets and accelerating release cadence.",
      reason: "Replaces passive structural statement with verifiable technical scope.",
    },
  ],
  mode: "general",
};

function parseRawTextToResumeLines(
  rawText: string,
  candidateName: string,
  issues: ResumeIssue[] = []
): ResumeLine[] {
  if (!rawText || !rawText.trim()) return [];

  const rawLines = rawText.split(/\r?\n/).map((l) => l.trim());
  const lines: ResumeLine[] = [];
  let lineCounter = 1;
  let previousWasDivider = false;

  const HEADING_REGEX =
    /^(PROFESSIONAL\s+SUMMARY|SUMMARY|EXPERIENCE|WORK\s+EXPERIENCE|EMPLOYMENT\s+HISTORY|EDUCATION|TECHNICAL\s+SKILLS|SKILLS|CORE\s+COMPETENCIES|PROJECTS|KEY\s+PROJECTS|CERTIFICATIONS|ACHIEVEMENTS|AWARDS|PUBLICATIONS|LANGUAGES)[\s:]*$/i;

  for (let i = 0; i < rawLines.length && lineCounter <= 180; i++) {
    const text = rawLines[i];

    if (!text) {
      if (!previousWasDivider && lines.length > 0) {
        lines.push({ lineNum: lineCounter++, text: "", section: "divider" });
        previousWasDivider = true;
      }
      continue;
    }
    previousWasDivider = false;

    if (HEADING_REGEX.test(text) || (text.length < 35 && text.endsWith(":") && text.toUpperCase() === text)) {
      lines.push({
        lineNum: lineCounter++,
        text: text.replace(/:$/, ""),
        section: "heading",
      });
      continue;
    }

    if (
      lineCounter <= 3 &&
      (text.toLowerCase().includes(candidateName.toLowerCase()) ||
        (!text.includes("@") && text.length < 40 && text.toUpperCase() === text))
    ) {
      lines.push({ lineNum: lineCounter++, text, section: "header" });
      continue;
    }

    if (
      text.includes("@") ||
      text.includes("github.com") ||
      text.includes("linkedin.com") ||
      /\+?\d[\d\s\-]{8,}/.test(text)
    ) {
      lines.push({ lineNum: lineCounter++, text, section: "contact" });
      continue;
    }

    if (/(19|20)\d{2}\s*[-–]\s*(19|20\d{2}|Present|Current)/i.test(text) || (text.includes("|") && text.length < 90)) {
      lines.push({ lineNum: lineCounter++, text, section: "job-header" });
      continue;
    }

    const isBullet = /^[•\-\*–\+]\s+/.test(text) || /^\d+\.\s+/.test(text);
    const sectionType = isBullet ? "bullet" : "body";

    let matchingNote: ResumeLine["note"] = undefined;
    for (const iss of issues) {
      if (
        iss.evidence &&
        iss.evidence.length > 8 &&
        text.toLowerCase().includes(iss.evidence.toLowerCase().slice(0, 30))
      ) {
        matchingNote = {
          type: iss.severity === "critical" ? "critical" : iss.severity === "warning" ? "improve" : "good",
          label: iss.title,
          issueId: iss.id,
        };
        break;
      }
    }

    lines.push({
      lineNum: lineCounter++,
      text,
      section: sectionType,
      note: matchingNote,
    });
  }

  return lines;
}

function buildIssuesFromAnalysis(raw: any, checks28: any[] = [], bulletRewrites: any[] = []): ResumeIssue[] {
  if (raw.issues && Array.isArray(raw.issues) && raw.issues.length > 0) {
    return raw.issues.map((iss: any, idx: number) => ({
      id: iss.id || `issue-${idx + 1}`,
      severity: iss.severity || "warning",
      category: iss.category || "ATS AUDIT",
      title: iss.title || "Improvement Recommendation",
      whyItMatters: iss.whyItMatters || iss.impact || "Improves automated ATS parsing and recruiter clarity.",
      evidence: iss.evidence || "",
      suggestedFix: iss.suggestedFix || iss.fix || "Refine phrasing based on verified resume details.",
      applied: Boolean(iss.applied),
      validated: Boolean(iss.validated),
    }));
  }

  const generatedIssues: ResumeIssue[] = [];

  checks28
    .filter((c) => c.status === "FAIL")
    .forEach((c, idx) => {
      generatedIssues.push({
        id: `check-fail-${c.id || idx + 1}`,
        severity: "critical",
        category: c.category ? String(c.category).toUpperCase() : "ATS COMPLIANCE",
        title: c.name || c.title || "Critical ATS Formatting Rule",
        whyItMatters: c.whyItMatters || "Can cause automated text-layer loss in enterprise parsers.",
        evidence: c.evidence || c.location || "Parsed Document Stream",
        suggestedFix: c.recommendation || "Update section format to match standard ATS parsing rules.",
        applied: false,
      });
    });

  checks28
    .filter((c) => c.status === "WARN")
    .forEach((c, idx) => {
      generatedIssues.push({
        id: `check-warn-${c.id || idx + 1}`,
        severity: "warning",
        category: c.category ? String(c.category).toUpperCase() : "CONTENT QUALITY",
        title: c.name || c.title || "Optimization Opportunity",
        whyItMatters: c.whyItMatters || "Improves clarity during quick recruiter screening.",
        evidence: c.evidence || c.location || "Resume Content",
        suggestedFix: c.recommendation || "Refine bullet phrasing or highlight verified impact.",
        applied: false,
      });
    });

  if (Array.isArray(bulletRewrites)) {
    bulletRewrites.slice(0, 3).forEach((rewrite, idx) => {
      const origText = typeof rewrite === "string" ? rewrite : rewrite.original || rewrite.before || "";
      const fixText =
        typeof rewrite === "string"
          ? rewrite
          : rewrite.optimized || rewrite.improved || rewrite.after || "Add measurable outcome supported by your work.";
      generatedIssues.push({
        id: `bullet-rw-${idx + 1}`,
        severity: "warning",
        category: "QUANTIFIED IMPACT",
        title: "Strengthen Bullet Impact",
        whyItMatters: "Specific outcomes help reviewers evaluate impact without guessing.",
        evidence: origText,
        suggestedFix: fixText,
        applied: false,
      });
    });
  }

  return generatedIssues;
}

export default function ResumeReportPage() {
  const params = useParams();
  const router = useRouter();
  const analysisId = (params?.analysisId as string) || "sample";

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);
  const [issuesList, setIssuesList] = useState<ResumeIssue[]>([]);
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);

  // Progressive disclosure toggles (keep detailed breakdowns concise until expanded)
  const [showAllInsights, setShowAllInsights] = useState(false);
  const [showDetailedChecks, setShowDetailedChecks] = useState(false);
  const [showAllRecommendations, setShowAllRecommendations] = useState(false);
  const [expandedDetailSection, setExpandedDetailSection] = useState<string | null>("ats_compatibility");
  const [dismissedIssueIds, setDismissedIssueIds] = useState<Record<string, boolean>>({});

  // Signature Modals State
  const [isRecruiterSimOpen, setIsRecruiterSimOpen] = useState(false);
  const [isTailorToJdOpen, setIsTailorToJdOpen] = useState(false);
  const [isPassportOpen, setIsPassportOpen] = useState(false);
  const [isAtsChecksOpen, setIsAtsChecksOpen] = useState(false);
  const [isNeedsNumberOpen, setIsNeedsNumberOpen] = useState(false);
  const [activeBulletForNumber, setActiveBulletForNumber] = useState<string>("");
  const [activeIssueIdForNumber, setActiveIssueIdForNumber] = useState<string>("");

  function normalizeAnalysis(raw: any) {
    const rawScore = raw.overallScore ?? raw.atsScore ?? raw.score ?? raw.scores?.overall ?? 75;
    const atsScore = Math.round(Number(rawScore));

    const candidateName =
      raw.candidateName ||
      raw.candidate?.name ||
      raw.candidate?.full_name ||
      raw.parsedProfile?.name ||
      raw.name ||
      (raw.candidate && typeof raw.candidate === "string" ? raw.candidate : "Candidate");

    const targetRole =
      raw.targetRole ||
      raw.candidate?.targetRole ||
      raw.candidate?.current_title ||
      raw.candidate?.title ||
      raw.parsedProfile?.headline ||
      "Professional";

    const fileName = raw.fileName || raw.resumeFileName || raw.filename || "Uploaded_Resume.pdf";
    const rawText = raw.rawText || raw.text || raw.raw_text || "";

    const analyzedAt =
      raw.analyzedAt ||
      (raw.createdAt
        ? new Date(raw.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }));

    const recruiterVerdict =
      raw.recruiterVerdict ||
      (atsScore >= 80 ? "Strong Match" : atsScore >= 65 ? "Potential Match" : "Needs Improvement");

    const oneLineSummary =
      (typeof raw.oneLineSummary === "string" && raw.oneLineSummary) ||
      (typeof raw.summary === "string" && raw.summary) ||
      (raw.summary &&
        typeof raw.summary === "object" &&
        (raw.summary.optimized || raw.summary.original || raw.summary.shortSummary)) ||
      (typeof raw.executiveSummary === "string" && raw.executiveSummary) ||
      (raw.executiveSummary &&
        typeof raw.executiveSummary === "object" &&
        (raw.executiveSummary.shortSummary || raw.executiveSummary.summary)) ||
      (typeof raw.one_line_summary === "string" && raw.one_line_summary) ||
      `${candidateName}'s uploaded resume demonstrates parsed alignment for ${targetRole} across core deterministic ATS checks.`;

    const checks28 = raw.checks28 || raw.checks || raw.checks_28 || [];
    const extractedSkillsRaw = raw.extractedSkills || raw.skills_detected || raw.skills || [];
    const extractedSkills = Array.isArray(extractedSkillsRaw)
      ? extractedSkillsRaw.map((s: any) => (typeof s === "string" ? s : s?.name || s?.skill || String(s)))
      : [];
    const matchedSkills = Array.isArray(raw.matchedSkills)
      ? raw.matchedSkills.map((s: any) => (typeof s === "string" ? s : s?.name || String(s)))
      : [];
    const missingSkills = Array.isArray(raw.missingSkills)
      ? raw.missingSkills.map((s: any) => (typeof s === "string" ? s : s?.name || String(s)))
      : [];

    const rawBulletRewrites = raw.bulletRewrites || raw.bullet_improvements || raw.bulletTransformations || [];
    const bulletRewrites = Array.isArray(rawBulletRewrites)
      ? rawBulletRewrites.map((rw: any) => ({
          original: typeof rw === "string" ? rw : rw.original || rw.before || "",
          optimized:
            typeof rw === "string" ? rw : rw.optimized || rw.improved || rw.after || rw.original || "",
          reason:
            typeof rw === "object" && rw
              ? rw.reason || rw.explanation || "Action-Context-Result specificity"
              : "Action-Context-Result specificity",
        }))
      : [];

    const sb = raw.score_breakdown || raw.scoreBreakdown || raw.analysisPayload?.score_breakdown || {};

    const computePillarScore = (pillarTerms: string[], fallback: number): number => {
      const matchingChecks = checks28.filter((c: any) =>
        pillarTerms.some(
          (term) =>
            (c.pillar && String(c.pillar).toLowerCase().includes(term.toLowerCase())) ||
            (c.category && String(c.category).toLowerCase().includes(term.toLowerCase())) ||
            (c.name && String(c.name).toLowerCase().includes(term.toLowerCase()))
        )
      );
      if (matchingChecks.length > 0) {
        const earned = matchingChecks.reduce(
          (sum: number, c: any) =>
            sum +
            (Number(c.earned_points) ||
              (c.status === "PASS"
                ? Number(c.max_points) || 4
                : c.status === "WARN"
                ? (Number(c.max_points) || 4) * 0.6
                : 0)),
          0
        );
        const max = matchingChecks.reduce((sum: number, c: any) => sum + (Number(c.max_points) || 4), 0);
        if (max > 0) return Math.min(100, Math.max(0, Math.round((earned / max) * 100)));
      }
      return fallback;
    };

    const sectionPresenceChecks = [
      Boolean(candidateName && (rawText.includes("@") || raw.contact?.email || raw.parsedProfile?.email)),
      Boolean(raw.parsedProfile?.summary || raw.originalResume?.summary || /summary/i.test(rawText)),
      Boolean((raw.structured_experience?.length || 0) > 0 || /experience|employment/i.test(rawText)),
      Boolean((raw.structured_education?.length || 0) > 0 || /education|university|b\.?tech|b\.?s/i.test(rawText)),
      extractedSkills.length > 0,
    ];
    const completenessPct = Math.round(
      (sectionPresenceChecks.filter(Boolean).length / sectionPresenceChecks.length) * 100
    );

    const categories = [
      {
        id: "ats-compat",
        name: "ATS Compatibility",
        score: sb.readability ?? computePillarScore(["Parsability", "Formatting", "Layout"], Math.min(100, atsScore + 5)),
      },
      {
        id: "content",
        name: "Content Quality",
        score: sb.content ?? computePillarScore(["Readability & Action Verbs", "Action Verbs", "Content"], atsScore),
      },
      {
        id: "format",
        name: "Formatting",
        score: sb.format ?? computePillarScore(["Structure", "Section Completeness"], atsScore),
      },
      {
        id: "readability",
        name: "Readability & Impact",
        score: sb.impact ?? computePillarScore(["Quantification & Impact", "Readability", "Impact"], Math.max(40, atsScore - 8)),
      },
      {
        id: "completeness",
        name: "Section Completeness",
        score: sb.completeness ?? completenessPct,
      },
    ];

    const verificationReport =
      raw.verification_report || raw.verificationReport || raw.analysisPayload?.verification_report || null;
    const projectedAtsScore = raw.projectedATSScore || raw.projected_ats_score || Math.min(98, atsScore + 8);

    const explicitStrengths =
      raw.universalIntelligence?.atsReport?.keyStrengths || raw.keyStrengths || raw.strengths || [];
    const keyStrengths: string[] =
      Array.isArray(explicitStrengths) && explicitStrengths.length > 0
        ? explicitStrengths
        : checks28
            .filter((c: any) => c.status === "PASS")
            .slice(0, 5)
            .map((c: any) => c.title || c.name || "ATS requirement verified");

    const explicitFixes =
      raw.universalIntelligence?.atsReport?.highPriorityFixes || raw.highPriorityFixes || raw.fixes || [];
    const highPriorityFixes: string[] =
      Array.isArray(explicitFixes) && explicitFixes.length > 0
        ? explicitFixes
        : checks28
            .filter((c: any) => c.status === "FAIL" || c.status === "WARN" || c.status === "WARNING")
            .slice(0, 5)
            .map((c: any) => c.recommendation || c.whyItMatters || "Optimization opportunity detected");

    const recruiterSummary =
      raw.universalIntelligence?.recruiterAudit?.sixSecondScanSummary ||
      raw.recruiterSummary ||
      (atsScore >= 80
        ? "Clear role positioning, readable hierarchy, and accessible contact anchors on initial review."
        : "Initial readability would benefit from sharper outcome metrics and tighter section headings.");

    const sectionFeedback = [
      {
        id: "contact",
        name: "Contact & Header",
        status: candidateName && (rawText.includes("@") || raw.contact?.email) ? "Verified" : "Review",
        score: candidateName && rawText.includes("@") ? 100 : 70,
        evidence: candidateName ? `Extracted '${candidateName}' and header anchors.` : "Partially extracted.",
      },
      {
        id: "summary",
        name: "Summary",
        status: raw.parsedProfile?.summary || raw.originalResume?.summary || /summary/i.test(rawText) ? "Good" : "Missing",
        score: raw.parsedProfile?.summary || /summary/i.test(rawText) ? 90 : 50,
        evidence: raw.parsedProfile?.summary || "Summary block evaluated against target role positioning.",
      },
      {
        id: "experience",
        name: "Work Experience",
        status: (raw.structured_experience?.length || 0) > 0 || /experience/i.test(rawText) ? "Strong" : "Review",
        score: categories.find((c) => c.id === "readability")?.score ?? atsScore,
        evidence: `${raw.structured_experience?.length || 0} structured roles identified in stream.`,
      },
      {
        id: "education",
        name: "Education",
        status: (raw.structured_education?.length || 0) > 0 || /education/i.test(rawText) ? "Verified" : "Review",
        score: categories.find((c) => c.id === "format")?.score ?? atsScore,
        evidence: `${raw.structured_education?.length || 0} academic entries verified.`,
      },
      {
        id: "skills",
        name: "Skills & Tools",
        status: extractedSkills.length >= 6 ? "Strong" : "Expand",
        score: sb.keywords ?? Math.max(55, atsScore),
        evidence: `${extractedSkills.length} extracted entities verified cleanly.`,
      },
    ];

    return {
      analysisId: raw.analysisId || analysisId,
      fileName,
      candidateName,
      targetRole,
      analyzedAt,
      atsScore,
      projectedAtsScore,
      recruiterVerdict,
      oneLineSummary,
      categories,
      checks28,
      extractedSkills,
      matchedSkills,
      missingSkills,
      bulletRewrites,
      rawText,
      structured_experience: raw.structured_experience || raw.experience || [],
      structured_education: raw.structured_education || raw.education || [],
      parsedProfile: raw.parsedProfile || {},
      mode: raw.mode || (raw.job_description || raw.jobDescription ? "job_matched" : "general"),
      resumeLines: [] as ResumeLine[],
      issues: raw.issues || [],
      verificationReport,
      parsabilityConfidence:
        raw.parsabilityConfidence ||
        raw.parsability_confidence ||
        (raw.metadata?.word_count ? Math.min(100, Math.max(50, raw.metadata.word_count > 100 ? 95 : 75)) : atsScore),
      keyStrengths,
      highPriorityFixes,
      recruiterSummary,
      sectionFeedback,
      resumeProfile: raw.resumeProfile || raw.resume_profile || null,
      experienceMetrics: raw.experienceMetrics || raw.experience_metrics || raw.resume_profile?.experience_metrics || null,
      dimensionScores: raw.dimensionScores || raw.dimension_scores || null,
      jobMatchIntelligence: raw.jobMatchIntelligence || raw.job_match_intelligence || null,
      extractionQuality: raw.extractionQuality || raw.extraction_quality || raw.resume_profile?.extraction_metadata || null,
      extractionWarnings: raw.extractionWarnings || raw.extraction_warnings || raw.resume_profile?.validation_warnings || null,
      originalResumeStructured: raw.originalResumeStructured || null,
      optimizedResume: raw.optimizedResume || null,
      optimizationChanges: Array.isArray(raw.optimizationChanges) ? raw.optimizationChanges : [],
      optimizationValidation: raw.optimizationValidation || null,
      comparisonSummary: raw.comparisonSummary || null,
      detailedSections12: Array.isArray(raw.detailedSections12) ? raw.detailedSections12 : [],
      executiveAssessment: raw.executiveAssessment || null,
      originalFileUrl: raw.originalFileUrl || null,
      originalFileType: raw.originalFileType || null,
      versions: Array.isArray(raw.versions) ? raw.versions : [],
    };
  }

  useEffect(() => {
    async function loadReport() {
      setLoading(true);
      setError(null);

      if (!analysisId || analysisId === "undefined" || analysisId === "null") {
        if (typeof window !== "undefined") {
          const latest = localStorage.getItem("hirevix_analysis_latest");
          if (latest) {
            try {
              const parsed = JSON.parse(latest);
              if (parsed && (parsed.analysisId || parsed.overallScore)) {
                router.replace(`/resume/report/${parsed.analysisId || "sample"}`);
                return;
              }
            } catch {
              // continue
            }
          }
        }
        router.replace("/resume/analyze");
        return;
      }

      if (analysisId === "sample" || analysisId === "demo") {
        const normalized = normalizeAnalysis(DEMO_PREVIEW_DATA);
        const issues = buildIssuesFromAnalysis(DEMO_PREVIEW_DATA, normalized.checks28, normalized.bulletRewrites);
        normalized.resumeLines = parseRawTextToResumeLines(normalized.rawText, normalized.candidateName, issues);
        setData({ ...normalized });
        setIssuesList(issues);
        setLoading(false);
        return;
      }

      try {
        const inMemory = useResumeAIStore.getState().analysisResult;
        const cleanId = analysisId.replace(/^hirevix_analysis_/, "");
        if (
          inMemory &&
          (inMemory.analysisId === analysisId ||
            inMemory.analysisId === cleanId ||
            (inMemory as any).resumeId === analysisId ||
            String(inMemory.analysisId).includes(cleanId))
        ) {
          const normalized = normalizeAnalysis(inMemory);
          const issues = buildIssuesFromAnalysis(inMemory, normalized.checks28, normalized.bulletRewrites);
          normalized.resumeLines = parseRawTextToResumeLines(normalized.rawText, normalized.candidateName, issues);
          setData({ ...normalized });
          setIssuesList(issues);
          setLoading(false);
          return;
        }
      } catch (storeErr) {
        console.warn("[ResumeSummary] Store lookup note:", storeErr);
      }

      if (typeof window !== "undefined") {
        try {
          const cleanId = analysisId.replace(/^hirevix_analysis_/, "");
          const candidateKeys = [
            analysisId,
            cleanId,
            `hirevix_analysis_${cleanId}`,
            `hirevix_analysis_${analysisId}`,
            "hirevix_analysis_latest",
          ];

          for (const key of candidateKeys) {
            const raw = localStorage.getItem(key);
            if (!raw) continue;
            try {
              const parsed = JSON.parse(raw);
              if (
                parsed &&
                (parsed.analysisId === analysisId ||
                  parsed.analysisId === cleanId ||
                  parsed.resumeId === analysisId ||
                  (cleanId.length >= 6 && String(parsed.analysisId || "").includes(cleanId)))
              ) {
                const normalized = normalizeAnalysis(parsed);
                const issues = buildIssuesFromAnalysis(parsed, normalized.checks28, normalized.bulletRewrites);
                normalized.resumeLines = parseRawTextToResumeLines(normalized.rawText, normalized.candidateName, issues);
                setData(normalized);
                setIssuesList(issues);
                setLoading(false);
                return;
              }
            } catch {
              // ignore non-matching storage entry
            }
          }
        } catch (e) {
          console.warn("[ResumeSummary] Cache notice:", e);
        }
      }

      try {
        const res = await getAnalysisById(analysisId);
        if (res.success && res.data) {
          const normalized = normalizeAnalysis(res.data);
          const issues = buildIssuesFromAnalysis(res.data, normalized.checks28, normalized.bulletRewrites);
          normalized.resumeLines = parseRawTextToResumeLines(normalized.rawText, normalized.candidateName, issues);
          setData(normalized);
          setIssuesList(issues);
          setLoading(false);
          return;
        } else {
          setError(res.error || `Resume summary '${analysisId}' was not found.`);
        }
      } catch (err) {
        console.error("[ResumeSummary] Fetch error:", err);
        setError("Unable to load resume analysis right now. Please check your connection or retry.");
      }

      setLoading(false);
    }

    loadReport();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [analysisId, router]);

  // Convert normalized analysis into structured ResumeData once for Overview + Document Preview + Builder handoff
  const originalStructuredData = useMemo(() => {
    if (!data) return null;
    try {
      const converted = convertAnalysisResultToResumeData(data, data.rawText || "", false);
      if (data.candidateName && (!converted.personalInfo.fullName || converted.personalInfo.fullName === "Candidate")) {
        converted.personalInfo.fullName = data.candidateName;
      }
      if (data.targetRole && !converted.personalInfo.professionalTitle) {
        converted.personalInfo.professionalTitle = data.targetRole;
      }
      return converted;
    } catch {
      return null;
    }
  }, [data]);

  const structuredResumeData = useMemo(() => {
    if (!data) return null;
    try {
      const converted = convertAnalysisResultToResumeData(data, data.rawText || "", true);
      if (data.candidateName && (!converted.personalInfo.fullName || converted.personalInfo.fullName === "Candidate")) {
        converted.personalInfo.fullName = data.candidateName;
      }
      if (data.targetRole && !converted.personalInfo.professionalTitle) {
        converted.personalInfo.professionalTitle = data.targetRole;
      }
      if (data.oneLineSummary && !converted.summary) {
        converted.summary = data.oneLineSummary;
      }
      return converted;
    } catch {
      return null;
    }
  }, [data]);

  const categorizedSkills = useMemo(() => {
    if (!data?.extractedSkills) return null;
    return categorizeSkills(data.extractedSkills);
  }, [data?.extractedSkills]);

  const handleApplyFix = (issueId: string) => {
    const issue = issuesList.find((i) => i.id === issueId);
    if (
      issue &&
      (issue.category.toLowerCase().includes("impact") ||
        issue.title.toLowerCase().includes("quantify") ||
        issue.id.includes("bullet"))
    ) {
      setActiveBulletForNumber(issue.evidence);
      setActiveIssueIdForNumber(issue.id);
      setIsNeedsNumberOpen(true);
      return;
    }

    setIssuesList((prev) => prev.map((iss) => (iss.id === issueId ? { ...iss, applied: true } : iss)));
    const ptsToAdd = issue?.severity === "critical" ? 3 : 2;

    setData((prev: any) => {
      if (!prev) return prev;
      const targetFix = issue?.suggestedFix || "";
      const maxTarget = prev.projectedAtsScore || 98;
      const newScore = Math.min(maxTarget, prev.atsScore + ptsToAdd);
      return {
        ...prev,
        atsScore: newScore,
        resumeLines: prev.resumeLines.map((l: any) =>
          l.note?.issueId === issueId
            ? { ...l, text: `• ${targetFix}`, note: { type: "good", label: "Applied & validated" } }
            : l
        ),
      };
    });

    toast.success(`Applied improvement (+${ptsToAdd} pts ATS readiness).`);
  };

  const handleApplyValidatedBullet = (newBullet: string) => {
    setIssuesList((prev) =>
      prev.map((iss) =>
        iss.id === activeIssueIdForNumber
          ? { ...iss, suggestedFix: newBullet, applied: true, validated: true }
          : iss
      )
    );

    setData((prev: any) => {
      if (!prev) return prev;
      return {
        ...prev,
        atsScore: Math.min(100, prev.atsScore + 4),
        resumeLines: prev.resumeLines.map((l: any) =>
          l.note?.issueId === activeIssueIdForNumber
            ? { ...l, text: `• ${newBullet}`, note: { type: "good", label: "Validated with metric" } }
            : l
        ),
      };
    });

    setIsNeedsNumberOpen(false);
    toast.success("Updated bullet with your real metric (+4 pts ATS readiness).");
  };

  const handleApplyAllValidatedFixes = () => {
    const eligible = issuesList.filter(
      (iss) =>
        !iss.applied &&
        !dismissedIssueIds[iss.id] &&
        !iss.category.toLowerCase().includes("impact") &&
        !iss.title.toLowerCase().includes("quantify") &&
        !iss.id.includes("bullet")
    );
    if (eligible.length === 0) {
      toast("All safe non-metric recommendations are already applied or require your metric input.");
      return;
    }
    const ids = new Set(eligible.map((i) => i.id));
    setIssuesList((prev) => prev.map((iss) => (ids.has(iss.id) ? { ...iss, applied: true } : iss)));
    setData((prev: any) => {
      if (!prev) return prev;
      const gain = Math.min(12, eligible.length * 2);
      const maxTarget = prev.optimizationValidation?.optimized_ats_score || prev.projectedAtsScore || 98;
      return {
        ...prev,
        atsScore: Math.min(maxTarget, prev.atsScore + gain),
      };
    });
    toast.success(`Applied ${eligible.length} validated improvements cleanly.`);
  };

  const handleDismissIssue = (issueId: string) => {
    setDismissedIssueIds((prev) => ({ ...prev, [issueId]: true }));
    toast("Recommendation dismissed.");
  };

  const handleOpenInBuilder = () => {
    if (!data || !structuredResumeData) {
      router.push("/resume/builder");
      return;
    }

    try {
      const clone = JSON.parse(JSON.stringify(structuredResumeData));
      if (issuesList.length > 0) {
        const appliedIssues = issuesList.filter((i) => i.applied && i.suggestedFix);
        appliedIssues.forEach((iss) => {
          clone.experience?.forEach((exp: any) => {
            if (Array.isArray(exp.achievements)) {
              exp.achievements = exp.achievements.map((b: string) =>
                iss.evidence && b.toLowerCase().includes(iss.evidence.slice(0, 20).toLowerCase())
                  ? iss.suggestedFix
                  : b
              );
            }
          });
        });
      }

      const recommendedTpl = recommendTemplateForResume(clone);
      useTemplateEngineStore.getState().setResumeData(clone);
      useTemplateEngineStore.getState().setTemplateId(recommendedTpl);
      if (typeof window !== "undefined") {
        localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(clone));
        localStorage.setItem("hirevix_recommended_template", recommendedTpl);
        localStorage.setItem("hirevix_active_analysis_id", String(analysisId));
      }
      toast.success("Loaded Hirevix Optimized Resume into Resume Builder.");
      router.push(`/resume/builder?from=analysis&analysisId=${encodeURIComponent(analysisId)}&template=${encodeURIComponent(recommendedTpl)}`);
    } catch {
      router.push("/resume/builder");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col justify-between">
        <MarketingNavbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <Skeleton className="h-20 w-full rounded-2xl" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-6">
              <Skeleton className="h-56 w-full rounded-2xl" />
              <Skeleton className="h-48 w-full rounded-2xl" />
              <Skeleton className="h-48 w-full rounded-2xl" />
            </div>
            <div className="lg:col-span-5">
              <Skeleton className="h-[520px] w-full rounded-2xl" />
            </div>
          </div>
        </main>
        <HirevixFooter />
      </div>
    );
  }

  // Honest Error State
  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] text-[#28252D] flex flex-col justify-between">
        <MarketingNavbar />
        <main className="flex-1 max-w-xl mx-auto px-4 py-16 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#FDF2F2] border border-[#F5C6C6] text-[#B42318] flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="type-page-heading text-2xl sm:text-3xl text-[#28252D] m-0">
              Unable to Load Resume Summary
            </h1>
            <p className="type-body text-sm text-[#575163] m-0">
              {error || `Analysis record '${analysisId}' was not found or has expired.`}
            </p>
            <div className="type-tech-label text-xs text-[#7E778B] bg-white px-3 py-1.5 rounded-lg inline-block border border-[#E6E1EC]">
              ID: {analysisId}
            </div>
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link href="/resume/analyze" className="no-underline">
              <Button variant="primary">Re-upload &amp; Analyze</Button>
            </Link>
            <Button variant="secondary" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </div>
        </main>
        <HirevixFooter />
      </div>
    );
  }

  const actionableIssues = issuesList.filter((i) => i.severity !== "good");
  const passedChecksCount = data.checks28.filter((c: any) => c.status === "PASS").length;
  const totalChecksCount = data.checks28.length || 28;
  const expCount = structuredResumeData?.experience?.length || 0;
  const eduCount = structuredResumeData?.education?.length || 0;
  const latestExp = expCount > 0 ? structuredResumeData!.experience[0] : null;
  const latestEdu = eduCount > 0 ? structuredResumeData!.education[0] : null;

  const techStackList = [
    ...(categorizedSkills?.languages || []),
    ...(categorizedSkills?.frameworks || []),
    ...(categorizedSkills?.technical || []),
  ];
  const toolsList = categorizedSkills?.tools || [];
  const softSkillsList = categorizedSkills?.soft || [];

  const verdictBadgeClass =
    data.recruiterVerdict === "Strong Match"
      ? "bg-[#F3EEF8] text-[#5F4A8B] border-[#D9CEE6]"
      : data.recruiterVerdict === "Potential Match"
      ? "bg-[#FDF8EC] text-[#8A5A1E] border-[#E8D5B5]"
      : "bg-[#FDF2F2] text-[#B42318] border-[#F2CACA]";

  const ringSize = 78;
  const ringStroke = 5;
  const ringR = (ringSize - ringStroke) / 2;
  const ringCirc = 2 * Math.PI * ringR;
  const clampedScore = Math.max(0, Math.min(100, data.atsScore));
  const ringOffset = ringCirc - (clampedScore / 100) * ringCirc;
  const ringColor = clampedScore >= 80 ? "#5F4A8B" : clampedScore >= 65 ? "#B45309" : "#B42318";

  const visibleStrengths = showAllInsights ? data.keyStrengths : data.keyStrengths.slice(0, 4);
  const visibleImprovements = showAllInsights ? data.highPriorityFixes : data.highPriorityFixes.slice(0, 4);
  const visibleRecommendations = showAllRecommendations ? actionableIssues : actionableIssues.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#F9FAF9] text-[#28252D] font-sans flex flex-col justify-between selection:bg-[#E8DFF0] selection:text-[#5F4A8B]">
      <MarketingNavbar />

      {(analysisId === "sample" || analysisId === "demo") && (
        <div className="bg-[#F3F6F4] border-b border-[#E2E8E5] py-2 px-4 text-center text-xs text-[#575163] flex flex-wrap items-center justify-center gap-2">
          <span className="type-tech-label uppercase text-[10px] text-[#5F4A8B] font-semibold">
            Sample Summary
          </span>
          <span className="text-[#AEA7BA]" aria-hidden="true">&middot;</span>
          <span className="type-body">
            Illustrative report preview: upload a resume to inspect live extraction.
          </span>
          <Link href="/resume/analyze" className="type-button text-[#5F4A8B] hover:underline no-underline">
            Upload Resume &rarr;
          </Link>
        </div>
      )}

      {/* ── A. FLUSH EXECUTIVE RESUME HEADER BAR ── */}
      <header className="bg-white border-b border-[#E5EAE8]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-left">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#7E778B]">
              <span className="type-tech-label inline-flex items-center gap-1.5 text-[#5F4A8B] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                Analysis Complete
              </span>
              <span aria-hidden="true">&middot;</span>
              <span className="type-tech-label">Uploaded {data.analyzedAt}</span>
              <span aria-hidden="true">&middot;</span>
              <span className="type-tech-label">{passedChecksCount}/{totalChecksCount} checks verified</span>
            </div>

            <h1 className="type-page-heading text-xl sm:text-2xl lg:text-[26px] text-[#28252D] m-0 truncate tracking-[-0.02em]">
              {data.fileName}
            </h1>

            <p className="type-body text-xs sm:text-[13.5px] text-[#575163] m-0">
              <span className="font-medium text-[#28252D]">{data.candidateName}</span> &middot; {data.targetRole}
            </p>
          </div>

          {/* Sharp Architectural Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
            <Link
              href={`/resume/analyze/result/${analysisId}`}
              data-testid="summary-open-workspace-btn"
              className="type-button h-9 px-4 rounded-lg bg-[#5F4A8B] hover:bg-[#113A2E] text-white text-xs inline-flex items-center justify-center gap-1.5 no-underline transition-colors"
            >
              <Sliders className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Open Full Analysis Workspace</span>
            </Link>

            <button
              type="button"
              data-testid="summary-edit-resume-btn"
              onClick={handleOpenInBuilder}
              className="type-button h-9 px-3.5 rounded-lg bg-white hover:bg-[#F5F7F6] text-[#28252D] border border-[#D7DFDC] text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <FileEdit className="w-3.5 h-3.5 text-[#5F4A8B]" strokeWidth={1.75} />
              <span>View in Resume Builder</span>
            </button>

            <div className="grid grid-cols-2 sm:flex items-center gap-2">
              <button
                type="button"
                data-testid="summary-download-pdf-btn"
                onClick={() => window.print()}
                className="type-button h-9 px-3.5 rounded-lg bg-white hover:bg-[#F5F7F6] text-[#28252D] border border-[#D7DFDC] text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#575163]" strokeWidth={1.75} />
                <span>Download PDF</span>
              </button>

              <Link
                href="/resume/analyze"
                data-testid="summary-reanalyze-btn"
                className="type-button h-9 px-3.5 rounded-lg bg-white hover:bg-[#F5F7F6] text-[#28252D] border border-[#D7DFDC] text-xs inline-flex items-center justify-center gap-1.5 no-underline transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#575163]" strokeWidth={1.75} />
                <span>Re-analyze</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="flex-1 w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-28 lg:pb-16"
      >
        {/* ── ARCHITECTURAL WORKSPACE: UNIFIED DOCUMENT REPORT (LEFT) + DESK TRAY PREVIEW (RIGHT STICKY) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start text-left">
          {/* ── B. RESUME OVERVIEW (Top Block of Report Document) ── */}
          <div
            role="region"
            aria-label="Resume Overview"
            className="lg:col-span-7 lg:col-start-1 bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
          >
            <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              <div className="space-y-2.5 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#7E778B]">
                    Candidate Profile
                  </span>
                  <span className={cn("type-tech-label text-[10px] px-2 py-0.5 rounded border", verdictBadgeClass)}>
                    {data.recruiterVerdict}
                  </span>
                </div>

                <div>
                  <h2 className="type-section-heading text-xl text-[#28252D] m-0">
                    {data.candidateName}
                  </h2>
                  <p className="type-body text-xs sm:text-sm text-[#5F4A8B] font-medium m-0 mt-0.5">
                    {data.targetRole}
                  </p>
                </div>

                <p className="type-body text-[13.5px] text-[#575163] leading-[1.6] m-0">
                  {data.oneLineSummary}
                </p>
              </div>

              {/* Clean Architectural Score Gauge (No Inner Card Box) */}
              <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2 shrink-0 pt-1 sm:pl-6 sm:border-l sm:border-[#EFEBF5]">
                <div className="relative flex items-center justify-center shrink-0" style={{ width: ringSize, height: ringSize }}>
                  <svg width={ringSize} height={ringSize} className="-rotate-90">
                    <circle
                      cx={ringSize / 2}
                      cy={ringSize / 2}
                      r={ringR}
                      fill="none"
                      stroke="#E6ECE9"
                      strokeWidth={ringStroke}
                    />
                    <circle
                      cx={ringSize / 2}
                      cy={ringSize / 2}
                      r={ringR}
                      fill="none"
                      stroke={ringColor}
                      strokeWidth={ringStroke}
                      strokeDasharray={ringCirc}
                      strokeDashoffset={ringOffset}
                      strokeLinecap="round"
                      style={{ transition: "stroke-dashoffset 0.7s ease-out" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="type-dashboard-number text-2xl text-[#28252D] leading-none">
                      {clampedScore}
                    </span>
                    <span className="type-tech-label text-[9px] text-[#6B7B72] mt-0.5">/100</span>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="type-section-heading text-xs text-[#28252D]">ATS Score</div>
                  <button
                    type="button"
                    onClick={() => setIsAtsChecksOpen(true)}
                    className="type-button text-[11px] text-[#5F4A8B] hover:underline bg-transparent border-none p-0 cursor-pointer inline-flex items-center gap-1 mt-0.5"
                  >
                    <span>{passedChecksCount}/{totalChecksCount} checks</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* 4-Metric Actionable Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[#EFEBF5] divide-y sm:divide-y-0 sm:divide-x divide-[#EFEBF5] bg-[#FAFCFB]">
              <div className="px-4 sm:px-6 py-3">
                <span className="type-tech-label text-[10px] uppercase text-[#B91C1C] block">Critical Issues</span>
                <span className="type-dashboard-number text-lg text-[#28252D]">
                  {issuesList.filter((i) => i.severity === "critical" && !i.applied).length}
                </span>
              </div>
              <div className="px-4 sm:px-6 py-3">
                <span className="type-tech-label text-[10px] uppercase text-[#B45309] block">Warnings</span>
                <span className="type-dashboard-number text-lg text-[#28252D]">
                  {issuesList.filter((i) => i.severity === "warning" && !i.applied).length}
                </span>
              </div>
              <div className="px-4 sm:px-6 py-3">
                <span className="type-tech-label text-[10px] uppercase text-[#5F4A8B] block">Suggestions</span>
                <span className="type-dashboard-number text-lg text-[#28252D]">
                  {issuesList.filter((i) => i.severity === "good" && !i.applied).length}
                </span>
              </div>
              <div className="px-4 sm:px-6 py-3">
                <span className="type-tech-label text-[10px] uppercase text-[#0F766E] block">Checks Passed</span>
                <span className="type-dashboard-number text-lg text-[#5F4A8B]">
                  {passedChecksCount}/{totalChecksCount}
                </span>
              </div>
            </div>

            {/* Experience & Education Hairline Split Row (No Nested Card Boxes) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#EFEBF5] sm:divide-x sm:divide-[#EFEBF5] divide-y sm:divide-y-0">
              <div className="px-5 sm:px-7 py-4 space-y-1">
                <div className="flex items-center justify-between gap-2 text-[10.5px] text-[#7E778B]">
                  <span className="type-tech-label uppercase tracking-wider inline-flex items-center gap-1.5 text-[#5F4A8B]">
                    <Briefcase className="w-3.5 h-3.5" />
                    Experience Overview
                  </span>
                  <span className="type-tech-label">
                    {expCount > 0 ? `${expCount} role${expCount > 1 ? "s" : ""}` : "Extracted"}
                  </span>
                </div>
                {latestExp ? (
                  <div className="pt-0.5">
                    <div className="type-section-heading text-[13.5px] text-[#28252D] truncate">
                      {latestExp.position || "Experience Entry"}
                    </div>
                    <p className="type-body text-xs text-[#575163] m-0 truncate">
                      {[
                        latestExp.company,
                        [latestExp.startDate, latestExp.current ? "Present" : latestExp.endDate]
                          .filter(Boolean)
                          .join(" – "),
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                ) : (
                  <p className="type-body text-xs text-[#7E778B] m-0 pt-0.5">
                    Experience detected in text; open Studio to refine roles and dates.
                  </p>
                )}
              </div>

              <div className="px-5 sm:px-7 py-4 space-y-1">
                <div className="flex items-center justify-between gap-2 text-[10.5px] text-[#7E778B]">
                  <span className="type-tech-label uppercase tracking-wider inline-flex items-center gap-1.5 text-[#5F4A8B]">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Education Overview
                  </span>
                  <span className="type-tech-label">
                    {eduCount > 0 ? `${eduCount} credential` : "Parsed"}
                  </span>
                </div>
                {latestEdu ? (
                  <div className="pt-0.5">
                    <div className="type-section-heading text-[13.5px] text-[#28252D] truncate">
                      {latestEdu.degree || "Academic Credential"}
                    </div>
                    <p className="type-body text-xs text-[#575163] m-0 truncate">
                      {[
                        latestEdu.institution,
                        [latestEdu.startDate, latestEdu.endDate].filter(Boolean).join(" – "),
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                ) : (
                  <p className="type-body text-xs text-[#7E778B] m-0 pt-0.5">
                    Education evaluated from document stream; refine fields in Studio.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ── C. RESUME DOCUMENT (Unified Before/After Viewer — Sticky Studio Tray on Desktop) ── */}
          <aside className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-6 lg:sticky lg:top-20 space-y-3">
            {structuredResumeData && (
              <UploadedResumePreviewCard
                resumeData={originalStructuredData || structuredResumeData}
                optimizedData={structuredResumeData}
                targetRole={data.targetRole}
                rawText={data.rawText}
                fileName={data.fileName}
                originalFileUrl={data.originalFileUrl}
                originalFileType={data.originalFileType}
                optimizationChanges={data.optimizationChanges || []}
                comparisonSummary={data.comparisonSummary}
                optimizationValidation={data.optimizationValidation}
                onViewInBuilder={handleOpenInBuilder}
                onSelectIssue={(id) => {
                  setSelectedIssueId(id);
                  setShowAllRecommendations(true);
                }}
              />
            )}

            {/* Quiet Diagnostic Utility Bar */}
            <div className="bg-white rounded-xl border border-[#E2E8E5] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#7E778B]">
                Inspect Tools
              </span>
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsRecruiterSimOpen(true)}
                  className="type-button px-2.5 py-1 rounded-md hover:bg-[#F3F6F4] text-[11.5px] text-[#2F4238] bg-transparent border-none inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span>Recruiter Skim</span>
                </button>
                <span className="text-[#DCE3E0]" aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setIsTailorToJdOpen(true)}
                  className="type-button px-2.5 py-1 rounded-md hover:bg-[#F3F6F4] text-[11.5px] text-[#2F4238] bg-transparent border-none inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Target className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span>Match to JD</span>
                </button>
                <span className="text-[#DCE3E0]" aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setIsPassportOpen(true)}
                  className="type-button px-2.5 py-1 rounded-md hover:bg-[#F3F6F4] text-[11.5px] text-[#2F4238] bg-transparent border-none inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span>Passport</span>
                </button>
              </div>
            </div>
          </aside>

          {/* ── UNIFIED REPORT SHEETS (Left Column Stack: D -> E -> F -> G) ── */}
          <div className="lg:col-span-7 lg:col-start-1 space-y-6">
            {/* ── EXECUTIVE ASSESSMENT & FINAL RESUME READINESS DELTA ── */}
            <div
              role="region"
              aria-label="Executive Resume Assessment"
              className="bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
            >
              <div className="px-5 sm:px-7 py-4 border-b border-[#EFEBF5] flex flex-wrap items-center justify-between gap-2">
                <h2 className="type-section-heading text-base text-[#28252D] m-0">
                  Executive Resume Assessment &amp; Readiness
                </h2>
                <span className="type-tech-label text-[11px] text-[#5F4A8B]">
                  {data.executiveAssessment?.candidatePositioning || `${data.candidateName} · ${data.targetRole}`}
                </span>
              </div>
              <div className="p-5 sm:px-7 space-y-4">
                <p className="type-body text-[13px] text-[#28252D] leading-relaxed m-0">
                  {data.executiveAssessment?.overallAssessment || data.oneLineSummary}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-lg bg-[#FAF8F5] border border-[#E6E1EC] p-3">
                    <div className="type-tech-label text-[10px] uppercase text-[#7E778B]">Original ATS Score</div>
                    <div className="type-dashboard-number text-xl text-[#28252D]">
                      {typeof (data.optimizationValidation?.original_ats_score ?? data.atsScore) === "number"
                        ? `${Math.min(97, Math.round(data.optimizationValidation?.original_ats_score ?? data.atsScore))}%`
                        : "Unavailable"}
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#F3EEF8] border border-[#D9CEE6] p-3">
                    <div className="type-tech-label text-[10px] uppercase text-[#5F4A8B]">Optimized Score</div>
                    <div className="type-dashboard-number text-xl text-[#5F4A8B]">
                      {typeof (data.optimizationValidation?.optimized_ats_score ?? data.projectedAtsScore) === "number"
                        ? `${Math.min(97, Math.round(data.optimizationValidation?.optimized_ats_score ?? data.projectedAtsScore))}%`
                        : "Unavailable"}
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#FAF8F5] border border-[#E6E1EC] p-3">
                    <div className="type-tech-label text-[10px] uppercase text-[#7E778B]">Resolved Issues</div>
                    <div className="type-dashboard-number text-xl text-[#10B981]">
                      {data.optimizationValidation?.resolved_issues?.length ?? data.optimizationChanges?.length ?? 0}
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#FAF8F5] border border-[#E6E1EC] p-3">
                    <div className="type-tech-label text-[10px] uppercase text-[#7E778B]">Needs Verification</div>
                    <div className="type-dashboard-number text-xl text-[#D97706]">
                      {data.optimizationValidation?.unverified_fields?.length ?? 0}
                    </div>
                  </div>
                </div>
                {Array.isArray(data.detailedSections12) && data.detailedSections12.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#5F4A8B]">
                      12-Point Analytical Section Audit (Expandable)
                    </div>
                    <div className="divide-y divide-[#EFEBF5] rounded-lg border border-[#E6E1EC]">
                      {data.detailedSections12.map((sec: any) => {
                        const isOpen = expandedDetailSection === sec.id;
                        const hasReliableScore = typeof sec.score === "number" && !Number.isNaN(sec.score);
                        return (
                          <div key={sec.id} className="bg-white">
                            <button
                              type="button"
                              onClick={() => setExpandedDetailSection(isOpen ? null : sec.id)}
                              className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 bg-transparent border-none cursor-pointer text-left"
                            >
                              <span className="type-section-heading text-xs text-[#28252D]">{sec.name}</span>
                              <div className="flex items-center gap-2">
                                {hasReliableScore ? (
                                  <span className="type-dashboard-number text-xs text-[#5F4A8B]">{sec.score}%</span>
                                ) : (
                                  <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-[#FAF8F5] border border-[#E6E1EC] text-[#7E778B]">
                                    Unavailable
                                  </span>
                                )}
                                {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-[#7E778B]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#7E778B]" />}
                              </div>
                            </button>
                            {isOpen && (
                              <div className="px-3.5 pb-3 pt-1 text-xs text-[#575163] space-y-1.5 border-t border-[#F5F1F2] bg-[#FAF8F5]">
                                <p className="m-0">{sec.analysis}</p>
                                {sec.unavailable_reason && (
                                  <p className="m-0 text-[11px] text-[#92400E]">
                                    <strong className="text-[#28252D]">Status:</strong> {sec.unavailable_reason}
                                  </p>
                                )}
                                {Array.isArray(sec.problems) && sec.problems.length > 0 && (
                                  <p className="m-0 text-[11px] text-[#B45309]">
                                    <strong className="text-[#28252D]">Findings:</strong> {sec.problems.join(" · ")}
                                  </p>
                                )}
                                {sec.evidence && (
                                  <p className="m-0 text-[11px]">
                                    <strong className="text-[#28252D]">Evidence:</strong> {sec.evidence}
                                  </p>
                                )}
                                {Array.isArray(sec.recommendations) && sec.recommendations.length > 0 && (
                                  <p className="m-0 text-[11px] text-[#5F4A8B]">
                                    <strong>Action:</strong> {sec.recommendations[0]}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                {data.optimizationValidation?.disclaimer && (
                  <p className="type-tech-label text-[10.5px] text-[#7E778B] m-0">
                    {data.optimizationValidation.disclaimer}
                  </p>
                )}
              </div>
            </div>

            {/* ── D. KEY INSIGHTS (Clean Hairline Split — Zero Nested Colored Boxes) ── */}
            <div
              role="region"
              aria-label="Key Insights"
              className="bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
            >
              <div className="px-5 sm:px-7 py-4 border-b border-[#EFEBF5] flex items-center justify-between gap-2">
                <h2 className="type-section-heading text-base text-[#28252D] m-0">
                  Key Insights
                </h2>
                {(data.keyStrengths.length > 4 || data.highPriorityFixes.length > 4) && (
                  <button
                    type="button"
                    onClick={() => setShowAllInsights((v) => !v)}
                    className="type-button text-xs text-[#5F4A8B] hover:underline bg-transparent border-none p-0 cursor-pointer inline-flex items-center gap-1"
                  >
                    <span>{showAllInsights ? "Collapse" : "Show all"}</span>
                    {showAllInsights ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EFEBF5]">
                <div className="p-5 sm:px-7 sm:py-5 space-y-3">
                  <div className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#5F4A8B] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Strengths ({data.keyStrengths.length})</span>
                  </div>
                  <ul className="space-y-2.5 m-0 p-0 list-none">
                    {visibleStrengths.length > 0 ? (
                      visibleStrengths.map((str: string, i: number) => (
                        <li key={i} className="type-body text-[12.5px] text-[#2F4238] leading-[1.5] flex items-start gap-2.5">
                          <Check className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0 mt-1" />
                          <span>{str}</span>
                        </li>
                      ))
                    ) : (
                      <li className="type-body text-xs text-[#7E778B]">
                        Inspect deterministic checks below for passed structure criteria.
                      </li>
                    )}
                  </ul>
                </div>

                <div className="p-5 sm:px-7 sm:py-5 space-y-3">
                  <div className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#8A5A1E] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#D97706]" />
                    <span>Improvement Areas ({data.highPriorityFixes.length})</span>
                  </div>
                  <ul className="space-y-2.5 m-0 p-0 list-none">
                    {visibleImprovements.length > 0 ? (
                      visibleImprovements.map((fix: string, i: number) => (
                        <li key={i} className="type-body text-[12.5px] text-[#2F4238] leading-[1.5] flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] shrink-0 mt-1.5" />
                          <span>{fix}</span>
                        </li>
                      ))
                    ) : (
                      <li className="type-body text-xs text-[#5F4A8B]">
                        No major parser or formatting issues detected.
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* ── E. RESUME ANALYSIS (Restrained Precision Metrics + Collapsible Section Audit) ── */}
            <div
              role="region"
              aria-label="Resume Analysis"
              className="bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
            >
              <div className="px-5 sm:px-7 py-4 border-b border-[#EFEBF5] flex items-center justify-between gap-2">
                <h2 className="type-section-heading text-base text-[#28252D] m-0">
                  Resume Analysis
                </h2>
                <span className="type-tech-label text-[11px] text-[#7E778B]">
                  Deterministic Rubric
                </span>
              </div>

              <div className="p-5 sm:px-7 sm:py-5 divide-y divide-[#F2F5F3]">
                {data.categories.map((cat: any) => {
                  const pct = Math.max(0, Math.min(100, cat.score));
                  const barTone =
                    pct >= 85 ? "bg-[#5F4A8B]" : pct >= 70 ? "bg-[#2C7A5B]" : "bg-[#D97706]";
                  return (
                    <div key={cat.id} className="py-3 first:pt-0 last:pb-0 flex items-center gap-4">
                      <span className="type-body text-xs sm:text-[13px] text-[#1F2D26] font-medium w-36 sm:w-44 shrink-0">
                        {cat.name}
                      </span>
                      <div className="flex-1 h-1.5 rounded-full bg-[#EAEFED] overflow-hidden">
                        <div
                          className={cn("h-full rounded-full transition-all duration-500", barTone)}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="type-dashboard-number text-xs sm:text-[13px] text-[#28252D] w-12 text-right shrink-0">
                        {pct}
                        <span className="type-tech-label text-[10.5px] text-[#6B7B72]">%</span>
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="px-5 sm:px-7 py-3 bg-[#FAFBFB] border-t border-[#EFEBF5]">
                <button
                  type="button"
                  onClick={() => setShowDetailedChecks((v) => !v)}
                  className="type-button w-full flex items-center justify-between py-0.5 text-xs text-[#5F4A8B] bg-transparent border-none cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>
                      {showDetailedChecks
                        ? "Hide section completeness & rule breakdown"
                        : `Inspect section completeness & ${totalChecksCount} rules`}
                    </span>
                  </span>
                  {showDetailedChecks ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {showDetailedChecks && (
                  <div className="mt-3 pt-3 border-t border-[#E6ECE9] space-y-3">
                    <div className="divide-y divide-[#EFEBF5] bg-white rounded-lg border border-[#E2E8E5]">
                      {data.sectionFeedback.map((sec: any) => (
                        <div
                          key={sec.id}
                          className="px-3.5 py-2.5 flex items-start justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="type-section-heading text-xs text-[#28252D]">{sec.name}</div>
                            <p className="type-body text-[11px] text-[#7E778B] m-0 mt-0.5">
                              {sec.evidence}
                            </p>
                          </div>
                          <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-[#F3F6F4] text-[#5F4A8B] shrink-0">
                            {sec.status}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsAtsChecksOpen(true)}
                      className="type-button text-xs text-[#5F4A8B] hover:underline bg-transparent border-none p-0 cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>Open full 28-rule matrix modal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ── F. SKILLS OVERVIEW (Key-Value Architectural Taxonomy Rows) ── */}
            <div
              role="region"
              aria-label="Skills Overview"
              className="bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
            >
              <div className="px-5 sm:px-7 py-4 border-b border-[#EFEBF5] flex items-center justify-between gap-2">
                <h2 className="type-section-heading text-base text-[#28252D] m-0">
                  Skills Overview
                </h2>
                <span className="type-tech-label text-[11px] text-[#7E778B]">
                  {data.extractedSkills.length} extracted entities
                </span>
              </div>

              <div className="divide-y divide-[#F0F4F2]">
                <div className="px-5 sm:px-7 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start">
                  <span className="type-tech-label text-[11px] uppercase tracking-wider text-[#7E778B] sm:col-span-4 pt-1">
                    Technical Stack
                  </span>
                  <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                    {techStackList.length > 0 ? (
                      techStackList.slice(0, 14).map((s) => (
                        <span
                          key={s}
                          className="type-body text-xs px-2.5 py-1 rounded-md bg-[#F4F6F5] text-[#28252D]"
                        >
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="type-body text-xs text-[#7E778B]">No technical terms isolated.</span>
                    )}
                  </div>
                </div>

                <div className="px-5 sm:px-7 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start">
                  <span className="type-tech-label text-[11px] uppercase tracking-wider text-[#7E778B] sm:col-span-4 pt-1">
                    Tools &amp; Platforms
                  </span>
                  <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                    {toolsList.length > 0 ? (
                      toolsList.map((t) => (
                        <span
                          key={t}
                          className="type-body text-xs px-2.5 py-1 rounded-md bg-[#F4F6F5] text-[#28252D]"
                        >
                          {t}
                        </span>
                      ))
                    ) : (
                      <span className="type-body text-xs text-[#7E778B]">No standalone tools detected.</span>
                    )}
                  </div>
                </div>

                <div className="px-5 sm:px-7 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start">
                  <span className="type-tech-label text-[11px] uppercase tracking-wider text-[#7E778B] sm:col-span-4 pt-1">
                    Soft Skills
                  </span>
                  <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                    {softSkillsList.length > 0 ? (
                      softSkillsList.map((sk) => (
                        <span
                          key={sk}
                          className="type-body text-xs px-2.5 py-1 rounded-md bg-[#F4F6F5] text-[#28252D]"
                        >
                          {sk}
                        </span>
                      ))
                    ) : (
                      <span className="type-body text-xs text-[#7E778B]">
                        Demonstrate soft skills directly within achievement bullets rather than unverified tags.
                      </span>
                    )}
                  </div>
                </div>

                <div className="px-5 sm:px-7 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start">
                  <div className="sm:col-span-4 space-y-0.5 pt-0.5">
                    <span className="type-tech-label text-[11px] uppercase tracking-wider text-[#7E778B] block">
                      Relevant Keywords
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsTailorToJdOpen(true)}
                      className="type-button text-[11px] text-[#5F4A8B] hover:underline bg-transparent border-none p-0 cursor-pointer"
                    >
                      Match job &rarr;
                    </button>
                  </div>
                  <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                    {(data.matchedSkills?.length ? data.matchedSkills : data.extractedSkills.slice(0, 6)).map((kw: string) => (
                      <span
                        key={kw}
                        className="type-tech-label text-[11px] px-2.5 py-0.5 rounded-md bg-[#EBF4F0] text-[#5F4A8B]"
                      >
                        {kw}
                      </span>
                    ))}
                    {data.missingSkills?.slice(0, 3).map((gap: string) => (
                      <span
                        key={gap}
                        className="type-tech-label text-[11px] px-2.5 py-0.5 rounded-md bg-[#FBF4E6] text-[#8A5A1E]"
                        title="Not found in uploaded text"
                      >
                        + {gap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ── FREE RESUME INTELLIGENCE ENGINE TELEMETRY, 6-DIM ESTIMATES & EVIDENCE PANELS ── */}
            <ResumeIntelligencePanels
              analysisId={data.analysisId}
              rawText={data.rawText}
              extractionQuality={data.extractionQuality}
              extractionWarnings={data.extractionWarnings}
              dimensionScores={data.dimensionScores}
              skillsWithEvidence={data.resumeProfile?.skills || null}
              experienceMetrics={data.experienceMetrics}
              jobMatchIntelligence={data.jobMatchIntelligence}
              onOpenTailorJd={() => setIsTailorToJdOpen(true)}
            />

            {/* ── G. AI RECOMMENDATIONS (Clean Editorial Diff Feed — Zero Inner Box-in-Box) ── */}
            <div
              role="region"
              aria-label="AI Recommendations"
              className="bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
            >
              <div className="px-5 sm:px-7 py-4 border-b border-[#EFEBF5] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <h2 className="type-section-heading text-base text-[#28252D] m-0">
                    AI Recommendations
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="type-tech-label text-[11px] text-[#7E778B]">
                    {issuesList.filter((i) => i.applied).length}/{actionableIssues.length} applied
                  </span>
                  <button
                    type="button"
                    data-testid="apply-all-validated-btn"
                    onClick={handleApplyAllValidatedFixes}
                    className="type-button px-2.5 py-1 rounded-md bg-[#F3EEF8] hover:bg-[#E8DFF0] text-[11px] text-[#5F4A8B] border-none cursor-pointer"
                  >
                    Apply All Validated
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#EFEBF5]">
                {visibleRecommendations.filter((iss) => !dismissedIssueIds[iss.id]).length > 0 ? (
                  visibleRecommendations
                    .filter((iss) => !dismissedIssueIds[iss.id])
                    .map((iss) => (
                    <div
                      key={iss.id}
                      className={cn(
                        "p-5 sm:px-7 space-y-3 transition-colors",
                        selectedIssueId === iss.id && "bg-[#FAFDFB]"
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "type-tech-label text-[10px] px-2 py-0.5 rounded",
                              iss.severity === "critical"
                                ? "bg-[#FDF2F2] text-[#B42318]"
                                : "bg-[#FBF4E6] text-[#8A5A1E]"
                            )}
                          >
                            {iss.severity === "critical" ? "Priority" : "Suggested"}
                          </span>
                          <span className="type-section-heading text-[13.5px] text-[#28252D]">
                            {iss.title}
                          </span>
                        </div>
                        {iss.applied && (
                          <span className="type-tech-label text-[11px] text-[#5F4A8B] inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                            Applied
                          </span>
                        )}
                      </div>

                      <div className="space-y-2">
                        {iss.evidence && (
                          <div className="pl-3 border-l-2 border-[#D7DFDC] text-xs text-[#7E778B] leading-relaxed">
                            <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#6B7B72] mr-1.5">
                              Evidence:
                            </span>
                            {iss.evidence}
                          </div>
                        )}

                        <div className="pl-3 border-l-2 border-[#5F4A8B] text-[12.5px] text-[#28252D] leading-relaxed">
                          <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#5F4A8B] mr-1.5">
                            Recommendation:
                          </span>
                          {iss.suggestedFix}
                        </div>
                      </div>

                      {!iss.applied && (
                        <div className="flex flex-wrap items-center justify-end gap-2 pt-0.5">
                          {iss.category.toLowerCase().includes("impact") ||
                          iss.title.toLowerCase().includes("quantify") ||
                          iss.id.includes("bullet") ? (
                            <button
                              type="button"
                              onClick={() => {
                                setActiveBulletForNumber(iss.evidence);
                                setActiveIssueIdForNumber(iss.id);
                                setIsNeedsNumberOpen(true);
                              }}
                              className="type-button px-3 py-1.5 rounded-lg bg-[#F3F6F4] hover:bg-[#E7EEEC] text-xs text-[#5F4A8B] border-none cursor-pointer transition-colors"
                            >
                              Provide Real Metric
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleApplyFix(iss.id)}
                              className="type-button px-3 py-1.5 rounded-lg bg-[#F3F6F4] hover:bg-[#E7EEEC] text-xs text-[#5F4A8B] border-none cursor-pointer transition-colors"
                            >
                              Apply 1-Click Fix
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={handleOpenInBuilder}
                            className="type-button px-3 py-1.5 rounded-lg bg-[#5F4A8B] hover:bg-[#113A2E] text-white text-xs border-none cursor-pointer transition-colors"
                          >
                            Edit in Studio
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDismissIssue(iss.id)}
                            className="type-button px-2.5 py-1.5 rounded-lg bg-white border border-[#E6E1EC] text-[11px] text-[#7E778B] hover:text-[#28252D] cursor-pointer"
                          >
                            Dismiss
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center space-y-1">
                    <p className="type-section-heading text-sm text-[#28252D] m-0">
                      All Core Recommendations Addressed
                    </p>
                    <p className="type-body text-xs text-[#7E778B] m-0">
                      Your uploaded resume cleanly satisfies core ATS guidelines. Open Studio anytime to customize formatting.
                    </p>
                  </div>
                )}
              </div>

              {actionableIssues.length > 4 && (
                <div className="px-5 sm:px-7 py-3 bg-[#FAFBFB] border-t border-[#EFEBF5]">
                  <button
                    type="button"
                    onClick={() => setShowAllRecommendations((v) => !v)}
                    className="type-button text-xs text-[#5F4A8B] hover:underline bg-transparent border-none p-0 cursor-pointer inline-flex items-center gap-1"
                  >
                    <span>
                      {showAllRecommendations
                        ? "Collapse recommendations"
                        : `View all ${actionableIssues.length} recommendations`}
                    </span>
                    {showAllRecommendations ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Preserved Signature Modals */}
      <RecruiterSimulationModal
        isOpen={isRecruiterSimOpen}
        onClose={() => setIsRecruiterSimOpen(false)}
        candidateName={data.candidateName}
        targetRole={data.targetRole}
        atsScore={data.atsScore}
      />

      <TailorToJdModal
        isOpen={isTailorToJdOpen}
        onClose={() => setIsTailorToJdOpen(false)}
      />

      <ResumeHealthPassportModal
        isOpen={isPassportOpen}
        onClose={() => setIsPassportOpen(false)}
        candidateName={data.candidateName}
        targetRole={data.targetRole}
        atsScore={data.atsScore}
        careerReadiness={data.categories?.[0]?.score || data.atsScore || 75}
      />

      <AtsChecks28Modal
        isOpen={isAtsChecksOpen}
        onClose={() => setIsAtsChecksOpen(false)}
        checks={data.checks28}
      />

      <NeedsYourNumberModal
        isOpen={isNeedsNumberOpen}
        onClose={() => setIsNeedsNumberOpen(false)}
        originalBullet={activeBulletForNumber}
        onApplyValidatedBullet={handleApplyValidatedBullet}
      />

      <HirevixFooter />
    </div>
  );
}
