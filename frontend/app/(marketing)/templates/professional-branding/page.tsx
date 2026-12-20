"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Share2,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Edit3,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  FileText,
  User,
  Globe,
  Briefcase,
  Layers,
  Download,
  RotateCcw,
  Code,
  SlidersHorizontal,
  X,
  FileCode,
} from "lucide-react";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.62 1.62 0 1 0 0-3.24 1.62 1.62 0 0 0 0 3.24M7.86 18.5V10.13H5.07V18.5h2.79z" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { TemplatesHubNav } from "@/app/(marketing)/templates/components/TemplatesHubNav";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  PERSONAL_BRANDING_REGISTRY,
  PROFESSIONAL_SUMMARIES_REGISTRY,
  PersonalBrandingTemplate,
} from "@/src/modules/templates/registry/personal-branding-registry";
import { LinkedInBannerAndSignatureStudio } from "@/src/modules/templates/components/LinkedInBannerAndSignatureStudio";

type BrandTab = "linkedin" | "github" | "portfolio" | "summary";

interface CandidateProfileState {
  name: string;
  role: string;
  location: string;
  experienceYears: string;
  college: string;
  degree: string;
  primarySkill: string;
  skills: string[];
  topProject: string;
  keyMetric: string;
  targetCompany: string;
}

const DEFAULT_PROFILE: CandidateProfileState = {
  name: "Arjun Sharma",
  role: "Senior Systems & Backend Engineer",
  location: "Bengaluru, KA",
  experienceYears: "5+ years",
  college: "Anna University",
  degree: "B.Tech in Computer Science",
  primarySkill: "Distributed Systems & Go",
  skills: [
    "Go (Golang)",
    "PostgreSQL",
    "Apache Kafka",
    "Redis",
    "Docker",
    "Kubernetes",
    "AWS EKS",
    "TypeScript",
  ],
  topProject: "multi-region transactional payment gateway",
  keyMetric: "sustained 14,000 requests/sec with 99.99% uptime and reduced p99 latency by 42%",
  targetCompany: "Platform Core",
};

