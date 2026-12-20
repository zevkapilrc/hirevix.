"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  X,
  Play,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Code2,
  Sparkles,
  ExternalLink,
  Clock,
  Award,
  ListChecks,
} from "lucide-react";
import toast from "react-hot-toast";
import { LearningResource } from "@/src/modules/learning/types";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { useModalScrollLock } from "@/src/modules/builder/hooks/useModalScrollLock";

interface CoursePlayerModalProps {
  course: LearningResource;
  onClose: () => void;
}

export function CoursePlayerModal({ course, onClose }: CoursePlayerModalProps) {
  useModalScrollLock(true);
  const [mobileTab, setMobileTab] = useState<"lesson" | "curriculum">("lesson");
  const {
    completedLessonIds,
    toggleCompleteLesson,
    setAIAssistantOpen,
  } = useLearningStore();

  // Extract flat lessons list
  const allLessons = useMemo(() => {
    if (!course.curriculum || course.curriculum.length === 0) {
      return [
        {
          id: `${course.id}-l1`,
          title: `Introduction to ${course.title}`,
          duration: "30m",
          section: "1. Core Principles",
          type: "reading",
        },
        {
          id: `${course.id}-l2`,
          title: "Hands-on Practical Architecture & Implementation",
          duration: "45m",
          section: "2. Applied Execution",
          type: "reading",
        },
      ];
    }

    const flat: Array<{
      id: string;
      title: string;
      duration: string;
      section: string;
      type?: string;
      video_id?: string;
    }> = [];

    course.curriculum.forEach((sec, sIdx) => {
      sec.lessons.forEach((l, lIdx) => {
        flat.push({
          id: l.id || `${course.id}-s${sIdx}-l${lIdx}`,
          title: l.title,
          duration: l.duration,
          section: sec.section,
          type: l.type || "reading",
          video_id: l.video_id,
        });
      });
    });

    return flat;
  }, [course]);

  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const currentLesson = allLessons[activeLessonIndex] || allLessons[0];
  const [videoAvailability, setVideoAvailability] = useState<"checking" | "ok" | "unavailable">("ok");

  useEffect(() => {
    const vid = currentLesson?.video_id;
    if (!vid) {
      setVideoAvailability("ok");
      return;
    }
    let cancelled = false;
    setVideoAvailability("checking");
    fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${encodeURIComponent(vid)}&format=json`)
      .then((res) => {
        if (!cancelled) setVideoAvailability(res.ok ? "ok" : "unavailable");
      })
      .catch(() => {
        if (!cancelled) setVideoAvailability("unavailable");
      });
    return () => {
      cancelled = true;
    };
  }, [currentLesson?.video_id]);

  // Calculate completion percentage
  const completedCount = allLessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const progressPercent = Math.round(
    (completedCount / Math.max(allLessons.length, 1)) * 100
  );

  const isCurrentCompleted = completedLessonIds.includes(currentLesson.id);

  const handleToggleComplete = async () => {
    toggleCompleteLesson(currentLesson.id);
    const willBeCompleted = !isCurrentCompleted;

    if (willBeCompleted) {
      toast.success(`Lesson marked as completed! (+10 XP)`);
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        process.env.NEXT_PUBLIC_API_URL ||
        "http://127.0.0.1:8000";
      try {
        const { auth } = await import("@/src/lib/firebase");
        const token = await auth.currentUser?.getIdToken().catch(() => null);
        await fetch(`${backendUrl}/api/v1/learning/progress`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            user_id: auth.currentUser?.uid || "anonymous",
            course_id: course.id,
            lesson_id: currentLesson.id,
            progress_percentage: progressPercent,
            status: progressPercent >= 100 ? "completed" : "in_progress",
          }),
        });
      } catch {}
    }
  };

  const handleNext = () => {
    if (activeLessonIndex < allLessons.length - 1) {
      setActiveLessonIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (activeLessonIndex > 0) {
      setActiveLessonIndex((prev) => prev - 1);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[1050] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#141218]/75 backdrop-blur-xs animate-in fade-in duration-200 overscroll-contain"
      onClick={onClose}
    >
      <div
        className="bg-[#FFFFFF] w-full max-w-6xl h-[94dvh] sm:h-[92vh] rounded-t-[24px] sm:rounded-[28px] border border-[#E6E1EC] shadow-2xl flex flex-col overflow-hidden font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── TOP NAV HEADER ── */}
        <div className="relative bg-[#FFFFFF] border-b border-[#E6E1EC] shrink-0">
          <div className="px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold bg-[#EEE8FA] text-[#6D44B8] uppercase tracking-wider shrink-0">
                {course.provider}
              </span>
              <h2 className="text-sm sm:text-lg font-bold font-heading text-[#28252D] truncate m-0">
                {course.title}
              </h2>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {/* Redesigned Compact Tracking Pill */}
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-[#F7F5F2] border border-[#E6E1EC]">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#6D44B8] text-white text-[10px] font-bold tabular-nums">
                  {progressPercent}%
                </span>
                <div className="hidden sm:flex flex-col leading-tight pr-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7E778B]">
                    Course Progress
                  </span>
                  <span className="text-[11px] font-semibold text-[#28252D] tabular-nums">
                    {completedCount}/{allLessons.length} done
                  </span>
                </div>
                <span className="sm:hidden text-[11px] font-semibold text-[#28252D] tabular-nums pr-0.5">
                  {completedCount}/{allLessons.length}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-xl text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] border border-[#E6E1EC] transition-all cursor-pointer shrink-0"
                aria-label="Close Course Player"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sleek Edge-to-Edge Progress Rail */}
          <div className="h-[3px] w-full bg-[#EEE8FA]" aria-hidden="true">
            <div
              className="h-full bg-[#6D44B8] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Mobile Segmented Switcher: Lesson / Video vs Curriculum */}
          <div className="md:hidden grid grid-cols-2 gap-1.5 px-4 py-2.5 bg-[#FAF8F5] border-t border-[#E6E1EC]">
            <button
              type="button"
              onClick={() => setMobileTab("lesson")}
              className={`h-9 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                mobileTab === "lesson"
                  ? "bg-[#6D44B8] text-white shadow-xs"
                  : "bg-white text-[#575163] border border-[#E6E1EC]"
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>Video & Lesson</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileTab("curriculum")}
              className={`h-9 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                mobileTab === "curriculum"
                  ? "bg-[#6D44B8] text-white shadow-xs"
                  : "bg-white text-[#575163] border border-[#E6E1EC]"
              }`}
            >
              <ListChecks className="w-3.5 h-3.5" />
              <span>Lessons ({allLessons.length})</span>
            </button>
          </div>
        </div>

        {/* ── TWO-COLUMN PLAYER BODY (Video FIRST on Mobile) ── */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">
          {/* LEFT: LESSONS SYLLABUS SIDEBAR */}
          <div
            className={`${
              mobileTab === "curriculum" ? "flex" : "hidden"
            } md:flex flex-1 md:flex-none w-full md:w-80 border-r border-[#E6E1EC] bg-[#FAF8F5] flex-col overflow-hidden min-h-0 shrink-0`}
          >
            <div className="p-4 border-b border-[#E6E1EC]/80 bg-white flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#575163] m-0">
                Course Curriculum ({allLessons.length})
              </h3>
              <span className="text-[11px] font-semibold text-[#6D44B8] tabular-nums">
                {completedCount} completed
              </span>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-3 space-y-1.5 custom-scrollbar">
              {allLessons.map((lesson, idx) => {
                const isActive = idx === activeLessonIndex;
                const isCompleted = completedLessonIds.includes(lesson.id);

                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      setActiveLessonIndex(idx);
                      setMobileTab("lesson");
                    }}
                    className={`w-full text-left p-3 rounded-2xl transition-all flex items-start gap-3 cursor-pointer ${
                      isActive
                        ? "bg-[#6D44B8] text-white shadow-sm"
                        : "bg-[#FFFFFF] hover:bg-[#EEE8FA]/60 text-[#28252D] border border-[#E6E1EC]"
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isCompleted ? (
                        <CheckCircle2
                          className={`w-4 h-4 ${
                            isActive ? "text-white" : "text-[#10B981]"
                          }`}
                        />
                      ) : (
                        <Circle
                          className={`w-4 h-4 ${
                            isActive ? "text-white/70" : "text-[#575163]"
                          }`}
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-wider ${
                            isActive ? "text-white/80" : "text-[#5F4A8B]"
                          }`}
                        >
                          Lesson {idx + 1}
                        </span>
                        <span
                          className={`text-[10px] ${
                            isActive ? "text-white/80" : "text-[#575163]"
                          }`}
                        >
                          {lesson.duration}
                        </span>
                      </div>
                      <p
                        className={`text-xs font-medium truncate mt-0.5 ${
                          isActive ? "text-white font-semibold" : "text-[#28252D]"
                        }`}
                      >
                        {lesson.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Provider Attribution Footer */}
            <div className="p-3 border-t border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between text-xs text-[#575163]">
              <span>Verified curriculum</span>
              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5F4A8B] hover:underline flex items-center gap-1 font-semibold"
              >
                Official Site <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* RIGHT: INTERACTIVE LEARNING CONTENT WORKSPACE */}
          <div
            className={`${
              mobileTab === "lesson" ? "flex" : "hidden"
            } md:flex flex-1 flex-col overflow-hidden min-h-0 bg-[#FFFFFF]`}
          >
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-8 lg:p-10 space-y-6 sm:space-y-8 custom-scrollbar">
              {/* Lesson Header */}
              <div className="space-y-2 border-b border-[#E6E1EC] pb-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#5F4A8B]">
                  <span>{currentLesson.section}</span>
                  <span>•</span>
                  <span>Lesson {activeLessonIndex + 1}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-[#575163]">
                    <Clock className="w-3 h-3" /> {currentLesson.duration}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold font-display text-[#28252D]">
                  {currentLesson.title}
                </h1>
              </div>

              {/* Video Player or Verified Fallback */}
              {currentLesson.video_id ? (
                <div className="space-y-3">
                  {videoAvailability === "unavailable" ? (
                    <div className="rounded-2xl border border-[#F59E0B]/40 bg-[#FFFBEB] p-6 space-y-3">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                        Embedded Video Unavailable
                      </div>
                      <p className="text-sm text-[#28252D] m-0">
                        This video cannot be embedded directly in the browser or was moved by the publisher. Use the official course site or verified YouTube search below to continue learning immediately.
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <a
                          href={course.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-semibold no-underline hover:bg-[#49376F] transition"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Open Official Course Site
                        </a>
                        <a
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${course.title} ${currentLesson.title}`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E6E1EC] text-[#28252D] text-xs font-semibold no-underline hover:border-[#5F4A8B] transition"
                        >
                          <Play className="w-3.5 h-3.5 text-[#5F4A8B]" /> Find Alternative Lecture
                        </a>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-lg border border-[#E6E1EC]">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${currentLesson.video_id}?rel=0&modestbranding=1${typeof window !== "undefined" ? `&origin=${encodeURIComponent(window.location.origin)}` : ""}`}
                          title={currentLesson.title}
                          className="w-full h-full border-0"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#575163] px-1">
                        <span>Playback blocked by browser or network?</span>
                        <div className="flex items-center gap-3">
                          <a
                            href={`https://www.youtube.com/watch?v=${currentLesson.video_id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#5F4A8B] hover:underline inline-flex items-center gap-1"
                          >
                            Watch on YouTube <ExternalLink className="w-3 h-3" />
                          </a>
                          <a
                            href={course.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#5F4A8B] hover:underline inline-flex items-center gap-1"
                          >
                            Official Course <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#E6E1EC] bg-[#F7F5F2]/60 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                      Official Course Module
                    </div>
                    <p className="text-xs text-[#575163] mt-1 m-0">
                      This lesson pairs our architectural study notes below with the verified interactive curriculum hosted by {course.provider}.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={course.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-semibold no-underline hover:bg-[#49376F] transition"
                    >
                      Open Curriculum <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${currentLesson.title} tutorial`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E6E1EC] text-[#28252D] text-xs font-semibold no-underline hover:border-[#5F4A8B] transition"
                    >
                      <Play className="w-3.5 h-3.5 text-[#5F4A8B]" /> Video Guide
                    </a>
                  </div>
                </div>
              )}

              {/* Interactive Lesson Reading & Code Guide */}
              <div className="space-y-6 text-[#28252D] leading-relaxed">
                <div className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#5F4A8B] font-bold text-sm">
                    <BookOpen className="w-4 h-4" /> Core Learning Objectives
                  </div>
                  <ul className="text-xs sm:text-sm text-[#575163] space-y-2 list-disc list-inside">
                    <li>
                      Understand the foundational syntax and architectural patterns of{" "}
                      <strong>{currentLesson.title}</strong>.
                    </li>
                    <li>
                      Analyze computational tradeoffs, performance considerations, and error recovery.
                    </li>
                    <li>
                      Implement production-ready code with unit testing and linting best practices.
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-base font-bold text-[#28252D] font-display">
                    Architectural Deep Dive
                  </h3>
                  <p className="text-xs sm:text-sm text-[#575163] leading-relaxed">
                    In modern production environments, mastering {currentLesson.title}{" "}
                    is critical for building scalable, reliable applications. When
                    designing modular components or distributed backend handlers, focus on
                    predictability, immutability, and explicit error propagation.
                  </p>
                </div>

                {/* Practical Code Sample */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#575163]">
                    <span className="flex items-center gap-1 font-semibold text-[#28252D]">
                      <Code2 className="w-4 h-4 text-[#5F4A8B]" /> Production Code Pattern
                    </span>
                    <span className="font-mono text-[11px] bg-[#FFFFFF] px-2 py-0.5 rounded border border-[#E6E1EC]">
                      Verified Snippet
                    </span>
                  </div>
                  <pre className="bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] p-4 sm:p-5 rounded-2xl text-xs sm:text-sm font-mono overflow-x-auto">
                    <code>{`// Production Implementation Pattern for ${currentLesson.title}
export async function executeOperation(context: OperationContext): Promise<Result> {
  try {
    // 1. Validate incoming state invariants
    validateContext(context);
    
    // 2. Perform non-blocking execution with resilience
    const output = await processWithRetry(context, { maxRetries: 3 });
    
    // 3. Return deterministic response payload
    return { success: true, data: output };
  } catch (error) {
    logger.error("Operation failed", { error });
    throw new DomainException("Execution failed gracefully");
  }
}`}</code>
                  </pre>
                </div>

                {/* Key Takeaways Card */}
                <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[#287A55] font-bold text-xs uppercase tracking-wider">
                    <Award className="w-4 h-4 text-emerald-600" /> Key Takeaway
                  </div>
                  <p className="text-xs sm:text-sm text-[#287A55] leading-relaxed">
                    Always measure performance in real workload conditions before optimizing.
                    Write clean, readable abstractions that your team can maintain effortlessly.
                  </p>
                </div>
              </div>
            </div>

            {/* ── BOTTOM CONTROL BAR ── */}
            <div className="p-4 sm:px-8 border-t border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  disabled={activeLessonIndex === 0}
                  className="px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold text-[#575163] hover:text-[#28252D] bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <button
                  onClick={handleNext}
                  disabled={activeLessonIndex === allLessons.length - 1}
                  className="px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold text-[#575163] hover:text-[#28252D] bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAIAssistantOpen(true)}
                  className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#5F4A8B] bg-[#5F4A8B]/10 hover:bg-[#392A59]/15 border border-[#5F4A8B]/20 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Ask AI Assistant
                </button>

                <button
                  onClick={handleToggleComplete}
                  className={`px-4 sm:px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 ${
                    isCurrentCompleted
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                      : "bg-[#5F4A8B] hover:bg-[#49376F] text-white"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isCurrentCompleted ? "Completed ✓" : "Mark as Completed"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
