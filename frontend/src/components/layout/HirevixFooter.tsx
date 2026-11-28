"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Globe } from "lucide-react";
import { HirevixLogo } from "@/src/components/ui/HirevixLogo";

/**
 * HirevixFooter — Airy Warm Light Slate (#F3F5F7) Editorial Footer
 * High contrast Contrast separation below the dark Emerald-Charcoal bottom CTA.
 */
export function HirevixFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F3F5F7] text-[#161B1D] border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-14 sm:pb-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 pb-10 border-b border-[#E2E8F0]">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2 space-y-4">
            <HirevixLogo size="md" href="/" isDark={false} />
            <p className="text-[13.5px] leading-relaxed text-[#47545B] max-w-xs m-0">
              AI career operating system combining recruiter-approved resume templates,
              28 deterministic ATS checks, and realistic 1-on-1 mock HR interviews.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] text-[11px] font-semibold text-[#0A6E4B]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0D855C]" />
                <span>Verified ATS Engine</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] text-[11px] font-semibold text-[#5241AD]">
                <Lock className="w-3.5 h-3.5 text-[#6554C0]" />
                <span>Private Docs</span>
              </span>
            </div>
          </div>

          {/* Column 1: Resume Tools */}
          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#161B1D] mb-3.5">
              Resume
            </h3>
            <ul className="space-y-2.5 text-[13px] p-0 m-0 list-none">
              <li>
                <Link href="/resume/builder" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  AI Resume Builder
                </Link>
              </li>
              <li>
                <Link href="/templates" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Resume Templates
                </Link>
              </li>
              <li>
                <Link href="/resume/analyzer" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  ATS Resume Checker
                </Link>
              </li>
              <li>
                <Link href="/resume/tailor" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  One-Click Job Tailor
                </Link>
              </li>
              <li>
                <Link href="/resume/cover-letter" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Cover Letter Builder
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Career & Prep */}
          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#161B1D] mb-3.5">
              Career Platform
            </h3>
            <ul className="space-y-2.5 text-[13px] p-0 m-0 list-none">
              <li>
                <Link href="/career" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Career Twin OS
                </Link>
              </li>
              <li>
                <Link href="/interview" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  1-on-1 AI HR Interview
                </Link>
              </li>
              <li>
                <Link href="/interview/questions" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  STAR Question Bank
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Job Match Radar
                </Link>
              </li>
              <li>
                <Link href="/learning/paths" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Curated Learning Paths
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#161B1D] mb-3.5">
              Hirevix
            </h3>
            <ul className="space-y-2.5 text-[13px] p-0 m-0 list-none">
              <li>
                <Link href="/about" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/organizations/universities" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  For Universities
                </Link>
              </li>
              <li>
                <Link href="/organizations/enterprises" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  For Enterprises
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Help &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Standards */}
          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#161B1D] mb-3.5">
              Legal &amp; Craft
            </h3>
            <ul className="space-y-2.5 text-[13px] p-0 m-0 list-none">
              <li>
                <Link href="/privacy" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/design-system" className="text-[#47545B] hover:text-[#0D855C] transition-colors no-underline">
                  Design System
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Standards Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#68767E]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>&copy; {year} Hirevix. All rights reserved.</span>
            <span className="hidden sm:inline">&middot;</span>
            <span>Built for verifiable career intelligence.</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#161B1D] font-medium">
            <Globe className="w-3.5 h-3.5 text-[#0D855C]" />
            <span>English (Global A4 &amp; US Letter)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default HirevixFooter;
