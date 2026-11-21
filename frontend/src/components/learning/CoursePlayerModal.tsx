"use client";

import React, { useState, useMemo } from "react";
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
  Share2,
} from "lucide-react";
import toast from "react-hot-toast";
import { LearningResource } from "@/src/modules/learning/types";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";

interface CoursePlayerModalProps {
  course: LearningResource;
  onClose: () => void;
}

export function CoursePlayerModal({ course, onClose }: CoursePlayerModalProps) {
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

  // Calculate completion percentage
  const completedCount = allLessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const progressPercent = Math.round(
    (completedCount / Math.max(allLessons.length, 1)) * 100
  );

  const isCurrentCompleted = completedLessonIds.includes(currentLesson.id);

  const handleToggleComplete = () => {
    toggleCompleteLesson(currentLesson.id);
    const willBeCompleted = !isCurrentCompleted;

    if (willBeCompleted) {
      toast.success(`Lesson marked as completed! (+10 XP)`);
      // Sync with backend API
      fetch("/api/v1/learning/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: "default_user",
          course_id: course.id,
          lesson_id: currentLesson.id,
          progress_percentage: progressPercent,
          status: progressPercent >= 100 ? "completed" : "in_progress",
        }),
      }).catch(() => {});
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#120D2B]/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-6xl h-[92vh] rounded-[28px] border border-[#E9E2FF] shadow-2xl flex flex-col overflow-hidden font-sans">
        {/* ── TOP NAV HEADER ── */}
        <div className="px-6 py-4 border-b border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#6941F5]/10 text-[#6941F5] uppercase tracking-wider shrink-0">
              {course.provider}
            </span>
            <h2 className="text-base sm:text-lg font-bold font-['Satoshi'] text-[#1B1535] truncate">
              {course.title}
            </h2>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Progress Bar */}
            <div className="hidden sm:flex items-center gap-3">
              <div className="text-right">
                <span className="text-xs font-semibold text-[#1B1535]">
                  {progressPercent}% Complete
                </span>
                <p className="text-[10px] text-[#51607A]">
                  {completedCount} of {allLessons.length} lessons
                </p>
              </div>
              <div className="w-24 h-2 bg-[#E9E2FF] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#6941F5] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#51607A] hover:text-[#1B1535] hover:bg-white border border-transparent hover:border-[#E9E2FF] transition-all"
              aria-label="Close Course Player"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ── TWO-COLUMN PLAYER BODY ── */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* LEFT: LESSONS SYLLABUS SIDEBAR */}
          <div className="w-full md:w-80 border-r border-[#E9E2FF] bg-[#FAF8FF]/60 flex flex-col overflow-hidden shrink-0">
            <div className="p-4 border-b border-[#E9E2FF]/60 bg-white/60">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#51607A]">
                Course Curriculum ({allLessons.length} Lessons)
              </h3>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1.5 custom-scrollbar">
              {allLessons.map((lesson, idx) => {
                const isActive = idx === activeLessonIndex;
                const isCompleted = completedLessonIds.includes(lesson.id);

                return (
                  <button
                    key={lesson.id}
                    onClick={() => setActiveLessonIndex(idx)}
                    className={`w-full text-left p-3 rounded-2xl transition-all flex items-start gap-3 ${
                      isActive
                        ? "bg-[#6941F5] text-white shadow-sm"
                        : "bg-white hover:bg-[#FAF8FF] text-[#1B1535] border border-[#E9E2FF]/60"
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
                            isActive ? "text-white/70" : "text-[#51607A]"
                          }`}
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-wider ${
                            isActive ? "text-white/80" : "text-[#6941F5]"
                          }`}
                        >
                          Lesson {idx + 1}
                        </span>
                        <span
                          className={`text-[10px] ${
                            isActive ? "text-white/80" : "text-[#51607A]"
                          }`}
                        >
                          {lesson.duration}
                        </span>
                      </div>
                      <p
                        className={`text-xs font-medium truncate mt-0.5 ${
                          isActive ? "text-white font-semibold" : "text-[#1B1535]"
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
            <div className="p-3 border-t border-[#E9E2FF] bg-white flex items-center justify-between text-xs text-[#51607A]">
              <span>Verified curriculum</span>
              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6941F5] hover:underline flex items-center gap-1 font-semibold"
              >
                Official Site <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* RIGHT: INTERACTIVE LEARNING CONTENT WORKSPACE */}
          <div className="flex-1 flex flex-col overflow-hidden bg-white">
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 custom-scrollbar">
              {/* Lesson Header */}
              <div className="space-y-2 border-b border-[#E9E2FF] pb-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#6941F5]">
                  <span>{currentLesson.section}</span>
                  <span>•</span>
                  <span>Lesson {activeLessonIndex + 1}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-[#51607A]">
                    <Clock className="w-3 h-3" /> {currentLesson.duration}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold font-['Satoshi'] text-[#1B1535]">
                  {currentLesson.title}
                </h1>
              </div>

              {/* Video Player or Reading View */}
              {currentLesson.video_id ? (
                <div className="space-y-4">
                  <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-lg border border-[#E9E2FF]">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${currentLesson.video_id}?rel=0`}
                      title={currentLesson.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : null}

              {/* Interactive Lesson Reading & Code Guide */}
              <div className="space-y-6 text-[#1B1535] leading-relaxed">
                <div className="bg-[#FAF8FF] border border-[#E9E2FF] rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#6941F5] font-bold text-sm">
                    <BookOpen className="w-4 h-4" /> Core Learning Objectives
                  </div>
                  <ul className="text-xs sm:text-sm text-[#51607A] space-y-2 list-disc list-inside">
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
                  <h3 className="text-base font-bold text-[#1B1535] font-['Satoshi']">
                    Architectural Deep Dive
                  </h3>
                  <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed">
                    In modern production environments, mastering {currentLesson.title}{" "}
                    is critical for building scalable, reliable applications. When
                    designing modular components or distributed backend handlers, focus on
                    predictability, immutability, and explicit error propagation.
                  </p>
                </div>

                {/* Practical Code Sample */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#51607A]">
                    <span className="flex items-center gap-1 font-semibold text-[#1B1535]">
                      <Code2 className="w-4 h-4 text-[#6941F5]" /> Production Code Pattern
                    </span>
                    <span className="font-mono text-[11px] bg-[#FAF8FF] px-2 py-0.5 rounded border border-[#E9E2FF]">
                      Verified Snippet
                    </span>
                  </div>
                  <pre className="bg-[#120D2B] text-[#FAF8FF] p-4 sm:p-5 rounded-2xl text-xs sm:text-sm font-mono overflow-x-auto shadow-inner">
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
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
                    <Award className="w-4 h-4 text-emerald-600" /> Key Takeaway
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                    Always measure performance in real workload conditions before optimizing.
                    Write clean, readable abstractions that your team can maintain effortlessly.
                  </p>
                </div>
              </div>
            </div>

            {/* ── BOTTOM CONTROL BAR ── */}
            <div className="p-4 sm:px-8 border-t border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  disabled={activeLessonIndex === 0}
                  className="px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold text-[#51607A] hover:text-[#1B1535] bg-white border border-[#E9E2FF] hover:border-[#6941F5] disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <button
                  onClick={handleNext}
                  disabled={activeLessonIndex === allLessons.length - 1}
                  className="px-3 sm:px-4 py-2 rounded-xl text-xs font-semibold text-[#51607A] hover:text-[#1B1535] bg-white border border-[#E9E2FF] hover:border-[#6941F5] disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAIAssistantOpen(true)}
                  className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#6941F5] bg-[#6941F5]/10 hover:bg-[#6941F5]/15 border border-[#6941F5]/20 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Ask AI Assistant
                </button>

                <button
                  onClick={handleToggleComplete}
                  className={`px-4 sm:px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 ${
                    isCurrentCompleted
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                      : "bg-[#6941F5] hover:bg-[#5835D4] text-white"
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
