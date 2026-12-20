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
        return { label: "Career", icon: Compass, color: "text-[#5F4A8B] bg-[#E8DFF0] border-[#E6E1EC]" };
      case "skills":
        return { label: "Skills", icon: Code2, color: "text-[#5F4A8B] bg-[#E8DFF0] border-[#E6E1EC]" };
      case "learning":
        return { label: "Learning", icon: GraduationCap, color: "text-[#287A55] bg-[#ECF5F0] border-[#CBE3D6]" };
      case "projects":
        return { label: "Project", icon: FolderGit2, color: "text-[#5F4A8B] bg-[#FEF8D4] border-[#E6E1EC]/35" };
      case "resume":
        return { label: "Resume", icon: FileText, color: "text-[#5F4A8B] bg-[#E8DFF0] border-[#E6E1EC]" };
      case "interview":
        return { label: "Interview", icon: MessagesSquare, color: "text-[#B74747] bg-[#FDF0F0] border-[#F2D2D2]/50" };
      case "jobs":
        return { label: "Job Opportunity", icon: Briefcase, color: "text-cyan-700 bg-cyan-50 border-cyan-200" };
      case "tools":
        return { label: "Platform Tool", icon: Wrench, color: "text-forest-700 bg-[#E8DFF0] border-sage-200" };
      default:
        return { label: "Action", icon: Sparkles, color: "text-[#28252D] bg-[#FFFFFF] border-[#E6E1EC]" };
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
      className={`group relative flex flex-col justify-between p-5 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] hover:border-[#5F4A8B]/50 hover:shadow-md transition-all duration-200 select-none ${className}`}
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
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                <span>Critical</span>
              </span>
            )}

            {item.priority === "high" && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35 text-[10px] font-bold">
                <Flame className="w-3 h-3 text-amber-600" />
                <span>High Impact</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {/* Relevance Score Pill */}
            {item.relevance_score > 0 && (
              <span className="px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-bold text-[#5F4A8B]">
                {Math.round(item.relevance_score)}% Match
              </span>
            )}

            {/* Save Bookmark */}
            <button
              type="button"
              data-testid="recommendation-card-bookmark"
              onClick={handleSaveToggle}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer border-none bg-transparent ${
                isSaved ? "text-[#5F4A8B] hover:text-[#28252D]" : "text-[#7E778B] hover:text-[#28252D]"
              }`}
              title={isSaved ? "Remove from saved" : "Save recommendation"}
              aria-label="Bookmark"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? "fill-[#5F4A8B]" : ""}`} />
            </button>

            {/* Feedback & Options Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowFeedbackMenu(!showFeedbackMenu)}
                className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#28252D] transition-colors cursor-pointer border-none bg-transparent"
                title="Feedback options"
                aria-label="Feedback options"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>

              {showFeedbackMenu && (
                <div className="absolute right-0 top-full mt-1 w-44 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xl py-1 z-30 text-xs animate-in fade-in zoom-in-95 duration-100">
                  <button
                    type="button"
                    onClick={() => handleFeedbackSelect("not_relevant")}
                    className="w-full px-3 py-1.5 text-left text-[#575163] hover:bg-[#FFFFFF] hover:text-[#28252D] cursor-pointer border-none bg-transparent"
                  >
                    Not relevant to me
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFeedbackSelect("already_completed")}
                    className="w-full px-3 py-1.5 text-left text-[#575163] hover:bg-[#FFFFFF] hover:text-[#28252D] cursor-pointer border-none bg-transparent"
                  >
                    Already completed
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFeedbackSelect("more_like_this")}
                    className="w-full px-3 py-1.5 text-left text-[#5F4A8B] hover:bg-[#E8DFF0] font-semibold cursor-pointer border-none bg-transparent"
                  >
                    More like this
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFeedbackSelect("report_inaccurate")}
                    className="w-full px-3 py-1.5 text-left text-[#7E778B] hover:text-[#B74747] hover:bg-[#FDF0F0] cursor-pointer border-none bg-transparent"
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
                className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#B74747] hover:bg-[#FDF0F0] transition-colors cursor-pointer border-none bg-transparent"
                title="Dismiss recommendation"
                aria-label="Dismiss recommendation"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* ── Title & Subtitle ── */}
        <h3 className="text-sm sm:text-base font-bold text-[#28252D] leading-snug group-hover:text-[#5F4A8B] transition-colors">
          {item.title}
        </h3>
        {item.subtitle && (
          <p className="text-xs text-[#575163] font-medium mt-0.5">{item.subtitle}</p>
        )}

        {/* ── Description ── */}
        <p className="text-xs text-[#575163] leading-relaxed mt-2 line-clamp-3">
          {item.description}
        </p>

        {/* ── Grounded Explanation Citation ── */}
        {item.explanation && (
          <div className="mt-3 p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-start gap-2 text-[11px] text-[#575163]">
            <Sparkles className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0 mt-0.5" />
            <p className="leading-snug">
              <span className="font-semibold text-[#28252D]">Why: </span>
              {item.explanation}
            </p>
          </div>
        )}

        {/* ── Metadata Tags ── */}
        {item.metadata && (
          <div className="flex items-center gap-1.5 flex-wrap mt-3">
            {item.metadata.provider && (
              <span className="text-[10px] font-semibold text-[#575163] bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-0.5 rounded-md">
                {item.metadata.provider}
              </span>
            )}
            {item.metadata.salary && (
              <span className="text-[10px] font-semibold text-[#10B981] bg-[#ECF5F0] border border-[#CBE3D6] px-2 py-0.5 rounded-md">
                {item.metadata.salary}
              </span>
            )}
            {item.metadata.topic && (
              <span className="text-[10px] font-semibold text-[#B74747] bg-[#FDF0F0] border border-[#F2D2D2]/50 px-2 py-0.5 rounded-md">
                {item.metadata.topic}
              </span>
            )}
            {item.metadata.deliverables && (
              <span className="text-[10px] font-semibold text-[#5F4A8B] bg-[#FEF8D4] border border-[#E6E1EC]/35 px-2 py-0.5 rounded-md">
                Production Deliverables
              </span>
            )}
          </div>
        )}
      </div>

      {/* ── Footer Action Button ── */}
      <div className="pt-4 mt-3 border-t border-[#E6E1EC] flex items-center justify-between gap-3">
        {feedbackSent ? (
          <span className="text-[11px] font-semibold text-[#10B981] flex items-center gap-1">
            <Check className="w-3.5 h-3.5" />
            <span>Feedback recorded</span>
          </span>
        ) : (
          <span className="text-[10px] text-[#28252D]/80 font-medium">
            {item.source_module.toUpperCase()} Intelligence
          </span>
        )}

        <div className="flex items-center gap-2">
          {onComplete && (
            <button
              type="button"
              onClick={() => onComplete(item.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC] text-xs font-semibold transition-all cursor-pointer"
              title="Mark completed"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="hidden sm:inline">Done</span>
            </button>
          )}

          <Link
            href={item.action_url}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition-all shadow-2xs hover:shadow-xs group cursor-pointer"
          >
            <span>{item.action_label}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
