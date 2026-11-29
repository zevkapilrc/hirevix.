"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Globe } from "lucide-react";
import { HirevixLogo } from "@/src/components/ui/HirevixLogo";
import { useCookieConsent } from "@/src/context/ConsentContext";

/**
 * HirevixFooter — Airy Gallery Editorial Footer
 */
export function HirevixFooter() {
  const year = new Date().getFullYear();
  const { openPreferences } = useCookieConsent();

  return (
    <footer className="bg-[#F8FAFC] text-[#0F172A] border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-14 sm:pb-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 pb-10 border-b border-[#E2E8F0]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-2 space-y-4">
            <HirevixLogo size="md" href="/" isDark={false} />
            <p className="text-[13.5px] leading-relaxed text-[#475569] max-w-xs m-0">
              Hirevix is a unified AI career operating system uniting ATS resume building, verified diagnostics, career trajectory modeling, and 1-on-1 HR interview simulations.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] text-[11px] font-semibold text-[#1E3A8A]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>28-Point ATS Engine</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] text-[11px] font-semibold text-[#065F46]">
                <Lock className="w-3.5 h-3.5 text-[#059669]" />
                <span>Private Workspace</span>
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#0F172A] mb-3.5">
              Resume Suite
            </h3>
            <ul className="space-y-2.5 text-[13px] p-0 m-0 list-none">
              <li>
                <Link href="/resume/builder" className="text-[#475569] hover:text-[#2563EB] transition-colors no-underline">
                  AI Resume Studio
                </Link>
              </li>
              <li>
                <Link href="/templates" className="text-[#475569] hover:text-[#2563EB] transition-colors no-underline">
                  A4 Vector Templates
                </Link>
              </li>
              <li>
                <Link href="/resume/analyzer" className="text-[#475569] hover:text-[#2563EB] transition-colors no-underline">
                  28-Point ATS Checker
                </Link>
              </li>
              <li>
                <Link href="/resume/tailor" className="text-[#475569] hover:text-[#2563EB] transition-colors no-underline">
                  JD Tailoring Studio
                </Link>
              </li>
              <li>
                <Link href="/resume/cover-letter" className="text-[#475569] hover:text-[#2563EB] transition-colors no-underline">
                  Cover Letter Writer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#0F172A] mb-3.5">
              Intelligence OS
            </h3>
            <ul className="space-y-2.5 text-[13px] p-0 m-0 list-none">
              <li>
                <Link href="/career" className="text-[#475569] hover:text-[#0D9488] transition-colors no-underline">
                  Career Twin OS
                </Link>
              </li>
              <li>
                <Link href="/interview" className="text-[#475569] hover:text-[#0D9488] transition-colors no-underline">
                  1-on-1 AI HR Interview
                </Link>
              </li>
              <li>
                <Link href="/interview/questions" className="text-[#475569] hover:text-[#0D9488] transition-colors no-underline">
                  STAR Question Bank
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="text-[#475569] hover:text-[#0D9488] transition-colors no-underline">
                  Job Match Radar
                </Link>
              </li>
              <li>
                <Link href="/learning/paths" className="text-[#475569] hover:text-[#0D9488] transition-colors no-underline">
                  Learning Pathways
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#0F172A] mb-3.5">
              Hirevix
            </h3>
            <ul className="space-y-2.5 text-[13px] p-0 m-0 list-none">
              <li>
                <Link href="/about" className="text-[#475569] hover:text-[#0F172A] transition-colors no-underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#475569] hover:text-[#0F172A] transition-colors no-underline">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/organizations/universities" className="text-[#475569] hover:text-[#0F172A] transition-colors no-underline">
                  For Universities
                </Link>
              </li>
              <li>
                <Link href="/organizations/enterprises" className="text-[#475569] hover:text-[#0F172A] transition-colors no-underline">
                  For Enterprises
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#475569] hover:text-[#0F172A] transition-colors no-underline">
                  Help &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#0F172A] mb-3.5">
              Legal &amp; Craft
            </h3>
            <ul className="space-y-2.5 text-[13px] p-0 m-0 list-none">
              <li>
                <Link href="/privacy" className="text-[#475569] hover:text-[#0F172A] transition-colors no-underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-[#475569] hover:text-[#0F172A] transition-colors no-underline">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openPreferences}
                  data-testid="footer-manage-cookies"
                  className="text-left text-[#475569] hover:text-[#8064D8] transition-colors bg-transparent border-none p-0 text-[13px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8064D8] rounded"
                >
                  Manage Cookie Preferences
                </button>
              </li>
              <li>
                <Link href="/terms" className="text-[#475569] hover:text-[#0F172A] transition-colors no-underline">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-[#475569] hover:text-[#0F172A] transition-colors no-underline">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/design-system" className="text-[#475569] hover:text-[#0F172A] transition-colors no-underline">
                  Design System
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#64748B]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>&copy; {year} Hirevix. All rights reserved.</span>
            <span className="hidden sm:inline">&middot;</span>
            <span>Unified Career Operating System.</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#0F172A] font-medium">
            <Globe className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>English (A4 &amp; US Letter)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default HirevixFooter;
