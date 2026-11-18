"use client";

import React from "react";
import Link from "next/link";
import {
  Briefcase,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Building,
  TrendingUp,
  MapPin,
  Check,
} from "lucide-react";

interface TrackedJob {
  id: string;
  role: string;
  company: string;
  location: string;
  matchScore: number;
  stage: string;
  stageColor: string;
  timeline: string;
}

const SAMPLE_TRACKED_JOBS: TrackedJob[] = [
  {
    id: "job-1",
    role: "Staff Distributed Systems Engineer",
    company: "Stripe",
    location: "Remote · San Francisco, CA",
    matchScore: 94,
    stage: "Interviewing · Round 3",
    stageColor: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-800",
    timeline: "Tomorrow at 2:00 PM EST",
  },
  {
    id: "job-2",
    role: "Senior Platform Architect",
    company: "Datadog",
    location: "Hybrid · New York, NY",
    matchScore: 91,
    stage: "Screening · Recruiter Call",
    stageColor: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
    timeline: "Completed · Awaiting Next Steps",
  },
  {
    id: "job-3",
    role: "Principal Infrastructure Lead",
    company: "HashiCorp",
    location: "Remote · Austin, TX",
    matchScore: 88,
    stage: "Applied · Under Review",
    stageColor: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950 dark:text-teal-300 dark:border-teal-800",
    timeline: "Submitted 4 days ago",
  },
];

export function HomeJobTracking() {
  return (
    <section
      id="jobs-tracking"
      className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Section 06 · Job Opportunities &amp; Tracking</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            Turn opportunities into{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-violet-600 to-teal-500 dark:from-teal-400 dark:via-lavender-200 dark:to-teal-300">
              progress.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Discover relevant jobs, save opportunities and manage your applications in one organized workspace.
          </p>
        </div>

        {/* 2-Column Split: Table Preview & Value Drivers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ── LEFT: Realistic Application Pipeline Workspace ── */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-lavender-50/50 dark:bg-ink-900/60 border border-border-light dark:border-border-dark p-6 sm:p-7 shadow-xl space-y-5">
              
              {/* Workspace Header */}
              <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono font-bold text-ink-950 dark:text-white uppercase">
                    Application Workspace · 3 Active Requisitions
                  </span>
                </div>
                <span className="text-[11px] font-mono text-teal-600 dark:text-teal-400 font-bold bg-teal-50 dark:bg-teal-950/80 px-2.5 py-1 rounded-full border border-teal-200 dark:border-teal-800">
                  92% Average Calibrated Match
                </span>
              </div>

              {/* Job Pipeline Rows */}
              <div className="space-y-3">
                {SAMPLE_TRACKED_JOBS.map((job) => (
                  <div
                    key={job.id}
                    className="p-4 rounded-2xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark hover:border-violet-300 dark:hover:border-violet-700 transition-colors shadow-2xs space-y-2.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-ink-950 dark:text-white leading-snug">
                          {job.role}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-ink-500 font-medium pt-0.5">
                          <span className="font-bold text-ink-700 dark:text-ink-300">{job.company}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-ink-400" />
                            {job.location}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-mono text-[11px] font-bold border border-emerald-200 dark:border-emerald-800">
                          {job.matchScore}% Match
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs">
                      <span className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border ${job.stageColor}`}>
                        {job.stage}
                      </span>
                      <span className="text-[11px] text-ink-400 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {job.timeline}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Pipeline Stages */}
              <div className="grid grid-cols-4 gap-2 text-center pt-2 text-[10px] font-mono font-bold text-ink-500">
                <div className="p-2 rounded-xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark">
                  SAVED · 8
                </div>
                <div className="p-2 rounded-xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark">
                  APPLIED · 3
                </div>
                <div className="p-2 rounded-xl bg-white dark:bg-ink-950 border border-indigo-200 dark:border-indigo-800 text-indigo-600">
                  INTERVIEW · 2
                </div>
                <div className="p-2 rounded-xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark">
                  OFFER · 0
                </div>
              </div>

            </div>
          </div>

          {/* ── RIGHT: Supported Capabilities ── */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              
              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-lg bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink-950 dark:text-white m-0">
                    Match-Calibrated Job Discovery
                  </h4>
                  <p className="text-xs text-ink-600 dark:text-ink-300 m-0 pt-0.5 leading-relaxed font-medium">
                    Filter thousands of live technical opportunities by deterministic compatibility with your verified skills and resume achievements.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-lg bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink-950 dark:text-white m-0">
                    Application Lifecycle Kanban
                  </h4>
                  <p className="text-xs text-ink-600 dark:text-ink-300 m-0 pt-0.5 leading-relaxed font-medium">
                    Manage your pipeline from initial bookmarking through recruiter screening, technical loops, and offer negotiations in one cockpit.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink-950 dark:text-white m-0">
                    Status Timeline &amp; Follow-up Prompts
                  </h4>
                  <p className="text-xs text-ink-600 dark:text-ink-300 m-0 pt-0.5 leading-relaxed font-medium">
                    Automated milestones remind you when to follow up with recruiters, update documents, and prepare for upcoming interview rounds.
                  </p>
                </div>
              </div>

            </div>

            <div className="pt-2">
              <Link
                href="/jobs"
                className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm tracking-wide no-underline cursor-pointer group shadow-sm"
              >
                <span>Explore Job Opportunities</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HomeJobTracking;
