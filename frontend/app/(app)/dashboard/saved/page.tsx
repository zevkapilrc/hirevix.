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
import { dashboardService } from "@/src/lib/services/dashboardService";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export default function MySavedItemsPage() {
  const [activeTab, setActiveTab] = useState<"jobs" | "courses" | "roles" | "resumes" | "questions">("jobs");
  const [searchQuery, setSearchQuery] = useState("");

  const savedJobsMap = useSavedJobsStore((s) => s.savedJobs);
  const removeSavedJob = useSavedJobsStore((s) => s.removeSavedJob);
  const savedResourceIds = useLearningStore((s) => s.savedResourceIds);

  const savedJobsList = useMemo(() => Object.values(savedJobsMap || {}), [savedJobsMap]);

  // Sample structured saved items for other categories
  const savedCourses = [
    {
      id: "crs-1",
      title: "Production System Design & Scalability",
      provider: "Hyrevix Engineering Labs",
      duration: "6 Hours",
      category: "Architecture",
      href: "/learning",
    },
    {
      id: "crs-2",
      title: "Advanced TypeScript & Micro-Frontends",
      provider: "Hyrevix Academy",
      duration: "4.5 Hours",
      category: "Frontend",
      href: "/learning",
    },
  ];

  const savedRoles = [
    {
      id: "role-1",
      title: "Senior Full Stack Engineer",
      salary: "$140,000 - $180,000",
      demand: "High Demand (Top 5%)",
      matchScore: 88,
      href: "/career-intelligence",
    },
    {
      id: "role-2",
      title: "AI/ML Solutions Architect",
      salary: "$160,000 - $210,000",
      demand: "Surging (+34%)",
      matchScore: 76,
      href: "/career-intelligence",
    },
  ];

  const savedResumes = [
    {
      id: "res-1",
      title: "Software Engineer — Tech Lead Focus",
      template: "Executive Clean (Single Column)",
      lastEdited: "Yesterday",
      atsScore: 78,
      href: "/resume/builder",
    },
    {
      id: "res-2",
      title: "Full Stack Developer — General Application",
      template: "Modern Minimalist",
      lastEdited: "3 days ago",
      atsScore: 74,
      href: "/resume/builder",
    },
  ];

  const savedQuestions = [
    {
      id: "q-1",
      question: "How do you handle schema migrations in high-traffic PostgreSQL databases with zero downtime?",
      category: "System Design",
      difficulty: "Hard",
      company: "Stripe, Uber",
      href: "/interview",
    },
    {
      id: "q-2",
      question: "Describe a time when you had to disagree with a technical decision made by a principal engineer.",
      category: "Behavioral",
      difficulty: "Medium",
      company: "Amazon, Google",
      href: "/interview",
    },
  ];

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
      <div className="max-w-7xl mx-auto pb-24 text-left font-['General_Sans',sans-serif]">
        {/* Account Hub Tab Bar */}
        <AccountHubNav activeTab="saved" />

        {/* ── HEADER ── */}
        <section className="relative isolate overflow-hidden mt-4 rounded-3xl bg-white border border-[#E9E2FF] p-6 sm:p-8 lg:p-10 shadow-sm">
          <HomeHeroBackdrop />
          <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] shadow-2xs">
                  Saved Items Library
                </span>
                <span className="text-xs text-[#51607A]">
                  Centralized bookmarks across jobs, courses, roles &amp; questions
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] tracking-tight m-0">
                Your Saved Resources
              </h1>
              <p className="text-sm sm:text-base text-[#51607A] max-w-2xl m-0 leading-relaxed">
                Revisit bookmarked opportunities, track your saved resume versions, and prepare saved interview questions.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative min-w-[280px]">
              <Search className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search saved items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/20 text-xs text-[#1B1535] placeholder:text-[#51607A] outline-none shadow-2xs"
              />
            </div>
          </div>

          {/* Tab Selector */}
          <div className="mt-8 flex flex-wrap gap-2 pt-4 border-t border-[#E9E2FF]">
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
                      ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                      : "bg-white text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40 hover:text-[#1B1535]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      activeTab === tab.id ? "bg-white/20 text-white" : "bg-[#FAF8FF] text-[#6941F5]"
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
                      className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8FF] text-[#6941F5] border border-[#E9E2FF]">
                            {job.status}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeSavedJob(job.id)}
                            className="p-1 rounded-lg text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                            title="Remove from saved"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <h3 className="text-sm font-bold text-[#1B1535] m-0 line-clamp-1">
                          {job.title}
                        </h3>
                        <p className="text-xs text-[#51607A] m-0 mt-0.5 line-clamp-1">
                          {job.company} · {job.location}
                        </p>
                        {job.salaryDisplay && (
                          <div className="text-xs font-semibold text-[#1B1535] mt-2 font-mono">
                            {job.salaryDisplay}
                          </div>
                        )}
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#E9E2FF] flex items-center justify-between gap-2">
                        <Link
                          href={`/jobs/${encodeURIComponent(job.id)}`}
                          className="text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] no-underline"
                        >
                          View Details
                        </Link>
                        {job.applicationUrl && (
                          <a
                            href={job.applicationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#51607A] hover:text-[#1B1535] no-underline"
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
                <div className="p-10 rounded-3xl bg-white border border-[#E9E2FF] text-center space-y-3">
                  <Briefcase className="w-8 h-8 text-[#6941F5] mx-auto" />
                  <h3 className="text-base font-bold text-[#1B1535] m-0">No saved jobs found</h3>
                  <p className="text-xs text-[#51607A] max-w-md mx-auto m-0">
                    Bookmark interesting job postings while exploring open roles to track them in your pipeline.
                  </p>
                  <Link
                    href="/jobs"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold no-underline"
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredCourses.map((c) => (
                  <div
                    key={c.id}
                    className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 shadow-2xs transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#51607A] mb-2">
                        <span className="font-semibold text-[#6941F5]">{c.category}</span>
                        <span>{c.duration}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#1B1535] m-0">{c.title}</h3>
                      <p className="text-xs text-[#51607A] mt-1 m-0">{c.provider}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E9E2FF] flex items-center justify-between">
                      <Link
                        href={c.href}
                        className="text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] no-underline"
                      >
                        Continue Course →
                      </Link>
                      <button
                        type="button"
                        className="text-xs text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ROLES */}
          {activeTab === "roles" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredRoles.map((r) => (
                  <div
                    key={r.id}
                    className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 shadow-2xs transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#6941F5] font-mono">
                          {r.matchScore}% Match
                        </span>
                        <span className="text-xs text-emerald-600 font-semibold">{r.demand}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#1B1535] m-0">{r.title}</h3>
                      <p className="text-xs text-[#51607A] mt-1 m-0 font-mono">{r.salary}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E9E2FF] flex items-center justify-between">
                      <Link
                        href={r.href}
                        className="text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] no-underline"
                      >
                        View Career Path →
                      </Link>
                      <button
                        type="button"
                        className="text-xs text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: RESUMES */}
          {activeTab === "resumes" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredResumes.map((res) => (
                  <div
                    key={res.id}
                    className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 shadow-2xs transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#6941F5] font-mono">
                          ATS {res.atsScore}%
                        </span>
                        <span className="text-xs text-[#51607A]">Edited {res.lastEdited}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#1B1535] m-0">{res.title}</h3>
                      <p className="text-xs text-[#51607A] mt-1 m-0">{res.template}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E9E2FF] flex items-center justify-between">
                      <Link
                        href={res.href}
                        className="text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] no-underline"
                      >
                        Open in Resume Studio →
                      </Link>
                      <button
                        type="button"
                        className="text-xs text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: QUESTIONS */}
          {activeTab === "questions" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3.5">
                {filteredQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 shadow-2xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-3xl">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                          {q.category}
                        </span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {q.difficulty}
                        </span>
                        <span className="text-xs text-[#51607A]">Asked by: {q.company}</span>
                      </div>
                      <p className="text-xs font-bold text-[#1B1535] leading-relaxed m-0">
                        {q.question}
                      </p>
                    </div>

                    <Link
                      href={q.href}
                      className="px-4 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white text-xs font-semibold no-underline shrink-0"
                    >
                      Practice Mock Answer
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </HirevixAppShell>
  );
}
