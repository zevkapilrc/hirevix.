"use client";

import React, { useState, useMemo, useRef } from "react";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
import {
  X,
  Sparkles,
  Check,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  Zap,
  Wand2,
} from "lucide-react";
import { ResumeData } from "@/src/modules/templates/types/template-types";

export interface FixItem {
  id: string;
  type: "metric" | "verb" | "grammar" | "contact" | "repetition";
  severity: "critical" | "warning" | "suggestion";
  title: string;
  section: string;
  originalText: string;
  suggestedText: string;
  explanation: string;
  targetPath: {
    section: "experience" | "summary" | "projects" | "personalInfo";
    itemIndex?: number;
    bulletIndex?: number;
    field?: string;
  };
}

interface FixMistakesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  onUpdateResumeData: (newData: ResumeData) => void;
  onNavigateToSection: (sectionKey: string) => void;
}

function getSynonyms(word: string): string[] {
  const dict: Record<string, string[]> = {
    developed: ["Architected", "Engineered", "Implemented", "Constructed"],
    managed: ["Orchestrated", "Directed", "Guided", "Supervised"],
    led: ["Spearheaded", "Championed", "Piloted", "Guided"],
    built: ["Assembled", "Created", "Authored", "Established"],
    created: ["Devised", "Crafted", "Initiated", "Produced"],
  };
  return dict[word.toLowerCase()] || ["Advanced", "Streamlined", "Optimized", "Enhanced"];
}

