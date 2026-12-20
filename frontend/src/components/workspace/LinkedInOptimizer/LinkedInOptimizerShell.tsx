"use client";

import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Link2, TrendingUp, Users, Star, Eye, Search,
  Briefcase, Wand2, CheckCircle2, AlertTriangle,
  ArrowUpRight, Copy, RefreshCw, Sparkles, Loader2
} from "lucide-react";
import toast from "react-hot-toast";
import { useResume } from "@/src/context/ResumeContext";
import {
  linkedInService,
  type LinkedInSection,
  type LinkedInOptimizeResponse,
} from "@/src/lib/services/linkedInService";

type Section = LinkedInSection;

const SECTIONS: { id: Section; label: string; icon: React.ElementType; desc: string }[] = [
  { id: "headline",   label: "Headline",    icon: Star,      desc: "Your professional title & value prop" },
  { id: "about",      label: "About",       icon: Users,     desc: "Summary section (most viewed)" },
  { id: "experience", label: "Experience",  icon: Briefcase, desc: "Work history descriptions" },
  { id: "skills",     label: "Skills",      icon: TrendingUp,desc: "Endorsed skills & endorsements" },
  { id: "featured",   label: "Featured",    icon: Eye,       desc: "Pinned posts & achievements" },
  { id: "seo",        label: "SEO & Search",icon: Search,    desc: "Keyword density & searchability" },
];

interface SectionState {
  score: number;
  content: string;
  optimizedContent: string;
  keywords: string[];
  rationale: string;
  searchBoost: string;
  optimized: boolean;
}

const DEFAULT_SECTION_STATE: SectionState = {
  score: 0,
  content: "",
  optimizedContent: "",
  keywords: [],
  rationale: "",
  searchBoost: "",
  optimized: false,
};

