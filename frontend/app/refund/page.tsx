"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { HirevixPublicNavbar } from "@/src/components/layout/HirevixPublicNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans selection:bg-[#E8DFF0] selection:text-[#5F4A8B]">
      <HirevixPublicNavbar />

      <main className="flex-1 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#575163] hover:text-[#5F4A8B] transition-colors no-underline"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>
        </div>

        <section className="relative isolate overflow-hidden rounded-[28px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-10 shadow-xs mb-12 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] text-xs font-semibold">
              <ShieldCheck size={14} />
              <span>Billing &amp; Guarantees</span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#28252D] tracking-tight m-0">
              Refund &amp; Cancellation Policy
            </h1>
            <p className="text-base sm:text-lg text-[#575163] leading-relaxed m-0">
              We believe in honest, friction-free billing. If you are not satisfied with Hirevix. Pro, cancellation and refunds are straightforward.
            </p>
            <div className="text-xs font-mono text-[#575163]">
              Last updated: October 2026 · Effective across all active subscriptions
            </div>
          </div>
        </section>

        <div className="space-y-8 bg-[#FFFFFF] p-8 sm:p-12 rounded-3xl border border-[#E6E1EC] shadow-xs text-sm text-[#575163] leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display font-bold text-xl text-[#28252D] m-0">
              1. 7-Day Money-Back Guarantee
            </h2>
            <p className="m-0">
              If you purchase a Hirevix. Pro monthly or annual plan and find that our ATS analysis, interview preparation, or career intelligence tools did not deliver clear value, you are eligible for a 100% full refund within 7 days of your initial purchase date.
            </p>
            <p className="m-0">
              No lengthy interrogation forms or phone calls required. Simply write to our support team at{" "}
              <a href="mailto:support@hirevix.com" className="text-[#5F4A8B] font-semibold underline">
                support@hirevix.com
              </a>{" "}
              from the email address associated with your account with your invoice or transaction ID.
            </p>
          </section>

          <section className="space-y-3 border-t border-[#E6E1EC] pt-8">
            <h2 className="font-display font-bold text-xl text-[#28252D] m-0">
              2. Cancellation Anytime
            </h2>
            <p className="m-0">
              You may manage or cancel your subscription directly through your{" "}
              <Link href="/billing" className="text-[#5F4A8B] font-semibold underline">
                Billing &amp; Subscription
              </Link>{" "}
              dashboard.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#575163] m-0">
              <li>You will retain full access to Pro features until the end of your current billing cycle.</li>
              <li>You will not be billed again unless you choose to renew.</li>
              <li>Your existing resume analyses, interview feedback, and custom notes remain safely preserved on your free tier account.</li>
            </ul>
          </section>

          <section className="space-y-3 border-t border-[#E6E1EC] pt-8">
            <h2 className="font-display font-bold text-xl text-[#28252D] m-0">
              3. UPI &amp; Domestic Indian Payments
            </h2>
            <p className="m-0">
              For payments made via UPI, RuPay cards, or Netbanking through our verified payment partners, approved refunds are credited back to the original source bank account or UPI VPA within 5 to 7 business days, in accordance with standard Reserve Bank of India (RBI) clearing guidelines.
            </p>
          </section>

          <section className="space-y-3 border-t border-[#E6E1EC] pt-8">
            <h2 className="font-display font-bold text-xl text-[#28252D] m-0">
              4. Failed or Duplicate Deductions
            </h2>
            <p className="m-0">
              In rare instances where a network timeout causes a duplicate charge or where funds are debited while your account shows PAYMENT_PENDING or PAYMENT_FAILED, please contact support immediately with your UTR reference and we will expedite manual verification and settlement.
            </p>
          </section>

          <section className="space-y-3 border-t border-[#E6E1EC] pt-8">
            <h2 className="font-display font-bold text-xl text-[#28252D] m-0">
              5. Contact Billing Support
            </h2>
            <p className="m-0">
              For any questions regarding billing disputes, invoice copies, GST receipts, or refund status:
            </p>
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs space-y-1">
              <div><strong className="text-[#28252D]">Email:</strong> support@hirevix.com</div>
              <div><strong className="text-[#28252D]">Operating Hours:</strong> Monday – Saturday, 9:00 AM – 7:00 PM IST</div>
              <div><strong className="text-[#28252D]">Typical Response Time:</strong> Under 4 business hours</div>
            </div>
          </section>
        </div>
      </main>

      <HirevixFooter />
    </div>
  );
}
