"use client";

import React from "react";
import Link from "next/link";
import {
  FileEdit,
  ScanSearch,
  CreditCard,
  ShieldCheck,
  Briefcase,
  MessageSquare,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

const HELP_GUIDES = [
  {
    title: "Resume Studio & A4 Export",
    icon: FileEdit,
    description:
      "Create structured resumes, reorder sections cleanly, customize layouts, and export selectable A4 vector PDFs.",
    links: [
      { label: "Open Resume Studio", href: "/resume/builder" },
      { label: "Browse A4 Templates", href: "/templates/resume" },
    ],
  },
  {
    title: "28-Point ATS Analysis",
    icon: ScanSearch,
    description:
      "Upload PDF or DOCX drafts to inspect linear reading order, heading safety, quantification density, and JD keyword matches.",
    links: [
      { label: "Run ATS Check", href: "/resume/analyzer" },
      { label: "Understand ATS Score Scope", href: "/faq" },
    ],
  },
  {
    title: "Billing & UPI Verification",
    icon: CreditCard,
    description:
      "Upgrade cleanly with Pro (₹99 / 30 days) or Pro Plus (₹199 / 30 days), track UTR verification, or review refund rules.",
    links: [
      { label: "View Pricing & UPI Flow", href: "/pricing" },
      { label: "Refund Policy", href: "/refund" },
    ],
  },
  {
    title: "Interview Prep & Career Twin",
    icon: Briefcase,
    description:
      "Prepare structured STAR responses, map skill gaps against target requisitions, and organize applications in your tracker.",
    links: [
      { label: "Career Tools Directory", href: "/tools" },
      { label: "Practice Mock Interviews", href: "/interview" },
    ],
  },
];

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-page text-ink-950 font-sans">
      <MarketingNavbar />

      <main id="main-content" className="flex-1">
        <section className="relative isolate overflow-hidden py-12 sm:py-16 border-b border-line bg-page">
          <HomeHeroBackdrop mode="mesh" />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] text-xs font-semibold mb-4">
              <HelpCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Hirevix Help Center</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-ink-950 m-0">
              Guides &amp; Support Resources
            </h1>
            <p className="text-base text-ink-700 mt-3 max-w-2xl mx-auto m-0">
              Practical walkthroughs for Resume Studio authoring, deterministic ATS auditing, billing verification, and privacy controls.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {HELP_GUIDES.map((guide) => {
                const Icon = guide.icon;
                return (
                  <div
                    key={guide.title}
                    className="rounded-[20px] bg-surface border border-line p-6 sm:p-7 shadow-level-1 flex flex-col justify-between gap-5"
                  >
                    <div>
                      <span className="w-10 h-10 rounded-[10px] bg-[#E8DFF0] border border-sage-200 text-[#5F4A8B] inline-flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </span>
                      <h2 className="font-display font-bold text-xl text-ink-950 mb-2 m-0">
                        {guide.title}
                      </h2>
                      <p className="text-sm text-ink-700 leading-relaxed m-0">
                        {guide.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border-subtle flex flex-wrap gap-3">
                      {guide.links.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] hover:text-forest-700 no-underline"
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-[20px] bg-subtle border border-line p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B]">
                  <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />
                  <span>Direct Engineering &amp; Billing Support</span>
                </div>
                <p className="text-sm text-ink-700 m-0">
                  Need help with a specific account or UTR payment verification? Open a support ticket directly.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-[12px] bg-forest-900 hover:bg-forest-800 text-white text-xs sm:text-sm font-semibold no-underline shrink-0"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Contact Support</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <HirevixFooter />
    </div>
  );
}
