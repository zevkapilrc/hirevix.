"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Mail,
  CheckCircle2,
  Sparkles,
  FileText,
  Compass,
  MessageSquare,
  Briefcase,
  GraduationCap,
  Bot,
  Layers,
  Lock,
  EyeOff,
  Database,
  Users,
  Building2,
  Award,
  ChevronRight,
  Target,
  LineChart,
  Scale,
  BrainCircuit,
  Workflow,
  Sparkle,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";
import { cn } from "@/lib/utils";

// ── 6 Real Fragmentation Problems ──
const FRAGMENTATION_PROBLEMS = [
  {
    number: "01",
    title: "Disconnected Tools & Context Loss",
    description:
      "Candidates juggle separate resume builders, job boards, assessment portals, and course platforms. Every tool exists in a silo, forcing users to repeatedly re-enter their information and losing valuable career context at every transition.",
  },
  {
    number: "02",
    title: "Hallucinated AI & Fabricated Claims",
    description:
      "Generic AI assistants invent fake metrics, inflated numbers, and empty buzzwords (e.g., 'Supercharged cloud ROI by 300%'). When technical interviewers drill into these exaggerated lines, candidates falter and credibility evaporates.",
  },
  {
    number: "03",
    title: "Opaque Screening & Automated Rejections",
    description:
      "Corporate Applicant Tracking Systems (ATS) discard capable candidates within seconds over minor formatting choices and tokenization quirks, sending automated rejection notices weeks later with zero explanation or guidance on how to fix it.",
  },
  {
    number: "04",
    title: "Superficial Scores Without Clear Next Steps",
    description:
      "Traditional career tools provide arbitrary scores like '68/100' without explaining what is actually deficient. Candidates are left staring at a score card wondering which exact skills, experiences, or bullet points need immediate correction.",
  },
  {
    number: "05",
    title: "Skill Gap Blindspots in Learning",
    description:
      "Learners invest weeks completing online tutorials that bear little relevance to verified market job requirements. Without real-time skill demand signals, candidates develop capabilities that don't match open hiring requisitions.",
  },
  {
    number: "06",
    title: "Absence of Objective, Verifiable Evidence",
    description:
      "Self-reported resume bullets and generic certificates fail to prove real-world competence. Hiring managers cannot easily verify project authenticity, leaving honest candidates struggling to differentiate their genuine abilities.",
  },
];

