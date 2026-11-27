"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Bookmark,
  Search,
  Trash2,
  ExternalLink,
  Building2,
  MapPin,
  DollarSign,
  Clock,
  ArrowRight,
  Briefcase,
  AlertCircle,
  CheckCircle2,
  Filter,
  FileCheck2,
  Mic,
  Tag,
} from "lucide-react";
import toast from "react-hot-toast";

import { useSavedJobsStore, SavedJobRecord } from "@/src/store/useSavedJobsStore";
import { applicationsService } from "@/src/lib/services/applicationsService";
import { universalJobService } from "@/src/lib/services/universalJobService";
import { JobsHubNav } from "./JobsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export function SavedJobsWorkspace() {
  const { savedJobs, removeSavedJob, clearAllSavedJobs, updateJobStatus } =
    useSavedJobsStore();
  const savedJobsList = useMemo(() => Object.values(savedJobs || {}), [savedJobs]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWorkMode, setSelectedWorkMode] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [trackedJobId, setTrackedJobId] = useState<string | null>(null);

  // Filtered & Sorted saved jobs
  const filteredJobs = useMemo(() => {
    return savedJobsList
      .filter((job) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            job.title.toLowerCase().includes(q) ||
            job.company.toLowerCase().includes(q) ||
            job.location.toLowerCase().includes(q);
          if (!matches) return false;
        }

        if (selectedWorkMode !== "All") {
          if (job.workMode !== selectedWorkMode) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "match_high") {
          return (b.matchScore || 0) - (a.matchScore || 0);
        }
        if (sortBy === "title_az") {
          return a.title.localeCompare(b.title);
        }
        // Default newest first
        return new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime();
      });
  }, [savedJobsList, searchQuery, selectedWorkMode, sortBy]);

  // Handle removing a single job
  const handleRemove = (jobId: string, title: string) => {
    removeSavedJob(jobId);
    toast.success(`Removed "${title}" from saved jobs`);
  };

  // Convert saved job directly into Application Tracker entry
  const handleTrackApplication = async (job: SavedJobRecord) => {
    setTrackedJobId(job.id);
    try {
      await applicationsService.createApplication({
        company: job.company,
        role: job.title,
        status: "Applied",
        location: job.location,
        salary: job.salaryDisplay,
        job_url: job.applicationUrl,
        source: job.source || "Saved Jobs",
        match_score: job.matchScore || 85,
        date_applied: new Date().toISOString().split("T")[0],
      });
      updateJobStatus(job.id, "Applied");
      toast.success(`Moved "${job.title}" at ${job.company} to Application Tracker!`);
    } catch {
      // Local fallback
      updateJobStatus(job.id, "Applied");
      toast.success(`Added "${job.title}" to Application Tracker.`);
    } finally {
      setTrackedJobId(null);
    }
  };

  // Handle external application click
  const handleApplyClick = async (job: SavedJobRecord) => {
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

  // Summary counts
  const remoteCount = savedJobsList.filter(
    (j) => j.workMode?.toLowerCase() === "remote"
  ).length;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16">
      {/* ── 01. SHARED JOBS NAVIGATION HUB ── */}
      <JobsHubNav activeTab="saved" savedCount={savedJobsList.length} />

      {/* ── 02. HEADER BANNER ── */}
      <section className="relative isolate overflow-hidden bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs">
        <HomeHeroBackdrop />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E9E2FF]">
                Saved Job Shortlist
              </span>
              <span className="text-xs font-bold font-['General_Sans',sans-serif] text-[#51607A]">
                {savedJobsList.length} Position{savedJobsList.length !== 1 ? "s" : ""} Bookmarked
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] tracking-tight m-0">
              Saved Jobs &amp; Shortlist
            </h1>
            <p className="text-xs sm:text-sm font-['General_Sans',sans-serif] text-[#51607A] leading-relaxed m-0">
              Review, organize, and prioritize the career opportunities you have bookmarked. Track application deadlines and advance directly into structured interview preparation.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/jobs"
              className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs no-underline"
            >
              <Search size={14} />
              <span>Discover More Jobs</span>
            </Link>

            {savedJobsList.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (confirm("Are you sure you want to remove all saved jobs?")) {
                    clearAllSavedJobs();
                    toast.success("All saved jobs removed");
                  }
                }}
                className="px-3.5 py-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── 03. TOOLBAR & FILTERS ── */}
      {savedJobsList.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#E9E2FF] p-4 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search inside saved jobs */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by title, company, or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl text-[#17143F] placeholder-[#51607A] focus:outline-none focus:bg-white focus:border-[#6941F5] transition"
            />
          </div>

          {/* Work Mode & Sort */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            <div className="flex items-center gap-2 text-xs text-[#51607A]">
              <span className="font-semibold">Work Mode:</span>
              <select
                value={selectedWorkMode}
                onChange={(e) => setSelectedWorkMode(e.target.value)}
                className="bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl px-3 py-1.5 text-xs font-bold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
              >
                <option value="All">All Modes ({savedJobsList.length})</option>
                <option value="Remote">Remote Only ({remoteCount})</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#51607A]">
              <span className="font-semibold">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl px-3 py-1.5 text-xs font-bold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
              >
                <option value="newest">Recently Saved</option>
                <option value="match_high">Highest Match Score</option>
                <option value="title_az">Role Title (A-Z)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* ── 04. SAVED JOBS LIST / EMPTY STATE ── */}
      {filteredJobs.length === 0 ? (
        <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-12 text-center shadow-xs space-y-4 max-w-2xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-center mx-auto text-[#6941F5]">
            <Bookmark size={24} />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-[#17143F] m-0">
              {savedJobsList.length === 0
                ? "No saved jobs yet"
                : "No saved jobs match your filter"}
            </h3>
            <p className="text-xs text-[#51607A] leading-relaxed max-w-md mx-auto m-0">
              {savedJobsList.length === 0
                ? "Bookmark interesting job openings while exploring Find Jobs to organize your applications and prepare targeted interviews."
                : "Try clearing your search query or switching your work mode filter to view all bookmarked roles."}
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold shadow-xs transition no-underline"
            >
              <Search size={14} />
              <span>Explore Open Positions</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredJobs.map((job) => {
            const isApplied = job.status === "Applied";

            return (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-[#E9E2FF] p-5 sm:p-6 shadow-2xs hover:border-[#6941F5]/40 transition space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]">
                        {job.workMode || "On-site"}
                      </span>

                      {job.matchScore !== undefined && job.matchScore > 0 && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#10B981]">
                          {job.matchScore}% Match
                        </span>
                      )}

                      {isApplied && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-purple-50 border border-purple-200 text-[#6941F5]">
                          Applied
                        </span>
                      )}

                      <span className="text-xs text-[#51607A]">
                        Saved {new Date(job.savedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#17143F] leading-snug m-0">
                      {job.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#51607A]">
                      <div className="flex items-center gap-1.5 font-bold text-[#17143F]">
                        <Building2 size={14} className="text-[#6941F5]" />
                        <span>{job.company}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-[#51607A]" />
                        <span>{job.location}</span>
                      </div>

                      {job.salaryDisplay && (
                        <div className="flex items-center gap-1.5">
                          <DollarSign size={14} className="text-[#10B981]" />
                          <span>{job.salaryDisplay}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() => handleRemove(job.id, job.title)}
                      title="Remove from saved jobs"
                      className="p-2.5 rounded-xl border border-[#E9E2FF] hover:border-rose-300 hover:bg-rose-50 text-[#51607A] hover:text-rose-600 transition cursor-pointer"
                    >
                      <Trash2 size={15} />
                    </button>

                    <Link
                      href={`/interview?role=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}`}
                      className="px-3.5 py-2.5 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#6941F5] bg-white transition flex items-center gap-1.5 no-underline"
                    >
                      <Mic size={13} />
                      <span>Prep Interview</span>
                    </Link>

                    {!isApplied && (
                      <button
                        type="button"
                        onClick={() => handleTrackApplication(job)}
                        disabled={trackedJobId === job.id}
                        className="px-3.5 py-2.5 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#17143F] bg-[#FAF8FF] hover:bg-white transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <FileCheck2 size={13} className="text-[#6941F5]" />
                        <span>{trackedJobId === job.id ? "Tracking..." : "Track Application"}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleApplyClick(job)}
                      className="px-4 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ExternalLink size={13} />
                    </button>
                  </div>
                </div>

                {/* Matched Skills Chips */}
                {job.matchedSkills && job.matchedSkills.length > 0 && (
                  <div className="pt-2 border-t border-[#E9E2FF] flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-[#51607A] mr-1">
                      Matched Skills:
                    </span>
                    {job.matchedSkills.slice(0, 5).map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[11px] font-semibold text-[#17143F]"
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
  );
}

export default SavedJobsWorkspace;

