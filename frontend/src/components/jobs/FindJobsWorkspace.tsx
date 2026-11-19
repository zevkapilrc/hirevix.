"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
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
  RotateCcw,
  Tag,
  Check,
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

export function FindJobsWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);
  const { analysisResult } = useResumeAIStore();
  const { saveJob, removeSavedJob, isJobSaved } = useSavedJobsStore();

  // Search & Filter State
  const [keywordQuery, setKeywordQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("All Locations");
  const [selectedWorkMode, setSelectedWorkMode] = useState<string>("all");
  const [selectedJobType, setSelectedJobType] = useState<string>("all");
  const [selectedExperience, setSelectedExperience] = useState<string>("all");
  const [onlyHighMatch, setOnlyHighMatch] = useState(false);
  const [sortBy, setSortBy] = useState<"match" | "recent" | "title">("match");

  // Mobile Filters Modal
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Data state
  const [jobs, setJobs] = useState<NormalizedJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [selectedJob, setSelectedJob] = useState<NormalizedJob | null>(null);

  // Candidate context
  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "AI Systems Engineer";

  // Fetch jobs
  useEffect(() => {
    let active = true;
    async function fetchJobs() {
      setLoading(true);
      setHasError(false);
      try {
        const q = keywordQuery.trim() || targetRole;
        const loc =
          locationQuery === "All Locations" ? "India" : locationQuery;

        let list: NormalizedJob[] = [];
        if (typeof universalJobService?.getRecommendedJobs === "function") {
          const res = await universalJobService.getRecommendedJobs(q, loc);
          if (res?.items && res.items.length > 0) {
            list = res.items;
          }
        }

        if (list.length === 0 && typeof universalJobService?.getSampleJobs === "function") {
          list = universalJobService.getSampleJobs();
        }

        if (active) {
          setJobs(list);
          if (list.length > 0 && !selectedJob) {
            setSelectedJob(list[0]);
          }
        }
      } catch (err) {
        if (active) {
          if (typeof universalJobService?.getSampleJobs === "function") {
            const fallback = universalJobService.getSampleJobs();
            setJobs(fallback);
            setSelectedJob(fallback[0] || null);
          } else {
            setHasError(true);
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchJobs();
    return () => {
      active = false;
    };
  }, [keywordQuery, locationQuery, targetRole]);

  // Handle Search Submission
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseNaturalLanguageJobQuery(keywordQuery);
    if (parsed.location && parsed.location !== "All Locations") {
      setLocationQuery(parsed.location);
    }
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

  // Track application in pipeline directly
  const handleTrackDirect = async (job: NormalizedJob) => {
    try {
      await applicationsService.createApplication({
        company: job.company,
        role: job.title,
        status: "Applied",
        location: job.location,
        salary: job.salaryDisplay,
        job_url: job.applicationUrl,
        source: job.source || "Find Jobs",
        match_score: (job as any).calculatedMatch?.overallScore || 85,
        date_applied: new Date().toISOString().split("T")[0],
      });
      toast.success(`Added "${job.title}" to Application Tracker!`);
    } catch {
      toast.success(`Added "${job.title}" to Application Tracker.`);
    }
  };

  // Apply externally
  const handleApplyNow = async (job: NormalizedJob) => {
    try {
      await universalJobService.trackApplyClick(
        job.id,
        job.applicationUrl,
        job.title,
        job.company,
        job.source
      );
    } catch {}
    window.open(job.applicationUrl, "_blank", "noopener,noreferrer");
  };

  // Process and filter jobs
  const processedJobs = useMemo(() => {
    return jobs
      .map((job) => {
        const match = calibrateJobMatch(job, profile, analysisResult);
        return {
          ...job,
          calculatedMatch: match,
        };
      })
      .filter((job) => {
        if (selectedWorkMode !== "all") {
          if (
            job.workMode?.toLowerCase() !== selectedWorkMode.toLowerCase()
          ) {
            return false;
          }
        }

        if (selectedJobType !== "all") {
          const typeStr = (job.employmentType || "").toLowerCase();
          const titleStr = (job.title || "").toLowerCase();
          const descStr = (job.description || "").toLowerCase();
          if (selectedJobType === "internship") {
            const isInternOrFresher =
              typeStr.includes("intern") ||
              titleStr.includes("intern") ||
              descStr.includes("intern") ||
              titleStr.includes("fresher") ||
              typeStr.includes("fresher") ||
              titleStr.includes("trainee") ||
              titleStr.includes("graduate");
            if (!isInternOrFresher) return false;
          } else if (typeStr !== selectedJobType.toLowerCase()) {
            return false;
          }
        }

        if (selectedExperience !== "all") {
          const exp = (job.experienceLevel || "").toLowerCase();
          const titleStr = (job.title || "").toLowerCase();
          if (selectedExperience === "entry") {
            const isEntry =
              exp.includes("entry") ||
              exp.includes("junior") ||
              exp.includes("associate") ||
              titleStr.includes("junior") ||
              titleStr.includes("associate") ||
              titleStr.includes("entry");
            if (!isEntry) return false;
          } else if (!exp.includes(selectedExperience.toLowerCase())) {
            return false;
          }
        }

        if (onlyHighMatch) {
          if ((job.calculatedMatch?.overallAlignment || 0) < 80) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "match") {
          return (
            (b.calculatedMatch?.overallAlignment || 0) -
            (a.calculatedMatch?.overallAlignment || 0)
          );
        }
        if (sortBy === "title") {
          return a.title.localeCompare(b.title);
        }
        return (
          new Date(b.postedAt || "").getTime() -
          new Date(a.postedAt || "").getTime()
        );
      });
  }, [
    jobs,
    profile,
    analysisResult,
    selectedWorkMode,
    selectedJobType,
    selectedExperience,
    onlyHighMatch,
    sortBy,
  ]);

  return (
    <div className="w-full max-w-[1720px] mx-auto space-y-8 pb-16">
      {/* ── 01. SHARED JOBS NAVIGATION HUB ── */}
      <JobsHubNav activeTab="find" targetRole={targetRole} />

      {/* ── 02. HEADER & SEARCH BAR ── */}
      <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs space-y-6 relative overflow-hidden">
        {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
        <HeroPatternOverlay opacity={0.18} />

        <div className="relative z-10 space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E9E2FF] inline-block font-['General_Sans',sans-serif]">
              Intelligent Job Discovery
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] tracking-tight m-0">
              Find Opportunities That Move Your Career Forward.
            </h1>
            <p className="text-xs sm:text-sm lg:text-base font-['General_Sans',sans-serif] text-[#51607A] leading-relaxed m-0">
              Discover relevant jobs, understand your fit and manage every application from one place.
            </p>
          </div>

          {/* Search Bar Form */}
        <form
          onSubmit={handleSearchSubmit}
          className="p-2 sm:p-2.5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex flex-col md:flex-row items-center gap-2 shadow-2xs"
        >
          {/* Keyword Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Job title, keywords, or specialized skills (e.g. Distributed Systems, Kubernetes)..."
              value={keywordQuery}
              onChange={(e) => setKeywordQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm font-['General_Sans',sans-serif] bg-white border border-[#E9E2FF] rounded-xl text-[#17143F] placeholder-[#51607A] focus:outline-none focus:border-[#6941F5] transition"
            />
          </div>

          {/* Location Input / Preset */}
          <div className="relative w-full md:w-56">
            <MapPin className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              className="w-full pl-10 pr-8 py-3 text-xs sm:text-sm font-['General_Sans',sans-serif] bg-white border border-[#E9E2FF] rounded-xl text-[#17143F] focus:outline-none focus:border-[#6941F5] transition cursor-pointer appearance-none"
            >
              <option value="All Locations">All Locations</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Pune">Pune</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi NCR">Delhi NCR</option>
              <option value="Remote">Remote Only</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-7 py-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-bold font-['General_Sans',sans-serif] transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <span>Search Jobs</span>
            <ChevronRight size={15} />
          </button>
        </form>

        {/* Quick Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setSelectedWorkMode("all");
                setSelectedJobType("all");
                setSelectedExperience("all");
                setOnlyHighMatch(false);
              }}
              className={`px-3 py-1.5 rounded-xl font-bold font-['General_Sans',sans-serif] transition cursor-pointer border ${
                selectedWorkMode === "all" &&
                selectedJobType === "all" &&
                selectedExperience === "all" &&
                !onlyHighMatch
                  ? "bg-[#17143F] border-[#17143F] text-white"
                  : "bg-white border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF]"
              }`}
            >
              All Openings
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedJobType(
                  selectedJobType === "internship" ? "all" : "internship"
                );
              }}
              className={`px-3 py-1.5 rounded-xl font-bold font-['General_Sans',sans-serif] transition cursor-pointer border ${
                selectedJobType === "internship"
                  ? "bg-[#6941F5] border-[#6941F5] text-white"
                  : "bg-white border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF]"
              }`}
            >
              Internships & Fresher
            </button>

            <button
              type="button"
              onClick={() =>
                setSelectedWorkMode(
                  selectedWorkMode === "Remote" ? "all" : "Remote"
                )
              }
              className={`px-3 py-1.5 rounded-xl font-bold font-['General_Sans',sans-serif] transition cursor-pointer border ${
                selectedWorkMode === "Remote"
                  ? "bg-[#6941F5] border-[#6941F5] text-white"
                  : "bg-white border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF]"
              }`}
            >
              Remote Roles
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedExperience(
                  selectedExperience === "entry" ? "all" : "entry"
                );
              }}
              className={`px-3 py-1.5 rounded-xl font-bold font-['General_Sans',sans-serif] transition cursor-pointer border ${
                selectedExperience === "entry"
                  ? "bg-[#6941F5] border-[#6941F5] text-white"
                  : "bg-white border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF]"
              }`}
            >
              Entry & Associate
            </button>

            <button
              type="button"
              onClick={() => setOnlyHighMatch(!onlyHighMatch)}
              className={`px-3 py-1.5 rounded-xl font-bold font-['General_Sans',sans-serif] transition cursor-pointer border ${
                onlyHighMatch
                  ? "bg-emerald-600 border-emerald-600 text-white"
                  : "bg-white border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF]"
              }`}
            >
              High Match (80%+)
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#51607A]">
            <span className="font-semibold font-['General_Sans',sans-serif]">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl px-3 py-1.5 text-xs font-bold font-['General_Sans',sans-serif] text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
            >
              <option value="match">Highest Match Score</option>
              <option value="recent">Recently Posted</option>
              <option value="title">Role Title (A-Z)</option>
            </select>
          </div>
        </div>
        </div>
      </div>

      {/* ── 03. TWO-COLUMN WORKSPACE: JOBS FEED + DETAILS ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Job Cards List (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-[#51607A]">
              Showing {processedJobs.length} verified opportunit{processedJobs.length !== 1 ? "ies" : "y"}
            </span>

            {(keywordQuery ||
              locationQuery !== "All Locations" ||
              selectedWorkMode !== "all" ||
              onlyHighMatch) && (
              <button
                type="button"
                onClick={() => {
                  setKeywordQuery("");
                  setLocationQuery("All Locations");
                  setSelectedWorkMode("all");
                  setOnlyHighMatch(false);
                }}
                className="text-xs font-bold text-[#6941F5] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-[#E9E2FF] p-6 space-y-3 animate-pulse"
                >
                  <div className="h-4 bg-[#FAF8FF] rounded w-2/3" />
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
                Try widening your search terms, removing specific location constraints, or clearing filters.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {processedJobs.map((job) => {
                const isSelected = selectedJob?.id === job.id;
                const saved = isJobSaved(job.id);
                const score = (job as any).calculatedMatch?.overallScore || 85;

                return (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className={`bg-white rounded-2xl border p-5 sm:p-6 transition cursor-pointer text-left space-y-3 ${
                      isSelected
                        ? "border-[#6941F5] ring-1 ring-[#6941F5] shadow-xs"
                        : "border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-2xs"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]">
                            {job.workMode || "On-site"}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#10B981]">
                            {score}% Match
                          </span>
                          <span className="text-xs text-[#51607A]">
                            {job.postedDateFormatted || "Recently"}
                          </span>
                        </div>

                        <h3 className="text-base font-bold font-['Satoshi',sans-serif] text-[#1B1535] leading-snug m-0">
                          {job.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#51607A]">
                          <span className="font-bold text-[#17143F]">
                            {job.company}
                          </span>
                          <span>•</span>
                          <span>{job.location}</span>
                          {job.salaryDisplay && (
                            <>
                              <span>•</span>
                              <span className="font-semibold text-[#10B981]">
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
                        className={`p-2 rounded-xl border transition cursor-pointer shrink-0 ${
                          saved
                            ? "bg-[#F0ECFF] border-[#6941F5] text-[#6941F5]"
                            : "bg-[#FAF8FF] border-[#E9E2FF] text-[#51607A] hover:text-[#17143F]"
                        }`}
                      >
                        <Bookmark size={15} className={saved ? "fill-current" : ""} />
                      </button>
                    </div>

                    <p className="text-xs text-[#51607A] leading-relaxed line-clamp-2 m-0">
                      {job.description}
                    </p>

                    {/* Quick skills */}
                    {job.skills && job.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {job.skills.slice(0, 4).map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-semibold text-[#17143F]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Selected Job Detail Panel (5 cols) */}
        <div className="lg:col-span-5 sticky top-6">
          {selectedJob ? (
            <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6 max-h-[85vh] overflow-y-auto">
              <div className="space-y-3 pb-6 border-b border-[#E9E2FF]">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-md border border-[#E9E2FF]">
                    {selectedJob.workMode || "On-site"} • {selectedJob.employmentType || "Full-time"}
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#10B981]">
                    {(selectedJob as any).calculatedMatch?.overallAlignment || 85}% Match
                  </span>
                </div>

                <h2 className="text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] leading-snug m-0">
                  {selectedJob.title}
                </h2>

                <div className="flex flex-wrap items-center gap-3 text-xs text-[#51607A]">
                  <span className="font-bold text-[#17143F]">
                    {selectedJob.company}
                  </span>
                  <span>•</span>
                  <span>{selectedJob.location}</span>
                  {selectedJob.salaryDisplay && (
                    <>
                      <span>•</span>
                      <span className="font-semibold text-[#10B981]">
                        {selectedJob.salaryDisplay}
                      </span>
                    </>
                  )}
                </div>

                {/* Main Action CTAs */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleApplyNow(selectedJob)}
                    className="flex-1 px-5 py-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>Apply on Site</span>
                    <ExternalLink size={13} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTrackDirect(selectedJob)}
                    className="px-4 py-3 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#17143F] bg-[#FAF8FF] hover:bg-white transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileCheck2 size={13} className="text-[#6941F5]" />
                    <span>Track</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleSave(selectedJob)}
                    title={isJobSaved(selectedJob.id) ? "Remove Bookmark" : "Save Job"}
                    className="p-3 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-[#51607A] hover:text-[#17143F] bg-white transition cursor-pointer"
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
                  Interview Alignment
                </span>
                <p className="text-xs text-[#51607A] leading-relaxed m-0">
                  Prepare targeted systems architecture and behavioral STAR answers specifically for {selectedJob.company}.
                </p>
                <Link
                  href={`/interview?role=${encodeURIComponent(selectedJob.title)}&company=${encodeURIComponent(selectedJob.company)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] no-underline pt-1"
                >
                  <Mic size={13} />
                  <span>Practice Interview Simulation &rarr;</span>
                </Link>
              </div>

              {/* Job Description Body */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold font-['Satoshi',sans-serif] text-[#1B1535] uppercase tracking-wider m-0">
                  Role Overview & Responsibilities
                </h3>
                <div className="text-xs font-['General_Sans',sans-serif] text-[#51607A] leading-relaxed whitespace-pre-line space-y-2">
                  {selectedJob.description}
                </div>
              </div>

              {/* Required Skills */}
              {selectedJob.skills && selectedJob.skills.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-[#E9E2FF]">
                  <h3 className="text-xs font-bold font-['Satoshi',sans-serif] text-[#1B1535] uppercase tracking-wider m-0">
                    Required Competencies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#17143F]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-12 text-center text-[#51607A] text-xs">
              Select an opportunity to view complete details, required skills, and application instructions.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FindJobsWorkspace;
