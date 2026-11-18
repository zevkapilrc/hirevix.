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
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import QRPaymentModal from "@/src/components/payment/QRPaymentModal";
import { DirectionalConnector } from "@/src/components/storytelling/DirectionalConnector";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";
import { cn } from "@/lib/utils";

type PaymentState = "IDLE" | "PAYMENT_PENDING" | "PAYMENT_FAILED" | "PRO_ACTIVE";

export default function PricingPage() {
  const router = useRouter();
  const { user } = useFirebaseAuth();

  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [paymentState, setPaymentState] = useState<PaymentState>("IDLE");
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [targetPlanId, setTargetPlanId] = useState<string>("PRO_99");

  const prices = {
    free: "₹0",
    pro: billingCycle === "annual" ? "₹199" : "₹99",
    proPeriod: billingCycle === "annual" ? "/ year (Billed ₹199 annually · 365 Days)" : "/ month (Billed ₹99 monthly · 30 Days)",
  };

  const handleUpgrade = (planId: string = "PRO_99") => {
    setTargetPlanId(planId);
    setIsPaymentModalOpen(true);
  };

  const COMPARISON_ROWS = [
    {
      feature: "Active Master Resumes",
      subtext: "Multiple targeted profiles with version history",
      free: "1 resume",
      pro: "10 active resumes",
      enterprise: "10+ / member",
      proOnly: false,
    },
    {
      feature: "28-Point Deterministic ATS Parser Scans",
      subtext: "Simulates Workday, Greenhouse, Taleo, and Lever tokenizers",
      free: "2 / month",
      pro: "30 / month",
      enterprise: "60 / member / mo",
      proOnly: false,
    },
    {
      feature: "JD Tailoring & Keyword Matching",
      subtext: "Side-by-side keyword match with line-by-line accept/reject",
      free: "Manual check",
      pro: "30 / month",
      enterprise: "60 / member / mo",
      proOnly: false,
    },
    {
      feature: "AI Mock Interview Arena",
      subtext: "Speech-to-text voice drills with line-by-line rubric evaluation",
      free: "2 / month",
      pro: "30 / month",
      enterprise: "60 / member / mo",
      proOnly: false,
    },
    {
      feature: "Career Twin & Skill Passport",
      subtext: "Career roadmap, skill gap analysis, and verified credentials",
      free: "Basic roadmap",
      pro: "Full Twin & Passport",
      enterprise: "Full + Team Benchmarks",
      proOnly: false,
    },
    {
      feature: "AI Requests Ceiling",
      subtext: "Context-aware AI bullet writing, interview prep & career advisory",
      free: "5 requests / day",
      pro: "50 requests / day",
      enterprise: "Unlimited / pooled",
      proOnly: false,
    },
    {
      feature: "All Premium Resume Templates",
      subtext: "Executive single-column and corporate ATS verified designs",
      free: "Standard templates",
      pro: "All premium templates",
      enterprise: "All premium + custom",
      proOnly: false,
    },
    {
      feature: "Dedicated Team Workspace & Admin Dashboard",
      subtext: "Centralized member onboarding, batch management, and permissions",
      free: false,
      pro: false,
      enterprise: true,
      proOnly: true,
    },
    {
      feature: "Team Skill Gap & Placement Readiness Reports",
      subtext: "Cohort benchmarking and institutional readiness export",
      free: false,
      pro: false,
      enterprise: true,
      proOnly: true,
    },
    {
      feature: "Centralized Billing & Bulk Member Onboarding",
      subtext: "Consolidated organization invoice with single checkout",
      free: false,
      pro: false,
      enterprise: true,
      proOnly: true,
    },
    {
      feature: "Export ATS-Formatted PDF & Word DOCX",
      subtext: "Zero multi-column crashes, OCR-clean executive typesetting",
      free: true,
      pro: true,
      enterprise: true,
      proOnly: false,
    },
    {
      feature: "Indian UPI, RuPay Cards & Instant GST Invoices",
      subtext: "Zero foreign transaction fees, instant download in Settings",
      free: true,
      pro: true,
      enterprise: true,
      proOnly: false,
    },
    {
      feature: "Zero Data Resale & Instant Account Deletion",
      subtext: "Your resume is never shared with third-party recruiters",
      free: true,
      pro: true,
      enterprise: true,
      proOnly: false,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#17143F] font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <MarketingNavbar />

      <main id="main-content" className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-14 pb-24">
        {/* Payment Notifications */}
        {paymentState === "PAYMENT_PENDING" && (
          <div className="mb-8 p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#FF8A3D] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#17143F]">Payment processing via UPI...</p>
                <p className="text-xs text-[#51607A]">Please accept the authorization request in your UPI app (Google Pay, PhonePe, Paytm). Do not refresh.</p>
              </div>
            </div>
            <button
              onClick={() => setPaymentState("IDLE")}
              className="text-xs font-mono font-medium text-[#51607A] hover:text-[#17143F] px-3 py-1.5 border border-[#E9E2FF] rounded-lg"
            >
              Cancel
            </button>
          </div>
        )}

        {paymentState === "PAYMENT_FAILED" && (
          <div className="mb-8 p-4 rounded-xl bg-[#FEF2F2] border border-[#E9E2FF] flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-[#DC2626] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#DC2626]">Payment authorization was not completed</p>
                <p className="text-xs text-[#51607A]">Your bank or UPI app declined or timed out. Zero funds were deducted.</p>
              </div>
            </div>
            <button
              onClick={() => handleUpgrade("PRO_99")}
              className="text-xs font-semibold text-white bg-[#6941F5] hover:bg-[#5427D9] px-3.5 py-1.5 rounded-lg flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retry UPI
            </button>
          </div>
        )}

        {paymentState === "PRO_ACTIVE" && (
          <div className="mb-8 p-4 rounded-xl bg-[#F0FDF4] border border-[#E9E2FF] flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#10B981]">Hirevix Pro is active</p>
                <p className="text-xs text-[#51607A]">Your workspace has unlimited 28-point ATS scans, live interview arena drills, and full Helix copilot access.</p>
              </div>
            </div>
            <Link
              href="/dashboard"
              className="text-xs font-semibold text-white bg-[#10B981] hover:bg-[#6941F5] px-4 py-2 rounded-lg"
            >
              Open dashboard
            </Link>
          </div>
        )}

        {/* ── Editorial Header ── */}
        <div className="mb-14 relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-white border border-[#E9E2FF]/60 shadow-xs">
          {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
          <HeroPatternOverlay opacity={0.18} />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[11px] font-mono font-medium text-[#6941F5] mb-4">
              <span>PRICING LEDGER · AUDITED RATES</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E9E2FF]">
              <div className="max-w-2xl">
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#17143F] tracking-tight leading-[1.08]">
                  Transparent pricing. <span className="text-[#6941F5]">No trap doors.</span>
                </h1>
                <p className="text-base sm:text-lg text-[#51607A] mt-4 leading-relaxed">
                  Free covers your essential ATS scan and document fixes. Pro unlocks unlimited volume, live voice interview drills, and 1-click JD tailoring.
                </p>
              </div>

              {/* Monthly vs Annual Toggle */}
              <div className="shrink-0 flex items-center p-1 bg-white border border-[#E9E2FF] rounded-xl self-start lg:self-auto shadow-xs">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={cn(
                  "px-4 py-2 text-xs font-medium rounded-lg transition-all",
                  billingCycle === "monthly"
                    ? "bg-[#6941F5] text-white shadow-xs"
                    : "text-[#51607A] hover:text-[#17143F]"
                )}
              >
                Monthly billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("annual")}
                className={cn(
                  "px-4 py-2 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5",
                  billingCycle === "annual"
                    ? "bg-[#6941F5] text-white shadow-xs"
                    : "text-[#51607A] hover:text-[#17143F]"
                )}
              >
                <span>Annual billing</span>
              </button>
            </div>
          </div>
        </div>
      </div>

        {/* ── 3-Column Plan Grid: Free, Pro, Enterprise ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-16">
          
          {/* ── CARD 01 — FREE ── */}
          <div className="relative p-7 sm:p-8 rounded-3xl bg-white border border-[#E7E3F5] flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#6B6585] uppercase tracking-wider">
                  01 — FREE
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 font-semibold">
                  No Card Required
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-display text-[#1B1535] tracking-tight tabular-nums">
                  ₹0
                </span>
              </div>

              {/* Subtitle */}
              <p className="text-sm font-medium text-[#6B6585] m-0 mb-6">
                Start your career journey
              </p>

              <div className="w-full h-px bg-[#E7E3F5] mb-6" />

              {/* Bullet Features */}
              <ul className="space-y-3.5 text-xs text-[#3B3558] p-0 m-0 list-none">
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Build your first resume</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">2 ATS analyses every month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Basic career roadmap</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">2 mock interviews every month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Explore jobs and learning resources</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">5 AI requests every day</span>
                </li>
              </ul>
            </div>

            {/* Card Footer */}
            <div className="mt-8 pt-6 border-t border-[#E7E3F5] space-y-3">
              <p className="text-[11px] text-center font-medium text-[#6B6585] m-0">
                Perfect for getting started
              </p>
              <Link href="/resume" className="block no-underline">
                <button
                  type="button"
                  className="w-full py-3 px-4 rounded-xl border border-[#E7E3F5] text-[#1B1535] font-bold text-xs hover:border-[#5B3FD9] hover:bg-[#FAF8FF] transition-all cursor-pointer"
                >
                  Start Free — No Card Needed
                </button>
              </Link>
            </div>
          </div>

          {/* ── CARD 02 — PRO (MOST POPULAR) ── */}
          <div className="relative p-7 sm:p-8 rounded-3xl bg-gradient-to-b from-[#FAF8FF] via-white to-[#FAF8FF] border-2 border-[#5B3FD9] flex flex-col justify-between shadow-xl shadow-violet-500/10 lg:-translate-y-2 z-10 transition-all duration-200">
            {/* Most Popular Floating Pill */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-[#5B3FD9] to-[#7B57FF] text-white shadow-sm ring-2 ring-white">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>MOST POPULAR</span>
              </span>
            </div>

            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-3 mt-1">
                <span className="text-xs font-mono font-bold text-[#5B3FD9] uppercase tracking-wider">
                  02 — PRO
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 border border-violet-200 font-semibold">
                  Individual Candidate
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-display text-[#1B1535] tracking-tight tabular-nums">
                  {billingCycle === "annual" ? "₹199" : "₹99"}
                </span>
                <span className="text-xs font-mono font-medium text-[#6B6585] ml-1">
                  {billingCycle === "annual" ? "/ year" : "/ month"}
                </span>
              </div>

              {/* Subtitle */}
              <p className="text-sm font-semibold text-[#5B3FD9] m-0 mb-6">
                Everything you need to move forward
              </p>

              <div className="w-full h-px bg-[#E7E3F5] mb-6" />

              {/* Bullet Features */}
              <ul className="space-y-3.5 text-xs text-[#1B1535] p-0 m-0 list-none">
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">10 active resumes</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">30 full ATS analyses every month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">30 JD tailorings every month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">All premium resume templates</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">Career Twin and Skill Passport</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">30 mock interviews every month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">Unlimited saved jobs and applications</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold">50 AI requests every day</span>
                </li>
              </ul>
            </div>

            {/* Card Footer */}
            <div className="mt-8 pt-6 border-t border-[#E7E3F5] space-y-3">
              <p className="text-[11px] text-center font-semibold text-[#5B3FD9] m-0">
                Best for students and professionals
              </p>
              <button
                type="button"
                onClick={() => handleUpgrade(billingCycle === "annual" ? "PRO_199" : "PRO_99")}
                className="w-full py-3.5 px-5 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] text-white font-bold text-xs shadow-md shadow-violet-500/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.99]"
              >
                <span>{billingCycle === "annual" ? "Upgrade to Pro Annual (₹199)" : "Upgrade to Pro Monthly (₹99)"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* ── CARD 03 — ENTERPRISE ── */}
          <div className="relative p-7 sm:p-8 rounded-3xl bg-white border border-[#E7E3F5] flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#6B6585] uppercase tracking-wider">
                  03 — ENTERPRISE
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                  Colleges &amp; Teams
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-4xl sm:text-5xl font-bold font-display text-[#1B1535] tracking-tight tabular-nums">
                  ₹149
                </span>
                <span className="text-xs font-mono font-medium text-[#6B6585] ml-1">
                  / member / month
                </span>
              </div>

              {/* Subtitle */}
              <p className="text-sm font-medium text-[#6B6585] m-0 mb-6">
                Build a career-ready organization
              </p>

              <div className="w-full h-px bg-[#E7E3F5] mb-6" />

              {/* Bullet Features */}
              <ul className="space-y-3.5 text-xs text-[#3B3558] p-0 m-0 list-none">
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-semibold text-[#1B1535]">Everything included in Pro</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">60 ATS analyses per member/month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">60 mock interviews per member/month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Dedicated team workspace</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Centralized member management</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Organization admin dashboard</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Team skill gap analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Placement readiness reports</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Bulk member onboarding</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                  </div>
                  <span className="font-medium">Centralized billing</span>
                </li>
              </ul>
            </div>

            {/* Card Footer */}
            <div className="mt-8 pt-6 border-t border-[#E7E3F5] space-y-3">
              <p className="text-[11px] text-center font-medium text-[#6B6585] m-0">
                Built for colleges and organizations
              </p>
              <Link href="/organizations" className="block no-underline">
                <button
                  type="button"
                  className="w-full py-3 px-4 rounded-xl bg-ink-950 text-white font-bold text-xs hover:bg-ink-800 transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Contact for Organizations</span>
                </button>
              </Link>
            </div>
          </div>

        </div>

        {/* ── Real Payment Workflow Sequence ── */}
        <div className="mb-14 p-5 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
          <div className="text-center mb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#F0ECFF] px-2.5 py-0.5 rounded-full border border-[#E9E2FF]">
              TRANSPARENT TRANSACTION PROTOCOL
            </span>
            <h3 className="font-display font-extrabold text-base text-[#17143F] mt-1.5 mb-0.5">
              How Hirevix Payment &amp; Verification Works
            </h3>
            <p className="text-xs text-[#51607A] m-0">
              Zero recurring credit card surprise charges. 100% transparent manual UPI QR and net banking verification.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2 text-xs overflow-x-auto max-w-full pb-1 no-scrollbar">
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] w-full lg:w-auto flex-1 min-w-[140px]">
              <div className="w-6 h-6 rounded-lg bg-[#6941F5] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                01
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[#17143F] block truncate">Select Plan</span>
                <span className="text-[10px] text-[#51607A] font-mono block truncate">Monthly / Annual</span>
              </div>
            </div>

            <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden lg:flex" />

            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] w-full lg:w-auto flex-1 min-w-[140px]">
              <div className="w-6 h-6 rounded-lg bg-[#6941F5] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                02
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[#17143F] block truncate">Review Amount</span>
                <span className="text-[10px] text-[#51607A] font-mono block truncate">Exact Indian INR</span>
              </div>
            </div>

            <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden lg:flex" />

            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] w-full lg:w-auto flex-1 min-w-[140px]">
              <div className="w-6 h-6 rounded-lg bg-[#6941F5] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                03
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[#17143F] block truncate">Pay via UPI QR</span>
                <span className="text-[10px] text-[#51607A] font-mono block truncate">GPay / PhonePe</span>
              </div>
            </div>

            <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden lg:flex" />

            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] w-full lg:w-auto flex-1 min-w-[140px]">
              <div className="w-6 h-6 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                04
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[#17143F] block truncate">Admin Audit</span>
                <span className="text-[10px] text-[#51607A] font-mono block truncate">UTR Verification</span>
              </div>
            </div>

            <DirectionalConnector direction="horizontal" variant="subtle" size="sm" className="hidden lg:flex" />

            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 w-full lg:w-auto flex-1 min-w-[140px]">
              <div className="w-6 h-6 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                05
              </div>
              <div className="min-w-0">
                <span className="font-bold text-emerald-950 block truncate">Pro Activated</span>
                <span className="text-[10px] text-emerald-700 font-mono block truncate">Instant Unlocked</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── College & Placement Cell Cohort Pack ── */}
        <div className="mb-20 p-8 rounded-2xl bg-white border border-[#E9E2FF] shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-1.5">
              <Building2 className="w-4 h-4 text-[#6941F5]" />
              <span className="text-[11px] font-mono uppercase text-[#6941F5] font-semibold tracking-wider">
                INSTITUTIONAL COHORTS
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl text-[#17143F]">
              University T&P Cell & Batch Licensing
            </h3>
            <p className="text-xs text-[#51607A] mt-2 leading-relaxed">
              Equip your entire graduating engineering or management batch (100 to 1,500+ students). Includes central placement coordinator dashboard, batch ATS pass/fail benchmarks, and campus drive tracking.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
            <div className="text-left sm:text-right mr-2">
              <span className="text-xs font-mono text-[#51607A] block">Starts at</span>
              <span className="font-display font-semibold text-2xl text-[#17143F]">₹2,499</span>
              <span className="text-[11px] text-[#51607A] font-mono block">per batch cohort</span>
            </div>
            <Link
              href="/organizations"
              className="px-5 py-2.5 rounded-xl border border-[#6941F5] text-[#6941F5] hover:bg-[#FAF8FF] text-xs font-semibold transition-all inline-flex items-center gap-1.5"
            >
              <span>Explore Campus Pack</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* ── Detailed Comparison Sheet (Ledger Table) ── */}
        <div className="mb-20">
          <div className="mb-6">
            <span className="text-[11px] font-mono uppercase text-[#51607A] tracking-wider block mb-1">
              SPECIFICATION SHEET
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#17143F]">
              Side-by-side capability breakdown
            </h2>
            <p className="text-xs text-[#51607A] mt-1">
              Every feature, ceiling, and deterministic test explicitly documented.
            </p>
          </div>

          <div className="w-full overflow-x-auto rounded-xl border border-[#E9E2FF] bg-white shadow-xs">
            <table className="w-full text-left text-xs divide-y divide-[#E9E2FF]">
              <thead className="bg-[#FAF8FF] text-[#17143F] font-mono sticky top-16 z-10">
                <tr>
                  <th className="py-3.5 px-5 font-semibold uppercase tracking-wider text-[11px]">Feature &amp; Verification Metric</th>
                  <th className="py-3.5 px-5 font-semibold uppercase tracking-wider text-[11px] w-36">01 — Free</th>
                  <th className="py-3.5 px-5 font-semibold uppercase tracking-wider text-[11px] w-44 text-[#5B3FD9]">02 — Pro</th>
                  <th className="py-3.5 px-5 font-semibold uppercase tracking-wider text-[11px] w-48 text-[#1B1535]">03 — Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E2FF]">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#FAF8FF] transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[#17143F]">{row.feature}</span>
                        {row.proOnly && (
                          <span className="text-[9px] font-mono font-semibold px-1.5 py-0.2 rounded bg-[#F0ECFF] text-[#6941F5]">
                            TEAM / ENT
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#51607A] mt-0.5">{row.subtext}</p>
                    </td>
                    <td className="py-3.5 px-5 text-[#51607A]">
                      {typeof row.free === "boolean" ? (
                        row.free ? (
                          <Check className="w-4 h-4 text-[#10B981]" />
                        ) : (
                          <X className="w-4 h-4 text-[#51607A]" />
                        )
                      ) : (
                        <span className="font-mono text-[11px]">{row.free}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-5 font-medium text-[#5B3FD9]">
                      {typeof row.pro === "boolean" ? (
                        row.pro ? (
                          <Check className="w-4 h-4 text-[#10B981]" />
                        ) : (
                          <X className="w-4 h-4 text-[#51607A]" />
                        )
                      ) : (
                        <span className="font-mono text-[11px] font-semibold">{row.pro}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-5 font-medium text-[#1B1535]">
                      {typeof (row as any).enterprise === "boolean" ? (
                        (row as any).enterprise ? (
                          <Check className="w-4 h-4 text-[#10B981]" />
                        ) : (
                          <X className="w-4 h-4 text-[#51607A]" />
                        )
                      ) : (
                        <span className="font-mono text-[11px] font-semibold">{(row as any).enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Why We Charge Transparently ── */}
        <div className="mb-20 p-8 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] w-full flex flex-col sm:flex-row items-start gap-4">
          <CreditCard className="w-5 h-5 text-[#6941F5] shrink-0 mt-1" />
          <div className="text-xs text-[#51607A] leading-relaxed">
            <h3 className="font-display font-bold text-base text-[#17143F] mb-1">
              Why we charge ₹99/mo instead of advertising or selling data
            </h3>
            <p>
              Many career sites offer &ldquo;free&rdquo; tools by packaging your resume and selling it directly to recruitment agencies or corporate third parties. Hirevix refuses to participate in candidate brokering. Your ₹99/mo directly covers LLM token inference, Workday OCR sandbox runs, voice synthesis servers, and deterministic parser maintenance. We make money from your subscription, never from your identity.
            </p>
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="max-w-3xl mx-auto">
          <h3 className="font-display font-bold text-2xl text-[#17143F] mb-6 text-center">
            Common questions about billing & plans
          </h3>
          <div className="space-y-4">
            <div className="p-5 rounded-xl bg-white border border-[#E9E2FF]">
              <h4 className="font-bold text-sm text-[#17143F] mb-1.5">
                Can I use Hirevix without entering any payment card?
              </h4>
              <p className="text-xs text-[#51607A] leading-relaxed">
                Yes. The Student Free Tier gives you 3 complete 28-point ATS scans every month, basic skill gap analysis, and ATS-compliant single-column templates without requesting card or UPI details.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#E9E2FF]">
              <h4 className="font-bold text-sm text-[#17143F] mb-1.5">
                How does cancellation work?
              </h4>
              <p className="text-xs text-[#51607A] leading-relaxed">
                You can cancel at any time with a single click in Settings &gt; Billing. Your Pro capabilities remain active until the end of your prepaid period. No cancellation fees, no phone calls required.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#E9E2FF]">
              <h4 className="font-bold text-sm text-[#17143F] mb-1.5">
                Which Indian payment methods are supported?
              </h4>
              <p className="text-xs text-[#51607A] leading-relaxed">
                We accept Google Pay, PhonePe, Paytm, BHIM UPI, RuPay credit and debit cards, Visa, Mastercard, and NetBanking via RBI-licensed payment processors. Zero foreign transaction fees.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#E9E2FF]">
              <h4 className="font-bold text-sm text-[#17143F] mb-1.5">
                Can college placement cells get cohort access?
              </h4>
              <p className="text-xs text-[#51607A] leading-relaxed">
                Yes. Placement directors and student coordinators can purchase cohort licenses for whole batches with a centralized administration console and bulk student analytics. Contact us at universities@hirevix.com.
              </p>
            </div>
          </div>
        </div>

        <QRPaymentModal
          isOpen={isPaymentModalOpen}
          onClose={() => setIsPaymentModalOpen(false)}
          defaultPlanId={targetPlanId}
          onSuccess={() => router.push("/dashboard/payments")}
        />
      </main>

      <HirevixFooter />
    </div>
  );
}