// ── 6 Product Pillars ──
const PRODUCT_PILLARS = [
  {
    id: "resume-intelligence",
    number: "01",
    title: "Resume Intelligence",
    href: "/resume",
    icon: FileText,
    badge: "Core Document Engine",
    description:
      "Deterministic 28-point ATS parsing, professional typography standards, real-time job description tailoring, and manuscript margin notes that eliminate ATS filter rejections before you apply.",
    capabilities: [
      "28-point deterministic ATS simulation",
      "Line-by-line JD keyword alignment",
      "15+ ATS-compliant structural templates",
      "Zero-hallucination metric validation",
    ],
  },
  {
    id: "career-intelligence",
    number: "02",
    title: "Career Intelligence",
    href: "/career-intelligence",
    icon: Compass,
    badge: "Strategic Progression Engine",
    description:
      "Comprehensive capability assessment, dynamic Career Twin modeling, personalized career roadmaps, and multi-dimensional radar gap analysis that continuously adapts as you acquire new skills.",
    capabilities: [
      "Dynamic Career Twin modeling",
      "Multi-dimensional competency radar",
      "Milestone-based progression paths",
      "Market readiness and demand tracking",
    ],
  },
  {
    id: "interview-intelligence",
    number: "03",
    title: "Interview Intelligence",
    href: "/interview",
    icon: MessageSquare,
    badge: "Multi-Modal Simulation",
    description:
      "Multi-modal AI mock interviews covering technical, behavioral, and system design questions. Features voice transcription, rubric-based evaluation, and actionable answer refactoring.",
    capabilities: [
      "Voice, text, and role-based simulations",
      "Evidence-based rubric evaluations",
      "Dynamic follow-up probing questions",
      "Detailed answer coaching and hints",
    ],
  },
  {
    id: "job-intelligence",
    number: "04",
    title: "Job Intelligence",
    href: "/jobs",
    icon: Briefcase,
    badge: "Unified Discovery & Pipeline",
    description:
      "Unified multi-source job discovery, algorithmic candidate-job match scoring, requirement gap breakdowns, and an intuitive Kanban application tracker with automated follow-up reminders.",
    capabilities: [
      "Aggregated multi-provider job search",
      "Transparent readiness match percentage",
      "Missing skill and qualification analysis",
      "End-to-end application Kanban pipeline",
    ],
  },
  {
    id: "learning-intelligence",
    number: "05",
    title: "Learning Intelligence",
    href: "/learning",
    icon: GraduationCap,
    badge: "Adaptive Skill Development",
    description:
      "Curated modular learning paths, hands-on production project blueprints, and interactive assessments that connect directly to your career roadmap and open job market demands.",
    capabilities: [
      "Multi-stage structured learning paths",
      "Hands-on real-world project briefs",
      "Automated interactive skill assessments",
      "Verified skill badges linked to your profile",
    ],
  },
  {
    id: "ai-career-assistance",
    number: "06",
    title: "AI Career Assistance",
    href: "/career-intelligence",
    icon: Bot,
    badge: "Contextual Guidance Copilot",
    description:
      "An intelligent career copilot accessible throughout the entire workspace. Synthesizes data across all modules to recommend the single Next Best Action to keep your career trajectory moving forward.",
    capabilities: [
      "Cross-module unified contextual awareness",
      "Single 'Next Best Action' recommendation",
      "Real-time resume and interview coaching",
      "Deterministic data sync with Skill Passport",
    ],
  },
];

// ── 4 Product Principles ──
const PRODUCT_PRINCIPLES = [
  {
    number: "01",
    title: "Intelligence with Purpose",
    tagline: "Clarity over complexity",
    description:
      "We design AI that clarifies rather than obscures. Every algorithm, diagnostic score, and recommendation in Hyrevix answers one fundamental question: 'What is the single most effective action I can take right now to advance?'",
  },
  {
    number: "02",
    title: "Evidence over Assumptions",
    tagline: "Verifiable truth over hype",
    description:
      "We strictly reject vanity metrics, buzzwords, and hallucinated claims. We help candidates clarify their genuine engineering scope, measure real impact, and present verifiable proof that withstands technical interview scrutiny.",
  },
  {
    number: "03",
    title: "Progress over Promises",
    tagline: "Compounding milestones over shortcuts",
    description:
      "Real career progression does not come from silver bullets or overnight hacks. It is built through small, consistent, daily steps: mastering a concept, refining a project, practicing an interview answer, and tracking real milestones.",
  },
  {
    number: "04",
    title: "Accessibility by Design",
    tagline: "Equitable opportunity for every candidate",
    description:
      "World-class career tools should never be restricted to elite institutions or executive budgets. We provide generous free access, transparent pricing (₹0 Free, ₹99/month Pro), and native UPI/RuPay support for every aspiring professional.",
  },
];

