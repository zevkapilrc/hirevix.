"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Search,
  FileText,
  Zap,
  Check,
  Cpu,
  Target,
  BarChart3,
  Flame,
} from "lucide-react";

export default function ResumeIntelligenceSplitSection() {
  const [activeTab, setActiveTab] = useState<"after" | "before">("after");

  return (
    <section className="py-20 lg:py-28 bg-slate-50/70 text-[#28252D] border-b border-slate-200/80 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-burgundy-100/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F7FC] border border-[#E6ECF7] text-xs font-semibold text-[#28252D]">
            <Sparkles size={13} className="text-[#28252D]" />
            <span>AI Resume Intelligence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#28252D] leading-tight">
            Engineered to pass every ATS parser.{" "}
            <span className="text-[#28252D]">
              Guaranteed.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#7E778B] leading-relaxed max-w-2xl mx-auto">
            Top recruiters spend 6 seconds scanning your resume. Our deterministic 28-point intelligence engine guarantees you stand out before the human ever sees it.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Card 1 (Large - 7 cols): Live ATS Audit & Scoring Engine */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-900/5 flex flex-col justify-between hover:border-[#E6E1EC] transition-all duration-300 group">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E6E1EC]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7FC] text-[#28252D] flex items-center justify-center font-bold">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#28252D]">Deterministic ATS Audit</h3>
                    <p className="text-xs text-[#7E778B]">Real-time scan against 28 parsing rules</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECF5F0] border border-emerald-200/60 text-[#16A34A] text-xs font-semibold">
                  <CheckCircle2 size={13} />
                  <span>96% ATS Score</span>
                </div>
              </div>

              {/* Progress Gauges */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-[#FFFFFF] p-3.5 rounded-2xl border border-[#E6E1EC]">
                  <div className="text-[11px] font-medium text-[#7E778B] mb-1">Keywords</div>
                  <div className="text-xl font-black text-navy-900">98%</div>
                  <div className="w-full bg-[#E6E1EC] h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-navy-900 h-full rounded-full w-[98%]" />
                  </div>
                </div>

                <div className="bg-[#FFFFFF] p-3.5 rounded-2xl border border-[#E6E1EC]">
                  <div className="text-[11px] font-medium text-[#7E778B] mb-1">Impact (X-Y-Z)</div>
                  <div className="text-xl font-black text-forest-600">94%</div>
                  <div className="w-full bg-[#E6E1EC] h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-sage-600 h-full rounded-full w-[94%]" />
                  </div>
                </div>

                <div className="bg-[#FFFFFF] p-3.5 rounded-2xl border border-[#E6E1EC]">
                  <div className="text-[11px] font-medium text-[#7E778B] mb-1">Formatting</div>
                  <div className="text-xl font-black text-emerald-600">100%</div>
                  <div className="w-full bg-[#E6E1EC] h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-emerald-600 h-full rounded-full w-[100%]" />
                  </div>
                </div>
              </div>

              {/* Interactive Audit Checklist */}
              <div className="space-y-2.5">
                {[
                  {
                    rule: "Single-Column Flow Integrity",
                    status: "PASS",
                    desc: "Zero multi-column table collisions detected on Workday parser.",
                  },
                  {
                    rule: "Quantified Metrics Verified",
                    status: "PASS",
                    desc: "Found 4 Google XYZ impact points with $, % or latency numbers.",
                  },
                  {
                    rule: "Contact & Portfolio OCR Extractable",
                    status: "PASS",
                    desc: "Clean email, LinkedIn URL, and GitHub handle parsed without errors.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/70 border border-[#E6E1EC] hover:bg-navy-50/40 transition-colors"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#ECF5F0] text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#28252D]">{item.rule}</span>
                        <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-wider">
                          {item.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#7E778B] mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E6E1EC] flex items-center justify-between">
              <span className="text-xs text-[#7E778B]">Every check is backed by verifiable document coordinates.</span>
              <Link
                href="/resume-ai"
                className="text-xs font-semibold text-navy-900 hover:text-navy-950 inline-flex items-center gap-1 no-underline"
              >
                <span>Run Free ATS Audit</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Card 2 (5 cols): Before vs After AI Rewrite */}
          <div className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-900/5 flex flex-col justify-between hover:border-sage-300 transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-forest-600 flex items-center justify-center font-bold">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#28252D]">AI Bullet Rewriter</h3>
                    <p className="text-xs text-[#7E778B]">Instant metric transformation</p>
                  </div>
                </div>

                {/* Switch Toggle */}
                <div className="flex items-center bg-[#FFFFFF] p-1 rounded-full text-[11px] font-semibold">
                  <button
                    onClick={() => setActiveTab("before")}
                    className={`px-3 py-1 rounded-full transition-all cursor-pointer border-none ${
                      activeTab === "before" ? "bg-[#FFFFFF] text-[#28252D] shadow-xs" : "bg-transparent text-[#7E778B]"
                    }`}
                  >
                    Before
                  </button>
                  <button
                    onClick={() => setActiveTab("after")}
                    className={`px-3 py-1 rounded-full transition-all cursor-pointer border-none ${
                      activeTab === "after" ? "bg-gradient-to-r from-navy-900 to-violet-600 text-white shadow-xs" : "bg-transparent text-[#7E778B]"
                    }`}
                  >
                    After AI
                  </button>
                </div>
              </div>

              {/* Before/After Box */}
              <div className="mt-4">
                {activeTab === "before" ? (
                  <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200/60 text-left space-y-2.5 animate-in fade-in-50 duration-200">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B74747]">
                      <AlertTriangle size={13} />
                      <span>Weak & Passive (ATS Score: 48)</span>
                    </div>
                    <p className="text-xs text-[#575163] leading-relaxed italic">
                      &ldquo;Worked on optimizing database queries and helped our backend team improve application performance.&rdquo;
                    </p>
                    <div className="text-[11px] text-rose-600/90 font-medium">
                      &times; Lacks metrics &times; Missing technologies &times; Weak verb &quot;worked on&quot;
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-burgundy-50/80 to-violet-50/60 border border-navy-200/80 text-left space-y-2.5 animate-in fade-in-50 duration-200">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-navy-950">
                      <Sparkles size={13} />
                      <span>High Impact (ATS Score: 98)</span>
                    </div>
                    <p className="text-xs text-[#575163] leading-relaxed font-medium">
                      &ldquo;Engineered distributed Redis caching layers and indexed PostgreSQL queries, slasing p99 API latency by 42% across 3.2M daily active requests.&rdquo;
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="px-2 py-0.5 rounded-md bg-burgundy-100 text-navy-950 text-[10px] font-semibold">
                        +42% Latency
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#E8DFF0] text-forest-700 text-[10px] font-semibold">
                        Redis / PostgreSQL
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#ECF5F0] text-[#287A55] text-[10px] font-semibold">
                        3.2M Daily Scale
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-5 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-left space-y-2">
                <div className="text-xs font-bold text-[#28252D] flex items-center gap-1.5">
                  <Target size={14} className="text-navy-900" />
                  <span>Google X-Y-Z Formula Automation</span>
                </div>
                <p className="text-xs text-[#7E778B] leading-relaxed">
                  &ldquo;Accomplished [X] as measured by [Y], by doing [Z]&rdquo; - our AI rewrites every single point using the exact formula used by FAANG recruiters.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E6E1EC]">
              <Link
                href="/resume-ai"
                className="w-full py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors no-underline"
              >
                <span>Try Bullet Optimizer Free</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Card 3 (4 cols): Real-Time Job Tailoring */}
          <div className="lg:col-span-4 bg-[#FFFFFF] rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-900/5 hover:border-burgundy-300 transition-all duration-300 text-left">
            <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center font-bold mb-4">
              <Target size={20} />
            </div>
            <h3 className="text-base font-bold text-[#28252D] mb-1.5">Job Match Scanner</h3>
            <p className="text-xs text-[#7E778B] leading-relaxed mb-4">
              Paste any job description. Hirevix. highlights exact missing keywords and computes your instant match probability.
            </p>
            <div className="p-3 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#7E778B]">Senior Software Engineer</span>
                <span className="text-navy-900">89% Match</span>
              </div>
              <div className="w-full bg-[#E6E1EC] h-1.5 rounded-full overflow-hidden">
                <div className="bg-navy-900 h-full rounded-full w-[89%]" />
              </div>
              <div className="text-[11px] text-[#7E778B] pt-1">
                Suggested additions: <span className="text-navy-900 font-semibold">GraphQL, Kubernetes, CI/CD</span>
              </div>
            </div>
          </div>

          {/* Card 4 (4 cols): Enterprise ATS Compliance */}
          <div className="lg:col-span-4 bg-[#FFFFFF] rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-900/5 hover:border-burgundy-300 transition-all duration-300 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#ECF5F0] text-emerald-600 flex items-center justify-center font-bold mb-4">
              <CheckCircle2 size={20} />
            </div>
            <h3 className="text-base font-bold text-[#28252D] mb-1.5">100% Parser Safe</h3>
            <p className="text-xs text-[#7E778B] leading-relaxed mb-4">
              Built specifically to bypass parsing glitches in Workday, Greenhouse, Taleo, and Lever.
            </p>
            <div className="space-y-2">
              {["No hidden text traps", "Standardized section headers", "Clean font metadata"].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-[#575163] font-medium">
                  <Check size={14} className="text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 5 (4 cols): 30+ Tailored PDF Exports */}
          <div className="lg:col-span-4 bg-[#FFFFFF] rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-900/5 hover:border-burgundy-300 transition-all duration-300 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-forest-600 flex items-center justify-center font-bold mb-4">
              <FileText size={20} />
            </div>
            <h3 className="text-base font-bold text-[#28252D] mb-1.5">Pixel-Perfect PDF Export</h3>
            <p className="text-xs text-[#7E778B] leading-relaxed mb-4">
              Export vector PDFs with selectable text that look flawless on both digital screens and printed pages.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#575163] text-xs font-semibold">
                PDF
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#575163] text-xs font-semibold">
                DOCX
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-navy-50 text-navy-900 text-xs font-semibold">
                Live URL
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
