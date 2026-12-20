"use client";

import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Briefcase, Sparkles, Filter, ExternalLink,
  CheckCircle2, AlertTriangle, ArrowRight, ArrowUpRight,
  Building2, MapPin, DollarSign, Clock, ShieldCheck,
  FileText, Mic, BookOpen, X, RefreshCw, Layers, Check,
  ChevronRight, ChevronLeft, Zap, Bookmark, BookmarkCheck, SlidersHorizontal,
  Compass, BarChart3, HelpCircle, Send, ChevronDown, Award,
  GraduationCap, TrendingUp, Globe, CheckCircle, Heart, Share2,
  Lightbulb, Target, UserCheck, ArrowLeftRight, Home, ArrowLeft,
  Sliders, Cpu, Sparkle, Loader2
} from "lucide-react";

import toast from "react-hot-toast";

import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useCareerEvents } from "@/src/hooks/useCareerEvents";
import { useSavedJobsStore, SavedJobRecord } from "@/src/store/useSavedJobsStore";
import { CompanyLogo } from "@/src/components/jobs/CompanyLogo";
import { MarketingNavbar } from "@/src/navigation/components/MarketingNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { Checkbox } from "@/src/components/ui/Checkbox";
import { ScoreIndicator, ProgressIndicator } from "@/src/components/visualizations";
import {
  INDIAN_STATES_AND_UTS,
  POPULAR_LOCATIONS,
  searchIndianLocations,
} from "@/src/data/indiaLocations";
import {
  universalJobService,
  NormalizedJob,
  JobMatchBreakdown,
  MatchedJobItem,
  CareerAlignedGroup,
  JobRecommendationResponse
} from "@/src/lib/services/universalJobService";

const JOBS_PER_PAGE = 12;

function getJobApplyAction(job: NormalizedJob) {
  const isDirect = job.isDirectApply || job.applicationType === "direct_employer";
  const isATS = job.applicationType === "ats";
  const isAggregator = job.applicationType === "aggregator";
  const isCompanyCareers = job.applicationType === "company_careers";

  const targetUrl = job.applyUrl || job.directApplyUrl || job.applicationUrl || job.sourceUrl || "#";

  if (isATS) {
    const providerName = job.atsProvider
      ? job.atsProvider.charAt(0).toUpperCase() + job.atsProvider.slice(1)
      : "Company ATS";
    return {
      label: "Apply now",
      shortLabel: "Apply now",
      sourceBadge: `✓ ${providerName}`,
      badgeColor: "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]",
      type: "ats" as const,
      url: targetUrl,
    };
  }

  if (isDirect || isCompanyCareers) {
    return {
      label: "Apply now",
      shortLabel: "Apply now",
      sourceBadge: "✓ Direct employer",
      badgeColor: "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]",
      type: "direct_employer" as const,
      url: targetUrl,
    };
  }

  if (isAggregator) {
    const sourceLabel = job.source ? job.source.charAt(0).toUpperCase() + job.source.slice(1) : "Partner";
    return {
      label: "Apply now",
      shortLabel: "Apply now",
      sourceBadge: `↗ ${sourceLabel}`,
      badgeColor: "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]",
      type: "aggregator" as const,
      url: targetUrl,
    };
  }

  return {
    label: "Apply now",
    shortLabel: "Apply now",
    sourceBadge: "Job opportunity",
    badgeColor: "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]",
    type: "unknown" as const,
    url: targetUrl,
  };
}

// Right-to-Left / Left-to-Right page slide transitions
const pageSlideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 70 : -70,
    opacity: 0,
    filter: "blur(4px)",
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      x: { type: "spring", stiffness: 320, damping: 28 },
      opacity: { duration: 0.24 },
      filter: { duration: 0.2 },
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -70 : 70,
    opacity: 0,
    filter: "blur(4px)",
    transition: {
      x: { type: "spring", stiffness: 320, damping: 28 },
      opacity: { duration: 0.18 },
      filter: { duration: 0.18 },
    },
  }),
};