// ── 7 Audience Segments ──
const AUDIENCE_SEGMENTS = [
  {
    title: "Students",
    badge: "Undergraduates & Interns",
    description:
      "College students preparing for internships and campus placements who need ATS-ready resumes, foundational project roadmaps, and structured interview drills.",
    icon: GraduationCap,
  },
  {
    title: "Fresh Graduates",
    badge: "Entry-Level Engineers",
    description:
      "Graduates transitioning from academic theory into production software and industry expectations, bridging competency gaps with real-world project portfolios.",
    icon: Award,
  },
  {
    title: "Active Job Seekers",
    badge: "Applying & Interviewing",
    description:
      "Candidates actively pursuing opportunities who require precise resume tailoring, automated ATS audits, and targeted mock interviews to maximize interview callbacks.",
    icon: Target,
  },
  {
    title: "Early-Career Professionals",
    badge: "1–4 Years Experience",
    description:
      "Engineers and specialists seeking career progression, title advancement, or higher-impact lateral moves, mapping strategic skill growth against industry benchmarks.",
    icon: LineChart,
  },
  {
    title: "Career Switchers",
    badge: "Cross-Domain Transitions",
    description:
      "Professionals pivoting into software engineering, data, or product management who need clear transitional roadmaps, transferable skill mapping, and guided practice.",
    icon: Workflow,
  },
  {
    title: "Colleges & Universities",
    badge: "Placement Cells & T&P",
    description:
      "Training and placement departments managing multi-department student cohorts with centralized readiness dashboards, batch ATS audits, and placement insights.",
    icon: Building2,
  },
  {
    title: "Organizations & Teams",
    badge: "Talent & Upskilling",
    description:
      "Forward-thinking enterprise teams investing in internal mobility, continuous employee upskilling, and objective competency benchmarks for structured growth.",
    icon: Users,
  },
];

