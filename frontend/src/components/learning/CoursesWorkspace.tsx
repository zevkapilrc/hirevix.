"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  Bookmark,
  ExternalLink,
  Clock,
  Filter,
  CheckCircle2,
  X,
  ChevronRight,
  RotateCcw,
  GraduationCap,
  Layers,
  Tag,
} from "lucide-react";
import toast from "react-hot-toast";

import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";
import { LearningResource } from "@/src/modules/learning/types";
import { LearningHubNav } from "./LearningHubNav";

const CATEGORIES = [
  "All",
  "Programming",
  "Data",
  "Artificial Intelligence",
  "Development",
  "Infrastructure",
  "Professional",
];

const DOMAIN_CATEGORY_MAP: Record<string, string[]> = {
  "Programming": ["programming", "computer science"],
  "Data": ["data science", "databases", "data"],
  "Artificial Intelligence": ["machine learning", "generative ai", "artificial intelligence", "ai"],
  "Development": ["web development", "ui/ux design", "development"],
  "Infrastructure": ["cloud & devops", "cybersecurity", "infrastructure"],
  "Professional": ["professional", "software engineering", "system design"],
};

const DIFFICULTIES = ["All", "beginner", "intermediate", "advanced"];

export function CoursesWorkspace() {
  const { toggleSaveResource, isResourceSaved } = useLearningStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedCourseModal, setSelectedCourseModal] =
    useState<LearningResource | null>(null);

  // Filtered Courses
  const filteredCourses = useMemo(() => {
    return CURATED_FREE_RESOURCES.filter((course) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          course.title.toLowerCase().includes(q) ||
          course.provider.toLowerCase().includes(q) ||
          course.description.toLowerCase().includes(q) ||
          course.skills.some((s) => s.toLowerCase().includes(q));
        if (!matches) return false;
      }

      if (selectedCategory !== "All") {
        const catKey = selectedCategory.toLowerCase();
        const courseCat = course.category?.toLowerCase() || "";
        const allowedInDomain = DOMAIN_CATEGORY_MAP[selectedCategory] || [catKey];
        const matchesCategory =
          courseCat === catKey ||
          allowedInDomain.includes(courseCat) ||
          course.skills.some((s) => allowedInDomain.some((d) => s.toLowerCase().includes(d)));
        if (!matchesCategory) {
          return false;
        }
      }

      if (selectedDifficulty !== "All") {
        if (course.difficulty !== selectedDifficulty) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16 font-sans">
      {/* ── 01. SHARED LEARNING NAVIGATION HUB ── */}
      <LearningHubNav activeTab="courses" />

      {/* ── 02. HEADER BANNER ── */}
      <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E9E2FF]">
              Course Catalog
            </span>
            <span className="text-xs font-bold text-[#51607A]">
              {CURATED_FREE_RESOURCES.length} Open-Access Courses & Resources
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] tracking-tight m-0">
            Verified Technical Courses
          </h1>
          <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed m-0">
            Browse accredited courses, hands-on tutorials, and official documentation from leading computer science departments and open-source foundations.
          </p>
        </div>

        <Link
          href="/learning/paths"
          className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs shrink-0 no-underline"
        >
          <GraduationCap size={15} />
          <span>Explore Learning Paths</span>
        </Link>
      </div>

      {/* ── 03. TOOLBAR & FILTERS ── */}
      <div className="bg-white rounded-2xl border border-[#E9E2FF] p-4 shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search bar */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by course, skill, or provider (e.g. CS50, React, MIT)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl text-[#17143F] placeholder-[#51607A] focus:outline-none focus:bg-white focus:border-[#6941F5] transition"
            />
          </div>

          {/* Difficulty selector */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <div className="flex items-center gap-2 text-xs text-[#51607A]">
              <span className="font-semibold">Difficulty:</span>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl px-3 py-1.5 text-xs font-bold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d === "All" ? "All Levels" : d.charAt(0).toUpperCase() + d.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {(searchQuery || selectedCategory !== "All" || selectedDifficulty !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setSelectedDifficulty("All");
                }}
                className="text-xs font-bold text-[#6941F5] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-[#E9E2FF] no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 border ${
                  isSelected
                    ? "bg-[#17143F] border-[#17143F] text-white"
                    : "bg-[#FAF8FF] border-[#E9E2FF] text-[#51607A] hover:bg-white hover:text-[#17143F]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 04. COURSES GALLERY ── */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-12 text-center shadow-xs space-y-4 max-w-2xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-center mx-auto text-[#6941F5]">
            <BookOpen size={24} />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
              No courses match your filter
            </h3>
            <p className="text-xs text-[#51607A] leading-relaxed max-w-md mx-auto m-0">
              Try switching your category or clearing search keywords to view all verified open-access courses.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
              setSelectedDifficulty("All");
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const saved = isResourceSaved(course.id);

            return (
              <div
                key={course.id}
                onClick={() => setSelectedCourseModal(course)}
                className="bg-white rounded-2xl border border-[#E9E2FF] p-6 shadow-2xs hover:border-[#6941F5]/40 hover:shadow-xs transition cursor-pointer flex flex-col justify-between space-y-4 text-left"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]">
                      {course.provider}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveResource(course.id);
                        toast.success(
                          saved
                            ? "Removed from saved courses"
                            : "Saved to My Learning!"
                        );
                      }}
                      className={`p-1.5 rounded-lg border transition ${
                        saved
                          ? "bg-[#F0ECFF] border-[#6941F5] text-[#6941F5]"
                          : "bg-white border-[#E9E2FF] text-[#51607A] hover:text-[#17143F]"
                      }`}
                    >
                      <Bookmark size={13} className={saved ? "fill-current" : ""} />
                    </button>
                  </div>

                  <h3 className="text-base font-bold font-['Satoshi',sans-serif] text-[#1B1535] leading-snug m-0">
                    {course.title}
                  </h3>

                  <p className="text-xs text-[#51607A] leading-relaxed line-clamp-3 m-0">
                    {course.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {course.skills.map((sk, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-semibold text-[#17143F]"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-xs text-[#51607A]">
                  <span className="flex items-center gap-1 font-medium">
                    <Clock size={12} className="text-[#6941F5]" />
                    <span>{course.duration}</span>
                  </span>

                  <span className="font-bold text-[#6941F5] flex items-center gap-1">
                    <span>View Details</span>
                    <ChevronRight size={13} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── 05. COURSE DETAIL MODAL ── */}
      {selectedCourseModal && (
        <div className="fixed inset-0 z-50 bg-[#17143F]/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] border border-[#E9E2FF] max-w-xl w-full p-6 sm:p-8 shadow-xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-4 border-b border-[#E9E2FF]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-md border border-[#E9E2FF]">
                  {selectedCourseModal.provider}
                </span>
                <h3 className="text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] mt-1 m-0">
                  {selectedCourseModal.title}
                </h3>
                <p className="text-xs text-[#51607A] mt-0.5 m-0">
                  Duration: {selectedCourseModal.duration} • Level:{" "}
                  {selectedCourseModal.difficulty}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCourseModal(null)}
                className="p-2 rounded-xl border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F] transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4 text-xs text-[#51607A] leading-relaxed">
              <div>
                <strong className="text-[#17143F] font-bold block mb-1">
                  Course Overview:
                </strong>
                <p className="m-0">{selectedCourseModal.description}</p>
              </div>

              <div>
                <strong className="text-[#17143F] font-bold block mb-1.5">
                  Core Competencies Covered:
                </strong>
                <div className="flex flex-wrap gap-2">
                  {selectedCourseModal.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#17143F]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {selectedCourseModal.topics && selectedCourseModal.topics.length > 0 && (
                <div>
                  <strong className="text-[#17143F] font-bold block mb-1">
                    Modules & Curriculum Topics:
                  </strong>
                  <ul className="list-disc pl-5 space-y-1 m-0">
                    {selectedCourseModal.topics.map((t, idx) => (
                      <li key={idx}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  toggleSaveResource(selectedCourseModal.id);
                  toast.success(
                    isResourceSaved(selectedCourseModal.id)
                      ? "Removed from saved courses"
                      : "Saved to My Learning!"
                  );
                }}
                className="px-4 py-2.5 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#17143F] transition cursor-pointer flex items-center gap-1.5"
              >
                <Bookmark
                  size={13}
                  className={
                    isResourceSaved(selectedCourseModal.id)
                      ? "fill-[#6941F5] text-[#6941F5]"
                      : ""
                  }
                />
                <span>
                  {isResourceSaved(selectedCourseModal.id)
                    ? "Saved"
                    : "Save to My Learning"}
                </span>
              </button>

              <a
                href={selectedCourseModal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs no-underline"
              >
                <span>Start Learning on Provider Site</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CoursesWorkspace;

