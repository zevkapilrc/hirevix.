"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  X,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  AlertCircle,
  RotateCcw,
  CheckCircle2,
  Clock,
  HelpCircle,
  FileCheck2,
  Building2,
  Sparkles,
  ChevronDown,
  Layers,
  GraduationCap,
  Briefcase,
  Compass,
  Award,
  Zap,
  Lock,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import QRPaymentModal from "@/src/components/payment/QRPaymentModal";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { cn } from "@/lib/utils";

type PaymentState = "IDLE" | "PAYMENT_PENDING" | "PAYMENT_FAILED" | "PRO_ACTIVE";

interface ComparisonItem {
  feature: string;
  subtext: string;
  free: string | boolean;
  pro: string | boolean;
  enterprise: string | boolean;
}

interface ComparisonCategory {
  category: string;
  description: string;
  items: ComparisonItem[];
}

export default function PricingPage() {
  const router = useRouter();
  const { user } = useFirebaseAuth();

  const [paymentState, setPaymentState] = useState<PaymentState>("IDLE");
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [targetPlanId, setTargetPlanId] = useState<string>("PRO_99");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [mobilePlanTab, setMobilePlanTab] = useState<"free" | "pro" | "enterprise">("pro");

  const handleUpgrade = (planId: string = "PRO_99") => {
    setTargetPlanId(planId);
    setIsPaymentModalOpen(true);
  };

  const COMPARISON_CATEGORIES: ComparisonCategory[] = [
    {
      category: "A. Resume Intelligence",
      description: "Deterministic ATS parsing, structured templates, and line-by-line JD tailoring",
      items: [
        {
          feature: "Resume Builder",
          subtext: "Structured editor with live typography & ATS formatting",
          free: "1 active resume",
          pro: "10 active resumes",
          enterprise: "10+ active / member",
        },
        {
          feature: "Resume Templates",
          subtext: "Executive single-column & multi-role verified layouts",
          free: "Standard ATS templates",
          pro: "All premium templates",
          enterprise: "All premium + custom branding",
        },
        {
          feature: "28-Point ATS Scans",
          subtext: "Deterministic evaluation against Workday & Greenhouse parsers",
          free: "2 / month",
          pro: "30 / month",
          enterprise: "60 / member / mo",
        },
        {
          feature: "Job Description Tailoring",
          subtext: "Line-by-line keyword match with interactive accept/reject",
          free: "Manual check",
          pro: "30 / month",
          enterprise: "60 / member / mo",
        },
        {
          feature: "Cover Letter Generator",
          subtext: "Context-aware cover letters matching target job descriptions",
          free: "Standard templates",
          pro: "Full AI tailoring",
          enterprise: "Full + role-specific templates",
        },
      ],
    },
    {
      category: "B. Career Intelligence",
      description: "Career DNA, market telemetry, dynamic skill radar, and validated milestones",
      items: [
        {
          feature: "Career Explorer",
          subtext: "Interactive role discovery across tech & engineering domains",
          free: true,
          pro: true,
          enterprise: true,
        },
        {
          feature: "Career Path Roadmaps",
          subtext: "Step-by-step career path progression and milestones",
          free: "Basic roadmap",
          pro: "Full adaptive roadmap",
          enterprise: "Team learning paths & tracking",
        },
        {
          feature: "Skill Gap Analysis",
          subtext: "Real-time radar comparing capabilities against target job roles",
          free: "Self-assessment",
          pro: "Real-time telemetry radar",
          enterprise: "Cohort & team gap analytics",
        },
        {
          feature: "Career Twin",
          subtext: "Continuous digital model of your professional competency",
          free: "Basic DNA",
          pro: "Full Career Twin sync",
          enterprise: "Organization benchmarks & Twin",
        },
        {
          feature: "Proof of Skill Passport",
          subtext: "Cryptographically verifiable competency records & capstones",
          free: "Basic badges",
          pro: "Verified credentials & proofs",
          enterprise: "Verified placement-ready credentials",
        },
        {
          feature: "Adaptive Career Missions",
          subtext: "Targeted daily developmental actions that increase readiness",
          free: "Essential tasks",
          pro: "Dynamic personalized missions",
          enterprise: "Team-assigned milestones",
        },
      ],
    },
    {
      category: "C. Interview Intelligence",
      description: "AI-powered mock interview drills, speech evaluation, and question bank",
      items: [
        {
          feature: "Question Bank",
          subtext: "Curated technical, system design, and behavioral questions",
          free: "Standard library",
          pro: "Full role-specific library",
          enterprise: "Full + custom company banks",
        },
        {
          feature: "Interview Preparation Tracks",
          subtext: "Structured prep tracks for junior, mid, and senior levels",
          free: "Concept guides",
          pro: "Advanced technical & behavioral",
          enterprise: "Placement drive prep tracks",
        },
        {
          feature: "Text Mock Interviews",
          subtext: "Interactive chat interview simulation with rubric scoring",
          free: "2 / month",
          pro: "30 / month",
          enterprise: "60 / member / mo",
        },
        {
          feature: "Voice Mock Interviews",
          subtext: "Speech-to-text audio drill with verbal clarity feedback",
          free: "1 drill / month",
          pro: "Live speech-to-text drills",
          enterprise: "High-volume team voice drills",
        },
        {
          feature: "Interview Performance Analytics",
          subtext: "In-depth rubric grading, STAR framework analysis, and metrics",
          free: "Basic score",
          pro: "Detailed rubric & feedback",
          enterprise: "Cohort readiness benchmarking",
        },
      ],
    },
    {
      category: "D. Job Intelligence",
      description: "Aggregated job search, readiness matching, and full application Kanban tracker",
      items: [
        {
          feature: "Job Discovery Engine",
          subtext: "Aggregated listings across leading engineering sources",
          free: "Public search",
          pro: "Personalized matching",
          enterprise: "Campus drive & employer listings",
        },
        {
          feature: "Saved Jobs Shortlist",
          subtext: "Personal bookmark collection of target opportunities",
          free: "5 saved jobs",
          pro: "Unlimited saved jobs",
          enterprise: "Unlimited + team shared lists",
        },
        {
          feature: "Application Tracker Kanban",
          subtext: "Drag-and-drop pipeline: Saved, Applied, Interviewing, Offer",
          free: "Basic Kanban",
          pro: "Advanced pipeline with alerts",
          enterprise: "Multi-candidate placement pipeline",
        },
        {
          feature: "AI Job Match Depth",
          subtext: "Profile-to-JD semantic match score and missing skill alerts",
          free: "Essential match",
          pro: "Deep match & skill gap alerts",
          enterprise: "Batch candidate-to-role matching",
        },
      ],
    },
    {
      category: "E. Learning Intelligence",
      description: "Verified university courses, 10 canonical tracks, assessments, and capstones",
      items: [
        {
          feature: "Resource Discovery",
          subtext: "Open-access courses from MIT, Harvard CS50, and Python Foundation",
          free: "35+ verified courses",
          pro: "All courses + syllabus lessons",
          enterprise: "All courses + custom curricula",
        },
        {
          feature: "Canonical Learning Paths",
          subtext: "10 industry tracks: AI, ML, Data, Full Stack, DevOps, Cloud, Cyber",
          free: "All 10 paths",
          pro: "All 10 paths with sync",
          enterprise: "All 10 paths + team assignments",
        },
        {
          feature: "Deterministic Assessments",
          subtext: "Topic quizzes with instant feedback and zero answer leaks",
          free: "Standard topic quizzes",
          pro: "Skill-evidence verified quizzes",
          enterprise: "Proctored cohort assessments",
        },
        {
          feature: "Capstone Project Submissions",
          subtext: "GitHub repository submission verified for Skill Passport",
          free: "Project briefs",
          pro: "Repository verification & proof",
          enterprise: "Team capstone submissions",
        },
        {
          feature: "AI Learning Assistant",
          subtext: "Context-aware concept explanation, code breakdown, and practice",
          free: "5 requests / day",
          pro: "50 requests / day",
          enterprise: "Pooled team requests",
        },
      ],
    },
    {
      category: "F. Enterprise & Institutional Capabilities",
      description: "Centralized administration, cohort benchmarking, and bulk team management",
      items: [
        {
          feature: "Dedicated Team Workspace",
          subtext: "Isolated institutional environment with role permissions",
          free: false,
          pro: false,
          enterprise: "Dedicated team workspace",
        },
        {
          feature: "Member & Seat Management",
          subtext: "Centralized admin console to invite and manage members",
          free: false,
          pro: false,
          enterprise: "Full member administration",
        },
        {
          feature: "Team Skill-Gap Analytics",
          subtext: "Cohort-wide telemetry on strengths and missing competencies",
          free: false,
          pro: false,
          enterprise: "Team-level skill analytics",
        },
        {
          feature: "Placement Readiness Reports",
          subtext: "Institutional reports for campus placement drives & hiring",
          free: false,
          pro: false,
          enterprise: "Placement readiness export",
        },
        {
          feature: "Bulk Member Onboarding",
          subtext: "Batch upload students or employees via CSV or roster sync",
          free: false,
          pro: false,
          enterprise: "Bulk CSV / roster onboarding",
        },
        {
          feature: "Centralized Billing",
          subtext: "Consolidated monthly billing at ₹149 per member",
          free: false,
          pro: false,
          enterprise: "₹149 / member / month",
        },
      ],
    },
  ];

  const FAQS = [
    {
      q: "What is included in the Free plan?",
      a: "The Free plan gives you essential resume tools, standard ATS-friendly templates, basic resume analysis (2 ATS analyses per month), public job discovery, standard interview preparation, open-access university learning courses, and 5 AI requests every day. No credit card or payment details are required to get started.",
    },
    {
      q: "Who should choose Pro?",
      a: "Pro is designed for students, fresh graduates, job seekers, and working professionals who want to accelerate their career preparation. It provides 10 active resumes, 30 ATS analyses per month, 30 JD tailorings per month, all premium templates, full Career Twin and Skill Passport integration, 30 mock interviews per month, unlimited saved jobs, and 50 AI requests per day.",
    },
    {
      q: "What is included in Enterprise?",
      a: "Enterprise is built for colleges, training academies, placement cells, and organizations. It includes everything in Pro for each member, 60 ATS analyses and 60 mock interviews per member per month, a dedicated team workspace, centralized member management, organization admin dashboard, team skill-gap analytics, placement-readiness reporting, bulk onboarding, and centralized billing.",
    },
    {
      q: "Is Pro billed monthly?",
      a: "Yes. Pro is billed transparently at ₹99 per month for a 30-day billing cycle. There are zero automatic recurring surprise charges on your credit card; payments are made cleanly via UPI, RuPay, or NetBanking.",
    },
    {
      q: "How is Enterprise pricing calculated?",
      a: "Enterprise pricing is calculated at ₹149 per member per month based on the total active seats in your organization workspace. For large college batches or institutional campus drives exceeding 500 members, customized cohort agreements are available.",
    },
    {
      q: "Can I upgrade my plan later?",
      a: "Yes. You can start on the Free tier and upgrade to Pro or Enterprise at any time. All of your created resumes, learning progress, assessment scores, and saved jobs are permanently preserved when upgrading.",
    },
    {
      q: "How do payments work?",
      a: "We support standard RBI-compliant Indian payment methods including Google Pay, PhonePe, Paytm, BHIM UPI, RuPay debit/credit cards, and NetBanking. Once authorized, your transaction reference (UTR) is verified to activate your Pro capabilities.",
    },
    {
      q: "Can I cancel my subscription?",
      a: "Because Hirevix utilizes transparent payments rather than lock-in auto-debits, you have complete control. If you choose not to renew at the end of your 30-day period, your account simply returns to the Free plan with zero cancellation fees or penalties.",
    },
    {
      q: "What happens to my data if I change plans?",
      a: "Your data is never deleted or held hostage. All generated resumes, skill passport badges, and course progression records remain accessible in your account, and you can continue viewing and exporting your documents on the Free tier.",
    },
    {
      q: "Is my payment secure?",
      a: "Yes. All transactions are encrypted with bank-grade TLS protocols and processed through licensed, RBI-compliant payment infrastructure. Hirevix never stores sensitive bank passwords, UPI PINs, or card CVVs.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F172A] font-sans selection:bg-[#EFF6FF] selection:text-[#1D4ED8] overflow-x-clip">
      {/* ── 01. GLOBAL PRESERVED NAVBAR ── */}
      <MarketingNavbar />

      <main id="main-content" className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-10 pb-24 font-['General_Sans',sans-serif]">
        
        {/* Payment Processing Feedback */}
        {paymentState === "PAYMENT_PENDING" && (
          <div className="mb-8 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Payment processing via UPI...</p>
                <p className="text-xs text-[#475569]">Please complete the transfer in your UPI app. Do not refresh.</p>
              </div>
            </div>
            <button
              onClick={() => setPaymentState("IDLE")}
              className="text-xs font-mono font-medium text-[#475569] hover:text-[#0F172A] px-3 py-1.5 border border-[#E2E8F0] rounded-lg"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* ── 02. COMPACT & ELEGANT HERO ── */}
        <div className="mb-14 relative isolate overflow-hidden p-6 sm:p-10 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs text-left">
          <HomeHeroBackdrop mode="mesh" />

          <div className="relative z-10 max-w-3xl space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Satoshi',sans-serif] text-[#0F172A] tracking-tight leading-[1.1] m-0">
              Invest in Your Career. Not Just Another Tool.
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed m-0 font-['General_Sans',sans-serif]">
              Choose the right Hirevix experience for your career journey, from getting started to empowering an entire organization.
            </p>
          </div>
        </div>

        {/* ── 03. THREE POLISHED PRICING CARDS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-20">
          
          {/* ── CARD 01: FREE ── */}
          <div className="relative p-7 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] flex flex-col justify-between shadow-2xs hover:border-[#94A3B8] transition-all text-left">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#2563EB] uppercase tracking-wider">
                  Free Tier
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0] font-semibold">
                  No Card Required
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-['Satoshi',sans-serif] text-[#0F172A] tracking-tight tabular-nums">
                  ₹0
                </span>
                <span className="text-xs text-[#64748B] font-medium ml-1">
                  forever free
                </span>
              </div>

              {/* Plan Positioning & Description */}
              <h3 className="text-base font-bold font-['Satoshi',sans-serif] text-[#0F172A] m-0 mb-1">
                Start Your Journey.
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed m-0 mb-6">
                Explore the tools you need to begin building a stronger career foundation.
              </p>

              <div className="w-full h-px bg-[#E2E8F0] mb-6" />

              {/* Bullet Features */}
              <ul className="space-y-3 text-xs text-[#0F172A] p-0 m-0 list-none">
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Essential resume tools &amp; 1 active resume</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Basic resume analysis access (2 ATS scans/month)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Career exploration &amp; foundational roadmap</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Job discovery &amp; public opportunity search</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Interview preparation &amp; 2 mock interviews/month</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>35+ open-access university learning courses</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>5 AI career requests every day</span>
                </li>
              </ul>
            </div>

            {/* Card CTA */}
            <div className="mt-8 pt-6 border-t border-[#E2E8F0] space-y-2">
              <p className="text-[11px] text-center font-medium text-[#64748B] m-0">
                Ideal for students and individuals exploring Hirevix
              </p>
              <Link href="/register" className="block no-underline">
                <button
                  type="button"
                  className="w-full py-3 px-4 rounded-xl border border-[#CBD5E1] hover:border-[#0F172A] text-[#0F172A] hover:bg-[#F8FAFC] font-bold text-xs transition-all cursor-pointer"
                >
                  Get Started Free
                </button>
              </Link>
            </div>
          </div>

          {/* ── CARD 02: PRO — ₹99 / MONTH (OBSIDIAN CENTERPIECE WITH PURPLE PRIMARY CTA) ── */}
          <div className="relative p-7 sm:p-8 rounded-2xl bg-[#0F172A] text-white border-2 border-[#334155] flex flex-col justify-between shadow-[0_24px_56px_-14px_rgba(15,23,42,0.34)] z-10 transition-all text-left">
            <div>
              <div className="flex items-center justify-between mb-3 mt-1">
                <span className="text-xs font-mono font-bold text-[#38BDF8] uppercase tracking-wider">
                  Pro Candidate
                </span>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-[#F59E0B] text-[#0F172A] font-bold">
                  Most Popular
                </span>
              </div>

              {/* Price with Explicit Billing Unit */}
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-['Satoshi',sans-serif] text-white tracking-tight tabular-nums">
                  ₹99
                </span>
                <span className="text-xs font-mono font-medium text-[#A1A1AA] ml-1">
                  / month
                </span>
              </div>

              {/* Plan Positioning & Description */}
              <h3 className="text-base font-bold font-['Satoshi',sans-serif] text-white m-0 mb-1">
                Accelerate Your Career.
              </h3>
              <p className="text-xs text-[#D4D4D8] leading-relaxed m-0 mb-6">
                Complete toolkit to build tailored resumes, close gaps, and practice 1-on-1 interviews.
              </p>

              <div className="w-full h-px bg-white/12 mb-6" />

              {/* Bullet Features */}
              <ul className="space-y-3 text-xs text-[#E4E4E7] p-0 m-0 list-none font-medium">
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Advanced resume intelligence &amp; 10 active resumes</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>30 full 28-point ATS analyses every month</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>30 job description keyword tailorings / month</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>All premium ATS-verified resume templates</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Career Twin sync &amp; Proof of Skill Passport</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>30 AI mock interviews (text &amp; speech) every month</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Unlimited saved opportunities &amp; application tracker</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>50 AI career requests every day</span>
                </li>
              </ul>
            </div>

            {/* Card CTA */}
            <div className="mt-8 pt-6 border-t border-white/12 space-y-2">
              <p className="text-[11px] text-center font-medium text-[#A1A1AA] m-0">
                Best for students, graduates and working professionals
              </p>
              <button
                type="button"
                onClick={() => handleUpgrade("PRO_99")}
                className="w-full py-3.5 px-4 rounded-[10px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white font-bold text-xs shadow-[0_8px_22px_rgba(128,100,216,0.38)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Choose Pro (₹99 / month)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* ── CARD 03: ENTERPRISE — ₹149 / MEMBER / MONTH ── */}
          <div className="relative p-7 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] flex flex-col justify-between shadow-2xs hover:border-[#94A3B8] transition-all text-left">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#0F172A] uppercase tracking-wider">
                  Enterprise
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] font-semibold">
                  Colleges &amp; Organizations
                </span>
              </div>

              {/* Price with Explicit Billing Unit */}
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-['Satoshi',sans-serif] text-[#0F172A] tracking-tight tabular-nums">
                  ₹149
                </span>
                <span className="text-xs font-mono font-medium text-[#475569] ml-1">
                  / member / month
                </span>
              </div>

              {/* Plan Positioning & Description */}
              <h3 className="text-base font-bold font-['Satoshi',sans-serif] text-[#0F172A] m-0 mb-1">
                Empower Your Organization.
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed m-0 mb-6">
                Bring career development, skill intelligence and placement readiness together across your organization.
              </p>

              <div className="w-full h-px bg-[#E2E8F0] mb-6" />

              {/* Bullet Features */}
              <ul className="space-y-3 text-xs text-[#0F172A] p-0 m-0 list-none">
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold text-[#0F172A]">Everything included in Pro for each member</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>60 ATS analyses &amp; mock interviews per member/month</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Dedicated team workspace &amp; role administration</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Centralized member onboarding &amp; seat management</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Team skill gap telemetry &amp; cohort analytics</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Placement readiness reporting &amp; cohort exports</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Bulk roster onboarding &amp; centralized invoice billing</span>
                </li>
              </ul>
            </div>

            {/* Card CTA */}
            <div className="mt-8 pt-6 border-t border-[#E2E8F0] space-y-2">
              <p className="text-[11px] text-center font-medium text-[#64748B] m-0">
                Built for colleges, institutions and growing teams
              </p>
              <Link href="/organizations" className="block no-underline">
                <button
                  type="button"
                  className="w-full py-3 px-4 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Choose Enterprise</span>
                </button>
              </Link>
            </div>
          </div>

        </div>

        {/* ── 04. WHY HIREVIX / VALUE SECTION ── */}
        <div className="mb-20 p-8 sm:p-12 rounded-2xl bg-hirevix-dotted-soft border border-[#E2E8F0] shadow-xs text-left space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-['Satoshi',sans-serif] text-[#0F172A] tracking-tight m-0">
              One Connected Platform. Every Step of Your Career.
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed m-0">
              Traditional job tools treat resume writing, learning, and job hunting as isolated events. Hirevix binds every capability into a single intelligence loop where progress in one domain accelerates every other.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: "01",
                title: "Discover Direction",
                desc: "Explore high-growth engineering roles matched to your natural aptitude and background.",
                icon: Compass,
                accent: "text-[#0D9488]",
                bg: "bg-[#F0FDFA] border-[#99F6E4]",
              },
              {
                step: "02",
                title: "Build & Tailor Resumes",
                desc: "Create ATS-compliant documents and dynamically match keywords for specific job descriptions.",
                icon: FileCheck2,
                accent: "text-[#2563EB]",
                bg: "bg-[#EFF6FF] border-[#BFDBFE]",
              },
              {
                step: "03",
                title: "Bridge Skill Gaps",
                desc: "Learn through verified university coursework and complete practical engineering capstones.",
                icon: GraduationCap,
                accent: "text-[#D97706]",
                bg: "bg-[#FFFBEB] border-[#FDE68A]",
              },
              {
                step: "04",
                title: "Practice & Land Roles",
                desc: "Master technical and behavioral interviews with real-time AI drills and track applications.",
                icon: Award,
                accent: "text-[#059669]",
                bg: "bg-[#ECFDF5] border-[#A7F3D0]",
              },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.step} className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono font-bold">
                    <span className={v.accent}>{v.step}</span>
                    <span className={`w-7 h-7 rounded-lg border flex items-center justify-center ${v.bg}`}>
                      <Icon size={15} className={v.accent} />
                    </span>
                  </div>
                  <h4 className="text-sm font-bold font-['Satoshi',sans-serif] text-[#0F172A] m-0">
                    {v.title}
                  </h4>
                  <p className="text-xs text-[#475569] leading-relaxed m-0">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 05. DETAILED COMPARISON TABLE (6 CATEGORIES) ── */}
        <div className="mb-20 text-left space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-bold font-['Satoshi',sans-serif] text-[#0F172A] m-0">
                Side-by-Side Capability Breakdown
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] m-0">
                Transparent review of every feature, ceiling, and capability across all three plans.
              </p>
            </div>
          </div>

          {/* Mobile Plan Switcher Comparison (< 768px, zero horizontal table cutoff) */}
          <div className="block md:hidden space-y-4">
            <div className="sticky top-16 z-20 p-1.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-xs grid grid-cols-3 gap-1">
              {[
                { id: "free" as const, label: "Free · ₹0" },
                { id: "pro" as const, label: "Pro · ₹99" },
                { id: "enterprise" as const, label: "Teams · ₹149" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMobilePlanTab(t.id)}
                  className={cn(
                    "min-h-[40px] px-2 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border-none",
                    mobilePlanTab === t.id
                      ? "bg-[#0F172A] text-white shadow-xs"
                      : "bg-transparent text-[#475569] hover:text-[#0F172A]"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {COMPARISON_CATEGORIES.map((cat, cIdx) => (
                <div key={cIdx} className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-2xs">
                  <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
                    <div className="text-xs font-bold font-['Satoshi',sans-serif] text-[#0F172A] uppercase tracking-wider">
                      {cat.category}
                    </div>
                    <div className="text-[11px] text-[#64748B] mt-0.5">{cat.description}</div>
                  </div>
                  <div className="divide-y divide-[#F1F5F9]">
                    {cat.items.map((row, rIdx) => {
                      const val =
                        mobilePlanTab === "free"
                          ? row.free
                          : mobilePlanTab === "pro"
                          ? row.pro
                          : row.enterprise;
                      return (
                        <div key={rIdx} className="p-4 flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-[#0F172A]">{row.feature}</div>
                            <div className="text-[11px] text-[#64748B] mt-0.5 leading-snug">{row.subtext}</div>
                          </div>
                          <div className="shrink-0 text-right">
                            {typeof val === "boolean" ? (
                              val ? (
                                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#ECFDF5] text-[#059669]">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              ) : (
                                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F1F5F9] text-[#94A3B8]">
                                  <X className="w-3.5 h-3.5" />
                                </span>
                              )
                            ) : (
                              <span
                                className={cn(
                                  "inline-block px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold border",
                                  mobilePlanTab === "pro"
                                    ? "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]"
                                    : mobilePlanTab === "enterprise"
                                    ? "bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]"
                                    : "bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]"
                                )}
                              >
                                {val}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:block w-full overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
            <table className="w-full text-left text-xs divide-y divide-[#E2E8F0] min-w-[580px]">
              <thead className="bg-[#F8FAFC] text-[#0F172A] font-mono sticky top-0 z-10 border-b border-[#E2E8F0]">
                <tr>
                  <th className="py-4 px-6 font-bold uppercase tracking-wider text-[11px]">Feature &amp; Metric</th>
                  <th className="py-4 px-6 font-bold uppercase tracking-wider text-[11px] w-40">Free (₹0)</th>
                  <th className="py-4 px-6 font-bold uppercase tracking-wider text-[11px] w-48 text-[#2563EB]">Pro (₹99/mo)</th>
                  <th className="py-4 px-6 font-bold uppercase tracking-wider text-[11px] w-52 text-[#0F172A]">Enterprise (₹149/mem)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {COMPARISON_CATEGORIES.map((cat, cIdx) => (
                  <React.Fragment key={cIdx}>
                    <tr className="bg-[#F8FAFC] border-t border-[#E2E8F0]">
                      <td colSpan={4} className="py-3 px-6">
                        <span className="font-bold font-['Satoshi',sans-serif] text-xs text-[#0F172A] uppercase tracking-wider">
                          {cat.category}
                        </span>
                        <span className="text-[11px] text-[#64748B] ml-2 font-normal hidden sm:inline">
                          ({cat.description})
                        </span>
                      </td>
                    </tr>
                    {cat.items.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="py-3 px-6">
                          <span className="font-semibold text-[#0F172A] block">{row.feature}</span>
                          <span className="text-[11px] text-[#64748B] block">{row.subtext}</span>
                        </td>
                        <td className="py-3 px-6 text-[#475569]">
                          {typeof row.free === "boolean" ? (
                            row.free ? (
                              <Check className="w-4 h-4 text-[#059669]" />
                            ) : (
                              <X className="w-4 h-4 text-[#94A3B8]" />
                            )
                          ) : (
                            <span className="font-mono text-[11px]">{row.free}</span>
                          )}
                        </td>
                        <td className="py-3 px-6 text-[#0F172A] font-semibold">
                          {typeof row.pro === "boolean" ? (
                            row.pro ? (
                              <Check className="w-4 h-4 text-[#059669]" />
                            ) : (
                              <X className="w-4 h-4 text-[#94A3B8]" />
                            )
                          ) : (
                            <span className="font-mono text-[11px] text-[#2563EB]">{row.pro}</span>
                          )}
                        </td>
                        <td className="py-3 px-6 text-[#0F172A] font-medium">
                          {typeof row.enterprise === "boolean" ? (
                            row.enterprise ? (
                              <Check className="w-4 h-4 text-[#0D9488]" />
                            ) : (
                              <X className="w-4 h-4 text-[#94A3B8]" />
                            )
                          ) : (
                            <span className="font-mono text-[11px]">{row.enterprise}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── 06. DEDICATED ENTERPRISE SECTION ── */}
        <div className="mb-20 p-8 sm:p-12 rounded-2xl bg-hirevix-dotted border border-[#E2E8F0] shadow-xs text-left flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#2563EB]" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                ENTERPRISE &amp; INSTITUTIONAL ARCHITECTURE
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold font-['Satoshi',sans-serif] text-[#0F172A] tracking-tight m-0">
              Career Intelligence for Entire Organizations.
            </h2>

            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed m-0">
              Empower colleges, placement cells, and enterprise teams with centralized governance:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-[#0F172A]">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#059669]" />
                <span>Centralized team workspace &amp; member admin</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#059669]" />
                <span>Placement readiness insights &amp; reports</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#059669]" />
                <span>Team skill-gap analytics &amp; benchmarks</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#059669]" />
                <span>Bulk roster onboarding &amp; unified billing</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-4 shrink-0 w-full lg:w-72 text-center lg:text-left shadow-xs">
            <div>
              <span className="text-xs font-mono text-[#64748B] block">Enterprise Rate</span>
              <div className="text-3xl font-bold font-['Satoshi',sans-serif] text-[#0F172A] tabular-nums">
                ₹149
              </div>
              <span className="text-[11px] text-[#2563EB] font-semibold block">per member / month</span>
            </div>

            <Link href="/organizations" className="block no-underline">
              <button
                type="button"
                className="w-full py-3 px-4 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
              >
                <span>Explore Enterprise</span>
                <ArrowRight size={13} />
              </button>
            </Link>
          </div>
        </div>

        {/* ── 07. PRICING FAQ (10 DETAILED QUESTIONS) ── */}
        <div className="max-w-3xl mx-auto mb-20 text-left space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold font-['Satoshi',sans-serif] text-[#0F172A] m-0">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-[#475569] m-0">
              Transparent details on billing cycles, cancellation, security, and data handling.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden transition-all shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F8FAFC] transition"
                  >
                    <span className="font-bold text-sm text-[#0F172A]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={16}
                      className={cn(
                        "text-[#475569] transition-transform duration-200 shrink-0",
                        isOpen ? "rotate-180" : ""
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-0 text-xs text-[#475569] leading-relaxed border-t border-[#E2E8F0] mt-1">
                      <p className="m-0 pt-2">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 08. PRICING FINAL CONVERTING CTA ── */}
        <div className="p-8 sm:p-12 rounded-2xl bg-enhancv-cta-band text-white text-center space-y-5 shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-['Satoshi',sans-serif] text-white tracking-tight m-0">
              Your Next Career Move Starts Here.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed m-0 font-['General_Sans',sans-serif]">
              Build your skills, strengthen your profile and discover opportunities with Hirevix.
            </p>
            <div className="pt-3">
              <Link href="/register" className="inline-block no-underline">
                <button
                  type="button"
                  className="px-8 py-3.5 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Payment Modal */}
        <QRPaymentModal
          isOpen={isPaymentModalOpen}
          onClose={() => setIsPaymentModalOpen(false)}
          defaultPlanId={targetPlanId}
          onSuccess={() => router.push("/dashboard/payments")}
        />
      </main>

      {/* ── 09. GLOBAL PRESERVED FOOTER ── */}
      <HirevixFooter />
    </div>
  );
}
