"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { universalJobService, NormalizedJob } from "@/src/lib/services/universalJobService";
import {
  calibrateJobMatch,
  parseNaturalLanguageJobQuery,
  aggregateMarketDemand,
  MatchBreakdownDetail,
} from "@/src/modules/jobs/services/jobIntelligenceEngine";

// Subcomponents
import { JobWorkspaceHeader } from "./JobWorkspaceHeader";
import { JobSearchBar } from "./JobSearchBar";
import { JobQuickFilterBar, ActiveFilterTag } from "./JobQuickFilterBar";
import { JobFilterSidebar, FilterState } from "./JobFilterSidebar";
import { JobCard } from "./JobCard";
import { JobDetailPanel } from "./JobDetailPanel";
import { JobSkeletonLoader } from "./JobSkeletonLoader";
import { JobEmptyState } from "./JobEmptyState";

// Existing Modals & Feature Views
import { JobMatchExplanationModal } from "./JobMatchExplanationModal";
import { JobCompareModal } from "./JobCompareModal";
import { JobResumeOptimizerModal } from "./JobResumeOptimizerModal";
import { JobApplicationPackModal } from "./JobApplicationPackModal";
import { JobInterviewPrepModal } from "./JobInterviewPrepModal";
import { JobPreferencesModal } from "./JobPreferencesModal";
import { JobApplicationTrackerView } from "./JobApplicationTrackerView";
import { JobMarketDemandSection } from "./JobMarketDemandSection";
import toast from "react-hot-toast";

const INITIAL_FILTERS: FilterState = {
  workModes: [],
  jobTypes: [],
  experienceLevels: [],
  selectedSkills: [],
  locations: [],
  datePosted: "any",
};

