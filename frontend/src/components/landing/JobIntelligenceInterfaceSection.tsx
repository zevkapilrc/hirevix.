"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Search,
  Filter,
  ArrowRight,
  CheckCircle2,
  Building2,
  MapPin,
  Clock,
  Target,
  Sparkles,
} from "lucide-react";

interface JobRow {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number;
  freshness: string;
  matchedSkills: string[];
  missingSkills: string[];
  experienceRequired: string;
}

const SAMPLE_JOBS: JobRow[] = [
  {
    id: "job-1",
    title: "Staff Distributed Systems Engineer",
    company: "Stripe",
    location: "San Francisco, CA (Remote)",
    salary: "$240K - $310K",
    matchScore: 94,
    freshness: "2h ago",
    experienceRequired: "7+ years",
    matchedSkills: ["Go", "Distributed Systems", "Kafka", "CockroachDB", "Multi-Region"],
    missingSkills: ["eBPF In-Kernel Profiling"],
  },
  {
    id: "job-2",
    title: "Lead Infrastructure Architect",
    company: "Datadog",
    location: "New York, NY (Hybrid)",
    salary: "$220K - $285K",
    matchScore: 88,
    freshness: "5h ago",
    experienceRequired: "6+ years",
    matchedSkills: ["Kubernetes", "Observability", "Go", "Kafka", "Terraform"],
    missingSkills: ["Rust Kernel Modules"],
  },
  {
    id: "job-3",
    title: "Senior Backend Platform Engineer",
    company: "Airbnb",
    location: "Seattle, WA (Remote)",
    salary: "$195K - $245K",
    matchScore: 82,
    freshness: "1d ago",
    experienceRequired: "5+ years",
    matchedSkills: ["Distributed Systems", "Java/Kotlin", "AWS", "gRPC"],
    missingSkills: ["Service Mesh Envoy", "GraphQL Federation"],
  },
];

