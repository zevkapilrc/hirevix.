"use client";

import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  ChevronDown,
  ChevronUp,
  Check,
  RotateCcw,
  Edit3,
  Eye,
  Lock,
  Tag,
  Search,
  CheckSquare,
  XSquare,
} from "lucide-react";
import type { IssueItem } from "../../data/mockSplitViewData";

interface CenterFindingsFeedProps {
  aiSummary: string;
  nextBestAction: {
    title: string;
    gain: number;
    issueId: string;
  };
  issues: IssueItem[];
  appliedFixIds: string[];
  ignoredFixIds: string[];
  activeIssueId: string | null;
  onSelectIssue: (issue: IssueItem) => void;
  onHoverIssue: (issueId: string | null) => void;
  onToggleApplyFix: (id: string) => void;
  onIgnoreFix: (id: string) => void;
  onEditManually: (issue: IssueItem) => void;
  onApplyAll: () => void;
  onUndoLast: () => void;
  filterCategory: string | null;
  onSelectCategoryFilter: (cat: string | null) => void;
  keywordsData: {
    matched: { keyword: string; count: number }[];
    missing: { keyword: string; importance: string; suggestion: string }[];
  };
  sectionScores: {
    id: string;
    title: string;
    score: number;
    status: string;
  }[];
}

