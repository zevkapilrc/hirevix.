"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Copy,
  Check,
  ExternalLink,
  HelpCircle,
  Layers,
  Lightbulb,
  Rocket,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { LearningHubNav } from "@/src/components/learning/LearningHubNav";
import {
  getSkillBySlug,
  type SkillLevel,
} from "@/src/modules/learning/data/freeSkillsCatalog";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";

const EMPTY_COMPLETED_LESSON_IDS: string[] = [];

export default function SkillDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const skill = getSkillBySlug(slug);

  const completedLessonIds = useLearningStore((s) => Array.isArray(s.completedLessonIds) ? s.completedLessonIds : EMPTY_COMPLETED_LESSON_IDS);
  const toggleCompleteLesson = useLearningStore((s) => s.toggleCompleteLesson);

  const [activeLevel, setActiveLevel] = useState<SkillLevel>("Beginner");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const allLessonIds = useMemo(
    () => skill?.modules.flatMap((m) => m.lessons.map((l) => l.id)) || [],
    [skill]
  );
  const completedCount = allLessonIds.filter((id) => completedLessonIds.includes(id)).length;
  const progressPct =
    allLessonIds.length > 0 ? Math.round((completedCount / allLessonIds.length) * 100) : 0;

  const activeModule =
    skill?.modules.find((m) => m.level === activeLevel) || skill?.modules[0];

  if (!skill) {
    notFound();
  }

  const handleCopyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      toast.success("Code snippet copied!");
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      toast.error("Could not copy code.");
    }
  };

  const handleToggleLesson = async (lessonId: string) => {
    const wasDone = completedLessonIds.includes(lessonId);
    toggleCompleteLesson(lessonId);
    if (!wasDone) {
      toast.success("Lesson completed!");
    }
    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_URL ||
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        "http://127.0.0.1:8000";
      const { auth } = await import("@/src/lib/firebase");
      const token = await auth.currentUser?.getIdToken().catch(() => null);
      if (token && auth.currentUser?.uid) {
        await fetch(`${apiBase}/api/v1/learning/progress`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            user_id: auth.currentUser.uid,
            course_id: `skill:${skill.slug}`,
            lesson_id: lessonId,
            progress_percentage: progressPct,
            status: completedCount + (wasDone ? -1 : 1) >= allLessonIds.length ? "completed" : "in_progress",
          }),
        });
      }
    } catch {
      // Local persistence already updated
    }
  };

  return (
    <HirevixAppShell>
      <div className="space-y-6 pb-14">
        <LearningHubNav activeTab="skills" />

        {/* Back Link */}
        <Link
          href="/learning/skills"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#575163] hover:text-[#6D44B8] no-underline transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Free Skills Library</span>
        </Link>

        {/* Skill Hero Card */}
        <section className="rounded-[24px] bg-white border border-[#E6E1EC] p-6 sm:p-8 shadow-[0_12px_36px_-18px_rgba(109,68,184,0.16)] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#EEE8FA] text-[#6D44B8] text-xs font-semibold">
                {skill.category}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E6F4EE] border border-[#047857]/30 text-[#047857] text-[11px] font-mono font-semibold">
                <Sparkles className="w-3 h-3" />
                100% FREE · NO PAYWALL
              </span>
            </div>

            <a
              href={skill.officialDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF8FC] border border-[#E6E1EC] hover:border-[#6D44B8] text-xs font-semibold text-[#28252D] no-underline transition-colors"
            >
              <span>{skill.officialDocsLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#6D44B8]" />
            </a>
          </div>

          <div className="space-y-2 max-w-3xl">
            <h1 className="type-page-heading font-heading text-2xl sm:text-4xl text-[#28252D] tracking-[-0.02em] m-0">
              {skill.name}
            </h1>
            <p className="type-body text-sm sm:text-base text-[#575163] leading-relaxed m-0">
              {skill.shortDescription}
            </p>
          </div>

          {/* Progress Strip */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#EFEBF5]">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#575163]">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#6D44B8]" />
                {allLessonIds.length} Lessons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#6D44B8]" />
                ~{skill.estimatedHours} Hours
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#6D44B8]" />
                Beginner → Advanced
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#28252D] tabular-nums">
                {completedCount}/{allLessonIds.length} completed ({progressPct}%)
              </span>
              <div className="w-28 h-2 rounded-full bg-[#EEE8FA] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#047857] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Overview Cards: What You'll Learn + Prerequisites */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 rounded-2xl bg-white border border-[#E6E1EC] p-5 space-y-3">
            <h2 className="type-section-heading text-base font-semibold text-[#28252D] m-0">
              What you&apos;ll learn
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 m-0 p-0 list-none">
              {skill.whatYouWillLearn.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#575163]">
                  <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#FAF8FC] border border-[#E6E1EC] p-5 space-y-3">
            <h2 className="type-section-heading text-base font-semibold text-[#28252D] m-0">
              Prerequisites
            </h2>
            <ul className="space-y-2 m-0 pl-4 text-xs sm:text-[13px] text-[#575163] list-disc">
              {skill.prerequisites.map((pre, idx) => (
                <li key={idx}>{pre}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Level Tabs: Beginner / Intermediate / Advanced */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {skill.modules.map((mod) => {
              const active = mod.level === activeLevel;
              return (
                <button
                  key={mod.level}
                  type="button"
                  onClick={() => setActiveLevel(mod.level)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#6D44B8] border-[#6D44B8] text-white shadow-xs"
                      : "bg-white border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:border-[#CFC7DC]"
                  }`}
                >
                  {mod.level} · {mod.title}
                </button>
              );
            })}
          </div>

          {/* Active Module Lessons */}
          <div className="space-y-4">
            {activeModule?.lessons.map((lesson) => {
              const isDone = completedLessonIds.includes(lesson.id);
              return (
                <article
                  key={lesson.id}
                  className="rounded-2xl bg-white border border-[#E6E1EC] p-5 sm:p-6 space-y-4 shadow-[0_6px_22px_-16px_rgba(40,37,45,0.1)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#6D44B8]">
                        <span>{lesson.level.toUpperCase()}</span>
                        <span>•</span>
                        <span>{lesson.durationMinutes} min</span>
                      </div>
                      <h3 className="type-section-heading text-lg font-semibold text-[#28252D] m-0">
                        {lesson.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#575163] m-0">{lesson.summary}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleLesson(lesson.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer shrink-0 ${
                        isDone
                          ? "bg-[#E6F4EE] border-[#047857]/30 text-[#047857]"
                          : "bg-white border-[#E6E1EC] text-[#28252D] hover:border-[#6D44B8]"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#7E778B]" />
                      )}
                      <span>{isDone ? "Completed" : "Mark Complete"}</span>
                    </button>
                  </div>

                  <p className="type-body text-sm text-[#28252D] leading-relaxed m-0">
                    {lesson.explanation}
                  </p>

                  {lesson.codeExample && (
                    <div className="rounded-xl overflow-hidden border border-[#E6E1EC] bg-[#141218]">
                      <div className="px-4 py-2 bg-[#1E1A26] border-b border-white/10 flex items-center justify-between text-[11px] text-[#CFC7DC] font-mono">
                        <span className="inline-flex items-center gap-1.5">
                          <Code2 className="w-3.5 h-3.5 text-[#A78BFA]" />
                          {lesson.codeLanguage || "code"}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(lesson.id, lesson.codeExample!)}
                          className="inline-flex items-center gap-1 text-[#CFC7DC] hover:text-white bg-transparent border-none cursor-pointer text-[11px]"
                        >
                          {copiedId === lesson.id ? (
                            <>
                              <Check className="w-3 h-3 text-[#34D399]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 m-0 overflow-x-auto text-xs sm:text-[13px] leading-relaxed text-[#F7F5F2] font-mono">
                        <code>{lesson.codeExample}</code>
                      </pre>
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#7E778B]">Official free reference (external link)</span>
                    <a
                      href={lesson.resourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#6D44B8] hover:underline no-underline"
                    >
                      <span>{lesson.resourceLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Hands-On Exercises + Real-World Project */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <section className="rounded-2xl bg-white border border-[#E6E1EC] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-[#D4A017]" />
              <h2 className="type-section-heading text-base font-semibold text-[#28252D] m-0">
                Practice Exercises
              </h2>
            </div>
            <p className="text-xs text-[#7E778B] m-0">
              Practice these locally in your editor for safe, unrestricted execution.
            </p>

            <div className="space-y-3">
              {skill.exercises.map((ex, idx) => (
                <div key={idx} className="rounded-xl bg-[#FAF8FC] border border-[#E6E1EC] p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#28252D] m-0">{ex.title}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#E6E1EC] text-[10px] font-mono text-[#6D44B8]">
                      {ex.difficulty}
                    </span>
                  </div>
                  <p className="text-xs text-[#575163] m-0 leading-relaxed">{ex.prompt}</p>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedHints((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="text-[11px] font-semibold text-[#6D44B8] hover:underline bg-transparent border-none p-0 cursor-pointer"
                  >
                    {revealedHints[idx] ? "Hide Hint" : "Show Hint"}
                  </button>
                  {revealedHints[idx] && (
                    <p className="text-xs text-[#28252D] bg-[#FEF8D4]/65 border border-[#EDE3AE] rounded-lg p-2.5 m-0">
                      {ex.hint}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white border border-[#E6E1EC] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Rocket className="w-4 h-4 text-[#6D44B8]" />
              <h2 className="type-section-heading text-base font-semibold text-[#28252D] m-0">
                Real-World Capstone Project
              </h2>
            </div>

            <div className="rounded-xl bg-[#EEE8FA]/40 border border-[#D9CEE6] p-4 space-y-3">
              <h3 className="text-base font-semibold text-[#28252D] m-0">{skill.project.title}</h3>
              <p className="text-xs sm:text-sm text-[#575163] m-0 leading-relaxed">
                {skill.project.description}
              </p>
              <div className="space-y-1.5 pt-1">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#6D44B8]">
                  Deliverables
                </div>
                <ul className="space-y-1.5 m-0 p-0 list-none">
                  {skill.project.deliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#28252D]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Interactive Knowledge Check Quiz */}
        <section className="rounded-2xl bg-white border border-[#E6E1EC] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#6D44B8]" />
            <h2 className="type-section-heading text-base font-semibold text-[#28252D] m-0">
              Free Knowledge Check
            </h2>
          </div>

          <div className="space-y-4">
            {skill.quiz.map((q) => {
              const selected = quizAnswers[q.id];
              const answered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;

              return (
                <div key={q.id} className="rounded-xl bg-[#FAF8FC] border border-[#E6E1EC] p-4 space-y-3">
                  <p className="text-sm font-semibold text-[#28252D] m-0">{q.question}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => {
                      let btnCls =
                        "bg-white border-[#E6E1EC] text-[#28252D] hover:border-[#6D44B8]";
                      if (answered) {
                        if (idx === q.correctIndex) {
                          btnCls = "bg-[#E6F4EE] border-[#047857] text-[#047857] font-semibold";
                        } else if (idx === selected) {
                          btnCls = "bg-[#FCEEEE] border-[#B34040] text-[#B34040]";
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition-all cursor-pointer ${btnCls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p
                      className={`text-xs m-0 p-2.5 rounded-lg border ${
                        isCorrect
                          ? "bg-[#E6F4EE] border-[#047857]/30 text-[#047857]"
                          : "bg-[#FFFBEB] border-[#F59E0B]/35 text-[#92400E]"
                      }`}
                    >
                      {isCorrect ? "Correct! " : "Not quite. "}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Recommended Next Skills */}
        {skill.nextSkills.length > 0 && (
          <section className="space-y-3">
            <h2 className="type-section-heading text-base font-semibold text-[#28252D] m-0">
              Recommended Next Skills
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {skill.nextSkills.map((nextSlug) => {
                const next = getSkillBySlug(nextSlug);
                if (!next) return null;
                return (
                  <Link
                    key={next.slug}
                    href={`/learning/skills/${next.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E6E1EC] hover:border-[#6D44B8] text-xs font-semibold text-[#28252D] hover:text-[#6D44B8] no-underline transition-all"
                  >
                    <span>{next.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </HirevixAppShell>
  );
}
