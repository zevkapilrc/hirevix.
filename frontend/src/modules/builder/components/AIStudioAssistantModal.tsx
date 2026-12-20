"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  X,
  Sparkles,
  Check,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  HelpCircle,
  CheckSquare,
  Square,
  ArrowRight,
  Cpu,
  PencilLine,
} from "lucide-react";
import toast from "react-hot-toast";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import {
  POLISH_MODE_OPTIONS,
  PolishChangeItem,
  PolishExecutionResponse,
  PolishModeId,
  PolishScope,
  applyPolishItemsToResumeData,
  computeWordDiff,
  mapLegacyAiMode,
  recordBuilderPolishDecision,
  requestBuilderAIPolish,
} from "../aiPolishEngine";

export type AIStudioMode =
  | "star_bullet"
  | "executive_summary"
  | "action_verbs"
  | "clarity_concise"
  | "grammar_polish"
  | "project_impact";

interface AIStudioAssistantModalProps {
  isOpen: boolean;
  originalText: string;
  sectionContext?: string;
  initialMode?: AIStudioMode | PolishModeId;
  onClose: () => void;
  onApply: (improvedText: string) => void;
  resumeData?: ResumeData;
  activeSectionKey?: string;
  onApplyResumeData?: (nextData: ResumeData) => void;
  jobDescription?: string;
}

const SECTION_KEY_MAP: Record<string, string> = {
  "personal information": "personalInfo",
  "personalinfo": "personalInfo",
  "professional summary": "summary",
  "summary": "summary",
  "work experience": "experience",
  "experience": "experience",
  "projects": "projects",
  "technical skills": "technicalSkills",
  "skills": "technicalSkills",
  "soft skills": "softSkills",
  "education": "education",
  "certifications": "certifications",
  "achievements": "achievements",
  "languages": "languages",
  "volunteer": "volunteer",
  "publications": "publications",
  "customsections": "customSections",
  "custom sections": "customSections",
};

function resolveCanonicalSectionKey(activeSectionKey?: string, sectionContext?: string): string {
  if (activeSectionKey && activeSectionKey.trim()) {
    const k = activeSectionKey.trim();
    if (SECTION_KEY_MAP[k.toLowerCase()]) return SECTION_KEY_MAP[k.toLowerCase()];
    return k;
  }
  if (sectionContext && sectionContext.trim()) {
    const mapped = SECTION_KEY_MAP[sectionContext.trim().toLowerCase()];
    if (mapped) return mapped;
  }
  return "summary";
}