export default function JobIntelligenceInterfaceSection() {
  const [selectedJobId, setSelectedJobId] = useState<string>("job-1");
  const activeJob = SAMPLE_JOBS.find((j) => j.id === selectedJobId) || SAMPLE_JOBS[0];

  return (
    <section className="py-20 lg:py-28 bg-[#FAF9F7] text-[#171719] border-b border-[#E7E4E1]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F8ECEF] border border-[#6941F5]/20 text-xs font-bold font-mono uppercase tracking-wider text-[#17143F] mb-2.5">
            <Briefcase size={12} />
            <span>Job Intelligence Interface</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171719]">
            Dense recruiting interface. Not another generic card grid.
          </h2>
          <p className="text-base text-[#5F6065] mt-2">
            Inspect live job openings with instant resume gap diagnostics. See precisely what matches,
            what is missing, and tailor your application with one click.
          </p>
        </div>

        {/* Dense 3-Column Recruiting Layout (Filters + Job Rows + Detailed Spec) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: Quick Filter Presets (3 Cols) */}
          <div className="lg:col-span-3 bg-white rounded-[12px] border border-[#E7E4E1] p-4 text-left space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E4E1]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#171719] font-mono flex items-center gap-1.5">
                <Filter size={13} />
                <span>Filters</span>
              </span>
              <span className="text-[10px] text-[#17143F] font-semibold cursor-pointer">Reset</span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[11px] font-semibold text-[#5F6065] block mb-1">Role Track</label>
                <div className="p-2 rounded bg-[#FAF9F7] border border-[#E7E4E1] font-medium text-[#171719]">
                  Infrastructure / Systems
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#5F6065] block mb-1">Seniority Level</label>
                <div className="space-y-1">
                  {["Staff / Principal", "Senior", "Lead / Manager"].map((lvl, idx) => (
                    <label key={lvl} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked={idx === 0}
                        className="rounded border-[#E7E4E1] text-[#17143F] focus:ring-[#6941F5]/20"
                      />
                      <span className="text-[#171719]">{lvl}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#5F6065] block mb-1">Minimum Match %</label>
                <div className="flex items-center justify-between font-mono font-bold text-xs text-[#17143F]">
                  <span>80%+ Match</span>
                  <span className="text-[10px] text-[#217A52]">High Alignment</span>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER: Information-Dense Job Rows (5 Cols) */}
          <div className="lg:col-span-5 space-y-2 text-left">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#5F6065] font-semibold mb-2">
              Available Matched Roles ({SAMPLE_JOBS.length})
            </div>

            {SAMPLE_JOBS.map((job) => {
              const isSelected = job.id === selectedJobId;
              return (
                <div
                  key={job.id}
                  onClick={() => setSelectedJobId(job.id)}
                  className={`p-3.5 rounded-[10px] border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white border-[#6941F5] shadow-xs"
                      : "bg-white border-[#E7E4E1] hover:bg-[#FAF9F7]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-bold text-[#171719] leading-snug">
                        {job.title}
                      </h4>
                      <div className="text-[11px] text-[#5F6065] flex items-center gap-1.5 mt-0.5">
                        <span className="font-semibold text-[#171719]">{job.company}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[11px] font-bold font-mono px-2 py-0.5 rounded bg-[#EAF5EE] text-[#217A52] border border-[#217A52]/20">
                        {job.matchScore}% Match
                      </span>
                      <div className="text-[10px] text-[#909196] font-mono mt-1">
                        {job.freshness}
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-[#E7E4E1] flex items-center justify-between text-[11px]">
                    <span className="font-mono font-semibold text-[#171719]">{job.salary}</span>
                    <span className="text-[#5F6065]">{job.experienceRequired}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Detailed Spec & 1-Click Tailor Drawer (4 Cols) */}
          <div className="lg:col-span-4 bg-white rounded-[12px] border border-[#E7E4E1] p-5 text-left shadow-xs">
            <div className="pb-3 mb-3 border-b border-[#E7E4E1]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#17143F] font-bold">
                Live Alignment Diagnostic
              </span>
              <h3 className="text-sm font-bold text-[#171719] mt-0.5">
                {activeJob.title}
              </h3>
              <div className="text-xs text-[#5F6065] mt-0.5">
                {activeJob.company} • {activeJob.salary}
              </div>
            </div>

            {/* Matched Competencies */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold font-mono uppercase tracking-wider text-[#217A52] flex items-center gap-1">
                <CheckCircle2 size={12} />
                <span>Matched Resume Evidence ({activeJob.matchedSkills.length})</span>
              </span>
              <div className="flex flex-wrap gap-1">
                {activeJob.matchedSkills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded text-[11px] bg-[#EAF5EE] text-[#217A52] border border-[#217A52]/20"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing Competencies Alert */}
            <div className="mt-4 pt-3 border-t border-[#E7E4E1] space-y-2">
              <span className="text-[11px] font-bold font-mono uppercase tracking-wider text-[#B3263E] flex items-center gap-1">
                <Target size={12} />
                <span>Not Found In Uploaded Resume ({activeJob.missingSkills.length})</span>
              </span>
              <div className="flex flex-wrap gap-1">
                {activeJob.missingSkills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded text-[11px] bg-[#FDF0F2] text-[#B3263E] border border-[#B3263E]/20"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-[#5F6065] italic mt-1">
                * Note: Absent from resume evidence does not mean you do not possess this skill.
              </p>
            </div>

            {/* 1-Click Tailoring CTA */}
            <div className="mt-5 pt-3 border-t border-[#E7E4E1]">
              <Link
                href={`/job-tailoring?job=${activeJob.id}`}
                className="w-full py-2.5 px-3 rounded-lg bg-[#6941F5] hover:bg-[#521025] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors no-underline shadow-xs"
              >
                <Sparkles size={12} />
                <span>Tailor Resume to {activeJob.company}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
