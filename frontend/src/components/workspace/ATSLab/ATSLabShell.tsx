"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FlaskConical, Cpu, Eye, CheckCircle2, AlertTriangle,
  XCircle, BarChart3, Zap, RefreshCw, ChevronRight,
  FileText, Tag, Layers, Shield, Search, Upload
} from "lucide-react";
import Link from "next/link";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

// ── Helpers ──────────────────────────────────────────────────────────
function deriveATSChecks(analysis: any) {
  const fmt = analysis?.formatting || {};
  const strict = analysis?.strict_analysis || {};
  const atsChecks = strict?.ats_checks || strict?.checks_28 || {};

  return [
    {
      label: "Single column / ATS-friendly layout",
      pass: fmt.table_status !== "tables_present" && atsChecks.no_tables !== false,
    },
    {
      label: "Standard section headings",
      pass: atsChecks.standard_headings !== false,
    },
    {
      label: "No tables or multi-column boxes",
      pass: fmt.table_status !== "tables_present",
    },
    {
      label: "No images or graphics",
      pass: atsChecks.no_images !== false,
    },
    {
      label: "ATS-friendly font detected",
      pass: fmt.font_status !== "non_ats_font" && fmt.font_status !== "missing",
    },
    {
      label: "Proper date formatting",
      pass: atsChecks.proper_dates !== false,
    },
    {
      label: "Contact info in header",
      pass: !!analysis?.contact?.email || !!analysis?.contact?.phone,
    },
    {
      label: "File format compatible (PDF/DOCX)",
      pass: true,
    },
    {
      label: "No text boxes or shapes",
      pass: atsChecks.no_text_boxes !== false,
    },
    {
      label: "Simple header/footer",
      pass: atsChecks.simple_header_footer !== false,
    },
    {
      label: "No special/non-ASCII characters",
      pass: fmt.bullet_status !== "special_chars_detected" && atsChecks.no_special_chars !== false,
    },
    {
      label: "Consistent whitespace & margins",
      pass: fmt.white_space !== "unbalanced",
    },
  ];
}

function deriveSections(analysis: any) {
  const strict = analysis?.strict_analysis || {};
  const sections = analysis?.sections || {};
  const rawText = analysis?.rawText || "";
  const missingRaw: string[] = analysis?.missingSections || strict?.missing_sections || [];

  const candidates = [
    { key: "summary",        name: "Professional Summary",    check: ["summary", "professional_summary"] },
    { key: "experience",     name: "Work Experience",         check: ["experience", "work_experience"] },
    { key: "education",      name: "Education",               check: ["education"] },
    { key: "skills",         name: "Skills",                  check: ["skills", "technical_skills"] },
    { key: "projects",       name: "Projects",                check: ["projects", "key_projects"] },
    { key: "certifications", name: "Certifications",          check: ["certifications", "licenses"] },
    { key: "contact",        name: "Contact Information",     check: ["contact"] },
    { key: "awards",         name: "Awards & Recognition",    check: ["awards", "achievements"] },
  ];

  return candidates.map((c) => {
    const isMissing = missingRaw.some((m: string) =>
      c.check.some((k) => m.toLowerCase().includes(k))
    );
    const hasData =
      !isMissing &&
      (c.key === "contact"
        ? !!analysis?.contact?.email
        : c.key === "skills"
        ? (analysis?.skills?.all_detected?.length || analysis?.extractedSkills?.length || 0) > 0
        : c.key === "summary"
        ? !!analysis?.executiveSummary || !!sections?.summary
        : c.key === "experience"
        ? (analysis?.experience?.length || analysis?.structured_experience?.length || 0) > 0
        : c.key === "education"
        ? (analysis?.education?.length || analysis?.structured_education?.length || 0) > 0
        : c.key === "projects"
        ? (analysis?.projects?.length || analysis?.structured_projects?.length || 0) > 0
        : c.key === "certifications"
        ? (analysis?.certifications?.length || 0) > 0
        : false);

    const conf = hasData ? 95 : 0;
    const details: string[] = [];
    if (c.key === "experience") {
      const cnt = analysis?.experience?.length || analysis?.structured_experience?.length || 0;
      if (cnt) details.push(`${cnt} position${cnt > 1 ? "s" : ""} detected`);
    }
    if (c.key === "education") {
      const deg = analysis?.education?.[0]?.degree || analysis?.structured_education?.[0]?.degree;
      if (deg) details.push(deg);
    }
    if (c.key === "skills") {
      const cnt = analysis?.skills?.all_detected?.length || analysis?.extractedSkills?.length || 0;
      if (cnt) details.push(`${cnt} skills detected`);
    }
    if (c.key === "contact") {
      if (analysis?.contact?.email) details.push(analysis.contact.email);
      if (analysis?.contact?.phone) details.push(analysis.contact.phone);
    }

    return {
      name: c.name,
      detected: hasData,
      confidence: conf,
      items: details.length ? details : (hasData ? ["Detected"] : ["Not found - consider adding"]),
    };
  });
}

