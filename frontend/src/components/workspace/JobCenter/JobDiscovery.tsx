"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, RefreshCw, Zap, AlertTriangle, MapPin, DollarSign, Clock,
  ExternalLink, Bookmark, ChevronRight, ArrowRight, ArrowLeft,
  Building2, Briefcase, Layers, Globe
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import { getJobs, rankJobsByProfile } from "@/src/lib/services/jobsService";
import type { JobPosting } from "@/src/lib/services/types";
import { BookmarkButton } from "@/src/components/ui/BookmarkButton";

// ── Match Score Badge ────────────────────────────────────────────
function MatchBadge({ pct }: { pct: number }) {
  const color =
    pct >= 85 ? "#10B981" :
    pct >= 70 ? "#D97706" :
    "#3D66A8";
  return (
    <div
      className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black font-mono shadow-xs"
      style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}
    >
      <Zap size={10} />
      {pct}% MATCH
    </div>
  );
}

// ── Ghost Job Risk Badge ───────────────────────────────────────────────
function GhostBadge() {
  return (
    <div
      className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold font-mono"
      style={{ background: "#78350F20", color: "#F59E0B", border: "1px solid #F59E0B30" }}
      title="Stale posting (30+ days old). Apply with caution."
    >
      <AlertTriangle size={9} />
      Ghost Job Flag
    </div>
  );
}

