"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Code2,
  Layers,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { LearningHubNav } from "@/src/components/learning/LearningHubNav";
import {
  FREE_SKILLS_CATALOG,
  SKILL_CATEGORIES,
  type SkillCategory,
} from "@/src/modules/learning/data/freeSkillsCatalog";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";

export default function FreeSkillsLibraryPage() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | "All">("All");
  const [query, setQuery] = useState("");
  const completedLessonIds = useLearningStore((s) => s.completedLessonIds);

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FREE_SKILLS_CATALOG.filter((skill) => {
      if (selectedCategory !== "All" && skill.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        skill.name.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q) ||
        skill.shortDescription.toLowerCase().includes(q) ||
        skill.whatYouWillLearn.some((w) => w.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  const totalLessonsAcrossCatalog = useMemo(
    () =>
      FREE_SKILLS_CATALOG.reduce(
        (acc, s) => acc + s.modules.reduce((mAcc, m) => mAcc + m.lessons.length, 0),
        0
      ),
    []
  );

  return (
    <HirevixAppShell>
      <div className="space-y-6 pb-12">
        <LearningHubNav activeTab="skills" />

        {/* Hero Header */}
        <section className="rounded-[24px] bg-white border border-[#E6E1EC] p-6 sm:p-8 shadow-[0_12px_36px_-18px_rgba(109,68,184,0.16)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F4EE] border border-[#047857]/30 text-[#047857] text-[11px] font-mono font-medium uppercase tracking-[0.1em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% Free · Every Skill Unlocked</span>
            </div>

            <h1 className="type-page-heading font-heading text-2xl sm:text-4xl text-[#28252D] tracking-[-0.02em] m-0">
              Free Skills Library
            </h1>

            <p className="type-body text-sm sm:text-[15px] text-[#575163] leading-relaxed m-0">
              Learn individual skills step-by-step across Beginner, Intermediate, and Advanced levels — complete with real explanations, code examples, practice exercises, quizzes, and projects. Always free for every Hirevix user.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="rounded-2xl bg-[#FAF8FC] border border-[#E6E1EC] px-4 py-3 text-center">
              <div className="type-dashboard-number text-xl text-[#6D44B8]">
                {FREE_SKILLS_CATALOG.length}
              </div>
              <div className="text-[11px] text-[#575163] font-medium">Skills</div>
            </div>
            <div className="rounded-2xl bg-[#FAF8FC] border border-[#E6E1EC] px-4 py-3 text-center">
              <div className="type-dashboard-number text-xl text-[#6D44B8]">
                {totalLessonsAcrossCatalog}
              </div>
              <div className="text-[11px] text-[#575163] font-medium">Lessons</div>
            </div>
            <div className="rounded-2xl bg-[#E6F4EE] border border-[#047857]/25 px-4 py-3 text-center">
              <div className="type-dashboard-number text-xl text-[#047857]">FREE</div>
              <div className="text-[11px] text-[#047857] font-medium">No Paywall</div>
            </div>
          </div>
        </section>

        {/* Search & Category Filter Bar */}
        <section className="space-y-3">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#7E778B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills (e.g. Python, React, SQL, Docker)..."
              aria-label="Search free skills"
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#E6E1EC] focus:outline-none focus:border-[#6D44B8] focus:ring-2 focus:ring-[#6D44B8]/15 text-sm text-[#28252D] placeholder:text-[#7E778B] transition-all"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {(["All", ...SKILL_CATEGORIES] as const).map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#6D44B8] border-[#6D44B8] text-white shadow-xs"
                      : "bg-white border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:border-[#CFC7DC]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Skills Grid */}
        {filteredSkills.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#E6E1EC] p-12 text-center space-y-2">
            <Layers className="w-8 h-8 text-[#7E778B] mx-auto" />
            <h3 className="text-base font-semibold text-[#28252D] m-0">No matching skills found</h3>
            <p className="text-sm text-[#575163] m-0">
              Try clearing your search or selecting &ldquo;All&rdquo; categories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredSkills.map((skill) => {
              const lessonIds = skill.modules.flatMap((m) => m.lessons.map((l) => l.id));
              const completed = lessonIds.filter((id) => completedLessonIds.includes(id)).length;
              const pct = lessonIds.length > 0 ? Math.round((completed / lessonIds.length) * 100) : 0;

              return (
                <Link
                  key={skill.slug}
                  href={`/learning/skills/${skill.slug}`}
                  className="group rounded-2xl bg-white border border-[#E6E1EC] hover:border-[#6D44B8]/50 p-5 shadow-[0_6px_22px_-14px_rgba(40,37,45,0.12)] hover:shadow-[0_14px_32px_-14px_rgba(109,68,184,0.22)] transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-4 no-underline"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EEE8FA] text-[#6D44B8] text-[10.5px] font-semibold">
                        {skill.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#E6F4EE] border border-[#047857]/25 text-[#047857] text-[10px] font-mono font-semibold">
                        FREE
                      </span>
                    </div>

                    <div>
                      <h2 className="type-section-heading text-lg font-semibold text-[#28252D] group-hover:text-[#6D44B8] transition-colors m-0">
                        {skill.name}
                      </h2>
                      <p className="type-body text-xs sm:text-[13px] text-[#575163] leading-relaxed mt-1.5 mb-0 line-clamp-2">
                        {skill.shortDescription}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#7E778B] pt-1">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-[#6D44B8]" />
                        {lessonIds.length} lessons
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#6D44B8]" />
                        ~{skill.estimatedHours}h
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Code2 className="w-3.5 h-3.5 text-[#6D44B8]" />
                        Quiz + Project
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-[#EFEBF5]">
                    {completed > 0 ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-medium">
                          <span className="text-[#047857] inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {completed}/{lessonIds.length} completed
                          </span>
                          <span className="font-mono text-[#575163]">{pct}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#EEE8FA] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#047857] transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    ) : null}

                    <div className="flex items-center justify-between text-xs font-semibold text-[#6D44B8]">
                      <span>{completed > 0 ? "Continue Learning" : "Start Learning Free"}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </HirevixAppShell>
  );
}
