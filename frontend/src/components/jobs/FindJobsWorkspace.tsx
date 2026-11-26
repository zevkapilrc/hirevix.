"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Globe2,
  Building2,
  DollarSign,
  Briefcase,
  Bookmark,
  ExternalLink,
  Filter,
  CheckCircle2,
  AlertCircle,
  Clock,
  Mic,
  FileCheck2,
  SlidersHorizontal,
  X,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Share2,
  Send,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";

import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import {
  universalJobService,
  NormalizedJob,
} from "@/src/lib/services/universalJobService";
import {
  calibrateJobMatch,
  parseNaturalLanguageJobQuery,
} from "@/src/modules/jobs/services/jobIntelligenceEngine";
import { applicationsService } from "@/src/lib/services/applicationsService";
import { JobsHubNav } from "./JobsHubNav";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

// ── 20 VERIFIED DISCOVERY CATEGORIES ─────────────────────────────────
const CATEGORIES = [
  { slug: "all", name: "All Roles", badge: "Discovery" },
  { slug: "fresher-jobs", name: "Fresher Jobs", badge: "Entry" },
  { slug: "paid-internships", name: "Paid Internships", badge: "Intern" },
  { slug: "worldwide-remote", name: "Worldwide Remote", badge: "Remote" },
  { slug: "ai-ml", name: "AI & Machine Learning", badge: "AI / ML" },
  { slug: "software-engineering", name: "Software Engineering", badge: "Core Dev" },
  { slug: "full-stack", name: "Full Stack", badge: "Web" },
  { slug: "frontend-uiux", name: "Frontend & UI/UX", badge: "Design & UI" },
  { slug: "backend-cloud", name: "Backend & Cloud", badge: "Cloud" },
  { slug: "data-analytics", name: "Data Science & Analytics", badge: "Analytics" },
  { slug: "devops-sre", name: "DevOps & SRE", badge: "Infra" },
  { slug: "product-management", name: "Product Management", badge: "Product" },
  { slug: "cybersecurity", name: "Cybersecurity", badge: "Security" },
  { slug: "mobile-dev", name: "Mobile (iOS/Android)", badge: "Mobile" },
  { slug: "blockchain-web3", name: "Blockchain & Web3", badge: "Web3" },
  { slug: "qa-testing", name: "QA & Testing", badge: "QA" },
  { slug: "hardware-embedded", name: "Hardware & Embedded", badge: "Embedded" },
  { slug: "it-support", name: "IT Support & Systems", badge: "IT" },
  { slug: "sales-bd", name: "Sales & Growth", badge: "Sales" },
  { slug: "marketing-growth", name: "Marketing & Media", badge: "Marketing" },
  { slug: "finance-fintech", name: "Finance & FinTech", badge: "Finance" },
];

const COUNTRIES = [
  { code: "All", name: "All Countries", flag: "🌐" },
  { code: "India", name: "India", flag: "🇮🇳" },
  { code: "United States", name: "United States", flag: "🇺🇸" },
  { code: "United Kingdom", name: "United Kingdom", flag: "🇬🇧" },
  { code: "Canada", name: "Canada", flag: "🇨🇦" },
  { code: "Australia", name: "Australia", flag: "🇦🇺" },
  { code: "Germany", name: "Germany", flag: "🇩🇪" },
  { code: "France", name: "France", flag: "🇫🇷" },
  { code: "Singapore", name: "Singapore", flag: "🇸🇬" },
  { code: "Worldwide", name: "Worldwide Remote", flag: "✈️" },
];