export function AIStudioAssistantModal({
  isOpen,
  originalText,
  sectionContext = "Resume Content",
  initialMode = "star_bullet",
  onClose,
  onApply,
  resumeData,
  activeSectionKey,
  onApplyResumeData,
  jobDescription,
}: AIStudioAssistantModalProps) {
  const hasFieldText = Boolean(originalText && originalText.trim().length > 0);
  const canMultiScope = Boolean(resumeData && onApplyResumeData);

  const [mode, setMode] = useState<PolishModeId>(() => mapLegacyAiMode(initialMode));
  const [scope, setScope] = useState<PolishScope>(hasFieldText ? "field" : "section");
  const [customInstruction, setCustomInstruction] = useState<string>("");
  const [jdOverride, setJdOverride] = useState<string>(jobDescription || "");

  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState<PolishExecutionResponse | null>(null);
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [editedTexts, setEditedTexts] = useState<Record<string, string>>({});
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canonicalSectionKey = useMemo(
    () => resolveCanonicalSectionKey(activeSectionKey, sectionContext),
    [activeSectionKey, sectionContext]
  );

  // Sync open defaults
  useEffect(() => {
    if (!isOpen) return;
    setMode(mapLegacyAiMode(initialMode));
    setScope(originalText && originalText.trim().length > 0 ? "field" : canMultiScope ? "section" : "field");
    setErrorMsg(null);
    setEditingItemId(null);
  }, [isOpen, initialMode, originalText, canMultiScope]);

  const executePolish = async (
    targetMode: PolishModeId = mode,
    targetScope: PolishScope = scope,
    instructionText: string = customInstruction
  ) => {
    if (targetScope === "field" && (!originalText || !originalText.trim()) && !resumeData) {
      setErrorMsg("No text selected to polish. Choose Current Section or Full Resume scope.");
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const result = await requestBuilderAIPolish({
        resumeData,
        scope: targetScope,
        mode: targetMode,
        sectionKey: canonicalSectionKey,
        originalText: targetScope === "field" ? originalText : undefined,
        customInstruction: targetMode === "custom" ? instructionText : undefined,
        jobDescription: jdOverride.trim() || undefined,
      });

      setSession(result);
      const nextSelected: Record<string, boolean> = {};
      const nextEdited: Record<string, string> = {};
      for (const item of result.items) {
        nextEdited[item.item_id] = item.polished_text;
        const hasRealDiff =
          item.polished_text.trim() !== item.original_text.trim() && item.validation_passed;
        nextSelected[item.item_id] = hasRealDiff;
      }
      setSelectedIds(nextSelected);
      setEditedTexts(nextEdited);
      setEditingItemId(null);
      if (!result.success && result.error) {
        setErrorMsg(result.error);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "AI Polish request failed.");
    } finally {
      setIsLoading(false);
    }
  };

  // Run automatically whenever modal opens or scope/mode switches (unless Custom awaits input)
  useEffect(() => {
    if (!isOpen) return;
    if (mode === "custom" && !customInstruction.trim()) return;
    executePolish(mode, scope, customInstruction);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, mode, scope]);

  const items = session?.items || [];
  const acceptedCount = useMemo(
    () => items.filter((item) => selectedIds[item.item_id]).length,
    [items, selectedIds]
  );

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectAllChanged = (checked: boolean) => {
    const next: Record<string, boolean> = {};
    items.forEach((item) => {
      next[item.item_id] = checked && item.polished_text.trim() !== item.original_text.trim();
    });
    setSelectedIds(next);
  };

  const handleApplySelected = async () => {
    if (!session) return;
    const acceptedItems: PolishChangeItem[] = items
      .filter((item) => selectedIds[item.item_id])
      .map((item) => ({
        ...item,
        polished_text: (editedTexts[item.item_id] ?? item.polished_text).trim(),
      }))
      .filter((item) => item.polished_text.length > 0);

    if (acceptedItems.length === 0) {
      toast("No changes selected to apply.");
      onClose();
      return;
    }

    const acceptedIds = acceptedItems.map((i) => i.item_id);
    const rejectedIds = items.filter((i) => !selectedIds[i.item_id]).map((i) => i.item_id);
    void recordBuilderPolishDecision(session.session_id, acceptedIds, rejectedIds);

    if (scope === "field" && acceptedItems.length === 1 && !canMultiScope) {
      onApply(acceptedItems[0].polished_text);
      toast.success("AI polish applied. Press Ctrl+Z to undo.");
      onClose();
      return;
    }

    if (scope === "field" && acceptedItems.length === 1 && hasFieldText) {
      onApply(acceptedItems[0].polished_text);
      toast.success("AI polish applied to selected text.");
      onClose();
      return;
    }

    if (resumeData && onApplyResumeData) {
      const updatedResume = applyPolishItemsToResumeData(resumeData, acceptedItems);
      onApplyResumeData(updatedResume);
      toast.success(
        `Applied ${acceptedItems.length} polished ${acceptedItems.length === 1 ? "item" : "items"}. Press Ctrl+Z to undo.`
      );
      onClose();
      return;
    }

    onApply(acceptedItems[0].polished_text);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-[#0B090A]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Hirevix AI Polish Engine"
    >
      <div className="w-full max-w-4xl bg-[#FFFFFF] rounded-2xl shadow-2xl border border-[#DDD4E6] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 bg-[#FAF8FC] border-b border-[#E8DFF0] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-[#FEF8D4] flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-[15px] sm:text-base font-bold text-[#28252D] tracking-tight">
                  AI Polish Engine
                </h2>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FEF8D4] text-[#49376F] border border-[#E5D89B]">
                  {sectionContext}
                </span>
              </div>
              <p className="text-[11px] text-[#575163] truncate">
                Fact-checked enhancement via Hirevix AI Core — never invents numbers, employers, or skills
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Polish modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0]/60 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode & Scope Controls */}
        <div className="px-4 sm:px-6 py-3 bg-[#FFFFFF] border-b border-[#EFEAF4] space-y-2.5">
          {/* Scope Selector + Provider Tag */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center rounded-xl bg-[#F4F0F8] p-0.5 border border-[#E8DFF0]">
              {hasFieldText && (
                <button
                  type="button"
                  onClick={() => setScope("field")}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                    scope === "field"
                      ? "bg-[#5F4A8B] text-[#FFFFFF] shadow-2xs"
                      : "text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  Selected Text
                </button>
              )}
              {canMultiScope && (
                <>
                  <button
                    type="button"
                    onClick={() => setScope("section")}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      scope === "section"
                        ? "bg-[#5F4A8B] text-[#FFFFFF] shadow-2xs"
                        : "text-[#575163] hover:text-[#28252D]"
                    }`}
                  >
                    Current Section
                  </button>
                  <button
                    type="button"
                    onClick={() => setScope("full_resume")}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      scope === "full_resume"
                        ? "bg-[#5F4A8B] text-[#FFFFFF] shadow-2xs"
                        : "text-[#575163] hover:text-[#28252D]"
                    }`}
                  >
                    Full Resume
                  </button>
                </>
              )}
            </div>

            {session && (
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#575163] bg-[#F7F5F9] px-2.5 py-1 rounded-lg border border-[#E8DFF0]">
                <Cpu className="w-3 h-3 text-[#5F4A8B]" />
                <span>
                  {session.ai_provider} · {session.ai_model}
                </span>
                {session.used_fallback && (
                  <span className="ml-1 text-[#92621A] font-semibold">(Fallback)</span>
                )}
              </div>
            )}
          </div>

          {/* 7 Polish Modes */}
          <div className="flex flex-wrap gap-1.5">
            {POLISH_MODE_OPTIONS.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  title={m.shortDesc}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? "bg-[#5F4A8B] text-[#FFFFFF] border-[#5F4A8B] shadow-xs"
                      : "bg-[#FFFFFF] text-[#28252D] border-[#E4DCEB] hover:border-[#7966A0] hover:bg-[#FAF8FC]"
                  }`}
                >
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          {/* Custom Instruction Input + Optional Job Context for ATS mode */}
          {(mode === "custom" || mode === "ats_friendly") && (
            <div className="flex flex-col sm:flex-row gap-2 pt-0.5">
              {mode === "custom" && (
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    value={customInstruction}
                    onChange={(e) => setCustomInstruction(e.target.value)}
                    placeholder='e.g., "Make this project description clearer for a backend engineer role"'
                    className="flex-1 px-3 py-1.5 rounded-lg border border-[#D8CFE2] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                  />
                  <button
                    type="button"
                    onClick={() => executePolish("custom", scope, customInstruction)}
                    disabled={isLoading || !customInstruction.trim()}
                    className="px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-[#FFFFFF] text-xs font-semibold hover:bg-[#49376F] disabled:opacity-50 cursor-pointer shrink-0"
                  >
                    Run Custom
                  </button>
                </div>
              )}
              {mode === "ats_friendly" && (
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    value={jdOverride}
                    onChange={(e) => setJdOverride(e.target.value)}
                    placeholder="Optional: paste target role or JD keywords to prioritize verified terminology..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-[#D8CFE2] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                  />
                  <button
                    type="button"
                    onClick={() => executePolish("ats_friendly", scope, customInstruction)}
                    disabled={isLoading}
                    className="px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-[#FFFFFF] text-xs font-semibold hover:bg-[#49376F] disabled:opacity-50 cursor-pointer shrink-0"
                  >
                    Align
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#FAF8FC]">
          {/* Provider / Global Warnings */}
          {session?.provider_notice && (
            <div className="px-3 py-2 rounded-xl bg-[#FEF8D4]/70 border border-[#E5D89B] flex items-start gap-2 text-xs text-[#59471A]">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#92621A]" />
              <span>{session.provider_notice}</span>
            </div>
          )}

          {errorMsg && (
            <div className="px-3 py-2.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-2 text-xs text-[#991B1B]">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-center">
              <div className="w-10 h-10 rounded-full border-2 border-[#E8DFF0] border-t-[#5F4A8B] animate-spin" />
              <div>
                <p className="text-xs font-bold text-[#28252D]">
                  Polishing with {POLISH_MODE_OPTIONS.find((o) => o.id === mode)?.label} mode...
                </p>
                <p className="text-[11px] text-[#575163] mt-0.5">
                  Checking grammar, clarity, and strict factual grounding
                </p>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-10 text-center bg-[#FFFFFF] rounded-xl border border-[#E8DFF0] p-6">
              <p className="text-xs font-semibold text-[#28252D]">
                No editable text entries found for this scope yet.
              </p>
              <p className="text-[11px] text-[#575163] mt-1">
                Add content to your {sectionContext} or switch scope to Full Resume.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Bulk selection header for multi-item views */}
              {items.length > 1 && (
                <div className="flex items-center justify-between px-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#575163]">
                    Proposed Improvements ({items.length}) · {acceptedCount} Selected
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => selectAllChanged(true)}
                      className="text-[11px] font-semibold text-[#5F4A8B] hover:underline cursor-pointer"
                    >
                      Select All Changed
                    </button>
                    <button
                      type="button"
                      onClick={() => selectAllChanged(false)}
                      className="text-[11px] font-semibold text-[#575163] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}

              {items.map((item) => {
                const isSelected = Boolean(selectedIds[item.item_id]);
                const currentDraft = editedTexts[item.item_id] ?? item.polished_text;
                const isEditing = editingItemId === item.item_id;
                const hasDiff = currentDraft.trim() !== item.original_text.trim();
                const diff = computeWordDiff(item.original_text, currentDraft);

                return (
                  <div
                    key={item.item_id}
                    className={`rounded-xl border transition-all bg-[#FFFFFF] overflow-hidden ${
                      isSelected
                        ? "border-[#5F4A8B] shadow-xs"
                        : "border-[#E6DFEE] opacity-90"
                    }`}
                  >
                    {/* Item Header */}
                    <div className="px-4 py-2.5 bg-[#FBF9FD] border-b border-[#EFEAF4] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => toggleItem(item.item_id)}
                        className="flex items-center gap-2 text-left cursor-pointer min-w-0"
                      >
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-[#5F4A8B] shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-[#8D8599] shrink-0" />
                        )}
                        <span className="text-xs font-bold text-[#28252D] truncate">
                          {item.label}
                        </span>
                        {!hasDiff && (
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-[#F1EEF5] text-[#575163]">
                            Already clean
                          </span>
                        )}
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setEditingItemId(isEditing ? null : item.item_id)
                          }
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold text-[#5F4A8B] hover:bg-[#E8DFF0]/60 cursor-pointer"
                        >
                          <PencilLine className="w-3 h-3" />
                          <span>{isEditing ? "Done Editing" : "Edit Draft"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Side-by-Side Before / After Word Diff */}
                    <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EFEAF4]">
                      {/* Before */}
                      <div className="p-3.5 space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#716A6D] block">
                          Before (Original)
                        </span>
                        <p className="text-xs leading-relaxed text-[#46404D]">
                          {diff.originalSegments.map((seg, idx) => (
                            <span
                              key={idx}
                              className={
                                seg.type === "removed"
                                  ? "bg-[#FEE2E2] text-[#991B1B] line-through px-0.5 rounded-2xs"
                                  : ""
                              }
                            >
                              {seg.text}
                            </span>
                          ))}
                        </p>
                      </div>

                      {/* After */}
                      <div className="p-3.5 space-y-1.5 bg-[#FCFBFF]">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B] block">
                          After ({POLISH_MODE_OPTIONS.find((o) => o.id === mode)?.label})
                        </span>
                        {isEditing ? (
                          <textarea
                            value={currentDraft}
                            onChange={(e) => {
                              setEditedTexts((prev) => ({
                                ...prev,
                                [item.item_id]: e.target.value,
                              }));
                              setSelectedIds((prev) => ({ ...prev, [item.item_id]: true }));
                            }}
                            rows={4}
                            className="w-full p-2.5 rounded-lg border border-[#7966A0] text-xs text-[#28252D] leading-relaxed focus:outline-none bg-[#FFFFFF]"
                          />
                        ) : (
                          <p className="text-xs leading-relaxed text-[#28252D]">
                            {diff.polishedSegments.map((seg, idx) => (
                              <span
                                key={idx}
                                className={
                                  seg.type === "added"
                                    ? "bg-[#DCFCE7] text-[#166534] font-semibold px-0.5 rounded-2xs"
                                    : ""
                                }
                              >
                                {seg.text}
                              </span>
                            ))}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Rationale & Factual Validation Footer */}
                    <div className="px-4 py-2 bg-[#FAF8FC] border-t border-[#EFEAF4] space-y-1.5">
                      <div className="flex items-start justify-between gap-2 text-[11px] text-[#575163]">
                        <span className="flex items-center gap-1.5">
                          <ArrowRight className="w-3 h-3 text-[#5F4A8B] shrink-0" />
                          <span>{item.rationale}</span>
                        </span>
                      </div>

                      {item.warnings.length > 0 && (
                        <div className="flex items-start gap-1.5 text-[11px] text-[#92621A] bg-[#FEF8D4]/70 px-2.5 py-1.5 rounded-lg border border-[#E5D89B]">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{item.warnings.join(" ")}</span>
                        </div>
                      )}

                      {item.missing_evidence_prompts.length > 0 && (
                        <div className="flex items-start gap-1.5 text-[11px] text-[#49376F] bg-[#F2ECF9] px-2.5 py-1.5 rounded-lg border border-[#E0D4EF]">
                          <HelpCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#5F4A8B]" />
                          <span>
                            <strong>Optional evidence to strengthen impact:</strong>{" "}
                            {item.missing_evidence_prompts.join(" ")}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#FFFFFF] border-t border-[#E8DFF0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-[11px] text-[#575163]">
            <ShieldCheck className="w-4 h-4 text-[#287A55] shrink-0" />
            <span>Zero fabrication check active — review changes before applying</span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => executePolish(mode, scope, customInstruction)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#D8CFE2] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] hover:bg-[#FAF8FC] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>Regenerate</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#575163] hover:text-[#28252D] hover:bg-[#F5F2F8] cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleApplySelected}
              disabled={isLoading || acceptedCount === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] text-[#FFFFFF] text-xs font-bold hover:bg-[#49376F] disabled:opacity-50 shadow-xs cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>
                Apply {acceptedCount > 0 ? `(${acceptedCount})` : "Selected"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
