"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Edit3,
  Check,
  Lock,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  IssueItem,
  SectionKey,
  CategoryGroupId,
  WHATS_ALREADY_GOOD,
} from "../../data/mockSplitViewData";

interface RightContextualReviewProps {
  selectedSection: SectionKey;
  selectedGroup: CategoryGroupId;
  activeIssue: IssueItem | null;
  issues: IssueItem[];
  appliedFixIds: string[];
  ignoredFixIds: string[];
  onSelectIssue: (issue: IssueItem) => void;
  onApplyFix: (id: string) => void;
  onIgnoreFix: (id: string) => void;
  onEditManually: (issue: IssueItem) => void;
}

export function RightContextualReview({
  selectedSection,
  selectedGroup,
  activeIssue,
  issues,
  appliedFixIds,
  ignoredFixIds,
  onSelectIssue,
  onApplyFix,
  onIgnoreFix,
  onEditManually,
}: RightContextualReviewProps) {
  const [showAlreadyGood, setShowAlreadyGood] = useState(true);

  // Issues in current selected section
  const sectionIssues = issues.filter(
    (i) => i.sectionKey === selectedSection && !ignoredFixIds.includes(i.id)
  );

  const openSectionIssues = sectionIssues.filter((i) => !appliedFixIds.includes(i.id));

  // Capitalize section name
  const sectionDisplayName =
    selectedSection.charAt(0).toUpperCase() + selectedSection.slice(1);

  return (
    <aside className="w-full lg:w-[28%] xl:w-[30%] shrink-0 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto bg-white border-l border-[#E7E3F5] p-4 sm:p-5 flex flex-col justify-between space-y-6 select-none">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-[#E7E3F5]">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
            Improve
          </h2>
          <span className="text-[11px] text-[#51607A]">
            Contextual AI Review
          </span>
        </div>

        {/* 17. Category Review Overview (Clean editorial list) */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <h3 className="text-xs font-semibold text-[#1C1917]">
              {sectionDisplayName} Review
            </h3>
            <span className="text-[11px] text-[#6B6585]">
              {openSectionIssues.length}{" "}
              {openSectionIssues.length === 1 ? "improvement" : "improvements"}
            </span>
          </div>

          {sectionIssues.length === 0 ? (
            <div className="p-3 bg-[#FAFAF8] rounded-lg border border-[#E7E3F5] text-xs text-[#6B6585]">
              Zero issues identified in {sectionDisplayName}. All checks validated.
            </div>
          ) : (
            <div className="space-y-1.5">
              {sectionIssues.map((iss, idx) => {
                const isSelected = activeIssue?.id === iss.id;
                const isApplied = appliedFixIds.includes(iss.id);

                return (
                  <button
                    key={iss.id}
                    onClick={() => onSelectIssue(iss)}
                    className={`w-full text-left p-2.5 rounded-lg border transition-all flex items-center justify-between text-xs ${
                      isSelected
                        ? "bg-[#6941F5]/5 border-[#6941F5] shadow-2xs"
                        : "bg-white border-[#E7E3F5] hover:border-stone-300"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[10px] text-[#51607A] w-4 font-semibold">
                        0{idx + 1}
                      </span>
                      <span
                        className={`truncate ${
                          isApplied
                            ? "line-through text-[#51607A]"
                            : isSelected
                            ? "font-semibold text-[#1C1917]"
                            : "text-[#1C1917]"
                        }`}
                      >
                        {iss.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      {isApplied ? (
                        <span className="text-[11px] font-semibold text-[#16A34A]">
                          Applied
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-[#6941F5] bg-[#6941F5]/10 px-1.5 py-0.2 rounded">
                          +{iss.pointsGain} potential
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 14. Contextual AI Review Panel for Active Issue */}
        {activeIssue && (
          <div className="rounded-xl border border-[#E7E3F5] bg-[#FAFAF8] p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5]">
                {activeIssue.title}
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white border border-[#E7E3F5] text-[#1C1917]">
                Line {activeIssue.resumeLine}
              </span>
            </div>

            {/* Current Text */}
            <div className="space-y-1">
              <span className="text-[11px] font-medium text-[#51607A] uppercase tracking-wider">
                Current in resume
              </span>
              <blockquote className="text-xs text-[#6B6585] bg-white p-2.5 rounded-lg border border-[#E7E3F5] italic">
                &ldquo;{activeIssue.currentQuote}&rdquo;
              </blockquote>
            </div>

            {/* Why This Matters */}
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-[#1C1917]">
                Why this matters
              </span>
              <p className="text-xs text-[#6B6585] leading-relaxed">
                {activeIssue.whyItMatters}
              </p>
            </div>

            {/* Better Direction */}
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-[#1C1917]">
                Better direction
              </span>
              <p className="text-xs text-[#1C1917] font-medium">
                Show: {activeIssue.betterDirection}
              </p>
            </div>

            {/* 15. AI Suggestion Diff */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-[#1C1917]">
                AI suggestion
              </span>

              {activeIssue.isPro ? (
                /* Elegant Pro preview */
                <div className="p-3 bg-white rounded-lg border border-[#E7E3F5] space-y-2 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#1C1917]">
                    <Lock className="w-3.5 h-3.5 text-[#6941F5]" />
                    <span>Hirevix Pro Recommendation</span>
                  </div>
                  <p className="text-[11px] text-[#6B6585]">
                    Advanced cloud and container infrastructure rewrites are unlocked with Pro.
                  </p>
                  <button
                    onClick={() => alert("Pro membership details are accessible in workspace settings.")}
                    className="px-3 py-1 bg-[#6941F5] text-white text-xs font-semibold rounded hover:bg-[#5B3FD9]"
                  >
                    Unlock Pro Features
                  </button>
                </div>
              ) : (
                <div className="rounded-lg border border-[#E7E3F5] bg-white overflow-hidden text-xs">
                  {/* Subtle red removed line */}
                  <div className="bg-[#B42318]/5 text-[#B42318] p-2.5 border-b border-[#E7E3F5] leading-relaxed">
                    <span className="line-through">{activeIssue.diff.removed}</span>
                  </div>

                  {/* Subtle green added line */}
                  <div className="bg-[#16A34A]/5 text-[#1C1917] p-2.5 leading-relaxed font-normal">
                    {activeIssue.diff.added}
                  </div>
                </div>
              )}

              {/* Caution note */}
              <div className="text-[11px] text-[#B45309] flex items-start gap-1.5 pt-1">
                <AlertCircle className="w-3 h-3 shrink-0 mt-0.5" />
                <span>{activeIssue.cautionNote}</span>
              </div>
            </div>

            {/* Action Buttons */}
            {!activeIssue.isPro && (
              <div className="pt-2 flex items-center justify-between border-t border-[#E7E3F5]">
                <div className="flex items-center gap-2">
                  {appliedFixIds.includes(activeIssue.id) ? (
                    <button
                      onClick={() => onApplyFix(activeIssue.id)}
                      className="px-3 py-1.5 bg-[#16A34A] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Suggestion applied</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => onApplyFix(activeIssue.id)}
                      className="px-3.5 py-1.5 bg-[#6941F5] hover:bg-[#5B3FD9] text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
                    >
                      Apply suggestion
                    </button>
                  )}

                  <button
                    onClick={() => onEditManually(activeIssue)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#6B6585] hover:text-[#1C1917] bg-white hover:bg-stone-50 border border-[#E7E3F5] flex items-center gap-1"
                  >
                    <Edit3 className="w-3 h-3 text-[#51607A]" />
                    <span>Edit manually</span>
                  </button>
                </div>

                <button
                  onClick={() => onIgnoreFix(activeIssue.id)}
                  className="text-xs text-[#51607A] hover:text-[#1C1917] font-medium"
                >
                  Ignore
                </button>
              </div>
            )}
          </div>
        )}

        {/* 19. "What's already good" (Builds trust) */}
        <div className="pt-2">
          <button
            onClick={() => setShowAlreadyGood(!showAlreadyGood)}
            className="w-full flex items-center justify-between text-xs font-semibold text-[#1C1917] pb-1.5 border-b border-[#E7E3F5]"
          >
            <span>What you&apos;re already doing well</span>
            {showAlreadyGood ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#51607A]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#51607A]" />
            )}
          </button>

          {showAlreadyGood && (
            <ul className="mt-2.5 space-y-2 text-xs text-[#6B6585]">
              {WHATS_ALREADY_GOOD.map((good, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-[#16A34A] font-bold select-none shrink-0">✓</span>
                  <span>{good}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Footer Branding */}
      <div className="pt-4 border-t border-[#E7E3F5] text-[11px] text-[#51607A] flex items-center justify-between">
        <span>Hirevix Intelligent Editorial Engine</span>
        <ShieldCheck className="w-3.5 h-3.5 text-[#6941F5]" />
      </div>
    </aside>
  );
}
