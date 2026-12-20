"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  Upload,
  Compass,
  ShieldCheck,
  CreditCard,
  Lock,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";

const TIERS = [
  {
    id: "free",
    name: "Starter",
    badge: "Free Forever",
    price: "₹0",
    period: "forever",
    description:
      "Essential ATS scanner, resume builder, and baseline scoring for all job seekers.",
    cta: "Start Free",
    isPro: false,
    href: "/resume-ai",
    features: [
      "28-Point ATS Resume Compliance Audit",
      "Executive Resume Builder + PDF Export",
      "Standard Layout & OCR Verification",
      "Basic Section Quality Scoring",
      "Daily 3-Question AI Interview Quiz",
      "1 Degree Career Track Roadmap",
    ],
  },
  {
    id: "pro",
    name: "Hirevix. Pro",
    badge: "Most Popular",
    price: "₹99",
    period: "/ month",
    description:
      "The complete AI Career Platform with interview simulations & unlimited rewrites.",
    cta: "Unlock Pro Access",
    isPro: true,
    href: "/pricing",
    features: [
      "Everything in Starter",
      "Unlimited STAR Bullet AI Rewrites",
      "1:1 Job Description Semantic Tailoring",
      "15 Live AI Interview Arenas (Speech & Code)",
      "Multi-Turn Adaptive AI Follow-Ups",
      "5-Phase Career Trajectory Radar",
      "Interactive System Design Sandbox",
      "Priority Support & 7-Day Money-Back",
    ],
  },
];

export default function PricingSectionV2() {
  const { user } = useFirebaseAuth();

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-[#F9FAFB] relative">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col gap-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto flex flex-col gap-4"
        >
          <h2 className="font-serif text-[28px] sm:text-[40px] font-normal tracking-tight text-[#28252D] leading-tight">
            Simple, honest{" "}
            <span className="italic text-[#28252D]">pricing</span>
          </h2>
          <p className="text-sm sm:text-base text-[#7E778B] leading-relaxed">
            Start for free without a credit card. Upgrade to Pro for ₹99 whenever you want the full arsenal.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full items-stretch">
          {TIERS.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-8 sm:p-9 rounded-2xl border flex flex-col justify-between transition-all duration-300 relative ${
                tier.isPro
                  ? "bg-[#FFFFFF] border-[#5F4A8B]/20 shadow-lg shadow-[#5F4A8B]/10/5 ring-1 ring-[#5F4A8B]/15"
                  : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#D1D5DB]"
              }`}
            >
              {/* Popular Badge */}
              {tier.isPro && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-[#5F4A8B] text-white text-[10px] font-bold uppercase tracking-wider shadow-md shadow-[#5F4A8B]/10/30">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-6">
                {/* Name + Description */}
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#28252D]">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-[#7E778B] mt-1.5 leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 pb-5 border-b border-[#F3F4F6]">
                  <span className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#28252D]">
                    {tier.price}
                  </span>
                  <span className="text-sm text-[#9CA3AF] font-medium">
                    {tier.period}
                  </span>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {tier.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-sm"
                    >
                      <CheckCircle2
                        size={15}
                        className={`shrink-0 mt-0.5 ${
                          tier.isPro ? "text-[#28252D]" : "text-[#3F6B4A]"
                        }`}
                      />
                      <span className="text-[#4B5563] text-xs leading-snug">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="pt-8">
                <Link
                  href={tier.href}
                  className={`w-full h-[48px] rounded-lg text-sm font-semibold no-underline flex items-center justify-center gap-2 transition-all duration-300 ${
                    tier.isPro
                      ? "bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white shadow-md shadow-[#5F4A8B]/10/20 hover:shadow-lg hover:shadow-[#5F4A8B]/10/25"
                      : "bg-[#111827] hover:bg-[#1F2937] text-white"
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Embedded CTA Banner (replaces FinalCTAV2) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-8 sm:p-12 text-center flex flex-col items-center gap-6 relative overflow-hidden"
        >
          {/* Subtle background orbs */}
          <div className="absolute top-0 right-1/4 w-[400px] h-[200px] bg-[#5F4A8B]/[0.03] rounded-full blur-[80px] pointer-events-none" />

          <div className="flex flex-col gap-3 max-w-2xl relative z-10">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#28252D] tracking-tight">
              Ready to elevate your career?
            </h3>
            <p className="text-sm text-[#7E778B] leading-relaxed">
              Join 42,000+ candidates who have audited their resumes, prepared with AI interview arenas, and secured top-tier roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 relative z-10">
            <Link
              href="/resume-ai"
              className="px-7 py-3.5 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-sm font-semibold transition-all duration-300 inline-flex items-center gap-2 no-underline shadow-md shadow-[#5F4A8B]/10/20"
            >
              <Upload size={15} />
              <span>{user ? "Open AI Workspace" : "Audit Your Resume Free"}</span>
            </Link>
            <Link
              href="/career-path"
              className="px-7 py-3.5 rounded-lg border border-[#E6E1EC] hover:border-[#D1D5DB] text-[#28252D] text-sm font-medium transition-all inline-flex items-center gap-2 no-underline"
            >
              <Compass size={15} className="text-[#7E778B]" />
              <span>Explore Career Radar</span>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-4 border-t border-[#F3F4F6] text-xs text-[#9CA3AF] font-medium relative z-10">
            <div className="flex items-center gap-2">
              <ShieldCheck size={13} className="text-[#7E778B]" />
              <span>Zero training on your resume</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard size={13} className="text-[#7E778B]" />
              <span>No credit card for free tier</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock size={13} className="text-[#7E778B]" />
              <span>256-bit TLS 1.3 encryption</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