export function JobIntelligenceWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const keywordParam = searchParams.get("keyword") || searchParams.get("q") || "";

  const profile = useCareerProfileStore((s) => s.profile);
  const { analysisResult } = useResumeAIStore();
  const { savedJobs, saveJob, removeSavedJob, isJobSaved } = useSavedJobsStore();

  // Root Mode: Jobs Feed vs Application Tracker
  const [rootView, setRootView] = useState<"opportunities" | "tracker">("opportunities");

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState(keywordParam);
  const [selectedLocation, setSelectedLocation] = useState<string>("All Locations");
  const [activeQuickTab, setActiveQuickTab] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"best_match" | "recent" | "salary">("best_match");
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

  // Mobile Controls State
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);

  // Core Jobs Data State
  const [jobs, setJobs] = useState<NormalizedJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [selectedJob, setSelectedJob] = useState<NormalizedJob | null>(null);

  // Pagination / Visible count
  const [visibleCount, setVisibleCount] = useState<number>(10);

  // Comparison State (Max 3)
  const [compareJobIds, setCompareJobIds] = useState<string[]>([]);

  // Modals Open State
  const [isExplainModalOpen, setIsExplainModalOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isResumeOptimizerOpen, setIsResumeOptimizerOpen] = useState(false);
  const [isApplicationPackOpen, setIsApplicationPackOpen] = useState(false);
  const [isInterviewPrepOpen, setIsInterviewPrepOpen] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  // Candidate Context
  const targetRole = profile.targetRole || "Software Engineer";
  const candidateSkills: string[] = useMemo(
    () => (profile.skills && profile.skills.length > 0 ? profile.skills : ["Python", "SQL", "React", "FastAPI"]),
    [profile.skills]
  );

  // ── LOAD JOBS ─────────────────────────────────────────────────────
  useEffect(() => {
    let mounted = true;
    async function loadData() {
      setLoading(true);
      setHasError(false);
      try {
        const query = searchQuery || targetRole || "Software Engineer";
        const locQuery = selectedLocation === "All Locations" ? "India" : selectedLocation;
        let list: NormalizedJob[] = [];

        if (typeof universalJobService?.getRecommendedJobs === "function") {
          const res = await universalJobService.getRecommendedJobs(query, locQuery);
          if (res?.items && res.items.length > 0) {
            list = res.items;
          }
        }

        if (list.length === 0 && typeof universalJobService?.getSampleJobs === "function") {
          list = universalJobService.getSampleJobs();
        }

        if (mounted) {
          setJobs(list);
          if (list.length > 0 && !selectedJob) {
            setSelectedJob(list[0]);
          }
        }
      } catch (err) {
        if (mounted) {
          if (typeof universalJobService?.getSampleJobs === "function") {
            const sample = universalJobService.getSampleJobs();
            setJobs(sample);
            setSelectedJob(sample[0] || null);
          } else {
            setHasError(true);
          }
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadData();
    return () => {
      mounted = false;
    };
  }, [searchQuery, targetRole, selectedLocation]);

  // ── NATURAL LANGUAGE QUERY DETECTION ──────────────────────────────
  const handleSearchSubmit = (queryText: string) => {
    setSearchQuery(queryText);
    const parsed = parseNaturalLanguageJobQuery(queryText);
    if (parsed.location && parsed.location !== "All Locations") {
      setSelectedLocation(parsed.location);
    }
    if (parsed.workMode && parsed.workMode !== "Any Work Mode") {
      setFilters((prev) => ({
        ...prev,
        workModes: [parsed.workMode],
      }));
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedLocation("All Locations");
    setActiveQuickTab("all");
    setFilters(INITIAL_FILTERS);
    toast.success("Filters cleared");
  };

  // ── FILTERED & SORTED OPPORTUNITIES ───────────────────────────────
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
        // Keyword Search
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          const matches =
            job.title.toLowerCase().includes(q) ||
            job.company.toLowerCase().includes(q) ||
            job.location.toLowerCase().includes(q) ||
            (job.requiredSkills || []).some((s) => s.toLowerCase().includes(q));
          if (!matches) return false;
        }

        // Location Search Bar Filter
        if (selectedLocation && selectedLocation !== "All Locations") {
          const locMatch =
            job.location.toLowerCase().includes(selectedLocation.toLowerCase()) ||
            (selectedLocation === "Remote" && job.workMode === "Remote");
          if (!locMatch) return false;
        }

        // Sidebar Location checkboxes
        if (filters.locations.length > 0) {
          const matchesAnyLoc = filters.locations.some((loc) =>
            job.location.toLowerCase().includes(loc.toLowerCase())
          );
          if (!matchesAnyLoc) return false;
        }

        // Work Mode
        if (filters.workModes.length > 0) {
          if (!filters.workModes.includes(job.workMode)) return false;
        }

        // Job Type
        if (filters.jobTypes.length > 0) {
          if (!filters.jobTypes.includes(job.employmentType)) return false;
        }

        // Experience Level
        if (filters.experienceLevels.length > 0) {
          const expNorm = (job.experienceLevel || "").toLowerCase();
          const matchesExp = filters.experienceLevels.some((exp) => {
            const el = exp.toLowerCase();
            if (el.includes("entry") && (expNorm.includes("entry") || expNorm.includes("0-2") || expNorm.includes("fresher"))) return true;
            if (el.includes("associate") && (expNorm.includes("associate") || expNorm.includes("junior") || expNorm.includes("0-2"))) return true;
            if (el.includes("mid") && (expNorm.includes("mid") || expNorm.includes("2-5") || expNorm.includes("3-5"))) return true;
            if (el.includes("senior") && (expNorm.includes("senior") || expNorm.includes("5+"))) return true;
            if (el.includes("lead") && (expNorm.includes("lead") || expNorm.includes("principal"))) return true;
            return false;
          });
          if (!matchesExp) return false;
        }

        // Skills Multi-Select
        if (filters.selectedSkills.length > 0) {
          const jobSkills = (job.requiredSkills || []).map((s) => s.toLowerCase());
          const hasSelectedSkill = filters.selectedSkills.some((sk) =>
            jobSkills.includes(sk.toLowerCase())
          );
          if (!hasSelectedSkill) return false;
        }

        // Quick Tabs Filter
        if (activeQuickTab === "high_match" && job.calculatedMatch.overallAlignment < 80) {
          return false;
        }
        if (activeQuickTab === "remote" && job.workMode !== "Remote") {
          return false;
        }
        if (activeQuickTab === "full_time" && job.employmentType !== "Full-time") {
          return false;
        }
        if (activeQuickTab === "internship" && job.employmentType !== "Internship") {
          return false;
        }
        if (activeQuickTab === "fresher") {
          const exp = (job.experienceLevel || "").toLowerCase();
          if (!exp.includes("fresher") && !exp.includes("0-1") && !exp.includes("0-2") && !exp.includes("entry")) {
            return false;
          }
        }
        if (activeQuickTab === "mid") {
          const exp = (job.experienceLevel || "").toLowerCase();
          if (!exp.includes("mid") && !exp.includes("2-5") && !exp.includes("1-3")) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "recent" || activeQuickTab === "recently_posted") {
          return 0; // Natural provider order
        }
        if (sortBy === "salary") {
          const salA = parseFloat((a.salaryDisplay || "").replace(/[^0-9.]/g, "")) || 0;
          const salB = parseFloat((b.salaryDisplay || "").replace(/[^0-9.]/g, "")) || 0;
          return salB - salA;
        }
        // Default: Best Profile Match
        return b.calculatedMatch.overallAlignment - a.calculatedMatch.overallAlignment;
      });
  }, [
    jobs,
    searchQuery,
    selectedLocation,
    filters,
    activeQuickTab,
    sortBy,
    profile,
    analysisResult,
  ]);

  // Derived counts
  const highMatchCount = useMemo(() => {
    return jobs.filter(
      (j) => calibrateJobMatch(j, profile, analysisResult).overallAlignment >= 80
    ).length;
  }, [jobs, profile, analysisResult]);

  // Active filter tags for removal chips
  const activeFilterTags: ActiveFilterTag[] = useMemo(() => {
    const tags: ActiveFilterTag[] = [];

    filters.workModes.forEach((wm) => {
      tags.push({
        id: `wm-${wm}`,
        label: wm,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            workModes: prev.workModes.filter((x) => x !== wm),
          })),
      });
    });

    filters.locations.forEach((loc) => {
      tags.push({
        id: `loc-${loc}`,
        label: loc,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            locations: prev.locations.filter((x) => x !== loc),
          })),
      });
    });

    filters.jobTypes.forEach((jt) => {
      tags.push({
        id: `jt-${jt}`,
        label: jt,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            jobTypes: prev.jobTypes.filter((x) => x !== jt),
          })),
      });
    });

    filters.experienceLevels.forEach((exp) => {
      tags.push({
        id: `exp-${exp}`,
        label: exp,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            experienceLevels: prev.experienceLevels.filter((x) => x !== exp),
          })),
      });
    });

    filters.selectedSkills.forEach((sk) => {
      tags.push({
        id: `sk-${sk}`,
        label: sk,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            selectedSkills: prev.selectedSkills.filter((x) => x !== sk),
          })),
      });
    });

    if (filters.datePosted && filters.datePosted !== "any") {
      tags.push({
        id: "datePosted",
        label: `Posted: ${filters.datePosted}`,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            datePosted: "any",
          })),
      });
    }

    if (selectedLocation && selectedLocation !== "All Locations") {
      tags.push({
        id: "locSelect",
        label: selectedLocation,
        onRemove: () => setSelectedLocation("All Locations"),
      });
    }

    return tags;
  }, [filters, selectedLocation]);

  // Selected Job Match Breakdown
  const selectedJobMatch: MatchBreakdownDetail | null = useMemo(() => {
    if (!selectedJob) return null;
    return calibrateJobMatch(selectedJob, profile, analysisResult);
  }, [selectedJob, profile, analysisResult]);

  // Similar jobs for selected role
  const similarJobs = useMemo(() => {
    if (!selectedJob) return [];
    return processedJobs
      .filter((j) => j.id !== selectedJob.id)
      .slice(0, 3);
  }, [selectedJob, processedJobs]);

  // Market Demand Analytics
  const marketIntelligence = useMemo(() => {
    return aggregateMarketDemand(
      jobs,
      candidateSkills,
      targetRole,
      selectedLocation === "All Locations" ? "India / Remote" : selectedLocation
    );
  }, [jobs, candidateSkills, targetRole, selectedLocation]);

  // Save / Bookmark Toggle
  const handleToggleSaveJob = (job: NormalizedJob, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const isSaved = isJobSaved(job.id);
    if (isSaved) {
      removeSavedJob(job.id);
      toast("Removed from saved opportunities");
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
        companyLogo: job.companyLogo,
        postedDateFormatted: job.postedDateFormatted,
        matchScore: calibrateJobMatch(job, profile, analysisResult).overallAlignment,
        matchedSkills: job.requiredSkills?.slice(0, 3) || [],
      });
      toast.success(`Saved "${job.title}" to pipeline`);
    }
  };

  // Direct Apply Handler
  const handleApplyClick = (job: NormalizedJob, e?: React.MouseEvent) => {
    e?.stopPropagation();
    saveJob({
      id: job.id,
      title: job.title,
      company: job.company,
      location: job.location,
      workMode: job.workMode,
      salaryDisplay: job.salaryDisplay,
      source: job.source,
      applicationUrl: job.applicationUrl,
      companyLogo: job.companyLogo,
      postedDateFormatted: job.postedDateFormatted,
      matchScore: calibrateJobMatch(job, profile, analysisResult).overallAlignment,
      status: "Applied",
    });
    toast.success("Application link opened & tracked in Applications");
    window.open(job.applyUrl || job.applicationUrl, "_blank", "noopener,noreferrer");
  };

  // Toggle Compare
  const handleToggleCompare = (jobId: string) => {
    setCompareJobIds((prev) => {
      if (prev.includes(jobId)) {
        return prev.filter((id) => id !== jobId);
      }
      if (prev.length >= 3) {
        toast.error("You can compare up to 3 roles simultaneously.");
        return prev;
      }
      toast.success("Added to comparison matrix");
      return [...prev, jobId];
    });
  };

  const compareJobsList = useMemo(() => {
    return jobs.filter((j) => compareJobIds.includes(j.id));
  }, [jobs, compareJobIds]);

  return (
    <div className="bg-[#FFFFFF] text-[#0B1535] min-h-screen pb-24 selection:bg-[#F5F7FC] selection:text-[#120D2B] flex flex-col font-sans">
      <GlobalNavbar />

      <main id="main-content" className="flex-1 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-6 space-y-6">
        {/* ── 1. COMPACT PROFESSIONAL HEADER ── */}
        <JobWorkspaceHeader
          totalJobsCount={jobs.length}
          stronglyAlignedCount={highMatchCount}
          targetRole={targetRole}
          preferredLocations={profile.detailedPreferences?.locations || ["Chennai", "Bengaluru", "Remote"]}
          candidateExperience={profile.careerLevel || "0-2 years"}
          rootView={rootView}
          onSelectView={setRootView}
          savedJobsCount={Object.keys(savedJobs).length}
          compareCount={compareJobIds.length}
          onOpenCompare={() => setIsCompareModalOpen(true)}
          onSearchSubmit={(q) => {
            setSearchQuery(q);
            handleSearchSubmit(q);
          }}
          onCategorySelect={(cat) => {
            setSearchQuery(cat);
            handleSearchSubmit(cat);
          }}
        />

        {rootView === "opportunities" ? (
          <>
            {/* ── 2. PRIMARY SMART SEARCH BAR ── */}
            <JobSearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedLocation={selectedLocation}
              onLocationChange={setSelectedLocation}
              onSubmitSearch={() => handleSearchSubmit(searchQuery)}
              isLoading={loading}
            />

            {/* ── 3. QUICK FILTER BAR & SORTING ── */}
            <JobQuickFilterBar
              activeTab={activeQuickTab}
              onTabChange={setActiveQuickTab}
              activeFilters={activeFilterTags}
              onClearAll={handleResetFilters}
              totalJobs={processedJobs.length}
              highMatchCount={highMatchCount}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onOpenMobileFilters={() => setIsMobileFiltersOpen(true)}
              activeFilterCount={activeFilterTags.length}
            />

            {/* ── 4. MAIN 3-COLUMN JOB DISCOVERY WORKSPACE ── */}
            <div className="flex flex-col lg:flex-row items-start gap-6 pt-2">
              {/* LEFT: Filter Sidebar (240px - 260px) */}
              <JobFilterSidebar
                filters={filters}
                onFilterChange={setFilters}
                onReset={handleResetFilters}
                totalJobsCount={processedJobs.length}
                isOpenMobile={isMobileFiltersOpen}
                onCloseMobile={() => setIsMobileFiltersOpen(false)}
              />

              {/* CENTER: Job Results Feed (Flexible) */}
              <div
                className={`flex-1 min-w-0 space-y-4 ${
                  isMobileDetailOpen ? "hidden lg:block" : "block"
                }`}
              >
                {/* Result Status Counter */}
                <div className="flex items-center justify-between text-xs text-[#6B6585] px-1">
                  <div className="flex items-center gap-1.5 font-medium">
                    <span className="font-bold text-[#1B1535]">
                      {processedJobs.length}
                    </span>
                    <span>opportunities matching criteria</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#6B6585] hidden sm:inline">
                    CALIBRATED PROFILE RANKING
                  </span>
                </div>

                {/* Job Cards List / Loading / Error / Empty States */}
                {loading ? (
                  <JobSkeletonLoader />
                ) : hasError ? (
                  <div className="p-12 text-center bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] space-y-3">
                    <h3 className="text-base font-bold text-[#1B1535]">We couldn&apos;t load jobs</h3>
                    <p className="text-xs text-[#6B6585] max-w-sm mx-auto">
                      Your job results couldn&apos;t be loaded right now. Please try again.
                    </p>
                    <button
                      onClick={() => handleSearchSubmit(searchQuery)}
                      className="px-4 py-2 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] text-xs font-bold transition cursor-pointer"
                    >
                      Try Again
                    </button>
                  </div>
                ) : processedJobs.length === 0 ? (
                  <JobEmptyState
                    searchQuery={searchQuery}
                    onClearFilters={handleResetFilters}
                    onModifySearch={() => {
                      setSearchQuery("");
                      setSelectedLocation("All Locations");
                    }}
                  />
                ) : (
                  <div className="space-y-3">
                    {processedJobs.slice(0, visibleCount).map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        isSelected={selectedJob?.id === job.id}
                        isSaved={isJobSaved(job.id)}
                        onSelect={() => {
                          setSelectedJob(job);
                          setIsMobileDetailOpen(true);
                        }}
                        onToggleSave={(e) => handleToggleSaveJob(job, e)}
                        onExplainMatch={(e) => {
                          e.stopPropagation();
                          setSelectedJob(job);
                          setIsExplainModalOpen(true);
                        }}
                        onApplyClick={(e) => handleApplyClick(job, e)}
                      />
                    ))}

                    {/* Pagination / Load More */}
                    {processedJobs.length > visibleCount && (
                      <div className="pt-4 text-center">
                        <button
                          onClick={() => setVisibleCount((prev) => prev + 10)}
                          className="px-6 py-2.5 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] hover:bg-[#EEE9E0] text-xs font-bold text-[#1B1535] transition shadow-2xs cursor-pointer"
                        >
                          Load More Opportunities ({processedJobs.length - visibleCount} remaining)
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* RIGHT: Selected Job Details Panel (420px, Sticky on desktop) */}
              <div
                className={`w-full lg:w-[440px] shrink-0 lg:sticky lg:top-20 space-y-4 ${
                  isMobileDetailOpen ? "block" : "hidden lg:block"
                }`}
              >
                <JobDetailPanel
                  job={selectedJob}
                  matchDetail={selectedJobMatch}
                  isSaved={selectedJob ? isJobSaved(selectedJob.id) : false}
                  onToggleSave={() => selectedJob && handleToggleSaveJob(selectedJob)}
                  onApply={() => selectedJob && handleApplyClick(selectedJob)}
                  onOptimizeResume={() => setIsResumeOptimizerOpen(true)}
                  onPrepareInterview={() => {
                    if (selectedJob) {
                      router.push(
                        `/interview?jobId=${selectedJob.id}&role=${encodeURIComponent(
                          selectedJob.title
                        )}&company=${encodeURIComponent(selectedJob.company)}`
                      );
                    }
                  }}
                  onExplainMatch={() => setIsExplainModalOpen(true)}
                  onBackMobile={() => setIsMobileDetailOpen(false)}
                  similarJobs={similarJobs}
                  onSelectSimilarJob={(simJob) => {
                    setSelectedJob(simJob);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
              </div>
            </div>

            {/* ── 5. MARKET DEMAND INTELLIGENCE SECTION ── */}
            <div className="pt-8">
              <JobMarketDemandSection
                marketIntel={marketIntelligence}
                onAddSkillToCareerPath={(skill) => {
                  toast.success(`"${skill}" synchronized with your Career Path`);
                }}
              />
            </div>
          </>
        ) : (
          /* ── 6. APPLICATION TRACKER & PIPELINE VIEW ── */
          <JobApplicationTrackerView />
        )}
      </main>

      {/* ── 7. INTEGRATED WORKSPACE MODALS ── */}
      <JobMatchExplanationModal
        isOpen={isExplainModalOpen}
        onClose={() => setIsExplainModalOpen(false)}
        job={selectedJob}
        matchDetail={selectedJobMatch}
        onAddToCareerPath={(skill) => {
          toast.success(`"${skill}" added to Career Path`);
        }}
      />

      <JobCompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        jobs={compareJobsList}
        profile={profile}
        onSelectJob={(j) => setSelectedJob(j)}
        onRemoveJob={(id) => setCompareJobIds((prev) => prev.filter((i) => i !== id))}
      />

      <JobResumeOptimizerModal
        isOpen={isResumeOptimizerOpen}
        onClose={() => setIsResumeOptimizerOpen(false)}
        job={selectedJob}
        profile={profile}
      />

      <JobApplicationPackModal
        isOpen={isApplicationPackOpen}
        onClose={() => setIsApplicationPackOpen(false)}
        job={selectedJob}
        profile={profile}
      />

      <JobInterviewPrepModal
        isOpen={isInterviewPrepOpen}
        onClose={() => setIsInterviewPrepOpen(false)}
        job={selectedJob}
        profile={profile}
      />

      <JobPreferencesModal
        isOpen={isPreferencesOpen}
        onClose={() => setIsPreferencesOpen(false)}
        profile={profile}
        onSavePreferences={(prefs) => {
          if (prefs.locations && prefs.locations.length > 0) {
            setSelectedLocation(prefs.locations[0]);
          }
          if (prefs.workModes && prefs.workModes.length > 0) {
            setFilters((prev) => ({ ...prev, workModes: prefs.workModes }));
          }
          toast.success("Job preferences updated");
        }}
      />

      <GlobalFooter />
    </div>
  );
}
