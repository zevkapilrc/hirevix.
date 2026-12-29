"use client";

import React, { useEffect, useState } from "react";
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
import { FixedSectionJumpBar } from "@/src/components/navigation/FixedSectionJumpBar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import QRPaymentModal from "@/src/components/payment/QRPaymentModal";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { StarBorder } from "@/src/components/ui/StarBorder";
import { SpatialPerspectiveFrame } from "@/src/components/effects";
import { cn } from "@/lib/utils";

type PaymentState = "IDLE" | "PAYMENT_PENDING" | "PAYMENT_FAILED" | "PRO_ACTIVE";

interface ComparisonItem {
  feature: string;
  subtext: string;
  free: string | boolean;
  pro: string | boolean;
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
  const [proCycle, setProCycle] = useState<"PRO_99" | "PRO_950">("PRO_99");
  const [subInfo, setSubInfo] = useState<any | null>(null);

  useEffect(() => {
    if (!user?.uid) {
      setSubInfo(null);
      return;
    }
    let mounted = true;
    import("@/src/lib/services/paymentService").then(({ paymentService }) => {
      paymentService
        .getSubscriptionStatus()
        .then((res) => {
          if (mounted) setSubInfo(res);
        })
        .catch(() => {});
    });
    return () => {
      mounted = false;
    };
  }, [user?.uid]);

  const handleUpgrade = (planId: string = "PRO_99") => {
    if (subInfo?.is_pro) {
      router.push("/billing");
      return;
    }
    setTargetPlanId(planId);
    setIsPaymentModalOpen(true);
  };

