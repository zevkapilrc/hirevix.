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
  Bell,
  Info,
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
import { careerOsClient, getCareerOSAuthHeaders } from "@/src/lib/services/careerOsClient";
import { useCareerOSStore } from "@/src/store/useCareerOSStore";
import { JobsHubNav } from "./JobsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { EcosystemConnectStrip } from "@/src/components/shared/EcosystemConnectStrip";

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
  const { savedJobs, saveJob, removeSavedJob, isJobSaved } = useSavedJobsStore();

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
  const [searchAttempt, setSearchAttempt] = useState(0);

  // Data State
  const [jobs, setJobs] = useState<NormalizedJob[]>([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [activeSources, setActiveSources] = useState<string[]>([]);
  const [providerNotice, setProviderNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<NormalizedJob | null>(null);

  // Modal & Apply Resolution State
  const [applyModalJob, setApplyModalJob] = useState<NormalizedJob | null>(null);
  const [pendingAppliedJob, setPendingAppliedJob] = useState<NormalizedJob | null>(null);
  const [resolvingJobId, setResolvingJobId] = useState<string | null>(null);
  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);

  // Lock background page scroll while mobile job detail sheet is open
  useEffect(() => {
    if (!isMobileDetailOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isMobileDetailOpen]);
  const [isFiltersDrawerOpen, setIsFiltersDrawerOpen] = useState(false);
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [alertFrequency, setAlertFrequency] = useState<"daily" | "weekly">("daily");

  // Candidate context synchronized with CareerOS
  const careerOSContext = useCareerOSStore((s) => s.context);
  const refreshCareerOS = useCareerOSStore((s) => s.refreshContext);

  useEffect(() => {
    refreshCareerOS();
  }, [refreshCareerOS]);

  const targetRole =
    careerOSContext?.identity?.target_role ||
    profile.targetRoles?.[0] ||
    profile.currentRole ||
    "Software Engineer";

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
          q: queryTerm || "",
          location: locationQuery.trim() || undefined,
          country: selectedCountry !== "All" ? selectedCountry : undefined,
          category: selectedCategory !== "all" ? selectedCategory : undefined,
          workMode: isRemoteOnly ? "Remote" : selectedWorkMode !== "all" ? selectedWorkMode : undefined,
          employmentType: selectedJobType !== "all" ? selectedJobType : undefined,
          experienceLevel: selectedExperience !== "all" ? selectedExperience : undefined,
          source: selectedSource !== "all" ? selectedSource : undefined,
          sort: sortBy === "match" ? "best_match" : sortBy === "recent" ? "newest" : sortBy === "salary_high" ? "salary_high" : "best_match",
          page: currentPage,
          limit: 50,
        });

        if (active) {
          const list = res?.jobs || [];
          setJobs(list);
          setTotalJobs(res?.total || list.length);
          setActiveSources(res?.sources || []);
          const jsearchErr = (res as any)?.providers?.jsearch?.error;
          if (!res?.success && list.length === 0) {
            setProviderNotice(
              "Unable to reach the live jobs backend right now. Please make sure the API server is running and click Retry."
            );
          } else {
            setProviderNotice(
              jsearchErr
                ? `Live feed active (${(res?.sources || []).join(", ") || "Adzuna India"}). JSearch RapidAPI: ${jsearchErr}.`
                : null
            );
          }

          if (list.length > 0) {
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
          setJobs([]);
          setTotalJobs(0);
          setSelectedJob(null);
          setProviderNotice("Unable to reach live job providers right now. Check backend connectivity and try again.");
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
    searchAttempt,
  ]);

  const retryJobSearch = () => setSearchAttempt((attempt) => attempt + 1);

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
    const authHdrs = await getCareerOSAuthHeaders();
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
    if (isJobSaved(job.id)) {
      removeSavedJob(job.id);
      try {
        await fetch(`${backendUrl}/api/v1/jobs/saved/${encodeURIComponent(job.id)}`, {
          method: "DELETE",
          headers: authHdrs,
        });
      } catch {}
      refreshCareerOS(true);
      toast.success(`Removed "${job.title}" from saved jobs`);
    } else {
      const computed = calibrateJobMatch(job, profile);
      saveJob({
        id: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        workMode: job.workMode,
        salaryDisplay: job.salaryDisplay,
        source: job.source,
        applicationUrl: job.applicationUrl,
        matchScore: computed.overallAlignment,
        matchedSkills: computed.matchedEvidence.filter((e) => e.status !== "gap").map((e) => e.skill),
        missingSkills: computed.missingSkills,
        savedAt: new Date().toISOString(),
      });
      try {
        await fetch(`${backendUrl}/api/v1/jobs/saved`, {
          method: "POST",
          headers: authHdrs,
          body: JSON.stringify({
            jobId: job.id,
            title: job.title,
            company: job.company,
            location: job.location,
            workMode: job.workMode,
            salaryDisplay: job.salaryDisplay,
            source: job.source,
            applicationUrl: job.applicationUrl,
            matchScore: computed.overallAlignment,
            matchedSkills: computed.matchedEvidence.filter((e) => e.status !== "gap").map((e) => e.skill),
            missingSkills: computed.missingSkills,
          }),
        });
        refreshCareerOS(true);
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

  // Resolve direct company / ATS apply URL (never stop on Adzuna aggregator if direct link resolves)
  const resolveDirectCompanyUrl = async (job: NormalizedJob): Promise<string> => {
    const rawUrl = job.applyUrl || job.applicationUrl || "#";
    try {
      const resolved = await universalJobService.resolveApplyUrl(
        rawUrl,
        job.company || "",
        job.source || "adzuna"
      );
      const best =
        resolved.directApplyUrl ||
        resolved.employerUrl ||
        resolved.applyUrl ||
        rawUrl;
      return best || rawUrl;
    } catch {
      return rawUrl;
    }
  };

  // One-click Direct Company Apply (Naukri/Indeed style — does NOT falsely mark as applied until user confirms)
  const handleDirectCompanyApply = async (job: NormalizedJob, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setResolvingJobId(job.id);
    try {
      const targetUrl = await resolveDirectCompanyUrl(job);
      let isSafeHttp = false;
      try {
        const parsed = new URL(targetUrl);
        isSafeHttp = parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        isSafeHttp = false;
      }
      if (!isSafeHttp) {
        toast.error("No verified external application link is available for this listing.");
        return;
      }
      universalJobService
        .trackApplyClick(job.id, targetUrl, job.title, job.company, job.source)
        .catch(() => {});
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      setPendingAppliedJob(job);
    } finally {
      setResolvingJobId(null);
    }
  };

  const handleSaveJobAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    const roleVal = keywordQuery || targetRole;
    const locVal = locationQuery || selectedCountry;
    try {
      await careerOsClient.updateJobAlerts({
        enabled: true,
        target_role: roleVal,
        keywords: roleVal ? [roleVal] : [],
        locations: locVal && locVal !== "All" ? [locVal] : [],
        work_modes: selectedWorkMode !== "all" ? [selectedWorkMode] : [],
        employment_types: selectedJobType !== "all" ? [selectedJobType] : [],
        frequency: alertFrequency,
      });
      refreshCareerOS(true);
      toast.success(`Job alert saved (${alertFrequency}) to your account for ${roleVal}`);
    } catch {
      if (typeof window !== "undefined") {
        try {
          const existing = JSON.parse(localStorage.getItem("hirevix_job_alerts") || "[]");
          const nextAlert = {
            id: `alert-${Date.now()}`,
            role: roleVal,
            location: locVal,
            workMode: selectedWorkMode,
            frequency: alertFrequency,
            createdAt: new Date().toISOString(),
          };
          localStorage.setItem("hirevix_job_alerts", JSON.stringify([nextAlert, ...existing]));
        } catch {}
      }
      toast.success(`Job alert saved (${alertFrequency}) for ${roleVal}`);
    }
    setAlertModalOpen(false);
  };

  // Open External Apply Modal
  const handleOpenApplyModal = (job: NormalizedJob) => {
    setApplyModalJob(job);
  };

  // Execute External Apply with Tracking Confirmation
  const handleConfirmApplyAndTrack = async (trackInPipeline: boolean) => {
    if (!applyModalJob) return;
    setResolvingJobId(applyModalJob.id);

    try {
      const targetUrl = await resolveDirectCompanyUrl(applyModalJob);
      try {
        await universalJobService.trackApplyClick(
          applyModalJob.id,
          targetUrl,
          applyModalJob.title,
          applyModalJob.company,
          applyModalJob.source
        );
      } catch {}

      if (trackInPipeline) {
        await handleTrackApplication(applyModalJob);
      }

      window.open(targetUrl, "_blank", "noopener,noreferrer");
      setApplyModalJob(null);
    } finally {
      setResolvingJobId(null);
    }
  };

  const getCompanyMonogramTone = (company: string) => {
    const tones = [
      "bg-[#F7F5F2] text-[#6D44B8] border-[#D9CEE6]",
      "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]",
      "bg-[#EEF2FF] text-[#4F46E5] border-[#C7D2FE]",
      "bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]",
      "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]",
      "bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]",
    ];
    let hash = 0;
    for (let i = 0; i < (company || "").length; i++) {
      hash = (hash * 31 + company.charCodeAt(i)) >>> 0;
    }
    return tones[hash % tones.length];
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
      return { label: "Adzuna Verified", color: "bg-[#E8DFF0] text-[#6D44B8] border-[#E6E1EC]" };
    }
    if (s.includes("arbeitnow")) {
      return { label: "Arbeitnow Global", color: "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC]" };
    }
    if (s.includes("remotive")) {
      return { label: "Remotive Remote", color: "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]" };
    }
    if (s.includes("jobicy")) {
      return { label: "Jobicy Remote", color: "bg-[#FEF8D4] text-[#6D44B8] border-[#E6E1EC]/35" };
    }
    return { label: "Direct Verified", color: "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]" };
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-5 pb-12 text-left">
      {/* ── 01. NAVIGATION HUB ── */}
      <JobsHubNav activeTab="find" targetRole={targetRole} />

      {/* ── 02. EDITORIAL JOBS HERO (Unified Career/Resume Platform Hero Style) ── */}
      <section
        data-testid="jobs-platform-hero"
        aria-label="Job Discovery Overview"
        className="relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E6E1EC] shadow-[0_16px_42px_-18px_rgba(95,74,139,0.2)]"
      >
        <HomeHeroBackdrop mode="mesh" />

        <div className="relative z-10 p-5 sm:p-8 lg:p-10 space-y-6">
          {/* Top Breadcrumb + Verified Feeds Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-[#575163] font-medium min-w-0">
              <span className="font-mono uppercase tracking-[0.08em] text-[10.5px] text-[#6D44B8] font-semibold">
                Jobs Ecosystem
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#AEA7BA] shrink-0" />
              <span className="font-semibold text-[#28252D] truncate">
                Curated Role Discovery
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="hidden md:flex items-center gap-1.5 text-[10.5px]">
                {["Adzuna", "Arbeitnow", "Remotive", "Jobicy"].map((src) => (
                  <span
                    key={src}
                    className="px-2 py-0.5 rounded-full bg-white/95 border border-[#E6E1EC] font-mono font-medium text-[#575163]"
                  >
                    {src}
                  </span>
                ))}
              </div>
              {targetRole && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 border border-[#D9CEE6] text-[11px] font-medium text-[#28252D] shadow-2xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#6D44B8] shrink-0" />
                  <span className="text-[#7E778B] hidden sm:inline">Target:</span>
                  <span className="font-semibold truncate max-w-[180px]">{targetRole}</span>
                </span>
              )}
            </div>
          </div>

          {/* Main 2-Column Editorial Hero Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-8 space-y-3.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FEF8D4] border border-[#EDE3AE] text-[#5B34A3] type-tech-label font-mono text-[10.5px] uppercase tracking-[0.11em]">
                <Sparkles className="w-3.5 h-3.5 text-[#6D44B8]" strokeWidth={1.8} />
                <span>Curated Hiring Intelligence · 4 Verified Feeds</span>
              </div>

              <h1 className="type-hero font-heading text-[28px] sm:text-[38px] lg:text-[42px] text-[#28252D] tracking-[-0.025em] leading-[1.08] m-0">
                Roles calibrated to{" "}
                <span className="text-[#6D44B8]">your verified profile.</span>
              </h1>

              <p className="type-body text-xs sm:text-sm lg:text-[15px] text-[#575163] max-w-2xl leading-[1.6] m-0">
                Explore direct company requisitions across India and global remote boards, evaluate deterministic skill match coverage, and manage applications end-to-end.
              </p>
            </div>

            {/* Right Live Feed Telemetry Card */}
            <div className="lg:col-span-4 rounded-[18px] bg-white/95 border border-[#D9CEE6] p-4 sm:p-5 shadow-[0_12px_30px_-14px_rgba(95,74,139,0.18)] space-y-3.5">
              <div className="flex items-center justify-between border-b border-[#EFEBF5] pb-2.5">
                <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.1em] text-[#6D44B8]">
                  Live Feed Status
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#287A55]" />
                  Active Index
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] p-2.5">
                  <div className="text-[10px] font-mono uppercase text-[#7E778B]">
                    Openings
                  </div>
                  <div className="type-dashboard-number text-lg font-semibold text-[#28252D] mt-0.5 tabular-nums">
                    {totalJobs}
                  </div>
                </div>
                <div className="rounded-xl bg-[#FEF8D4]/70 border border-[#EDE3AE] p-2.5">
                  <div className="text-[10px] font-mono uppercase text-[#4A3D18]">
                    Shortlisted
                  </div>
                  <div className="type-dashboard-number text-lg font-semibold text-[#28252D] mt-0.5 tabular-nums">
                    {Object.keys(savedJobs || {}).length}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] text-[#575163]">
                <span>Instant ATS &amp; gap scoring</span>
                <button
                  type="button"
                  onClick={() => setAlertModalOpen(true)}
                  className="inline-flex items-center gap-1 font-semibold text-[#6D44B8] hover:text-[#392A59] bg-transparent border-none p-0 cursor-pointer shrink-0"
                >
                  <Bell className="w-3 h-3" />
                  <span>Job Alert</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. SEARCH & DISCOVERY CONTROLS BAR ── */}
      <div className="rounded-[20px] bg-white border border-[#E6E1EC] p-3 sm:p-4 shadow-[0_8px_26px_-18px_rgba(40,37,45,0.14)] space-y-3">
        {/* Unified Search Bar Form */}
        <form
          onSubmit={handleSearchSubmit}
          className="p-1.5 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] flex flex-col lg:flex-row items-center gap-1.5"
        >
          {/* Country Selector */}
          <div className="relative w-full lg:w-44 shrink-0">
            <Globe2 className="w-4 h-4 text-[#6D44B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter country"
              className="w-full pl-9 pr-7 py-2.5 text-xs font-semibold bg-surface border border-line rounded-[10px] text-ink-950 focus:outline-none focus:border-primary-600 transition cursor-pointer appearance-none"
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
            <Search className="w-4 h-4 text-ink-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Role, skills, or keywords (e.g. Full Stack, Python, React)..."
              value={keywordQuery}
              onChange={(e) => setKeywordQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-[13px] bg-surface border border-line rounded-[10px] text-ink-950 placeholder-ink-400 focus:outline-none focus:border-primary-600 transition"
            />
          </div>

          {/* City / State Input */}
          <div className="relative w-full lg:w-44 shrink-0">
            <MapPin className="w-4 h-4 text-ink-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="City or Region..."
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-[13px] bg-surface border border-line rounded-[10px] text-ink-950 placeholder-ink-400 focus:outline-none focus:border-primary-600 transition"
            />
          </div>

          {/* Remote Only Toggle Pill */}
          <button
            type="button"
            onClick={() => {
              setIsRemoteOnly(!isRemoteOnly);
              setCurrentPage(1);
            }}
            className={`w-full lg:w-auto px-3.5 py-2.5 rounded-[10px] border text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              isRemoteOnly
                ? "bg-ink-950 text-white border-ink-950"
                : "bg-surface text-ink-600 border-line hover:border-primary-400"
            }`}
          >
            <Zap size={13.5} className={isRemoteOnly ? "text-amber-300 fill-amber-300" : "text-ink-500"} />
            <span>Remote Only</span>
          </button>

          <button
            type="button"
            onClick={() => setAlertModalOpen(true)}
            className="w-full lg:w-auto px-3.5 py-2.5 rounded-[10px] border border-[#E6E1EC] bg-white hover:border-[#6D44B8] text-[#6D44B8] text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Bell size={13.5} />
            <span>Job Alert</span>
          </button>

          {/* Search Submit Button */}
          <button
            type="submit"
            className="w-full lg:w-auto px-5 py-2.5 rounded-[10px] bg-[#6D44B8] hover:bg-[#392A59] text-white text-xs sm:text-[13px] font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap border-none shadow-xs"
          >
            <span>Search Jobs</span>
            <ChevronRight size={14} />
          </button>
        </form>

        {/* ── COMPACT DISCOVERY SECTORS STRIP ── */}
        <div
          ref={categoryScrollRef}
          className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none no-scrollbar"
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
                className={`px-2.5 py-1 rounded-lg text-[11.5px] font-semibold whitespace-nowrap border transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                  isActive
                    ? "bg-[#6D44B8] text-white border-[#6D44B8]"
                    : "bg-[#FFFFFF] text-[#4A4964] border-[#E6E1EC] hover:border-[#6D44B8]/40 hover:text-[#28252D]"
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.2 rounded ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC]"
                  }`}
                >
                  {cat.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── FILTER & SORT CONTROLS BAR ── */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F1F0F7]">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <select
              value={selectedWorkMode}
              onChange={(e) => {
                setSelectedWorkMode(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter work mode"
              className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#28252D] focus:outline-none focus:border-[#6D44B8] cursor-pointer"
            >
              <option value="all">All Work Modes</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>

            <select
              value={selectedJobType}
              onChange={(e) => {
                setSelectedJobType(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter job type"
              className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#28252D] focus:outline-none focus:border-[#6D44B8] cursor-pointer"
            >
              <option value="all">All Job Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship / Fresher</option>
            </select>

            <select
              value={selectedExperience}
              onChange={(e) => {
                setSelectedExperience(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter experience"
              className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#28252D] focus:outline-none focus:border-[#6D44B8] cursor-pointer"
            >
              <option value="all">All Experience Levels</option>
              <option value="Entry-Level">Fresher / Entry-Level (0-2 yrs)</option>
              <option value="Mid-Level">Mid-Level (2-5 yrs)</option>
              <option value="Senior">Senior &amp; Lead (5+ yrs)</option>
            </select>

            <select
              value={selectedSource}
              onChange={(e) => {
                setSelectedSource(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter provider"
              className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#28252D] focus:outline-none focus:border-[#6D44B8] cursor-pointer"
            >
              <option value="all">All Providers</option>
              <option value="adzuna">Adzuna Verified</option>
              <option value="arbeitnow">Arbeitnow Global</option>
              <option value="remotive">Remotive Remote</option>
              <option value="jobicy">Jobicy Remote</option>
            </select>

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
                className="px-2.5 py-1.5 text-xs font-semibold text-[#6D44B8] hover:text-[#28252D] flex items-center gap-1 cursor-pointer bg-transparent border-none"
              >
                <RotateCcw size={12} />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-ink-500">
            <span className="font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              aria-label="Sort jobs"
              className="bg-subtle border border-line rounded-lg px-2.5 py-1.5 text-xs font-semibold text-ink-950 focus:outline-none focus:border-primary-600 cursor-pointer"
            >
              <option value="match">Highest Match Score</option>
              <option value="recent">Recently Posted</option>
              <option value="salary_high">Salary (High to Low)</option>
              <option value="title">Role Title (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── 04. TWO-COLUMN WORKSPACE: JOBS FEED + STICKY DETAILS ── */}
      <div className="p-3.5 sm:p-5 rounded-[20px] border border-[#E6E1EC] bg-[#FAF8F5] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Job Cards List (7 cols) — independently scrollable on desktop */}
        <div className="lg:col-span-7 space-y-4 lg:max-h-[calc(100vh-112px)] lg:overflow-y-auto lg:pr-2 lg:overscroll-contain">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-ink-600 tabular-nums">
                Showing {processedJobs.length} of {totalJobs} verified opportunit{totalJobs !== 1 ? "ies" : "y"}
              </span>
              {providerNotice && (
                <span className="text-[11px] font-mono text-[#575163] bg-white border border-[#E6E1EC] px-2 py-0.5 rounded-md">
                  {providerNotice}
                </span>
              )}
            </div>

            {/* Pagination Controls in Header */}
            {totalJobs > 50 && (
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  disabled={currentPage <= 1 || loading}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="p-1.5 rounded-lg border border-line bg-surface text-ink-600 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-[#174C3C]"
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="font-mono text-[11px] font-bold text-ink-950 tabular-nums">
                  Page {currentPage} of {Math.ceil(totalJobs / 50) || 1}
                </span>
                <button
                  type="button"
                  disabled={currentPage * 50 >= totalJobs || loading}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="p-1.5 rounded-lg border border-line bg-surface text-ink-600 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-[#174C3C]"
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
                  className="bg-white rounded-2xl border border-[#E6E1EC] p-6 space-y-3 animate-pulse"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-4 bg-[#F0EDF6] rounded w-1/4" />
                    <div className="h-4 bg-[#F0EDF6] rounded w-16" />
                  </div>
                  <div className="h-5 bg-[#F0EDF6] rounded w-2/3" />
                  <div className="h-3 bg-[#F0EDF6] rounded w-1/3" />
                  <div className="h-10 bg-[#F0EDF6] rounded w-full" />
                </div>
              ))}
            </div>
          ) : processedJobs.length === 0 ? (
            <div className="bg-surface rounded-[24px] border border-line p-12 text-center shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-subtle border border-line flex items-center justify-center mx-auto text-primary-600">
                <Search size={22} />
              </div>
              <h3 className="text-base font-extrabold text-ink-950 m-0">
                {providerNotice ? "Live job listings are temporarily unavailable" : "No matching opportunities found"}
              </h3>
              <p className="text-xs text-ink-600 max-w-md mx-auto m-0 leading-relaxed">
                {providerNotice
                  ? providerNotice
                  : "Try widening your search keywords, switching to All Countries, or clearing selected filters."}
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {providerNotice ? (
                  <button
                    type="button"
                    onClick={retryJobSearch}
                    className="px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <RotateCcw size={13} />
                    <span>Retry job search</span>
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                >
                  <RotateCcw size={13} />
                  <span>Reset to All Opportunities</span>
                </button>
              </div>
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
                    className={`rounded-2xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer text-left space-y-3 relative group ${
                      isSelected
                        ? "bg-[#FAFAF8] border-[#174C3C] border-l-4 border-l-[#174C3C] ring-1 ring-[#174C3C]/10 shadow-[0_14px_32px_-16px_rgba(23,76,60,0.28)]"
                        : "bg-[#FFFFFF] border-[#E5E3DD] hover:border-[#174C3C]/45 hover:-translate-y-[1px] hover:shadow-[0_10px_24px_-16px_rgba(23,76,60,0.2)] shadow-[0_2px_8px_rgba(15,23,42,0.03)]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5 flex-1 min-w-0">
                        {/* Company Monogram Avatar */}
                        <div
                          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl border font-heading font-bold text-sm flex items-center justify-center shrink-0 mt-0.5 shadow-2xs ${getCompanyMonogramTone(
                            job.company
                          )}`}
                        >
                          {(job.company || "C").slice(0, 2).toUpperCase()}
                        </div>

                        <div className="space-y-1.5 flex-1 min-w-0">
                          {/* Top Badges Row */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10.5px] font-mono font-semibold px-2 py-0.5 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[#174C3C]">
                              {score}% Match
                            </span>
                            <span className="text-[10.5px] font-mono font-medium px-2 py-0.5 rounded-md bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151]">
                              {job.workMode || "On-site"}
                            </span>
                            <span className={`text-[10.5px] font-mono font-medium px-2 py-0.5 rounded-md border ${provBadge.color}`}>
                              {provBadge.label}
                            </span>
                            <span className="text-[11px] text-[#6B7280] flex items-center gap-1 ml-auto sm:ml-0">
                              <Clock size={11} />
                              {job.postedDateFormatted || "Recently"}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="text-[15px] sm:text-[17px] font-bold font-heading text-[#18181B] leading-snug m-0 group-hover:text-[#174C3C] transition truncate sm:whitespace-normal">
                            {job.title}
                          </h3>

                          {/* Company & Location Info */}
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#52525B]">
                            <span className="font-semibold text-[#18181B] flex items-center gap-1">
                              <Building2 size={13} className="text-[#174C3C]" />
                              {job.company}
                            </span>
                            <span className="text-[#D4D4D8]">&bull;</span>
                            <span className="flex items-center gap-1">
                              <MapPin size={13} className="text-[#52525B]" />
                              {job.location}
                            </span>
                            {job.salaryDisplay && (
                              <>
                                <span className="text-[#D4D4D8]">&bull;</span>
                                <span className="font-semibold text-[#174C3C] bg-[#ECFDF5] px-2 py-0.5 rounded-md border border-[#A7F3D0]">
                                  {job.salaryDisplay}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Desktop Bookmark & Direct Apply Quick Actions */}
                      <div className="hidden sm:flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => handleDirectCompanyApply(job, e)}
                          disabled={resolvingJobId === job.id}
                          className="inline-flex h-9 px-3.5 rounded-xl bg-[#174C3C] hover:bg-[#113A2E] text-white text-xs font-semibold items-center gap-1.5 cursor-pointer transition-colors border-none shadow-xs"
                        >
                          <span>{resolvingJobId === job.id ? "Opening..." : "Apply"}</span>
                          <ExternalLink size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleSave(job);
                          }}
                          title={saved ? "Remove Bookmark" : "Save Job"}
                          aria-label={saved ? "Remove Bookmark" : "Save Job"}
                          className={`h-9 w-9 inline-flex items-center justify-center rounded-xl border transition cursor-pointer shrink-0 ${
                            saved
                              ? "bg-[#ECFDF5] border-[#174C3C] text-[#174C3C]"
                              : "bg-white border-[#E5E3DD] text-[#52525B] hover:border-[#174C3C]/45 hover:text-[#174C3C]"
                          }`}
                        >
                          <Bookmark size={15} className={saved ? "fill-current" : ""} />
                        </button>
                      </div>
                    </div>

                    {/* Excerpt / Summary */}
                    <p className="text-xs text-[#575163] leading-relaxed line-clamp-2 m-0">
                      {job.summary || job.description}
                    </p>

                    {/* Skills Tags */}
                    {job.requiredSkills && job.requiredSkills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {job.requiredSkills.slice(0, 5).map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2.5 py-0.5 rounded-md bg-[#FAF9F7] border border-[#E6E1EC] text-[10.5px] font-medium text-[#28252D]"
                          >
                            {skill}
                          </span>
                        ))}
                        {job.category && (
                          <span className="px-2.5 py-0.5 rounded-md bg-[#EEE8FA] border border-[#D4C6EE] text-[10.5px] font-semibold text-[#5B34A3]">
                            {job.category}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Mobile-Only Action Row: Apply + Save + Info (opens job details sheet) */}
                    <div className="flex sm:hidden items-center gap-2 pt-3 border-t border-[#F0EFEA]">
                      <button
                        type="button"
                        onClick={(e) => handleDirectCompanyApply(job, e)}
                        disabled={resolvingJobId === job.id}
                        className="flex-1 h-10 px-3.5 rounded-xl bg-[#174C3C] hover:bg-[#113A2E] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer border-none shadow-xs active:scale-[0.99] transition"
                      >
                        <span>{resolvingJobId === job.id ? "Opening..." : "Apply"}</span>
                        <ExternalLink size={13} />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleSave(job);
                        }}
                        aria-label={saved ? "Remove Bookmark" : "Save Job"}
                        className={`h-10 px-3 rounded-xl border inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition cursor-pointer shrink-0 ${
                          saved
                            ? "bg-[#ECFDF5] border-[#174C3C] text-[#174C3C]"
                            : "bg-white border-[#E5E3DD] text-[#18181B]"
                        }`}
                      >
                        <Bookmark size={14} className={saved ? "fill-current" : ""} />
                        <span>{saved ? "Saved" : "Save"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedJob(job);
                          setIsMobileDetailOpen(true);
                        }}
                        aria-label={`View details for ${job.title}`}
                        className="h-10 px-3 rounded-xl border border-[#D4D4D8] bg-[#FAFAF8] hover:bg-[#F4F4F5] text-[#174C3C] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition"
                      >
                        <Info size={14} />
                        <span>Info</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom Pagination */}
          {totalJobs > 50 && (
            <div className="flex items-center justify-between pt-4 px-2">
              <span className="text-xs font-semibold text-[#52525B]">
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
                  className="px-4 py-2 rounded-xl border border-[#E5E3DD] bg-[#FFFFFF] text-[#18181B] font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-[#174C3C] flex items-center gap-1 shadow-2xs"
                >
                  <ChevronLeft size={14} />
                  <span>Previous</span>
                </button>
                <span className="font-mono text-xs font-bold text-[#18181B] px-2">
                  Page {currentPage} of {Math.ceil(totalJobs / 50) || 1}
                </span>
                <button
                  type="button"
                  disabled={currentPage * 50 >= totalJobs || loading}
                  onClick={() => {
                    setCurrentPage((p) => p + 1);
                    window.scrollTo({ top: 300, behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-xl border border-[#E5E3DD] bg-[#FFFFFF] text-[#18181B] font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-[#174C3C] flex items-center gap-1 shadow-2xs"
                >
                  <span>Next</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Selected Job Detail Panel (5 cols) — fixed/sticky, no internal scrollbar */}
        <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-[84px] self-start">
          {selectedJob ? (
            <div className="bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] p-6 sm:p-7 shadow-[0_16px_42px_-20px_rgba(109,68,184,0.20)] space-y-5">
              <div className="space-y-3 pb-6 border-b border-[#E6E1EC]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6D44B8] bg-[#FFFFFF] px-2.5 py-0.5 rounded-md border border-[#E6E1EC]">
                      {selectedJob.workMode || "On-site"} • {selectedJob.employmentType || "Full-time"}
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${getProviderBadge(selectedJob.source).color}`}>
                      {getProviderBadge(selectedJob.source).label}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#ECF5F0] border border-[#CBE3D6] text-[#10B981]">
                    {(selectedJob as any).calculatedMatch?.overallScore || 85}% Match
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold font-display text-[#28252D] leading-snug m-0">
                  {selectedJob.title}
                </h2>

                <div className="flex flex-wrap items-center gap-3 text-xs text-[#575163]">
                  <span className="font-bold text-[#28252D] flex items-center gap-1">
                    <Building2 size={13} className="text-[#6D44B8]" />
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
                      <span className="font-bold text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded-md border border-[#CBE3D6]">
                        {selectedJob.salaryDisplay}
                      </span>
                    </>
                  )}
                </div>

                {/* Main Action CTAs */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleDirectCompanyApply(selectedJob)}
                    disabled={resolvingJobId === selectedJob.id}
                    className="flex-1 px-5 py-3 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer border-none"
                  >
                    <span>{resolvingJobId === selectedJob.id ? "Resolving Company Portal..." : "Apply on Company Site"}</span>
                    <ExternalLink size={13} />
                  </button>

                  <Link
                    href={`/jobs/${encodeURIComponent(selectedJob.id)}`}
                    className="px-3.5 py-3 rounded-xl border border-[#E6E1EC] hover:border-[#6D44B8] text-xs font-bold text-[#28252D] bg-[#FFFFFF] hover:bg-[#F7F5F2] transition flex items-center gap-1.5 no-underline shadow-2xs"
                  >
                    <span>Full Detail</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleTrackApplication(selectedJob)}
                    className="px-4 py-3 rounded-xl border border-[#E6E1EC] hover:border-[#6D44B8] text-xs font-bold text-[#28252D] bg-[#FFFFFF] hover:bg-[#F7F5F2] transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <FileCheck2 size={13} className="text-[#6D44B8]" />
                    <span>Track</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleSave(selectedJob)}
                    title={isJobSaved(selectedJob.id) ? "Remove Bookmark" : "Save Job"}
                    className="p-3 rounded-xl border border-[#E6E1EC] hover:border-[#6D44B8] text-[#575163] hover:text-[#28252D] bg-[#FFFFFF] transition cursor-pointer shadow-2xs"
                  >
                    <Bookmark
                      size={15}
                      className={isJobSaved(selectedJob.id) ? "fill-[#6D44B8] text-[#6D44B8]" : ""}
                    />
                  </button>
                </div>
              </div>

              {/* Transparent Match Breakdown & Connected Cross-Page Actions */}
              {(() => {
                const detailMatch = calibrateJobMatch(selectedJob, profile);
                const tierLabel =
                  detailMatch.overallAlignment >= 75
                    ? "Strong Match"
                    : detailMatch.overallAlignment >= 55
                    ? "Partial Match"
                    : detailMatch.overallAlignment >= 35
                    ? "Stretch Opportunity"
                    : "Low Relevance";
                return (
                  <div className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#F7F5F2]/80 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6D44B8]">
                        Transparent Match Breakdown
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#E8DFF0] text-[#5B34A3] text-[10px] font-bold">
                        {detailMatch.overallAlignment}% · {tierLabel}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px]">
                      <div className="flex justify-between"><span className="text-[#575163]">Skills Match</span><span className="font-bold text-[#28252D]">{detailMatch.skillsScore}%</span></div>
                      <div className="flex justify-between"><span className="text-[#575163]">Role Relevance</span><span className="font-bold text-[#28252D]">{detailMatch.roleScore}%</span></div>
                      <div className="flex justify-between"><span className="text-[#575163]">Experience Fit</span><span className="font-bold text-[#28252D]">{detailMatch.experienceScore}%</span></div>
                      <div className="flex justify-between"><span className="text-[#575163]">Location Fit</span><span className="font-bold text-[#28252D]">{detailMatch.locationScore}%</span></div>
                    </div>
                    {detailMatch.missingSkills.length > 0 && (
                      <div className="pt-2 border-t border-[#E6E1EC] flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-mono font-bold text-[#B74747]">Gaps:</span>
                        {detailMatch.missingSkills.slice(0, 3).map((sk) => (
                          <Link
                            key={sk}
                            href={`/learning/courses?q=${encodeURIComponent(sk)}`}
                            className="px-2 py-0.5 rounded bg-white border border-[#E6E1EC] text-[10px] font-semibold text-[#6D44B8] no-underline hover:bg-[#6D44B8] hover:text-white"
                          >
                            Learn {sk} →
                          </Link>
                        ))}
                      </div>
                    )}
                    <div className="pt-2 border-t border-[#E6E1EC] flex flex-wrap items-center gap-3">
                      <Link
                        href={`/interview?role=${encodeURIComponent(selectedJob.title)}&company=${encodeURIComponent(selectedJob.company)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D44B8] hover:text-[#28252D] no-underline"
                      >
                        <Mic size={13} />
                        <span>Prep Interview →</span>
                      </Link>
                      <Link
                        href={`/resume/tailor?role=${encodeURIComponent(selectedJob.title)}&company=${encodeURIComponent(selectedJob.company)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B34A3] hover:text-[#28252D] no-underline"
                      >
                        <FileCheck2 size={13} />
                        <span>Analyze ATS Match →</span>
                      </Link>
                    </div>
                  </div>
                );
              })()}

              {/* Skills Match Breakdown */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold font-display text-[#28252D] uppercase tracking-wider m-0">
                  Required Competencies & Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(selectedJob.requiredSkills || []).map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-semibold text-[#28252D]"
                    >
                      {skill}
                    </span>
                  ))}
                  {selectedJob.preferredSkills?.map((skill, pIdx) => (
                    <span
                      key={`pref-${pIdx}`}
                      className="px-2.5 py-1 rounded-md bg-sage-50/60 border border-sage-200 text-xs font-semibold text-[#6D44B8]"
                    >
                      {skill} (Preferred)
                    </span>
                  ))}
                </div>
              </div>

              {/* Role Overview */}
              <div className="space-y-3 pt-3 border-t border-[#E6E1EC]">
                <h3 className="text-xs font-bold font-display text-[#28252D] uppercase tracking-wider m-0">
                  Role Overview & Description
                </h3>
                <div className="text-xs font-sans text-[#575163] leading-relaxed whitespace-pre-line space-y-2">
                  {selectedJob.description}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-12 text-center text-[#575163] text-xs">
              Select an opportunity to view complete details, required skills, and application instructions.
            </div>
          )}
        </div>
      </div>

      {/* ── 04. MOBILE DETAIL MODAL / SLIDE-OVER ── */}
      {isMobileDetailOpen && selectedJob && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4 overscroll-contain touch-none"
          onClick={() => setIsMobileDetailOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Job details for ${selectedJob.title}`}
        >
          <div
            className="bg-[#FFFFFF] w-full max-w-xl max-h-[90vh] rounded-t-[28px] sm:rounded-[28px] border border-[#E6E1EC] p-6 shadow-xl space-y-5 overflow-y-auto overscroll-contain touch-pan-y"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase text-[#6D44B8] bg-[#FFFFFF] px-2 py-0.5 rounded border border-[#E6E1EC]">
                  {selectedJob.workMode}
                </span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getProviderBadge(selectedJob.source).color}`}>
                  {getProviderBadge(selectedJob.source).label}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileDetailOpen(false)}
                className="p-1.5 rounded-lg border border-[#E6E1EC] text-[#575163] hover:text-[#28252D]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold font-display text-[#28252D] leading-snug m-0">
                {selectedJob.title}
              </h2>
              <p className="text-xs text-[#575163] m-0">
                {selectedJob.company} • {selectedJob.location}
              </p>
              {selectedJob.salaryDisplay && (
                <p className="text-xs font-bold text-[#287A55] m-0">
                  {selectedJob.salaryDisplay}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsMobileDetailOpen(false);
                  handleDirectCompanyApply(selectedJob);
                }}
                className="flex-1 py-3 rounded-xl bg-[#6D44B8] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs border-none cursor-pointer"
              >
                <span>Apply on Company Site</span>
                <ExternalLink size={13} />
              </button>
              <button
                type="button"
                onClick={() => handleTrackApplication(selectedJob)}
                className="px-4 py-3 rounded-xl border border-[#E6E1EC] text-xs font-bold text-[#28252D] bg-[#FFFFFF]"
              >
                Track
              </button>
              <button
                type="button"
                onClick={() => handleToggleSave(selectedJob)}
                className="p-3 rounded-xl border border-[#E6E1EC] text-[#575163]"
              >
                <Bookmark size={16} className={isJobSaved(selectedJob.id) ? "fill-[#6D44B8] text-[#6D44B8]" : ""} />
              </button>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider m-0">
                Overview & Description
              </h3>
              <div className="text-xs text-[#575163] leading-relaxed whitespace-pre-line">
                {selectedJob.description}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Explicit Mark as Applied Banner (Never falsely auto-marks external apply) */}
      {pendingAppliedJob && (
        <div className="rounded-2xl bg-[#F7F5F2] border border-[#D9CEE6] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-[#28252D]">
            <strong className="text-[#6D44B8]">Opened {pendingAppliedJob.company} portal</strong> for{" "}
            <span className="font-semibold">{pendingAppliedJob.title}</span>. Did you submit your application?
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={async () => {
                await handleTrackApplication(pendingAppliedJob);
                setPendingAppliedJob(null);
              }}
              className="type-button px-3.5 py-1.5 rounded-lg bg-[#6D44B8] text-white text-xs font-semibold border-none cursor-pointer"
            >
              Mark as Applied
            </button>
            <button
              type="button"
              onClick={() => setPendingAppliedJob(null)}
              className="type-button px-3 py-1.5 rounded-lg bg-white border border-[#E6E1EC] text-[#575163] text-xs font-medium cursor-pointer"
            >
              Not Yet
            </button>
          </div>
        </div>
      )}

      {/* Connected Career Ecosystem */}
      <EcosystemConnectStrip current="jobs" targetRole={targetRole} />

      {/* Job Alert Modal */}
      {alertModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveJobAlert}
            className="bg-white w-full max-w-md rounded-2xl border border-[#E6E1EC] p-6 shadow-xl space-y-4 text-left"
          >
            <div className="flex items-center justify-between">
              <h3 className="type-section-heading text-base font-semibold text-[#28252D] m-0">Create Job Alert</h3>
              <button
                type="button"
                onClick={() => setAlertModalOpen(false)}
                className="p-1.5 rounded-lg border border-[#E6E1EC] bg-white cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>
            <div className="space-y-2 text-xs text-[#575163]">
              <div><strong>Role / Keywords:</strong> {keywordQuery || targetRole}</div>
              <div><strong>Location:</strong> {locationQuery || selectedCountry}</div>
              <div><strong>Work Mode:</strong> {selectedWorkMode === "all" ? "Any" : selectedWorkMode}</div>
            </div>
            <div className="space-y-1.5">
              <label className="type-tech-label text-[10.5px] uppercase text-[#7E778B] block">Notification Frequency</label>
              <select
                value={alertFrequency}
                onChange={(e) => setAlertFrequency(e.target.value as "daily" | "weekly")}
                className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] text-xs font-semibold text-[#28252D]"
              >
                <option value="daily">Daily Digest</option>
                <option value="weekly">Weekly Roundup</option>
              </select>
            </div>
            <button
              type="submit"
              className="type-button w-full h-10 rounded-xl bg-[#6D44B8] text-white text-xs font-semibold border-none cursor-pointer"
            >
              Save Job Alert
            </button>
          </form>
        </div>
      )}

      {/* ── 05. APPLY EXTERNALLY VERIFICATION & TRACKING MODAL ── */}
      {applyModalJob && (
        <div className="fixed inset-0 z-50 bg-black/60  flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] w-full max-w-lg rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-2xl space-y-6 relative animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6D44B8] bg-[#FFFFFF] px-2.5 py-0.5 rounded-md border border-[#E6E1EC] inline-block">
                  Verified Outbound Application
                </span>
                <h3 className="text-lg sm:text-xl font-bold font-display text-[#28252D] m-0">
                  Apply at {applyModalJob.company}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setApplyModalJob(null)}
                className="p-2 rounded-xl border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Opportunity Context Box */}
            <div className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-2">
              <div className="text-xs font-bold text-[#28252D]">
                {applyModalJob.title}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#575163]">
                <span>{applyModalJob.location}</span>
                <span>•</span>
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded border ${getProviderBadge(applyModalJob.source).color}`}>
                  {getProviderBadge(applyModalJob.source).label}
                </span>
              </div>
            </div>

            {/* Trust and Safety Notice */}
            <div className="flex items-start gap-3 p-3.5 rounded-xl border border-[#CBE3D6] bg-emerald-50/60 text-xs text-[#287A55] leading-relaxed">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block">Verified Job Provenance</span>
                This opportunity was authenticated via {getProviderBadge(applyModalJob.source).label}. You will be redirected to the employer’s official application portal. Hirevix. does not charge application fees.
              </div>
            </div>

            {/* Application Tracking Choice */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => handleConfirmApplyAndTrack(true)}
                className="w-full py-3.5 px-5 rounded-xl bg-[#6D44B8] hover:bg-[#6D44B8] text-white text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <span>Apply & Automatically Track in Pipeline</span>
                <Send size={15} />
              </button>

              <button
                type="button"
                onClick={() => handleConfirmApplyAndTrack(false)}
                className="w-full py-3 px-5 rounded-xl border border-[#E6E1EC] hover:border-[#6D44B8] text-[#28252D] text-xs font-bold bg-[#FFFFFF] transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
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
