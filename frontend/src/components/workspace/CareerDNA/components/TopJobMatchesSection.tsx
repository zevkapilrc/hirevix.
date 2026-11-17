"use client";

import React, { useState, useMemo } from "react";
import {
  Briefcase,
  Search,
  Filter,
  MapPin,
  Building2,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Bookmark,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  RefreshCw,
} from "lucide-react";
import { JobMatchItem, JobMatchDetailModal } from "./JobMatchDetailModal";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import toast from "react-hot-toast";

interface TopJobMatchesSectionProps {
  jobs: JobMatchItem[];
  targetRole: string;
  isLoading: boolean;
  onSearchQuery?: (q: string) => void;
}

export function TopJobMatchesSection({
  jobs,
  targetRole,
  isLoading,
  onSearchQuery,
}: TopJobMatchesSectionProps) {
  const [filterMode, setFilterMode] = useState<"ALL" | "90_PLUS" | "REMOTE" | "FRESHER" | "HIGH_SALARY">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJobForModal, setSelectedJobForModal] = useState<JobMatchItem | null>(null);

  const { isJobSaved, saveJob, removeSavedJob } = useSavedJobsStore();

  // Deduplicate and filter jobs
  const filteredJobs = useMemo(() => {
    // 1. Deduplicate by company + title + location
    const seen = new Set<string>();
    const unique: JobMatchItem[] = [];

    for (const j of jobs) {
      const key = `${j.company.toLowerCase()}_${j.title.toLowerCase()}_${j.location.toLowerCase()}`;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(j);
      }
    }

    // 2. Apply search filter
    let result = unique;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q) ||
          j.matchingSkills.some((s) => s.toLowerCase().includes(q))
      );
    }

    // 3. Apply tab filters
    if (filterMode === "90_PLUS") {
      result = result.filter((j) => j.matchScore >= 90);
    } else if (filterMode === "REMOTE") {
      result = result.filter(
        (j) =>
          j.workMode.toLowerCase().includes("remote") ||
          j.location.toLowerCase().includes("remote")
      );
    } else if (filterMode === "FRESHER") {
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes("junior") ||
          j.title.toLowerCase().includes("associate") ||
          j.title.toLowerCase().includes("trainee") ||
          j.title.toLowerCase().includes("intern") ||
          j.matchScore >= 80
      );
    } else if (filterMode === "HIGH_SALARY") {
      result = result.filter((j) => (j.salary && j.salary.includes("₹")) || j.matchScore >= 88);
    }

    return result;
  }, [jobs, searchQuery, filterMode]);

  const handleToggleSave = (job: JobMatchItem) => {
    if (isJobSaved(job.id)) {
      removeSavedJob(job.id);
      toast.success(`Removed "${job.title}" from saved pipeline.`);
    } else {
      saveJob({
        id: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        workMode: job.workMode,
        salaryDisplay: job.salary,
        applicationUrl: job.applicationUrl,
        matchScore: job.matchScore,
        matchedSkills: job.matchingSkills,
        missingSkills: job.missingSkills,
        source: job.source || "Unified Provider",
        companyLogo: job.companyLogo,
      });
      toast.success(`Saved "${job.title}" at ${job.company}!`);
    }
  };

  return (
    <section className="bg-white rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Header & Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#17143F] mb-1">
            <Briefcase size={13} />
            <span>Opportunity Feed</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
            Top Live Opportunities for You
          </h2>
          <p className="text-xs text-slate-500 mt-1 m-0">
            Ranked by multi-vector AI profile match score for <strong>{targetRole}</strong>.
          </p>
        </div>

        <span className="text-xs text-slate-500 font-mono">
          Showing {filteredJobs.length} verified listings
        </span>
      </div>

      {/* Search & Quick Filters Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Natural language query input */}
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search by skill, company, location (e.g. "Remote Bangalore SQL")...'
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F4F6F9] border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-[#6941F5] focus:bg-white transition"
            />
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "ALL", label: "All Matches" },
              { id: "90_PLUS", label: "90%+ Match" },
              { id: "REMOTE", label: "Remote Only" },
              { id: "FRESHER", label: "Freshers / Entry" },
              { id: "HIGH_SALARY", label: "High Match & Comp" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterMode(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  filterMode === tab.id
                    ? "bg-[#6941F5] text-white shadow-2xs border border-[#6941F5]"
                    : "bg-[#F4F6F9] text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loading Skeleton or Job Cards Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#F4F6F9] border border-slate-200/80 animate-pulse space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-200" />
                <div className="space-y-1.5 flex-1">
                  <div className="w-3/4 h-4 bg-slate-200 rounded" />
                  <div className="w-1/2 h-3 bg-slate-200 rounded" />
                </div>
              </div>
              <div className="w-full h-8 bg-slate-200 rounded-lg" />
              <div className="w-full h-4 bg-slate-200 rounded" />
            </div>
          ))}
        </div>
      ) : filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredJobs.slice(0, 9).map((job) => {
            const isSaved = isJobSaved(job.id);

            return (
              <div
                key={job.id}
                className="p-5 rounded-3xl bg-white border border-[#E5E7EB] hover:border-[#6941F5]/40 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4 group relative"
              >
                <div className="space-y-3.5">
                  
                  {/* Top Bar: Company Logo & Match Score */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {job.companyLogo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={job.companyLogo}
                          alt={job.company}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-[#FAF8FF] border border-[#6941F5]/20 text-[#17143F] font-black text-sm flex items-center justify-center shrink-0">
                          {job.company.slice(0, 2).toUpperCase()}
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-600 truncate">{job.company}</div>
                        <div className="text-sm font-black text-slate-900 truncate leading-snug group-hover:text-[#6941F5] transition">
                          {job.title}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className={`px-2 py-0.5 rounded-lg text-xs font-black border ${
                        job.matchScore >= 90
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : job.matchScore >= 80
                          ? "bg-purple-50 text-purple-800 border-purple-200"
                          : "bg-[#FAF8FF] text-[#17143F] border-[#CFD7E2]"
                      }`}>
                        {job.matchScore}%
                      </span>
                    </div>
                  </div>

                  {/* Location & Compensation */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} className="text-slate-400" />
                      <span className="truncate">{job.location}</span>
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="px-2 py-0.5 rounded-md bg-[#F4F6F9] text-slate-700 font-semibold border border-slate-200/60 text-[11px]">
                      {job.workMode}
                    </span>
                  </div>

                  <div className="text-xs font-bold text-slate-800 flex items-center gap-1">
                    <DollarSign size={13} className="text-emerald-600" />
                    <span>{job.salary || "₹6L - ₹12L LPA (Market Est.)"}</span>
                  </div>

                  {/* Skill Badges Preview */}
                  <div className="flex flex-wrap gap-1 pt-1 border-t border-slate-100">
                    {job.matchingSkills.slice(0, 3).map((sk, idx) => (
                      <span
                        key={idx}
                        className="px-1.5 py-0.5 rounded text-[10.5px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/60"
                      >
                        ✓ {sk}
                      </span>
                    ))}
                    {job.missingSkills.slice(0, 1).map((sk, idx) => (
                      <span
                        key={idx}
                        className="px-1.5 py-0.5 rounded text-[10.5px] font-semibold bg-amber-50 text-amber-800 border border-amber-200/60"
                      >
                        ⚠ {sk}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedJobForModal(job)}
                    className="flex-1 py-2 rounded-xl bg-white hover:bg-slate-50 border border-[#E5E7EB] text-slate-800 text-xs font-bold transition flex items-center justify-center gap-1 shadow-2xs cursor-pointer"
                  >
                    <span>View Match Intel</span>
                    <ArrowUpRight size={13} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleSave(job)}
                    className={`p-2 rounded-xl border transition cursor-pointer ${
                      isSaved
                        ? "bg-purple-50 text-purple-700 border-purple-200"
                        : "bg-white text-slate-400 border-[#E5E7EB] hover:text-slate-700"
                    }`}
                    title={isSaved ? "Saved in pipeline" : "Save job"}
                  >
                    <Bookmark size={15} className={isSaved ? "fill-purple-600 text-purple-600" : ""} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-8 rounded-3xl bg-[#F4F6F9] border border-slate-200 text-center space-y-2">
          <Briefcase size={28} className="mx-auto text-slate-400" />
          <h4 className="text-base font-bold text-slate-800 m-0">No matching jobs for this filter</h4>
          <p className="text-xs text-slate-500 m-0">
            Try resetting your search query or switching to &ldquo;All Matches&rdquo;.
          </p>
        </div>
      )}

      {/* Explainable Match Modal */}
      <JobMatchDetailModal
        job={selectedJobForModal}
        isOpen={Boolean(selectedJobForModal)}
        isSaved={selectedJobForModal ? isJobSaved(selectedJobForModal.id) : false}
        onClose={() => setSelectedJobForModal(null)}
        onToggleSave={handleToggleSave}
      />
    </section>
  );
}
