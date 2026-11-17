"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  BookOpen,
  Award,
  Clock,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Code2,
  FolderGit2,
  ShieldCheck,
  TrendingUp,
  FileCheck2,
  Bookmark,
  Check,
} from "lucide-react";
import type { VerifiedFreeCourse } from "../types";

interface CourseDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: VerifiedFreeCourse | null;
  targetRole: string;
  onLaunchQuiz: (skill: string) => void;
}

export function CourseDetailModal({
  isOpen,
  onClose,
  course,
  targetRole,
  onLaunchQuiz,
}: CourseDetailModalProps) {
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen || !course) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden text-slate-900"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between bg-gradient-to-r from-slate-50 via-white to-blue-50/30">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                  {course.provider}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    course.freeStatus === "100% Free Course"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-teal-50 text-teal-700 border border-teal-200"
                  }`}
                >
                  {course.freeStatus}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    course.certificateStatus.includes("Free Certificate")
                      ? "bg-purple-50 text-purple-700 border border-purple-200"
                      : course.certificateStatus.includes("Optional Paid")
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : "bg-slate-100 text-slate-600 border border-slate-200"
                  }`}
                >
                  {course.certificateStatus}
                </span>
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 leading-snug">{course.title}</h2>
              <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {course.duration}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <GraduationCap size={12} /> {course.difficulty} Level
                </span>
                <span>•</span>
                <span className="text-slate-400">Verified: {course.lastVerified}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
            {/* Why Recommended Section */}
            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 block mb-1 flex items-center gap-1">
                <Sparkles size={13} className="text-blue-600" />
                Why Hirevix Recommends This
              </span>
              <p className="text-xs text-blue-950 leading-relaxed font-medium">
                This course directly addresses a verified skill gap in your profile for{" "}
                <span className="font-bold underline decoration-blue-300">{targetRole}</span>. Mastering{" "}
                <span className="font-bold">{course.skill}</span> satisfies a key prerequisite for production
                workflows and recruiter job requisitions.
              </p>
              <div className="mt-2.5 flex items-center gap-2 text-[11px] font-semibold text-emerald-700 bg-white/70 py-1.5 px-2.5 rounded-lg border border-emerald-100">
                <TrendingUp size={13} className="shrink-0" />
                <span>{course.careerImpact}</span>
              </div>
            </div>

            {/* Prerequisites & Outcomes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/40">
                <span className="text-[11px] font-bold text-slate-700 block mb-2">Prerequisites</span>
                <ul className="space-y-1.5">
                  {course.prerequisites.map((req, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/40">
                <span className="text-[11px] font-bold text-slate-700 block mb-2">
                  Learning Outcomes
                </span>
                <ul className="space-y-1.5">
                  {course.learningOutcomes.map((out, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Syllabus / Lessons */}
            <div>
              <span className="text-xs font-bold text-slate-800 block mb-2 flex items-center gap-1.5">
                <BookOpen size={13} className="text-blue-600" />
                Curriculum Modules ({course.lessons.length} Lessons)
              </span>
              <div className="space-y-1.5">
                {course.lessons.map((lesson, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700"
                  >
                    <span className="font-medium">
                      <span className="text-slate-400 mr-2 font-mono">{idx + 1}.</span>
                      {lesson.title}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">{lesson.duration}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Practice & Capstone Project */}
            {course.capstoneProject && (
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-900 text-slate-100">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
                  <FolderGit2 size={14} />
                  Connected Capstone Deliverable
                </div>
                <h4 className="text-sm font-bold text-white mb-1">
                  {course.capstoneProject.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {course.capstoneProject.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {course.capstoneProject.deliverables.map((deliv, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-slate-800 text-slate-200 border border-slate-700"
                    >
                      ✓ {deliv}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Source Transparency Note */}
            <div className="text-[11px] text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-200/80 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-600" />
                Audited Free Resource via {course.provider}
              </span>
              <span className="text-slate-400 font-mono text-[10px]">
                {course.certificateStatus}
              </span>
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  isSaved
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {isSaved ? <Check size={13} /> : <Bookmark size={13} />}
                {isSaved ? "Saved" : "Save Course"}
              </button>

              <button
                onClick={() => {
                  onClose();
                  onLaunchQuiz(course.skill);
                }}
                className="py-2 px-3.5 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <FileCheck2 size={13} />
                Take Verification Quiz
              </button>
            </div>

            <a
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold no-underline transition-colors shadow-xs flex items-center gap-1.5"
            >
              Start Free Course <ExternalLink size={13} />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
