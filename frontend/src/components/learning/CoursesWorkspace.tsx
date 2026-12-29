"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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
  ChevronLeft,
  RotateCcw,
  GraduationCap,
  Layers,
  Tag,
  Star,
  Users,
  Play,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";

import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { LearningResource } from "@/src/modules/learning/types";
import { LearningHubNav } from "./LearningHubNav";
import { CoursePlayerModal } from "./CoursePlayerModal";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

const CATEGORIES = [
  "All",
  "Programming & Software Engineering",
  "Artificial Intelligence & Machine Learning",
  "Data Science & Analytics",
  "Web & Mobile Development",
  "Cloud Computing & DevOps",
  "Cybersecurity & Networks",
  "UI/UX Design & Product",
  "Business, Management & Professional Skills",
];

const ACCESS_TYPES = [
  { label: "All Access", value: "all" },
  { label: "100% Free", value: "free" },
  { label: "Free to Audit", value: "audit" },
  { label: "Paid / Certificate", value: "paid" },
];

const DIFFICULTIES = ["All", "beginner", "intermediate", "advanced"];

export function CoursesWorkspace() {
  const searchParams = useSearchParams();
  const {
    toggleSaveResource,
    isResourceSaved,
    enrollInCourse,
    enrolledCourseIds,
    completedLessonIds,
  } = useLearningStore();

  const initialCategory = searchParams?.get("category");
  const initialAccessType = searchParams?.get("access_type");
  const initialDifficulty = searchParams?.get("difficulty");
  const initialSearch = searchParams?.get("search") || searchParams?.get("q");

  const [searchQuery, setSearchQuery] = useState(initialSearch || "");
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory && CATEGORIES.includes(initialCategory) ? initialCategory : "All"
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState(
    initialDifficulty && DIFFICULTIES.includes(initialDifficulty) ? initialDifficulty : "All"
  );
  const [selectedAccessType, setSelectedAccessType] = useState(
    initialAccessType && ACCESS_TYPES.some((a) => a.value === initialAccessType)
      ? initialAccessType
      : "all"
  );
  const [sortBy, setSortBy] = useState("popular");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(12);

  useEffect(() => {
    const cat = searchParams?.get("category");
    const acc = searchParams?.get("access_type");
    const diff = searchParams?.get("difficulty");
    const q = searchParams?.get("search") || searchParams?.get("q");
    if (cat && CATEGORIES.includes(cat)) {
      setSelectedCategory(cat);
      setCurrentPage(1);
    }
    if (acc && ACCESS_TYPES.some((a) => a.value === acc)) {
      setSelectedAccessType(acc);
      setCurrentPage(1);
    }
    if (diff && DIFFICULTIES.includes(diff)) {
      setSelectedDifficulty(diff);
      setCurrentPage(1);
    }
    if (typeof q === "string" && q.length > 0) {
      setSearchQuery(q);
      setCurrentPage(1);
    }
  }, [searchParams]);

  // API State
  const [courses, setCourses] = useState<LearningResource[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  // Active Modals
  const [selectedCourseModal, setSelectedCourseModal] =
    useState<LearningResource | null>(null);
  const [playerCourse, setPlayerCourse] = useState<LearningResource | null>(
    null
  );

  // Fetch courses from API
  useEffect(() => {
    let mounted = true;
    setLoading(true);

    const params = new URLSearchParams();
    if (selectedCategory !== "All") params.set("category", selectedCategory);
    if (selectedDifficulty !== "All") params.set("difficulty", selectedDifficulty);
    if (selectedAccessType !== "all") params.set("access_type", selectedAccessType);
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (sortBy) params.set("sort_by", sortBy);
    params.set("page", String(currentPage));
    params.set("limit", String(pageSize));

    fetch(`/api/learning/courses?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (mounted && data.success) {
          setCourses(data.courses || []);
          setTotalCount(data.total || 0);
          setTotalPages(data.total_pages || 1);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch courses:", err);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [
    selectedCategory,
    selectedDifficulty,
    selectedAccessType,
    searchQuery,
    sortBy,
    currentPage,
    pageSize,
  ]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedDifficulty("All");
    setSelectedAccessType("all");
    setSortBy("popular");
    setCurrentPage(1);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16 font-sans">
      {/* ── 01. NAVIGATION HUB ── */}
      <LearningHubNav activeTab="courses" />

      {/* ── 02. HEADER BANNER ── */}
      <section className="relative isolate overflow-hidden bg-surface rounded-[24px] border border-line p-6 sm:p-10 shadow-level-1">
        <HomeHeroBackdrop />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#E8DFF0] px-3 py-1 rounded-full border border-[#E6E1EC]/35 inline-block">
              Verified Global Course Catalog
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
              Structured Courses from World-Class Providers
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 leading-relaxed m-0">
              Explore {totalCount > 0 ? totalCount : "verified"} curriculums across 8 engineering &amp; business domains from Harvard, MIT, Google, Microsoft, DeepLearning.AI, and freeCodeCamp.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-5 py-3.5 rounded-2xl bg-dark-dotted text-white border border-white/15 text-center shadow-level-2">
              <span className="text-xl font-bold font-display text-white block tabular-nums">
                {totalCount}
              </span>
              <span className="text-[10px] font-mono font-semibold text-primary-300 uppercase tracking-wider">
                Verified Courses
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. COMPACT FILTER & SEARCH TOOLBAR ── */}
      <div className="bg-white rounded-2xl border border-[#E6E1EC] p-3 sm:p-3.5 shadow-[0_6px_20px_-14px_rgba(40,37,45,0.12)] space-y-2.5">
        {/* Compact single-row search & filters */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-2.5">
          {/* Search Box */}
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#7E778B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search courses by title, skill, or provider..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full h-10 pl-9 pr-8 text-xs sm:text-[13px] bg-[#FAF8FC] border border-[#E6E1EC] rounded-xl text-[#28252D] placeholder:text-[#7E778B] focus:outline-none focus:bg-white focus:border-[#6D44B8] focus:ring-2 focus:ring-[#6D44B8]/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7E778B] hover:text-[#28252D] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Inline Compact Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Access Type Pills */}
            <div className="inline-flex items-center gap-0.5 bg-[#FAF8FC] p-0.5 rounded-xl border border-[#E6E1EC] h-10">
              {ACCESS_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => {
                    setSelectedAccessType(type.value);
                    setCurrentPage(1);
                  }}
                  className={`h-full px-2.5 rounded-[10px] text-[11.5px] font-semibold transition cursor-pointer whitespace-nowrap ${
                    selectedAccessType === type.value
                      ? "bg-[#6D44B8] text-white shadow-2xs"
                      : "text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>

            {/* Difficulty Selector */}
            <select
              value={selectedDifficulty}
              onChange={(e) => {
                setSelectedDifficulty(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by difficulty"
              className="h-10 px-2.5 text-[11.5px] font-semibold bg-[#FAF8FC] border border-[#E6E1EC] rounded-xl text-[#28252D] focus:outline-none focus:bg-white focus:border-[#6D44B8] cursor-pointer"
            >
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d === "All" ? "All Levels" : d.charAt(0).toUpperCase() + d.slice(1)}
                </option>
              ))}
            </select>

            {/* Sort Selector */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort courses"
              className="h-10 px-2.5 text-[11.5px] font-semibold bg-[#FAF8FC] border border-[#E6E1EC] rounded-xl text-[#28252D] focus:outline-none focus:bg-white focus:border-[#6D44B8] cursor-pointer"
            >
              <option value="popular">Popular</option>
              <option value="rating">Top Rated</option>
              <option value="duration_asc">Shortest</option>
            </select>
          </div>
        </div>

        {/* Slim Domain Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1 rounded-full text-[11.5px] font-semibold shrink-0 transition cursor-pointer ${
                  isSelected
                    ? "bg-[#6D44B8] text-white shadow-2xs"
                    : "bg-[#FAF8FC] text-[#575163] hover:text-[#28252D] border border-[#E6E1EC]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 04. COURSE CARDS GRID ── */}
      {loading ? (
        <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-16 text-center space-y-3">
          <div className="w-8 h-8 border-2 border-[#5F4A8B] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-[#575163] font-mono">Loading verified courses...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center mx-auto text-[#5F4A8B]">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#28252D]">No courses found</h3>
          <p className="text-xs text-[#575163] max-w-sm mx-auto">
            No course matches your current filter combination. Try resetting your search or filters.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl text-xs font-bold text-[#5F4A8B] bg-[#5F4A8B]/10 hover:bg-[#392A59]/15 transition"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const isSaved = isResourceSaved(course.id);
            const isEnrolled = enrolledCourseIds.includes(course.id);
            const accessTypeLabel = course.access_type || course.accessType || "Completely Free";
            const isFree = accessTypeLabel.toLowerCase().includes("free") && !accessTypeLabel.toLowerCase().includes("audit");

            return (
              <div
                key={course.id}
                className="bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] p-6 hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="space-y-3">
                  {/* Provider & Access Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#5F4A8B] bg-[#5F4A8B]/10 px-2.5 py-0.5 rounded-full truncate">
                      {course.provider}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider shrink-0 ${
                        isFree
                          ? "bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]"
                          : "bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]"
                      }`}
                    >
                      {accessTypeLabel}
                    </span>
                  </div>

                  {/* Course Title */}
                  <h3
                    onClick={() => setSelectedCourseModal(course)}
                    className="text-base font-bold font-display text-[#28252D] group-hover:text-[#5F4A8B] transition cursor-pointer line-clamp-2 leading-snug"
                  >
                    {course.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#575163] line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {course.skills.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-medium text-[#575163]"
                      >
                        {skill}
                      </span>
                    ))}
                    {course.skills.length > 3 && (
                      <span className="text-[10px] text-[#575163] font-semibold">
                        +{course.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="pt-5 mt-4 border-t border-[#E6E1EC]/80 space-y-3">
                  {/* Meta metrics */}
                  <div className="flex items-center justify-between text-[11px] text-[#575163]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#5F4A8B]" /> {course.duration}
                    </span>
                    {course.rating ? (
                      <span className="flex items-center gap-1 font-semibold text-[#28252D]">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />{" "}
                        {course.rating}
                      </span>
                    ) : null}
                    <span className="capitalize font-medium">
                      {course.difficulty}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedCourseModal(course)}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-bold text-[#28252D] hover:text-[#5F4A8B] transition text-center"
                    >
                      View Syllabus
                    </button>

                    {course.has_first_party_player ? (
                      <button
                        onClick={() => setPlayerCourse(course)}
                        className="py-2 px-3.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
                      >
                        <Play className="w-3 h-3 fill-white" /> Learn
                      </button>
                    ) : (
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => enrollInCourse?.(course.id)}
                        className="py-2 px-3.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5 no-underline"
                      >
                        <ExternalLink className="w-3 h-3" /> Enroll
                      </a>
                    )}

                    <button
                      onClick={() => {
                        toggleSaveResource(course.id);
                        toast.success(
                          isSaved ? "Removed from saved" : "Saved to My Learning!"
                        );
                      }}
                      className={`p-2 rounded-xl border transition ${
                        isSaved
                          ? "bg-[#5F4A8B]/10 border-[#5F4A8B] text-[#5F4A8B]"
                          : "border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2]"
                      }`}
                      aria-label="Bookmark Course"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? "fill-[#5F4A8B]" : ""}`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── 05. PAGINATION ── */}
      {totalPages > 1 && (
        <div className="bg-[#FFFFFF] rounded-[20px] border border-[#E6E1EC] p-4 flex items-center justify-between">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-xl text-xs font-bold text-[#575163] hover:text-[#28252D] bg-[#FFFFFF] border border-[#E6E1EC] disabled:opacity-40 disabled:pointer-events-none transition flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <span className="text-xs font-semibold text-[#575163]">
            Page {currentPage} of {totalPages} ({totalCount} total courses)
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-xl text-xs font-bold text-[#575163] hover:text-[#28252D] bg-[#FFFFFF] border border-[#E6E1EC] disabled:opacity-40 disabled:pointer-events-none transition flex items-center gap-1"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ── 06. COURSE DETAIL & SYLLABUS MODAL ── */}
      {selectedCourseModal && (
        <div
          className="fixed inset-0 z-[1050] bg-[#141218]/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6 animate-in fade-in duration-200 overscroll-contain"
          onClick={() => setSelectedCourseModal(null)}
        >
          <div
            className="bg-[#FFFFFF] rounded-t-[24px] sm:rounded-[28px] border border-[#E6E1EC] max-w-2xl w-full shadow-2xl max-h-[90dvh] flex flex-col overflow-hidden font-sans"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Drag Handle */}
            <div className="sm:hidden pt-2.5 pb-1 flex justify-center bg-white shrink-0">
              <div className="w-10 h-1 rounded-full bg-[#D9CEE6]" />
            </div>

            {/* Sticky Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-[#E6E1EC] bg-white flex items-start justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <span className="inline-flex text-[10px] sm:text-[11px] font-bold text-[#6D44B8] uppercase tracking-wider bg-[#EEE8FA] px-2.5 py-0.5 rounded-full">
                  {selectedCourseModal.provider}
                </span>
                <h3 className="text-lg sm:text-2xl font-bold font-heading text-[#28252D] mt-1.5 leading-snug m-0">
                  {selectedCourseModal.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs text-[#575163] mt-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E6E1EC] font-semibold text-[#28252D]">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    {selectedCourseModal.rating || 4.9}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E6E1EC]">
                    {selectedCourseModal.duration}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E6E1EC] capitalize">
                    {selectedCourseModal.difficulty}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourseModal(null)}
                aria-label="Close syllabus"
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] transition shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Syllabus Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7 py-5 space-y-5 text-xs sm:text-sm text-[#575163] leading-relaxed custom-scrollbar">
              <div>
                <strong className="text-[#28252D] font-bold block mb-1.5 text-xs uppercase tracking-wider">
                  Course Overview
                </strong>
                <p className="m-0">{selectedCourseModal.description}</p>
              </div>

              {selectedCourseModal.objectives && (
                <div className="p-4 rounded-2xl bg-[#EEE8FA]/45 border border-[#D9CEE6] space-y-2">
                  <strong className="text-[#6D44B8] font-bold block text-xs uppercase tracking-wider">
                    What You&apos;ll Learn
                  </strong>
                  <ul className="space-y-1.5 text-xs text-[#28252D] m-0 pl-4 list-disc">
                    {selectedCourseModal.objectives.map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Syllabus Outline */}
              {selectedCourseModal.curriculum && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <strong className="text-[#28252D] font-bold text-xs uppercase tracking-wider">
                      Syllabus Outline
                    </strong>
                    <span className="text-[11px] font-mono text-[#7E778B]">
                      {selectedCourseModal.curriculum.length} modules
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {selectedCourseModal.curriculum.map((sec, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-2xl border border-[#E6E1EC] bg-[#FAF8F5] overflow-hidden"
                      >
                        <div className="px-4 py-2.5 bg-white border-b border-[#E6E1EC] flex items-center justify-between gap-2">
                          <h4 className="text-xs font-bold text-[#28252D] m-0 truncate">
                            {sec.section}
                          </h4>
                          <span className="text-[10px] font-mono text-[#6D44B8] bg-[#EEE8FA] px-2 py-0.5 rounded-full shrink-0">
                            {sec.lessons.length} lessons
                          </span>
                        </div>
                        <div className="divide-y divide-[#E6E1EC]/70">
                          {sec.lessons.map((les, lIdx) => (
                            <div
                              key={lIdx}
                              className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-[#575163]"
                            >
                              <span className="truncate text-[#28252D]">{les.title}</span>
                              <span className="text-[11px] font-mono text-[#7E778B] shrink-0">
                                {les.duration}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Bottom Modal Actions */}
            <div className="px-5 sm:px-7 py-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] border-t border-[#E6E1EC] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  toggleSaveResource(selectedCourseModal.id);
                  toast.success(
                    isResourceSaved(selectedCourseModal.id)
                      ? "Removed from saved"
                      : "Saved to My Learning!"
                  );
                }}
                className="px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs font-bold text-[#28252D] hover:border-[#6D44B8] transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    isResourceSaved(selectedCourseModal.id)
                      ? "fill-[#6D44B8] text-[#6D44B8]"
                      : ""
                  }`}
                />
                <span>
                  {isResourceSaved(selectedCourseModal.id) ? "Saved" : "Save Course"}
                </span>
              </button>

              <div className="grid grid-cols-1 sm:flex items-center gap-2">
                {selectedCourseModal.has_first_party_player && (
                  <button
                    type="button"
                    onClick={() => {
                      setPlayerCourse(selectedCourseModal);
                      setSelectedCourseModal(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs font-bold transition shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" /> Launch Player
                  </button>
                )}

                <a
                  href={selectedCourseModal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs font-bold transition shadow-sm flex items-center justify-center gap-1.5 no-underline"
                >
                  <span>Open on Provider Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 07. INTERACTIVE COURSE PLAYER MODAL ── */}
      {playerCourse && (
        <CoursePlayerModal
          course={playerCourse}
          onClose={() => setPlayerCourse(null)}
        />
      )}
    </div>
  );
}

export default CoursesWorkspace;