  // Restore payment modal after reload / UPI app switch / login restore if ?order_id or localStorage has an active order
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const urlOrderId = params.get("order_id");
    let stored: { order_id?: string; plan_id?: string } | null = null;
    try {
      const raw =
        localStorage.getItem("hirevix_active_payment_order") ||
        sessionStorage.getItem("hirevix_active_payment_order");
      if (raw) stored = JSON.parse(raw);
    } catch {
      // ignore storage errors
    }
    const targetId = urlOrderId || stored?.order_id || "";
    if (targetId && targetId.startsWith("HVX-")) {
      if (stored?.plan_id) setTargetPlanId(stored.plan_id);
      setIsPaymentModalOpen(true);
    }
  }, []);

  const handleClosePaymentModal = () => {
    setIsPaymentModalOpen(false);
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("hirevix_active_payment_order");
        sessionStorage.removeItem("hirevix_active_payment_order");
        const u = new URL(window.location.href);
        if (u.searchParams.has("order_id")) {
          u.searchParams.delete("order_id");
          window.history.replaceState({}, "", u.toString());
        }
      } catch {
        // ignore
      }
    }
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
        },
        {
          feature: "Resume Templates",
          subtext: "Executive single-column & multi-role verified layouts",
          free: "Standard ATS templates",
          pro: "All premium templates",
        },
        {
          feature: "28-Point ATS Scans",
          subtext: "Deterministic evaluation against Workday & Greenhouse parsers",
          free: "2 / month",
          pro: "30 / month",
        },
        {
          feature: "Job Description Tailoring",
          subtext: "Line-by-line keyword match with interactive accept/reject",
          free: "Manual check",
          pro: "30 / month",
        },
        {
          feature: "Cover Letter Generator",
          subtext: "Context-aware cover letters matching target job descriptions",
          free: "Standard templates",
          pro: "Full AI tailoring",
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
        },
        {
          feature: "Career Path Roadmaps",
          subtext: "Step-by-step career path progression and milestones",
          free: "Basic roadmap",
          pro: "Full adaptive roadmap",
        },
        {
          feature: "Skill Gap Analysis",
          subtext: "Real-time radar comparing capabilities against target job roles",
          free: "Self-assessment",
          pro: "Real-time telemetry radar",
        },
        {
          feature: "Career Twin",
          subtext: "Continuous digital model of your professional competency",
          free: "Basic DNA",
          pro: "Full Career Twin sync",
        },
        {
          feature: "Proof of Skill Passport",
          subtext: "Cryptographically verifiable competency records & capstones",
          free: "Basic badges",
          pro: "Verified credentials & proofs",
        },
        {
          feature: "Adaptive Career Missions",
          subtext: "Targeted daily developmental actions that increase readiness",
          free: "Essential tasks",
          pro: "Dynamic personalized missions",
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
        },
        {
          feature: "Interview Preparation Tracks",
          subtext: "Structured prep tracks for junior, mid, and senior levels",
          free: "Concept guides",
          pro: "Advanced technical & behavioral",
        },
        {
          feature: "Text Mock Interviews",
          subtext: "Interactive chat interview simulation with rubric scoring",
          free: "2 / month",
          pro: "30 / month",
        },
        {
          feature: "Voice Mock Interviews",
          subtext: "Speech-to-text audio drill with verbal clarity feedback",
          free: "1 drill / month",
          pro: "Live speech-to-text drills",
        },
        {
          feature: "Interview Performance Analytics",
          subtext: "In-depth rubric grading, STAR framework analysis, and metrics",
          free: "Basic score",
          pro: "Detailed rubric & feedback",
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
        },
        {
          feature: "Saved Jobs Shortlist",
          subtext: "Personal bookmark collection of target opportunities",
          free: "5 saved jobs",
          pro: "Unlimited saved jobs",
        },
        {
          feature: "Application Tracker Kanban",
          subtext: "Drag-and-drop pipeline: Saved, Applied, Interviewing, Offer",
          free: "Basic Kanban",
          pro: "Advanced pipeline with alerts",
        },
        {
          feature: "AI Job Match Depth",
          subtext: "Profile-to-JD semantic match score and missing skill alerts",
          free: "Essential match",
          pro: "Deep match & skill gap alerts",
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
        },
        {
          feature: "Canonical Learning Paths",
          subtext: "10 industry tracks: AI, ML, Data, Full Stack, DevOps, Cloud, Cyber",
          free: "All 10 paths",
          pro: "All 10 paths with sync",
        },
        {
          feature: "Deterministic Assessments",
          subtext: "Topic quizzes with instant feedback and zero answer leaks",
          free: "Standard topic quizzes",
          pro: "Skill-evidence verified quizzes",
        },
        {
          feature: "Capstone Project Submissions",
          subtext: "GitHub repository submission verified for Skill Passport",
          free: "Project briefs",
          pro: "Repository verification & proof",
        },
        {
          feature: "AI Learning Assistant",
          subtext: "Context-aware concept explanation, code breakdown, and practice",
          free: "5 requests / day",
          pro: "50 requests / day",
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
      q: "Is Pro billed monthly?",
      a: "Yes. Pro is billed transparently at ₹99 per month for a 30-day cycle, or ₹950 per year (20% discount off ₹1,188). There are zero automatic recurring charges; you renew manually via UPI only when needed.",
    },
    {
      q: "Can I upgrade my plan later?",
      a: "Yes. You can start on the Free tier and upgrade to Pro Monthly or Pro Annual at any time. All of your created resumes, learning progress, assessment scores, and saved jobs are permanently preserved when upgrading.",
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
    <div className="min-h-screen bg-[#F7F5F2] text-[#28252D] font-sans selection:bg-[#E6E1EC] selection:text-[#5F4A8B] overflow-x-clip">
      {/* ── 01. GLOBAL PRESERVED NAVBAR ── */}
      <MarketingNavbar />
      <FixedSectionJumpBar
        testIdPrefix="pricing"
        ariaLabel="Pricing Page Sections"
        items={[
          { id: "overview", label: "Overview", targetId: "pricing-overview", icon: Sparkles },
          { id: "plans", label: "Free & Pro Plans", shortLabel: "Plans", targetId: "pricing-plans", icon: CreditCard },
          { id: "workflow", label: "Connected Loop", shortLabel: "Ecosystem", targetId: "pricing-workflow", icon: Compass },
          { id: "comparison", label: "Full Comparison", shortLabel: "Compare", targetId: "pricing-comparison", icon: Layers },
          { id: "faq", label: "FAQ", targetId: "pricing-faq", icon: HelpCircle },
        ]}
      />

      <main id="main-content" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        
        {/* Payment Processing Feedback */}
        {paymentState === "PAYMENT_PENDING" && (
          <div className="mb-6 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#28252D]">Payment processing via UPI...</p>
                <p className="text-xs text-[#7E778B]">Please complete the transfer in your UPI app. Do not refresh.</p>
              </div>
            </div>
            <button
              onClick={() => setPaymentState("IDLE")}
              className="text-xs font-mono font-medium text-[#7E778B] hover:text-[#28252D] px-3 py-1.5 border border-[#E6E1EC] rounded-lg"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* ── 02. COMPACT HERO & PRO BILLING SWITCHER ── */}
        <div id="pricing-overview" className="mb-7 relative isolate overflow-hidden p-5 sm:p-7 rounded-[20px] bg-surface border border-line text-left flex flex-col md:flex-row md:items-end justify-between gap-5 shadow-level-1">
          <HomeHeroBackdrop />
          <div className="relative z-10 max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] text-[11px] font-mono font-bold uppercase tracking-wider">
              Transparent INR Pricing · Zero Auto-Debit
            </span>
            <h1 className="type-page-heading text-2xl sm:text-3xl lg:text-[36px] font-bold font-heading text-[#28252D] tracking-tight leading-[1.15] m-0">
              Simple, transparent pricing for every career stage
            </h1>
            <p className="text-xs sm:text-sm text-[#575163] leading-relaxed m-0">
              Start free with core ATS checks. Upgrade to Pro for ₹99/month or save 20% annually at ₹950/year via UPI with zero auto-debit.
            </p>
          </div>

          <div className="relative z-10 inline-flex items-center p-1 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setProCycle("PRO_99")}
              className={cn(
                "px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border-none",
                proCycle === "PRO_99" ? "bg-[#5F4A8B] text-white shadow-xs" : "bg-transparent text-[#575163] hover:text-[#28252D]"
              )}
            >
              Monthly · ₹99
            </button>
            <button
              type="button"
              onClick={() => setProCycle("PRO_950")}
              className={cn(
                "px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border-none flex items-center gap-1.5",
                proCycle === "PRO_950" ? "bg-[#5F4A8B] text-white shadow-xs" : "bg-transparent text-[#575163] hover:text-[#28252D]"
              )}
            >
              <span>Annual · ₹950</span>
              <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-bold", proCycle === "PRO_950" ? "bg-[#FEF8D4] text-[#49376F]" : "bg-[#FEF8D4] text-[#49376F]")}>Save 20%</span>
            </button>
          </div>
        </div>

        {/* ── 03. TWO POLISHED INDIVIDUAL PRICING CARDS ── */}
        <div id="pricing-plans" className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 items-stretch mb-12">
          
          {/* ── CARD 01: FREE ── */}
          <div className="relative p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between hover:border-[#5F4A8B]/40 transition-all text-left">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#5F4A8B] uppercase tracking-wider">
                  Free Tier
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC] font-semibold">
                  No Card Required
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-3xl sm:text-4xl font-bold font-display text-[#28252D] tracking-tight tabular-nums">
                  ₹0
                </span>
                <span className="text-xs text-[#7E778B] font-medium ml-1">
                  forever free
                </span>
              </div>

              {/* Plan Positioning & Description */}
              <h3 className="text-base font-bold font-display text-[#28252D] m-0 mb-1">
                Start Your Journey.
              </h3>
              <p className="text-xs text-[#7E778B] leading-relaxed m-0 mb-4">
                Explore the tools you need to begin building a stronger career foundation.
              </p>

              <div className="w-full h-px bg-[#E8DFF0] mb-4" />

              {/* Bullet Features */}
              <ul className="space-y-2.5 text-xs text-[#28252D] p-0 m-0 list-none">
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Essential resume tools &amp; 1 active resume</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Basic resume analysis access (2 ATS scans/month)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Career exploration &amp; foundational roadmap</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Job discovery &amp; public opportunity search</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>Interview preparation &amp; 2 mock interviews/month</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>35+ open-access university learning courses</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span>5 AI career requests every day</span>
                </li>
              </ul>
            </div>

            {/* Card CTA */}
            <div className="mt-6 pt-4 border-t border-[#E6E1EC] space-y-2">
              <p className="text-[11px] text-center font-medium text-[#7E778B] m-0">
                Ideal for students and individuals exploring Hirevix
              </p>
              <Link href="/register" className="block no-underline">
                <button
                  type="button"
                  className="w-full py-2.5 px-4 rounded-xl border border-[#E6E1EC] hover:border-[#5F4A8B] text-[#28252D] hover:bg-[#FFFFFF] font-bold text-xs transition-all cursor-pointer"
                >
                  Get Started Free
                </button>
              </Link>
            </div>
          </div>

          {/* ── CARD 02: PRO — ₹99/MO OR ₹950/YEAR (20% OFF) ── */}
          <SpatialPerspectiveFrame maxTilt={2.5} perspective={1200} className="h-full z-10">
            <div className="relative h-full p-6 rounded-2xl bg-gradient-to-br from-[#392A59] via-[#5F4A8B] to-[#49376F] border-2 border-[#7966A0]/60 shadow-[0_24px_56px_-16px_rgba(95,74,139,0.42)] text-white flex flex-col justify-between transition-all text-left">
            <div>
              <div className="flex items-center justify-between mb-3 mt-1">
                <span className="text-xs font-mono font-bold text-[#FEF8D4] uppercase tracking-wider">
                  {proCycle === "PRO_99" ? "Pro Monthly" : "Pro Annual · 20% Off"}
                </span>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] font-bold">
                  {proCycle === "PRO_99" ? "Most Popular" : "Save ₹238 / yr"}
                </span>
              </div>

              {/* Price with Explicit Billing Unit */}
              <div className="flex flex-wrap items-baseline gap-2 my-3">
                <span className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight tabular-nums">
                  {proCycle === "PRO_99" ? "₹99" : "₹950"}
                </span>
                {proCycle === "PRO_950" && (
                  <span className="text-sm font-mono text-white/60 line-through">
                    ₹1,188
                  </span>
                )}
                <span className="text-xs font-mono font-medium text-[#E8DFF0]">
                  {proCycle === "PRO_99" ? "/ month (30 days)" : "/ year (₹79/mo · 365 days)"}
                </span>
              </div>

              {/* Quick Plan Selector Inside Pro Card */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/20 border border-white/15 mb-4">
                <button
                  type="button"
                  onClick={() => setProCycle("PRO_99")}
                  className={cn(
                    "py-1.5 px-2.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer border-none",
                    proCycle === "PRO_99"
                      ? "bg-[#FEF8D4] text-[#49376F]"
                      : "bg-transparent text-white/80 hover:text-white"
                  )}
                >
                  Monthly · ₹99
                </button>
                <button
                  type="button"
                  onClick={() => setProCycle("PRO_950")}
                  className={cn(
                    "py-1.5 px-2.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer border-none",
                    proCycle === "PRO_950"
                      ? "bg-[#FEF8D4] text-[#49376F]"
                      : "bg-transparent text-white/80 hover:text-white"
                  )}
                >
                  Annual · ₹950 (-20%)
                </button>
              </div>

              {/* Plan Positioning & Description */}
              <h3 className="text-base font-bold font-display text-white m-0 mb-1">
                Accelerate Your Career.
              </h3>
              <p className="text-xs text-[#E8DFF0] leading-relaxed m-0 mb-4">
                Complete toolkit to build tailored resumes, unlock all 110+ templates, close skill gaps, and practice 1-on-1 interviews.
              </p>

              <div className="w-full h-px bg-white/15 mb-4" />

              {/* Bullet Features */}
              <ul className="space-y-2.5 text-xs text-white/95 p-0 m-0 list-none font-medium">
                {[
                  "Advanced resume intelligence & 10 active resumes",
                  "30 full 28-point ATS analyses every month",
                  "30 job description keyword tailorings / month",
                  "All 110+ premium resume, cover letter & branding templates",
                  "Career Twin sync & Proof of Skill Passport",
                  "30 AI mock interviews (text & speech) every month",
                  "Unlimited saved opportunities & application tracker",
                  "50 AI career requests every day",
                ].map((featLabel) => (
                  <li key={featLabel} className="flex items-start gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-[#FEF8D4]/20 border border-[#FEF8D4]/45 text-[#FEF8D4] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                    </div>
                    <span>{featLabel}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Highly Visible Payment CTA Button */}
            <div className="mt-6 pt-4 border-t border-white/15 space-y-2.5">
              <p className="text-[11px] text-center font-medium text-[#E8DFF0] m-0">
                Manual UPI renewal · Zero auto-debit · Cancel anytime
              </p>
              <button
                type="button"
                data-testid="pricing-pay-pro-btn"
                onClick={() => handleUpgrade(proCycle)}
                className="w-full py-3 px-4 rounded-xl bg-[#FEF8D4] hover:bg-[#FFFFFF] text-[#28252D] border border-[#EDE3AE] font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <CreditCard className="w-4 h-4 text-[#5F4A8B]" />
                <span>
                  {subInfo?.is_pro
                    ? "Already a Pro Member · Manage Plan"
                    : proCycle === "PRO_99"
                    ? "Pay ₹99 via UPI · Activate Pro Monthly"
                    : "Pay ₹950 via UPI · Pro Annual (20% Off)"}
                </span>
                <ArrowRight className="w-4 h-4 text-[#5F4A8B]" />
              </button>
              {!subInfo?.is_pro && proCycle !== "PRO_99" && (
                <button
                  type="button"
                  onClick={() => handleUpgrade("PRO_99")}
                  className="w-full py-1.5 text-[11px] font-semibold text-[#FEF8D4]/90 hover:text-white underline cursor-pointer bg-transparent border-none"
                >
                  Or pay ₹99 for 1 month instead
                </button>
              )}
            </div>
            </div>
          </SpatialPerspectiveFrame>

        </div>

        {/* ── 04. WHY Hirevix. / VALUE SECTION ── */}
        <div id="pricing-workflow" className="mb-12 p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-left space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold font-display text-[#28252D] tracking-tight m-0">
              One Connected Platform. Every Step of Your Career.
            </h2>
            <p className="text-xs sm:text-sm text-[#7E778B] leading-relaxed m-0">
              Hirevix binds resume intelligence, learning paths, mock interviews, and job tracking into one unified loop.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: "01",
                title: "Discover Direction",
                desc: "Explore high-growth roles matched to your aptitude and background.",
                icon: Compass,
              },
              {
                step: "02",
                title: "Build & Tailor Resumes",
                desc: "Create ATS-compliant documents and match keywords for specific JDs.",
                icon: FileCheck2,
              },
              {
                step: "03",
                title: "Bridge Skill Gaps",
                desc: "Learn through structured university coursework and practical capstones.",
                icon: GraduationCap,
              },
              {
                step: "04",
                title: "Practice & Land Roles",
                desc: "Master technical and behavioral interviews and track every application.",
                icon: Award,
              },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.step} className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono font-bold">
                    <span className="text-[#5F4A8B]">{v.step}</span>
                    <span className="w-7 h-7 rounded-lg bg-[#E8DFF0] border border-[#E6E1EC] flex items-center justify-center">
                      <Icon size={14} className="text-[#5F4A8B]" />
                    </span>
                  </div>
                  <h4 className="text-sm font-bold font-display text-[#28252D] m-0">
                    {v.title}
                  </h4>
                  <p className="text-xs text-[#7E778B] leading-relaxed m-0">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 05. SIMPLE & CLEAR PLAN COMPARISON TABLE ── */}
        <div id="pricing-comparison" className="mb-12 text-left space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1">
              <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                Plan Comparison
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-[#28252D] m-0">
                Free vs. Pro at a glance
              </h2>
            </div>
            <p className="text-xs text-[#7E778B] m-0">
              Clean manual billing: ₹0 Free · ₹99/mo Monthly · ₹950/yr Annual (20% off)
            </p>
          </div>

          <div className="w-full overflow-x-auto rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm divide-y divide-[#E6E1EC] min-w-[540px]">
              <thead className="bg-[#F7F5F2] text-[#28252D] border-b border-[#E6E1EC]">
                <tr>
                  <th className="py-3.5 px-5 font-semibold text-xs uppercase tracking-wider text-[#575163]">
                    Capability
                  </th>
                  <th className="py-3.5 px-5 font-semibold text-xs uppercase tracking-wider text-[#575163] w-36 sm:w-44">
                    Free · ₹0
                  </th>
                  <th className="py-3.5 px-5 font-bold text-xs uppercase tracking-wider text-[#5F4A8B] bg-[#FEF8D4]/55 w-44 sm:w-56">
                    {proCycle === "PRO_99" ? "Pro · ₹99/mo" : "Pro Annual · ₹950/yr"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1EC]">
                {[
                  { feature: "Active Resumes in Studio", free: "1 resume", pro: "10 resumes" },
                  { feature: "Templates & Branding Kit", free: "Standard ATS", pro: "All 110+ Templates" },
                  { feature: "28-Point ATS Audits", free: "2 / month", pro: "30 / month" },
                  { feature: "Job Description Tailoring", free: "Manual check", pro: "30 AI runs / month" },
                  { feature: "Cover Letter Generator", free: "Basic templates", pro: "AI-personalized drafts" },
                  { feature: "Mock Interviews (Text & Voice)", free: "2 / month", pro: "30 / month" },
                  { feature: "Career Twin & Skill Passport", free: "Core DNA", pro: "Full sync & badges" },
                  { feature: "Saved Jobs & App Tracker", free: "5 saved jobs", pro: "Unlimited" },
                  { feature: "Helix AI Copilot Quota", free: "5 requests / day", pro: "50 requests / day" },
                  { feature: "Auto-Debit / Lock-in", free: "None", pro: "None (Manual UPI)" },
                ].map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F7F5F2]/60 transition-colors">
                    <td className="py-3 px-5 font-medium text-[#28252D]">{row.feature}</td>
                    <td className="py-3 px-5 text-[#575163] font-mono text-xs">{row.free}</td>
                    <td className="py-3 px-5 font-semibold text-[#49376F] bg-[#FEF8D4]/25 font-mono text-xs">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
                        <span>{row.pro}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── 07. PRICING FAQ ── */}
        <div id="pricing-faq" className="max-w-3xl mx-auto mb-12 text-left space-y-4">
          <div className="text-center space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold font-display text-[#28252D] m-0">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-[#7E778B] m-0">
              Transparent details on billing cycles, cancellation, security, and data handling.
            </p>
          </div>

          <div className="space-y-2.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FFFFFF] transition border-none bg-transparent"
                  >
                    <span className="font-semibold text-xs sm:text-sm text-[#28252D]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={16}
                      className={cn(
                        "text-[#7E778B] transition-transform duration-200 shrink-0",
                        isOpen ? "rotate-180" : ""
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-0 text-xs text-[#7E778B] leading-relaxed border-t border-[#E6E1EC]">
                      <p className="m-0 pt-2.5">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 08. PRICING FINAL CONVERTING CTA ── */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] text-center space-y-4">
          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="text-xl sm:text-3xl font-bold font-display text-[#28252D] tracking-tight m-0">
              Your Next Career Move Starts Here.
            </h2>
            <p className="text-xs sm:text-sm text-[#575163] leading-relaxed m-0">
              Build your skills, strengthen your profile and discover opportunities with Hirevix.
            </p>
            <div className="pt-2">
              <Link href="/register" className="inline-block no-underline">
                <button
                  type="button"
                  className="px-6 py-3 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white font-bold text-xs transition-all inline-flex items-center gap-2 cursor-pointer border-none shadow-sm"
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
          onClose={handleClosePaymentModal}
          defaultPlanId={targetPlanId}
          onSuccess={() => router.push("/dashboard/payments")}
        />
      </main>

      {/* ── 09. GLOBAL PRESERVED FOOTER ── */}
      <HirevixFooter />
    </div>
  );
}
