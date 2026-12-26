"use client";

import React, { useMemo, useState } from "react";
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Wrench,
  Check,
  ArrowRight,
  RotateCcw,
  RefreshCw,
  Edit3,
  Undo2,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import {
  ATSFixProposal,
  applyAtsFixToResumeData,
  evaluateBuilderATSReport,
} from "../atsEvaluation";
import {
  AiFixExperienceLevel,
  AiFixTone,
  useAiFixPreferencesStore,
} from "../store/useAiFixPreferencesStore";

interface FixMistakesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  onUpdateResumeData: (data: ResumeData) => void;
  onNavigateToSection: (sectionKey: string) => void;
}

interface AiRewriteItem {
  item_id: string;
  section_key: string;
  label: string;
  original_text: string;
  polished_text: string;
  rationale: string;
  missing_evidence_prompts?: string[];
  target_path?: Record<string, unknown>;
}

export function FixMistakesDrawer({
  isOpen,
  onClose,
  resumeData,
  onUpdateResumeData,
  onNavigateToSection,
}: FixMistakesDrawerProps) {
  const {
    targetRole,
    experienceLevel,
    tone,
    learned,
    setTargetRole,
    setExperienceLevel,
    setTone,
    recordDecision,
    resetLearned,
  } = useAiFixPreferencesStore();

  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  const [ignoredIds, setIgnoredIds] = useState<string[]>([]);
  const [aiItems, setAiItems] = useState<AiRewriteItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDrafts, setEditDrafts] = useState<Record<string, string>>({});
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiProviderUsed, setAiProviderUsed] = useState<string | null>(null);
  const [lastUndoSnapshot, setLastUndoSnapshot] = useState<{
    data: ResumeData;
    scoreBefore: number;
    scoreAfter: number;
    label: string;
  } | null>(null);

  const report = useMemo(() => evaluateBuilderATSReport(resumeData), [resumeData]);
  const activeFixes: ATSFixProposal[] = useMemo(
    () => report.fixes.filter((f) => !ignoredIds.includes(f.id)),
    [report.fixes, ignoredIds]
  );

  const buildToneInstruction = () => {
    const verbHint =
      learned.preferredVerbs.length > 0
        ? ` Preferred action verbs: ${learned.preferredVerbs.join(", ")}.`
        : "";
    return (
      `Experience level: ${experienceLevel}. ` +
      `Target role: ${targetRole || resumeData.personalInfo?.professionalTitle || "General"}. ` +
      `Preferred length: ${learned.preferredLength}.${verbHint}`
    );
  };

  const runAiRewrite = async (
    scope: "field" | "section" | "full_resume",
    opts?: { sectionKey?: string; originalText?: string; targetPath?: Record<string, unknown> }
  ) => {
    setIsLoadingAi(true);
    setAiError(null);
    try {
      const res = await fetch("/api/resume/builder/polish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope,
          mode: tone,
          section_key: opts?.sectionKey || "experience",
          original_text: opts?.originalText || "",
          target_path: opts?.targetPath,
          custom_instruction: buildToneInstruction(),
          resume_data: resumeData,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        service_unavailable?: boolean;
        error?: string;
        detail?: string;
        ai_unavailable?: boolean;
        ai_error?: string;
        provider_used?: string;
        items?: AiRewriteItem[];
      };

      if (!res.ok || json.service_unavailable || json.ai_unavailable || !Array.isArray(json.items)) {
        setAiError(
          json.error ||
            json.ai_error ||
            json.detail ||
            "AI providers (Groq and Gemini) are unavailable right now. Deterministic checks still work."
        );
        return;
      }

      setAiProviderUsed(json.provider_used || "groq/gemini");
      setAiItems(json.items);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : "Network error reaching AI service. Never fabricating a result."
      );
    } finally {
      setIsLoadingAi(false);
    }
  };

  const applyAiItemToResume = (item: AiRewriteItem, finalText: string) => {
    const scoreBefore = report.overall_score;
    const prevSnapshot = resumeData;
    const next: ResumeData = JSON.parse(JSON.stringify(resumeData));
    const tp = (item.target_path || {}) as {
      section?: string;
      itemIndex?: number;
      bulletIndex?: number;
    };
    const sec = tp.section || item.section_key;

    if (sec === "summary") {
      next.summary = finalText;
    } else if (sec === "experience" && typeof tp.itemIndex === "number" && next.experience[tp.itemIndex]) {
      if (typeof tp.bulletIndex === "number" && next.experience[tp.itemIndex].achievements) {
        next.experience[tp.itemIndex].achievements[tp.bulletIndex] = finalText;
      } else {
        next.experience[tp.itemIndex].description = finalText;
      }
    } else if (sec === "projects" && typeof tp.itemIndex === "number" && next.projects[tp.itemIndex]) {
      next.projects[tp.itemIndex].description = finalText;
    } else if (item.original_text) {
      // Fallback exact match replacement inside experience achievements
      for (const exp of next.experience) {
        const bi = (exp.achievements || []).findIndex((a) => a === item.original_text);
        if (bi >= 0) {
          exp.achievements[bi] = finalText;
          break;
        }
      }
    }

    const updatedReport = evaluateBuilderATSReport(next);
    const delta = updatedReport.overall_score - scoreBefore;
    onUpdateResumeData(next);
    setLastUndoSnapshot({
      data: prevSnapshot,
      scoreBefore,
      scoreAfter: updatedReport.overall_score,
      label: item.label,
    });
    setAiItems((prev) => prev.filter((x) => x.item_id !== item.item_id));
    setEditingId(null);

    const deltaLabel = delta > 0 ? `+${delta}` : `${delta}`;
    toast.success(`Applied! Hyrevix ATS (estimate): ${scoreBefore} → ${updatedReport.overall_score} (${deltaLabel} pts)`);
  };

  const handleApplyDeterministicFix = (fix: ATSFixProposal) => {
    const scoreBefore = report.overall_score;
    const prevSnapshot = resumeData;
    if (fix.requires_user_input) {
      const value = (userInputs[fix.id] || "").trim();
      if (!value) {
        toast.error("Please enter your verified details first — Hirevix never invents personal info.");
        return;
      }
      const next = applyAtsFixToResumeData(resumeData, fix, value);
      const updated = evaluateBuilderATSReport(next);
      onUpdateResumeData(next);
      setLastUndoSnapshot({
        data: prevSnapshot,
        scoreBefore,
        scoreAfter: updated.overall_score,
        label: fix.title,
      });
      return;
    }

    const next = applyAtsFixToResumeData(resumeData, fix);
    const updated = evaluateBuilderATSReport(next);
    onUpdateResumeData(next);
    setLastUndoSnapshot({
      data: prevSnapshot,
      scoreBefore,
      scoreAfter: updated.overall_score,
      label: fix.title,
    });
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end bg-[#0B090A]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="AI Fix & Resume Mistakes"
    >
      <div className="w-full max-w-2xl bg-[#FFFFFF] h-full shadow-2xl border-l border-[#E6E1EC] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-[#FAF8FC] border-b border-[#E6E1EC] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-[#FEF8D4] flex items-center justify-center shrink-0">
              <Wrench className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[15px] font-bold text-[#28252D] tracking-tight">
                AI Fix &amp; Mistake Repair
              </h2>
              <p className="text-[11px] text-[#575163] truncate">
                Groq bullets · Gemini full-resume · Zero invented metrics · Review before applying
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Fix Mistakes drawer"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0]/60 cursor-pointer border-none bg-transparent shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Adaptation & Learned Preferences Strip */}
        <div className="px-5 py-3 bg-[#FFFFFF] border-b border-[#EFEAF4] space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="Target role..."
              aria-label="Target role"
              className="h-8 px-2.5 rounded-lg border border-[#E2DAE9] text-xs text-[#28252D]"
            />
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value as AiFixExperienceLevel)}
              aria-label="Experience level"
              className="h-8 px-2 rounded-lg border border-[#E2DAE9] text-xs text-[#28252D] bg-white"
            >
              <option value="experienced">Experienced</option>
              <option value="fresher">Fresher / Entry</option>
            </select>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value as AiFixTone)}
              aria-label="Preferred tone"
              className="h-8 px-2 rounded-lg border border-[#E2DAE9] text-xs text-[#28252D] bg-white"
            >
              <option value="professional">Tone: Professional</option>
              <option value="concise">Tone: Concise</option>
              <option value="achievement">Tone: Achievement</option>
              <option value="executive">Tone: Executive</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="text-[#575163]">
              Learned: {learned.acceptedCount} accepted · {learned.editedCount} edited ·{" "}
              {learned.rejectedCount} rejected ({learned.preferredLength})
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="ai-fix-reset-prefs"
                onClick={() => {
                  resetLearned();
                  toast.success("AI Fix preferences reset");
                }}
                className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#E4E4E7] bg-white text-[#52525B] hover:text-[#18181B] text-[10.5px] font-medium cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                data-testid="ai-fix-all-btn"
                disabled={isLoadingAi}
                onClick={() => void runAiRewrite("full_resume")}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#5F4A8B] text-white text-[11px] font-bold hover:bg-[#49376F] disabled:opacity-50 border-none cursor-pointer"
              >
                {isLoadingAi ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                <span>Fix all (AI)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Score Change / Undo Banner */}
        {lastUndoSnapshot && (
          <div
            data-testid="ai-fix-score-delta-banner"
            className="mx-5 mt-3 px-3.5 py-2 rounded-xl bg-[#F2ECF9] border border-[#DDD4E6] flex items-center justify-between gap-2 text-xs"
          >
            <span className="font-medium text-[#49376F]">
              {lastUndoSnapshot.label}: Hyrevix ATS (est.) {lastUndoSnapshot.scoreBefore} →{" "}
              <strong>{lastUndoSnapshot.scoreAfter}</strong> (
              {lastUndoSnapshot.scoreAfter - lastUndoSnapshot.scoreBefore >= 0
                ? `+${lastUndoSnapshot.scoreAfter - lastUndoSnapshot.scoreBefore}`
                : lastUndoSnapshot.scoreAfter - lastUndoSnapshot.scoreBefore}{" "}
              pts)
            </span>
            <button
              type="button"
              data-testid="ai-fix-undo-btn"
              onClick={() => {
                onUpdateResumeData(lastUndoSnapshot.data);
                setLastUndoSnapshot(null);
                toast.success("Reverted last change");
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#D8CBE8] text-[#5F4A8B] font-semibold cursor-pointer"
            >
              <Undo2 className="w-3 h-3" />
              <span>Undo</span>
            </button>
          </div>
        )}

        {/* AI Error Banner (Never Fakes a Result) */}
        {aiError && (
          <div
            data-testid="ai-fix-error-banner"
            className="mx-5 mt-3 px-3.5 py-2.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] flex items-start gap-2"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">AI Fix Unavailable</div>
              <div>{aiError}</div>
            </div>
          </div>
        )}

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FAF8FC]">
          {/* AI Diff Review Cards */}
          {aiItems.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#28252D]">
                  AI Proposals ({aiItems.length}) — Review Before Applying
                </span>
                {aiProviderUsed && (
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#ECF5F0] text-[#287A55]">
                    {aiProviderUsed}
                  </span>
                )}
              </div>

              {aiItems.map((item) => {
                const isEditing = editingId === item.item_id;
                const currentDraft = editDrafts[item.item_id] ?? item.polished_text;
                return (
                  <div
                    key={item.item_id}
                    data-testid={`ai-diff-card-${item.item_id}`}
                    className="bg-white rounded-xl border border-[#DDD4E6] p-3.5 space-y-2 shadow-2xs text-xs"
                  >
                    <div className="font-bold text-[#28252D]">{item.label}</div>
                    <div className="px-2.5 py-1.5 rounded-lg bg-[#FEF2F2] text-[11px] text-[#7F1D1D]">
                      <strong>Before:</strong> {item.original_text}
                    </div>
                    {isEditing ? (
                      <textarea
                        rows={3}
                        value={currentDraft}
                        onChange={(e) =>
                          setEditDrafts((prev) => ({ ...prev, [item.item_id]: e.target.value }))
                        }
                        className="w-full p-2 rounded-lg border border-[#5F4A8B] text-xs text-[#18181B]"
                      />
                    ) : (
                      <div className="px-2.5 py-1.5 rounded-lg bg-[#DCFCE7]/60 text-[11px] text-[#166534]">
                        <strong>After:</strong> {currentDraft}
                      </div>
                    )}
                    <p className="text-[11px] text-[#575163]">
                      <strong>Reason:</strong> {item.rationale}
                    </p>
                    {item.missing_evidence_prompts && item.missing_evidence_prompts.length > 0 && (
                      <div className="px-2.5 py-1.5 rounded-lg bg-[#FEF8D4] text-[11px] text-[#92621A]">
                        <strong>Question:</strong> {item.missing_evidence_prompts[0]}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          recordDecision(isEditing ? "edit" : "accept", currentDraft);
                          applyAiItemToResume(item, currentDraft);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#174C3C] text-white text-[11px] font-bold border-none cursor-pointer"
                      >
                        <Check className="w-3 h-3" />
                        <span>Accept</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          recordDecision("reject");
                          setAiItems((prev) => prev.filter((x) => x.item_id !== item.item_id));
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white border border-[#E4E4E7] text-[#52525B] text-[11px] font-semibold cursor-pointer"
                      >
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(isEditing ? null : item.item_id);
                          setEditDrafts((prev) => ({
                            ...prev,
                            [item.item_id]: prev[item.item_id] ?? item.polished_text,
                          }));
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E4E4E7] text-[#52525B] text-[11px] font-semibold cursor-pointer"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>{isEditing ? "Preview" : "Edit"}</span>
                      </button>
                      <button
                        type="button"
                        disabled={isLoadingAi}
                        onClick={() =>
                          void runAiRewrite("field", {
                            sectionKey: item.section_key,
                            originalText: item.original_text,
                            targetPath: item.target_path,
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E4E4E7] text-[#5F4A8B] text-[11px] font-semibold cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Regenerate</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Deterministic Issues & Per-Bullet AI Rewrite Triggers */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#28252D] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#287A55]" />
                <span>
                  Deterministic Checks ({activeFixes.length}) · Hyrevix ATS (est.): {report.overall_score}/100
                </span>
              </span>
            </div>

            {activeFixes.length === 0 ? (
              <div className="bg-[#FFFFFF] rounded-2xl border border-[#BBF7D0] p-6 text-center space-y-1.5">
                <CheckCircle2 className="w-8 h-8 text-[#287A55] mx-auto" />
                <div className="text-sm font-bold text-[#28252D]">No Deterministic Mistakes Flagged</div>
                <p className="text-xs text-[#575163]">
                  Use &ldquo;Fix all (AI)&rdquo; above to polish bullets or summary with Groq &amp; Gemini.
                </p>
              </div>
            ) : (
              activeFixes.map((fix) => (
                <div
                  key={fix.id}
                  className="bg-[#FFFFFF] rounded-xl border border-[#E6DFEE] p-3.5 space-y-2 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-[#28252D]">{fix.title}</div>
                      <p className="text-[11px] text-[#575163] mt-0.5">{fix.explanation}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIgnoredIds((prev) => [...prev, fix.id])}
                      className="text-[10px] font-semibold text-[#716A6D] hover:text-[#28252D] cursor-pointer bg-transparent border-none shrink-0"
                    >
                      Dismiss
                    </button>
                  </div>

                  {fix.requires_user_input ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={userInputs[fix.id] || ""}
                        onChange={(e) =>
                          setUserInputs((prev) => ({ ...prev, [fix.id]: e.target.value }))
                        }
                        placeholder={fix.input_placeholder || "Enter verified detail..."}
                        className="flex-1 px-3 py-1.5 rounded-lg border border-[#D8CFE2] text-xs text-[#28252D]"
                      />
                      <button
                        type="button"
                        onClick={() => handleApplyDeterministicFix(fix)}
                        className="px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-[11px] font-bold border-none cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {fix.original_text && (
                        <div className="px-2.5 py-1.5 rounded-lg bg-[#FEF2F2] text-[11px] text-[#7F1D1D]">
                          <strong>Before:</strong> {fix.original_text}
                        </div>
                      )}
                      {fix.proposed_text && (
                        <div className="px-2.5 py-1.5 rounded-lg bg-[#DCFCE7]/60 text-[11px] text-[#166534]">
                          <strong>Suggested:</strong> {fix.proposed_text}
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateToSection(fix.target_path.section);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#575163] hover:text-[#5F4A8B] cursor-pointer bg-transparent border-none"
                        >
                          <span>Go to</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <div className="flex items-center gap-1.5">
                          {fix.original_text && (
                            <button
                              type="button"
                              disabled={isLoadingAi}
                              onClick={() =>
                                void runAiRewrite("field", {
                                  sectionKey: fix.target_path.section,
                                  originalText: fix.original_text,
                                  targetPath: fix.target_path as unknown as Record<string, unknown>,
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F2ECF9] text-[#5F4A8B] text-[11px] font-bold border-none cursor-pointer"
                            >
                              <Sparkles className="w-3 h-3" />
                              <span>AI Rewrite</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleApplyDeterministicFix(fix)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#5F4A8B] text-white text-[11px] font-bold border-none cursor-pointer"
                          >
                            <Check className="w-3 h-3" />
                            <span>Accept</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
