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
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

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
      {/* ── PANEL 7 HERO BANNER: LEARN & GROW ── */}
      <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#FAF8FF] via-[#F8F7FF] to-white border border-[#E9E2FF] p-6 sm:p-10 shadow-sm">
        {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
        <HeroPatternOverlay opacity={0.18} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Skill Curriculum & Project Proof</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#17143F] tracking-tight m-0">
              Learn & Grow
            </h1>

            <p className="text-base text-[#51607A] leading-relaxed max-w-xl m-0">
              Build new skills for a better career. Sequenced learning paths, verified free tier documentation, hands-on portfolio projects, and objective skill passport credentials.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6941F5] hover:bg-[#5427D9] active:bg-[#4D28C4] text-white font-semibold text-xs transition-all shadow-md shadow-[#6941F5]/25 hover:shadow-lg cursor-pointer border-none"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExplorePaths}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#FAF8FF] text-[#17143F] hover:text-[#6941F5] border border-[#E9E2FF] hover:border-[#6941F5]/40 font-semibold text-xs transition-all shadow-2xs cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Browse All Free Resources ({totalFreeResourcesCount})</span>
              </button>
            </div>
          </div>

          {/* Right Visual Image: Stack of Books & Mortarboard */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[340px] aspect-[4/3] rounded-[20px] overflow-hidden border border-[#E9E2FF] bg-white shadow-md">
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
        <div className="mt-8 pt-8 border-t border-[#E9E2FF] text-left">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#51607A]">Popular Courses</span>
            <Link
              href="/learning/courses"
              className="text-xs text-[#6941F5] hover:underline font-semibold flex items-center gap-1 no-underline"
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
                  className="flex items-center gap-3.5 p-4 rounded-[18px] bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-2xs hover:shadow-sm transition-all text-left group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#17143F] group-hover:text-[#6941F5] transition-colors m-0 leading-snug">
                      {course.title}
                    </h4>
                    <span className="text-[11px] text-[#51607A] flex items-center gap-1 mt-1 font-medium">
                      <Clock className="w-3 h-3 text-[#6B6585]" />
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
      <section className="bg-white rounded-[20px] border border-[#E9E2FF] p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-4 text-left">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center font-bold">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-[#51607A] uppercase font-semibold block">Curated Catalog</span>
            <span className="text-sm font-bold text-[#17143F]">{totalPathsCount} Structured Career Paths</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#51607A]">
            <span>Verified Free Resources:</span> <strong className="text-[#10B981]">{totalFreeResourcesCount}+ Verified</strong>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] font-semibold">
            <span>Deterministic Rubric Grading</span>
          </div>
        </div>
      </section>
    </div>
  );
};