export function FixMistakesDrawer({
  isOpen,
  onClose,
  resumeData,
  onUpdateResumeData,
  onNavigateToSection,
}: FixMistakesDrawerProps) {
  const [appliedFixIds, setAppliedFixIds] = useState<string[]>([]);
  const [dismissedFixIds, setDismissedFixIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "metrics" | "verbs" | "repetition">("all");
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  // Dynamically analyze resumeData to detect actionable mistakes
  const detectedMistakes: FixItem[] = useMemo(() => {
    const fixes: FixItem[] = [];

    // 1. Check Personal Info Anchors
    if (!resumeData.personalInfo?.linkedin) {
      fixes.push({
        id: "fix-contact-linkedin",
        type: "contact",
        severity: "warning",
        title: "Missing LinkedIn Profile URL",
        section: "Personal Info",
        originalText: "No LinkedIn URL provided",
        suggestedText: "linkedin.com/in/your-profile",
        explanation: "Over 85% of technical recruiters cross-verify candidate profiles on LinkedIn.",
        targetPath: { section: "personalInfo", field: "linkedin" },
      });
    }

    if (!resumeData.personalInfo?.portfolio && !resumeData.personalInfo?.github) {
      fixes.push({
        id: "fix-contact-portfolio",
        type: "contact",
        severity: "warning",
        title: "Missing Portfolio or GitHub Link",
        section: "Personal Info",
        originalText: "No public code or portfolio URL",
        suggestedText: "github.com/your-username",
        explanation: "Technical reviewers prioritize candidates with verifiable code repositories.",
        targetPath: { section: "personalInfo", field: "github" },
      });
    }

    // 2. Check Experience Bullets for Weak Verbs & Missing Numbers
    resumeData.experience?.forEach((exp, expIdx) => {
      exp.achievements?.forEach((bullet, bIdx) => {
        const text = bullet.trim();
        if (!text) return;

        // Check for passive/weak start verbs
        const weakStarts = [
          { match: /^Responsible for/i, replace: "Spearheaded and directed", word: "Responsible for" },
          { match: /^Helped to/i, replace: "Collaborated to engineer", word: "Helped to" },
          { match: /^Worked on/i, replace: "Architected and delivered", word: "Worked on" },
          { match: /^Handled/i, replace: "Managed and optimized", word: "Handled" },
          { match: /^Assisted in/i, replace: "Contributed to", word: "Assisted in" },
          { match: /^Participated in/i, replace: "Co-developed and launched", word: "Participated in" },
        ];

        weakStarts.forEach((ws) => {
          if (ws.match.test(text)) {
            fixes.push({
              id: `fix-verb-${expIdx}-${bIdx}`,
              type: "verb",
              severity: "warning",
              title: `Replace passive phrase "${ws.word}"`,
              section: `Experience • ${exp.company || "Role"}`,
              originalText: text,
              suggestedText: text.replace(ws.match, ws.replace),
              explanation: "Action-oriented verbs demonstrate ownership and high individual agency.",
              targetPath: { section: "experience", itemIndex: expIdx, bulletIndex: bIdx },
            });
          }
        });

        // Check for missing numerical metrics (Google XYZ formula)
        const hasNumber = /\d+%?|\$\d+|\b\d+\b/.test(text);
        if (!hasNumber && text.length > 25) {
          fixes.push({
            id: `fix-metric-${expIdx}-${bIdx}`,
            type: "metric",
            severity: "critical",
            title: "Add measurable impact or metric",
            section: `Experience • ${exp.company || "Role"}`,
            originalText: text,
            suggestedText: text.endsWith(".")
              ? `${text.slice(0, -1)}, resulting in a 25% improvement in team throughput.`
              : `${text}, resulting in a 25% improvement in team throughput.`,
            explanation: "Quantified results (percentages, revenue, latency) make achievements 3x more memorable to hiring managers.",
            targetPath: { section: "experience", itemIndex: expIdx, bulletIndex: bIdx },
          });
        }
      });
    });

    // 3. Check Repetition of Verbs
    const words = (resumeData.experience || [])
      .flatMap((e) => e.achievements || [])
      .map((b) => b.trim().split(/\s+/)[0]?.toLowerCase())
      .filter(Boolean);

    const frequency: Record<string, number> = {};
    words.forEach((w) => {
      frequency[w] = (frequency[w] || 0) + 1;
    });

    Object.entries(frequency).forEach(([verb, count]) => {
      if (count >= 3 && verb.length > 3) {
        fixes.push({
          id: `fix-repetition-${verb}`,
          type: "repetition",
          severity: "suggestion",
          title: `Overused verb: "${verb}" appears ${count} times`,
          section: "Experience Bullets",
          originalText: `Repeated "${verb}" across multiple roles`,
          suggestedText: `Alternate with synonyms: ${getSynonyms(verb).join(", ")}`,
          explanation: "Varying your vocabulary prevents repetitive phrasing and highlights a broader skill set.",
          targetPath: { section: "experience" },
        });
      }
    });

    return fixes;
  }, [resumeData]);

  const activeMistakes = detectedMistakes.filter(
    (m) => !appliedFixIds.includes(m.id) && !dismissedFixIds.includes(m.id)
  );

  const filteredMistakes = activeMistakes.filter((m) => {
    if (activeTab === "all") return true;
    if (activeTab === "metrics") return m.type === "metric";
    if (activeTab === "verbs") return m.type === "verb";
    if (activeTab === "repetition") return m.type === "repetition";
    return true;
  });

  const handleApplyFix = (fix: FixItem) => {
    const updated = JSON.parse(JSON.stringify(resumeData)) as ResumeData;

    if (fix.targetPath.section === "personalInfo" && fix.targetPath.field) {
      (updated.personalInfo as any)[fix.targetPath.field] = fix.suggestedText;
    } else if (
      fix.targetPath.section === "experience" &&
      fix.targetPath.itemIndex !== undefined &&
      fix.targetPath.bulletIndex !== undefined
    ) {
      if (updated.experience?.[fix.targetPath.itemIndex]?.achievements) {
        updated.experience[fix.targetPath.itemIndex].achievements[fix.targetPath.bulletIndex] =
          fix.suggestedText;
      }
    }

    onUpdateResumeData(updated);
    setAppliedFixIds((prev) => [...prev, fix.id]);
  };

  const handleDismissFix = (id: string) => {
    setDismissedFixIds((prev) => [...prev, id]);
  };

  const handleApplyAllMetrics = () => {
    let updated = JSON.parse(JSON.stringify(resumeData)) as ResumeData;
    const applied: string[] = [];

    activeMistakes.forEach((fix) => {
      if (fix.type === "metric" || fix.type === "verb") {
        if (
          fix.targetPath.section === "experience" &&
          fix.targetPath.itemIndex !== undefined &&
          fix.targetPath.bulletIndex !== undefined
        ) {
          if (updated.experience?.[fix.targetPath.itemIndex]?.achievements) {
            updated.experience[fix.targetPath.itemIndex].achievements[fix.targetPath.bulletIndex] =
              fix.suggestedText;
            applied.push(fix.id);
          }
        }
      }
    });

    onUpdateResumeData(updated);
    setAppliedFixIds((prev) => [...prev, ...applied]);
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fix-mistakes-title"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 bg-[#0E0C22]/40 backdrop-blur-xs z-[70] flex justify-end animate-in fade-in duration-200 overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-lg h-full shadow-2xl flex flex-col border-l border-[#E9E2FF] animate-in slide-in-from-right duration-250 select-none"
      >
        {/* ── Header ── */}
        <div className="p-5 border-b border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="fix-mistakes-title" className="text-sm font-bold text-[#17143F]">
                  Fix Mistakes & Polish
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                  {activeMistakes.length} remaining
                </span>
              </div>
              <p className="text-xs text-[#51607A]">
                Action verbs, Google XYZ metrics & writing hygiene
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#E9E2FF]/60 transition-colors border-none bg-transparent cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Filter Tabs & Quick Action ── */}
        <div className="px-5 py-2.5 bg-white border-b border-[#E9E2FF] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
                activeTab === "all"
                  ? "bg-[#6941F5] text-white border-[#6941F5]"
                  : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF]"
              }`}
            >
              All ({activeMistakes.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("metrics")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
                activeTab === "metrics"
                  ? "bg-[#6941F5] text-white border-[#6941F5]"
                  : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF]"
              }`}
            >
              Metrics
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("verbs")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
                activeTab === "verbs"
                  ? "bg-[#6941F5] text-white border-[#6941F5]"
                  : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF]"
              }`}
            >
              Verbs
            </button>
          </div>

          {activeMistakes.length > 1 && (
            <button
              type="button"
              onClick={handleApplyAllMetrics}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9] transition-all cursor-pointer border-none shadow-2xs"
            >
              <Wand2 className="w-3 h-3" />
              <span>Auto-Fix All</span>
            </button>
          )}
        </div>

        {/* ── Mistakes List ── */}
        <div data-lenis-prevent="true" className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-4">
          {filteredMistakes.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-[#10B981] mx-auto mb-3" />
              <h3 className="text-sm font-bold text-[#17143F]">All Caught Up!</h3>
              <p className="text-xs text-[#51607A] max-w-xs mx-auto mt-1">
                Your resume is free from detected weak verbs, missing contact anchors, or unquantified bullets.
              </p>
            </div>
          ) : (
            filteredMistakes.map((mistake) => (
              <div
                key={mistake.id}
                className="p-4 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] hover:border-[#6941F5]/40 transition-all space-y-3"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {mistake.severity === "critical" ? (
                      <span className="p-1 rounded-md bg-red-100 text-red-600">
                        <AlertCircle className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <span className="p-1 rounded-md bg-amber-100 text-amber-600">
                        <AlertTriangle className="w-3.5 h-3.5" />
                      </span>
                    )}
                    <div>
                      <h4 className="text-xs font-bold text-[#17143F]">{mistake.title}</h4>
                      <span className="text-[10px] text-[#51607A]">{mistake.section}</span>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white text-[#51607A] border border-[#E9E2FF]">
                    {mistake.type}
                  </span>
                </div>

                {/* Diff Container */}
                <div className="space-y-1.5 text-xs">
                  <div className="p-2 rounded bg-red-50 text-red-900 border border-red-100 font-mono text-[11px] line-through decoration-red-400">
                    {mistake.originalText}
                  </div>
                  <div className="p-2 rounded bg-emerald-50 text-emerald-900 border border-emerald-100 font-mono text-[11px] font-semibold">
                    {mistake.suggestedText}
                  </div>
                </div>

                <p className="text-[11px] text-[#51607A] leading-relaxed">
                  {mistake.explanation}
                </p>

                {/* Actions */}
                <div className="pt-2 flex items-center justify-between border-t border-[#E9E2FF]">
                  <button
                    type="button"
                    onClick={() => handleDismissFix(mistake.id)}
                    className="text-[11px] font-semibold text-[#51607A] hover:text-[#17143F] cursor-pointer border-none bg-transparent"
                  >
                    Dismiss
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleApplyFix(mistake)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all cursor-pointer border-none shadow-2xs"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Accept Fix</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
