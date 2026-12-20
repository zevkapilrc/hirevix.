"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { Briefcase, DollarSign, Target, Star, Bookmark, ExternalLink, ShieldAlert, CheckCircle2, Zap, ScanLine } from "lucide-react";
import Link from "next/link";
import JobMatchVisual from "@/src/components/visuals/JobMatchVisual";

const mockJobs = [
  { id: 1, role: "Senior AI Product Architect", company: "Zeta Suite", location: "Bengaluru, India (Hybrid)", salary: "₹34L - ₹48L", match: 94, missing: ["RLHF Models", "FastAPI Serving"], type: "Full-Time", remote: false },
  { id: 2, role: "Distributed Systems Engineer", company: "Razorpay", location: "Bengaluru / Remote", salary: "₹28L - ₹42L", match: 89, missing: ["Redis Cluster Ops", "WASM Bindings"], type: "Full-Time", remote: true },
  { id: 3, role: "Full Stack Design Systems Engineer", company: "Swiggy", location: "Bengaluru, India", salary: "₹26L - ₹38L", match: 91, missing: ["Tailwind V4 Alpha"], type: "Full-Time", remote: false },
];

export default function JobCenterPage() {
  const { isAnalyzed, resumeData } = useResume();
  const [savedJobs, setSavedJobs] = useState<number[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<number[]>([]);
  const [currentSalary, setCurrentSalary] = useState(1800000);
  const [expectedSalary, setExpectedSalary] = useState(2800000);

  if (!isAnalyzed) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center mb-6 text-[#28252D] shadow-xs">
          <Briefcase className="w-8 h-8 text-[#28252D]" />
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
          <span>JOB MATCH & REQUISITION RADAR</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight m-0 mb-3">
          Upload your resume first
        </h2>
        <p className="font-sans text-sm text-[#536174] leading-relaxed mb-6 m-0">
          Job Center uses your parsed resume data to match verified opportunities, identify skill gaps, and compute salary prediction models.
        </p>
        <Link
          href="/resume/analyze"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white no-underline shadow-xs transition-colors"
        >
          <ScanLine className="w-4 h-4" />
          <span>Start Free Resume Analysis</span>
        </Link>
      </div>
    );
  }

  const toggleSave = (id: number) => {
    setSavedJobs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleApply = (id: number) => {
    if (!appliedJobs.includes(id)) setAppliedJobs((prev) => [...prev, id]);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left">
      {/* Title */}
      <div className="grid lg:grid-cols-2 gap-8 items-center pb-6 border-b border-[#E6E1EC]">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
            <Briefcase className="w-3.5 h-3.5 text-[#28252D]" />
            <span>JOB CENTER & SALARY INTELLIGENCE</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#28252D] tracking-tight leading-tight m-0 mb-2">
            AI-Driven <span className="text-[#28252D] italic font-serif">Job Matchmaker</span>
          </h1>
          <p className="font-sans text-sm text-[#536174] leading-relaxed m-0">
            Targeted matches, salary prediction models, and applications tracking built directly from your verified profile context.
          </p>
        </div>
        <div className="flex justify-center">
          <JobMatchVisual compact />
        </div>
      </div>

      {/* Stats Pipeline */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Recommended", val: `${mockJobs.length}`, color: "#000000" },
          { label: "Saved Roles", val: `${savedJobs.length}`, color: "#245FA8" },
          { label: "Applied Stage", val: `${appliedJobs.length}`, color: "#18794E" },
          { label: "Offers Pending", val: "0", color: "#758196" },
        ].map((s) => (
          <div key={s.label} className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
            <div className="text-2xl font-black font-numbers mb-1" style={{ color: s.color }}>
              {s.val}
            </div>
            <div className="text-[10px] font-mono uppercase font-bold text-[#758196]">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left/Middle: Matches */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
              Top Matches For You
            </span>
            <span className="text-xs text-[#758196] font-mono">Sorted by Skill Overlap</span>
          </div>

          <div className="space-y-4">
            {mockJobs.map((job) => (
              <div
                key={job.id}
                className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs hover:shadow-xs transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#28252D] m-0">{job.role}</h3>
                    <div className="text-xs text-[#536174] mt-1 font-sans">
                      {job.company} · {job.location}
                    </div>
                  </div>

                  {/* Match Ring */}
                  <div className="flex flex-col items-center gap-1 bg-[#FFFFFF] px-3 py-1.5 rounded-xl border border-[#E6E1EC]">
                    <span className="text-lg font-black font-numbers text-[#18794E]">{job.match}%</span>
                    <span className="text-[9px] uppercase font-bold text-[#758196] font-mono">Match Fit</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs text-[#536174] pb-4 border-b border-[#E6E1EC]">
                  <span>
                    Target Comp: <strong className="text-[#28252D] font-mono">{job.salary}</strong>
                  </span>
                  {job.remote && (
                    <span className="text-[10px] bg-[#FFFFFF] text-[#18794E] px-2 py-0.5 rounded-full font-bold font-mono border border-[#E6E1EC]">
                      Remote Friendly
                    </span>
                  )}
                </div>

                {/* Gaps */}
                <div className="py-4">
                  <div className="text-[10px] font-mono uppercase font-bold text-[#758196] mb-2">
                    Missing Skill Targets to Close
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.missing.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={() => toggleSave(job.id)}
                    className="p-2 rounded-xl cursor-pointer transition-colors border border-[#E6E1EC] bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#28252D]"
                  >
                    <Bookmark
                      size={14}
                      className={savedJobs.includes(job.id) ? "text-[#28252D] fill-current" : "text-[#758196]"}
                    />
                  </button>

                  <button
                    onClick={() => handleApply(job.id)}
                    disabled={appliedJobs.includes(job.id)}
                    className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all border-none shadow-xs cursor-pointer ${
                      appliedJobs.includes(job.id)
                        ? "bg-[#FFFFFF] text-[#758196] cursor-not-allowed"
                        : "bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white"
                    }`}
                  >
                    {appliedJobs.includes(job.id) ? "Applied ✓" : "Track Application"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Salary Predictor Panel */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-6 sticky top-24">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D] block pb-2 border-b border-[#E6E1EC]">
              Salary Prediction Panel
            </span>

            {/* Input Sliders */}
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[#28252D]">Current Compensation</span>
                  <span className="font-mono font-bold text-[#28252D]">
                    ₹{(currentSalary / 100000).toFixed(1)} LPA
                  </span>
                </div>
                <input
                  type="range"
                  min="600000"
                  max="6000000"
                  step="100000"
                  value={currentSalary}
                  onChange={(e) => setCurrentSalary(Number(e.target.value))}
                  className="w-full accent-[#000000] cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[#28252D]">Expected Compensation</span>
                  <span className="font-mono font-bold text-[#18794E]">
                    ₹{(expectedSalary / 100000).toFixed(1)} LPA
                  </span>
                </div>
                <input
                  type="range"
                  min="800000"
                  max="8000000"
                  step="100000"
                  value={expectedSalary}
                  onChange={(e) => setExpectedSalary(Number(e.target.value))}
                  className="w-full accent-[#000000] cursor-pointer"
                />
              </div>
            </div>

            {/* Projections */}
            <div className="space-y-3 pt-4 border-t border-[#E6E1EC]">
              <div className="text-[10px] font-mono uppercase font-bold text-[#758196]">
                AI Market Comp Projections
              </div>

              {[
                { label: "Expected Next Jump", val: `₹${(expectedSalary / 100000).toFixed(1)} LPA` },
                { label: "3-Year Cumulative Proj", val: `₹${((expectedSalary * 1.35) / 100000).toFixed(1)} LPA` },
                { label: "5-Year Cumulative Proj", val: `₹${((expectedSalary * 1.8) / 100000).toFixed(1)} LPA` },
              ].map((p, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <span className="text-[#536174]">{p.label}</span>
                  <span className="font-mono font-bold text-[#28252D]">{p.val}</span>
                </div>
              ))}
            </div>

            {/* Market Comparison Index */}
            <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-2">
              <div className="text-[10px] font-mono uppercase font-bold text-[#28252D]">
                Market Comparison Benchmark
              </div>
              <div className="text-xs">
                <div className="font-semibold text-[#28252D]">Bengaluru Tech Tier-1</div>
                <div className="text-[11px] text-[#18794E] font-medium mt-0.5">+18% vs national average</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
