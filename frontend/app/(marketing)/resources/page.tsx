"use client";
import React from "react";
import Link from "next/link";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { BookOpen, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

const paths = [
  { name: "AI Engineer", level: "Advanced", desc: "Master prompt routing, vector search architecture, and LLM fine-tuning.", courses: "12 Modules", books: "3 Core Books" },
  { name: "Software Engineer", level: "Mid-Senior", desc: "Advanced systems engineering, design patterns, testing, and cloud deployment.", courses: "18 Modules", books: "4 Core Books" },
  { name: "ML Engineer", level: "Advanced", desc: "Data pipelines, deep neural networks, mathematical modelling, and model serving.", courses: "14 Modules", books: "5 Core Books" },
  { name: "Data Scientist", level: "Intermediate", desc: "Statistical validation, regression models, pandas, SQL scaling, and visualizations.", courses: "10 Modules", books: "2 Core Books" },
  { name: "Frontend Specialist", level: "Mid-Senior", desc: "Dynamic component architecture, performance optimization, and layout design systems.", courses: "15 Modules", books: "3 Core Books" },
  { name: "Backend Architect", level: "Senior", desc: "Distributed databases, system orchestration, scalability, caching, and rate limiting.", courses: "20 Modules", books: "4 Core Books" }
];

const articles = [
  { title: "Mastering the STAR Interview Format", date: "October 2026", cat: "Interview Practice", desc: "How to draft high-performance behavioral responses that score highest with hiring managers." },
  { title: "Optimizing Resumes for Workday ATS", date: "October 2026", cat: "Resume Tips", desc: "The formatting secrets to skip automatic filters and go direct to recruiters." },
  { title: "Negotiating Tech Compensation Packages", date: "September 2026", cat: "Career Strategy", desc: "Understanding stock parameters, vests, performance bonuses, and negotiation leverage models." }
];

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] font-sans selection:bg-[#FFFFFF] selection:text-[#5F4A8B] flex flex-col justify-between">
      <MarketingNavbar />

      <main id="main-content" className="flex-1 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden rounded-[28px] bg-[#FFFFFF] border border-[#E6E1EC] px-6 py-12 sm:p-14 shadow-xs mb-16">
          <HomeHeroBackdrop />
          <div className="relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center gap-4 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D]">
              <BookOpen className="w-3.5 h-3.5 text-[#28252D]" />
              <span>CAREER LEARNING HUB</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#28252D] tracking-tight leading-[1.1] m-0">
              Expert growth paths & <span className="text-[#28252D] italic font-serif">knowledge.</span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-[#536174] leading-relaxed max-w-xl mt-2 m-0">
              Acquire targeted competencies required to pass technical screens and clear coding loops with systematic, curated syllabus timelines.
            </p>
          </div>
        </section>

        {/* Learning Paths Grid */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#E6E1EC]">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#28252D] font-semibold">
                CURATED SYLLABUS TIMELINES
              </span>
              <h2 className="font-display text-2xl font-bold text-[#28252D] mt-1 m-0">
                Structured Technical Roadmaps
              </h2>
            </div>
            <Link href="/learning-roadmap" className="text-xs text-[#28252D] hover:underline font-semibold flex items-center gap-1">
              <span>View full roadmap tracker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paths.map((p, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs hover:shadow-xs hover:border-[#E6E1EC] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]">
                      {p.level}
                    </span>
                    <span className="text-xs text-[#758196] font-mono">{p.courses}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#28252D] mb-2 m-0">
                    {p.name} Roadmap
                  </h3>
                  <p className="text-xs text-[#536174] leading-relaxed m-0 mt-1">
                    {p.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E1EC] flex justify-between items-center">
                  <span className="text-xs font-medium text-[#758196]">{p.books} included</span>
                  <Link
                    href={`/learning-roadmap?role=${encodeURIComponent(p.name)}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white no-underline transition-colors shadow-2xs"
                  >
                    <span>Start path</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Latest Career Insights Section */}
        <section className="p-8 sm:p-12 rounded-3xl bg-[#F7F5F2] border border-[#E6E1EC]">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#E6E1EC]">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#28252D] font-semibold">
                EDITORIAL BRIEFINGS
              </span>
              <h2 className="font-display text-2xl font-bold text-[#28252D] mt-1 m-0">
                Latest Career & Interview Insights
              </h2>
            </div>
            <Link href="/about" className="text-xs text-[#28252D] hover:underline font-semibold">
              Read our manifesto →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-mono uppercase font-bold text-[#28252D] bg-[#FFFFFF] px-2 py-0.5 rounded-md">
                      {item.cat}
                    </span>
                    <span className="text-xs text-[#758196] font-mono">{item.date}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#28252D] mb-2 m-0">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#536174] leading-relaxed m-0">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E1EC]">
                  <Link
                    href="/resume/analyze"
                    className="text-xs font-semibold text-[#28252D] hover:text-[#28252D] transition-colors flex items-center gap-1.5 no-underline"
                  >
                    <span>Explore in diagnostic tool</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <HirevixFooter />
    </div>
  );
}