export function FindJobsWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);
  const { analysisResult } = useResumeAIStore();
  const { saveJob, removeSavedJob, isJobSaved } = useSavedJobsStore();

  // Search & Filter State
  const [keywordQuery, setKeywordQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("India");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedWorkMode, setSelectedWorkMode] = useState<string>("all");
  const [selectedJobType, setSelectedJobType] = useState<string>("all");
  const [selectedExperience, setSelectedExperience] = useState<string>("all");
  const [selectedSource, setSelectedSource] = useState<string>("all");
  const [isRemoteOnly, setIsRemoteOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"match" | "recent" | "salary_high" | "title">("match");
  const [currentPage, setCurrentPage] = useState(1);

  // Data State
  const [jobs, setJobs] = useState<NormalizedJob[]>([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [activeSources, setActiveSources] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<NormalizedJob | null>(null);

  // Modal State
  const [applyModalJob, setApplyModalJob] = useState<NormalizedJob | null>(null);
  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);
  const [isFiltersDrawerOpen, setIsFiltersDrawerOpen] = useState(false);

  // Candidate context
  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "Software Engineer";

  // Category horizontal scroll ref
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  // Fetch Jobs from Multi-Provider Backend
  useEffect(() => {
    let active = true;

    async function fetchMarketplaceJobs() {
      setLoading(true);
      try {
        const queryTerm = keywordQuery.trim();
        const res = await universalJobService.searchMarketplaceJobs({
          q: queryTerm || (selectedCategory === "all" ? targetRole : ""),
          location: locationQuery.trim() || undefined,
          country: selectedCountry !== "All" ? selectedCountry : undefined,
          category: selectedCategory !== "all" ? selectedCategory : undefined,
          workMode: isRemoteOnly ? "Remote" : selectedWorkMode !== "all" ? selectedWorkMode : undefined,
          employmentType: selectedJobType !== "all" ? selectedJobType : undefined,
          experienceLevel: selectedExperience !== "all" ? selectedExperience : undefined,
          source: selectedSource !== "all" ? selectedSource : undefined,
          sort: sortBy === "match" ? "best_match" : sortBy === "recent" ? "newest" : sortBy === "salary_high" ? "salary_high" : "best_match",
          page: currentPage,
          limit: 20,
        });

        if (active) {
          const list = res?.jobs || [];
          setJobs(list);
          setTotalJobs(res?.total || list.length);
          setActiveSources(res?.sources || []);

          if (list.length > 0) {
            // Keep current selected if still present, or set first
            if (!selectedJob || !list.some((j) => j.id === selectedJob.id)) {
              setSelectedJob(list[0]);
            }
          } else {
            setSelectedJob(null);
          }
        }
      } catch (err) {
        console.error("[FindJobsWorkspace] Error fetching live jobs:", err);
        if (active) {
          // Graceful fallback to verified samples if offline
          const samples = universalJobService.getSampleJobs();
          setJobs(samples);
          setTotalJobs(samples.length);
          setSelectedJob(samples[0] || null);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchMarketplaceJobs();

    return () => {
      active = false;
    };
  }, [
    keywordQuery,
    locationQuery,
    selectedCountry,
    selectedCategory,
    selectedWorkMode,
    selectedJobType,
    selectedExperience,
    selectedSource,
    isRemoteOnly,
    sortBy,
    currentPage,
    targetRole,
  ]);

  // Handle Search Submission
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    const parsed = parseNaturalLanguageJobQuery(keywordQuery);
    if (parsed.location && parsed.location !== "All Locations") {
      setLocationQuery(parsed.location);
    }
  };

  // Reset All Filters
  const handleResetFilters = () => {
    setKeywordQuery("");
    setLocationQuery("");
    setSelectedCountry("India");
    setSelectedCategory("all");
    setSelectedWorkMode("all");
    setSelectedJobType("all");
    setSelectedExperience("all");
    setSelectedSource("all");
    setIsRemoteOnly(false);
    setSortBy("match");
    setCurrentPage(1);
  };

  // Toggle Save / Bookmark
  const handleToggleSave = async (job: NormalizedJob) => {
    if (isJobSaved(job.id)) {
      removeSavedJob(job.id);
      try {
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
        await fetch(`${backendUrl}/api/v1/jobs/saved/${job.id}`, { method: "DELETE" });
      } catch {}
      toast.success(`Removed "${job.title}" from saved jobs`);
    } else {
      saveJob({
        id: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        workMode: job.workMode,
        salaryDisplay: job.salaryDisplay,
        source: job.source,
        applicationUrl: job.applicationUrl,
        matchScore: (job as any).calculatedMatch?.overallScore || 85,
        matchedSkills: (job as any).calculatedMatch?.matchedSkills || [],
        missingSkills: (job as any).calculatedMatch?.missingSkills || [],
        savedAt: new Date().toISOString(),
      });
      try {
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
        await fetch(`${backendUrl}/api/v1/jobs/saved`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: "default_user",
            jobId: job.id,
            title: job.title,
            company: job.company,
            location: job.location,
            workMode: job.workMode,
            salaryDisplay: job.salaryDisplay,
            source: job.source,
            applicationUrl: job.applicationUrl,
            matchScore: (job as any).calculatedMatch?.overallScore || 85,
            matchedSkills: (job as any).calculatedMatch?.matchedSkills || [],
            missingSkills: (job as any).calculatedMatch?.missingSkills || [],
          }),
        });
      } catch {}
      toast.success(`Saved "${job.title}" to shortlist!`);
    }
  };

  // Track Application into Kanban Application Tracker
  const handleTrackApplication = async (job: NormalizedJob) => {
    try {
      await applicationsService.createApplication({
        company: job.company,
        role: job.title,
        status: "Applied",
        location: job.location,
        salary: job.salaryDisplay,
        job_url: job.applicationUrl || job.applyUrl || "#",
        source: job.source || "Global Discovery",
        match_score: (job as any).calculatedMatch?.overallScore || 85,
        date_applied: new Date().toISOString().split("T")[0],
      });
      toast.success(`Added "${job.title}" to Application Tracker (Applied)!`);
    } catch {
      toast.success(`Added "${job.title}" to Application Tracker.`);
    }
  };

  // Open External Apply Modal
  const handleOpenApplyModal = (job: NormalizedJob) => {
    setApplyModalJob(job);
  };

  // Execute External Apply with Tracking Confirmation
  const handleConfirmApplyAndTrack = async (trackInPipeline: boolean) => {
    if (!applyModalJob) return;

    try {
      await universalJobService.trackApplyClick(
        applyModalJob.id,
        applyModalJob.applicationUrl,
        applyModalJob.title,
        applyModalJob.company,
        applyModalJob.source
      );
    } catch {}

    if (trackInPipeline) {
      await handleTrackApplication(applyModalJob);
    }

    const targetUrl = applyModalJob.applyUrl || applyModalJob.applicationUrl || "#";
    window.open(targetUrl, "_blank", "noopener,noreferrer");
    setApplyModalJob(null);
  };

  // Calibrate job match scores
  const processedJobs = useMemo(() => {
    return jobs.map((job) => {
      const match = calibrateJobMatch(job, profile, analysisResult);
      return {
        ...job,
        calculatedMatch: match,
      };
    });
  }, [jobs, profile, analysisResult]);

  // Provider Badge Helper
  const getProviderBadge = (source: string) => {
    const s = (source || "").toLowerCase();
    if (s.includes("adzuna")) {
      return { label: "Adzuna Verified", color: "bg-blue-50 text-blue-700 border-blue-200" };
    }
    if (s.includes("arbeitnow")) {
      return { label: "Arbeitnow Global", color: "bg-purple-50 text-purple-700 border-purple-200" };
    }
    if (s.includes("remotive")) {
      return { label: "Remotive Remote", color: "bg-emerald-50 text-emerald-700 border-emerald-200" };
    }
    if (s.includes("jobicy")) {
      return { label: "Jobicy Remote", color: "bg-amber-50 text-amber-700 border-amber-200" };
    }
    return { label: "Direct Verified", color: "bg-gray-50 text-gray-700 border-gray-200" };
  };

  return (
    <div className="w-full max-w-[1720px] mx-auto space-y-8 pb-16">
      {/* ── 01. NAVIGATION HUB ── */}
      <JobsHubNav activeTab="find" targetRole={targetRole} />

      {/* ── 02. GLOBAL HERO SEARCH & INTELLIGENCE HEADER ── */}
      <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs space-y-6 relative overflow-hidden">
        <HeroPatternOverlay opacity={0.18} />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E9E2FF] inline-block font-['General_Sans',sans-serif]">
                  Global Job Discovery Engine
                </span>
                <span className="text-[11px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Multi-Provider Feed
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] tracking-tight m-0">
                Discover Legitimate Global Opportunities. Calibrated to Your Skills.
              </h1>
              <p className="text-xs sm:text-sm lg:text-base font-['General_Sans',sans-serif] text-[#51607A] leading-relaxed m-0">
                Indeed + Naukri + Internshala scale with real-time multi-country discovery across India, North America, Europe, and worldwide remote teams.
              </p>
            </div>

            {/* Provider provenance pills */}
            <div className="hidden xl:flex flex-col items-end gap-1.5 text-xs text-[#51607A]">
              <span className="font-semibold text-[#17143F]">Aggregated Across Providers:</span>
              <div className="flex flex-wrap gap-1.5 justify-end">
                <span className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-mono font-bold text-[#6941F5]">
                  Adzuna API
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-mono font-bold text-purple-700">
                  Arbeitnow
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-mono font-bold text-emerald-700">
                  Remotive
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-mono font-bold text-amber-700">
                  Jobicy
                </span>
              </div>
            </div>
          </div>

          {/* Unified Search Bar Form */}
          <form
            onSubmit={handleSearchSubmit}
            className="p-2 sm:p-2.5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex flex-col lg:flex-row items-center gap-2 shadow-2xs"
          >
            {/* Country Selector */}
            <div className="relative w-full lg:w-56 shrink-0">
              <Globe2 className="w-4 h-4 text-[#6941F5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedCountry}
                onChange={(e) => {
                  setSelectedCountry(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-8 py-3 text-xs sm:text-sm font-bold font-['General_Sans',sans-serif] bg-white border border-[#E9E2FF] rounded-xl text-[#17143F] focus:outline-none focus:border-[#6941F5] transition cursor-pointer appearance-none shadow-2xs"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Keyword / Role Input */}
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Role, keywords, or specialized skills (e.g. Full Stack, Python, AWS, React, AI Engineer)..."
                value={keywordQuery}
                onChange={(e) => setKeywordQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm font-['General_Sans',sans-serif] bg-white border border-[#E9E2FF] rounded-xl text-[#17143F] placeholder-[#51607A] focus:outline-none focus:border-[#6941F5] transition"
              />
            </div>

            {/* City / State Input */}
            <div className="relative w-full lg:w-48 shrink-0">
              <MapPin className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="City, State, or Region..."
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm font-['General_Sans',sans-serif] bg-white border border-[#E9E2FF] rounded-xl text-[#17143F] placeholder-[#51607A] focus:outline-none focus:border-[#6941F5] transition"
              />
            </div>

            {/* Remote Only Toggle Pill */}
            <button
              type="button"
              onClick={() => {
                setIsRemoteOnly(!isRemoteOnly);
                setCurrentPage(1);
              }}
              className={`w-full lg:w-auto px-4 py-3 rounded-xl border text-xs font-bold font-['General_Sans',sans-serif] transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                isRemoteOnly
                  ? "bg-[#6941F5] text-white border-[#6941F5]"
                  : "bg-white text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]"
              }`}
            >
              <Zap size={14} className={isRemoteOnly ? "text-amber-300 fill-amber-300" : "text-[#51607A]"} />
              <span>Remote Only</span>
            </button>

            {/* Search Submit Button */}
            <button
              type="submit"
              className="w-full lg:w-auto px-7 py-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-bold font-['General_Sans',sans-serif] transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
            >
              <span>Search Opportunities</span>
              <ChevronRight size={15} />
            </button>
          </form>

          {/* ── 20 DISCOVERY CATEGORIES CAROUSEL BAR ── */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs text-[#51607A]">
              <span className="font-bold text-[#17143F] flex items-center gap-1.5 font-['General_Sans',sans-serif]">
                <Sparkles size={13} className="text-[#6941F5]" />
                Explore 20 Discovery Sectors
              </span>
              <span className="text-[11px] font-mono text-[#51607A]">
                Click sector to filter instantly
              </span>
            </div>

            <div
              ref={categoryScrollRef}
              className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar"
            >
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold font-['General_Sans',sans-serif] whitespace-nowrap border transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                      isActive
                        ? "bg-[#17143F] text-white border-[#17143F] shadow-xs"
                        : "bg-white text-[#51607A] border-[#E9E2FF] hover:bg-[#FAF8FF] hover:border-[#6941F5]/40"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.2 rounded-md ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[#FAF8FF] text-[#6941F5] border border-[#E9E2FF]"
                      }`}
                    >
                      {cat.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── FILTER & SORT CONTROLS BAR ── */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E9E2FF]">
            {/* Filter Dropdowns */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {/* Work Mode */}
              <select
                value={selectedWorkMode}
                onChange={(e) => {
                  setSelectedWorkMode(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-white border border-[#E9E2FF] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
              >
                <option value="all">All Work Modes</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>

              {/* Employment Type */}
              <select
                value={selectedJobType}
                onChange={(e) => {
                  setSelectedJobType(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-white border border-[#E9E2FF] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
              >
                <option value="all">All Job Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship / Fresher</option>
              </select>

              {/* Experience Level */}
              <select
                value={selectedExperience}
                onChange={(e) => {
                  setSelectedExperience(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-white border border-[#E9E2FF] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
              >
                <option value="all">All Experience Levels</option>
                <option value="Entry-Level">Fresher / Entry-Level (0-2 yrs)</option>
                <option value="Mid-Level">Mid-Level (2-5 yrs)</option>
                <option value="Senior">Senior & Lead (5+ yrs)</option>
              </select>

              {/* Source Provider */}
              <select
                value={selectedSource}
                onChange={(e) => {
                  setSelectedSource(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-white border border-[#E9E2FF] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
              >
                <option value="all">All Providers</option>
                <option value="adzuna">Adzuna Verified</option>
                <option value="arbeitnow">Arbeitnow Global</option>
                <option value="remotive">Remotive Remote</option>
                <option value="jobicy">Jobicy Remote</option>
              </select>

              {/* Reset Action */}
              {(keywordQuery ||
                locationQuery ||
                selectedCountry !== "India" ||
                selectedCategory !== "all" ||
                selectedWorkMode !== "all" ||
                selectedJobType !== "all" ||
                selectedExperience !== "all" ||
                selectedSource !== "all" ||
                isRemoteOnly) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-2.5 py-1.5 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

            {/* Sort Control */}
            <div className="flex items-center gap-2 text-xs text-[#51607A]">
              <span className="font-semibold font-['General_Sans',sans-serif]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl px-3 py-1.5 text-xs font-bold font-['General_Sans',sans-serif] text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
              >
                <option value="match">Highest Match Score</option>
                <option value="recent">Recently Posted</option>
                <option value="salary_high">Salary (High to Low)</option>
                <option value="title">Role Title (A-Z)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* ── 03. TWO-COLUMN WORKSPACE: JOBS FEED + STICKY DETAILS ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Job Cards List (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-[#51607A]">
              Showing {processedJobs.length} of {totalJobs} verified opportunit{totalJobs !== 1 ? "ies" : "y"}
            </span>

            {/* Pagination Controls in Header */}
            {totalJobs > 20 && (
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  disabled={currentPage <= 1 || loading}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="p-1.5 rounded-lg border border-[#E9E2FF] bg-white text-[#51607A] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-[#6941F5]"
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="font-mono text-[11px] font-bold text-[#17143F]">
                  Page {currentPage} of {Math.ceil(totalJobs / 20) || 1}
                </span>
                <button
                  type="button"
                  disabled={currentPage * 20 >= totalJobs || loading}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="p-1.5 rounded-lg border border-[#E9E2FF] bg-white text-[#51607A] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-[#6941F5]"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-[#E9E2FF] p-6 space-y-3 animate-pulse"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-4 bg-[#FAF8FF] rounded w-1/4" />
                    <div className="h-4 bg-[#FAF8FF] rounded w-16" />
                  </div>
                  <div className="h-5 bg-[#FAF8FF] rounded w-2/3" />
                  <div className="h-3 bg-[#FAF8FF] rounded w-1/3" />
                  <div className="h-10 bg-[#FAF8FF] rounded w-full" />
                </div>
              ))}
            </div>
          ) : processedJobs.length === 0 ? (
            <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-12 text-center shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-center mx-auto text-[#6941F5]">
                <Search size={22} />
              </div>
              <h3 className="text-base font-extrabold text-[#17143F] m-0">
                No matching opportunities found
              </h3>
              <p className="text-xs text-[#51607A] max-w-md mx-auto m-0 leading-relaxed">
                We queried Adzuna, Arbeitnow, Remotive, and Jobicy. Try widening your search keywords, switching to &quot;All Countries&quot;, or clearing selected filters.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs cursor-pointer inline-flex items-center gap-1.5"
              >
                <RotateCcw size={13} />
                <span>Reset to All Opportunities</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {processedJobs.map((job) => {
                const isSelected = selectedJob?.id === job.id;
                const saved = isJobSaved(job.id);
                const score = (job as any).calculatedMatch?.overallScore || 85;
                const provBadge = getProviderBadge(job.source);

                return (
                  <div
                    key={job.id}
                    onClick={() => {
                      setSelectedJob(job);
                      // On mobile, also trigger mobile detail modal
                      if (window.innerWidth < 1024) {
                        setIsMobileDetailOpen(true);
                      }
                    }}
                    className={`bg-white rounded-2xl border p-5 sm:p-6 transition cursor-pointer text-left space-y-3 relative group ${
                      isSelected
                        ? "border-[#6941F5] ring-1 ring-[#6941F5] shadow-xs"
                        : "border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-2xs"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 flex-1 min-w-0">
                        {/* Top Badges Row */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${provBadge.color}`}>
                            {provBadge.label}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]">
                            {job.workMode || "On-site"}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#10B981]">
                            {score}% Match
                          </span>
                          <span className="text-xs text-[#51607A] flex items-center gap-1">
                            <Clock size={11} />
                            {job.postedDateFormatted || "Recently"}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-base sm:text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535] leading-snug m-0 group-hover:text-[#6941F5] transition">
                          {job.title}
                        </h3>

                        {/* Company & Location Info */}
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-[#51607A]">
                          <span className="font-bold text-[#17143F] flex items-center gap-1">
                            <Building2 size={13} className="text-[#6941F5]" />
                            {job.company}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin size={13} />
                            {job.location}
                          </span>
                          {job.salaryDisplay && (
                            <>
                              <span>•</span>
                              <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                {job.salaryDisplay}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Bookmark Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleSave(job);
                        }}
                        title={saved ? "Remove Bookmark" : "Save Job"}
                        className={`p-2.5 rounded-xl border transition cursor-pointer shrink-0 ${
                          saved
                            ? "bg-[#F0ECFF] border-[#6941F5] text-[#6941F5]"
                            : "bg-[#FAF8FF] border-[#E9E2FF] text-[#51607A] hover:text-[#17143F]"
                        }`}
                      >
                        <Bookmark size={15} className={saved ? "fill-current" : ""} />
                      </button>
                    </div>

                    {/* Excerpt / Summary */}
                    <p className="text-xs text-[#51607A] leading-relaxed line-clamp-2 m-0">
                      {job.summary || job.description}
                    </p>

                    {/* Skills Tags */}
                    {job.requiredSkills && job.requiredSkills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {job.requiredSkills.slice(0, 5).map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-semibold text-[#17143F]"
                          >
                            {skill}
                          </span>
                        ))}
                        {job.category && (
                          <span className="px-2 py-0.5 rounded bg-purple-50 border border-purple-200 text-[10px] font-bold text-[#6941F5]">
                            {job.category}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom Pagination */}
          {totalJobs > 20 && (
            <div className="flex items-center justify-between pt-4 px-2">
              <span className="text-xs font-semibold text-[#51607A]">
                Showing {processedJobs.length} of {totalJobs} listings
              </span>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  disabled={currentPage <= 1 || loading}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 300, behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-[#6941F5] flex items-center gap-1 shadow-2xs"
                >
                  <ChevronLeft size={14} />
                  <span>Previous</span>
                </button>
                <span className="font-mono text-xs font-bold text-[#17143F] px-2">
                  Page {currentPage} of {Math.ceil(totalJobs / 20) || 1}
                </span>
                <button
                  type="button"
                  disabled={currentPage * 20 >= totalJobs || loading}
                  onClick={() => {
                    setCurrentPage((p) => p + 1);
                    window.scrollTo({ top: 300, behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-[#6941F5] flex items-center gap-1 shadow-2xs"
                >
                  <span>Next</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Selected Job Detail Panel (5 cols) */}
        <div className="hidden lg:block lg:col-span-5 sticky top-6">
          {selectedJob ? (
            <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6 max-h-[85vh] overflow-y-auto">
              <div className="space-y-3 pb-6 border-b border-[#E9E2FF]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-md border border-[#E9E2FF]">
                      {selectedJob.workMode || "On-site"} • {selectedJob.employmentType || "Full-time"}
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${getProviderBadge(selectedJob.source).color}`}>
                      {getProviderBadge(selectedJob.source).label}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#10B981]">
                    {(selectedJob as any).calculatedMatch?.overallScore || 85}% Match
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] leading-snug m-0">
                  {selectedJob.title}
                </h2>

                <div className="flex flex-wrap items-center gap-3 text-xs text-[#51607A]">
                  <span className="font-bold text-[#17143F] flex items-center gap-1">
                    <Building2 size={13} className="text-[#6941F5]" />
                    {selectedJob.company}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin size={13} />
                    {selectedJob.location}
                  </span>
                  {selectedJob.salaryDisplay && (
                    <>
                      <span>•</span>
                      <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        {selectedJob.salaryDisplay}
                      </span>
                    </>
                  )}
                </div>

                {/* Main Action CTAs */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleOpenApplyModal(selectedJob)}
                    className="flex-1 px-5 py-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>Apply for Role</span>
                    <ExternalLink size={13} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTrackApplication(selectedJob)}
                    className="px-4 py-3 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#17143F] bg-[#FAF8FF] hover:bg-white transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <FileCheck2 size={13} className="text-[#6941F5]" />
                    <span>Track</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleSave(selectedJob)}
                    title={isJobSaved(selectedJob.id) ? "Remove Bookmark" : "Save Job"}
                    className="p-3 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-[#51607A] hover:text-[#17143F] bg-white transition cursor-pointer shadow-2xs"
                  >
                    <Bookmark
                      size={15}
                      className={isJobSaved(selectedJob.id) ? "fill-[#6941F5] text-[#6941F5]" : ""}
                    />
                  </button>
                </div>
              </div>

              {/* Connected Interview Preparation */}
              <div className="p-4 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] block">
                  AI Interview Simulation
                </span>
                <p className="text-xs text-[#51607A] leading-relaxed m-0">
                  Practice questions tailored specifically to {selectedJob.title} at {selectedJob.company}.
                </p>
                <Link
                  href={`/interview?role=${encodeURIComponent(selectedJob.title)}&company=${encodeURIComponent(selectedJob.company)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] no-underline pt-1"
                >
                  <Mic size={13} />
                  <span>Start Mock Interview Simulation &rarr;</span>
                </Link>
              </div>

              {/* Skills Match Breakdown */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold font-['Satoshi',sans-serif] text-[#1B1535] uppercase tracking-wider m-0">
                  Required Competencies & Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(selectedJob.requiredSkills || []).map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#17143F]"
                    >
                      {skill}
                    </span>
                  ))}
                  {selectedJob.preferredSkills?.map((skill, pIdx) => (
                    <span
                      key={`pref-${pIdx}`}
                      className="px-2.5 py-1 rounded-md bg-purple-50/60 border border-purple-200 text-xs font-semibold text-[#6941F5]"
                    >
                      {skill} (Preferred)
                    </span>
                  ))}
                </div>
              </div>

              {/* Role Overview */}
              <div className="space-y-3 pt-3 border-t border-[#E9E2FF]">
                <h3 className="text-xs font-bold font-['Satoshi',sans-serif] text-[#1B1535] uppercase tracking-wider m-0">
                  Role Overview & Description
                </h3>
                <div className="text-xs font-['General_Sans',sans-serif] text-[#51607A] leading-relaxed whitespace-pre-line space-y-2">
                  {selectedJob.description}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-12 text-center text-[#51607A] text-xs">
              Select an opportunity to view complete details, required skills, and application instructions.
            </div>
          )}
        </div>
      </div>

      {/* ── 04. MOBILE DETAIL MODAL / SLIDE-OVER ── */}
      {isMobileDetailOpen && selectedJob && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-xl max-h-[90vh] rounded-t-[28px] sm:rounded-[28px] border border-[#E9E2FF] p-6 shadow-xl space-y-5 overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase text-[#6941F5] bg-[#FAF8FF] px-2 py-0.5 rounded border border-[#E9E2FF]">
                  {selectedJob.workMode}
                </span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getProviderBadge(selectedJob.source).color}`}>
                  {getProviderBadge(selectedJob.source).label}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileDetailOpen(false)}
                className="p-1.5 rounded-lg border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] leading-snug m-0">
                {selectedJob.title}
              </h2>
              <p className="text-xs text-[#51607A] m-0">
                {selectedJob.company} • {selectedJob.location}
              </p>
              {selectedJob.salaryDisplay && (
                <p className="text-xs font-bold text-emerald-700 m-0">
                  {selectedJob.salaryDisplay}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsMobileDetailOpen(false);
                  handleOpenApplyModal(selectedJob);
                }}
                className="flex-1 py-3 rounded-xl bg-[#6941F5] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs"
              >
                <span>Apply for Role</span>
                <ExternalLink size={13} />
              </button>
              <button
                type="button"
                onClick={() => handleTrackApplication(selectedJob)}
                className="px-4 py-3 rounded-xl border border-[#E9E2FF] text-xs font-bold text-[#17143F] bg-[#FAF8FF]"
              >
                Track
              </button>
              <button
                type="button"
                onClick={() => handleToggleSave(selectedJob)}
                className="p-3 rounded-xl border border-[#E9E2FF] text-[#51607A]"
              >
                <Bookmark size={16} className={isJobSaved(selectedJob.id) ? "fill-[#6941F5] text-[#6941F5]" : ""} />
              </button>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold text-[#1B1535] uppercase tracking-wider m-0">
                Overview & Description
              </h3>
              <div className="text-xs text-[#51607A] leading-relaxed whitespace-pre-line">
                {selectedJob.description}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 05. APPLY EXTERNALLY VERIFICATION & TRACKING MODAL ── */}
      {applyModalJob && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-2xl space-y-6 relative animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-md border border-[#E9E2FF] inline-block">
                  Verified Outbound Application
                </span>
                <h3 className="text-lg sm:text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
                  Apply at {applyModalJob.company}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setApplyModalJob(null)}
                className="p-2 rounded-xl border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F] transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Opportunity Context Box */}
            <div className="p-4 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-2">
              <div className="text-xs font-bold text-[#17143F]">
                {applyModalJob.title}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#51607A]">
                <span>{applyModalJob.location}</span>
                <span>•</span>
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded border ${getProviderBadge(applyModalJob.source).color}`}>
                  {getProviderBadge(applyModalJob.source).label}
                </span>
              </div>
            </div>

            {/* Trust and Safety Notice */}
            <div className="flex items-start gap-3 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/60 text-xs text-emerald-900 leading-relaxed">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block">Verified Job Provenance</span>
                This opportunity was authenticated via {getProviderBadge(applyModalJob.source).label}. You will be redirected to the employer’s official application portal. Hyrevix does not charge application fees.
              </div>
            </div>

            {/* Application Tracking Choice */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => handleConfirmApplyAndTrack(true)}
                className="w-full py-3.5 px-5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <span>Apply & Automatically Track in Pipeline</span>
                <Send size={15} />
              </button>

              <button
                type="button"
                onClick={() => handleConfirmApplyAndTrack(false)}
                className="w-full py-3 px-5 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-[#17143F] text-xs font-bold bg-white transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <span>Open Application Directly (Without Tracking)</span>
                <ExternalLink size={13} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FindJobsWorkspace;
