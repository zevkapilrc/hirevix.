"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Cpu, Lock } from "lucide-react";
import { HirevixLogo } from "@/components/ui/HirevixLogo";

/**
 * Hirevix Universal Master Footer (Phase 1 Specification)
 * Dark ink-950 canvas (#120D2B) · Fixed noise grain overlay · 5-Column Hierarchy
 * Giant faint outlined "HIREVIX" wordmark clipped at bottom (6% white opacity)
 */
export function HirevixFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-[#120D2B] text-white border-t border-white/10 select-none overflow-x-clip overflow-y-hidden text-left bg-noise-grain max-w-full">
      {/* Background radial spotlight accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] max-w-full h-[300px] bg-violet-600/10 blur-[120px] pointer-events-none -z-10 overflow-hidden"
        aria-hidden="true"
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12 relative z-10">
        {/* ── Top Newsletter & Value Proposition Row ── */}
        <div className="pb-12 border-b border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight m-0">
              Your career deserves <br className="hidden sm:inline" />
              <span className="font-editorial italic font-normal text-peach">more</span> than a static resume.
            </h2>
            <p className="text-xs sm:text-sm text-ink-300 mt-2.5 leading-relaxed m-0">
              Deterministic ATS telemetry, engineering salary benchmarks, and STAR interview prompts delivered to your inbox. Zero marketing spam.
            </p>
          </div>

          {/* Email Capture Form */}
          <div className="w-full lg:w-auto">
            {subscribed ? (
              <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>You are subscribed. We only send evidence-backed product releases.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your student or work email"
                  required
                  aria-label="Email address for career intelligence updates"
                  className="w-full sm:w-80 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-ink-400 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all shadow-xs"
                />
                <button
                  type="submit"
                  className="btn-sheen w-full sm:w-auto px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.98] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer shrink-0"
                >
                  <span>Stay informed</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── 5 Strict Master Columns ── */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 sm:gap-10 py-14 border-b border-white/10 text-xs">
          
          {/* Column 1: Brand & Promise */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <HirevixLogo size="md" href="/" isDark={true} />
            <p className="text-xs text-ink-300 leading-relaxed">
              HIREVIX is the AI Career Operating System answering &ldquo;What should I do next in my career?&rdquo; through continuous next best actions.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {/* Monogram/SVG Social Icons */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="in (LinkedIn)"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-violet-400 text-ink-300 hover:text-white flex items-center justify-center transition-colors text-[11px] font-bold"
              >
                in
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="𝕏 (X / Twitter)"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-violet-400 text-ink-300 hover:text-white flex items-center justify-center transition-colors text-[11px] font-bold"
              >
                𝕏
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="git (GitHub)"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-violet-400 text-ink-300 hover:text-white flex items-center justify-center transition-colors text-[11px] font-bold"
              >
                git
              </a>
            </div>
          </div>

          {/* Column 2: Product Ecosystem */}
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-400 block mb-4">
              Product Suite
            </span>
            <ul className="space-y-2.5 list-none p-0 m-0">
              <li>
                <Link href="/resume/builder" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Resume Builder
                </Link>
              </li>
              <li>
                <Link href="/resume/analyzer" className="text-ink-300 hover:text-white transition-colors no-underline">
                  ATS Scanner (28-Point)
                </Link>
              </li>
              <li>
                <Link href="/resume/tailor" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Resume Tailoring
                </Link>
              </li>
              <li>
                <Link href="/templates/resume" className="text-ink-300 hover:text-white transition-colors no-underline">
                  15 ATS Templates
                </Link>
              </li>
              <li>
                <Link href="/career/roadmap" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Career Roadmap
                </Link>
              </li>
              <li>
                <Link href="/interview/mock" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Mock Interview
                </Link>
              </li>
              <li>
                <Link href="/jobs/tracker" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Application Kanban
                </Link>
              </li>
              <li>
                <Link href="/tools" className="text-ink-300 hover:text-white transition-colors no-underline">
                  All Career Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Telemetry */}
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-400 block mb-4">
              Resources
            </span>
            <ul className="space-y-2.5 list-none p-0 m-0">
              <li>
                <Link href="/resources" className="text-ink-300 hover:text-white transition-colors no-underline">
                  ATS Scanner Specs
                </Link>
              </li>
              <li>
                <Link href="/career/explorer" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Role Taxonomy &amp; Levels
                </Link>
              </li>
              <li>
                <Link href="/interview/questions" className="text-ink-300 hover:text-white transition-colors no-underline">
                  STAR Question Bank
                </Link>
              </li>
              <li>
                <Link href="/learning/paths" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Curated Learning Paths
                </Link>
              </li>
              <li>
                <Link href="/design-system" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Design System Specimen
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company & Institutional */}
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-400 block mb-4">
              Company
            </span>
            <ul className="space-y-2.5 list-none p-0 m-0">
              <li>
                <Link href="/about" className="text-ink-300 hover:text-white transition-colors no-underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Pricing (Free vs Pro)
                </Link>
              </li>
              <li>
                <Link href="/organizations/universities" className="text-ink-300 hover:text-white transition-colors no-underline">
                  For Universities
                </Link>
              </li>
              <li>
                <Link href="/organizations/enterprises" className="text-ink-300 hover:text-white transition-colors no-underline">
                  For Enterprises
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Help Center &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Legal & Security Baseline */}
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-400 block mb-4">
              Legal &amp; Trust
            </span>
            <ul className="space-y-2.5 list-none p-0 m-0">
              <li>
                <Link href="/privacy" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-ink-300 hover:text-white transition-colors no-underline">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-ink-400 hover:text-white transition-colors flex items-center gap-1.5 no-underline">
                  <ShieldCheck className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                  <span>Encrypted Data Storage</span>
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-ink-400 hover:text-white transition-colors flex items-center gap-1.5 no-underline">
                  <Lock className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                  <span>We Never Sell Your Data</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Bottom Bar: Copyright & Verified Status ── */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ink-400 font-sans">
          <div className="flex items-center gap-3 text-center md:text-left">
            <span>&copy; {new Date().getFullYear()} Hirevix Technologies Inc. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-3 gap-y-2 text-[11px]">
            <Link href="/maintenance" className="inline-flex items-center gap-1.5 text-ink-300 hover:text-white transition-colors no-underline">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <span>Platform Health</span>
            </Link>
            <span className="hidden sm:inline">&bull;</span>
            <span className="flex items-center gap-1 text-ink-300">
              <Cpu className="w-3 h-3 text-violet-400 shrink-0" />
              <span>Deterministic ATS Engine</span>
            </span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="text-ink-300">UPI &amp; Card Secure</span>
          </div>
        </div>
      </div>

      {/* ── Giant Faint Outlined Wordmark Clipped at Bottom (6% opacity) ── */}
      <div
        className="w-full max-w-full flex justify-center overflow-hidden pointer-events-none select-none -mb-6 sm:-mb-10 lg:-mb-14"
        aria-hidden="true"
      >
        <span
          className="text-[90px] sm:text-[130px] md:text-[150px] lg:text-[220px] font-black tracking-widest text-transparent leading-none max-w-full overflow-hidden text-center block"
          style={{
            WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.06)",
            fontFamily: 'var(--font-satoshi), var(--font-heading), sans-serif',
          }}
        >
          HIREVIX
        </span>
      </div>
    </footer>
  );
}

export default HirevixFooter;
