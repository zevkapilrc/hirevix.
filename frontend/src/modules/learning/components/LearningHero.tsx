"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  BookOpen,
  Code2,
  Database,
  Globe,
  Cpu,
  Clock,
  Compass,
} from "lucide-react";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { StarBorder } from "@/src/components/ui/StarBorder";

interface LearningHeroProps {
  onStartLearning: () => void;
  onExplorePaths: () => void;
  totalPathsCount: number;
  totalFreeResourcesCount: number;
  onSelectCourse?: (query: string) => void;
}

export const LearningHero: React.FC<LearningHeroProps> = ({
  onStartLearning,
  onExplorePaths,
  totalPathsCount,
  totalFreeResourcesCount,
  onSelectCourse,
}) => {
  return (
    <div className="space-y-6">
      {/* ── PANEL 7 COMPACT HEADER BANNER: LEARN & GROW ── */}
      <section className="relative overflow-hidden rounded-[24px] bg-surface border border-line p-6 sm:p-8 shadow-level-1">
        <HomeHeroBackdrop mode="subtle" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
          <div className="lg:col-span-7 space-y-3 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-[11px] font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Skill Curriculum & Project Proof</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
              Learn &amp; Grow
            </h1>

            <p className="text-sm text-ink-600 leading-relaxed max-w-xl m-0">
              Sequenced learning paths, curated third-party open documentation, hands-on portfolio projects, and Skill Passport evidence. External courses and certificates are issued by their respective providers.
            </p>

            {/* Action Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onStartLearning}
                data-typography-role="button"
                className="type-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white font-semibold text-xs transition-all cursor-pointer shadow-xs border-none"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExplorePaths}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-primary-50 text-ink-950 hover:text-primary-700 border border-line hover:border-primary-300 font-semibold text-xs transition-all cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-primary-600" />
                <span>Browse Free Resources ({totalFreeResourcesCount})</span>
              </button>
            </div>
          </div>

          {/* Right Visual Image */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[300px] aspect-[4/3] rounded-2xl overflow-hidden border border-line bg-surface shadow-level-1">
              <Image
                src="/marketing/learning_books.png"
                alt="Learn & Grow Books"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>

        {/* Popular Courses Row (4 Cards) */}
        <div className="mt-8 pt-8 border-t border-line text-left relative z-10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-500">Popular Courses</span>
            <Link
              href="/learning/courses"
              className="text-xs text-primary-600 hover:underline font-semibold flex items-center gap-1 no-underline"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Python for Beginners",
                level: "Beginner · 4h",
                icon: Code2,
                query: "Python",
              },
              {
                title: "Data Science Basics",
                level: "Beginner · 5h",
                icon: Database,
                query: "Data Science",
              },
              {
                title: "Web Development",
                level: "Beginner · 6h",
                icon: Globe,
                query: "React",
              },
              {
                title: "Machine Learning",
                level: "Intermediate · 8h",
                icon: Cpu,
                query: "Machine Learning",
              },
            ].map((course, idx) => {
              const Icon = course.icon;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectCourse && onSelectCourse(course.query)}
                  className="flex items-center gap-3.5 p-4 rounded-[18px] bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 shadow-2xs hover:shadow-sm transition-all text-left group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors m-0 leading-snug">
                      {course.title}
                    </h4>
                    <span className="text-[11px] text-[#575163] flex items-center gap-1 mt-1 font-medium">
                      <Clock className="w-3 h-3 text-[#7E778B]" />
                      <span>{course.level}</span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curriculum Summary Strip */}
      <section className="bg-[#FFFFFF] rounded-[20px] border border-[#E6E1EC] p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-4 text-left">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center font-bold">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-[#575163] uppercase font-semibold block">Curated Catalog</span>
            <span className="text-sm font-bold text-[#28252D]">{totalPathsCount} Structured Career Paths</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]">
            <span>Verified Free Resources:</span> <strong className="text-[#10B981]">{totalFreeResourcesCount}+ Verified</strong>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-semibold">
            <span>Deterministic Rubric Grading</span>
          </div>
        </div>
      </section>
    </div>
  );
};
