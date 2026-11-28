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
  const initialSearch = searchParams?.get("search");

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
    const q = searchParams?.get("search");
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
      <section className="relative isolate overflow-hidden bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs">
        <HomeHeroBackdrop />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E9E2FF] inline-block">
              Verified Global Course Catalog
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold font-['Satoshi'] text-[#1B1535] tracking-tight m-0">
              Structured Courses from World-Class Providers
            </h1>
            <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed m-0">
              Explore 125+ verified curriculums across 8 engineering &amp; business domains from Harvard, MIT, Google, Microsoft, DeepLearning.AI, and freeCodeCamp.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-3 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-center">
              <span className="text-xl font-bold font-['Satoshi'] text-[#6941F5] block">
                {totalCount}
              </span>
              <span className="text-[10px] font-semibold text-[#51607A] uppercase tracking-wider">
                Verified Courses
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. FILTER & SEARCH TOOLBAR ── */}
      <div className="bg-white rounded-[24px] border border-[#E9E2FF] p-5 shadow-xs space-y-4">
        {/* Top search & dropdown row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search across 125+ courses by title, skill, or provider (e.g. PyTorch, Next.js, Docker, Harvard)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl text-[#1B1535] placeholder-[#51607A]/60 focus:outline-none focus:bg-white focus:border-[#6941F5] transition"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Access Type Pills */}
            <div className="flex items-center gap-1 bg-[#FAF8FF] p-1 rounded-xl border border-[#E9E2FF]">
              {ACCESS_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => {
                    setSelectedAccessType(type.value);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    selectedAccessType === type.value
                      ? "bg-[#6941F5] text-white shadow-xs"
                      : "text-[#51607A] hover:text-[#1B1535]"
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
              className="px-3 py-2 text-xs font-semibold bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl text-[#1B1535] focus:outline-none focus:border-[#6941F5]"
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
              className="px-3 py-2 text-xs font-semibold bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl text-[#1B1535] focus:outline-none focus:border-[#6941F5]"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="duration_asc">Shortest Duration</option>
            </select>
          </div>
        </div>

        {/* Domain Category Scroll Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 custom-scrollbar">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition ${
                  isSelected
                    ? "bg-[#1B1535] text-white shadow-xs"
                    : "bg-[#FAF8FF] text-[#51607A] hover:text-[#1B1535] border border-[#E9E2FF]"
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
        <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-16 text-center space-y-3">
          <div className="w-8 h-8 border-2 border-[#6941F5] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-[#51607A] font-mono">Loading verified courses...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-center mx-auto text-[#6941F5]">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#1B1535]">No courses found</h3>
          <p className="text-xs text-[#51607A] max-w-sm mx-auto">
            No course matches your current filter combination. Try resetting your search or filters.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl text-xs font-bold text-[#6941F5] bg-[#6941F5]/10 hover:bg-[#6941F5]/15 transition"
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
                className="bg-white rounded-[24px] border border-[#E9E2FF] p-6 hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="space-y-3">
                  {/* Provider & Access Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#6941F5] bg-[#6941F5]/10 px-2.5 py-0.5 rounded-full truncate">
                      {course.provider}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider shrink-0 ${
                        isFree
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-blue-50 text-blue-700 border border-blue-200"
                      }`}
                    >
                      {accessTypeLabel}
                    </span>
                  </div>

                  {/* Course Title */}
                  <h3
                    onClick={() => setSelectedCourseModal(course)}
                    className="text-base font-bold font-['Satoshi'] text-[#1B1535] group-hover:text-[#6941F5] transition cursor-pointer line-clamp-2 leading-snug"
                  >
                    {course.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#51607A] line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {course.skills.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-medium text-[#51607A]"
                      >
                        {skill}
                      </span>
                    ))}
                    {course.skills.length > 3 && (
                      <span className="text-[10px] text-[#51607A] font-semibold">
                        +{course.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="pt-5 mt-4 border-t border-[#E9E2FF]/80 space-y-3">
                  {/* Meta metrics */}
                  <div className="flex items-center justify-between text-[11px] text-[#51607A]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#6941F5]" /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-[#1B1535]">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />{" "}
                      {course.rating || 4.9}
                    </span>
                    <span className="capitalize font-medium">
                      {course.difficulty}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedCourseModal(course)}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#FAF8FF] hover:bg-[#6941F5]/10 border border-[#E9E2FF] text-xs font-bold text-[#1B1535] hover:text-[#6941F5] transition text-center"
                    >
                      View Syllabus
                    </button>

                    {course.has_first_party_player ? (
                      <button
                        onClick={() => setPlayerCourse(course)}
                        className="py-2 px-3.5 rounded-xl bg-[#6941F5] hover:bg-[#5835D4] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
                      >
                        <Play className="w-3 h-3 fill-white" /> Learn
                      </button>
                    ) : (
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-3.5 rounded-xl bg-[#1B1535] hover:bg-black text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5 no-underline"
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
                          ? "bg-[#6941F5]/10 border-[#6941F5] text-[#6941F5]"
                          : "border-[#E9E2FF] text-[#51607A] hover:text-[#1B1535] hover:bg-[#FAF8FF]"
                      }`}
                      aria-label="Bookmark Course"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? "fill-[#6941F5]" : ""}`}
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
        <div className="bg-white rounded-[20px] border border-[#E9E2FF] p-4 flex items-center justify-between">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-xl text-xs font-bold text-[#51607A] hover:text-[#1B1535] bg-[#FAF8FF] border border-[#E9E2FF] disabled:opacity-40 disabled:pointer-events-none transition flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <span className="text-xs font-semibold text-[#51607A]">
            Page {currentPage} of {totalPages} ({totalCount} total courses)
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-xl text-xs font-bold text-[#51607A] hover:text-[#1B1535] bg-[#FAF8FF] border border-[#E9E2FF] disabled:opacity-40 disabled:pointer-events-none transition flex items-center gap-1"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ── 06. COURSE DETAIL & SYLLABUS MODAL ── */}
      {selectedCourseModal && (
        <div className="fixed inset-0 z-50 bg-[#120D2B]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-[28px] border border-[#E9E2FF] max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar font-sans">
            <div className="flex items-start justify-between pb-4 border-b border-[#E9E2FF] gap-4">
              <div>
                <span className="text-[11px] font-bold text-[#6941F5] uppercase tracking-wider bg-[#6941F5]/10 px-2.5 py-0.5 rounded-full">
                  {selectedCourseModal.provider}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-['Satoshi'] text-[#1B1535] mt-1.5">
                  {selectedCourseModal.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-[#51607A] mt-1">
                  <span className="flex items-center gap-1 font-semibold text-[#1B1535]">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />{" "}
                    {selectedCourseModal.rating || 4.9}
                  </span>
                  <span>•</span>
                  <span>{selectedCourseModal.duration}</span>
                  <span>•</span>
                  <span className="capitalize">{selectedCourseModal.difficulty}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedCourseModal(null)}
                className="p-2 rounded-xl border border-[#E9E2FF] text-[#51607A] hover:text-[#1B1535] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#51607A] leading-relaxed">
              <div>
                <strong className="text-[#1B1535] font-bold block mb-1">
                  Course Overview:
                </strong>
                <p>{selectedCourseModal.description}</p>
              </div>

              {selectedCourseModal.objectives && (
                <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-2">
                  <strong className="text-[#6941F5] font-bold block">
                    What You&apos;ll Learn:
                  </strong>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#51607A]">
                    {selectedCourseModal.objectives.map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Syllabus Outline */}
              {selectedCourseModal.curriculum && (
                <div className="space-y-2">
                  <strong className="text-[#1B1535] font-bold block">
                    Syllabus Outline:
                  </strong>
                  <div className="space-y-2">
                    {selectedCourseModal.curriculum.map((sec, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3.5 rounded-xl border border-[#E9E2FF] bg-white space-y-1.5"
                      >
                        <h4 className="text-xs font-bold text-[#1B1535]">
                          {sec.section}
                        </h4>
                        <div className="space-y-1 pl-3 text-xs text-[#51607A]">
                          {sec.lessons.map((les, lIdx) => (
                            <div
                              key={lIdx}
                              className="flex items-center justify-between"
                            >
                              <span>{les.title}</span>
                              <span className="text-[11px] font-mono text-[#51607A]">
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

            {/* Modal Actions */}
            <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  toggleSaveResource(selectedCourseModal.id);
                  toast.success(
                    isResourceSaved(selectedCourseModal.id)
                      ? "Removed from saved"
                      : "Saved to My Learning!"
                  );
                }}
                className="px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs font-bold text-[#1B1535] hover:border-[#6941F5] transition flex items-center gap-1.5"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    isResourceSaved(selectedCourseModal.id)
                      ? "fill-[#6941F5] text-[#6941F5]"
                      : ""
                  }`}
                />
                <span>
                  {isResourceSaved(selectedCourseModal.id) ? "Saved" : "Save Course"}
                </span>
              </button>

              <div className="flex items-center gap-2">
                {selectedCourseModal.has_first_party_player && (
                  <button
                    onClick={() => {
                      setPlayerCourse(selectedCourseModal);
                      setSelectedCourseModal(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5835D4] text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" /> Launch Player
                  </button>
                )}

                <a
                  href={selectedCourseModal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#1B1535] hover:bg-black text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5 no-underline"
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
