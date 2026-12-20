"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  Clock,
  CheckCircle2,
  Circle,
  PlayCircle,
  ExternalLink,
  X,
  Award,
  Layers,
  Trash2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  SKILL_DISCOVERY_CATALOG,
  DISCOVERY_CATEGORIES,
  type DiscoverableSkill,
  type DiscoveryCategory,
  type SkillDifficulty,
} from "@/src/modules/learning/data/skillDiscoveryCatalog";
import {
  skillProgressClient,
  type SkillProgressRecord,
  type SkillProgressStatus,
} from "@/src/modules/learning/services/skillProgressClient";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

const LOCAL_SKILL_PROGRESS_KEY = "hirevix_skill_progress_v1";

function readLocalSkillProgress(): Record<string, SkillProgressRecord> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(LOCAL_SKILL_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalSkillProgress(map: Record<string, SkillProgressRecord>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_SKILL_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

type WorkspaceView = "skills" | "categories" | "my-learning";
type StatusFilter = "all" | SkillProgressStatus;
type SortMode = "alphabetical" | "recent";

const STATUS_META: Record<
  SkillProgressStatus,
  { label: string; badgeClass: string; icon: React.ComponentType<{ className?: string }> }
> = {
  not_started: {
    label: "Not Started",
    badgeClass: "bg-[#FAF8FC] border-[#E6E1EC] text-[#575163]",
    icon: Circle,
  },
  in_progress: {
    label: "In Progress",
    badgeClass: "bg-[#FEF8D4] border-[#E5D28A] text-[#5C4810]",
    icon: PlayCircle,
  },
  completed: {
    label: "Completed",
    badgeClass: "bg-[#E6F4EE] border-[#047857]/30 text-[#047857]",
    icon: CheckCircle2,
  },
};

export function FreeSkillsWorkspace() {
  const [view, setView] = useState<WorkspaceView>("skills");
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<DiscoveryCategory | "All">("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<SkillDifficulty | "All">("All");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("alphabetical");
  const [activeSkill, setActiveSkill] = useState<DiscoverableSkill | null>(null);

  const [progressMap, setProgressMap] = useState<Record<string, SkillProgressRecord>>({});
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(true);
  const [savingSlug, setSavingSlug] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadProgress = useCallback(async () => {
    setLoadingProgress(true);
    setLoadError(null);
    const localMap = readLocalSkillProgress();
    const res = await skillProgressClient.list();
    setIsAuthenticated(res.authenticated);
    const next: Record<string, SkillProgressRecord> = { ...localMap };
    if (res.authenticated && !res.error) {
      for (const item of res.items) {
        next[item.slug] = item;
      }
      writeLocalSkillProgress(next);
    }
    setProgressMap(next);
    setLoadingProgress(false);
  }, []);

  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  useEffect(() => {
    if (!activeSkill) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSkill(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeSkill]);

  const getStatus = useCallback(
    (slug: string): SkillProgressStatus => progressMap[slug]?.status || "not_started",
    [progressMap]
  );

  const handleSetStatus = async (skill: DiscoverableSkill, nextStatus: SkillProgressStatus) => {
    setSavingSlug(skill.slug);
    const nowIso = new Date().toISOString();
    const localRecord: SkillProgressRecord = {
      slug: skill.slug,
      skill_name: skill.name,
      status: nextStatus,
      progress_percent: nextStatus === "completed" ? 100 : nextStatus === "in_progress" ? 50 : 0,
      completed_at: nextStatus === "completed" ? nowIso : null,
      created_at: progressMap[skill.slug]?.created_at || nowIso,
      updated_at: nowIso,
    };

    // Optimistic update + local persistence so UI always responds smoothly
    setProgressMap((prev) => {
      const updated = { ...prev, [skill.slug]: localRecord };
      writeLocalSkillProgress(updated);
      return updated;
    });

    // Attempt persistent backend sync (when authenticated & backend reachable)
    const result = await skillProgressClient.upsert(skill.slug, nextStatus, skill.name);
    setSavingSlug(null);

    if (result.ok && result.item) {
      setIsAuthenticated(true);
      setProgressMap((prev) => {
        const updated = { ...prev, [skill.slug]: result.item! };
        writeLocalSkillProgress(updated);
        return updated;
      });
    } else if (result.unauthorized) {
      setIsAuthenticated(false);
    }

    if (nextStatus === "in_progress") {
      toast.success(`Added ${skill.name} to My Learning (In Progress).`);
    } else if (nextStatus === "completed") {
      toast.success(`Marked ${skill.name} as Completed!`);
    } else {
      toast.success(`Reset ${skill.name} to Not Started.`);
    }
  };

  const handleRemoveSkill = async (skill: DiscoverableSkill) => {
    setSavingSlug(skill.slug);
    setProgressMap((prev) => {
      const copy = { ...prev };
      delete copy[skill.slug];
      writeLocalSkillProgress(copy);
      return copy;
    });
    await skillProgressClient.remove(skill.slug);
    setSavingSlug(null);
    toast.success(`Removed ${skill.name} from My Learning.`);
  };

  const stats = useMemo(() => {
    let inProgress = 0;
    let completed = 0;
    for (const skill of SKILL_DISCOVERY_CATALOG) {
      const st = progressMap[skill.slug]?.status;
      if (st === "in_progress") inProgress += 1;
      else if (st === "completed") completed += 1;
    }
    const started = inProgress + completed;
    const total = SKILL_DISCOVERY_CATALOG.length;
    const notStarted = Math.max(0, total - started);
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, started, inProgress, completed, notStarted, pct };
  }, [progressMap]);

  const totalResourceCount = useMemo(
    () => SKILL_DISCOVERY_CATALOG.reduce((sum, s) => sum + s.resources.length, 0),
    []
  );

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = SKILL_DISCOVERY_CATALOG.filter((skill) => {
      const st = getStatus(skill.slug);
      if (view === "my-learning" && st === "not_started") return false;
      if (selectedCategory !== "All" && skill.category !== selectedCategory) return false;
      if (selectedDifficulty !== "All" && skill.difficulty !== selectedDifficulty) return false;
      if (statusFilter !== "all" && st !== statusFilter) return false;
      if (!q) return true;
      return (
        skill.name.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q) ||
        skill.description.toLowerCase().includes(q) ||
        skill.resources.some(
          (res) =>
            res.title.toLowerCase().includes(q) ||
            res.provider.toLowerCase().includes(q)
        )
      );
    });

    if (view === "my-learning") {
      return [...list].sort((a, b) => {
        const ua = progressMap[a.slug]?.updated_at || "";
        const ub = progressMap[b.slug]?.updated_at || "";
        return ub.localeCompare(ua);
      });
    }

    return [...list].sort((a, b) =>
      sortMode === "recent"
        ? b.addedAt.localeCompare(a.addedAt) || a.name.localeCompare(b.name)
        : a.name.localeCompare(b.name)
    );
  }, [query, selectedCategory, selectedDifficulty, statusFilter, sortMode, view, getStatus, progressMap]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, { total: number; resources: number; completed: number }> = {};
    for (const cat of DISCOVERY_CATEGORIES) {
      counts[cat] = { total: 0, resources: 0, completed: 0 };
    }
    for (const skill of SKILL_DISCOVERY_CATALOG) {
      if (!counts[skill.category]) counts[skill.category] = { total: 0, resources: 0, completed: 0 };
      counts[skill.category].total += 1;
      counts[skill.category].resources += skill.resources.length;
      if (progressMap[skill.slug]?.status === "completed") {
        counts[skill.category].completed += 1;
      }
    }
    return counts;
  }, [progressMap]);

  const activeStatus: SkillProgressStatus = activeSkill ? getStatus(activeSkill.slug) : "not_started";

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Header — Matches Site-Wide HomeHeroBackdrop */}
      <section className="relative isolate overflow-hidden rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-8 shadow-[0_12px_36px_-18px_rgba(109,68,184,0.16)] space-y-6">
        <HomeHeroBackdrop />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0]/90 border border-[#D9CEE6] text-[#5F4A8B] text-[11px] font-mono font-medium uppercase tracking-[0.1em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Skill Discovery · Learn Anywhere, Track Here</span>
            </div>
            <h1 className="type-page-heading font-heading text-2xl sm:text-4xl text-[#28252D] tracking-[-0.02em] m-0">
              Free Skills &amp; Progress Tracker
            </h1>
            <p className="type-body text-sm sm:text-[15px] text-[#575163] leading-relaxed m-0">
              Discover high-demand skills across {DISCOVERY_CATEGORIES.length} categories, learn using verified free external resources from trusted providers, and track your real progress inside Hirevix.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
            <div className="rounded-2xl bg-white/90 backdrop-blur-sm border border-[#E6E1EC] px-3.5 py-2.5 text-center shadow-2xs">
              <div className="type-dashboard-number text-lg text-[#6D44B8]">{stats.total}</div>
              <div className="text-[10.5px] text-[#575163] font-medium">Skills</div>
            </div>
            <div className="rounded-2xl bg-white/90 backdrop-blur-sm border border-[#E6E1EC] px-3.5 py-2.5 text-center shadow-2xs">
              <div className="type-dashboard-number text-lg text-[#6D44B8]">{totalResourceCount}</div>
              <div className="text-[10.5px] text-[#575163] font-medium">Free Links</div>
            </div>
            <div className="rounded-2xl bg-[#FEF8D4]/95 border border-[#E5D28A] px-3.5 py-2.5 text-center shadow-2xs">
              <div className="type-dashboard-number text-lg text-[#4A3809]">{stats.inProgress}</div>
              <div className="text-[10.5px] text-[#4A3809] font-medium">In Progress</div>
            </div>
            <div className="rounded-2xl bg-[#E6F4EE]/95 border border-[#047857]/25 px-3.5 py-2.5 text-center shadow-2xs">
              <div className="type-dashboard-number text-lg text-[#047857]">{stats.completed}</div>
              <div className="text-[10.5px] text-[#047857] font-medium">Completed</div>
            </div>
          </div>
        </div>

        {/* Completion Progress Bar */}
        <div className="relative z-10 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#575163]">
              Overall Progress: <strong className="text-[#28252D]">{stats.completed}</strong> of {stats.total} skills completed ({stats.pct}%)
            </span>
            {!isAuthenticated && !loadingProgress ? (
              <Link href="/login" className="font-semibold text-[#6D44B8] no-underline hover:underline">
                Sign in to sync across devices →
              </Link>
            ) : loadError ? (
              <button
                type="button"
                onClick={loadProgress}
                className="inline-flex items-center gap-1 font-semibold text-[#DC2626] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Retry sync
              </button>
            ) : null}
          </div>
          <div className="h-2.5 w-full rounded-full bg-[#EEE8FA] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#047857] transition-all duration-300"
              style={{ width: `${stats.pct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Primary View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#E6E1EC]">
          {(
            [
              { id: "skills", label: `Skills (${stats.total})` },
              { id: "categories", label: `Categories (${DISCOVERY_CATEGORIES.length})` },
              { id: "my-learning", label: `My Learning (${stats.started})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setView(tab.id);
                if (tab.id !== "my-learning") setStatusFilter("all");
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                view === tab.id
                  ? "bg-[#6D44B8] text-white shadow-xs"
                  : "text-[#575163] hover:text-[#28252D]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {view !== "categories" && (
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as SkillDifficulty | "All")}
              aria-label="Filter by difficulty"
              className="h-9 rounded-xl border border-[#E6E1EC] bg-white px-3 text-xs text-[#28252D] focus:outline-none focus:border-[#6D44B8]"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              aria-label="Filter by learning status"
              className="h-9 rounded-xl border border-[#E6E1EC] bg-white px-3 text-xs text-[#28252D] focus:outline-none focus:border-[#6D44B8]"
            >
              <option value="all">All Statuses</option>
              {view !== "my-learning" && <option value="not_started">Not Started</option>}
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            {view === "skills" && (
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Sort skills"
                className="h-9 rounded-xl border border-[#E6E1EC] bg-white px-3 text-xs text-[#28252D] focus:outline-none focus:border-[#6D44B8]"
              >
                <option value="alphabetical">Sort: A–Z</option>
                <option value="recent">Sort: Recently Added</option>
              </select>
            )}
          </div>
        )}
      </div>

      {/* Search + Category Pills */}
      {view !== "categories" && (
        <section className="space-y-3">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#7E778B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills, categories, or providers (e.g. Python, Kaggle)..."
              aria-label="Search skills"
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#E6E1EC] focus:outline-none focus:border-[#6D44B8] focus:ring-2 focus:ring-[#6D44B8]/15 text-sm text-[#28252D] placeholder:text-[#7E778B]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {(["All", ...DISCOVERY_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                    active
                      ? "bg-[#6D44B8] border-[#6D44B8] text-white"
                      : "bg-white border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:border-[#CFC7DC]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* CATEGORIES VIEW */}
      {view === "categories" && (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DISCOVERY_CATEGORIES.map((cat) => {
            const c = categoryCounts[cat] || { total: 0, resources: 0, completed: 0 };
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setView("skills");
                }}
                className="text-left rounded-2xl bg-white border border-[#E6E1EC] hover:border-[#6D44B8]/50 p-5 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
              >
                <div>
                  <h2 className="type-section-heading text-base font-semibold text-[#28252D] m-0">
                    {cat}
                  </h2>
                  <p className="text-xs text-[#7E778B] mt-1 mb-0">
                    {c.total} skill{c.total !== 1 ? "s" : ""} · {c.resources} free resource{c.resources !== 1 ? "s" : ""}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#6D44B8]">
                  <span>{c.completed}/{c.total} completed</span>
                  <span>Explore →</span>
                </div>
              </button>
            );
          })}
        </section>
      )}

      {/* SKILLS & MY LEARNING GRID */}
      {view !== "categories" && (
        <>
          {filteredSkills.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E6E1EC] p-12 text-center space-y-2">
              <Layers className="w-8 h-8 text-[#7E778B] mx-auto" />
              <h3 className="text-base font-semibold text-[#28252D] m-0">
                {view === "my-learning" ? "No tracked skills yet" : "No matching skills found"}
              </h3>
              <p className="text-sm text-[#575163] m-0">
                {view === "my-learning"
                  ? "Open any skill in the Skills tab and click Start Learning to track it here."
                  : "Try clearing your search or resetting the category, level, or status filters."}
              </p>
              {view === "my-learning" && (
                <button
                  type="button"
                  onClick={() => {
                    setView("skills");
                    setStatusFilter("all");
                  }}
                  className="mt-2 px-4 py-2 rounded-xl bg-[#6D44B8] text-white text-xs font-semibold cursor-pointer"
                >
                  Browse All Skills
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredSkills.map((skill) => {
                const st = getStatus(skill.slug);
                const isDone = st === "completed";
                const updatedAt = progressMap[skill.slug]?.updated_at;

                return (
                  <article
                    key={skill.slug}
                    className="rounded-2xl bg-white border border-[#E6E1EC] hover:border-[#6D44B8]/45 p-5 shadow-[0_6px_22px_-16px_rgba(40,37,45,0.14)] transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#EEE8FA] text-[#6D44B8] text-[10.5px] font-semibold">
                          {skill.category}
                        </span>
                      </div>

                      <div>
                        <h2 className="type-section-heading text-lg font-semibold text-[#28252D] m-0">
                          {skill.name}
                        </h2>
                        <p className="type-body text-xs sm:text-[13px] text-[#575163] leading-relaxed mt-1.5 mb-0 line-clamp-2">
                          {skill.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#7E778B]">
                        <span className="font-medium text-[#575163]">{skill.difficulty}</span>
                        {skill.estimatedHours ? (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#6D44B8]" />
                            ~{skill.estimatedHours}h
                          </span>
                        ) : null}
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-[#6D44B8]" />
                          {skill.resources.length} free resource{skill.resources.length !== 1 ? "s" : ""}
                        </span>
                      </div>

                      {view === "my-learning" && updatedAt && (
                        <p className="text-[10.5px] text-[#7E778B] m-0">
                          Updated {new Date(updatedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#EFEBF5] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <a
                          href={skill.resources[0]?.url || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs font-semibold no-underline transition-colors"
                        >
                          Open
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        {skill.resources.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setActiveSkill(skill)}
                            className="px-2.5 py-2 rounded-xl border border-[#E6E1EC] hover:border-[#6D44B8]/40 text-[11px] font-semibold text-[#575163] hover:text-[#6D44B8] cursor-pointer transition-colors"
                            title="View all free resources for this skill"
                          >
                            +{skill.resources.length - 1} more
                          </button>
                        )}
                      </div>

                      <label
                        className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer select-none transition-colors ${
                          isDone ? "text-[#047857]" : "text-[#18181B]"
                        } ${savingSlug === skill.slug ? "opacity-50 pointer-events-none" : ""}`}
                      >
                        <input
                          type="checkbox"
                          checked={isDone}
                          disabled={savingSlug === skill.slug}
                          onChange={(e) =>
                            handleSetStatus(
                              skill,
                              e.target.checked ? "completed" : "not_started"
                            )
                          }
                          aria-label={`Mark ${skill.name} as completed`}
                          className="sr-only"
                        />
                        <span
                          className={`w-4 h-4 rounded-[5px] border-2 inline-flex items-center justify-center transition-colors shrink-0 ${
                            isDone
                              ? "bg-[#047857] border-[#047857] text-white"
                              : "bg-white border-[#18181B] text-transparent"
                          }`}
                        >
                          <svg
                            viewBox="0 0 12 10"
                            fill="none"
                            className="w-2.5 h-2.5"
                            aria-hidden="true"
                          >
                            <path
                              d="M1 5L4.5 8.5L11 1.5"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span>Completed</span>
                      </label>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* SKILL RESOURCES & PROGRESS MODAL */}
      {activeSkill && (
        <div
          className="fixed inset-0 z-[1000] bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveSkill(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-resources-modal-title"
        >
          <div
            className="w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white border border-[#E6E1EC] p-5 sm:p-7 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EEE8FA] text-[#6D44B8] text-[10.5px] font-semibold">
                    {activeSkill.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8FC] border border-[#E6E1EC] text-[10.5px] font-semibold text-[#575163]">
                    {activeSkill.difficulty}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-semibold ${STATUS_META[activeStatus].badgeClass}`}
                  >
                    {STATUS_META[activeStatus].label}
                  </span>
                </div>
                <h3
                  id="skill-resources-modal-title"
                  className="type-page-heading text-2xl text-[#28252D] m-0"
                >
                  {activeSkill.name}
                </h3>
                <p className="type-body text-sm text-[#575163] m-0">
                  {activeSkill.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveSkill(null)}
                aria-label="Close skill resources"
                className="w-8 h-8 rounded-full border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:bg-[#FAF8FC] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Persistent Progress Actions */}
            <div className="rounded-2xl bg-[#FAF8FC] border border-[#E6E1EC] p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#575163]">
                Learn on any free external website below, then return here to update your real status.
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {activeStatus !== "in_progress" && (
                  <button
                    type="button"
                    disabled={savingSlug === activeSkill.slug}
                    onClick={() => handleSetStatus(activeSkill, "in_progress")}
                    className="px-3.5 py-2 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    {activeStatus === "not_started" ? "Start Learning" : "Mark as In Progress"}
                  </button>
                )}
                {activeStatus !== "completed" && (
                  <button
                    type="button"
                    disabled={savingSlug === activeSkill.slug}
                    onClick={() => handleSetStatus(activeSkill, "completed")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    I&apos;ve Completed This Skill
                  </button>
                )}
                {activeStatus !== "not_started" && (
                  <button
                    type="button"
                    disabled={savingSlug === activeSkill.slug}
                    onClick={() => handleRemoveSkill(activeSkill)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-[#E6E1EC] text-[#DC2626] hover:bg-[#FEF2F2] text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                )}
              </div>
            </div>

            {/* External Free Resources List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="type-section-heading text-sm font-semibold text-[#28252D] m-0">
                  Verified Free External Resources ({activeSkill.resources.length})
                </h4>
                {activeSkill.internalSlug && (
                  <Link
                    href={`/learning/skills/${activeSkill.internalSlug}`}
                    className="text-xs font-semibold text-[#6D44B8] no-underline hover:underline"
                  >
                    Open Hirevix study notes →
                  </Link>
                )}
              </div>

              <div className="space-y-2.5">
                {activeSkill.resources.map((res) => (
                  <div
                    key={res.url}
                    className="rounded-xl border border-[#E6E1EC] bg-white p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-sm text-[#28252D]">{res.title}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#E6F4EE] border border-[#047857]/25 text-[#047857] text-[10px] font-mono font-semibold">
                          {res.access}
                        </span>
                      </div>
                      <p className="text-xs text-[#575163] m-0 leading-relaxed">{res.description}</p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#7E778B]">
                        <span><strong className="text-[#575163]">Provider:</strong> {res.provider}</span>
                        <span className="capitalize"><strong className="text-[#575163]">Type:</strong> {res.type}</span>
                        {res.difficulty && (
                          <span><strong className="text-[#575163]">Level:</strong> {res.difficulty}</span>
                        )}
                      </div>
                      {res.certificateNote && (
                        <p className="text-[11px] text-[#047857] inline-flex items-center gap-1 m-0">
                          <Award className="w-3 h-3 shrink-0" />
                          {res.certificateNote}
                        </p>
                      )}
                    </div>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#6D44B8]/30 text-[#6D44B8] hover:bg-[#EEE8FA] text-xs font-semibold no-underline transition-colors"
                    >
                      Open Free Resource
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FreeSkillsWorkspace;
