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
      feature: "28-Point Deterministic ATS Parser Scans",
      subtext: "Simulates Workday, Greenhouse, Taleo, and Lever tokenizers",
      free: "3 / month",
      pro: "Unlimited",
      proOnly: false,
    },
    {
      feature: "STAR Bullet Point Rewrite Engine",
      subtext: "Action verb density, metric verification, and scope validation",
      free: "5 rewrites / month",
      pro: "Unlimited",
      proOnly: false,
    },
    {
      feature: "Verifiable Evidence Chips & Line Citations",
      subtext: "Anchors every score claim to an exact highlighted sentence",
      free: "Top 3 flags",
      pro: "Deep document audit",
      proOnly: false,
    },
    {
      feature: "Recruiter 6-Second Skim Simulation",
      subtext: "Countdown timer with visual eye-tracking heatmap breakdown",
      free: "1 simulation",
      pro: "Unlimited runs",
      proOnly: true,
    },
    {
      feature: "Job Description Auto-Tailor (Diff View)",
      subtext: "Side-by-side keyword match with line-by-line accept/reject",
      free: "Manual check",
      pro: "1-Click auto-tailor",
      proOnly: true,
    },
    {
      feature: "Live Technical & Behavioral Interview Arena",
      subtext: "Speech-to-text voice drills with line-by-line rubric evaluation",
      free: "Question bank only",
      pro: "Interactive voice screens",
      proOnly: true,
    },
    {
      feature: "Campus Placement Mode & Cutoff Radar",
      subtext: "CGPA tier cutoffs, day-1 mass vs product track benchmarks",
      free: "Standard tier",
      pro: "Target company matrices",
      proOnly: true,
    },
    {
      feature: "Helix AI Career Copilot (⌘J)",
      subtext: "Context-aware assistant for career roadmaps and defense drills",
      free: "10 queries / day",
      pro: "Unlimited",
      proOnly: true,
    },
    {
      feature: "Export ATS-Formatted PDF & Word DOCX",
      subtext: "Zero multi-column crashes, OCR-clean executive typesetting",
      free: true,
      pro: true,
      proOnly: false,
    },
    {
      feature: "Indian UPI, RuPay Cards & Instant GST Invoices",
      subtext: "Zero foreign transaction fees, instant download in Settings",
      free: true,
      pro: true,
      proOnly: false,
    },
    {
      feature: "Zero Data Resale & Instant Account Deletion",
      subtext: "Your resume is never shared with third-party recruiters",
      free: true,
      pro: true,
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

        {/* ── Two Ledger Columns: Free vs Pro ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Left Column: Student Free Tier (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E9E2FF] p-8 flex flex-col justify-between shadow-xs corner-ticks relative">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase text-[#51607A] tracking-wider">Plan 01</span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF]">
                  No Card Required
                </span>
              </div>
              <h2 className="font-display font-black text-2xl text-[#17143F] tracking-tight">Student Free Tier</h2>
              <p className="text-xs text-[#51607A] mt-1 leading-relaxed">
                Everything you need to verify your resume against corporate ATS filters before applying.
              </p>

              <div className="my-6 pb-6 border-b border-[#E9E2FF]">
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-black text-5xl text-[#17143F] tracking-tight tabular-nums">
                    ₹0
                  </span>
                  <span className="text-xs text-[#51607A] font-mono">free forever</span>
                </div>
                <p className="text-[11px] text-[#51607A] mt-1">Renews automatically each calendar month at ₹0.</p>
              </div>

              <div className="space-y-3 text-xs text-[#51607A]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#17143F] block font-bold">
                  Included in Free:
                </span>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>3 full 28-point ATS scans every calendar month</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Top 3 verifiable evidence chips with line citations</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Executive single-column A4 ATS-clean templates</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>5 STAR bullet rewrite suggestions per month</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Full data privacy & 1-click file deletion anytime</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E7E3F5]">
              <Link href="/signup" className="block w-full">
                <button
                  type="button"
                  className="w-full py-3 px-4 rounded-xl border border-[#E7E3F5] text-[#1B1535] font-bold text-xs hover:border-[#5B3FD9] hover:bg-[#FAF8FF] transition-all cursor-pointer"
                >
                  Start free — no card needed
                </button>
              </Link>
            </div>
          </div>

          {/* Right Column: Pro Career OS (7 cols) */}
          <div className="lg:col-span-7 bg-[#FAF8FF] rounded-2xl border-2 border-[#5B3FD9]/30 p-8 sm:p-10 flex flex-col justify-between shadow-sm relative corner-ticks">
            <div className="absolute top-4 right-4">
              <span className="bg-[#5B3FD9] text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded tracking-wider uppercase">
                RECOMMENDED FOR PLACEMENTS
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-mono uppercase text-[#6941F5] font-bold tracking-wider">Plan 02</span>
              </div>
              <h2 className="font-display font-black text-3xl text-[#17143F] tracking-tight">Hirevix Pro</h2>
              <p className="text-xs text-[#51607A] mt-1 max-w-lg leading-relaxed">
                Full career operating system for active placement drives, internships, and lateral transitions.
              </p>

              <div className="my-6 pb-6 border-b border-[#E9E2FF]">
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-black text-5xl text-[#6941F5] tracking-tight tabular-nums">
                    {prices.pro}
                  </span>
                  <span className="text-xs text-[#51607A] font-mono font-semibold">{prices.proPeriod}</span>
                </div>
                <p className="text-[11px] text-[#51607A] mt-1">
                  Pay via any Indian UPI app (GPay, PhonePe, Paytm), RuPay, or Credit Card. Instant GST invoice.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#17143F]">
                <div className="flex items-start gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Unlimited 28-point ATS scans</span>
                </div>
                <div className="flex items-start gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Unlimited STAR bullet rewrites</span>
                </div>
                <div className="flex items-start gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Annotated manuscript margin notes</span>
                </div>
                <div className="flex items-start gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Live speech-to-text interview drills</span>
                </div>
                <div className="flex items-start gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>1-Click JD auto-tailor diff engine</span>
                </div>
                <div className="flex items-start gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Campus Placement Mode & cutoffs</span>
                </div>
                <div className="flex items-start gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Recruiter 6-second skim simulation</span>
                </div>
                <div className="flex items-start gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Helix AI Career Copilot (⌘J)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E9E2FF] flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => handleUpgrade(billingCycle === "annual" ? "PRO_199" : "PRO_99")}
                className="w-full sm:w-auto px-7 py-3 bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{billingCycle === "annual" ? "Upgrade to Pro Annual (₹199)" : "Upgrade to Pro Monthly (₹99)"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <div className="flex items-center gap-2 text-[11px] text-[#51607A] font-mono">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                <span>Manual UPI QR Payment · Admin Verified</span>
              </div>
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
                  <th className="py-3.5 px-5 font-semibold uppercase tracking-wider text-[11px]">Feature & Verification Metric</th>
                  <th className="py-3.5 px-5 font-semibold uppercase tracking-wider text-[11px] w-44">Student Free</th>
                  <th className="py-3.5 px-5 font-semibold uppercase tracking-wider text-[11px] w-52 text-[#6941F5]">Hirevix Pro</th>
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
                            PRO ONLY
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
                    <td className="py-3.5 px-5 font-medium text-[#6941F5]">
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