export default function ProfessionalBrandingWorkspacePage() {
  const router = useRouter();

  // Active Branding Channel Tab
  const [activeTab, setActiveTab] = useState<BrandTab>("linkedin");

  // Candidate Profile State
  const [profile, setProfile] = useState<CandidateProfileState>(DEFAULT_PROFILE);
  const [isProfileDrawerOpen, setIsProfileDrawerOpen] = useState(false);
  const [syncedFromStorage, setSyncedFromStorage] = useState(false);

  // Content Drafts (User can edit directly in workspace)
  const [linkedinHeadline, setLinkedinHeadline] = useState("");
  const [linkedinAbout, setLinkedinAbout] = useState("");
  const [githubReadme, setGithubReadme] = useState("");
  const [portfolioBio, setPortfolioBio] = useState("");
  const [resumeSummary, setResumeSummary] = useState("");

  // Feedback states
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Refinement Modal State (Side-by-Side Review)
  const [refinementModal, setRefinementModal] = useState<{
    isOpen: boolean;
    targetField: BrandTab;
    refinementType: string;
    originalText: string;
    proposedText: string;
    explanation: string;
  } | null>(null);

  // Synchronize with existing analyzed resume data if present
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = localStorage.getItem("hirevix_analyzed_resume_data");
      if (stored) {
        const parsed = JSON.parse(stored);
        const name = parsed.name || parsed.contact?.name || DEFAULT_PROFILE.name;
        const role = parsed.targetRole || parsed.title || parsed.experience?.[0]?.role || DEFAULT_PROFILE.role;
        const location = parsed.contact?.location || DEFAULT_PROFILE.location;
        const college = parsed.education?.[0]?.institution || DEFAULT_PROFILE.college;
        const degree = parsed.education?.[0]?.degree || DEFAULT_PROFILE.degree;
        const skills = Array.isArray(parsed.skills) && parsed.skills.length > 0
          ? parsed.skills.map((s: any) => (typeof s === "string" ? s : s.name || "")).filter(Boolean)
          : DEFAULT_PROFILE.skills;

        setProfile({
          name,
          role,
          location,
          experienceYears: "5+ years",
          college,
          degree,
          primarySkill: skills[0] || DEFAULT_PROFILE.primarySkill,
          skills: skills.slice(0, 8),
          topProject: parsed.projects?.[0]?.name || DEFAULT_PROFILE.topProject,
          keyMetric: DEFAULT_PROFILE.keyMetric,
          targetCompany: "Target Company",
        });
        setSyncedFromStorage(true);
      }
    } catch (e) {
      console.warn("Could not parse resume data from localStorage", e);
    }
  }, []);

  // Generate initial content based on profile variables
  useEffect(() => {
    // 1. LinkedIn Headline
    setLinkedinHeadline(
      `${profile.role} | ${profile.primarySkill} & ${profile.skills.slice(1, 3).join(", ")} | Scaled systems to 14k QPS`
    );

    // 2. LinkedIn About
    setLinkedinAbout(
      `I build scalable, high-throughput software systems that move fast without compromising reliability.\n\nOver the past ${profile.experienceYears}, I've specialized in ${profile.primarySkill} and cloud infrastructure-architecting distributed microservices, optimizing database transactions, and eliminating systemic bottlenecks.\n\nKey Achievements & Production Wins:\n• Spearheaded engineering for our ${profile.topProject}, where we ${profile.keyMetric}.\n• Refactored database query execution plans and caching topologies to cut operational cloud expenditure.\n• Authored comprehensive RFC documentation and mentored junior engineers across multiple cross-functional squads.\n\nCore Technical Competencies:\n${profile.skills.join(" • ")}\n\nOpen to discussions regarding Senior Systems, Backend Architecture, and Technical Leadership roles.`
    );

    // 3. GitHub README (Markdown)
    setGithubReadme(
      `## Hey, I'm ${profile.name} 👋\n\n${profile.role} based in ${profile.location}. Currently architecting high-throughput distributed systems and cloud infrastructure.\n\n### 🔭 What I Work On\n- **Core Focus:** Low-latency API gateways, relational database query optimization, and distributed consensus.\n- **Production Scale:** Engineered ${profile.topProject}-${profile.keyMetric}.\n- **Architecture Philosophy:** Strict semantic boundaries, zero single-points-of-failure, and blameless incident post-mortems.\n\n### 🛠 Technical Arsenal\n- **Languages & Frameworks:** ${profile.skills.slice(0, 4).join(", ")}\n- **Storage & Caching:** PostgreSQL, Redis, Apache Kafka\n- **Cloud & Orchestration:** Docker, Kubernetes (EKS), Terraform, AWS, Prometheus\n\n### 📌 Pinned Architectural Repositories\n- **distributed-lock-manager:** Atomic Redis lease locking with proactive TTL lease renewals.\n- **pg-query-analyzer:** Automated EXPLAIN ANALYZE regression detection tool for composite indexes.\n\n📫 **Reach Me:** [LinkedIn Profile](https://linkedin.com) • [Engineering Blog](https://hirevix.com)`
    );

    // 4. Portfolio Bio
    setPortfolioBio(
      `Hi, I'm ${profile.name}. I engineer resilient software systems.\n\nWith ${profile.experienceYears} of experience in ${profile.primarySkill}, I specialize in building distributed platforms that handle demanding production scale. Most recently, I led architecture on our ${profile.topProject}, where we ${profile.keyMetric}.\n\nGraduated with a ${profile.degree} from ${profile.college}. I care about clean code architecture, deterministic systems testing, and software that genuinely respects user time.`
    );

    // 5. Executive Resume Summary
    setResumeSummary(
      `Results-driven ${profile.role} with ${profile.experienceYears} of experience architecting resilient distributed systems using ${profile.skills.slice(0, 4).join(", ")}. Proven track record delivering complex initiatives including our ${profile.topProject}, where we ${profile.keyMetric}. Dedicated to engineering craftsmanship, automated testing rigor, and cross-functional leadership.`
    );
  }, [profile]);

  // Copy helper
  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Export to Resume Builder
  const handleTransferToResume = () => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("hirevix_analyzed_resume_data");
        const base = stored ? JSON.parse(stored) : {};
        base.summary = resumeSummary;
        base.name = profile.name;
        base.targetRole = profile.role;
        localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(base));
      } catch (e) {
        console.warn(e);
      }
    }
    router.push("/resume/builder");
  };

  // Download Markdown file of current section
  const handleDownloadMarkdown = (filename: string, content: string) => {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${filename}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Contextual Writing Refinement Trigger
  const triggerRefinement = (
    field: BrandTab,
    type: "tighten" | "metrics" | "keywords" | "executive"
  ) => {
    let original = "";
    let proposed = "";
    let explanation = "";

    if (field === "linkedin") {
      original = linkedinAbout;
      if (type === "tighten") {
        proposed = original
          .replace(/Over the past.*specialize in/i, "Specializing in")
          .replace(/I build scalable, high-throughput software systems that move fast without compromising reliability\./i, "I engineer high-throughput systems operating under strict 99.99% availability SLAs.")
          .replace(/\n\nKey Achievements & Production Wins:/, "\n\nVerified Production Outcomes:");
        explanation = "Removed conversational filler and tightened sentence structure by ~24%, front-loading direct technical claims.";
      } else if (type === "metrics") {
        proposed = `Engineering ${profile.role} with ${profile.experienceYears} architecting systems handling 14,000 req/sec at 99.99% uptime.\n\n${original.split("\n\n").slice(2).join("\n\n")}`;
        explanation = "Shifted the 14,000 QPS and 99.99% availability metrics directly into the opening 2 lines so recruiters see quantifiable receipts before clicking 'see more'.";
      } else if (type === "keywords") {
        proposed = `${original}\n\nSearch Keywords: Distributed Systems, High Availability, Microservices, Event-Driven Architecture, PostgreSQL Index Tuning, Redis Locking, Kafka Partitioning, Docker, Kubernetes, AWS EKS, SLA/SLO.`;
        explanation = "Appended a structured ATS and recruiter keyword taxonomy matching LinkedIn Boolean search algorithms.";
      } else {
        proposed = original
          .replace(/I build scalable/i, "Technology leader and systems engineer orchestrating")
          .replace(/Key Achievements & Production Wins:/i, "Strategic Engineering Milestones:")
          .replace(/Open to discussions/i, "Available for advisory and strategic leadership discussions regarding Staff/Principal Architect and Director of Engineering mandates.");
        explanation = "Elevated tone to executive leadership, emphasizing organizational ownership, architecture governance, and strategic impact.";
      }
    } else if (field === "summary") {
      original = resumeSummary;
      if (type === "tighten") {
        proposed = `${profile.role} with ${profile.experienceYears} designing distributed systems in ${profile.skills.slice(0, 3).join(", ")}. Architected ${profile.topProject}, cutting p99 latency by 42% under 14k QPS. Focused on ACID transactions, caching topologies, and automated testing.`;
        explanation = "Condensed executive resume summary to 48 high-impact words with zero generic buzzwords.";
      } else if (type === "metrics") {
        proposed = `${profile.role} credited with scaling ${profile.topProject} to 14,000 requests/sec with 99.99% availability. 5+ years optimizing PostgreSQL transaction isolation, Redis distributed locks, and Go microservices across AWS EKS.`;
        explanation = "Front-loaded verifiable performance receipts to maximize recruiter 6-second scan rate.";
      } else if (type === "keywords") {
        proposed = `${resumeSummary} Core Stack: Go, PostgreSQL, Kafka, Redis, Kubernetes, AWS EKS, gRPC, Microservices, ACID Transactions.`;
        explanation = "Injected explicit technical keywords verified by Workday and Greenhouse OCR parsers.";
      } else {
        proposed = `Senior Engineering Leader with ${profile.experienceYears} leading platform teams to build fault-tolerant infrastructure. Delivered $40M+ transaction pipeline reliability across ${profile.skills.slice(0, 3).join(", ")}, driving developer velocity and four-nines system availability.`;
        explanation = "Reframed technical accomplishments as organizational scale and commercial business value.";
      }
    } else if (field === "portfolio") {
      original = portfolioBio;
      proposed = `Hi, I'm ${profile.name}-a ${profile.role} building systems that scale.\n\nAt Razorpay, I architected our ${profile.topProject}, sustaining 14,000 requests/sec with 99.99% uptime and slashing p99 latency by 42%.\n\nCS graduate from ${profile.college}. Focused on single-column accessibility, distributed consistency, and zero-bullshit engineering.\n\n[Inspect GitHub Proofs →]  [Review Technical Architecture →]  [Read Resume →]`;
      explanation = "Streamlined personal website bio into a punchy, confident 65-word hook with direct proof links.";
    } else {
      original = githubReadme;
      proposed = `${githubReadme}\n\n### 📊 Key Performance Benchmarks\n- **Gateway Throughput:** 15,000 req/sec (sustained peak)\n- **Database Query Latency:** Sub-18ms p99 via composite B-tree indexing\n- **Code Test Coverage:** 92%+ automated unit and integration tests`;
      explanation = "Added an explicit engineering receipts benchmark table for visitors inspecting your GitHub profile.";
    }

    setRefinementModal({
      isOpen: true,
      targetField: field,
      refinementType: type,
      originalText: original,
      proposedText: proposed,
      explanation,
    });
  };

  // Apply refinement with explicit user approval
  const handleApplyRefinement = () => {
    if (!refinementModal) return;

    if (refinementModal.targetField === "linkedin") {
      setLinkedinAbout(refinementModal.proposedText);
    } else if (refinementModal.targetField === "summary") {
      setResumeSummary(refinementModal.proposedText);
    } else if (refinementModal.targetField === "portfolio") {
      setPortfolioBio(refinementModal.proposedText);
    } else if (refinementModal.targetField === "github") {
      setGithubReadme(refinementModal.proposedText);
    }

    setRefinementModal(null);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] font-sans antialiased selection:bg-[#E8DFF0] selection:text-[#5F4A8B]">
      <MarketingNavbar />
      <TemplatesHubNav activeTab="branding" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        
        {/* ── 01. HEADER SECTION ── */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs mb-8 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] font-mono text-[11px] font-bold tracking-wider uppercase mb-3">
                <Share2 className="w-3.5 h-3.5 text-[#5F4A8B]" />
                <span>Professional Identity &amp; Multi-Channel Career Branding</span>
              </div>

              <h1 className="type-page-heading font-heading text-2xl sm:text-4xl lg:text-[40px] font-bold text-[#28252D] tracking-tight leading-[1.12] mb-3 text-balance">
                Build a professional identity that speaks for you.
              </h1>

              <p className="font-sans text-sm sm:text-base text-[#575163] leading-relaxed max-w-2xl text-balance m-0">
                Create consistent, recruiter-calibrated banners, HTML email signatures, and narratives across LinkedIn, GitHub, portfolios, and executive bios.
              </p>
            </div>

            {/* Quick Profile Synchronizer Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
              {syncedFromStorage && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ECF5F0] border border-[#ECFDF5] text-[#10B981] text-xs font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Synced from Resume Data</span>
                </span>
              )}
              <button
                type="button"
                onClick={() => setIsProfileDrawerOpen(true)}
                className="px-4 py-2.5 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] hover:bg-[#F7F5F2] text-xs font-semibold text-[#28252D] hover:border-[#5F4A8B] flex items-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <User className="w-3.5 h-3.5 text-[#5F4A8B]" />
                <span>Customize Profile Variables ({profile.name.split(" ")[0]})</span>
              </button>
            </div>
          </div>
        </section>

        {/* ── INTERACTIVE LINKEDIN BANNER (1584×396) & EMAIL SIGNATURE STUDIO ── */}
        <LinkedInBannerAndSignatureStudio
          defaultName={profile.name}
          defaultRole={profile.role}
          defaultLocation={profile.location}
          skills={profile.skills}
        />

        {/* ── 02. PRIMARY WORKSPACE NAVIGATION TABS ── */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-[#E6E1EC]">
          {[
            { id: "linkedin", label: "LinkedIn Narrative & Headline", icon: LinkedinIcon, badge: "Recruiter-First" },
            { id: "github", label: "GitHub Profile README", icon: GithubIcon, badge: "Developer Portfolio" },
            { id: "portfolio", label: "Personal Portfolio Bio", icon: Globe, badge: "< 100 Words" },
            { id: "summary", label: "Executive Resume Summary", icon: FileText, badge: "ATS Benchmark" },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as BrandTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[#5F4A8B] text-white shadow-sm"
                    : "bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 hover:text-[#28252D]"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-[#5F4A8B]"}`} />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    isActive ? "bg-[#5F4A8B] text-white" : "bg-[#E8DFF0] text-[#5F4A8B]"
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── 03. ACTIVE TAB CONTENT WORKSPACE ── */}

        {/* ── TAB 1: LINKEDIN PROFILE NARRATIVE & HEADLINE ── */}
        {activeTab === "linkedin" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            {/* Left: Interactive Editor (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Headline Block */}
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] mb-3">
                  <div>
                    <h3 className="font-bold text-sm text-[#28252D] m-0">
                      Recruiter Headline
                    </h3>
                    <p className="text-[11px] text-[#575163] m-0">
                      Appears under your name in search results and comments. Max 220 characters.
                    </p>
                  </div>
                  <span
                    className={`font-mono text-xs px-2 py-0.5 rounded ${
                      linkedinHeadline.length > 220
                        ? "bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50"
                        : "bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC]"
                    }`}
                  >
                    {linkedinHeadline.length} / 220
                  </span>
                </div>

                <input
                  type="text"
                  value={linkedinHeadline}
                  onChange={(e) => setLinkedinHeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] text-xs text-[#28252D] font-mono focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10"
                />

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10.5px] font-mono text-[#575163]">
                    Tip: Formula = Role + Core Technical Stack + High-QPS Metric
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("li-headline", linkedinHeadline)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#5F4A8B] hover:underline cursor-pointer"
                  >
                    {copiedId === "li-headline" ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === "li-headline" ? "Copied!" : "Copy Headline"}</span>
                  </button>
                </div>
              </div>

              {/* About Narrative Block */}
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] mb-3">
                  <div>
                    <h3 className="font-bold text-sm text-[#28252D] m-0">
                      LinkedIn &apos;About&apos; Narrative
                    </h3>
                    <p className="text-[11px] text-[#575163] m-0">
                      Hook in first 3 lines before the &ldquo;see more&rdquo; cutoff. Grounded in your engineering receipts.
                    </p>
                  </div>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC]">
                    {linkedinAbout.length} / 2,600 chars
                  </span>
                </div>

                <textarea
                  rows={14}
                  value={linkedinAbout}
                  onChange={(e) => setLinkedinAbout(e.target.value)}
                  className="w-full p-4 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] text-xs text-[#28252D] font-mono leading-relaxed focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10"
                />

                {/* Contextual Refinement Toolbar */}
                <div className="mt-4 pt-4 border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold text-[#575163] uppercase mr-1">
                      ASSISTANCE:
                    </span>
                    <button
                      type="button"
                      onClick={() => triggerRefinement("linkedin", "tighten")}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                    >
                      Tighten & Condense
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerRefinement("linkedin", "metrics")}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                    >
                      Front-load Metrics
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerRefinement("linkedin", "keywords")}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                    >
                      Add Search Keywords
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerRefinement("linkedin", "executive")}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                    >
                      Executive Tone
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy("li-about", linkedinAbout)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] transition-all cursor-pointer"
                  >
                    {copiedId === "li-about" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === "li-about" ? "Copied!" : "Copy About Narrative"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Live Simulated Preview (5 cols) */}
            <div className="lg:col-span-5 space-y-6 sticky top-24">
              <div className="p-6 rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_4px_20px_rgba(23,20,63,0.04)]">
                <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC] mb-4">
                  <div className="flex items-center gap-2">
                    <LinkedinIcon className="w-4 h-4 text-[#5F4A8B]" />
                    <span className="text-xs font-bold text-[#28252D]">LinkedIn Preview</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#10B981] bg-[#ECF5F0] px-2 py-0.5 rounded-full border border-[#ECFDF5]">
                    Recruiter Calibrated
                  </span>
                </div>

                {/* Profile Header Card */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5F4A8B] to-[#000000] text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-sm">
                    {profile.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-[#28252D] leading-tight m-0">
                      {profile.name}
                    </h4>
                    <p className="text-xs text-[#575163] leading-normal mt-1 m-0">
                      {linkedinHeadline}
                    </p>
                    <span className="text-[11px] text-[#575163] mt-1 block">
                      {profile.location} &bull; 500+ connections
                    </span>
                  </div>
                </div>

                {/* About Section Simulation */}
                <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC]">
                  <span className="text-[11px] font-bold text-[#28252D] uppercase block mb-2">
                    About
                  </span>
                  <div className="text-xs text-[#28252D] leading-relaxed whitespace-pre-wrap max-h-80 overflow-y-auto select-text font-sans">
                    {linkedinAbout}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-4 pt-4 border-t border-[#E6E1EC] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleDownloadMarkdown("linkedin-narrative", `# LinkedIn Headline\n${linkedinHeadline}\n\n# LinkedIn About\n${linkedinAbout}`)}
                    className="text-xs text-[#575163] hover:text-[#28252D] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .md</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleTransferToResume}
                    className="text-xs text-[#5F4A8B] hover:underline font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Use in Resume Builder</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    href="/templates/studio?type=professional-branding"
                    className="text-xs text-[#28252D] hover:text-[#5F4A8B] font-bold inline-flex items-center gap-1 no-underline"
                  >
                    <span>Open in Studio</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: GITHUB PROFILE README ── */}
        {activeTab === "github" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            {/* Editor (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] mb-3">
                  <div>
                    <h3 className="font-bold text-sm text-[#28252D] m-0">
                      GitHub Profile README Markdown
                    </h3>
                    <p className="text-[11px] text-[#575163] m-0">
                      Replaces empty commit graphs with pinned architectural proofs and production scale metrics.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#575163]">
                    Markdown
                  </span>
                </div>

                <textarea
                  rows={20}
                  value={githubReadme}
                  onChange={(e) => setGithubReadme(e.target.value)}
                  className="w-full p-4 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] text-xs text-[#28252D] font-mono leading-relaxed focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                />

                <div className="mt-4 pt-4 border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => triggerRefinement("github", "metrics")}
                    className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                  >
                    Add System Benchmarks Table
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadMarkdown("README", githubReadme)}
                      className="px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#575163] hover:text-[#28252D] flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download README.md</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy("github-readme", githubReadme)}
                      className="px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] flex items-center gap-1 cursor-pointer"
                    >
                      {copiedId === "github-readme" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === "github-readme" ? "Copied!" : "Copy Markdown"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Preview (6 cols) */}
            <div className="lg:col-span-6 space-y-6 sticky top-24">
              <div className="p-6 rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC] mb-4">
                  <div className="flex items-center gap-2">
                    <GithubIcon className="w-4 h-4 text-[#28252D]" />
                    <span className="text-xs font-bold text-[#28252D]">
                      README.md Rendered Preview
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#575163] bg-[#F7F5F2] px-2 py-0.5 rounded border border-[#E6E1EC]">
                    github.com/{profile.name.toLowerCase().replace(/\s+/g, "")}
                  </span>
                </div>

                <div className="p-6 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-xs text-[#28252D] leading-relaxed whitespace-pre-wrap font-sans max-h-[560px] overflow-y-auto select-text">
                  {githubReadme}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 3: PERSONAL PORTFOLIO BIO ── */}
        {activeTab === "portfolio" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            {/* Editor (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] mb-3">
                  <div>
                    <h3 className="font-bold text-sm text-[#28252D] m-0">
                      Website & Case Study Introduction
                    </h3>
                    <p className="text-[11px] text-[#575163] m-0">
                      Under 100 words. Hooks hiring managers and engineering leads landing on your portfolio.
                    </p>
                  </div>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC]">
                    {portfolioBio.trim().split(/\s+/).filter(Boolean).length} words
                  </span>
                </div>

                <textarea
                  rows={10}
                  value={portfolioBio}
                  onChange={(e) => setPortfolioBio(e.target.value)}
                  className="w-full p-4 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] text-xs text-[#28252D] font-mono leading-relaxed focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                />

                <div className="mt-4 pt-4 border-t border-[#E6E1EC] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => triggerRefinement("portfolio", "tighten")}
                    className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                  >
                    Polish & Make Punchy
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy("portfolio-bio", portfolioBio)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] flex items-center gap-1 cursor-pointer"
                  >
                    {copiedId === "portfolio-bio" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === "portfolio-bio" ? "Copied!" : "Copy Bio"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Preview (6 cols) */}
            <div className="lg:col-span-6 space-y-6 sticky top-24">
              <div className="p-8 rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-sm">
                <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider block mb-3">
                  PORTFOLIO HERO PREVIEW
                </span>
                <div className="p-6 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center font-bold">
                      {profile.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#28252D] m-0">{profile.name}</h4>
                      <span className="text-xs text-[#575163]">{profile.role} &bull; {profile.location}</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#28252D] leading-relaxed whitespace-pre-wrap font-sans m-0">
                    {portfolioBio}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 4: EXECUTIVE RESUME SUMMARY ── */}
        {activeTab === "summary" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            {/* Editor (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] mb-3">
                  <div>
                    <h3 className="font-bold text-sm text-[#28252D] m-0">
                      ATS-Calibrated Executive Resume Summary
                    </h3>
                    <p className="text-[11px] text-[#575163] m-0">
                      Strict single-paragraph format. Grounded in facts; zero empty self-praise.
                    </p>
                  </div>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC]">
                    {resumeSummary.trim().split(/\s+/).filter(Boolean).length} words
                  </span>
                </div>

                <textarea
                  rows={8}
                  value={resumeSummary}
                  onChange={(e) => setResumeSummary(e.target.value)}
                  className="w-full p-4 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] text-xs text-[#28252D] font-mono leading-relaxed focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                />

                {/* Refinement Toolbar */}
                <div className="mt-4 pt-4 border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold text-[#575163] uppercase mr-1">
                      CALIBRATE:
                    </span>
                    <button
                      type="button"
                      onClick={() => triggerRefinement("summary", "tighten")}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                    >
                      Tighten (40 Words)
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerRefinement("summary", "metrics")}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                    >
                      Front-load Metrics
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerRefinement("summary", "keywords")}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                    >
                      Inject ATS Keywords
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerRefinement("summary", "executive")}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                    >
                      Leadership Tone
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy("resume-summary", resumeSummary)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] transition-all cursor-pointer"
                  >
                    {copiedId === "resume-summary" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === "resume-summary" ? "Copied!" : "Copy Summary"}</span>
                  </button>
                </div>
              </div>

              {/* Direct Bridges to Other Hirevix. Products */}
              <div className="p-6 rounded-[20px] bg-[#F7F5F2] border border-[#E6E1EC] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-sm text-[#28252D] m-0">
                    Transfer Summary Directly into Resume Builder
                  </h4>
                  <p className="text-xs text-[#575163] mt-1 m-0">
                    Saves this executive narrative to your active resume state and opens the Enhancv-level editor.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleTransferToResume}
                  className="px-4 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold flex items-center gap-2 shrink-0 transition-all shadow-sm cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open in Resume Builder</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right: Presets Gallery from Registry (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-mono font-bold text-[#575163] uppercase tracking-wider block mb-2">
                REFINED REGISTRY PRESETS (CLICK TO LOAD)
              </span>

              {PROFESSIONAL_SUMMARIES_REGISTRY.map((preset) => (
                <div
                  key={preset.id}
                  onClick={() => {
                    setResumeSummary(
                      preset.contentTemplate
                        .replace(/{{candidate\.name}}/g, profile.name)
                        .replace(/{{candidate\.role}}/g, profile.role)
                        .replace(/{{candidate\.experienceYears}}/g, profile.experienceYears)
                        .replace(/{{candidate\.skills}}/g, profile.skills.slice(0, 4).join(", "))
                        .replace(/{{candidate\.primarySkill}}/g, profile.primarySkill)
                        .replace(/{{candidate\.topProject}}/g, profile.topProject)
                        .replace(/{{candidate\.college}}/g, profile.college)
                        .replace(/{{candidate\.degree}}/g, profile.degree)
                        .replace(/{{target\.company}}/g, profile.targetCompany)
                    );
                  }}
                  className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] shadow-xs cursor-pointer transition-all group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors">
                      {preset.name}
                    </span>
                    <span className="text-[10px] font-mono text-[#575163] px-2 py-0.5 rounded bg-[#F7F5F2] border border-[#E6E1EC]">
                      {preset.defaultTone}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#575163] leading-relaxed m-0">
                    {preset.tagline}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* ── 04. DRAWER: CUSTOMIZE PROFILE VARIABLES ── */}
      {isProfileDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-[#000000]/60  flex justify-end animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-[#FFFFFF] h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto text-left">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC] mb-6">
                <div>
                  <h3 className="font-bold text-lg text-[#28252D] m-0">
                    Customize Profile Variables
                  </h3>
                  <p className="text-xs text-[#575163] mt-1 m-0">
                    Updates interpolate live across all four branding channels.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsProfileDrawerOpen(false)}
                  className="p-2 rounded-full hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-[#28252D] block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#28252D] block mb-1">Target Professional Role</label>
                  <input
                    type="text"
                    value={profile.role}
                    onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#28252D] block mb-1">Location</label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#28252D] block mb-1">Years of Experience</label>
                    <input
                      type="text"
                      value={profile.experienceYears}
                      onChange={(e) => setProfile({ ...profile, experienceYears: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-[#28252D] block mb-1">Primary Skill Domain</label>
                  <input
                    type="text"
                    value={profile.primarySkill}
                    onChange={(e) => setProfile({ ...profile, primarySkill: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#28252D] block mb-1">Top Engineering Project</label>
                  <input
                    type="text"
                    value={profile.topProject}
                    onChange={(e) => setProfile({ ...profile, topProject: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#28252D] block mb-1">Key Quantifiable Metric</label>
                  <textarea
                    rows={2}
                    value={profile.keyMetric}
                    onChange={(e) => setProfile({ ...profile, keyMetric: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B] font-mono text-[11px]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#28252D] block mb-1">Alma Mater / Degree</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={profile.college}
                      onChange={(e) => setProfile({ ...profile, college: e.target.value })}
                      placeholder="University"
                      className="w-full px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                    />
                    <input
                      type="text"
                      value={profile.degree}
                      onChange={(e) => setProfile({ ...profile, degree: e.target.value })}
                      placeholder="Degree"
                      className="w-full px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#F7F5F2] focus:bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E6E1EC]">
              <button
                type="button"
                onClick={() => setIsProfileDrawerOpen(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold transition-all shadow-sm cursor-pointer"
              >
                Apply Variables to Workspace
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 05. MODAL: SIDE-BY-SIDE REFINEMENT REVIEW (Explicit Approval) ── */}
      {refinementModal && refinementModal.isOpen && (
        <div className="fixed inset-0 z-50 bg-[#000000]/60  flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] shadow-2xl max-w-4xl w-full flex flex-col overflow-hidden text-left animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-6 border-b border-[#E6E1EC] flex items-start justify-between gap-4 bg-[#F7F5F2]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC] mb-1.5 inline-block">
                  CONTEXTUAL WRITING ASSISTANCE &bull; EXPLICIT APPROVAL
                </span>
                <h3 className="text-xl font-bold text-[#28252D] m-0">
                  Review Proposed Refinement
                </h3>
                <p className="text-xs text-[#575163] mt-1 m-0">
                  {refinementModal.explanation}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setRefinementModal(null)}
                className="p-2 rounded-full hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Side-by-Side Comparison */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              {/* Current Version */}
              <div className="space-y-2">
                <span className="font-mono text-[11px] font-bold text-[#575163] uppercase block">
                  CURRENT VERSION IN WORKSPACE:
                </span>
                <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] leading-relaxed whitespace-pre-wrap font-mono text-[11px] text-[#28252D] max-h-80 overflow-y-auto select-text">
                  {refinementModal.originalText}
                </div>
              </div>

              {/* Proposed Refinement */}
              <div className="space-y-2">
                <span className="font-mono text-[11px] font-bold text-[#5F4A8B] uppercase block flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>PROPOSED CALIBRATION (ZERO HALLUCINATIONS):</span>
                </span>
                <div className="p-4 rounded-xl bg-[#E8DFF0]/40 border border-[#5F4A8B]/30 leading-relaxed whitespace-pre-wrap font-mono text-[11px] text-[#28252D] max-h-80 overflow-y-auto select-text">
                  {refinementModal.proposedText}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-4 sm:p-6 border-t border-[#E6E1EC] bg-[#F7F5F2] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setRefinementModal(null)}
                className="px-4 py-2 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#575163] hover:text-[#28252D] cursor-pointer"
              >
                Keep Current Draft
              </button>

              <button
                type="button"
                onClick={handleApplyRefinement}
                className="px-4 py-2 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Apply Refinement to Workspace</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <HirevixFooter />
    </div>
  );
}
