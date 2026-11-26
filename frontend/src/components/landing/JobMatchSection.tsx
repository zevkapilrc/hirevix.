"use client";

import React from "react";
import Link from "next/link";
import { Briefcase, ArrowRight, Sparkles, Filter, CheckCircle2 } from "lucide-react";
import { JobCard, JobMatchData } from "@/src/components/cards/JobCard";

const SAMPLE_JOBS: JobMatchData[] = [
  {
    id: "job-1",
    role: "Full Stack Engineer (React / TypeScript)",
    company: "Razorpay",
    companyInitials: "RZ",
    companyLogoBg: "bg-[#0C2340] text-[#3395FF]",
    location: "Bengaluru, IN",
    workMode: "Hybrid",
    matchScore: 94,
    salaryRange: "₹18L - ₹24L",
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Next.js"],
    matchReasons: [
      "9 of 10 required skills matched in your draft resume",
      "Demonstrated system latency optimization experience",
      "Title seniority aligns with 2+ years verified engineering background",
    ],
    postedDaysAgo: 1,
    applyUrl: "/jobs/job-1",
  },
  {
    id: "job-2",
    role: "Backend Systems Engineer (Go / Distributed)",
    company: "Swiggy Tech",
    companyInitials: "SW",
    companyLogoBg: "bg-[#FC8019]/15 text-[#FC8019]",
    location: "Bengaluru, IN",
    workMode: "Remote",
    matchScore: 88,
    salaryRange: "₹22L - ₹28L",
    skills: ["Go", "Kafka", "PostgreSQL", "Redis", "Distributed Systems"],
    matchReasons: [
      "Matches high-throughput microservices requirement",
      "P99 latency reduction bullet aligns directly with job requisition",
    ],
    postedDaysAgo: 2,
    applyUrl: "/jobs/job-2",
  },
  {
    id: "job-3",
    role: "Data & BI Engineer",
    company: "Freshworks",
    companyInitials: "FW",
    companyLogoBg: "bg-[#FAF8FF] text-[#5B3FD9]",
    location: "Chennai, IN",
    workMode: "Hybrid",
    matchScore: 78,
    salaryRange: "₹14L - ₹18L",
    skills: ["Python", "SQL", "Streamlit", "PostgreSQL"],
    matchReasons: [
      "Core Python and SQL pipeline requirements verified",
      "Missing Docker & AWS skills can be closed in 10-day sprint",
    ],
    postedDaysAgo: 3,
    applyUrl: "/jobs/job-3",
  },
];

export default function JobMatchSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#F5F1E9] border-b border-[#E7E3F5] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6B6585] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E7E3F5]/30 inline-block mb-3">
            Requisition Intelligence &bull; Evidence-Based Role Matching
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#1B1535] tracking-tight leading-[1.15] mb-4">
            Discover roles that make mathematical sense.
          </h2>
          <p className="font-ui text-base sm:text-lg text-[#6B6585] leading-relaxed">
            Algorithmic match scores with line-by-line evidence explanations and automated resume tailoring per enterprise application.
          </p>
        </div>

        {/* 2-Column Composition: 3 Job Cards + Side AI Alignment Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Job Cards Feed (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {SAMPLE_JOBS.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {/* Right Column: AI Match Radar & Telemetry (Surface Inverse Deluxe) */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className="p-6 rounded-[18px] bg-[#1B1535] border border-[#6941F5] shadow-[0_16px_40px_rgba(37,35,38,0.25)] space-y-5 text-[#FFFCF7] relative overflow-hidden"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10 relative z-10">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FFFCF7]">
                  Match Telemetry Engine
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#E7E3F5] bg-white/10 border border-white/15 px-2 py-0.5 rounded">
                  Live Feed
                </span>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-sm">
                  <span className="font-mono text-[11px] text-[#B39A72] uppercase font-bold block mb-1">
                    Automated Tailoring
                  </span>
                  <p className="font-ui text-xs text-[#E5DED3] leading-relaxed">
                    Hyrevix generates customized resume versions tailored to the exact keyword vocabulary and responsibility matrix of each target role.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-sm">
                  <span className="font-mono text-[11px] text-[#B39A72] uppercase font-bold block mb-1">
                    Zero Ghost Applications
                  </span>
                  <p className="font-ui text-xs text-[#E5DED3] leading-relaxed">
                    Roles with match scores below 65% trigger a targeted skill sprint before submission, protecting your response rate.
                  </p>
                </div>
              </div>

              <div className="pt-2 relative z-10">
                <Link
                  href="/jobs"
                  className="w-full py-3 px-4 rounded-xl bg-[#FFFCF7] text-[#17143F] font-ui text-xs font-bold hover:bg-[#EEE9E0] transition-all flex items-center justify-center gap-2 no-underline shadow-[0_4px_16px_rgba(37,35,38,0.2)] cursor-pointer"
                >
                  <span>Explore matched opportunities</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#17143F]" />
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