// ── Memoized Job Card Component ──────────────────────────────────────
const JobCard = React.memo(function JobCard({
  job,
  onSave,
  isSaved,
}: {
  job: JobPosting;
  onSave: (job: JobPosting) => void;
  isSaved: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const postedDaysAgo = useMemo(() => {
    const ms = Date.now() - new Date(job.postedDate).getTime();
    const days = Math.floor(ms / 86400000);
    return days === 0 ? "Today" : days === 1 ? "Yesterday" : `${days}d ago`;
  }, [job.postedDate]);

  return (
    <div className="rounded-2xl overflow-hidden transition-all duration-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md flex flex-col justify-between h-full">
      <div className="p-5 space-y-3">
        {/* Header Row: REAL LOGO + TITLE + COUNTRY FLAG */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Real Logo Image with Fallback */}
            {!imgError && job.companyLogo ? (
              <img
                src={job.companyLogo}
                alt={job.company}
                onError={() => setImgError(true)}
                className="w-11 h-11 rounded-xl object-contain p-1 bg-white border border-slate-200 shadow-sm shrink-0"
              />
            ) : (
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-white font-black text-sm shadow-sm"
                style={{ background: "linear-gradient(135deg, #102844, #1B1535)" }}
              >
                {job.company.slice(0, 2).toUpperCase()}
              </div>
            )}

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight truncate">
                  {job.title}
                </h3>
              </div>
              <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500 font-mono">
                <Building2 size={12} className="text-slate-400" />
                <span className="truncate font-bold text-slate-700 dark:text-slate-300">{job.company}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5 shrink-0">
            {typeof job.matchPercent === "number" && <MatchBadge pct={job.matchPercent} />}
            {job.isGhostJob && <GhostBadge />}
          </div>
        </div>

        {/* Country & Localized Salary Row */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500 pt-1">
          {job.countryFlag && (
            <span className="px-2 py-0.5 rounded-md font-bold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 flex items-center gap-1">
              <span>{job.countryFlag}</span>
              <span>{job.country || job.location}</span>
            </span>
          )}
          {job.salaryDisplay && (
            <span className="flex items-center gap-1 font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-md">
              <DollarSign size={10} /> {job.salaryDisplay}
            </span>
          )}
          <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
            <Clock size={10} /> {postedDaysAgo}
          </span>
          <span className="px-2 py-0.5 rounded-md font-bold uppercase text-[9px] bg-[#6941F5]/10 text-[#17143F] border border-[#6941F5]/20">
            {job.type}
          </span>
        </div>

        {/* Required Skills Chips */}
        {job.requiredSkills && job.requiredSkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {job.requiredSkills.slice(0, 5).map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Description Toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs font-mono font-bold text-slate-500 hover:text-[#6941F5] transition-colors cursor-pointer border-none bg-transparent p-0 pt-1"
        >
          <ChevronRight
            size={12}
            style={{
              transform: expanded ? "rotate(90deg)" : "rotate(0deg)",
              transition: "transform 0.2s",
            }}
          />
          {expanded ? "Hide Details" : "Show Full Description"}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden pt-2"
            >
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-mono bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                {job.description || "Detailed enterprise responsibilities and technical qualifications cataloged."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer CTA */}
      <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 flex items-center justify-between">
        <BookmarkButton
          isSaved={isSaved}
          onToggle={() => onSave(job)}
          size="sm"
          saveText="Save"
          savedText="Saved"
        />

        <a
          href={(job as any).applyUrl || job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#6941F5] hover:bg-[#1B1535] transition-all no-underline shadow-sm cursor-pointer"
        >
          <ExternalLink size={12} />
          {(job as any).isDirectApply ? "Apply Directly" : "Apply Now"}
        </a>
      </div>
    </div>
  );
});

// Framer Motion Slide Variants for Right-to-Left / Left-to-Right Carousel Animations
const slideVariants = {
  enter: (direction: "next" | "prev") => ({
    x: direction === "next" ? 220 : -220,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: "next" | "prev") => ({
    x: direction === "next" ? -220 : 220,
    opacity: 0,
  }),
};

const PAGE_SIZE = 9; // 9 Jobs Per Page Grid

// ── MAIN ENTERPRISE JOB DISCOVERY COMPONENT ─────────────────────────────
export function JobDiscovery() {
  const { resumeAnalysis } = useResume();

  const [allJobs, setAllJobs] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  // Filter States
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [roleCategory, setRoleCategory] = useState<string>("all");
  const [workplaceType, setWorkplaceType] = useState<string>("all");
  const [minSalary, setMinSalary] = useState<number>(0);
  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"match" | "newest" | "salary" | "remote" | "company">("match");

  // Pagination & Right-to-Left Slide Animation State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageDirection, setPageDirection] = useState<"next" | "prev">("next");

  // Fetch complete dataset
  const fetchEnterpriseJobs = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const query = resumeAnalysis
        ? { role: resumeAnalysis.detectedRole }
        : { role: "Software Engineer" };

      const raw = await getJobs(query);
      const ranked = resumeAnalysis ? rankJobsByProfile(raw, resumeAnalysis) : raw;
      setAllJobs(ranked);
    } catch (err) {
      console.error("[JobEngine] Fetch error:", err);
      setError("Failed to connect to live job feeds.");
    } finally {
      setLoading(false);
    }
  }, [resumeAnalysis]);

  useEffect(() => {
    fetchEnterpriseJobs();
  }, [fetchEnterpriseJobs]);

  // Load saved IDs from LocalStorage
  useEffect(() => {
    try {
      const savedTrackerStr = localStorage.getItem("hv_global_jobs_tracker");
      if (savedTrackerStr) {
        const parsed = JSON.parse(savedTrackerStr);
        if (Array.isArray(parsed)) {
          const ids = new Set<string>(parsed.map((item: any) => item.id || item.role));
          setSavedIds(ids);
        }
      }
    } catch (e) {
      console.warn("Tracker read error:", e);
    }
  }, []);

  // Complete Dataset Filtering & Sorting
  const filteredJobs = useMemo(() => {
    let result = [...allJobs];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q) ||
          j.requiredSkills.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (roleCategory !== "all") {
      result = result.filter((j) =>
        j.title.toLowerCase().includes(roleCategory.toLowerCase()) ||
        j.requiredSkills.some((s) => s.toLowerCase().includes(roleCategory.toLowerCase()))
      );
    }

    if (workplaceType !== "all") {
      if (workplaceType === "Remote") {
        result = result.filter(
          (j) => j.type === "Remote" || j.location.toLowerCase().includes("remote")
        );
      } else if (workplaceType === "Hybrid") {
        result = result.filter((j) => j.type === "Hybrid");
      } else if (workplaceType === "On-site") {
        result = result.filter((j) => j.type === "Full-time" && !j.location.toLowerCase().includes("remote"));
      }
    }

    if (countryFilter !== "all") {
      result = result.filter(
        (j) => j.country === countryFilter || j.location.toLowerCase().includes(countryFilter.toLowerCase())
      );
    }

    if (minSalary > 0) {
      result = result.filter((j) => (j.salaryMax || j.salaryMin || 140000) >= minSalary);
    }

    if (sortBy === "match") {
      result.sort((a, b) => (b.matchPercent ?? 0) - (a.matchPercent ?? 0));
    } else if (sortBy === "newest") {
      result.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
    } else if (sortBy === "salary") {
      result.sort((a, b) => (b.salaryMax || 0) - (a.salaryMax || 0));
    } else if (sortBy === "remote") {
      result.sort((a, b) => (a.type === "Remote" ? -1 : 1));
    } else if (sortBy === "company") {
      result.sort((a, b) => a.company.localeCompare(b.company));
    }

    return result;
  }, [allJobs, searchQuery, roleCategory, workplaceType, countryFilter, minSalary, sortBy]);

  // Total pages
  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));

  // Reset pagination on filter change
  useEffect(() => {
    setCurrentPage(1);
    setPageDirection("next");
  }, [searchQuery, roleCategory, workplaceType, countryFilter, minSalary, sortBy]);

  // Sliding Window of Page Number Buttons
  const visiblePageNumbers = useMemo(() => {
    const windowSize = 5;
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + windowSize - 1);
    if (end - start + 1 < windowSize) {
      start = Math.max(1, end - windowSize + 1);
    }
    const pages: number[] = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }, [currentPage, totalPages]);

  // Current page items
  const currentJobs = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredJobs.slice(start, start + PAGE_SIZE);
  }, [filteredJobs, currentPage]);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setPageDirection("next");
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setPageDirection("prev");
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleSaveToggle = useCallback((job: JobPosting) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(job.id)) {
        next.delete(job.id);
      } else {
        next.add(job.id);
      }
      return next;
    });

    // Save to LocalStorage Application Memory Tracker Space
    try {
      const savedTrackerStr = localStorage.getItem("hv_global_jobs_tracker");
      let trackerList = savedTrackerStr ? JSON.parse(savedTrackerStr) : [];
      if (!Array.isArray(trackerList)) trackerList = [];

      const exists = trackerList.some((t: any) => t.id === job.id || (t.company === job.company && t.role === job.title));
      if (!exists) {
        const newEntry = {
          id: job.id,
          company: job.company,
          role: job.title,
          salary: job.salaryDisplay || "$160,000",
          status: "Saved",
          appliedDate: new Date().toISOString().split("T")[0],
          notes: `Saved via Global Jobs Engine • Match: ${job.matchPercent || 92}%`,
          applyUrl: job.url,
        };
        const updated = [newEntry, ...trackerList];
        localStorage.setItem("hv_global_jobs_tracker", JSON.stringify(updated));
      }
    } catch (e) {
      console.warn("Tracker write error:", e);
    }
  }, []);

  return (
    <div className="space-y-6 my-4">
      {/* ── HEADER SEARCH & CONTROLS DECK ──────────────────────────────────── */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
        
        {/* Title & Count Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6941F5]/10 text-[#17143F] dark:text-[#E7E3F5] text-xs font-bold uppercase tracking-wider mb-1">
              <Layers size={14} />
              <span>Enterprise Global Job Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Live Global Career Opportunities
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-4 py-2 rounded-full bg-[#6941F5] text-white font-black font-mono text-sm shadow-md">
              {loading ? "Searching..." : `${filteredJobs.length.toLocaleString()} Live Jobs Cataloged`}
            </span>
            <button
              onClick={fetchEnterpriseJobs}
              disabled={loading}
              className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#6941F5] border border-slate-200 dark:border-slate-700 cursor-pointer"
              title="Refresh Feeds"
            >
              <RefreshCw size={14} className={loading ? "animate-spin text-[#17143F]" : ""} />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search size={18} className="absolute left-4 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search across 1,000+ jobs by title, tech stack (Python, React, AWS), company, or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm font-mono text-slate-900 dark:text-white outline-none focus:border-[#6941F5]"
          />
        </div>

        {/* Multi-Criteria Filters Deck */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 font-mono text-xs">
          
          {/* Country Filter */}
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-bold outline-none cursor-pointer"
          >
            <option value="all">Country: All Countries</option>
            <option value="United States">🇺🇸 United States</option>
            <option value="India">🇮🇳 India</option>
            <option value="United Kingdom">🇬🇧 United Kingdom</option>
            <option value="Germany">🇩🇪 Germany</option>
            <option value="Canada">🇨🇦 Canada</option>
            <option value="Japan">🇯🇵 Japan</option>
            <option value="Australia">🇦🇺 Australia</option>
            <option value="Singapore">🇸🇬 Singapore</option>
          </select>

          {/* Role Category */}
          <select
            value={roleCategory}
            onChange={(e) => setRoleCategory(e.target.value)}
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-bold outline-none cursor-pointer"
          >
            <option value="all">Role: All Roles</option>
            <option value="AI">Role: AI & Machine Learning</option>
            <option value="Full Stack">Role: Full Stack Engineer</option>
            <option value="Backend">Role: Backend Microservices</option>
            <option value="Frontend">Role: Frontend Architecture</option>
            <option value="DevOps">Role: DevOps & Cloud Infra</option>
            <option value="Data">Role: Data & Analytics</option>
            <option value="Mobile">Role: Mobile Development</option>
            <option value="Security">Role: Cybersecurity</option>
            <option value="Director">Role: Leadership & Management</option>
          </select>

          {/* Workplace Type */}
          <select
            value={workplaceType}
            onChange={(e) => setWorkplaceType(e.target.value)}
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-bold outline-none cursor-pointer"
          >
            <option value="all">Workplace: All Types</option>
            <option value="Remote">Workplace: Remote First</option>
            <option value="Hybrid">Workplace: Hybrid</option>
            <option value="On-site">Workplace: On-site</option>
          </select>

          {/* Min Salary Filter */}
          <select
            value={minSalary}
            onChange={(e) => setMinSalary(Number(e.target.value))}
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-bold outline-none cursor-pointer"
          >
            <option value={0}>Salary: Any Compensation</option>
            <option value={100000}>Salary: $100k+ / yr</option>
            <option value={150000}>Salary: $150k+ / yr</option>
            <option value={200000}>Salary: $200k+ / yr</option>
            <option value={250000}>Salary: $250k+ / yr</option>
          </select>

          {/* 5-Way Sorting */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-bold outline-none cursor-pointer"
          >
            <option value="match">Sort: Highest Match %</option>
            <option value="newest">Sort: Newest First</option>
            <option value="salary">Sort: Highest Salary</option>
            <option value="remote">Sort: Remote First</option>
            <option value="company">Sort: Company A-Z</option>
          </select>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSearchQuery("");
              setRoleCategory("all");
              setWorkplaceType("all");
              setCountryFilter("all");
              setMinSalary(0);
              setSortBy("match");
            }}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#6941F5] font-bold border border-slate-200 dark:border-slate-700 cursor-pointer text-center"
          >
            Reset Filters
          </button>
        </div>

      </div>

      {/* ── JOB GRID CANVAS WITH RIGHT-TO-LEFT CAROUSEL ANIMATIONS ───────────── */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-64 rounded-3xl bg-slate-100 dark:bg-slate-800/60 animate-pulse border border-slate-200 dark:border-slate-800"
            />
          ))}
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="p-16 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <Briefcase size={40} className="text-slate-400 mx-auto" />
          <h3 className="text-lg font-black text-slate-900 dark:text-white">No Matching Jobs Found</h3>
          <p className="text-xs text-slate-500 font-mono max-w-md mx-auto">
            Try adjusting your search criteria or resetting filters to browse all 1,000+ live listings.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setRoleCategory("all");
              setWorkplaceType("all");
              setCountryFilter("all");
              setMinSalary(0);
            }}
            className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-[#6941F5] hover:bg-[#1B1535] cursor-pointer border-none shadow-md transition-all"
          >
            Reset All Search Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8 overflow-hidden">
          
          {/* Animated Page Grid Canvas */}
          <AnimatePresence mode="wait" custom={pageDirection}>
            <motion.div
              key={currentPage}
              custom={pageDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onSave={handleSaveToggle}
                  isSaved={savedIds.has(job.id)}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* ── PAGINATION CONTROL DECK (FADING WINDOWED SLIDER) ─────────────── */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
            
            <div className="text-slate-500">
              Page <strong className="text-slate-900 dark:text-white">{currentPage}</strong> of{" "}
              <strong className="text-[#17143F]">{totalPages}</strong> ({filteredJobs.length.toLocaleString()} Total Jobs)
            </div>

            {/* Dynamic Sliding Page Window Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-full font-bold transition-all flex items-center gap-1.5 border cursor-pointer ${
                  currentPage === 1
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 cursor-not-allowed"
                    : "bg-slate-900 text-white border-slate-900 hover:bg-[#6941F5] shadow-md"
                }`}
              >
                <ArrowLeft size={13} />
                <span>Prev</span>
              </button>

              <div className="flex items-center gap-1.5 overflow-hidden px-1">
                <AnimatePresence mode="popLayout">
                  {visiblePageNumbers.map((pNum) => {
                    const active = currentPage === pNum;
                    return (
                      <motion.button
                        key={pNum}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => {
                          setPageDirection(pNum > currentPage ? "next" : "prev");
                          setCurrentPage(pNum);
                        }}
                        className={`w-9 h-9 rounded-full font-extrabold text-xs transition-all border cursor-pointer ${
                          active
                            ? "bg-[#6941F5] text-white border-[#6941F5] shadow-md scale-105"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        {pNum}
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className={`px-5 py-2 rounded-full font-bold transition-all flex items-center gap-1.5 border cursor-pointer ${
                  currentPage === totalPages
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 cursor-not-allowed"
                    : "bg-[#6941F5] text-white border-[#6941F5] hover:bg-[#1B1535] shadow-md"
                }`}
              >
                <span>Next Page</span>
                <ArrowRight size={13} />
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
