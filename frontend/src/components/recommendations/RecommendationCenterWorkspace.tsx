"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Sparkles,
  Sliders,
  RefreshCw,
  Search,
  Bookmark,
  Compass,
  Code2,
  GraduationCap,
  FolderGit2,
  FileText,
  MessagesSquare,
  Briefcase,
  Wrench,
  Filter,
  CheckCircle2,
  Inbox,
  ArrowUpDown,
  Zap,
} from "lucide-react";
import {
  RecommendationItemDTO,
  RecommendationCategory,
  RecommendationPreferencesDTO,
  RecommendationFeedbackType,
} from "../../types/recommendation";
import { recommendationApi } from "../../lib/recommendationApi";
import { RecommendationCard } from "./RecommendationCard";
import { NextBestActionHero } from "./NextBestActionHero";
import { RecommendationPreferencesModal } from "./RecommendationPreferencesModal";
import { AccountHubNav } from "../account/AccountHubNav";
import toast from "react-hot-toast";

const CATEGORIES: { id: RecommendationCategory; label: string; icon: any }[] = [
  { id: "all", label: "All Items", icon: Sparkles },
  { id: "career", label: "Career", icon: Compass },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "learning", label: "Learning", icon: GraduationCap },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "interview", label: "Interview", icon: MessagesSquare },
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "tools", label: "Tools", icon: Wrench },
  { id: "saved", label: "Saved", icon: Bookmark },
];

