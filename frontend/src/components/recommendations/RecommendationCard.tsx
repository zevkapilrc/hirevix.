"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Compass,
  Code2,
  GraduationCap,
  FolderGit2,
  FileText,
  MessagesSquare,
  Briefcase,
  Wrench,
  Bookmark,
  X,
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle2,
  MoreHorizontal,
  Flame,
  Check
} from "lucide-react";
import {
  RecommendationItemDTO,
  RecommendationCategory,
  RecommendationPriority,
  RecommendationFeedbackType,
} from "../../types/recommendation";

interface RecommendationCardProps {
  item: RecommendationItemDTO;
  onSave?: (id: number) => void;
  onDismiss?: (id: number) => void;
  onComplete?: (id: number) => void;
  onFeedback?: (id: number, type: RecommendationFeedbackType) => void;
  className?: string;
}

export function RecommendationCard({
  item,
  onSave,
  onDismiss,
  onComplete,
  onFeedback,
  className = "",
}: RecommendationCardProps) {
  const [isSaved, setIsSaved] = useState(item.lifecycle_state === "saved");
  const [showFeedbackMenu, setShowFeedbackMenu] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState<string | null>(null);

  const getCategoryMeta = (cat: RecommendationCategory) => {
    switch (cat) {
      case "career":
        return { label: "Career", icon: Compass, color: "text-[#6941F5] bg-[#F0ECFF] border-[#E9E2FF]" };
      case "skills":
        return { label: "Skills", icon: Code2, color: "text-blue-700 bg-blue-50 border-blue-200" };
      case "learning":
        return { label: "Learning", icon: GraduationCap, color: "text-emerald-700 bg-emerald-50 border-emerald-200" };
      case "projects":
        return { label: "Project", icon: FolderGit2, color: "text-amber-700 bg-amber-50 border-amber-200" };
      case "resume":
        return { label: "Resume", icon: FileText, color: "text-indigo-700 bg-indigo-50 border-indigo-200" };
      case "interview":
        return { label: "Interview", icon: MessagesSquare, color: "text-rose-700 bg-rose-50 border-rose-200" };
      case "jobs":
        return { label: "Job Opportunity", icon: Briefcase, color: "text-cyan-700 bg-cyan-50 border-cyan-200" };
      case "tools":
        return { label: "Platform Tool", icon: Wrench, color: "text-purple-700 bg-purple-50 border-purple-200" };
      default:
        return { label: "Action", icon: Sparkles, color: "text-[#17143F] bg-gray-100 border-gray-200" };
    }
  };

  const catMeta = getCategoryMeta(item.category);
  const CategoryIcon = catMeta.icon;

  const handleSaveToggle = () => {
    const next = !isSaved;
    setIsSaved(next);
    if (onSave) onSave(item.id);
  };

  const handleFeedbackSelect = (type: RecommendationFeedbackType) => {
    setShowFeedbackMenu(false);
    setFeedbackSent(type);
    if (onFeedback) onFeedback(item.id, type);
    if (type === "not_relevant" || type === "already_completed" || type === "not_interested") {
      if (onDismiss) onDismiss(item.id);
    }
  };

  return (
    <div
      data-testid={`rec-card-${item.candidate_id}`}
      className={`group relative flex flex-col justify-between p-5 bg-white rounded-2xl border border-[#E9E2FF] hover:border-[#6941F5]/50 hover:shadow-md transition-all duration-200 select-none ${className}`}
    >
      <div>
        {/* ── Top Header Row: Category Badge + Priority / Score + Secondary Actions ── */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${catMeta.color}`}
            >
              <CategoryIcon className="w-3 h-3" />
              <span>{catMeta.label}</span>
            </span>

            {item.priority === "critical" && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                <span>Critical</span>
              </span>
            )}

            {item.priority === "high" && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">
                <Flame className="w-3 h-3 text-amber-600" />
                <span>High Impact</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {/* Relevance Score Pill */}
            {item.relevance_score > 0 && (
              <span className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-bold text-[#6941F5]">
                {Math.round(item.relevance_score)}% Match
              </span>
            )}

            {/* Save Bookmark */}
            <button
              type="button"
              data-testid="recommendation-card-bookmark"
              onClick={handleSaveToggle}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer border-none bg-transparent ${
                isSaved ? "text-[#6941F5] hover:text-[#5427D9]" : "text-gray-400 hover:text-[#17143F]"
              }`}
              title={isSaved ? "Remove from saved" : "Save recommendation"}
              aria-label="Bookmark"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? "fill-[#6941F5]" : ""}`} />
            </button>

            {/* Feedback & Options Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowFeedbackMenu(!showFeedbackMenu)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-[#17143F] transition-colors cursor-pointer border-none bg-transparent"
                title="Feedback options"
                aria-label="Feedback options"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>

              {showFeedbackMenu && (
                <div className="absolute right-0 top-full mt-1 w-44 rounded-xl bg-white border border-[#E9E2FF] shadow-xl py-1 z-30 text-xs animate-in fade-in zoom-in-95 duration-100">
                  <button
                    type="button"
                    onClick={() => handleFeedbackSelect("not_relevant")}
                    className="w-full px-3 py-1.5 text-left text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F] cursor-pointer border-none bg-transparent"
                  >
                    Not relevant to me
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFeedbackSelect("already_completed")}
                    className="w-full px-3 py-1.5 text-left text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F] cursor-pointer border-none bg-transparent"
                  >
                    Already completed
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFeedbackSelect("more_like_this")}
                    className="w-full px-3 py-1.5 text-left text-[#6941F5] hover:bg-[#F0ECFF] font-semibold cursor-pointer border-none bg-transparent"
                  >
                    More like this
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFeedbackSelect("report_inaccurate")}
                    className="w-full px-3 py-1.5 text-left text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer border-none bg-transparent"
                  >
                    Report inaccurate
                  </button>
                </div>
              )}
            </div>

            {/* Dismiss X */}
            {onDismiss && (
              <button
                type="button"
                onClick={() => onDismiss(item.id)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer border-none bg-transparent"
                title="Dismiss recommendation"
                aria-label="Dismiss recommendation"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* ── Title & Subtitle ── */}
        <h3 className="text-sm sm:text-base font-bold text-[#17143F] leading-snug group-hover:text-[#6941F5] transition-colors">
          {item.title}
        </h3>
        {item.subtitle && (
          <p className="text-xs text-[#51607A] font-medium mt-0.5">{item.subtitle}</p>
        )}

        {/* ── Description ── */}
        <p className="text-xs text-[#51607A] leading-relaxed mt-2 line-clamp-3">
          {item.description}
        </p>

        {/* ── Grounded Explanation Citation ── */}
        {item.explanation && (
          <div className="mt-3 p-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-start gap-2 text-[11px] text-[#51607A]">
            <Sparkles className="w-3.5 h-3.5 text-[#6941F5] shrink-0 mt-0.5" />
            <p className="leading-snug">
              <span className="font-semibold text-[#17143F]">Why: </span>
              {item.explanation}
            </p>
          </div>
        )}

        {/* ── Metadata Tags ── */}
        {item.metadata && (
          <div className="flex items-center gap-1.5 flex-wrap mt-3">
            {item.metadata.provider && (
              <span className="text-[10px] font-semibold text-[#51607A] bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-md">
                {item.metadata.provider}
              </span>
            )}
            {item.metadata.salary && (
              <span className="text-[10px] font-semibold text-[#10B981] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                {item.metadata.salary}
              </span>
            )}
            {item.metadata.topic && (
              <span className="text-[10px] font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-md">
                {item.metadata.topic}
              </span>
            )}
            {item.metadata.deliverables && (
              <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                Production Deliverables
              </span>
            )}
          </div>
        )}
      </div>

      {/* ── Footer Action Button ── */}
      <div className="pt-4 mt-3 border-t border-[#E9E2FF] flex items-center justify-between gap-3">
        {feedbackSent ? (
          <span className="text-[11px] font-semibold text-[#10B981] flex items-center gap-1">
            <Check className="w-3.5 h-3.5" />
            <span>Feedback recorded</span>
          </span>
        ) : (
          <span className="text-[10px] text-[#51607A]/80 font-medium">
            {item.source_module.toUpperCase()} Intelligence
          </span>
        )}

        <div className="flex items-center gap-2">
          {onComplete && (
            <button
              type="button"
              onClick={() => onComplete(item.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#51607A] border border-[#E9E2FF] text-xs font-semibold transition-all cursor-pointer"
              title="Mark completed"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="hidden sm:inline">Done</span>
            </button>
          )}

          <Link
            href={item.action_url}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all shadow-2xs hover:shadow-xs group cursor-pointer"
          >
            <span>{item.action_label}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