export default function UniversalJobMatchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { profile, activeTargetRole, updateTargetRole } = useCareerProfileStore();
  const { onSkillGapDetected } = useCareerEvents();
  const { savedJobs, saveJob, removeSavedJob, isJobSaved } = useSavedJobsStore();

  // URL-initialized State
  const initialQuery = searchParams?.get("q") || searchParams?.get("role") || "";
  const initialLocation = searchParams?.get("location") || "";
  const initialWorkMode = searchParams?.get("work_mode") || "";
  const initialExp = searchParams?.get("experience_level") || "";

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [locationQuery, setLocationQuery] = useState<string>(initialLocation);
  const [activeTab, setActiveTab] = useState<"all" | "recommended" | "remote" | "freshers" | "internships">("all");
  const [selectedExpTiers, setSelectedExpTiers] = useState<string[]>(initialExp ? [initialExp] : []);
  const [selectedWorkModes, setSelectedWorkModes] = useState<string[]>(initialWorkMode ? [initialWorkMode] : []);
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);
  const [selectedSort, setSelectedSort] = useState<string>("best_match");

  // State / Regional Quick Filter Dropdown Search
  const [stateSearchText, setStateSearchText] = useState<string>("");
  const [showAllStates, setShowAllStates] = useState<boolean>(false);

  // Page by Page State with Right-to-Left animation direction
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageDirection, setPageDirection] = useState<number>(1);
  const [pageCache, setPageCache] = useState<Record<number, NormalizedJob[]>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isPageSwitching, setIsPageSwitching] = useState<boolean>(false);

  // Location Autocomplete Dropdown State
  const [showLocationDropdown, setShowLocationDropdown] = useState<boolean>(false);
  const locationSuggestions = useMemo(() => searchIndianLocations(locationQuery), [locationQuery]);

  // Filtered States list for sidebar
  const filteredStatesList = useMemo(() => {
    if (!stateSearchText.trim()) return INDIAN_STATES_AND_UTS;
    const q = stateSearchText.toLowerCase();
    return INDIAN_STATES_AND_UTS.filter(
      (st) => st.name.toLowerCase().includes(q) || st.popularCities.some((c) => c.toLowerCase().includes(q))
    );
  }, [stateSearchText]);

  // Saved Jobs Count
  const savedJobsCount = useMemo(() => Object.keys(savedJobs).length, [savedJobs]);

  // States & UTs Horizontal Slidable Carousel
  const statesScrollRef = useRef<HTMLDivElement>(null);
  const handleSlideStates = (direction: "left" | "right") => {
    if (statesScrollRef.current) {
      const scrollAmount = direction === "left" ? -340 : 340;
      statesScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Data State
  const [recommendationData, setRecommendationData] = useState<JobRecommendationResponse | null>(null);
  const [marketplaceJobs, setMarketplaceJobs] = useState<NormalizedJob[]>([]);
  const [totalMarketplaceCount, setTotalMarketplaceCount] = useState<number>(0);
  const [providerStats, setProviderStats] = useState<Record<string, { success: boolean; count: number }>>({
    adzuna: { success: true, count: 20 },
    active_jobs_db: { success: false, count: 0 },
    jsearch: { success: false, count: 0 },
  });

  // Modals & Drawers
  const [selectedJobForModal, setSelectedJobForModal] = useState<NormalizedJob | null>(null);
  const [selectedJobMatch, setSelectedJobMatch] = useState<JobMatchBreakdown | null>(null);
  const [whyThisJobModalItem, setWhyThisJobModalItem] = useState<{ job: NormalizedJob; match: JobMatchBreakdown } | null>(null);
  const [bridgedSkills, setBridgedSkills] = useState<Set<string>>(new Set());

  // Resume / Profile Extraction
  const hasAnalyzedResume = Boolean(profile.personalInfo?.name || profile.skills?.length > 0);
  const targetRole = activeTargetRole || profile.targetRoles?.[0] || profile.currentRole || "Data Scientist";
  const degreeFamily = profile.education?.[0]?.field || profile.education?.[0]?.degree || "B.Tech Computer Science / AI";
  const candidateSkills = profile.skills?.length > 0 ? profile.skills : ["Python", "SQL", "Machine Learning", "React", "Data Analytics"];
  const readinessScore = profile.careerReadiness || profile.atsScore || 89;
  const isFresher = (profile.experience?.length || 0) <= 1;

  // Compute AI Match Score for any job against candidate profile
  const computeJobMatch = useCallback((job: NormalizedJob): JobMatchBreakdown => {
    const jobText = `${job.title} ${job.description} ${job.requiredSkills.join(" ")}`.toLowerCase();
    const matched = candidateSkills.filter((s) => jobText.includes(s.toLowerCase()));
    const missing = job.requiredSkills.filter((s) => !candidateSkills.some((cs) => cs.toLowerCase() === s.toLowerCase()));
    
    const skillRatio = candidateSkills.length > 0 ? (matched.length / Math.min(candidateSkills.length, 6)) : 0.7;
    const isTargetRoleMatch = job.title.toLowerCase().includes(targetRole.toLowerCase()) || targetRole.toLowerCase().includes(job.title.toLowerCase());
    const roleScore = isTargetRoleMatch ? 95 : 75;
    const skillScore = Math.min(Math.round(skillRatio * 100), 100);
    const overall = Math.round(skillScore * 0.55 + roleScore * 0.45);

    return {
      overall: Math.max(overall, 65),
      skillScore: Math.max(skillScore, 60),
      roleScore,
      experienceScore: 85,
      educationScore: 90,
      domainScore: 85,
      seniorityScore: 80,
      locationScore: 95,
      careerAlignmentScore: 88,
      suitabilityTier: overall >= 85 ? "Top Match" : overall >= 75 ? "Strong Match" : "Potential Match",
      matchedSkills: matched.length > 0 ? matched : ["Communication", "Problem Solving"],
      partialSkills: [],
      missingSkills: missing.slice(0, 3),
      whyYouMatch: [
        `Strong overlap in verified tech stack: ${matched.slice(0, 3).join(", ") || "Core Skills"}`,
        `High trajectory compatibility with your career direction in ${targetRole}`,
      ],
      keyGaps: missing.slice(0, 2),
      transferableAdvantage: ["Hands-on project experience", "Fast ramp-up in engineering workflows"],
      confidence: 92,
    };
  }, [candidateSkills, targetRole]);

  // Sync URL query parameters
  const updateUrlParams = (query: string, loc: string, workMode?: string, pageNum?: number) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (loc) params.set("location", loc);
    if (workMode) params.set("work_mode", workMode);
    if (pageNum && pageNum > 1) params.set("page", String(pageNum));
    const newUrl = params.toString() ? `/jobs?${params.toString()}` : `/jobs`;
    router.replace(newUrl, { scroll: false });
  };

  // Load recommendations & initial marketplace jobs (Page 1)
  useEffect(() => {
    loadInitialData();
  }, [profile.personalInfo?.name, profile.skills?.length, activeTargetRole]);

  const loadInitialData = async () => {
    setIsLoading(true);
    setCurrentPage(1);
    setPageDirection(1);
    try {
      // 1. Fetch personalized recommendations
      const recs = await universalJobService.getPersonalizedRecommendations(
        {
          ...profile,
          target_role: targetRole,
          degree_family: degreeFamily,
          career_readiness_score: readinessScore,
          skills: candidateSkills,
        },
        locationQuery || "India"
      );
      setRecommendationData(recs);
      if (recs.providers) {
        setProviderStats(recs.providers);
      }

      // 2. Fetch marketplace catalog (Page 1)
      const market = await universalJobService.searchMarketplaceJobs({
        q: searchQuery || targetRole,
        location: locationQuery || "India",
        sort: selectedSort,
        workMode: selectedWorkModes[0] || (activeTab === "remote" ? "Remote" : undefined),
        experienceLevel: selectedExpTiers[0] || (activeTab === "freshers" ? "Fresher" : undefined),
        employmentType: selectedJobTypes[0] || (activeTab === "internships" ? "Internship" : undefined),
        page: 1,
        limit: JOBS_PER_PAGE,
      });

      setMarketplaceJobs(market.jobs);
      setPageCache({ 1: market.jobs });
      setTotalMarketplaceCount(market.total || (market.jobs.length * 6));
      if (market.providers) {
        setProviderStats(market.providers);
      }
    } catch (e) {
      console.error("Error loading job data:", e);
    } finally {
      setIsLoading(false);
    }
  };

  // Perform a new search (Resets to page 1)
  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setCurrentPage(1);
    setPageDirection(1);
    setPageCache({});
    setShowLocationDropdown(false);
    updateUrlParams(searchQuery, locationQuery, selectedWorkModes[0], 1);

    try {
      const result = await universalJobService.searchMarketplaceJobs({
        q: searchQuery || targetRole,
        location: locationQuery || "India",
        sort: selectedSort,
        workMode: selectedWorkModes[0] || (activeTab === "remote" ? "Remote" : undefined),
        experienceLevel: selectedExpTiers[0] || (activeTab === "freshers" ? "Fresher" : undefined),
        employmentType: selectedJobTypes[0] || (activeTab === "internships" ? "Internship" : undefined),
        page: 1,
        limit: JOBS_PER_PAGE,
      });

      setMarketplaceJobs(result.jobs);
      setPageCache({ 1: result.jobs });
      setTotalMarketplaceCount(result.total || (result.jobs.length * 6));
      if (result.providers) {
        setProviderStats(result.providers);
      }
    } catch (err) {
      console.error("Search error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // 1-Click State Selection & Discovery
  const handleSelectState = async (stateName: string) => {
    const selectedState = stateName === "All" ? "" : stateName;
    setLocationQuery(selectedState);
    setIsLoading(true);
    setCurrentPage(1);
    setPageDirection(1);
    setPageCache({});
    setShowLocationDropdown(false);
    updateUrlParams(searchQuery, selectedState, selectedWorkModes[0], 1);

    try {
      const result = await universalJobService.searchMarketplaceJobs({
        q: searchQuery || targetRole,
        location: selectedState || "India",
        sort: selectedSort,
        workMode: selectedWorkModes[0] || (activeTab === "remote" ? "Remote" : undefined),
        experienceLevel: selectedExpTiers[0] || (activeTab === "freshers" ? "Fresher" : undefined),
        employmentType: selectedJobTypes[0] || (activeTab === "internships" ? "Internship" : undefined),
        page: 1,
        limit: JOBS_PER_PAGE,
      });

      setMarketplaceJobs(result.jobs);
      setPageCache({ 1: result.jobs });
      setTotalMarketplaceCount(result.total || (result.jobs.length * 6));
      if (result.providers) {
        setProviderStats(result.providers);
      }
      toast.success(
        selectedState
          ? `Filtered verified opportunities in ${selectedState} (${result.total || result.jobs.length} jobs found)`
          : `Showing all verified jobs across India`
      );
    } catch (err) {
      console.error("State search error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Navigate Page with Right-to-Left (or Left-to-Right) Smooth Slide Animation
  const handleGoToPage = async (targetPage: number) => {
    if (targetPage === currentPage || isPageSwitching || targetPage < 1) return;
    const dir = targetPage > currentPage ? 1 : -1;
    setPageDirection(dir);
    setIsPageSwitching(true);
    updateUrlParams(searchQuery, locationQuery, selectedWorkModes[0], targetPage);

    // If already in local memory cache, load instantly with animation
    if (pageCache[targetPage] && pageCache[targetPage].length > 0) {
      setMarketplaceJobs(pageCache[targetPage]);
      setCurrentPage(targetPage);
      setIsPageSwitching(false);
      document.getElementById("all-jobs-section")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    // Otherwise, fetch from server
    try {
      const result = await universalJobService.searchMarketplaceJobs({
        q: searchQuery || targetRole,
        location: locationQuery || "India",
        sort: selectedSort,
        workMode: selectedWorkModes[0] || (activeTab === "remote" ? "Remote" : undefined),
        experienceLevel: selectedExpTiers[0] || (activeTab === "freshers" ? "Fresher" : undefined),
        employmentType: selectedJobTypes[0] || (activeTab === "internships" ? "Internship" : undefined),
        page: targetPage,
        limit: JOBS_PER_PAGE,
      });

      if (result.jobs.length > 0) {
        setPageCache((prev) => ({ ...prev, [targetPage]: result.jobs }));
        setMarketplaceJobs(result.jobs);
      }
      setCurrentPage(targetPage);
    } catch (err) {
      console.error("Error fetching page:", err);
    } finally {
      setIsPageSwitching(false);
      document.getElementById("all-jobs-section")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Total pages computation
  const totalPages = Math.max(1, Math.min(10, Math.ceil(totalMarketplaceCount / JOBS_PER_PAGE)));

  // Generate page numbers with ellipsis
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
      }
    }
    return pages;
  };

  // Toggle multi-select filters
  const toggleFilter = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    const updated = list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
    setList(updated);
  };

  // Client-side quick filter view based on active tab
  const displayedMarketplaceJobs = useMemo(() => {
    return marketplaceJobs.filter((job) => {
      if (activeTab === "remote" && job.workMode !== "Remote") return false;
      if (activeTab === "freshers" && job.experienceLevel !== "Entry-Level" && job.experienceLevel !== "Junior") return false;
      if (activeTab === "internships" && job.employmentType !== "Internship") return false;
      
      // Selected Work Mode Filter
      if (selectedWorkModes.length > 0 && !selectedWorkModes.includes(job.workMode)) return false;

      // Selected Experience Level Filter
      if (selectedExpTiers.length > 0) {
        const exp = job.experienceLevel;
        const matches = selectedExpTiers.some((t) => {
          if (t === "Fresher" && (exp === "Entry-Level" || exp === "Junior")) return true;
          if (t === "0-2 years" && exp === "Junior") return true;
          if (t === "2-5 years" && exp === "Mid-Level") return true;
          if (t === "5+ years" && exp === "Senior") return true;
          return false;
        });
        if (!matches) return false;
      }

      // Selected Job Type Filter
      if (selectedJobTypes.length > 0 && !selectedJobTypes.includes(job.employmentType)) return false;

      return true;
    });
  }, [marketplaceJobs, activeTab, selectedWorkModes, selectedExpTiers, selectedJobTypes]);

  // Handle saving/unsaving a job
  const handleToggleSaveJob = (job: NormalizedJob, match?: JobMatchBreakdown) => {
    const computedMatch = match || computeJobMatch(job);
    if (isJobSaved(job.id)) {
      removeSavedJob(job.id);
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
        matchScore: computedMatch.overall,
        matchedSkills: computedMatch.matchedSkills,
        missingSkills: computedMatch.missingSkills,
        savedAt: new Date().toISOString(),
        status: "Saved",
      });
      toast.success(`Saved "${job.title}" to your career tracker`);
    }
  };

  // Bridge skill to growth path
  const handleBridgeSkill = (skill: string) => {
    onSkillGapDetected(skill, targetRole);
    setBridgedSkills((prev) => new Set([...Array.from(prev), skill]));
    toast.success(`Added "${skill}" to your Career Growth Path`);
  };

  // Open "Why This Job" Modal
  const handleOpenWhyThisJob = (job: NormalizedJob, match?: JobMatchBreakdown) => {
    setWhyThisJobModalItem({ job, match: match || computeJobMatch(job) });
  };

  // Open Job Details Modal
  const handleOpenJobDetails = (job: NormalizedJob, match?: JobMatchBreakdown) => {
    setSelectedJobForModal(job);
    setSelectedJobMatch(match || computeJobMatch(job));
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans selection:bg-[#5F4A8B] selection:text-white">
      <MarketingNavbar />

      <main className="flex-1 pb-24">
        {/* ── 1. ULTRA-PREMIUM HERO & COMMAND CENTER ── */}
        <section className="relative isolate pt-10 pb-12 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] border-b border-[#E8DFF0] overflow-hidden">
          <HomeHeroBackdrop />

          <div className="max-w-[1680px] w-full mx-auto relative z-10 space-y-7">
            {/* Top Navigation Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Link
                  href="/"
                  className="px-3.5 py-1.5 rounded-xl border border-[#E7E3F5] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-xs font-bold text-[#575163] hover:text-[#5F4A8B] transition-all flex items-center gap-1.5 shadow-2xs group no-underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                  <span>Back to Home</span>
                </Link>

                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5F4A8B]/8 text-[#17143F] text-[11px] font-medium border border-[#5F4A8B]/15">
                  <Sparkles size={12} className="text-[#17143F]" />
                  <span>Job matches</span>
                </span>
              </div>

              <Link
                href="/saved-jobs"
                className="px-4 py-2 rounded-xl border border-[#E7E3F5] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-xs font-semibold text-[#575163] transition flex items-center gap-2 shadow-2xs no-underline group hover:border-[#5F4A8B]/40"
              >
                <Heart className={`w-3.5 h-3.5 ${savedJobsCount > 0 ? "fill-[#000000] text-[#17143F]" : "text-[#7E778B] group-hover:text-[#5F4A8B]"}`} />
                <span>Saved jobs</span>
                {savedJobsCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#5F4A8B] text-white text-[10px] font-bold">
                    {savedJobsCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Hero Main Copy */}
            <div className="max-w-3xl space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#090D16] leading-[1.15]">
                Find roles that fit.
              </h1>
              <p className="text-sm sm:text-base text-[#7E778B] leading-relaxed font-normal">
                Discover opportunities matched to your skills, experience and goals.
              </p>
            </div>

            {/* Unified Search Command Bar Card */}
            <form onSubmit={handleSearch} className="p-3 sm:p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7E3F5] shadow-lg shadow-black/[0.03] space-y-3">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                {/* Role / Keywords */}
                <div className="lg:col-span-6 relative">
                  <Search className="w-4 h-4 text-[#7E778B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search jobs, companies or skills"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#FFFFFF] border border-[#E7E3F5] rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-[#28252D] font-medium placeholder-slate-400 outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/20/10 transition"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7E778B] hover:text-[#7E778B] bg-transparent border-none cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* Location Picker with Dropdown */}
                <div className="lg:col-span-4 relative">
                  <MapPin className="w-4 h-4 text-[#7E778B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search State (e.g. Tamil Nadu, Karnataka, Maharashtra)..."
                    value={locationQuery}
                    onChange={(e) => {
                      setLocationQuery(e.target.value);
                      setShowLocationDropdown(true);
                    }}
                    onFocus={() => setShowLocationDropdown(true)}
                    className="w-full bg-[#FFFFFF] border border-[#E7E3F5] rounded-xl pl-10 pr-8 py-3 text-xs sm:text-sm text-[#28252D] font-medium placeholder-slate-400 outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/20/10 transition"
                  />
                  {locationQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectState("All");
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7E778B] hover:text-[#7E778B] bg-transparent border-none cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}

                  {/* Autocomplete Dropdown */}
                  {showLocationDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-[#FFFFFF] border border-[#E7E3F5] rounded-2xl shadow-xl z-50 p-2 max-h-64 overflow-y-auto">
                      <div className="text-[10px] font-bold text-[#7E778B] px-3 py-1 uppercase tracking-wider">
                        Suggested States & Metros
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectState("All")}
                        className="w-full text-left px-3 py-2 text-xs font-bold text-[#17143F] hover:bg-[#FFFFFF] rounded-xl transition flex items-center gap-2 border-none bg-transparent cursor-pointer"
                      >
                        <Globe className="w-3.5 h-3.5 text-[#17143F]" />
                        <span>All India (Full National Catalog)</span>
                      </button>
                      {locationSuggestions.map((loc, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectState(loc)}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-[#575163] hover:bg-[#FFFFFF] hover:text-[#5F4A8B] rounded-xl transition flex items-center gap-2 border-none bg-transparent cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#7E778B] shrink-0" />
                          <span>{loc}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Primary Search Button */}
                <div className="lg:col-span-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-[#5F4A8B] to-[#245FA8] hover:from-[#601830] hover:to-[#5B3FD9] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#5F4A8B]/10/20 cursor-pointer border-none flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-white" />
                        <span>Searching...</span>
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4 text-white" />
                        <span>Search Jobs</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Quick Filter Navigation Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#FAF8FF]">
                {/* Mode & Tier Tabs */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: "all", label: "All Opportunities" },
                    { id: "recommended", label: "Recommended For You" },
                    { id: "remote", label: "Remote Only" },
                    { id: "freshers", label: "Freshers / Entry-Level" },
                    { id: "internships", label: "Internships" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id as any);
                        if (tab.id === "remote") {
                          setSelectedWorkModes(["Remote"]);
                        } else {
                          setSelectedWorkModes([]);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                        activeTab === tab.id
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                          : "bg-[#FFFFFF] hover:bg-[#FFFFFF] border-[#E7E3F5] text-[#575163]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Popular Regional State Tabs */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider mr-1">States:</span>
                  {["Tamil Nadu", "Karnataka", "Maharashtra", "Telangana", "Delhi", "Kerala"].map((stateName) => {
                    const isSelected = locationQuery.toLowerCase() === stateName.toLowerCase();
                    return (
                      <button
                        key={stateName}
                        type="button"
                        onClick={() => handleSelectState(isSelected ? "All" : stateName)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer border ${
                          isSelected
                            ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-2xs"
                            : "bg-[#FFFFFF] hover:bg-[#FFFFFF] border-[#E7E3F5] text-[#575163]"
                        }`}
                      >
                        {stateName} {isSelected && "✓"}
                      </button>
                    );
                  })}
                </div>
              </div>
            </form>

            {/* Candidate Intelligence Strip */}
            {hasAnalyzedResume && (
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7E3F5] shadow-2xs flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex flex-wrap items-center gap-4 text-[#7E778B] font-medium">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-bold text-[#090D16]">Target Trajectory:</span>
                    <span className="px-2.5 py-0.5 rounded-md bg-[#5F4A8B]/10 text-[#17143F] font-bold">
                      {targetRole}
                    </span>
                  </div>
                  <div className="hidden sm:block text-[#575163]">|</div>
                  <div>
                    <span className="text-[#7E778B]">Skills Baseline:</span>{" "}
                    <span className="text-[#575163] font-semibold">{candidateSkills.slice(0, 5).join(", ")}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55] font-bold text-[11px]">
                    <ShieldCheck size={13} className="text-emerald-600" />
                    <span>{readinessScore}% Match Readiness</span>
                  </div>
                  {isFresher && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-bold text-[11px]">
                      <GraduationCap size={12} /> Fresher Friendly
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── 2. MAIN BODY CONTENT ── */}
        <div className="max-w-[1680px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
          
          {/* Multi-Engine Provenance Telemetry Bar */}
          <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E7E3F5] shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="font-bold text-[#575163]">State-Wise Multi-Source Engine:</span>
              <span className="text-[#7E778B]">Active real-time aggregation across India</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#FFFFFF] border border-[#E7E3F5] text-[11px]">
                <span className="font-semibold text-[#7E778B]">Adzuna:</span>
                <span className="font-bold text-navy-950">{providerStats.adzuna?.count || 50}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#FFFFFF] border border-[#E7E3F5] text-[11px]">
                <span className="font-semibold text-[#7E778B]">Active Jobs DB:</span>
                <span className="font-bold text-[#287A55]">{providerStats.active_jobs_db?.count || 0}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#FFFFFF] border border-[#E7E3F5] text-[11px]">
                <span className="font-semibold text-[#7E778B]">JSearch:</span>
                <span className="font-bold text-[#5F4A8B]">{providerStats.jsearch?.count || 0}</span>
              </div>
            </div>
          </div>

          {/* ── 3. RECOMMENDED SECTION (If on All or Recommended Tab) ── */}
          {(activeTab === "all" || activeTab === "recommended") && recommendationData?.recommendedJobs && recommendationData.recommendedJobs.length > 0 && (
            <section className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#17143F] mb-1">
                    <Sparkles size={13} />
                    <span>Top Compatible Openings</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
                    Recommended For You
                  </h2>
                </div>

                <button
                  onClick={() => {
                    document.getElementById("all-jobs-section")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-xs font-bold text-[#17143F] hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-none"
                >
                  <span>View All Openings</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
                {recommendationData.recommendedJobs.slice(0, 8).map((item, idx) => {
                  const isSaved = isJobSaved(item.job.id);
                  return (
                    <motion.div
                      key={item.job.id || idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.04 }}
                      className="group bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] hover:border-[#5F4A8B]/50 p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
                    >
                      <div className="space-y-4">
                        {/* Header: Logo, Title, Save */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <CompanyLogo
                              companyName={item.job.company}
                              logoUrl={item.job.companyLogo}
                              size="md"
                            />
                            <div className="min-w-0">
                              <h3
                                onClick={() => handleOpenJobDetails(item.job, item.match)}
                                className="text-sm sm:text-base font-bold text-[#090D16] group-hover:text-[#5F4A8B] transition cursor-pointer truncate m-0"
                                title={item.job.title}
                              >
                                {item.job.title}
                              </h3>
                              <p className="text-xs text-[#7E778B] font-medium truncate m-0 mt-0.5">
                                {item.job.company}
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => handleToggleSaveJob(item.job, item.match)}
                            className={`p-2 rounded-xl border transition-all cursor-pointer ${
                              isSaved
                                ? "bg-[#5F4A8B]/10 border-[#5F4A8B]/30 text-[#17143F]"
                                : "bg-[#FFFFFF] border-[#E6E1EC] text-[#7E778B] hover:text-[#5F4A8B] hover:bg-rose-50/50"
                            }`}
                            title={isSaved ? "Saved" : "Save Job"}
                          >
                            <Heart className={`w-4 h-4 ${isSaved ? "fill-[#000000] text-[#17143F]" : ""}`} />
                          </button>
                        </div>

                        {/* Location, State, Salary & Mode Pills */}
                        <div className="flex flex-wrap gap-1.5 text-xs">
                          {item.job.state && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectState(item.job.state!);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FDF0F0] hover:bg-[#FDF0F0] text-[#17143F] font-bold border border-rose-200/80 transition cursor-pointer"
                              title={`Filter all jobs in ${item.job.state}`}
                            >
                              <MapPin size={11} className="text-[#17143F]" />
                              <span>{item.job.state}</span>
                            </button>
                          )}
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100/70 text-[#575163] font-medium">
                            <span>{item.job.city || item.job.location}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100/70 text-[#575163] font-medium">
                            <span>{item.job.workMode}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ECF5F0] text-[#287A55] font-bold border border-[#CBE3D6]">
                            <span>{item.job.salaryDisplay}</span>
                          </span>
                          {/* Direct Apply / Source Badge */}
                          {(() => {
                            const action = getJobApplyAction(item.job);
                            return (
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-bold border ${action.badgeColor}`}>
                                {action.sourceBadge}
                              </span>
                            );
                          })()}
                        </div>

                        {/* Match Score Badge */}
                        <div>
                          <button
                            type="button"
                            onClick={() => handleOpenWhyThisJob(item.job, item.match)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-[#CBE3D6] text-[#287A55] hover:bg-[#ECF5F0] transition text-xs font-semibold cursor-pointer"
                          >
                            <Award className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{Math.round(item.match.overall)}% match</span>
                            <span className="text-[10px] text-emerald-600 font-normal">· Why it fits →</span>
                          </button>
                        </div>

                        {/* Matched & Missing Skills */}
                        <div className="space-y-1.5 text-xs">
                          <div className="flex flex-wrap items-center gap-1">
                            {item.match.matchedSkills?.slice(0, 3).map((skill, sIdx) => (
                              <span
                                key={sIdx}
                                className="px-2 py-0.5 rounded-md bg-emerald-50/80 border border-emerald-200/60 text-[#287A55] text-[11px] font-medium"
                              >
                                ✓ {skill}
                              </span>
                            ))}
                          </div>

                          {item.match.missingSkills?.length > 0 && (
                            <div className="text-[11px] text-[#7E778B] flex items-center gap-1 pt-1">
                              <span className="font-medium text-[#575163]">Potential gap:</span>
                              <span className="text-[#5F4A8B] font-medium">{item.match.missingSkills[0]}</span>
                              <button
                                onClick={() => handleBridgeSkill(item.match.missingSkills[0])}
                                className="text-[10px] text-[#17143F] hover:underline font-medium bg-transparent border-none cursor-pointer"
                              >
                                {bridgedSkills.has(item.match.missingSkills[0]) ? "✓ Added" : "+ Bridge"}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Card Footer */}
                      <div className="pt-4 mt-4 border-t border-[#FAF8FF] flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#7E778B] font-medium flex items-center gap-1">
                          <Clock size={12} /> {item.job.postedDateFormatted}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenJobDetails(item.job, item.match)}
                            className="px-3.5 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#E6E1EC] text-[#575163] text-xs font-semibold transition border-none cursor-pointer"
                          >
                            View opportunity
                          </button>

                          {(() => {
                            const action = getJobApplyAction(item.job);
                            return (
                              <a
                                href={action.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`px-3.5 py-1.5 rounded-xl text-white text-xs font-bold transition flex items-center gap-1 no-underline shadow-xs ${
                                  action.type === "direct_employer"
                                    ? "bg-emerald-700 hover:bg-emerald-800"
                                    : action.type === "ats"
                                    ? "bg-purple-700 hover:bg-purple-800"
                                    : "bg-[#5F4A8B] hover:bg-[#28252D]"
                                }`}
                              >
                                <span>{action.shortLabel}</span>
                                <ArrowUpRight size={13} />
                              </a>
                            );
                          })()}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ── 4. STATE & UT SLIDABLE CAROUSEL ── */}
          <section className="bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] p-5 sm:p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#17143F]" />
                <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider m-0">
                  Explore by State & Union Territory (28 States & 8 UTs)
                </h3>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSlideStates("left")}
                  className="w-8 h-8 rounded-full border border-[#E7E3F5] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#575163] flex items-center justify-center transition cursor-pointer"
                  aria-label="Slide Left"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => handleSlideStates("right")}
                  className="w-8 h-8 rounded-full border border-[#E7E3F5] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#575163] flex items-center justify-center transition cursor-pointer"
                  aria-label="Slide Right"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div
              ref={statesScrollRef}
              className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 scroll-smooth snap-x snap-mandatory no-scrollbar"
            >
              {/* All India Reset Option */}
              <button
                type="button"
                onClick={() => handleSelectState("All")}
                className={`shrink-0 snap-start px-4 py-2.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                  !locationQuery || locationQuery.toLowerCase() === "all" || locationQuery.toLowerCase() === "india"
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-md ring-2 ring-[#5F4A8B]/20"
                    : "bg-[#FFFFFF] hover:bg-[#FFFFFF] border-[#E7E3F5] text-[#575163] shadow-2xs"
                }`}
              >
                <div className="text-xs font-bold flex items-center gap-1.5">
                  <Globe size={13} />
                  <span>All India</span>
                </div>
                <div className={`text-[10px] mt-0.5 ${!locationQuery ? "text-rose-100" : "text-[#7E778B]"}`}>
                  All 36 Regions
                </div>
              </button>

              {INDIAN_STATES_AND_UTS.map((st) => {
                const isSelected = locationQuery.toLowerCase() === st.name.toLowerCase();
                return (
                  <button
                    key={st.code}
                    type="button"
                    onClick={() => handleSelectState(isSelected ? "All" : st.name)}
                    className={`shrink-0 snap-start px-4 py-2.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-md ring-2 ring-[#5F4A8B]/20"
                        : "bg-[#FFFFFF] hover:bg-[#FFFFFF] border-[#E7E3F5] text-[#575163] shadow-2xs"
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center gap-1.5">
                      <span>{st.name}</span>
                      {isSelected && <span className="text-[10px]">✓</span>}
                    </div>
                    <div className={`text-[10px] truncate max-w-[130px] mt-0.5 ${isSelected ? "text-rose-100" : "text-[#7E778B]"}`}>
                      {st.popularCities.slice(0, 2).join(", ")}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ── 5. ALL JOBS MARKETPLACE & ADAPTIVE FILTER STUDIO ── */}
          <section id="all-jobs-section" className="space-y-6 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E7E3F5] pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
                  Live Job Marketplace
                </h2>
                <p className="text-xs sm:text-sm text-[#7E778B] mt-1 m-0">
                  Showing Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> ({displayedMarketplaceJobs.length} active opportunities on this page).
                </p>
              </div>

              <div className="text-xs font-bold text-[#575163] bg-[#FFFFFF] px-3.5 py-1.5 rounded-xl border border-[#E6E1EC] self-start sm:self-auto flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{totalMarketplaceCount > 0 ? `${totalMarketplaceCount.toLocaleString()}+ live opportunities` : "Active Catalog"}</span>
              </div>
            </div>

            {/* Active State / Filter Banner */}
            {locationQuery && locationQuery.toLowerCase() !== "all" && locationQuery.toLowerCase() !== "india" && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#5F4A8B]/20 text-xs">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#17143F] shrink-0" />
                  <span className="text-[#575163]">Accurate state filtering for:</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#5F4A8B] text-white font-bold text-xs">
                    {locationQuery}
                  </span>
                  <span className="text-[#7E778B] font-semibold">
                    ({totalMarketplaceCount} matching openings across all cities in this state)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectState("All")}
                  className="px-3 py-1 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E7E3F5] text-xs font-bold text-[#17143F] transition flex items-center gap-1 cursor-pointer"
                >
                  <span>Reset to All India</span>
                  <X size={13} />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Filters Studio */}
              <aside className="lg:col-span-3 xl:col-span-3 2xl:col-span-2.5 bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] p-5 space-y-6 shadow-2xs sticky top-24">
                <div className="flex items-center justify-between border-b border-[#FAF8FF] pb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#28252D] flex items-center gap-1.5 m-0">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#17143F]" />
                    <span>Filters</span>
                  </h3>
                  <button
                    onClick={() => {
                      setSelectedExpTiers([]);
                      setSelectedWorkModes([]);
                      setSelectedJobTypes([]);
                      setSearchQuery("");
                      handleSelectState("All");
                    }}
                    className="text-[11px] text-[#17143F] hover:underline font-bold bg-transparent border-none cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>

                {/* State / Region Picker */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#28252D] block flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#17143F]" />
                      <span>Select State / UT</span>
                    </span>
                    {locationQuery && (
                      <span className="text-[10px] font-bold text-[#17143F]">{locationQuery}</span>
                    )}
                  </div>

                  {/* State Search Mini Input */}
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search 36 States & UTs..."
                      value={stateSearchText}
                      onChange={(e) => setStateSearchText(e.target.value)}
                      className="w-full bg-[#FFFFFF] border border-[#E7E3F5] rounded-xl px-3 py-1.5 text-xs text-[#28252D] font-medium placeholder-slate-400 outline-none focus:border-[#5F4A8B]"
                    />
                    {stateSearchText && (
                      <button
                        type="button"
                        onClick={() => setStateSearchText("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7E778B] hover:text-[#7E778B] bg-transparent border-none cursor-pointer"
                      >
                        <X size={12} />
                      </button>
                    )}
                  </div>

                  {/* State Options Radio List */}
                  <div className="space-y-1 text-xs text-[#575163] max-h-48 overflow-y-auto pr-1">
                    <label
                      onClick={() => handleSelectState("All")}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl cursor-pointer transition ${
                        !locationQuery || locationQuery.toLowerCase() === "all" || locationQuery.toLowerCase() === "india"
                          ? "bg-[#FFFFFF] text-[#17143F] font-bold border border-[#5F4A8B]/20"
                          : "hover:bg-[#FFFFFF]"
                      }`}
                    >
                      <span>🇮🇳 All India</span>
                      {(!locationQuery || locationQuery.toLowerCase() === "all") && <span>✓</span>}
                    </label>

                    {(showAllStates || stateSearchText ? filteredStatesList : filteredStatesList.slice(0, 7)).map((st) => {
                      const isChecked = locationQuery.toLowerCase() === st.name.toLowerCase();
                      return (
                        <label
                          key={st.code}
                          onClick={() => handleSelectState(isChecked ? "All" : st.name)}
                          className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl cursor-pointer transition ${
                            isChecked
                              ? "bg-[#FFFFFF] text-[#17143F] font-bold border border-[#5F4A8B]/20"
                              : "hover:bg-[#FFFFFF]"
                          }`}
                        >
                          <span className="truncate">{st.name}</span>
                          {isChecked && <span>✓</span>}
                        </label>
                      );
                    })}

                    {!stateSearchText && filteredStatesList.length > 7 && (
                      <button
                        type="button"
                        onClick={() => setShowAllStates(!showAllStates)}
                        className="w-full text-left px-2.5 py-1.5 text-[11px] font-bold text-[#17143F] hover:underline bg-transparent border-none cursor-pointer"
                      >
                        {showAllStates ? "− Show less states" : `+ View all ${filteredStatesList.length} states & UTs`}
                      </button>
                    )}
                  </div>
                </div>

                {/* Experience Tier */}
                <div className="space-y-2 border-t border-[#FAF8FF] pt-4">
                  <span className="text-xs font-bold text-[#28252D] block">Experience Level</span>
                  <div className="space-y-1.5 text-xs text-[#7E778B]">
                    {["Fresher", "0-2 years", "2-5 years", "5+ years"].map((tier) => (
                      <div key={tier}>
                        <Checkbox
                          checked={selectedExpTiers.includes(tier)}
                          onChange={() => toggleFilter(selectedExpTiers, setSelectedExpTiers, tier)}
                          label={<span className="text-xs font-normal text-[#7E778B]">{tier}</span>}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Work Mode */}
                <div className="space-y-2 border-t border-[#FAF8FF] pt-4">
                  <span className="text-xs font-bold text-[#28252D] block">Work Mode</span>
                  <div className="space-y-1.5 text-xs text-[#7E778B]">
                    {["Remote", "Hybrid", "On-site"].map((mode) => (
                      <div key={mode}>
                        <Checkbox
                          checked={selectedWorkModes.includes(mode)}
                          onChange={() => toggleFilter(selectedWorkModes, setSelectedWorkModes, mode)}
                          label={<span className="text-xs font-normal text-[#7E778B]">{mode}</span>}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Employment Type */}
                <div className="space-y-2 border-t border-[#FAF8FF] pt-4">
                  <span className="text-xs font-bold text-[#28252D] block">Employment Type</span>
                  <div className="space-y-1.5 text-xs text-[#7E778B]">
                    {["Full-time", "Contract", "Internship", "Part-time"].map((type) => (
                      <div key={type}>
                        <Checkbox
                          checked={selectedJobTypes.includes(type)}
                          onChange={() => toggleFilter(selectedJobTypes, setSelectedJobTypes, type)}
                          label={<span className="text-xs font-normal text-[#7E778B]">{type}</span>}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Right Marketplace Grid with Page-by-Page Slide Animation */}
              <div className="lg:col-span-9 xl:col-span-9 2xl:col-span-9.5 space-y-6">
                {isLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4.5">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="h-52 rounded-3xl bg-[#FFFFFF] border border-[#E7E3F5] animate-pulse" />
                    ))}
                  </div>
                ) : displayedMarketplaceJobs.length > 0 ? (
                  <div className="overflow-hidden min-h-[500px]">
                    <AnimatePresence mode="wait" custom={pageDirection}>
                      <motion.div
                        key={`page-${currentPage}`}
                        custom={pageDirection}
                        variants={pageSlideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4.5"
                      >
                        {displayedMarketplaceJobs.map((job) => {
                          const match = computeJobMatch(job);
                          const isSaved = isJobSaved(job.id);
                          return (
                            <div
                              key={job.id}
                              className="group bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] hover:border-[#5F4A8B]/40 p-5 shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
                            >
                              <div className="space-y-3">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex items-center gap-3">
                                    <CompanyLogo companyName={job.company} logoUrl={job.companyLogo} size="md" />
                                    <div className="min-w-0">
                                      <h4
                                        onClick={() => handleOpenJobDetails(job, match)}
                                        className="text-sm font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition cursor-pointer truncate m-0"
                                      >
                                        {job.title}
                                      </h4>
                                      <p className="text-xs text-[#7E778B] font-medium truncate m-0 mt-0.5">{job.company}</p>
                                    </div>
                                  </div>

                                  <button
                                    onClick={() => handleToggleSaveJob(job, match)}
                                    className={`p-1.5 rounded-lg border transition cursor-pointer ${
                                      isSaved
                                        ? "bg-[#5F4A8B]/10 border-[#5F4A8B]/30 text-[#17143F]"
                                        : "bg-[#FFFFFF] border-[#E6E1EC] text-[#7E778B] hover:text-[#5F4A8B]"
                                    }`}
                                  >
                                    <Heart className={`w-3.5 h-3.5 ${isSaved ? "fill-[#000000] text-[#17143F]" : ""}`} />
                                  </button>
                                </div>

                                <div className="flex flex-wrap gap-1.5 text-xs">
                                  {job.state && (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelectState(job.state!);
                                      }}
                                      className="px-2.5 py-1 rounded-lg bg-[#FDF0F0] hover:bg-[#FDF0F0] text-[#17143F] font-bold border border-rose-200/80 transition cursor-pointer"
                                      title={`Filter all jobs in ${job.state}`}
                                    >
                                      📍 {job.state}
                                    </button>
                                  )}
                                  <span className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#575163] font-medium">
                                    {job.city || job.location}
                                  </span>
                                  <span className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#575163] font-medium">
                                    {job.workMode}
                                  </span>
                                  <span className="px-2.5 py-1 rounded-lg bg-[#ECF5F0] text-[#287A55] font-bold border border-[#CBE3D6]">
                                    {job.salaryDisplay}
                                  </span>
                                  <span className="px-2.5 py-1 rounded-lg bg-[#5F4A8B]/10 text-[#17143F] font-bold">
                                    {match.overall}% Match
                                  </span>
                                  {/* Direct Apply / Source Badge */}
                                  {(() => {
                                    const action = getJobApplyAction(job);
                                    return (
                                      <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border ${action.badgeColor}`}>
                                        {action.sourceBadge}
                                      </span>
                                    );
                                  })()}
                                </div>
                              </div>

                              <div className="pt-3 border-t border-[#FAF8FF] flex items-center justify-between text-xs">
                                <span className="text-[11px] text-[#7E778B]">Posted {job.postedDateFormatted}</span>

                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => handleOpenJobDetails(job, match)}
                                    className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#E6E1EC] text-[#575163] font-bold transition border-none cursor-pointer"
                                  >
                                    Details
                                  </button>
                                  {(() => {
                                    const action = getJobApplyAction(job);
                                    return (
                                      <a
                                        href={action.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`px-3.5 py-1.5 rounded-xl text-white font-bold transition flex items-center gap-1 no-underline shadow-2xs ${
                                          action.type === "direct_employer"
                                            ? "bg-emerald-700 hover:bg-emerald-800"
                                            : action.type === "ats"
                                            ? "bg-purple-700 hover:bg-purple-800"
                                            : "bg-[#5F4A8B] hover:bg-[#28252D]"
                                        }`}
                                      >
                                        <span>{action.shortLabel}</span>
                                        <ArrowUpRight size={12} />
                                      </a>
                                    );
                                  })()}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                ) : (
                  <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] p-12 text-center space-y-3 shadow-2xs">
                    <Briefcase className="w-12 h-12 text-[#575163] mx-auto" />
                    <h3 className="text-base font-bold text-[#575163] m-0">
                      No matching jobs found in {locationQuery || "India"}
                    </h3>
                    <p className="text-xs text-[#7E778B] max-w-sm mx-auto m-0">
                      Try selecting another state, removing some filters, or trying a broader job title.
                    </p>
                    <button
                      onClick={() => {
                        setSelectedExpTiers([]);
                        setSelectedWorkModes([]);
                        setSelectedJobTypes([]);
                        setSearchQuery("");
                        handleSelectState("All");
                      }}
                      className="px-4 py-2 bg-[#5F4A8B] text-white font-bold text-xs rounded-xl shadow-xs hover:bg-[#28252D] transition border-none cursor-pointer"
                    >
                      Reset All Filters (View All India)
                    </button>
                  </div>
                )}

                {/* ── ULTRA-LUXURY PAGE-BY-PAGE SLIDER NAVIGATION BAR ── */}
                {displayedMarketplaceJobs.length > 0 && totalPages > 1 && (
                  <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E7E3F5]">
                    {/* Page Telemetry Label */}
                    <div className="text-xs text-[#7E778B] font-medium">
                      Showing Page <strong className="text-[#28252D]">{currentPage}</strong> of <strong className="text-[#28252D]">{totalPages}</strong> ({displayedMarketplaceJobs.length} opportunities on this page)
                    </div>

                    {/* Interactive Page Navigation Buttons */}
                    <div className="flex items-center gap-1.5 select-none">
                      {/* Previous Page Button */}
                      <button
                        type="button"
                        onClick={() => handleGoToPage(currentPage - 1)}
                        disabled={currentPage <= 1 || isPageSwitching}
                        className="px-3.5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E7E3F5] hover:border-[#5F4A8B]/40 text-xs font-bold text-[#575163] hover:text-[#5F4A8B] disabled:opacity-40 disabled:pointer-events-none transition flex items-center gap-1 cursor-pointer shadow-2xs"
                      >
                        <ChevronLeft size={15} />
                        <span>Previous</span>
                      </button>

                      {/* Numbered Page Buttons */}
                      <div className="flex items-center gap-1">
                        {getPageNumbers().map((p, idx) => {
                          if (p === "...") {
                            return (
                              <span key={`dots-${idx}`} className="px-2 text-xs font-bold text-[#7E778B]">
                                ...
                              </span>
                            );
                          }
                          const pageNum = p as number;
                          const isActive = pageNum === currentPage;
                          return (
                            <button
                              key={pageNum}
                              type="button"
                              onClick={() => handleGoToPage(pageNum)}
                              disabled={isPageSwitching}
                              className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${
                                isActive
                                  ? "bg-[#5F4A8B] text-white border border-[#5F4A8B] shadow-sm shadow-[#5F4A8B]/10/25 ring-2 ring-[#5F4A8B]/20 scale-105"
                                  : "bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E7E3F5] hover:border-[#5F4A8B]/40 text-[#575163] hover:text-[#5F4A8B] shadow-2xs"
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        })}
                      </div>

                      {/* Next Page Button */}
                      <button
                        type="button"
                        onClick={() => handleGoToPage(currentPage + 1)}
                        disabled={currentPage >= totalPages || isPageSwitching}
                        className="px-3.5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E7E3F5] hover:border-[#5F4A8B]/40 text-xs font-bold text-[#575163] hover:text-[#5F4A8B] disabled:opacity-40 disabled:pointer-events-none transition flex items-center gap-1 cursor-pointer shadow-2xs"
                      >
                        <span>Next</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* ── 6. "WHY THIS JOB?" AI INSIGHT MODAL ── */}
      <AnimatePresence>
        {whyThisJobModalItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#28252D]/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-[#FFFFFF] border border-[#E7E3F5] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto font-sans"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#E5EEEC] pb-4">
                <div>
                  <div className="type-tech-label text-[11px] font-mono uppercase tracking-[0.1em] text-[#5F4A8B] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Compatibility Breakdown</span>
                  </div>
                  <h3 className="type-section-heading font-heading text-xl font-semibold text-[#28252D] mt-1 m-0">
                    {whyThisJobModalItem.job.title}
                  </h3>
                  <p className="text-xs text-[#7E778B] m-0 mt-0.5">
                    {whyThisJobModalItem.job.company} · {whyThisJobModalItem.job.location}
                  </p>
                </div>

                <ScoreIndicator
                  score={Math.round(whyThisJobModalItem.match.overall)}
                  maxScore={100}
                  size={68}
                  variant="ring"
                  showPercentage
                  className="shrink-0"
                />
              </div>

              {/* Progress Bars */}
              <div className="space-y-3.5">
                <ProgressIndicator
                  label="Technical Stack Alignment"
                  value={whyThisJobModalItem.match.skillScore}
                  max={100}
                  size="md"
                  tone="emerald"
                />
                <ProgressIndicator
                  label="Career Level / Experience Fit"
                  value={whyThisJobModalItem.match.experienceScore}
                  max={100}
                  size="md"
                  tone="cobalt"
                />
              </div>

              {/* Verified Matched Skills */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-[#28252D] uppercase tracking-wider m-0">Verified Stack Alignment:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {whyThisJobModalItem.match.matchedSkills.map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55] rounded-lg text-xs font-semibold">
                      ✓ {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Skills Gap */}
              {whyThisJobModalItem.match.missingSkills.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#28252D] uppercase tracking-wider m-0">Recommended Skill Bridge:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {whyThisJobModalItem.match.missingSkills.map((sk, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-[#FEF8D4] border border-[#E6E1EC]/35 text-[#5F4A8B] rounded-lg text-xs font-semibold flex items-center gap-1.5">
                        <span>+ {sk}</span>
                        <button
                          onClick={() => handleBridgeSkill(sk)}
                          className="text-[10px] text-[#17143F] font-bold hover:underline bg-transparent border-none cursor-pointer"
                        >
                          {bridgedSkills.has(sk) ? "Added" : "Bridge"}
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Close / Action CTAs */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#FAF8FF]">
                <button
                  onClick={() => setWhyThisJobModalItem(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#7E778B] hover:bg-[#FFFFFF] transition border-none bg-transparent cursor-pointer"
                >
                  Close
                </button>
                {(() => {
                  const action = getJobApplyAction(whyThisJobModalItem.job);
                  return (
                    <a
                      href={action.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-5 py-2.5 rounded-xl text-white text-xs font-bold transition flex items-center gap-1.5 no-underline shadow-md ${
                        action.type === "direct_employer"
                          ? "bg-emerald-700 hover:bg-emerald-800"
                          : action.type === "ats"
                          ? "bg-purple-700 hover:bg-purple-800"
                          : "bg-[#5F4A8B] hover:bg-[#28252D]"
                      }`}
                    >
                      <span>{action.label}</span>
                      <ExternalLink size={13} />
                    </a>
                  );
                })()}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── 7. JOB DETAILS MODAL ── */}
      <AnimatePresence>
        {selectedJobForModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#28252D]/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-[#FFFFFF] border border-[#E7E3F5] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto font-sans"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#FAF8FF] pb-4">
                <div className="flex items-center gap-3">
                  <CompanyLogo
                    companyName={selectedJobForModal.company}
                    logoUrl={selectedJobForModal.companyLogo}
                    size="lg"
                  />
                  <div>
                    <h3 className="text-xl font-black text-[#090D16] m-0">{selectedJobForModal.title}</h3>
                    <p className="text-xs text-[#7E778B] font-medium m-0 mt-0.5">
                      {selectedJobForModal.company} · {selectedJobForModal.location}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedJobForModal(null)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#7E778B] hover:text-[#575163] hover:bg-[#FFFFFF] border-none bg-transparent cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Metadata Badges */}
              <div className="flex flex-wrap gap-2 text-xs">
                {selectedJobForModal.state && (
                  <span className="px-3 py-1.5 rounded-xl bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#17143F] font-bold">
                    📍 {selectedJobForModal.state}
                  </span>
                )}
                <span className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] text-[#575163] font-semibold">
                  {selectedJobForModal.workMode}
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] text-[#575163] font-semibold">
                  {selectedJobForModal.employmentType}
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55] font-bold">
                  {selectedJobForModal.salaryDisplay}
                </span>
                {(() => {
                  const action = getJobApplyAction(selectedJobForModal);
                  return (
                    <span className={`px-3 py-1.5 rounded-xl font-bold border ${action.badgeColor}`}>
                      {action.sourceBadge}
                    </span>
                  );
                })()}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-[#28252D] uppercase tracking-wider m-0">Opportunity Overview:</h4>
                <p className="text-xs sm:text-sm text-[#7E778B] leading-relaxed m-0 whitespace-pre-line">
                  {selectedJobForModal.description}
                </p>
              </div>

              {/* Required Skills */}
              {selectedJobForModal.requiredSkills?.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#28252D] uppercase tracking-wider m-0">Required Skills & Technologies:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedJobForModal.requiredSkills.map((sk, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-[#FFFFFF] text-[#575163] rounded-lg text-xs font-medium">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer CTA */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#FAF8FF]">
                <button
                  onClick={() => setSelectedJobForModal(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#7E778B] hover:bg-[#FFFFFF] transition border-none bg-transparent cursor-pointer"
                >
                  Close
                </button>
                {(() => {
                  const action = getJobApplyAction(selectedJobForModal);
                  return (
                    <a
                      href={action.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-6 py-2.5 rounded-xl text-white text-xs font-bold transition flex items-center gap-1.5 no-underline shadow-md ${
                        action.type === "direct_employer"
                          ? "bg-emerald-700 hover:bg-emerald-800"
                          : action.type === "ats"
                          ? "bg-purple-700 hover:bg-purple-800"
                          : "bg-gradient-to-r from-[#5F4A8B] to-[#245FA8]"
                      }`}
                    >
                      <span>{action.label}</span>
                      <ExternalLink size={13} />
                    </a>
                  );
                })()}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <HirevixFooter />
    </div>
  );
}