export function RecommendationCenterWorkspace() {
  const [items, setItems] = useState<RecommendationItemDTO[]>([]);
  const [nextAction, setNextAction] = useState<RecommendationItemDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<RecommendationCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"relevance" | "priority" | "newest">("relevance");
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [preferences, setPreferences] = useState<RecommendationPreferencesDTO>({
    preferred_categories: [],
    preferred_learning_formats: [],
    preferred_difficulty: "all",
    weekly_learning_hours: 5,
    exploration_rate: 0.2,
    suppress_dismissed_days: 14,
  });

  // Load recommendations and user preferences
  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const [recResponse, prefResponse] = await Promise.all([
        recommendationApi.getForYou(25),
        recommendationApi.getPreferences(),
      ]);

      setItems(recResponse.items || []);
      setNextAction(recResponse.nextBestAction || null);
      if (prefResponse) {
        setPreferences(prefResponse);
      }
    } catch (err) {
      console.error("[RecommendationCenterWorkspace] Error loading data:", err);
      toast.error("Could not refresh recommendations.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handlers for card interactions
  const handleSave = async (id: number) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;

    const isCurrentlySaved = item.lifecycle_state === "saved";
    try {
      if (isCurrentlySaved) {
        await recommendationApi.unsave(id);
        setItems((prev) =>
          prev.map((i) => (i.id === id ? { ...i, lifecycle_state: "active" } : i))
        );
        toast.success("Removed from saved recommendations");
      } else {
        await recommendationApi.save(id);
        setItems((prev) =>
          prev.map((i) => (i.id === id ? { ...i, lifecycle_state: "saved" } : i))
        );
        toast.success("Saved for later");
      }
    } catch (err) {
      console.error("Save error:", err);
      toast.error("Failed to update saved status");
    }
  };

  const handleDismiss = async (id: number) => {
    try {
      await recommendationApi.dismiss(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      if (nextAction && nextAction.id === id) {
        setNextAction(null);
      }
      toast.success("Recommendation dismissed");
    } catch (err) {
      console.error("Dismiss error:", err);
      toast.error("Failed to dismiss recommendation");
    }
  };

  const handleComplete = async (id: number) => {
    try {
      await recommendationApi.complete(id);
      setItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, lifecycle_state: "completed" } : i))
      );
      if (nextAction && nextAction.id === id) {
        setNextAction(null);
      }
      toast.success("Marked as complete!");
    } catch (err) {
      console.error("Complete error:", err);
      toast.error("Failed to update completion status");
    }
  };

  const handleFeedback = async (id: number, type: RecommendationFeedbackType) => {
    try {
      await recommendationApi.feedback(id, type);
      if (type === "not_relevant" || type === "not_interested") {
        setItems((prev) => prev.filter((i) => i.id !== id));
      }
      toast.success("Feedback submitted. Personalizing your feed...");
    } catch (err) {
      console.error("Feedback error:", err);
      toast.error("Failed to submit feedback");
    }
  };

  const handleSavePreferences = async (updated: Partial<RecommendationPreferencesDTO>) => {
    try {
      const saved = await recommendationApi.updatePreferences(updated);
      setPreferences(saved);
      toast.success("Preferences updated successfully");
      loadData(true);
    } catch (err) {
      console.error("Preference update error:", err);
      toast.error("Failed to save preferences");
    }
  };

  // Filter and sort items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Category filter
      if (selectedCategory === "saved") {
        if (item.lifecycle_state !== "saved") return false;
      } else if (selectedCategory !== "all") {
        if (item.category !== selectedCategory) return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesExplanation = item.explanation.toLowerCase().includes(query);
        const matchesCategory = item.category.toLowerCase().includes(query);
        const matchesSignals = item.explanation_signals.some((s) =>
          s.toLowerCase().includes(query)
        );

        if (!matchesTitle && !matchesDesc && !matchesExplanation && !matchesCategory && !matchesSignals) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "priority") {
        const order: Record<string, number> = { critical: 4, high: 3, medium: 2, low: 1 };
        return (order[b.priority] || 0) - (order[a.priority] || 0);
      }
      if (sortBy === "newest") {
        return (b.id || 0) - (a.id || 0);
      }
      // default: relevance
      return (b.relevance_score || 0) - (a.relevance_score || 0);
    });
  }, [items, selectedCategory, searchQuery, sortBy]);

  // Compute category counts for pills
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: items.length, saved: 0 };
    items.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
      if (item.lifecycle_state === "saved") {
        counts.saved = (counts.saved || 0) + 1;
      }
    });
    return counts;
  }, [items]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-8 select-none">
      {/* Account Hub Tab Bar */}
      <AccountHubNav activeTab="recommendations" />

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E6E1EC] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#5F4A8B]/10 text-[#5F4A8B]">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F4A8B]">
              Hirevix. Intelligence Layer
            </span>
          </div>
          <h1 className="mt-1 text-2xl sm:text-3xl font-black text-[#28252D] tracking-tight">
            Recommendation Center
          </h1>
          <p className="mt-1 text-sm text-[#7E778B] max-w-2xl">
            AI-driven personalized next best actions, skill optimizations, targeted learning, and role opportunities aligned with your career goals.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPreferencesOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-xs font-semibold text-[#575163] transition-colors shadow-xs"
            title="Tune your recommendation preferences"
          >
            <Sliders className="w-4 h-4 text-[#7E778B]" />
            <span>Preferences</span>
          </button>

          <button
            onClick={() => loadData(true)}
            disabled={refreshing || loading}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5833DB] text-white text-xs font-semibold transition-colors shadow-xs disabled:opacity-50"
            title="Refresh recommendations"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
          </button>
        </div>
      </div>

      {/* Hero Banner: Next Best Action */}
      {nextAction && selectedCategory === "all" && !searchQuery && (
        <section aria-label="Next Best Action">
          <NextBestActionHero action={nextAction} onComplete={handleComplete} />
        </section>
      )}

      {/* Filter and Search Bar */}
      <div className="space-y-4">
        {/* Horizontal Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const count = categoryCounts[cat.id] || 0;
            const isActive = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                  isActive
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-sm shadow-[#5F4A8B]/25"
                    : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-[#7E778B]"}`} />
                <span>{cat.label}</span>
                {count > 0 && (
                  <span
                    className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#FFFFFF] text-[#7E778B]"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search, Sort and Summary Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/70 p-2.5 rounded-2xl border border-slate-200/80">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#7E778B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search recommendations or skills..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#5F4A8B]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#7E778B] hover:text-[#7E778B]"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <span className="text-xs text-[#7E778B]">
              Showing <strong className="text-[#575163]">{filteredItems.length}</strong> items
            </span>

            <div className="flex items-center gap-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#7E778B]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort recommendations"
                className="text-xs bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl px-2.5 py-1 text-[#575163] focus:outline-hidden focus:ring-2 focus:ring-[#5F4A8B]"
              >
                <option value="relevance">Highest Relevance</option>
                <option value="priority">Priority First</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-64 rounded-2xl bg-[#FFFFFF] border border-slate-200/80 p-5 space-y-4 animate-pulse"
            >
              <div className="flex items-center justify-between">
                <div className="w-24 h-6 rounded-md bg-[#E6E1EC]" />
                <div className="w-12 h-4 rounded-md bg-[#E6E1EC]" />
              </div>
              <div className="w-3/4 h-5 rounded-md bg-[#E6E1EC]" />
              <div className="space-y-2">
                <div className="w-full h-3 rounded-md bg-[#FFFFFF]" />
                <div className="w-5/6 h-3 rounded-md bg-[#FFFFFF]" />
              </div>
              <div className="pt-4 border-t border-[#E6E1EC] flex justify-between items-center">
                <div className="w-24 h-4 rounded-md bg-[#E6E1EC]" />
                <div className="w-20 h-7 rounded-lg bg-[#E6E1EC]" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-16 px-4 bg-[#FFFFFF] rounded-3xl border border-dashed border-[#E6E1EC]">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#FFFFFF] flex items-center justify-center text-[#7E778B] mb-3">
            <Inbox className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#28252D]">
            No recommendations match your filters
          </h3>
          <p className="mt-1 text-xs text-[#7E778B] max-w-md mx-auto">
            {selectedCategory === "saved"
              ? "You haven't bookmarked any recommendations yet. Click the bookmark icon on any card to save it for later."
              : searchQuery
              ? `No items found matching "${searchQuery}". Try a different keyword or reset filters.`
              : "All recommendations in this category have been completed or dismissed."}
          </p>
          {(selectedCategory !== "all" || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#E6E1EC] text-xs font-semibold text-[#575163] transition-colors"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <RecommendationCard
              key={item.id}
              item={item}
              onSave={handleSave}
              onDismiss={handleDismiss}
              onComplete={handleComplete}
              onFeedback={handleFeedback}
            />
          ))}
        </div>
      )}

      {/* Preferences Modal */}
      <RecommendationPreferencesModal
        isOpen={isPreferencesOpen}
        onClose={() => setIsPreferencesOpen(false)}
        preferences={preferences}
        onSave={handleSavePreferences}
      />
    </div>
  );
}