export function LinkedInOptimizerShell() {
  const { resumeData } = useResume();
  const [activeSection, setActiveSection] = useState<Section>("headline");
  const [optimizing, setOptimizing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sectionStates, setSectionStates] = useState<Record<Section, SectionState>>({
    headline:   { ...DEFAULT_SECTION_STATE, score: 45 },
    about:      { ...DEFAULT_SECTION_STATE, score: 38 },
    experience: { ...DEFAULT_SECTION_STATE, score: 62 },
    skills:     { ...DEFAULT_SECTION_STATE, score: 51 },
    featured:   { ...DEFAULT_SECTION_STATE, score: 22 },
    seo:        { ...DEFAULT_SECTION_STATE, score: 44 },
  });

  const overallScore = Math.round(
    Object.values(sectionStates).reduce((a, s) => a + s.score, 0) / SECTIONS.length
  );
  const optimizedSectionsCount = Object.values(sectionStates).filter(s => s.optimized).length;
  const optimizedOverallScore = Math.round(
    Object.values(sectionStates).reduce((a, s) => a + (s.optimized ? 90 : s.score), 0) / SECTIONS.length
  );

  const currentSectionState = sectionStates[activeSection];
  const currentSectionMeta = SECTIONS.find(s => s.id === activeSection)!;

  const handleOptimize = useCallback(async (section: Section) => {
    if (optimizing) return;
    setOptimizing(true);

    try {
      const resumeDataPayload = resumeData ? {
        personalInfo: resumeData.personalInfo,
        summary: resumeData.summary,
        experience: resumeData.experience,
        skills: resumeData.skills,
      } : undefined;

      const result: LinkedInOptimizeResponse = await linkedInService.optimizeSection({
        section,
        current_content: sectionStates[section].content || undefined,
        target_role: resumeData?.personalInfo?.role || "Software Engineer",
        resume_data: resumeDataPayload as Record<string, unknown>,
      });

      setSectionStates(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          score: result.score_before,
          optimizedContent: result.optimized_content,
          keywords: result.keywords_added,
          rationale: result.rationale,
          searchBoost: result.estimated_search_boost,
          optimized: true,
        },
      }));

      toast.success(`${currentSectionMeta.label} optimized - score +${result.score_after - result.score_before} pts`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Optimization failed";
      toast.error(msg);
    } finally {
      setOptimizing(false);
    }
  }, [optimizing, sectionStates, resumeData, currentSectionMeta.label]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Copied to clipboard");
  };

  const scoreColor = (score: number) =>
    score >= 80 ? "#10B981" : score >= 55 ? "#F59E0B" : "#EF4444";

  return (
    <div className="p-6 max-w-[1720px] mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/[0.05]">
        <div>
          <span className="text-[9px] font-black uppercase tracking-widest text-[#0077B5] border border-[#0077B5]/20 bg-[#0077B5]/08 px-3 py-1 rounded-full inline-block mb-2">
            Creation Studio
          </span>
          <h1 className="font-display font-black text-3xl text-white mb-1 leading-none">LinkedIn Optimizer</h1>
          <p className="text-text-muted text-sm">AI-powered section analysis using your real career profile. No generic templates.</p>
        </div>

        {/* Score tracker */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center">
            <div className="text-[9px] text-white/25 font-mono uppercase tracking-wider mb-1">Current</div>
            <div className="font-display font-black text-2xl text-amber-400">{overallScore}</div>
          </div>
          <ArrowUpRight size={18} className="text-emerald-400" />
          <div className="flex flex-col items-center">
            <div className="text-[9px] text-white/25 font-mono uppercase tracking-wider mb-1">Projected</div>
            <div className="font-display font-black text-2xl text-emerald-400">{optimizedOverallScore}</div>
          </div>
          <div className="text-[10px] text-white/30 pl-2 border-l border-white/[0.06]">
            LinkedIn<br />Score
          </div>
          {optimizedSectionsCount > 0 && (
            <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
              <CheckCircle2 size={11} />
              {optimizedSectionsCount}/{SECTIONS.length} done
            </div>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        {/* Section navigation */}
        <div className="flex flex-col gap-2">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            const state = sectionStates[section.id];
            const displayScore = state.optimized ? 90 : state.score;
            const color = scoreColor(displayScore);

            return (
              <motion.button
                key={section.id}
                whileHover={{ x: 2 }}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${
                  isActive
                    ? "border-[#0077B5]/20 bg-[#0077B5]/08 text-white"
                    : "border-transparent bg-white/[0.02] text-white/50 hover:text-white hover:bg-white/[0.03]"
                }`}
              >
                <Icon size={14} />
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-bold">{section.label}</div>
                  <div className="text-[9px] text-white/30 truncate">{section.desc}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {state.optimized && <CheckCircle2 size={11} className="text-emerald-400" />}
                  <span className="text-[10px] font-black font-mono" style={{ color }}>
                    {displayScore}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Main panel */}
        <div className="flex flex-col gap-4">
          {/* Section header */}
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#0077B5]/15 border border-[#0077B5]/25">
                  <currentSectionMeta.icon size={16} className="text-[#0077B5]" />
                </div>
                <div>
                  <div className="font-bold text-white text-[14px]">{currentSectionMeta.label}</div>
                  <div className="text-[10px] text-white/30">{currentSectionMeta.desc}</div>
                </div>
              </div>
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black ${
                currentSectionState.optimized
                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                  : "bg-amber-500/15 text-amber-400 border border-amber-500/20"
              }`}>
                {currentSectionState.optimized ? <CheckCircle2 size={11} /> : <AlertTriangle size={11} />}
                Score: {currentSectionState.optimized ? 90 : currentSectionState.score}/100
              </div>
            </div>

            {/* Current content input */}
            <div className="mb-4">
              <div className="text-[9px] text-white/30 font-mono uppercase tracking-wider mb-2">
                Your Current {currentSectionMeta.label} (paste from LinkedIn)
              </div>
              <textarea
                className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-[11px] text-text-muted leading-relaxed resize-none focus:outline-none focus:border-[#0077B5]/40 transition-colors"
                rows={3}
                placeholder={`Paste your current LinkedIn ${currentSectionMeta.label.toLowerCase()} here, or leave blank to generate from your career profile…`}
                value={sectionStates[activeSection].content}
                onChange={(e) =>
                  setSectionStates(prev => ({
                    ...prev,
                    [activeSection]: { ...prev[activeSection], content: e.target.value },
                  }))
                }
              />
            </div>

            {/* AI Optimized Result */}
            {currentSectionState.optimized && (
              <div>
                <div className="text-[9px] font-mono uppercase tracking-wider mb-2 flex items-center gap-2 text-emerald-400">
                  <Sparkles size={10} />
                  AI Optimized - Based on your career profile
                </div>
                <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/04 p-3 relative">
                  <p className="text-[11px] text-text-secondary leading-relaxed whitespace-pre-line">
                    {currentSectionState.optimizedContent}
                  </p>
                </div>
                {currentSectionState.rationale && (
                  <div className="mt-2 text-[10px] text-white/40 italic">
                    💡 {currentSectionState.rationale}
                  </div>
                )}
                {currentSectionState.keywords.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {currentSectionState.keywords.map(kw => (
                      <span
                        key={kw}
                        className="text-[9px] px-2 py-0.5 rounded-full bg-[#0077B5]/10 border border-[#0077B5]/20 text-[#0077B5] font-bold"
                      >
                        + {kw}
                      </span>
                    ))}
                  </div>
                )}
                {currentSectionState.searchBoost && (
                  <div className="mt-2 text-[10px] text-emerald-400 font-bold">
                    📈 {currentSectionState.searchBoost}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleOptimize(activeSection)}
              disabled={optimizing || currentSectionState.optimized}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white text-[12px] transition-all disabled:opacity-60"
              style={{
                background: currentSectionState.optimized
                  ? "#10B981"
                  : "linear-gradient(135deg, #0A3D6B, #0077B5)",
                boxShadow: "0 0 20px rgba(0,119,181,0.25)",
              }}
            >
              {optimizing ? (
                <Loader2 size={13} className="animate-spin" />
              ) : currentSectionState.optimized ? (
                <CheckCircle2 size={13} />
              ) : (
                <Wand2 size={13} />
              )}
              {currentSectionState.optimized
                ? "Optimized ✓"
                : optimizing
                ? "Analyzing profile…"
                : "AI Optimize with My Profile"}
            </motion.button>

            {currentSectionState.optimized && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleCopy(currentSectionState.optimizedContent)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-white/60 text-[12px] border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.05] transition-all"
              >
                <Copy size={13} />
                {copied ? "Copied!" : "Copy to LinkedIn"}
              </motion.button>
            )}

            {currentSectionState.optimized && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setSectionStates(prev => ({
                    ...prev,
                    [activeSection]: { ...prev[activeSection], optimized: false, optimizedContent: "" },
                  }));
                  handleOptimize(activeSection);
                }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-white/40 text-[11px] border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] transition-all"
              >
                <RefreshCw size={12} />
                Regenerate
              </motion.button>
            )}
          </div>

          {/* Metrics footer */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Profile Views Boost",  val: "+340%", color: "#10B981", icon: Eye },
              { label: "Search Appearances",   val: "+180%", color: "#0EA5E9", icon: Search },
              { label: "Recruiter Messages",   val: "+220%", color: "#5F4A8B", icon: Users },
            ].map((m) => (
              <div key={m.label} className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-3 text-center">
                <m.icon size={14} className="mx-auto mb-1.5" style={{ color: m.color }} />
                <div className="font-display font-black text-[15px] mb-0.5" style={{ color: m.color }}>{m.val}</div>
                <div className="text-[9px] text-white/25">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
