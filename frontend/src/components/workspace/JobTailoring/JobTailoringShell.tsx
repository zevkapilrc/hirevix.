"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitCompare,
  Clipboard,
  Zap,
  CheckCircle2,
  AlertTriangle,
  FileText,
  ArrowRight,
  Download,
  Sparkles,
  RefreshCw,
  Target,
  Check,
  Shield,
  Briefcase,
  Layers,
  ChevronRight,
  ExternalLink,
  Plus,
  Save,
  Clock,
  History,
  X,
  Sliders,
  CheckSquare,
  Square,
  Info,
  BrainCircuit,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { DirectionalConnector } from "@/src/components/storytelling/DirectionalConnector";

import { useResume } from "@/src/context/ResumeContext";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  tailoringService,
  TailorResponse,
  TailorVersionStrategy,
  SampleJD,
  TailoringSessionSummary,
} from "@/src/lib/services/tailoringService";
import { applicationsService } from "@/src/lib/services/applicationsService";

type VersionMode = "safe" | "balanced" | "aggressive";

export function JobTailoringShell() {
  const router = useRouter();
  const { resumeData } = useResume();
  const { resumeData: templateResumeData, updateSummary, updateExperience } = useTemplateEngineStore();

  const [company, setCompany] = useState("Target Tech Corp");
  const [role, setRole] = useState("Senior Software Engineer");
  const [jd, setJd] = useState("");
  const [samples, setSamples] = useState<SampleJD[]>([]);
  const [sessions, setSessions] = useState<TailoringSessionSummary[]>([]);

  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<TailorResponse | null>(null);
  const [activeVersion, setActiveVersion] = useState<VersionMode>("balanced");
  const [acceptedBullets, setAcceptedBullets] = useState<Record<number, boolean>>({});
  const [exportingToBuilder, setExportingToBuilder] = useState(false);
  const [savingDistinctResume, setSavingDistinctResume] = useState(false);
  const [savingToTracker, setSavingToTracker] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // Load sample JDs & past sessions on mount
  useEffect(() => {
    tailoringService.getSampleJDs().then((list) => {
      setSamples(list);
      if (list.length > 0 && !jd) {
        setJd(list[0].jd);
        setCompany(list[0].company);
        setRole(list[0].role);
      }
    }).catch(() => {});

    tailoringService.listSessions().then((sList) => {
      setSessions(sList);
    }).catch(() => {});
  }, []);

  const handleSelectSample = (s: SampleJD) => {
    setCompany(s.company);
    setRole(s.role);
    setJd(s.jd);
  };

  const handleRecoverSession = async (sId: number) => {
    try {
      const sess = await tailoringService.getSession(sId);
      setCompany(sess.company);
      setRole(sess.role);
      setJd(sess.job_description);
      if (sess.versions_data) {
        setResult({
          company: sess.company,
          role: sess.role,
          baseline_ats: Math.round(sess.baseline_match_score || 65),
          found_keywords: [],
          missing_keywords: [],
          critical_skills: [],
          versions: sess.versions_data,
          role_alignment_notes: "Loaded from previous saved tailoring session.",
          recommendations: ["Recovered saved session."],
          parsed_requirements: sess.parsed_requirements || [],
          rubric: sess.rubric_breakdown,
          session_id: sess.id,
        });
        toast.success(`Recovered tailoring session for ${sess.company}`);
        setShowHistory(false);
      }
    } catch {
      toast.error("Could not load session data.");
    }
  };

  const handleAnalyze = async () => {
    if (!jd.trim() || jd.trim().length < 20) {
      toast.error("Please provide a more detailed job description (minimum 20 characters).");
      return;
    }

    setAnalyzing(true);
    try {
      const activeData = templateResumeData || resumeData;
      const res = await tailoringService.tailorResume({
        job_description: jd,
        company,
        role,
        resume_data: activeData,
        save_as_version: true,
      });

      setResult(res);
      // Initialize all bullet acceptances to true
      const initialAccepted: Record<number, boolean> = {};
      const st = res.versions[activeVersion];
      if (st?.bullet_changes) {
        st.bullet_changes.forEach((_, idx) => {
          initialAccepted[idx] = true;
        });
      }
      setAcceptedBullets(initialAccepted);

      // Refresh sessions list
      tailoringService.listSessions().then(setSessions).catch(() => {});
      toast.success("Job description parsed and 3 tailored strategies generated!");
    } catch (err: any) {
      toast.error(err.message || "Failed to analyze and tailor resume.");
    } finally {
      setAnalyzing(false);
    }
  };

  const toggleBulletAcceptance = (idx: number) => {
    setAcceptedBullets((prev) => ({
      ...prev,
      [idx]: prev[idx] === false ? true : false,
    }));
  };

  const handleSaveAsDistinctResume = async () => {
    if (!result) return;
    setSavingDistinctResume(true);
    try {
      const currentStrategy = result.versions[activeVersion];
      const approvedBullets = currentStrategy.bullet_changes
        .filter((_, idx) => acceptedBullets[idx] !== false)
        .map((b) => b.tailored);

      const res = await tailoringService.saveSession({
        company: result.company || company,
        role: result.role || role,
        job_description: jd,
        baseline_match_score: result.rubric?.overall_score || result.baseline_ats,
        rubric_breakdown: result.rubric,
        parsed_requirements: result.parsed_requirements,
        approved_strategy: activeVersion,
        approved_content: {
          summary: currentStrategy.tailored_summary,
          bullets: approvedBullets,
        },
        save_as_distinct_resume: true,
      });

      toast.success("Saved tailored resume as a distinct document! Master resume preserved.");
      tailoringService.listSessions().then(setSessions).catch(() => {});
    } catch (err: any) {
      toast.error(err.message || "Failed to save distinct resume.");
    } finally {
      setSavingDistinctResume(false);
    }
  };

  const handleApplyToBuilder = () => {
    if (!result) return;
    setExportingToBuilder(true);
    try {
      const currentStrategy = result.versions[activeVersion];
      if (currentStrategy?.tailored_summary) {
        updateSummary(currentStrategy.tailored_summary);
      }

      const approvedBullets = currentStrategy.bullet_changes
        .filter((_, idx) => acceptedBullets[idx] !== false)
        .map((b) => b.tailored);

      if (approvedBullets.length && templateResumeData.experience?.length) {
        const expCopy = [...templateResumeData.experience];
        expCopy[0] = {
          ...expCopy[0],
          achievements: approvedBullets,
        };
        updateExperience(expCopy);
      }

      toast.success(`Applied ${currentStrategy.label} tailored resume to Builder! Redirecting...`);
      setTimeout(() => {
        router.push("/resume/builder");
      }, 700);
    } catch {
      toast.error("Failed to push changes to resume builder.");
    } finally {
      setExportingToBuilder(false);
    }
  };

  const handleSaveToTracker = async () => {
    if (!result) return;
    setSavingToTracker(true);
    try {
      const currentStrategy = result.versions[activeVersion];
      await applicationsService.createApplication({
        company: result.company || company,
        role: result.role || role,
        status: "Applied",
        match_score: currentStrategy.target_ats,
        notes: `Tailored with ${currentStrategy.label} strategy (+${currentStrategy.ats_boost} ATS boost). Injected: ${currentStrategy.skills_injected.join(", ")}`,
        next_action: "Review tailored CV and apply via company portal",
      });
      toast.success("Saved to Application Tracker Kanban!");
    } catch (err: any) {
      toast.error(err.message || "Could not save to tracker.");
    } finally {
      setSavingToTracker(false);
    }
  };

  const currentStrategy: TailorVersionStrategy | undefined = result?.versions?.[activeVersion];

  return (
    <div className="p-4 sm:p-8 max-w-[1720px] mx-auto flex flex-col gap-6 font-sans">
      {/* ── Page Header ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E6E1EC]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5F4A8B]/10 border border-[#5F4A8B]/20 text-white text-[10px] font-bold tracking-wider uppercase mb-2">
            <Sparkles size={12} />
            <span>Multi-Strategy ATS Engine • Truth Preserving</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight">
            Job Tailoring Studio
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#7E778B] mt-1 max-w-2xl">
            Extract stated JD requirements, score against transparent rubrics with zero fake metrics, and preserve your original master CV while generating role-specific tailored versions.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {sessions.length > 0 && (
            <button
              type="button"
              onClick={() => setShowHistory(!showHistory)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-xs font-bold text-[#575163] transition shadow-2xs cursor-pointer"
            >
              <History size={13} className="text-[#28252D]" />
              <span>Past Sessions ({sessions.length})</span>
            </button>
          )}

          {/* Sample JD Quick Selector */}
          {samples.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-semibold text-[#7E778B]">Quick Samples:</span>
              {samples.slice(0, 3).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectSample(s)}
                  className="px-2.5 py-1 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[11px] font-bold text-[#575163] transition shadow-2xs cursor-pointer"
                >
                  {s.company}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Past Sessions Drawer ── */}
      {showHistory && (
        <div className="p-4 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-sm space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
            <h4 className="text-xs font-bold text-[#28252D] flex items-center gap-1.5">
              <Clock size={13} className="text-[#28252D]" />
              <span>Recent Tailoring Sessions</span>
            </h4>
            <button
              type="button"
              onClick={() => setShowHistory(false)}
              className="text-[#7E778B] hover:text-[#7E778B] text-xs"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {sessions.map((s) => (
              <div
                key={s.id}
                className="p-3 rounded-xl border border-[#E6E1EC] bg-slate-50/50 hover:bg-[#FFFFFF] transition flex flex-col justify-between space-y-2"
              >
                <div>
                  <h5 className="text-xs font-bold text-[#28252D]">{s.company}</h5>
                  <p className="text-[11px] text-[#7E778B]">{s.role}</p>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-[#E6E1EC]">
                  <span className="text-[10px] font-mono text-[#7E778B]">
                    {new Date(s.created_at).toLocaleDateString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRecoverSession(s.id)}
                    className="text-[11px] font-bold text-[#28252D] hover:underline cursor-pointer"
                  >
                    Recover Session →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── 5-Step Visual Tailoring Pipeline ── */}
      <div className="bg-[#FFFFFF] rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-xs">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2 text-xs overflow-x-auto max-w-full pb-1 no-scrollbar">
          {/* Step 1: Target JD */}
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FFFFFF] border border-slate-200/60 w-full lg:w-auto flex-1 min-w-[140px]">
            <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-[10px] font-bold shrink-0 ${jd.length > 50 ? 'bg-[#18794E] text-white' : 'bg-[#E6E1EC] text-[#575163]'}`}>
              01
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate">Target JD</span>
              <span className="text-[10px] text-[#7E778B] font-mono block truncate">{company} • {role}</span>
            </div>
          </div>

          <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden lg:flex" />

          {/* Step 2: Requirement Extraction */}
          <div className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border w-full lg:w-auto flex-1 min-w-[140px] ${result ? 'bg-emerald-50/60 border-emerald-200/80 text-emerald-950' : 'bg-[#FFFFFF] border-slate-200/60 text-[#575163]'}`}>
            <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-[10px] font-bold shrink-0 ${result ? 'bg-[#18794E] text-white' : 'bg-[#E6E1EC] text-[#575163]'}`}>
              02
            </div>
            <div className="min-w-0">
              <span className="font-bold block truncate">Requirements</span>
              <span className="text-[10px] text-[#7E778B] font-mono block truncate">{result?.parsed_requirements?.length ? `${result.parsed_requirements.length} extracted` : 'Pending scan'}</span>
            </div>
          </div>

          <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden lg:flex" />

          {/* Step 3: Master CV Evidence */}
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FFFFFF] border border-slate-200/60 w-full lg:w-auto flex-1 min-w-[140px]">
            <div className="w-6 h-6 rounded-lg bg-[#5F4A8B] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
              03
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate">Master CV</span>
              <span className="text-[10px] text-[#7E778B] font-mono block truncate">Truth Preserving</span>
            </div>
          </div>

          <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden lg:flex" />

          {/* Step 4: Multi-Strategy Rewrites */}
          <div className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border w-full lg:w-auto flex-1 min-w-[140px] ${result ? 'bg-[#5F4A8B]/5 border-[#5F4A8B]/20' : 'bg-[#FFFFFF] border-slate-200/60'}`}>
            <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-[10px] font-bold shrink-0 ${result ? 'bg-[#5F4A8B] text-white' : 'bg-[#E6E1EC] text-[#575163]'}`}>
              04
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate">3 Strategies</span>
              <span className="text-[10px] text-[#7E778B] font-mono block truncate">{activeVersion.toUpperCase()} active</span>
            </div>
          </div>

          <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden lg:flex" />

          {/* Step 5: User Approval */}
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FFFFFF] border border-slate-200/60 w-full lg:w-auto flex-1 min-w-[140px]">
            <div className="w-6 h-6 rounded-lg bg-[#E6E1EC] text-[#575163] flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
              05
            </div>
            <div className="min-w-0">
              <span className="font-bold text-[#28252D] block truncate">User Approval</span>
              <span className="text-[10px] text-[#7E778B] font-mono block truncate">Line-by-line control</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.05fr_1.15fr] gap-6 items-start">
        {/* ── Left Column: Job Description & Target Info ── */}
        <div className="flex flex-col gap-4">
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#575163]">Target Company</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Stripe, Google, Anthropic"
                  className="w-full px-3 py-2 rounded-xl border border-[#E6E1EC] bg-slate-50/60 focus:bg-[#FFFFFF] text-xs font-semibold text-[#28252D] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20/20 focus:border-[#5F4A8B]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#575163]">Target Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Senior Software Engineer"
                  className="w-full px-3 py-2 rounded-xl border border-[#E6E1EC] bg-slate-50/60 focus:bg-[#FFFFFF] text-xs font-semibold text-[#28252D] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20/20 focus:border-[#5F4A8B]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-[#575163] flex items-center gap-1.5">
                  <Clipboard size={12} className="text-[#28252D]" />
                  <span>Job Description Requirements</span>
                </label>
                <button
                  type="button"
                  onClick={() => setJd("")}
                  className="text-[11px] text-[#7E778B] hover:text-[#7E778B] transition-colors border-none bg-transparent cursor-pointer"
                >
                  Clear
                </button>
              </div>
              <textarea
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                placeholder="Paste the full job posting requirements and responsibilities here..."
                rows={12}
                className="w-full bg-slate-50/60 focus:bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl p-3 text-xs text-[#575163] leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20/20 focus:border-[#5F4A8B] font-mono"
              />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="w-full py-3 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer border-none shadow-xs disabled:opacity-50"
            >
              {analyzing ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Parsing Requirements & Evaluating Evidence...</span>
                </>
              ) : (
                <>
                  <Zap size={14} />
                  <span>Analyze & Generate Tailored Strategies</span>
                </>
              )}
            </button>
          </div>

          {/* ── Structured Requirement Matching Table ── */}
          {result?.parsed_requirements && result.parsed_requirements.length > 0 && (
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
                <div className="flex items-center gap-1.5">
                  <Target size={14} className="text-[#28252D]" />
                  <h4 className="text-xs font-bold text-[#28252D]">
                    Extracted Job Requirements ({result.parsed_requirements.length})
                  </h4>
                </div>
                <span className="text-[10px] text-[#7E778B] font-mono">Traceable to JD</span>
              </div>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {result.parsed_requirements.map((req, rIdx) => (
                  <div
                    key={rIdx}
                    className="p-3 rounded-xl border border-[#E6E1EC] bg-slate-50/60 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          req.importance === "required"
                            ? "bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50"
                            : "bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]"
                        }`}
                      >
                        {req.importance}
                      </span>

                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          req.match_status === "supported"
                            ? "bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]"
                            : req.match_status === "partially_supported"
                            ? "bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35"
                            : req.match_status === "missing"
                            ? "bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50"
                            : "bg-[#FFFFFF] text-[#7E778B]"
                        }`}
                      >
                        {req.match_status.replace("_", " ").toUpperCase()}
                      </span>
                    </div>

                    <p className="font-semibold text-[#575163] text-[11px] leading-tight">
                      {req.requirement}
                    </p>

                    <div className="text-[10px] text-[#7E778B] leading-relaxed">
                      <strong>Resume Evidence:</strong> {req.supporting_evidence}
                    </div>

                    <div className="text-[10px] text-[#28252D] font-medium leading-relaxed">
                      💡 <strong>Improvement:</strong> {req.improvement}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Right Column: Transparent Rubric & Tailored Strategies ── */}
        <div className="flex flex-col gap-4">
          {!result ? (
            <div className="bg-[#FFFFFF] rounded-2xl border border-dashed border-[#E6E1EC] p-12 text-center text-[#7E778B] space-y-3">
              <FileText className="w-10 h-10 mx-auto text-[#575163]" />
              <h4 className="text-sm font-bold text-[#575163]">No Tailoring Generated Yet</h4>
              <p className="text-xs max-w-sm mx-auto text-[#7E778B] leading-relaxed">
                Paste a target job posting on the left and click Analyze to generate truth-preserving tailored versions with bullet provenance.
              </p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key="tailor-results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {/* ── Transparent Versioned Rubric Card ── */}
                {result.rubric && (
                  <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
                      <div>
                        <span className="text-[10px] font-bold text-[#7E778B] uppercase tracking-wider">
                          Transparent Alignment Rubric
                        </span>
                        <h4 className="text-xs font-bold text-[#28252D] mt-0.5">
                          Evidence-Backed Evaluation
                        </h4>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-black text-[#28252D] font-mono">
                          {result.rubric.overall_score}%
                        </span>
                        <span className="text-[10px] text-[#7E778B] block font-medium">Alignment</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center">
                      <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                        <span className="text-xs font-bold text-[#28252D] block">{result.rubric.required_coverage}%</span>
                        <span className="text-[9px] font-semibold text-[#7E778B]">Required (35%)</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                        <span className="text-xs font-bold text-[#28252D] block">{result.rubric.preferred_coverage}%</span>
                        <span className="text-[9px] font-semibold text-[#7E778B]">Preferred (20%)</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                        <span className="text-xs font-bold text-[#28252D] block">{result.rubric.experience_alignment}%</span>
                        <span className="text-[9px] font-semibold text-[#7E778B]">Experience (20%)</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                        <span className="text-xs font-bold text-[#28252D] block">{result.rubric.evidence_strength}%</span>
                        <span className="text-[9px] font-semibold text-[#7E778B]">Evidence (15%)</span>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[10px] text-[#7E778B] flex items-start gap-1.5 leading-relaxed">
                      <Info size={12} className="shrink-0 text-[#28252D] mt-0.5" />
                      <span>{result.rubric.limitations_notice}</span>
                    </div>
                  </div>
                )}

                {/* ── Strategy Selector Cards (Safe, Balanced, Aggressive) ── */}
                <div className="grid grid-cols-3 gap-2.5">
                  {(["safe", "balanced", "aggressive"] as VersionMode[]).map((mode) => {
                    const st = result.versions[mode];
                    const isSelected = activeVersion === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setActiveVersion(mode)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#5F4A8B]/8 border-[#5F4A8B] ring-2 ring-[#5F4A8B]/20 shadow-xs"
                            : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#E6E1EC]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-xs font-bold ${
                              isSelected ? "text-[#28252D]" : "text-[#575163]"
                            }`}
                          >
                            {st.label}
                          </span>
                          <span
                            className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                              mode === "aggressive"
                                ? "bg-[#5F4A8B]/15 text-white"
                                : mode === "balanced"
                                ? "bg-[#FEF8D4] text-[#5F4A8B]"
                                : "bg-[#ECF5F0] text-[#287A55]"
                            }`}
                          >
                            {st.target_ats}%
                          </span>
                        </div>
                        <p className="text-[10px] text-[#7E778B] line-clamp-2 mt-1 leading-tight">
                          {st.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* ── Active Version Provenance Preview ── */}
                {currentStrategy && (
                  <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs space-y-4">
                    <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                      <div>
                        <h4 className="text-xs font-bold text-[#28252D] flex items-center gap-1.5">
                          <span>{currentStrategy.label} Strategy Provenance</span>
                          <span className="text-[10px] font-mono font-bold text-white bg-[#5F4A8B]/8 px-2 py-0.5 rounded-full border border-[#5F4A8B]/20">
                            {currentStrategy.ats_boost} ATS Boost
                          </span>
                        </h4>
                      </div>
                    </div>

                    {/* Tailored Summary */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-[#7E778B] uppercase tracking-wider">
                        Tailored Professional Summary
                      </span>
                      <p className="text-xs text-[#575163] bg-[#FFFFFF] p-3 rounded-xl border border-slate-200/80 leading-relaxed font-sans m-0">
                        {currentStrategy.tailored_summary}
                      </p>
                    </div>

                    {/* Bullet-by-Bullet Provenance with Accept/Reject Controls */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-[#7E778B] uppercase tracking-wider">
                          Optimized Achievements ({currentStrategy.bullet_changes.length})
                        </span>
                        <span className="text-[10px] text-[#7E778B]">
                          Toggle checkboxes to accept/reject edits
                        </span>
                      </div>

                      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        {currentStrategy.bullet_changes.map((diff, idx) => {
                          const isAccepted = acceptedBullets[idx] !== false;
                          return (
                            <div
                              key={idx}
                              className={`p-3 rounded-xl border transition text-xs space-y-1.5 ${
                                isAccepted
                                  ? "bg-[#FFFFFF] border-slate-200/80"
                                  : "bg-slate-100/50 border-slate-200/40 opacity-60"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="space-y-1 flex-1">
                                  <div className="text-[11px] text-[#7E778B] line-through">
                                    {diff.original}
                                  </div>
                                  <div className="font-semibold text-[#28252D] text-xs">
                                    {diff.tailored}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => toggleBulletAcceptance(idx)}
                                  className={`p-1 rounded-lg border text-[10px] font-bold transition cursor-pointer ${
                                    isAccepted
                                      ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                                      : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]"
                                  }`}
                                  title={isAccepted ? "Click to reject edit" : "Click to accept edit"}
                                >
                                  {isAccepted ? "Accepted" : "Rejected"}
                                </button>
                              </div>

                              <div className="text-[10px] font-medium text-[#7E778B] italic">
                                💡 {diff.reason}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Actions: Save as Distinct Version, Apply to Builder & Save to Tracker */}
                    <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
                      <button
                        onClick={handleSaveAsDistinctResume}
                        disabled={savingDistinctResume}
                        className="w-full sm:w-auto py-2.5 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs border-none"
                      >
                        <Save size={13} />
                        <span>{savingDistinctResume ? "Saving Version..." : "Save Distinct Version"}</span>
                      </button>

                      <button
                        onClick={handleApplyToBuilder}
                        disabled={exportingToBuilder}
                        className="flex-1 w-full py-2.5 px-3.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer border-none shadow-xs"
                      >
                        <FileText size={13} />
                        <span>Apply to Builder</span>
                      </button>

                      <button
                        onClick={handleSaveToTracker}
                        disabled={savingToTracker}
                        className="w-full sm:w-auto py-2.5 px-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#575163] text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <Briefcase size={13} />
                        <span>Track Job</span>
                      </button>
                    </div>

                    {/* Career Intelligence Recommendations */}
                    <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs space-y-3 mt-4 text-left">
                      <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
                        <div>
                          <span className="text-[10px] font-bold text-[#7E778B] uppercase tracking-wider">
                            Next Career Steps
                          </span>
                          <h4 className="text-xs font-bold text-[#28252D] mt-0.5">
                            Strengthen Your Candidacy for {result.role}
                          </h4>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#EBF1FA] text-[#28252D] font-semibold">
                          Career Intelligence
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {/* 1. View Career Twin */}
                        <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between group hover:border-[#E6E1EC] transition-colors">
                          <div>
                            <div className="flex items-center gap-1.5 mb-1.5">
                              <BrainCircuit className="w-3.5 h-3.5 text-[#28252D]" />
                              <span className="text-xs font-bold text-[#575163]">Understand remaining gaps</span>
                            </div>
                            <p className="text-[11px] text-[#7E778B] leading-relaxed">
                              Explore the requirements that still need stronger supporting evidence.
                            </p>
                          </div>
                          <Link
                            href={`/career-intelligence/twin?role=${encodeURIComponent(result.role)}`}
                            className="mt-3 pt-2 border-t border-slate-200/60 text-xs font-semibold text-[#28252D] flex items-center justify-between no-underline"
                          >
                            <span>View Career Twin</span>
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        </div>

                        {/* 2. Create Missions */}
                        <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between group hover:border-[#E6E1EC] transition-colors">
                          <div>
                            <div className="flex items-center gap-1.5 mb-1.5">
                              <Target className="w-3.5 h-3.5 text-[#5F4A8B]" />
                              <span className="text-xs font-bold text-[#575163]">Build missing skills</span>
                            </div>
                            <p className="text-[11px] text-[#7E778B] leading-relaxed">
                              Turn relevant gaps into practical learning and project missions.
                            </p>
                          </div>
                          <Link
                            href="/career-intelligence/missions"
                            className="mt-3 pt-2 border-t border-slate-200/60 text-xs font-semibold text-[#28252D] flex items-center justify-between no-underline"
                          >
                            <span>Create Missions</span>
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        </div>

                        {/* 3. Add Skill Evidence */}
                        <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between group hover:border-[#E6E1EC] transition-colors">
                          <div>
                            <div className="flex items-center gap-1.5 mb-1.5">
                              <ShieldCheck className="w-3.5 h-3.5 text-[#1F8A5B]" />
                              <span className="text-xs font-bold text-[#575163]">Support resume claims</span>
                            </div>
                            <p className="text-[11px] text-[#7E778B] leading-relaxed">
                              Connect relevant projects and assessments to the skills you present.
                            </p>
                          </div>
                          <Link
                            href="/career-intelligence/passport"
                            className="mt-3 pt-2 border-t border-slate-200/60 text-xs font-semibold text-[#28252D] flex items-center justify-between no-underline"
                          >
                            <span>Add Skill Evidence</span>
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