export function CenterFindingsFeed({
  aiSummary,
  nextBestAction,
  issues,
  appliedFixIds,
  ignoredFixIds,
  activeIssueId,
  onSelectIssue,
  onHoverIssue,
  onToggleApplyFix,
  onIgnoreFix,
  onEditManually,
  onApplyAll,
  onUndoLast,
  filterCategory,
  onSelectCategoryFilter,
  keywordsData,
  sectionScores,
}: CenterFindingsFeedProps) {
  // Accordion open states (default: all open)
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    content: true,
    impact: true,
    skills: true,
    ats: true,
  });

  const toggleAccordion = (cat: string) => {
    setOpenAccordions((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  // Filter issues by category if selected
  const visibleIssues = issues.filter((iss) => {
    if (filterCategory && iss.groupId !== filterCategory) return false;
    return true;
  });

  // Group visible issues by group
  const groupedIssues = {
    content: visibleIssues.filter((i) => i.groupId === "content"),
    impact: visibleIssues.filter((i) => i.groupId === "impact"),
    skills: visibleIssues.filter((i) => i.groupId === "skills"),
    ats: visibleIssues.filter((i) => i.groupId === "ats"),
  };

  const openIssuesCount = issues.filter(
    (i) => !appliedFixIds.includes(i.id) && !ignoredFixIds.includes(i.id)
  ).length;

  return (
    <div className="flex-1 min-w-0 max-w-4xl p-5 lg:p-7 space-y-7 overflow-y-auto">
      
      {/* ── 1. Top AI Summary Card & Next Best Action ── */}
      <div className="space-y-4">
        
        {/* AI Summary Card */}
        <div className="p-5 sm:p-6 rounded-[24px] bg-[var(--surface)] border border-[var(--border)] shadow-[var(--shadow-soft)] relative overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[var(--wine-600)]" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--wine-600)] m-0">
              Executive Evaluation Summary
            </h3>
          </div>
          <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed m-0 font-medium">
            {aiSummary}
          </p>
        </div>

        {/* Next Best Action Card with Estimated Gain */}
        <div className="p-5 rounded-[22px] bg-[var(--wine-50)] border border-[var(--wine-200)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[var(--wine-700)] bg-[var(--wine-100)] px-2.5 py-0.5 rounded-full border border-[var(--wine-300)]">
                Do This First
              </span>
              <span className="text-xs font-bold text-[var(--wine-700)] font-mono tabular-nums">
                +{nextBestAction.gain} pts est. gain
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[var(--wine-900)] m-0">
              {nextBestAction.title}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const target = issues.find((i) => i.id === nextBestAction.issueId);
              if (target) {
                onSelectIssue(target);
                onToggleApplyFix(target.id);
              }
            }}
            className="shrink-0 px-4 py-2 rounded-full bg-[var(--wine-600)] hover:bg-[var(--wine-700)] text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <span>Apply priority fix</span>
            <ArrowRight size={13} />
          </button>
        </div>

      </div>

      {/* ── 2. Batch Fix Controls (Accept All / Undo) ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] text-xs">
        <div className="flex items-center gap-2 text-[var(--text-2)] font-medium">
          <span>
            <strong className="text-[var(--text)] tabular-nums">{openIssuesCount}</strong> open suggestions remaining
          </span>
          {appliedFixIds.length > 0 && (
            <span className="text-[var(--wine-600)] font-semibold tabular-nums">
              &bull; {appliedFixIds.length} applied
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {appliedFixIds.length > 0 && (
            <button
              type="button"
              onClick={onUndoLast}
              className="px-3 py-1.5 rounded-full bg-[var(--surface)] hover:bg-[var(--border)] text-[var(--text-2)] hover:text-[var(--text)] font-semibold transition-colors cursor-pointer border border-[var(--border)] flex items-center gap-1"
            >
              <RotateCcw size={12} />
              <span>Undo last</span>
            </button>
          )}

          <button
            type="button"
            onClick={onApplyAll}
            className="px-4 py-1.5 rounded-full bg-[var(--wine-600)] hover:bg-[var(--wine-700)] text-white font-semibold transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
          >
            <Check size={13} />
            <span>Apply all verified fixes</span>
          </button>
        </div>
      </div>

      {/* ── 3. Categorized Findings Accordions ── */}
      <div className="space-y-6">
        {[
          { key: "impact", title: "Impact & STAR Bullet Rewrites", items: groupedIssues.impact },
          { key: "content", title: "Content Strength & Word Choice", items: groupedIssues.content },
          { key: "skills", title: "Technical Skills & Competency Gaps", items: groupedIssues.skills },
          { key: "ats", title: "ATS Formatting & Normalization", items: groupedIssues.ats },
        ].map((group) => {
          if (group.items.length === 0) return null;
          const isOpen = openAccordions[group.key] ?? true;

          return (
            <section key={group.key} className="space-y-3">
              {/* Category Accordion Header */}
              <button
                type="button"
                onClick={() => toggleAccordion(group.key)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--border)]/60 text-xs font-bold text-[var(--text)] transition-colors cursor-pointer border border-[var(--hairline)]"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-2">
                  <span>{group.title}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--surface)] text-[var(--text-2)] border border-[var(--border)] tabular-nums">
                    {group.items.length}
                  </span>
                </div>
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {/* Accordion Items List */}
              {isOpen && (
                <div className="space-y-4 pt-1">
                  {group.items.map((issue) => {
                    const isApplied = appliedFixIds.includes(issue.id);
                    const isIgnored = ignoredFixIds.includes(issue.id);
                    const isActive = activeIssueId === issue.id;

                    return (
                      <div
                        key={issue.id}
                        id={`finding-card-${issue.id}`}
                        onMouseEnter={() => onHoverIssue(issue.id)}
                        onMouseLeave={() => onHoverIssue(null)}
                        onClick={() => onSelectIssue(issue)}
                        className={`p-5 rounded-[22px] border transition-all cursor-pointer relative ${
                          isActive
                            ? "bg-[var(--surface)] border-[var(--wine-500)] shadow-md ring-1 ring-[var(--wine-400)]/40"
                            : isApplied
                            ? "bg-[var(--surface)] border-[var(--success)]/40 opacity-90"
                            : isIgnored
                            ? "bg-[var(--surface-2)] border-[var(--border)] opacity-50"
                            : "bg-[var(--surface)] border-[var(--border)] shadow-[var(--shadow-soft)] hover:border-[var(--wine-300)]"
                        }`}
                      >
                        {/* Header: Severity pill, Title, Points */}
                        <div className="flex items-start justify-between gap-3 mb-2.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                                issue.severity === "high"
                                  ? "bg-[var(--danger-bg)] text-[var(--danger)] border border-[var(--danger)]/30"
                                  : issue.severity === "medium"
                                  ? "bg-[var(--warning-bg)] text-[var(--warning)] border border-[var(--warning)]/30"
                                  : "bg-[var(--info-bg)] text-[var(--info)] border border-[var(--info)]/30"
                              }`}
                            >
                              {issue.severity === "high" ? "Critical" : issue.severity === "medium" ? "Important" : "Nice-to-have"}
                            </span>

                            <h4 className="text-sm font-bold text-[var(--text)] m-0">
                              {issue.title}
                            </h4>
                          </div>

                          <span className="text-xs font-mono font-bold text-[var(--wine-600)] bg-[var(--wine-50)] px-2.5 py-0.5 rounded-full border border-[var(--wine-200)] shrink-0 tabular-nums">
                            {issue.categoryImpact}
                          </span>
                        </div>

                        {/* Plain-English Why it Matters */}
                        <p className="text-xs text-[var(--text-2)] leading-relaxed m-0 mb-3.5">
                          {issue.whyItMatters}
                        </p>

                        {/* THE EVIDENCE (Exact Snippet Highlighted with Line Number) */}
                        <div className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] text-xs mb-3.5">
                          <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[var(--text-3)] uppercase tracking-wider mb-1">
                            <span>Resume Evidence (Line {issue.resumeLine})</span>
                            <Eye size={12} className="text-[var(--wine-500)]" />
                          </div>
                          <blockquote className="m-0 text-xs font-mono text-[var(--text)] border-l-2 border-[var(--wine-500)] pl-2.5 py-0.5 italic">
                            &quot;{issue.currentQuote}&quot;
                          </blockquote>
                        </div>

                        {/* Suggested Fix (Before/After Diff with [add your number] Placeholder) */}
                        <div className="space-y-1.5 p-3.5 rounded-xl bg-[var(--wine-50)]/40 border border-[var(--wine-100)] text-xs mb-4">
                          <span className="text-[10.5px] font-mono font-bold text-[var(--wine-700)] uppercase tracking-wider block">
                            Suggested Direction: {issue.betterDirection}
                          </span>

                          <div className="space-y-2 mt-2 font-sans">
                            {/* Before */}
                            <div className="flex items-start gap-2 p-2 rounded-lg bg-[var(--danger-bg)] text-[var(--danger)] text-xs">
                              <span className="font-mono font-bold text-[10px] shrink-0 uppercase">Before:</span>
                              <span className="line-through">{issue.diff.removed}</span>
                            </div>

                            {/* After */}
                            <div className="flex items-start gap-2 p-2 rounded-lg bg-[var(--success-bg)] text-[var(--text)] text-xs">
                              <span className="font-mono font-bold text-[10px] text-[var(--success)] shrink-0 uppercase">After:</span>
                              <div className="leading-relaxed font-medium">
                                {issue.diff.added.split(/(\[add[^\]]*\])/g).map((part, pidx) => {
                                  if (part.startsWith("[add") && part.endsWith("]")) {
                                    return (
                                      <span
                                        key={pidx}
                                        className="font-mono font-bold text-[var(--wine-700)] bg-[var(--wine-100)] px-1.5 py-0.5 rounded border border-[var(--wine-300)] mx-0.5"
                                      >
                                        {part}
                                      </span>
                                    );
                                  }
                                  return <span key={pidx}>{part}</span>;
                                })}
                              </div>
                            </div>
                          </div>

                          {issue.cautionNote && (
                            <p className="text-[11px] text-[var(--text-2)] m-0 mt-1 italic">
                              ⚠️ {issue.cautionNote}
                            </p>
                          )}
                        </div>

                        {/* Action Buttons: Apply Fix, Edit Manually, Ignore */}
                        <div className="flex items-center justify-between pt-2 border-t border-[var(--hairline)]">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleApplyFix(issue.id);
                              }}
                              className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
                                isApplied
                                  ? "bg-[var(--success)] text-white shadow-xs"
                                  : "bg-[var(--wine-600)] hover:bg-[var(--wine-700)] text-white shadow-xs"
                              }`}
                            >
                              <Check size={13} />
                              <span>{isApplied ? "Applied (Undo)" : "Apply Fix"}</span>
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onEditManually(issue);
                              }}
                              className="px-3.5 py-1.5 rounded-full bg-[var(--surface-2)] hover:bg-[var(--border)] text-[var(--text)] text-xs font-semibold border border-[var(--border)] transition-colors cursor-pointer flex items-center gap-1"
                            >
                              <Edit3 size={12} />
                              <span>Edit manually</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onIgnoreFix(issue.id);
                            }}
                            className="text-xs text-[var(--text-3)] hover:text-[var(--text)] font-medium cursor-pointer bg-transparent border-0 p-1"
                          >
                            {isIgnored ? "Restore" : "Ignore"}
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* ── 4. Keywords & Skills Gap Panel ── */}
      <div className="p-6 rounded-[24px] bg-[var(--surface)] border border-[var(--border)] shadow-[var(--shadow-soft)] space-y-4">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--wine-600)] block mb-1">
            Competency Calibration
          </span>
          <h3 className="text-lg font-bold text-[var(--text)] tracking-tight m-0">
            Keyword Alignment vs Target Requirements
          </h3>
          <p className="text-xs text-[var(--text-2)] mt-0.5 m-0">
            Enterprise applicant tracking systems filter candidate pipelines by exact keyword presence.
          </p>
        </div>

        {/* Matched Chips */}
        <div>
          <span className="text-xs font-bold text-[var(--success)] block mb-2">
            ✓ Found in Resume ({keywordsData.matched.length})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {keywordsData.matched.map((kw) => (
              <span
                key={kw.keyword}
                className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--success-bg)] text-[var(--success)] border border-[var(--success)]/20"
              >
                {kw.keyword} ({kw.count}x)
              </span>
            ))}
          </div>
        </div>

        {/* Missing Chips */}
        <div className="pt-2 border-t border-[var(--hairline)]">
          <span className="text-xs font-bold text-[var(--danger)] block mb-2">
            ✗ Missing High-Priority Keywords ({keywordsData.missing.length})
          </span>
          <div className="space-y-2">
            {keywordsData.missing.map((kw) => (
              <div
                key={kw.keyword}
                className="p-3 rounded-xl bg-[var(--danger-bg)] border border-[var(--danger)]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-mono font-bold text-[var(--danger)] block">
                    {kw.keyword} &bull; Priority: {kw.importance}
                  </span>
                  <span className="text-xs text-[var(--text-2)] mt-0.5 block">
                    {kw.suggestion}
                  </span>
                </div>
                <span className="text-[11px] text-[var(--wine-700)] font-semibold shrink-0">
                  Target Competency
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 5. Section-by-Section Scorecards ── */}
      <div className="p-6 rounded-[24px] bg-[var(--surface)] border border-[var(--border)] shadow-[var(--shadow-soft)] space-y-4">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--wine-600)] block mb-1">
            Structural Audit
          </span>
          <h3 className="text-lg font-bold text-[var(--text)] tracking-tight m-0">
            Section-by-Section Health Cards
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sectionScores.map((sec) => (
            <div
              key={sec.id}
              className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] text-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-[var(--text)]">{sec.title}</span>
                  <span className="font-mono font-bold text-[var(--wine-600)] tabular-nums">
                    {sec.score}/100
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--wine-600)]"
                    style={{ width: `${sec.score}%` }}
                  />
                </div>
              </div>
              <span className="text-[11px] text-[var(--text-2)] mt-2 font-medium">
                {sec.status}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
