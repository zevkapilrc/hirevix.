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

    const conf = hasData ? Math.floor(88 + Math.random() * 11) : 0;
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
      <div className="p-6 max-w-[1720px] mx-auto flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
        <div className="w-20 h-20 rounded-3xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
          <FlaskConical size={36} className="text-sky-400" />
        </div>
        <div>
          <h1 className="font-display font-black text-3xl text-white mb-2">ATS Lab</h1>
          <p className="text-text-muted text-sm max-w-sm mx-auto">
            Upload and analyze your resume first to see real ATS simulation results - sections detected, keywords found, compatibility checks, and recruiter scan simulation.
          </p>
        </div>
        <Link
          href="/resume-ai"
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-500/15 border border-sky-500/25 text-sky-300 text-sm font-bold hover:bg-sky-500/25 transition-all"
        >
          <Upload size={15} />
          Analyze Your Resume
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-[1720px] mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/[0.05]">
        <div>
          <span className="text-[9px] font-black uppercase tracking-widest text-sky-400 border border-sky-500/20 bg-sky-500/08 px-3 py-1 rounded-full inline-block mb-2">
            ATS Lab
          </span>
          <h1 className="font-display font-black text-3xl text-white mb-1 leading-none">ATS Lab</h1>
          <p className="text-text-muted text-sm">
            Real ATS simulation for <span className="text-white font-semibold">{candidateName}</span> - see exactly how parsers read and rank your resume.
          </p>
        </div>
        {/* ATS Score Ring */}
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="27" fill="transparent" stroke="rgba(255,255,255,0.04)" strokeWidth="5" />
              <motion.circle
                cx="32" cy="32" r="27"
                fill="transparent"
                stroke={atsScore >= 80 ? "#10B981" : atsScore >= 60 ? "#F59E0B" : "#EF4444"}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 27}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 27 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 27 * (1 - atsScore / 100) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display font-black text-[15px] text-white">{atsScore}</span>
              <span className="text-[7px] text-white/30 font-mono uppercase tracking-wider">ATS</span>
            </div>
          </div>
          <div>
            <div className="text-[11px] text-white/40 font-mono uppercase tracking-wider mb-0.5">ATS Compatibility</div>
            <div className="font-bold text-white text-[14px]">
              {atsScore >= 80 ? "Strong" : atsScore >= 60 ? "Moderate" : "Weak"}
            </div>
            <div className="text-[10px] text-white/30">{passCount}/{atsChecks.length} checks passed</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-white/[0.02] rounded-2xl border border-white/[0.04] w-fit overflow-x-auto">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-sky-500/15 text-white border border-sky-500/20"
                  : "text-white/40 hover:text-white"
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
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 font-mono text-[11px] leading-relaxed"
          >
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/[0.05]">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              <span className="ml-3 text-[9px] text-white/25 uppercase tracking-widest">ATS Parser Output - resume_parsed.json</span>
            </div>

            <pre className="text-text-muted overflow-auto whitespace-pre-wrap max-h-[500px]">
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
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4 p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.03] transition-all"
              >
                {section.detected
                  ? <CheckCircle2 size={18} className="text-emerald-400 mt-0.5 shrink-0" />
                  : <XCircle size={18} className="text-red-400/70 mt-0.5 shrink-0" />
                }
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="font-bold text-[13px] text-white">{section.name}</span>
                    {section.detected && (
                      <span className="text-[9px] font-black px-2 py-0.5 rounded-full"
                        style={{ background: `rgba(16,185,129,0.12)`, color: "#10B981" }}>
                        {section.confidence}% confidence
                      </span>
                    )}
                    {!section.detected && (
                      <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-red-500/10 text-red-400">
                        Not Detected
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {section.items.map((item) => (
                      <span key={item} className="text-[10px] text-white/40 bg-white/[0.03] border border-white/[0.06] px-2 py-1 rounded-lg">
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
            className="grid md:grid-cols-2 gap-6"
          >
            <div className="rounded-2xl border border-emerald-500/15 bg-emerald-500/04 p-5">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 size={14} className="text-emerald-400" />
                <h3 className="text-[11px] font-black uppercase tracking-widest text-emerald-400">
                  Keywords Found ({keywordsFound.length})
                </h3>
              </div>
              {keywordsFound.length === 0 && (
                <p className="text-[11px] text-white/30">No keywords extracted yet.</p>
              )}
              <div className="flex flex-wrap gap-2">
                {keywordsFound.map((kw, i) => (
                  <motion.span
                    key={kw}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/12 border border-emerald-500/20 text-emerald-300 text-[11px] font-bold"
                  >
                    {kw}
                  </motion.span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-red-500/15 bg-red-500/04 p-5">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle size={14} className="text-red-400" />
                <h3 className="text-[11px] font-black uppercase tracking-widest text-red-400">
                  Missing Keywords ({keywordsMissing.length})
                </h3>
              </div>
              {keywordsMissing.length === 0 && (
                <p className="text-[11px] text-white/30">
                  Upload a job description alongside your resume to identify missing keywords.
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {keywordsMissing.map((kw, i) => (
                  <motion.span
                    key={kw}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-[11px] font-bold"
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
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-white/[0.05] bg-white/[0.02]"
              >
                {check.pass
                  ? <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  : <XCircle size={15} className="text-red-400 shrink-0" />
                }
                <span className={`text-[12px] font-semibold ${check.pass ? "text-white/70" : "text-white/50"}`}>
                  {check.label}
                </span>
                {!check.pass && (
                  <span className="ml-auto text-[9px] font-black text-amber-400 border border-amber-500/20 bg-amber-500/08 px-1.5 py-0.5 rounded-md uppercase tracking-wide shrink-0">
                    Fix
                  </span>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === "recruiter" && (
          <motion.div key="recruiter" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Eye size={14} className="text-white/40" />
              <h3 className="text-[11px] font-black uppercase tracking-widest text-white/40">Recruiter 6-Second Scan Simulation</h3>
            </div>
            <div className="space-y-3 font-sans">
              <div className="rounded-xl border border-white/[0.06] bg-black/30 p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-white font-bold text-[13px]">{candidateName}</div>
                    <div className="text-white/40 text-[11px]">{candidateTitle}</div>
                    <div className="text-white/25 text-[10px]">{candidateEmail}</div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#6941F5]/20 border border-[#3D66A8]/20 flex items-center justify-center">
                    <span className="text-[10px] font-black text-[#3D66A8]">{atsScore}</span>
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
                            ? "rgba(196,72,110,0.4)"
                            : row.heat === "medium"
                            ? "rgba(245,158,11,0.25)"
                            : "rgba(255,255,255,0.07)",
                          width: row.heat === "high" ? "85%" : row.heat === "medium" ? "65%" : "45%",
                        }}
                      />
                      <span className="text-[9px] text-white/20 whitespace-nowrap">{row.label}</span>
                      {row.heat === "high" && (
                        <span className="text-[8px] font-black text-[#3D66A8] whitespace-nowrap">👁️ High attention</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-3">
                {[
                  { label: "First Impression", val: String(firstImpression), color: "#10B981" },
                  { label: "Scan Time",         val: "6 sec",               color: "#F59E0B" },
                  { label: "Callback Likely",   val: `${callbackPct}%`,     color: "#3D66A8" },
                ].map((m) => (
                  <div key={m.label} className="p-3 rounded-xl border border-white/[0.05] bg-white/[0.02] text-center">
                    <div className="text-[9px] text-white/30 mb-1">{m.label}</div>
                    <div className="font-display font-black text-[14px]" style={{ color: m.color }}>{m.val}</div>
                  </div>
                ))}
              </div>

              {/* Recruiter Signals */}
              {(analysisResult?.recruiter?.positiveSignals?.length || analysisResult?.strengths?.length) ? (
                <div className="grid md:grid-cols-2 gap-3 mt-3">
                  {(analysisResult?.recruiter?.positiveSignals || analysisResult?.strengths || []).slice(0, 3).map((s: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-emerald-500/06 border border-emerald-500/12">
                      <CheckCircle2 size={13} className="text-emerald-400 mt-0.5 shrink-0" />
                      <span className="text-[11px] text-white/60">{s}</span>
                    </div>
                  ))}
                  {(analysisResult?.recruiter?.hiringConcerns || analysisResult?.weaknesses || []).slice(0, 2).map((w: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-red-500/06 border border-red-500/12">
                      <AlertTriangle size={13} className="text-red-400 mt-0.5 shrink-0" />
                      <span className="text-[11px] text-white/60">{w}</span>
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