// ── Trust & Privacy Guarantees ──
const TRUST_PILLARS = [
  {
    title: "Zero Data Resale",
    description:
      "Your resume, code, interview answers, and personal profile are never sold to recruiters, data brokers, or marketing networks. Your professional identity remains exclusively yours.",
    icon: EyeOff,
  },
  {
    title: "Privacy-Conscious Architecture",
    description:
      "Every document and assessment is protected with bank-grade encryption at rest and in transit. We support instant, one-click permanent deletion of your files and account data at any time.",
    icon: Lock,
  },
  {
    title: "Grounded, Non-Hallucinating AI",
    description:
      "Our AI assistance operates under strict factual constraints. It is explicitly engineered not to fabricate experience, invent corporate metrics, or generate unverifiable assertions.",
    icon: BrainCircuit,
  },
  {
    title: "Transparent Boundaries & Limits",
    description:
      "No hidden traps or artificial lockouts. Plan quotas and capabilities are completely clear, and foundational career tools remain accessible to every free user without surprise paywalls.",
    icon: Scale,
  },
  {
    title: "Enterprise-Grade Authentication",
    description:
      "Robust security infrastructure with Firebase Authentication and Supabase Row Level Security (RLS) guaranteeing that only you can view or modify your career assets.",
    icon: ShieldCheck,
  },
  {
    title: "Evidence-Based Guidance",
    description:
      "Every diagnostic insight links directly to verifiable standards—from industry ATS tokenizers (Workday, Greenhouse, Taleo) to verified hiring market demand signals.",
    icon: Database,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#1B1535] font-['General_Sans',sans-serif] selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      {/* Universal Protected Marketing Navbar */}
      <MarketingNavbar />

      {/* ── 1. HERO SECTION ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-white to-white border-b border-[#E9E2FF]/80 pt-20 pb-20 sm:pt-28 sm:pb-28">
        <HeroPatternOverlay opacity={0.16} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E2FF] shadow-xs text-xs font-semibold text-[#6941F5] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#6941F5]" />
            <span className="tracking-wide uppercase font-mono text-[11px]">
              ABOUT HYREVIX · PURPOSE & ARCHITECTURE
            </span>
          </div>

          {/* Headline in Satoshi Bold 700 */}
          <h1 className="font-['Satoshi',sans-serif] font-bold text-4xl sm:text-5xl lg:text-6xl text-[#1B1535] tracking-tight leading-[1.12] max-w-4xl mx-auto mb-6">
            A Better Future Starts With{" "}
            <span className="text-[#6941F5] inline-block">Better Career Decisions.</span>
          </h1>

          {/* Supporting Text in General Sans */}
          <p className="font-['General_Sans',sans-serif] text-lg sm:text-xl text-[#51607A] leading-relaxed max-w-3xl mx-auto mb-10">
            Hyrevix is an AI-powered career operating system designed to connect career
            discovery, skill development, professional preparation, and real opportunities in one
            unified, intelligent platform.
          </p>

          {/* Trust & Identity Badges */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-4 border-t border-[#E9E2FF]/60 text-xs text-[#51607A]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#18794E]" />
              <span className="font-medium text-[#1B1535]">Unified Career Lifecycle</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#18794E]" />
              <span className="font-medium text-[#1B1535]">Evidence-First Guidance</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#18794E]" />
              <span className="font-medium text-[#1B1535]">Zero Candidate Data Resale</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#18794E]" />
              <span className="font-medium text-[#1B1535]">Built for Real Progress</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. THE PROBLEM WE WANT TO SOLVE ── */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#E9E2FF]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <span className="font-mono text-xs font-semibold text-[#6941F5] uppercase tracking-wider block mb-2">
              THE STATUS QUO
            </span>
            <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1B1535] tracking-tight leading-tight mb-5">
              Career Growth Shouldn&apos;t Feel Fragmented.
            </h2>
            <p className="font-['General_Sans',sans-serif] text-base sm:text-lg text-[#51607A] leading-relaxed">
              For millions of ambitious professionals, navigating education, skill acquisition, job
              applications, and career progression feels like an uphill struggle across isolated,
              uncoordinated tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {FRAGMENTATION_PROBLEMS.map((problem) => (
              <div
                key={problem.number}
                className="p-7 sm:p-8 rounded-2xl bg-[#FAF8FF]/60 hover:bg-[#FAF8FF] border border-[#E9E2FF] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#6941F5] tracking-wider block mb-3">
                    CHALLENGE {problem.number}
                  </span>
                  <h3 className="font-['Satoshi',sans-serif] font-bold text-xl text-[#1B1535] mb-3 leading-snug">
                    {problem.title}
                  </h3>
                  <p className="text-sm text-[#51607A] leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. OUR VISION & MISSION ── */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-[#FAF8FF]/40 to-white border-b border-[#E9E2FF]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* Vision Card */}
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E9E2FF] shadow-xs flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[11px] font-mono font-semibold text-[#6941F5] mb-6">
                  <span>OUR VISION</span>
                </div>
                <h3 className="font-['Satoshi',sans-serif] font-bold text-2xl sm:text-3xl text-[#1B1535] tracking-tight leading-snug mb-5">
                  Make Career Growth More Accessible, Intelligent and Connected.
                </h3>
                <p className="text-base text-[#51607A] leading-relaxed mb-6">
                  We envision an ecosystem where every professional—regardless of university pedigree,
                  geographic background, or network access—possesses an intelligent, personalized
                  operating system that clarifies career progression and levels the hiring playing
                  field.
                </p>
                <p className="text-base text-[#51607A] leading-relaxed">
                  Career advancement should not depend on luck or opaque screening algorithms. By
                  illuminating the exact bridge between capabilities and hiring demand, we empower
                  individuals to steer their own professional trajectory with absolute confidence.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E9E2FF]/60 flex items-center gap-3 text-xs text-[#51607A] font-medium">
                <Compass className="w-4 h-4 text-[#6941F5]" />
                <span>Navigating careers with objective data and actionable steps</span>
              </div>
            </div>

            {/* Mission Card */}
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#1B1535] to-[#2B1B54] text-white shadow-md flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono font-semibold text-[#E9E2FF] mb-6">
                  <span>OUR MISSION</span>
                </div>
                <h3 className="font-['Satoshi',sans-serif] font-bold text-2xl sm:text-3xl text-white tracking-tight leading-snug mb-5">
                  Turn Career Potential Into Practical Progress.
                </h3>
                <p className="text-base text-[#E9E2FF]/90 leading-relaxed mb-6">
                  Our mission is to translate raw talent and ambition into verifiable capability. We
                  replace guesswork with structured action, providing deterministic resume parsing,
                  adaptive learning paths, realistic interview simulations, and targeted job discovery.
                </p>
                <p className="text-base text-[#E9E2FF]/90 leading-relaxed">
                  Every feature we engineer is guided by a singular standard: providing the single
                  Next Best Action so you never waste time wondering what to learn, build, or fix next.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3 text-xs text-[#E9E2FF]/80 font-medium">
                <Target className="w-4 h-4 text-[#A78BFA]" />
                <span>Translating ambition into verified career milestones</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. WHAT WE ARE BUILDING (6 PRODUCT PILLARS) ── */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#E9E2FF]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <span className="font-mono text-xs font-semibold text-[#6941F5] uppercase tracking-wider block mb-2">
              THE HYREVIX ECOSYSTEM
            </span>
            <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1B1535] tracking-tight leading-tight mb-5">
              Six Connected Pillars of Career Intelligence.
            </h2>
            <p className="font-['General_Sans',sans-serif] text-base sm:text-lg text-[#51607A] leading-relaxed">
              Hyrevix connects the entire journey from discovering your direction to securing your next
              role. Each module communicates seamlessly with the others, preserving your context.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.id}
                  className="p-8 rounded-3xl bg-[#FAF8FF]/40 hover:bg-[#FAF8FF] border border-[#E9E2FF] transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] shadow-xs group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#6941F5] bg-white px-2.5 py-1 rounded-full border border-[#E9E2FF]">
                        PILLAR {pillar.number}
                      </span>
                    </div>

                    <div className="mb-2">
                      <span className="text-[11px] font-mono text-[#51607A] uppercase tracking-wider">
                        {pillar.badge}
                      </span>
                      <h3 className="font-['Satoshi',sans-serif] font-bold text-2xl text-[#1B1535] mt-1 mb-3">
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#51607A] leading-relaxed mb-6">
                      {pillar.description}
                    </p>

                    <ul className="space-y-2.5 mb-8">
                      {pillar.capabilities.map((cap, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-[#1B1535]">
                          <CheckCircle2 className="w-4 h-4 text-[#6941F5] shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={pillar.href}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-semibold text-[#6941F5] transition-colors"
                  >
                    <span>Explore {pillar.title}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. OUR PRODUCT PHILOSOPHY (4 PRINCIPLES) ── */}
      <section className="py-20 sm:py-28 bg-[#FAF8FF]/60 border-b border-[#E9E2FF]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <span className="font-mono text-xs font-semibold text-[#6941F5] uppercase tracking-wider block mb-2">
              DESIGN PHILOSOPHY
            </span>
            <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1B1535] tracking-tight leading-tight mb-5">
              Principles That Guide Every Feature.
            </h2>
            <p className="font-['General_Sans',sans-serif] text-base sm:text-lg text-[#51607A] leading-relaxed">
              We hold ourselves to rigorous product and ethical benchmarks. Here is how we make
              architectural decisions and prioritize what gets built into Hyrevix.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRODUCT_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="p-8 sm:p-10 rounded-3xl bg-white border border-[#E9E2FF] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#6941F5] tracking-wider uppercase">
                      PRINCIPLE {principle.number}
                    </span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#FAF8FF] text-[#51607A] border border-[#E9E2FF]">
                      {principle.tagline}
                    </span>
                  </div>
                  <h3 className="font-['Satoshi',sans-serif] font-bold text-2xl text-[#1B1535] mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#51607A] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. WHO WE SERVE (7 AUDIENCE SEGMENTS) ── */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#E9E2FF]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <span className="font-mono text-xs font-semibold text-[#6941F5] uppercase tracking-wider block mb-2">
              AUDIENCE & COMMUNITIES
            </span>
            <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1B1535] tracking-tight leading-tight mb-5">
              Built for Every Stage of the Career Journey.
            </h2>
            <p className="font-['General_Sans',sans-serif] text-base sm:text-lg text-[#51607A] leading-relaxed">
              Whether you are crafting your very first internship resume or managing placement
              readiness for an entire engineering college cohort, Hyrevix adapts to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {AUDIENCE_SEGMENTS.map((segment, idx) => {
              const Icon = segment.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#FAF8FF]/50 hover:bg-[#FAF8FF] border border-[#E9E2FF] transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-4 shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-[#6941F5] uppercase tracking-wider block mb-1">
                      {segment.badge}
                    </span>
                    <h3 className="font-['Satoshi',sans-serif] font-bold text-lg text-[#1B1535] mb-2">
                      {segment.title}
                    </h3>
                    <p className="text-xs text-[#51607A] leading-relaxed">
                      {segment.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 7. TRUST, PRIVACY & RESPONSIBLE AI ── */}
      <section className="py-20 sm:py-28 bg-[#FAF8FF]/60 border-b border-[#E9E2FF]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <span className="font-mono text-xs font-semibold text-[#6941F5] uppercase tracking-wider block mb-2">
              ETHICS & SECURITY
            </span>
            <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1B1535] tracking-tight leading-tight mb-5">
              Trust, Privacy and Responsible AI.
            </h2>
            <p className="font-['General_Sans',sans-serif] text-base sm:text-lg text-[#51607A] leading-relaxed">
              Your career documents represent your personal history and professional future. We treat
              that responsibility with uncompromised integrity and engineering discipline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white border border-[#E9E2FF] shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-['Satoshi',sans-serif] font-bold text-xl text-[#1B1535] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#51607A] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Founding Commitment Quote Box */}
          <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-white border border-[#E9E2FF] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase text-[#6941F5] font-bold tracking-wider block mb-2">
                OUR CORE COMMITMENT
              </span>
              <p className="font-serif italic text-xl sm:text-2xl text-[#1B1535] leading-snug">
                &quot;Never invent a number. Never sell candidate data. Always provide the single next action.&quot;
              </p>
            </div>
            <div className="shrink-0 flex flex-col items-start md:items-end">
              <span className="text-xs font-mono text-[#51607A]">Engineering & Product Team</span>
              <span className="text-xs font-mono text-[#18794E] font-medium mt-1">Hyrevix Career OS</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. DIRECT DISPATCH & TRANSPARENCY ── */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E9E2FF]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[11px] font-mono font-semibold text-[#6941F5] mb-4">
                <span>OPEN DISPATCH</span>
              </div>
              <h3 className="font-['Satoshi',sans-serif] font-bold text-2xl sm:text-3xl text-[#1B1535] mb-3">
                Have feedback, an ATS parser anomaly, or an edge case?
              </h3>
              <p className="text-sm text-[#51607A] leading-relaxed">
                Our product and engineering teams read and review every candidate report, parser
                discrepancy, and student suggestion. We iterate weekly to ensure Hyrevix remains the
                most reliable career platform in India and globally.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
              <a
                href="mailto:founders@hyrevix.com"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold transition-all inline-flex items-center justify-center gap-2.5 shadow-sm"
              >
                <Mail className="w-4 h-4" />
                <span>Write to Founders</span>
              </a>
              <Link
                href="/pricing"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-semibold text-[#1B1535] transition-all inline-flex items-center justify-center gap-2"
              >
                <span>View Plans</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. ABOUT FINAL CTA ── */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-[#FAF8FF]">
        <HeroPatternOverlay opacity={0.14} />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E2FF] shadow-xs text-xs font-semibold text-[#6941F5] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#6941F5]" />
            <span className="tracking-wide uppercase font-mono text-[11px]">
              TAKE THE NEXT STEP
            </span>
          </div>

          <h2 className="font-['Satoshi',sans-serif] font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1B1535] tracking-tight leading-tight mb-5">
            Your Career Is More Than a Single Opportunity.
          </h2>

          <p className="font-['General_Sans',sans-serif] text-base sm:text-lg text-[#51607A] leading-relaxed max-w-2xl mx-auto mb-10">
            Discover your direction, develop your capabilities, and move forward with Hyrevix. Join
            thousands of candidates building verifiable careers today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-sm font-semibold transition-all inline-flex items-center justify-center gap-2.5 shadow-md shadow-[#6941F5]/20 hover:scale-[1.01]"
            >
              <span>Explore Hyrevix</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] text-[#1B1535] text-sm font-semibold transition-all inline-flex items-center justify-center"
            >
              <span>Compare Pricing Plans</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Universal Protected Footer */}
      <HirevixFooter />
    </div>
  );
}
