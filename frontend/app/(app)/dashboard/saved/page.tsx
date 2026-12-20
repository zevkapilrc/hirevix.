"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Bookmark,
  Briefcase,
  GraduationCap,
  Compass,
  FileText,
  Mic,
  Search,
  ExternalLink,
  Trash2,
  ArrowRight,
  Filter,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "@/src/components/account/AccountHubNav";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";

export default function MySavedItemsPage() {
  const [activeTab, setActiveTab] = useState<"jobs" | "courses" | "roles" | "resumes" | "questions">("jobs");
  const [searchQuery, setSearchQuery] = useState("");

  const savedJobsMap = useSavedJobsStore((s) => s.savedJobs);
  const removeSavedJob = useSavedJobsStore((s) => s.removeSavedJob);
  const savedResourceIds = useLearningStore((s) => s.savedResourceIds);
  const toggleSaveResource = useLearningStore((s) => s.toggleSaveResource);
  const targetRoles = useCareerProfileStore((s) => s.targetRoles);

  const savedJobsList = useMemo(() => Object.values(savedJobsMap || {}), [savedJobsMap]);

  const savedCourses = useMemo(
    () =>
      CURATED_FREE_RESOURCES.filter((r) => savedResourceIds.includes(r.id)).map((r) => ({
        id: r.id,
        title: r.title,
        provider: r.provider,
        duration: r.duration || "Self-paced",
        category: r.resourceType || r.difficulty || "Course",
        href: "/learning",
      })),
    [savedResourceIds]
  );

  const savedRoles = useMemo(
    () =>
      (targetRoles || []).map((title, idx) => ({
        id: `role-${idx}`,
        title,
        salary: "Live market benchmark",
        demand: "Target Role",
        matchScore: 0,
        href: "/career",
      })),
    [targetRoles]
  );

  const savedResumes: Array<{
    id: string;
    title: string;
    template: string;
    lastEdited: string;
    atsScore: number;
    href: string;
  }> = [];

  const savedQuestions: Array<{
    id: string;
    question: string;
    category: string;
    difficulty: string;
    company: string;
    href: string;
  }> = [];

  // Filtered lists
  const filteredJobs = savedJobsList.filter(
    (j) =>
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCourses = savedCourses.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRoles = savedRoles.filter((r) =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredResumes = savedResumes.filter((r) =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredQuestions = savedQuestions.filter(
    (q) =>
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-20 text-left">
        {/* Account Hub Tab Bar */}
        <AccountHubNav activeTab="saved" />

        {/* ── COMPACT HEADER ── */}
        <section className="mt-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] p-5 sm:p-6">
          <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B]">
                  Saved Items Library
                </span>
                <span className="text-xs text-[#7E778B]">
                  {savedJobsList.length > 0 && " · "}
                  Centralized bookmarks across jobs, courses, roles &amp; resumes
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#28252D] tracking-tight m-0">
                Your Saved Resources
              </h1>
              <p className="text-xs sm:text-sm text-[#7E778B] max-w-2xl m-0 leading-relaxed">
                Revisit bookmarked opportunities, track saved learning courses, and jump back into active career targets.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative min-w-[260px]">
              <Search className="w-4 h-4 text-[#7E778B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search saved items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] text-xs text-[#28252D] placeholder:text-[#7E778B] outline-none"
              />
            </div>
          </div>

          {/* Tab Selector */}
          <div className="mt-8 flex flex-wrap gap-2 pt-4 border-t border-[#E6E1EC]">
            {[
              { id: "jobs", label: "Saved Jobs", count: savedJobsList.length, icon: Briefcase },
              { id: "courses", label: "Courses & Labs", count: savedCourses.length, icon: GraduationCap },
              { id: "roles", label: "Career Roles", count: savedRoles.length, icon: Compass },
              { id: "resumes", label: "Resumes & Drafts", count: savedResumes.length, icon: FileText },
              { id: "questions", label: "Interview Questions", count: savedQuestions.length, icon: Mic },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all border inline-flex items-center gap-2 ${
                    activeTab === tab.id
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                      : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40 hover:text-[#28252D]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      activeTab === tab.id ? "bg-white/20 text-white" : "bg-[#FFFFFF] text-[#5F4A8B]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
          </div>
        </section>

        {/* ── LISTINGS ── */}
        <div className="mt-8">
          {/* TAB 1: SAVED JOBS */}
          {activeTab === "jobs" && (
            <div className="space-y-4">
              {filteredJobs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredJobs.map((job) => (
                    <div
                      key={job.id}
                      className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/50 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FFFFFF] text-[#5F4A8B] border border-[#E6E1EC]">
                            {job.status}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeSavedJob(job.id)}
                            className="p-1 rounded-lg text-[#7E778B] hover:text-[#B74747] transition-colors cursor-pointer"
                            title="Remove from saved"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <h3 className="text-sm font-bold text-[#28252D] m-0 line-clamp-1">
                          {job.title}
                        </h3>
                        <p className="text-xs text-[#575163] m-0 mt-0.5 line-clamp-1">
                          {job.company} · {job.location}
                        </p>
                        {job.salaryDisplay && (
                          <div className="text-xs font-semibold text-[#28252D] mt-2 font-mono">
                            {job.salaryDisplay}
                          </div>
                        )}
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#E6E1EC] flex items-center justify-between gap-2">
                        <Link
                          href={`/jobs/${encodeURIComponent(job.id)}`}
                          className="text-xs font-semibold text-[#5F4A8B] hover:text-[#28252D] no-underline"
                        >
                          View Details
                        </Link>
                        {job.applicationUrl && (
                          <a
                            href={job.applicationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#575163] hover:text-[#28252D] no-underline"
                          >
                            <span>Apply</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-10 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] text-center space-y-3">
                  <Briefcase className="w-8 h-8 text-[#5F4A8B] mx-auto" />
                  <h3 className="text-base font-bold text-[#28252D] m-0">No saved jobs found</h3>
                  <p className="text-xs text-[#575163] max-w-md mx-auto m-0">
                    Bookmark interesting job postings while exploring open roles to track them in your pipeline.
                  </p>
                  <Link
                    href="/jobs"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold no-underline"
                  >
                    <span>Browse Open Roles</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: COURSES */}
          {activeTab === "courses" && (
            <div className="space-y-4">
              {filteredCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredCourses.map((c) => (
                    <div
                      key={c.id}
                      className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/50 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#7E778B] mb-2">
                          <span className="font-semibold text-[#5F4A8B]">{c.category}</span>
                          <span>{c.duration}</span>
                        </div>
                        <h3 className="text-sm font-bold text-[#28252D] m-0">{c.title}</h3>
                        <p className="text-xs text-[#7E778B] mt-1 m-0">{c.provider}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#E6E1EC] flex items-center justify-between">
                        <Link
                          href={c.href}
                          className="text-xs font-semibold text-[#5F4A8B] hover:text-[#28252D] no-underline"
                        >
                          Continue Course →
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleSaveResource(c.id)}
                          className="text-xs text-[#7E778B] hover:text-[#B74747] cursor-pointer border-none bg-transparent"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-10 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-center space-y-3">
                  <GraduationCap className="w-8 h-8 text-[#5F4A8B] mx-auto" />
                  <h3 className="text-base font-bold text-[#28252D] m-0">No saved courses yet</h3>
                  <p className="text-xs text-[#7E778B] max-w-md mx-auto m-0">
                    Bookmark verified university courses and engineering labs while browsing the Learning Studio.
                  </p>
                  <Link
                    href="/learning"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold no-underline"
                  >
                    <span>Explore Learning Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ROLES */}
          {activeTab === "roles" && (
            <div className="space-y-4">
              {filteredRoles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredRoles.map((r) => (
                    <div
                      key={r.id}
                      className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/50 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-[#5F4A8B]">{r.demand}</span>
                        </div>
                        <h3 className="text-sm font-bold text-[#28252D] m-0">{r.title}</h3>
                        <p className="text-xs text-[#7E778B] mt-1 m-0">{r.salary}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#E6E1EC] flex items-center justify-between">
                        <Link
                          href={r.href}
                          className="text-xs font-semibold text-[#5F4A8B] hover:text-[#28252D] no-underline"
                        >
                          View Career Path →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-10 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-center space-y-3">
                  <Compass className="w-8 h-8 text-[#5F4A8B] mx-auto" />
                  <h3 className="text-base font-bold text-[#28252D] m-0">No target roles bookmarked yet</h3>
                  <p className="text-xs text-[#7E778B] max-w-md mx-auto m-0">
                    Select a target career trajectory in Career Intelligence to track skills, roadmaps, and salary telemetry.
                  </p>
                  <Link
                    href="/career"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold no-underline"
                  >
                    <span>Explore Career Intelligence</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: RESUMES */}
          {activeTab === "resumes" && (
            <div className="space-y-4">
              {filteredResumes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredResumes.map((res) => (
                    <div key={res.id} className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC]">
                      <h3 className="text-sm font-bold text-[#28252D] m-0">{res.title}</h3>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-10 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-center space-y-3">
                  <FileText className="w-8 h-8 text-[#5F4A8B] mx-auto" />
                  <h3 className="text-base font-bold text-[#28252D] m-0">No saved resume snapshots</h3>
                  <p className="text-xs text-[#7E778B] max-w-md mx-auto m-0">
                    Open the Resume Studio to autosave tailored resume drafts or run an ATS scan.
                  </p>
                  <Link
                    href="/resume/builder"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold no-underline"
                  >
                    <span>Open Resume Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: QUESTIONS */}
          {activeTab === "questions" && (
            <div className="space-y-4">
              {filteredQuestions.length > 0 ? (
                <div className="grid grid-cols-1 gap-3.5">
                  {filteredQuestions.map((q) => (
                    <div key={q.id} className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC]">
                      <p className="text-xs font-bold text-[#28252D] m-0">{q.question}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-10 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-center space-y-3">
                  <Mic className="w-8 h-8 text-[#5F4A8B] mx-auto" />
                  <h3 className="text-base font-bold text-[#28252D] m-0">No bookmarked interview questions yet</h3>
                  <p className="text-xs text-[#7E778B] max-w-md mx-auto m-0">
                    Launch the Interview Practice Console to drill role-specific technical and behavioral questions.
                  </p>
                  <Link
                    href="/interview"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold no-underline"
                  >
                    <span>Open Interview Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </HirevixAppShell>
  );
}
