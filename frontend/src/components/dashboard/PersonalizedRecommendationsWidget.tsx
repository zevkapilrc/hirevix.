"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  X,
  ExternalLink,
  Flame,
  RefreshCw,
  Compass,
  Code2,
  GraduationCap,
  FolderGit2,
  FileText,
  MessagesSquare,
  Briefcase,
  Wrench,
} from "lucide-react";
import { RecommendationItemDTO, RecommendationCategory } from "../../types/recommendation";
import { recommendationApi } from "../../lib/recommendationApi";
import toast from "react-hot-toast";

interface PersonalizedRecommendationsWidgetProps {
  className?: string;
}

export function PersonalizedRecommendationsWidget({ className = "" }: PersonalizedRecommendationsWidgetProps) {
  const [items, setItems] = useState<RecommendationItemDTO[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const res = await recommendationApi.getForYou(4);
      setItems(res.items || []);
    } catch (err) {
      console.warn("Failed to load dashboard recommendations:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const handleSave = async (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    const item = items.find((i) => i.id === id);
    if (!item) return;

    const isSaved = item.lifecycle_state === "saved";
    try {
      if (isSaved) {
        await recommendationApi.unsave(id);
        setItems((prev) =>
          prev.map((i) => (i.id === id ? { ...i, lifecycle_state: "active" } : i))
        );
        toast.success("Removed from saved");
      } else {
        await recommendationApi.save(id);
        setItems((prev) =>
          prev.map((i) => (i.id === id ? { ...i, lifecycle_state: "saved" } : i))
        );
        toast.success("Saved for later");
      }
    } catch (err) {
      toast.error("Could not update bookmark");
    }
  };

  const handleDismiss = async (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await recommendationApi.dismiss(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      toast.success("Recommendation dismissed");
    } catch (err) {
      toast.error("Could not dismiss");
    }
  };

  const getCategoryBadge = (cat: RecommendationCategory) => {
    switch (cat) {
      case "career":
        return { label: "Career", color: "bg-[#E8DFF0] text-[#5F4A8B] border-sage-200" };
      case "skills":
        return { label: "Skills", color: "bg-tint-sky text-sky-800 border-[#E6E1EC]" };
      case "learning":
        return { label: "Learning", color: "bg-tint-amber text-[#5F4A8B] border-[#E6E1EC]/35" };
      case "projects":
        return { label: "Projects", color: "bg-tint-mint text-[#287A55] border-[#CBE3D6]" };
      case "resume":
        return { label: "Resume", color: "bg-subtle text-ink-950 border-line" };
      case "interview":
        return { label: "Interview", color: "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]" };
      case "jobs":
        return { label: "Jobs", color: "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]" };
      case "tools":
        return { label: "Tools", color: "bg-[#FDF0F0] text-[#B74747] border-[#F2D2D2]/50" };
      default:
        return { label: "Intelligence", color: "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]" };
    }
  };

  return (
    <div
      data-testid="personalized-recommendations-widget"
      className={`p-6 sm:p-7 rounded-[24px] bg-surface border border-line shadow-level-1 ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-line">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-primary-50 border border-primary-200 text-primary-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold font-display text-[#28252D] m-0">
              Personalized Recommendations
            </h2>
            <p className="text-xs text-[#575163] m-0 mt-0.5">
              Live intelligence curated from your skill profile, diagnostics and active goals.
            </p>
          </div>
        </div>

        <Link
          href="/recommendations"
          className="text-xs font-semibold text-[#5F4A8B] hover:text-[#28252D] flex items-center gap-1 no-underline shrink-0"
        >
          <span>View All ({items.length})</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Recommendations List */}
      <div className="mt-5 space-y-3.5">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] animate-pulse space-y-2.5"
              >
                <div className="w-24 h-4 bg-[#E6E1EC] rounded" />
                <div className="w-3/4 h-5 bg-[#E6E1EC] rounded" />
                <div className="w-1/2 h-3 bg-[#E6E1EC] rounded" />
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-8 text-xs text-[#575163]">
            <p>No active recommendations right now. Keep exploring modules!</p>
          </div>
        ) : (
          items.map((item) => {
            const badge = getCategoryBadge(item.category);
            const isCritical = item.priority === "critical";
            const isHigh = item.priority === "high";
            const isSaved = item.lifecycle_state === "saved";

            return (
              <div
                key={item.id}
                className="group p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/60 hover:bg-[#FFFFFF] hover:shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${badge.color}`}
                    >
                      {badge.label}
                    </span>

                    {isCritical && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50">
                        <Flame className="w-3 h-3" /> Critical Action
                      </span>
                    )}

                    {isHigh && !isCritical && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#5F4A8B]/10 text-[#5F4A8B] border border-[#5F4A8B]/20">
                        High Priority
                      </span>
                    )}

                    <span className="text-[10px] font-mono text-emerald-600 font-bold">
                      {Math.round(item.relevance_score * 100)}% match
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#28252D] m-0 line-clamp-1 group-hover:text-[#5F4A8B] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#575163] m-0 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  {item.explanation && (
                    <div className="text-[11px] text-[#5F4A8B] font-medium flex items-center gap-1.5 pt-0.5">
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span className="line-clamp-1">{item.explanation}</span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={(e) => handleSave(e, item.id)}
                    className={`p-2 rounded-xl border transition-colors ${
                      isSaved
                        ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                        : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC] hover:text-[#5F4A8B] hover:border-[#5F4A8B]"
                    }`}
                    title={isSaved ? "Saved" : "Save recommendation"}
                    aria-label="Bookmark"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-current" : ""}`} />
                  </button>

                  <button
                    onClick={(e) => handleDismiss(e, item.id)}
                    className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#7E778B] hover:text-[#B74747] hover:border-[#F2D2D2]/50 transition-colors"
                    title="Dismiss"
                    aria-label="Dismiss recommendation"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>

                  <Link
                    href={item.action_url}
                    className="px-3.5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold inline-flex items-center gap-1.5 no-underline shadow-2xs transition-colors shrink-0"
                  >
                    <span>{item.action_label || "Start"}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer footer link */}
      <div className="mt-4 pt-3 border-t border-[#E6E1EC] flex items-center justify-between text-xs text-[#575163]">
        <span>Powered by Hirevix. Multi-Signal Intelligence</span>
        <Link
          href="/recommendations"
          className="text-[#5F4A8B] font-semibold hover:underline"
        >
          Open Recommendation Center →
        </Link>
      </div>
    </div>
  );
}
