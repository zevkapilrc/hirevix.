"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Copy,
  Check,
  ArrowRight,
  ShieldCheck,
  Target,
  Sliders,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { TemplatesHubNav } from "@/app/(marketing)/templates/components/TemplatesHubNav";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

interface SummaryTemplate {
  id: string;
  category: "fresher" | "early" | "senior" | "lead" | "switch";
  title: string;
  role: string;
  experienceLevel: string;
  formula: string;
  description: string;
  content: string;
  atsKeywords: string[];
}

const SUMMARIES: SummaryTemplate[] = [
  {
    id: "summary-senior-backend",
    category: "senior",
    title: "Senior Backend & Systems Engineer",
    role: "Senior Software Engineer (SDE-2 / Senior IC)",
    experienceLevel: "5+ Years Experience",
    formula: "Core Stack + High QPS Metric + Database Query Win + Target Competency",
    description: "Ideal for senior engineers targeting tier-1 tech or high-throughput fintech platforms. Eliminates generic self-praise.",
    content: `Senior Backend Engineer with 5+ years specializing in low-latency distributed systems using Go, Node.js, and PostgreSQL. At Razorpay, architected transactional routing services sustaining 14,000 requests/sec with 99.99% availability, and led composite indexing initiatives that reduced p99 query turnaround by 42%. Deep expertise in Redis distributed locks, ACID isolation levels, Kafka streaming, and containerized deployment across AWS EKS.`,
    atsKeywords: ["Go", "Distributed Systems", "PostgreSQL", "Redis", "Kafka", "AWS EKS", "p99 Latency", "ACID Transactions"],
  },
  {
    id: "summary-fullstack-frontend",
    category: "early",
    title: "Product-Focused Full-Stack Engineer",
    role: "Full Stack Engineer (1-4 Years)",
    experienceLevel: "2-4 Years Experience",
    formula: "TypeScript Ecosystem + Web Vitals Impact + Testing Automation + Team Ownership",
    description: "Highlights clean UI engineering, modular component systems, and performance tuning with tangible proof.",
    content: `Full Stack Engineer with 3 years of production experience building accessible, high-performance web applications in React 18, TypeScript, and Next.js. Authored design system component library at Zeta Suite achieving 100% WCAG 2.2 AA compliance, and engineered virtualized tables reducing mobile LCP from 3.2s to 1.1s. Experienced in automated test suites (Playwright, Jest), REST API integration with PostgreSQL, and CI/CD pipelines.`,
    atsKeywords: ["React 18", "TypeScript", "Next.js", "Tailwind CSS", "WCAG 2.2", "Playwright", "Web Vitals", "PostgreSQL"],
  },
  {
    id: "summary-campus-fresher",
    category: "fresher",
    title: "Computer Science Graduate / Fresher",
    role: "Associate Software Engineer / SDE-1",
    experienceLevel: "Fresh Graduate (2024-2025)",
    formula: "Degree & CGPA + Hackathon Win + Production Internship Impact + Primary Language Stack",
    description: "Designed for campus placements. Substitutes sparse tenure with strong CS fundamentals, competitive hackathons, and real internship code.",
    content: `B.Tech Computer Science graduate from NIT Trichy (8.9 CGPA) with proven foundations in Data Structures, Algorithms, and Object-Oriented Design. 1st place winner at Smart India Hackathon among 120 teams for real-time telemetry monitoring. Previous Software Engineering Intern at Razorpay, where I built 24 reusable checkout components in React and TypeScript, reducing bundle footprint by 28%. Fluent in Python, C++, and SQL with active open-source contributions.`,
    atsKeywords: ["Data Structures", "Algorithms", "React", "TypeScript", "Python", "SQL", "Git", "Docker"],
  },
  {
    id: "summary-staff-platform",
    category: "lead",
    title: "Staff Platform & Cloud Architect",
    role: "Staff Engineer / Engineering Manager",
    experienceLevel: "8+ Years Experience",
    formula: "Architectural Scope + Cost Optimization Metric + Org Mentorship + Cloud Scaling",
    description: "Presents architectural governance, cloud expenditure reductions, and organizational leadership impact.",
    content: `Staff Platform Architect with 9 years of experience leading cloud infrastructure and distributed platforms. Directed enterprise migration of 140 microservices to Kubernetes at Swiggy, reducing annualized AWS cloud spend by $380,000 while elevating release deployment frequency by 4x. Proven track record establishing observability standards (OpenTelemetry, Prometheus), disaster recovery automation, and mentoring 16 senior engineers.`,
    atsKeywords: ["Kubernetes", "Cloud Architecture", "AWS", "Terraform", "Cost Optimization", "Microservices", "OpenTelemetry", "Engineering Mentorship"],
  },
  {
    id: "summary-career-switcher",
    category: "switch",
    title: "Analytical Domain Switcher to Software Engineering",
    role: "Software Engineer (Career Transition)",
    experienceLevel: "Transition from Analytics / Finance",
    formula: "Analytical Domain Foundation + Modern Software Stack + Live Deployed Project + Problem Solving",
    description: "Positions prior industry expertise as a competitive advantage while confirming technical software engineering ability.",
    content: `Software Engineer combining 4 years of quantitative financial analysis with production full-stack engineering skills. Deployed real-time portfolio tracking application with Next.js, Node.js, and PostgreSQL currently serving 500+ active users. Brings deep analytical fluency in data modeling, reconciliation logic, and complex queries alongside modern TypeScript frontend and REST microservice architecture.`,
    atsKeywords: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Data Modeling", "REST APIs", "Financial Analysis", "Git"],
  },
];

export default function ProfessionalSummaryTemplatesPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const filtered = SUMMARIES.filter((s) => activeCategory === "all" || s.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] font-sans antialiased selection:bg-[#E8DFF0] selection:text-[#5F4A8B]">
      <MarketingNavbar />
      <TemplatesHubNav activeTab="summary" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        
        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-[28px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-10 shadow-xs mb-12 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-mono text-[11px] font-bold tracking-wider uppercase">
              <Target className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>6-Second Skim Verified &bull; Zero Fluff Summaries</span>
            </div>

            <h1 className="type-page-heading font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#28252D] tracking-tight leading-[1.15] m-0 text-balance">
              Professional summaries that clear the{" "}
              <span className="text-[#5F4A8B] underline decoration-[#5F4A8B]/30 underline-offset-8">
                recruiter skim.
              </span>
            </h1>

            <p className="font-sans text-sm sm:text-base text-[#575163] leading-relaxed max-w-2xl m-0 text-balance">
              Recruiters spend under 1.5 seconds on your opening summary. Structure it with our proven formula:
              Stack + Top Quantified Metric + Primary Competency.
            </p>
          </div>
        </section>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] w-fit mb-10">
          {[
            { id: "all", label: "All Summaries" },
            { id: "senior", label: "Senior & Staff IC" },
            { id: "early", label: "Early-Career (1-4 yrs)" },
            { id: "fresher", label: "Campus & Fresher" },
            { id: "switch", label: "Career Switchers" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === tab.id
                  ? "bg-[#5F4A8B] text-white shadow-sm font-bold"
                  : "text-[#575163] hover:text-[#28252D]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Summaries Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left items-stretch">
          {filtered.map((summary) => {
            const isCopied = copiedId === summary.id;

            return (
              <div
                key={summary.id}
                className="p-6 sm:p-7 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_2px_12px_rgba(23,20,63,0.03)] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6E1EC] mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono font-bold uppercase text-[#5F4A8B] tracking-wider">
                          {summary.experienceLevel}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-[#28252D] m-0">
                        {summary.title}
                      </h2>
                      <p className="text-xs text-[#575163] mt-1 m-0">
                        {summary.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(summary.id, summary.content)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer shrink-0 ${
                        isCopied
                          ? "bg-[#ECF5F0] text-[#10B981] border-[#ECFDF5]"
                          : "bg-[#F7F5F2] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#10B981]" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#575163]" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Formula Chip */}
                  <div className="mb-3 p-2.5 rounded-lg bg-[#E8DFF0] border border-[#E6E1EC] text-[11px] font-mono text-[#5F4A8B]">
                    <strong>Formula: </strong>{summary.formula}
                  </div>

                  {/* Summary Text Box */}
                  <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-xs text-[#28252D] leading-relaxed select-text font-mono text-[11.5px]">
                    &ldquo;{summary.content}&rdquo;
                  </div>

                  {/* Keywords */}
                  <div className="mt-4">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163] block mb-1.5">
                      ATS KEYWORD MATCHES:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {summary.atsKeywords.map((kw, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-6 pt-4 border-t border-[#E6E1EC] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[#575163]">
                    Google XYZ Formula
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      href={`/templates/studio?type=professional-summary&id=${encodeURIComponent(summary.id)}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] no-underline"
                    >
                      <span>Open in Studio</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/resume/builder"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#575163] hover:text-[#28252D] no-underline"
                    >
                      <span>Insert into Resume</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </main>

      <HirevixFooter />
    </div>
  );
}
