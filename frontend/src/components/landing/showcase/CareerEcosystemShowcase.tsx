"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  Route,
  BrainCircuit,
  ShieldCheck,
  Target,
  BookOpen,
  Mic,
  Search,
  Kanban,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Layers,
  Code2,
  Check,
  ChevronRight,
  Video,
} from "lucide-react";

export function CareerEcosystemShowcase() {
  return (
    <section id="career-ecosystem" className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E6E1EC] select-none text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] text-xs font-semibold uppercase tracking-wider shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
            <span>The Complete Career Operating System</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#28252D] tracking-tight leading-[1.12] font-sans m-0">
            More than a resume. <br />
            <span className="text-[#5F4A8B]">Your entire career journey.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#575163] leading-relaxed max-w-2xl mx-auto m-0">
            Hirevix. bridges document creation with real-world career progression: role exploration, verifiable skills, interview readiness, and application tracking in one unified platform.
          </p>
        </div>

        {/* ── WORKFLOW GROUP 1: Career Planning & Trajectory ── */}
        <div className="mb-8">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#575163] mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
            <span>Phase 01 · Role Calibration &amp; Trajectory</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* 1. Career Explorer (7 cols) */}
            <div className="lg:col-span-7 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-7 shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#28252D] m-0">
                        Career Explorer
                      </h3>
                      <p className="text-xs text-[#575163] mt-0.5 m-0">
                        Role taxonomy, competency requirements, and salary telemetry
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#E6F7F0] text-[#10B981] font-semibold">
                    1,200+ Roles
                  </span>
                </div>

                {/* Visual Telemetry Bars */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#28252D]">
                    <span>Target Role: Distributed Systems Engineer</span>
                    <span className="text-[#5F4A8B] font-mono">92% Baseline Match</span>
                  </div>

                  <div className="space-y-2">
                    {[
                      { skill: "Distributed Consensus & Raft", pct: 94, status: "Verified" },
                      { skill: "Go & High-Throughput Concurrency", pct: 90, status: "Verified" },
                      { skill: "Kafka & Event Streaming", pct: 86, status: "Verified" },
                      { skill: "Kubernetes Cluster Architecture", pct: 74, status: "In Progress" },
                    ].map((item, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-[11px] text-[#575163]">
                          <span>{item.skill}</span>
                          <span className="font-mono font-semibold text-[#28252D]">{item.pct}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E8DFF0] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#5F4A8B]"
                            style={{ width: `${item.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-3 border-t border-[#E6E1EC]">
                <Link
                  href="/career/explorer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] no-underline"
                >
                  <span>Explore Target Roles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* 2 & 3. Career Roadmap & Career Twin (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Career Roadmap */}
              <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] p-5 sm:p-6 shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                      <Route className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-[#28252D] m-0">Career Roadmap</h3>
                  </div>
                  <span className="text-[10px] font-mono text-[#5F4A8B] font-semibold bg-[#FFFFFF] px-2 py-0.5 rounded border border-[#E6E1EC]">
                    Milestones
                  </span>
                </div>
                <p className="text-xs text-[#575163] leading-relaxed mb-3">
                  Step-by-step quarterly targets connecting your current skill inventory to your next promotion or job transition.
                </p>
                <Link
                  href="/career/roadmap"
                  className="text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] inline-flex items-center gap-1 no-underline"
                >
                  <span>Open Roadmap</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {/* Career Twin */}
              <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] p-5 sm:p-6 shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                      <BrainCircuit className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-[#28252D] m-0">Career Twin</h3>
                  </div>
                  <span className="text-[10px] font-mono text-[#10B981] font-semibold bg-[#E6F7F0] px-2 py-0.5 rounded">
                    Peer Benchmark
                  </span>
                </div>
                <p className="text-xs text-[#575163] leading-relaxed mb-3">
                  Benchmark your real verified competencies against anonymous peer hiring criteria at tier-1 technology teams.
                </p>
                <Link
                  href="/career/twin"
                  className="text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] inline-flex items-center gap-1 no-underline"
                >
                  <span>Benchmark Career Twin</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

            </div>

          </div>
        </div>

        {/* ── WORKFLOW GROUP 2: Proof of Skills & Active Momentum ── */}
        <div className="mb-8">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#575163] mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
            <span>Phase 02 · Evidence, Missions &amp; Learning</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 4. Proof of Skill Passport */}
            <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 pb-3 border-b border-[#E6E1EC] mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#28252D] m-0">
                      Proof of Skill Passport
                    </h3>
                    <span className="text-[10px] text-[#10B981] font-semibold">
                      Verifiable Credentials
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#575163] leading-relaxed mb-4">
                  Move beyond unverified resume bullet points. Back your claims with GitHub commits, live demo URLs, and STAR proof evidence.
                </p>

                {/* Evidence Chip Visual */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#28252D]">
                    <span className="flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-[#5F4A8B]" />
                      <span>Raft Consensus In Go</span>
                    </span>
                    <span className="text-[10px] font-mono text-[#10B981]">Verified</span>
                  </div>
                  <div className="text-[10px] font-mono text-[#575163] truncate">
                    github.com/alexchen/raft-engine &bull; commit: 8f2b1a
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E6E1EC]">
                <Link
                  href="/career/skill-passport"
                  className="text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] inline-flex items-center gap-1 no-underline"
                >
                  <span>Open Skill Passport</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* 5. Adaptive Career Missions */}
            <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 pb-3 border-b border-[#E6E1EC] mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#28252D] m-0">
                      Adaptive Career Missions
                    </h3>
                    <span className="text-[10px] text-[#5F4A8B] font-semibold">
                      Weekly Momentum
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#575163] leading-relaxed mb-4">
                  Bite-sized, actionable tasks designed to close your identified skill gaps and strengthen your portfolio week after week.
                </p>

                {/* Active Mission Visual */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#28252D]">
                    <span>Mission: Docker Benchmarking</span>
                    <span className="text-[10px] font-mono text-[#5F4A8B] bg-[#FEF3C7] px-2 py-0.5 rounded">
                      +50 XP
                    </span>
                  </div>
                  <div className="text-[10px] text-[#575163] leading-relaxed">
                    Containerize sample Go service with multi-stage build under 25MB.
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E6E1EC]">
                <Link
                  href="/career/missions"
                  className="text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] inline-flex items-center gap-1 no-underline"
                >
                  <span>View Active Missions</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* 6. Learning Paths */}
            <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 pb-3 border-b border-[#E6E1EC] mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#28252D] m-0">
                      Learning Paths
                    </h3>
                    <span className="text-[10px] text-[#5F4A8B] font-semibold">
                      Targeted Upskilling
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#575163] leading-relaxed mb-4">
                  Curated technical and leadership tracks directly linked to missing requirements identified during your resume ATS audit.
                </p>

                {/* Path Visual */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#28252D]">
                    <span>Distributed Systems Foundations</span>
                    <span className="text-[10px] font-mono text-[#5F4A8B]">4 Modules</span>
                  </div>
                  <div className="text-[10px] text-[#575163]">
                    Covers consensus algorithms, event sourcing, and cache strategies.
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E6E1EC]">
                <Link
                  href="/learning/paths"
                  className="text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] inline-flex items-center gap-1 no-underline"
                >
                  <span>Explore Learning Tracks</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

          </div>
        </div>

        {/* ── WORKFLOW GROUP 3: Application Pipeline & Interview Arena ── */}
        <div>
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#575163] mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
            <span>Phase 03 · Pipeline, Interviews &amp; Offers</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* 7 & 8. Job Discovery & Application Tracker (6 cols) */}
            <div className="lg:col-span-6 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-7 shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                      <Kanban className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#28252D] m-0">
                        Application Tracker &amp; Job Pipeline
                      </h3>
                      <p className="text-xs text-[#575163] mt-0.5 m-0">
                        Visual Kanban pipeline from discovered roles to final offer
                      </p>
                    </div>
                  </div>
                </div>

                {/* Kanban Snapshot */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                      <span className="text-[10px] font-mono text-[#575163] block">Saved</span>
                      <span className="font-bold text-[#28252D]">4</span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                      <span className="text-[10px] font-mono text-[#575163] block">Applied</span>
                      <span className="font-bold text-[#28252D]">6</span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#E8DFF0] border border-[#E6E1EC]">
                      <span className="text-[10px] font-mono text-[#5F4A8B] block font-bold">Interview</span>
                      <span className="font-bold text-[#5F4A8B]">2</span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#E6F7F0] border border-[#ECFDF5]">
                      <span className="text-[10px] font-mono text-[#10B981] block font-bold">Offer</span>
                      <span className="font-bold text-[#10B981]">1</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-[#28252D]">Lead Cloud Infrastructure Architect</div>
                      <div className="text-[11px] text-[#575163]">FinTech Global &bull; Hybrid Bengaluru</div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-[#10B981] bg-[#E6F7F0] px-2 py-0.5 rounded">
                      94% Match
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-3 border-t border-[#E6E1EC] flex items-center justify-between">
                <Link
                  href="/jobs"
                  className="text-xs font-semibold text-[#575163] hover:text-[#28252D] no-underline"
                >
                  <span>Search Jobs</span>
                </Link>
                <Link
                  href="/jobs/tracker"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] no-underline"
                >
                  <span>Open Pipeline Tracker</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* 9 & 10. Interview Preparation & Mock Interviews (6 cols) */}
            <div className="lg:col-span-6 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-7 shadow-[0_4px_20px_-2px_rgba(23,20,63,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(16,46,39,0.08)] transition-all flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                      <Mic className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#28252D] m-0">
                        Interview Studio &amp; Mock Practice
                      </h3>
                      <p className="text-xs text-[#575163] mt-0.5 m-0">
                        Structured STAR answer crafting and realistic mock loops
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#E8DFF0] text-[#5F4A8B] font-semibold">
                    STAR Rubric
                  </span>
                </div>

                {/* Interview Preview Box */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#575163]">
                      Behavioral Prompt of the Day
                    </span>
                    <span className="text-[10px] font-mono text-[#10B981] font-bold">
                      15 min exercise
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-medium text-[#28252D] leading-relaxed">
                    &quot;Describe a situation where an architectural decision had to be defended against pushback under tight production deadlines.&quot;
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#575163]">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Includes STAR structured rubric evaluation</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-3 border-t border-[#E6E1EC] flex items-center justify-between">
                <Link
                  href="/interview/mock"
                  className="text-xs font-semibold text-[#575163] hover:text-[#28252D] no-underline"
                >
                  <span>Mock Simulations</span>
                </Link>
                <Link
                  href="/interview/prep"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] no-underline"
                >
                  <span>Launch Answer Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default CareerEcosystemShowcase;

