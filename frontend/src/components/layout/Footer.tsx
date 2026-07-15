"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Mail, Heart } from "lucide-react";

const Twitter = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const FOOTER_COLS = [
  {
    heading: "Product",
    links: [
      { label: "AI Workspace",        href: "/features" },
      { label: "Resume Intelligence",  href: "/features/resume-intelligence" },
      { label: "Career Intelligence",  href: "/features/career-path" },
      { label: "Interview Arena",      href: "/features/interview-arena" },
      { label: "Job Center",           href: "/features/job-center" },
      { label: "Learning Hub",         href: "/features/learning-hub" },
      { label: "Skill DNA",            href: "/features/skill-dna" },
      { label: "Analytics",            href: "/features/analytics" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Students",              href: "/solutions/students" },
      { label: "Fresh Graduates",       href: "/solutions/graduates" },
      { label: "Working Professionals", href: "/solutions/professionals" },
      { label: "Career Switchers",      href: "/solutions/career-switchers" },
      { label: "Universities",          href: "/solutions/universities" },
      { label: "Training Institutes",   href: "/solutions/training-institutes" },
      { label: "Companies",             href: "/solutions/companies" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Resume Templates",   href: "/templates" },
      { label: "Career Guides",      href: "/resources/guides" },
      { label: "Blog",               href: "/resources/blog" },
      { label: "Salary Reports",     href: "/resources/salary" },
      { label: "Interview Questions",href: "/resources/interview" },
      { label: "API Docs",           href: "/resources/api" },
      { label: "Community",          href: "/resources/community" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About",      href: "/about" },
      { label: "Pricing",    href: "/pricing" },
      { label: "Enterprise", href: "/enterprise" },
      { label: "Privacy",    href: "/privacy" },
      { label: "Terms",      href: "/terms" },
      { label: "Security",   href: "/security" },
      { label: "Contact",    href: "/contact" },
    ],
  },
];

const SOCIAL = [
  { icon: Twitter,  href: "https://twitter.com/hirevix",  label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com/company/hirevix", label: "LinkedIn" },
  { icon: Github,   href: "https://github.com/hirevix",   label: "GitHub" },
  { icon: Mail,     href: "mailto:hello@hirevix.com",     label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: "#060608", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      {/* ── Top gradient accent ── */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(196,72,110,0.6), transparent)",
        }}
      />

      {/* ── Background orb ── */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "rgba(122,27,62,0.06)" }}
      />

      {/* ── Newsletter bar ── */}
      <div
        className="relative border-b"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}
      >
        <div className="section-container py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="font-heading font-bold text-[1.25rem] text-text-primary mb-1">
                Stay ahead of your career.
              </h3>
              <p className="text-body-sm text-text-muted">
                Weekly insights on AI, career trends, and salary data — straight to your inbox.
              </p>
            </div>
            <div className="flex items-center gap-2 w-full lg:w-auto max-w-sm">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-premium flex-1 !rounded-full text-[13px]"
              />
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="btn-primary !px-5 !py-3 shrink-0"
              >
                <ArrowRight size={14} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main columns ── */}
      <div className="section-container py-16">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 no-underline group mb-6">
              <motion.div
                className="w-9 h-9 rounded-xl flex items-center justify-center relative"
                style={{ background: "linear-gradient(135deg, #7A1B3E, #C4486E)", boxShadow: "0 0 20px rgba(122,27,62,0.35)" }}
                whileHover={{ scale: 1.08 }}
              >
                <Sparkles size={16} className="text-white" />
              </motion.div>
              <div className="font-heading font-black tracking-tight text-[20px]">
                <span className="text-gradient">HIRE</span>
                <span className="text-text-primary">VIX</span>
              </div>
            </Link>
            <p className="text-body-sm text-text-muted leading-relaxed mb-6 max-w-[260px]">
              The AI Career Operating System. Upload once, unlock your entire career intelligence ecosystem.
            </p>

            {/* Stat pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { val: "50K+",  label: "Users" },
                { val: "96%",   label: "ATS Avg" },
                { val: "9",     label: "Modules" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="px-3 py-1.5 rounded-full text-[10px] font-bold"
                  style={{ background: "rgba(122,27,62,0.10)", border: "1px solid rgba(122,27,62,0.20)", color: "#C4486E" }}
                >
                  {s.val} <span className="opacity-60 font-medium">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2">
              {SOCIAL.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-text-faint hover:text-text-primary transition-colors"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
                    whileHover={{ scale: 1.1, background: "rgba(255,255,255,0.07)" } as Record<string, unknown>}
                    whileTap={{ scale: 0.94 }}
                  >
                    <Icon size={15} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Nav columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.heading} className="col-span-1">
              <div className="text-[10px] font-black uppercase tracking-[0.12em] text-text-faint mb-4">
                {col.heading}
              </div>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[12.5px] text-text-muted hover:text-text-primary no-underline transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        className="relative border-t"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}
      >
        <div className="section-container py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 text-[11px] text-text-faint">
            <span>© {new Date().getFullYear()} Hirevix, Inc. All rights reserved.</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline flex items-center gap-1">
              Made with <Heart size={9} className="text-burgundy-light mx-0.5 inline" /> for ambitious careers
            </span>
          </div>
          <div className="flex items-center gap-4">
            {["Privacy", "Terms", "Cookies", "Security"].map((label) => (
              <Link
                key={label}
                href={`/${label.toLowerCase()}`}
                className="text-[11px] text-text-faint hover:text-text-muted no-underline transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}