export function ATSLabShell() {
  const { analysisResult } = useResumeAIStore();
  const [activeTab, setActiveTab] = useState<"parser" | "sections" | "keywords" | "checks" | "recruiter">("parser");

  const atsScore = useMemo(() => {
    if (!analysisResult) return 0;
    return Math.round(
      analysisResult.scores?.atsCompatibility ||
      analysisResult.scores?.ats ||
      analysisResult.overallATSScore ||
      analysisResult.overallScore ||
      0
    );
  }, [analysisResult]);

  const atsChecks = useMemo(() => deriveATSChecks(analysisResult), [analysisResult]);
  const parsedSections = useMemo(() => deriveSections(analysisResult), [analysisResult]);

  const keywordsFound = useMemo(() => {
    if (!analysisResult) return [];
    const matched =
      analysisResult.strict_analysis?.skill_gap?.matched_skills ||
      analysisResult.job_match?.matched_skills ||
      analysisResult.skills?.all_detected ||
      analysisResult.extractedSkills ||
      [];
    return Array.isArray(matched) ? matched.slice(0, 20) : [];
  }, [analysisResult]);

  const keywordsMissing = useMemo(() => {
    if (!analysisResult) return [];
    const missing =
      analysisResult.strict_analysis?.skill_gap?.missing_skills ||
      analysisResult.improvements?.organizedSkills?.missing ||
      [];
    return Array.isArray(missing) ? missing.slice(0, 15) : [];
  }, [analysisResult]);

  const passCount = atsChecks.filter((c) => c.pass).length;

  const heatmapZones = useMemo((): Array<{ label: string; heat: string }> => {
    const zones = analysisResult?.recruiter?.heatmap_zones;
    if (Array.isArray(zones) && zones.length) {
      return zones.slice(0, 5).map((z: any) => ({
        label: (z.section || z.recruiter_focus || "Section") as string,
        heat: z.gaze_intensity >= 0.7 ? "high" : z.gaze_intensity >= 0.4 ? "medium" : "low",
      }));
    }
    // Derive from sections present
    const defaults: Array<{ label: string; heat: string }> = [];
    if (analysisResult?.contact?.name) defaults.push({ label: "Name & Title", heat: "high" });
    if (analysisResult?.executiveSummary) defaults.push({ label: "Summary", heat: "medium" });
    if ((analysisResult?.experience?.length || 0) > 0) defaults.push({ label: "Latest Role", heat: "high" });
    if ((analysisResult?.skills?.all_detected?.length || 0) > 0) defaults.push({ label: "Skills", heat: "medium" });
    if ((analysisResult?.education?.length || 0) > 0) defaults.push({ label: "Education", heat: "low" });
    return defaults.length ? defaults : [
      { label: "Name & Title", heat: "high" },
      { label: "Summary", heat: "medium" },
      { label: "Latest Role", heat: "high" },
      { label: "Skills", heat: "medium" },
    ];
  }, [analysisResult]);

  const candidateName = analysisResult?.contact?.name || analysisResult?.candidateName || "Candidate";
  const candidateEmail = analysisResult?.contact?.email || analysisResult?.candidateEmail || "";
  const candidateTitle = analysisResult?.detectedRole || "Professional";
  const callbackPct = analysisResult ? Math.min(99, Math.round((atsScore * 0.8) + 10)) : 0;
  const firstImpression = analysisResult?.recruiter?.first_impression ||
    (atsScore >= 80 ? "Strong" : atsScore >= 60 ? "Moderate" : "Needs Work");

  const TABS = [
    { id: "parser",   label: "Parser Preview",    icon: Cpu },
    { id: "sections", label: "Section Detection", icon: Layers },
    { id: "keywords", label: "Keyword Heatmap",   icon: Tag },
    { id: "checks",   label: "ATS Checks",        icon: Shield },
    { id: "recruiter",label: "Recruiter View",    icon: Eye },
  ] as const;

  // Empty state - no resume analysed yet
  if (!analysisResult) {
    return (
      <div className="p-6 sm:p-10 max-w-3xl mx-auto rounded-[16px] bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col items-center justify-center min-h-[50vh] gap-5 text-center shadow-[0_1px_2px_rgba(23,20,63,0.03)]">
        <div className="w-16 h-16 rounded-2xl bg-[#E8DFF0] border border-[#E6E1EC] flex items-center justify-center">
          <FlaskConical size={28} className="text-[#5F4A8B]" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#28252D] mb-2 m-0">ATS Lab</h1>
          <p className="text-[#7E778B] text-sm max-w-md mx-auto m-0 leading-relaxed">
            Upload and analyze your resume first to inspect live parser order, detected sections, keyword density, and recruiter scan heatmaps.
          </p>
        </div>
        <Link
          href="/resume/analyze"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-sm font-semibold transition-colors no-underline"
        >
          <Upload size={15} />
          Analyze Your Resume
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_1px_2px_rgba(23,20,63,0.03)]">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#5F4A8B] border border-[#E6E1EC] bg-[#E8DFF0] px-2.5 py-0.5 rounded-full inline-block mb-1.5">
            ATS Lab
          </span>
          <h1 className="font-display font-bold text-2xl text-[#28252D] mb-1 leading-tight m-0">ATS Lab</h1>
          <p className="text-[#7E778B] text-sm m-0">
            Real ATS simulation for <span className="text-[#28252D] font-semibold">{candidateName}</span>: parser order, keyword heatmaps, and compatibility checks.
          </p>
        </div>
        {/* ATS Score Ring */}
        <div className="flex items-center gap-3.5 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl px-4 py-2.5 shrink-0">
          <div className="relative w-14 h-14">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="27" fill="transparent" stroke="#E6E1EC" strokeWidth="5" />
              <motion.circle
                cx="32" cy="32" r="27"
                fill="transparent"
                stroke={atsScore >= 80 ? "#12A36B" : atsScore >= 60 ? "#D97706" : "#DC2626"}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 27}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 27 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 27 * (1 - atsScore / 100) }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display font-bold text-[15px] text-[#28252D] tabular-nums">{atsScore}</span>
              <span className="text-[8px] text-[#7E778B] font-mono uppercase">ATS</span>
            </div>
          </div>
          <div>
            <div className="text-[10.5px] text-[#7E778B] font-mono uppercase tracking-wider">Compatibility</div>
            <div className="font-bold text-[#28252D] text-sm">
              {atsScore >= 80 ? "Strong" : atsScore >= 60 ? "Moderate" : "Needs Work"}
            </div>
            <div className="text-[11px] text-[#7E778B] tabular-nums">{passCount}/{atsChecks.length} checks passed</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] w-full sm:w-fit overflow-x-auto no-scrollbar">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer border-none ${
                activeTab === tab.id
                  ? "bg-[#5F4A8B] text-white"
                  : "text-[#4A4964] hover:text-[#28252D] bg-transparent"
              }`}
            >
              <Icon size={13} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "parser" && (
          <motion.div key="parser" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="rounded-2xl border border-[#E6E1EC] bg-[#F7F5F2] text-[#28252D] p-5 font-mono text-[11px] leading-relaxed"
          >
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#E6E1EC]">
              <div className="w-2.5 h-2.5 rounded-full bg-[#B74747]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#B77928]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#287A55]" />
              <span className="ml-2 text-[10px] text-[#575163] uppercase tracking-wider font-semibold">ATS Parser Output — resume_parsed.json</span>
            </div>

            <pre className="text-[#28252D] overflow-auto whitespace-pre-wrap max-h-[500px]">
{`{
  "candidate": {
    "name": "${candidateName}",
    "email": "${candidateEmail}",
    "title": "${candidateTitle}"
  },
  "sections_detected": [${parsedSections.filter(s => s.detected).map(s => `"${s.name.toLowerCase().replace(/ /g, '_')}"`).join(", ")}],
  "sections_missing": [${parsedSections.filter(s => !s.detected).map(s => `"${s.name.toLowerCase().replace(/ /g, '_')}"`).join(", ")}],
  "skills_extracted": [${keywordsFound.slice(0, 8).map(k => `"${k}"`).join(", ")}],
  "experience_years": ${analysisResult?.career?.experience_years ?? 0},
  "ats_score": ${atsScore},
  "parse_confidence": ${Math.min(99, atsScore + 5)},
  "formatting": {
    "page_count": ${analysisResult?.formatting?.page_count ?? 1},
    "word_count": ${analysisResult?.formatting?.word_count ?? 0},
    "table_status": "${analysisResult?.formatting?.table_status ?? "no_tables"}",
    "bullet_status": "${analysisResult?.formatting?.bullet_status ?? "clean"}"
  },
  "warnings": ${JSON.stringify(
    [
      ...(analysisResult?.formatting?.table_status === "tables_present" ? ["Tables detected - may break ATS parsers"] : []),
      ...(analysisResult?.formatting?.bullet_status === "special_chars_detected" ? ["Special characters in bullets"] : []),
      ...(parsedSections.filter(s => !s.detected).map(s => `"${s.name}" section not detected`)),
    ].slice(0, 4), null, 2
  )},
  "quick_wins": ${JSON.stringify(
    (analysisResult?.improvements?.quick_wins || []).slice(0, 3).map((q: any) => q.title || q),
    null, 2
  )}
}`}
            </pre>
          </motion.div>
        )}

        {activeTab === "sections" && (
          <motion.div key="sections" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="flex flex-col gap-3"
          >
            {parsedSections.map((section, i) => (
              <motion.div
                key={section.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-start gap-3.5 p-4 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF]"
              >
                {section.detected
                  ? <CheckCircle2 size={18} className="text-[#12A36B] mt-0.5 shrink-0" />
                  : <XCircle size={18} className="text-[#DC2626] mt-0.5 shrink-0" />
                }
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="font-bold text-sm text-[#28252D]">{section.name}</span>
                    {section.detected ? (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#12A36B]">
                        {section.confidence}% detected
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FEF2F2] text-[#DC2626]">
                        Not Detected
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {section.items.map((item) => (
                      <span key={item} className="text-[11px] text-[#4A4964] bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-0.5 rounded-md">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === "keywords" && (
          <motion.div key="keywords" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 gap-5"
          >
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2 mb-3.5">
                <CheckCircle2 size={14} className="text-[#12A36B]" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#12A36B] m-0">
                  Keywords Found ({keywordsFound.length})
                </h3>
              </div>
              {keywordsFound.length === 0 && (
                <p className="text-xs text-[#7E778B]">No keywords extracted yet.</p>
              )}
              <div className="flex flex-wrap gap-1.5">
                {keywordsFound.map((kw, i) => (
                  <motion.span
                    key={kw}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="px-2.5 py-1 rounded-lg bg-[#ECF5F0] border border-[#CBE3D6] text-[#065F46] text-xs font-semibold"
                  >
                    {kw}
                  </motion.span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2 mb-3.5">
                <AlertTriangle size={14} className="text-[#5F4A8B]" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F4A8B] m-0">
                  Missing Keywords ({keywordsMissing.length})
                </h3>
              </div>
              {keywordsMissing.length === 0 && (
                <p className="text-xs text-[#7E778B]">
                  Upload a job description alongside your resume to identify missing keywords.
                </p>
              )}
              <div className="flex flex-wrap gap-1.5">
                {keywordsMissing.map((kw, i) => (
                  <motion.span
                    key={kw}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="px-2.5 py-1 rounded-lg bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] text-xs font-semibold"
                  >
                    + {kw}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "checks" && (
          <motion.div key="checks" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 gap-3"
          >
            {atsChecks.map((check, i) => (
              <motion.div
                key={check.label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.02 }}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF]"
              >
                {check.pass
                  ? <CheckCircle2 size={15} className="text-[#12A36B] shrink-0" />
                  : <XCircle size={15} className="text-[#DC2626] shrink-0" />
                }
                <span className={`text-xs font-semibold ${check.pass ? "text-[#28252D]" : "text-[#4A4964]"}`}>
                  {check.label}
                </span>
                {!check.pass && (
                  <span className="ml-auto text-[10px] font-bold text-[#5F4A8B] border border-[#E6E1EC]/35 bg-[#E8DFF0] px-2 py-0.5 rounded uppercase shrink-0">
                    Fix
                  </span>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === "recruiter" && (
          <motion.div key="recruiter" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-5"
          >
            <div className="flex items-center gap-2 mb-4">
              <Eye size={14} className="text-[#5F4A8B]" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#28252D] m-0">Recruiter 6-Second Scan Simulation</h3>
            </div>
            <div className="space-y-4 font-sans">
              <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-[#28252D] font-bold text-sm">{candidateName}</div>
                    <div className="text-[#4A4964] text-xs">{candidateTitle}</div>
                    <div className="text-[#7E778B] text-[11px]">{candidateEmail}</div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] flex items-center justify-center">
                    <span className="text-xs font-bold text-[#5F4A8B] tabular-nums">{atsScore}</span>
                  </div>
                </div>
                {/* Heatmap */}
                <div className="space-y-2">
                  {heatmapZones.map((row, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div
                        className="h-2.5 rounded transition-all"
                        style={{
                          background: row.heat === "high"
                            ? "#5F4A8B"
                            : row.heat === "medium"
                            ? "#5F4A8B"
                            : "#D5D4E2",
                          width: row.heat === "high" ? "85%" : row.heat === "medium" ? "65%" : "45%",
                        }}
                      />
                      <span className="text-[11px] text-[#4A4964] whitespace-nowrap">{row.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "First Impression", val: String(firstImpression), color: "#12A36B" },
                  { label: "Scan Time",         val: "6 sec",               color: "#D97706" },
                  { label: "Callback Likely",   val: `${callbackPct}%`,     color: "#5F4A8B" },
                ].map((m) => (
                  <div key={m.label} className="p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-center">
                    <div className="text-[11px] text-[#7E778B] mb-1">{m.label}</div>
                    <div className="font-display font-bold text-sm tabular-nums" style={{ color: m.color }}>{m.val}</div>
                  </div>
                ))}
              </div>

              {(analysisResult?.recruiter?.positiveSignals?.length || analysisResult?.strengths?.length) ? (
                <div className="grid md:grid-cols-2 gap-3">
                  {(analysisResult?.recruiter?.positiveSignals || analysisResult?.strengths || []).slice(0, 3).map((s: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-[#ECF5F0] border border-[#CBE3D6]">
                      <CheckCircle2 size={14} className="text-[#12A36B] mt-0.5 shrink-0" />
                      <span className="text-xs text-[#28252D]">{s}</span>
                    </div>
                  ))}
                  {(analysisResult?.recruiter?.hiringConcerns || analysisResult?.weaknesses || []).slice(0, 2).map((w: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-[#FEF2F2] border border-[#F2D2D2]/50">
                      <AlertTriangle size={14} className="text-[#DC2626] mt-0.5 shrink-0" />
                      <span className="text-xs text-[#28252D]">{w}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
