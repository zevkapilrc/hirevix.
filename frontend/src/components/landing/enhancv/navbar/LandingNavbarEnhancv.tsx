"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  ShieldCheck,
  Briefcase,
  Compass,
  Mic,
  GraduationCap,
  Layers,
  Sparkles,
  School,
  Building2,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollProgressBar from "../effects/ScrollProgressBar";

interface DropdownItem {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
  badge?: string;
}

const RESUME_AI_ITEMS: DropdownItem[] = [
  {
    icon: FileText,
    title: "Resume Builder",
    description: "Craft modular, single-column resumes with live section guidance.",
    href: "/resume/builder",
    badge: "Editor",
  },
  {
    icon: ShieldCheck,
    title: "ATS Resume Analyzer",
    description: "Run a deterministic 28-point mathematical audit against enterprise heuristics.",
    href: "/resume/analyze",
    badge: "28-Point Audit",
  },
];

const TEMPLATES_ITEMS: DropdownItem[] = [
  {
    icon: FileText,
    title: "Resume Templates",
    description: "15+ single-column templates tested against Workday, Greenhouse & Taleo.",
    href: "/templates",
    badge: "15+ Styles",
  },
  {
    icon: Sparkles,
    title: "Cover Letter",
    description: "Evidence-grounded cover letters aligned to job requisition requirements.",
    href: "/cover-letter",
    badge: "Tailored",
  },
  {
    icon: Briefcase,
    title: "Job Applications",
    description: "Multi-page executive application packages with matched design accents.",
    href: "/templates?category=applications",
  },
  {
    icon: Layers,
    title: "Professional Branding",
    description: "Cohesive resumes, portfolio links, and LinkedIn headline frameworks.",
    href: "/linkedin",
    badge: "Social",
  },
  {
    icon: Compass,
    title: "Professional Summary",
    description: "Executive summaries following the Google XYZ metric impact formula.",
    href: "/templates?category=summary",
  },
];

const TOOLS_ITEMS: DropdownItem[] = [
  {
    icon: Compass,
    title: "Career Path",
    description: "Interactive career progression maps and next-best trajectory milestones.",
    href: "/career-path",
  },
  {
    icon: Briefcase,
    title: "Job Matching",
    description: "Live requisition calibration with keyword found/missing scoring.",
    href: "/jobs",
    badge: "Live ATS",
  },
  {
    icon: Mic,
    title: "STAR Interview Arena",
    description: "Interactive voice rehearsal with STAR rubric feedback and defense scoring.",
    href: "/interview",
    badge: "Audio Rehearsal",
  },
  {
    icon: GraduationCap,
    title: "Skill Gap Analysis",
    description: "Identify exact prerequisites missing between your resume and target role.",
    href: "/skill-gap",
  },
  {
    icon: Layers,
    title: "Learning Roadmap",
    description: "Targeted skill curriculum recommendations to close verified competency gaps.",
    href: "/learning",
  },
];

const ORGS_ITEMS: DropdownItem[] = [
  {
    icon: School,
    title: "For Universities",
    description: "Cohort-wide ATS readiness monitoring, bulk audits, and placement analytics.",
    href: "/organizations",
    badge: "Campus",
  },
  {
    icon: Building2,
    title: "For Enterprises",
    description: "Recruiter screening consistency, candidate benchmarking, and intake flows.",
    href: "/enterprise",
    badge: "Scale",
  },
];

export function LandingNavbarEnhancv() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll detection for subtle backdrop blur and border elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll on mobile sheet open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  // Close menus on click-outside & Escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Hover handlers with grace period timeout to prevent abrupt menu collapse
  const handleMouseEnter = (menu: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 180);
  };

  const handleToggle = (menu: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  // Apple-grade frosted glass surface: NEVER raw transparent
  const navClasses = isScrolled
    ? "bg-white/96 dark:bg-[var(--dark-base)]/96 backdrop-blur-xl border-b border-[var(--hairline)] shadow-soft text-[var(--text-1)]"
    : "bg-white/92 dark:bg-[var(--dark-base)]/92 backdrop-blur-xl border-b border-[var(--hairline)] shadow-xs text-[var(--text-1)]";

  return (
    <>
      <ScrollProgressBar />

      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 select-none ${navClasses}`}
      >
        {/* Subtle luminous wine top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--wine-500)]/30 via-50% to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-17 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setActiveMenu(null)}
            className="flex items-center gap-2.5 no-underline group shrink-0"
          >
            <div className="w-8.5 h-8.5 rounded-xl bg-[var(--wine-600)] flex items-center justify-center text-white font-bold text-sm tracking-tight shadow-soft group-hover:scale-105 transition-transform">
              H
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-semibold text-lg tracking-tight text-[var(--text-1)] group-hover:text-[var(--wine-700)] transition-colors">
                HYREVIX
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--wine-500)] inline-block" />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {/* 1. Resume AI Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("resume-ai")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => handleToggle("resume-ai")}
                aria-expanded={activeMenu === "resume-ai"}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border-none bg-transparent ${
                  activeMenu === "resume-ai"
                    ? "text-[var(--wine-700)] dark:text-[var(--wine-300)] bg-[var(--wine-50)] dark:bg-[var(--wine-950)]/70 font-semibold shadow-2xs"
                    : "text-[var(--text-2)] hover:text-[var(--text-1)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                <span>Resume AI</span>
                <ChevronDown
                  size={13}
                  strokeWidth={1.8}
                  className={`transition-transform duration-200 ${
                    activeMenu === "resume-ai" ? "rotate-180 text-[var(--wine-600)]" : "text-[var(--text-3)]"
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeMenu === "resume-ai" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full left-0 pt-2 z-50 w-84"
                    onMouseEnter={() => {
                      if (timeoutRef.current) clearTimeout(timeoutRef.current);
                    }}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="rounded-[22px] bg-[var(--surface)] text-[var(--text-1)] border border-[var(--hairline)] p-2.5 shadow-modal">
                      <div className="space-y-1">
                        {RESUME_AI_ITEMS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setActiveMenu(null)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-alt)] transition-colors no-underline group"
                            >
                              <div className="w-8.5 h-8.5 rounded-xl bg-[var(--wine-50)] text-[var(--wine-600)] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[var(--wine-600)] group-hover:text-white transition-colors shadow-2xs">
                                <Icon size={16} strokeWidth={1.75} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-semibold text-[var(--text-1)] group-hover:text-[var(--wine-700)] transition-colors">
                                    {item.title}
                                  </span>
                                  {item.badge && (
                                    <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold font-mono uppercase bg-[var(--wine-50)] dark:bg-[var(--wine-950)] text-[var(--wine-700)] dark:text-[var(--wine-300)] border border-[var(--wine-200)]/60">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-[var(--text-2)] leading-tight mt-0.5">
                                  {item.description}
                                </div>
                              </div>
                              <ArrowRight
                                size={12}
                                strokeWidth={1.8}
                                className="text-[var(--text-3)] group-hover:text-[var(--wine-600)] group-hover:translate-x-0.5 transition-all mt-1 opacity-0 group-hover:opacity-100"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. Templates Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("templates")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => handleToggle("templates")}
                aria-expanded={activeMenu === "templates"}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border-none bg-transparent ${
                  activeMenu === "templates"
                    ? "text-[var(--wine-700)] dark:text-[var(--wine-300)] bg-[var(--wine-50)] dark:bg-[var(--wine-950)]/70 font-semibold shadow-2xs"
                    : "text-[var(--text-2)] hover:text-[var(--text-1)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                <span>Templates</span>
                <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold font-mono bg-[var(--wine-50)] text-[var(--wine-700)] border border-[var(--wine-200)]/60">
                  30+
                </span>
                <ChevronDown
                  size={13}
                  strokeWidth={1.8}
                  className={`transition-transform duration-200 ${
                    activeMenu === "templates" ? "rotate-180 text-[var(--wine-600)]" : "text-[var(--text-3)]"
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeMenu === "templates" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full left-0 pt-2 z-50 w-96"
                    onMouseEnter={() => {
                      if (timeoutRef.current) clearTimeout(timeoutRef.current);
                    }}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="rounded-[22px] bg-[var(--surface)] text-[var(--text-1)] border border-[var(--hairline)] p-2.5 shadow-modal">
                      <div className="space-y-1">
                        {TEMPLATES_ITEMS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setActiveMenu(null)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-alt)] transition-colors no-underline group"
                            >
                              <div className="w-8.5 h-8.5 rounded-xl bg-[var(--wine-50)] text-[var(--wine-600)] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[var(--wine-600)] group-hover:text-white transition-colors shadow-2xs">
                                <Icon size={16} strokeWidth={1.75} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-semibold text-[var(--text-1)] group-hover:text-[var(--wine-700)] transition-colors">
                                    {item.title}
                                  </span>
                                  {item.badge && (
                                    <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold font-mono uppercase bg-[var(--wine-50)] dark:bg-[var(--wine-950)] text-[var(--wine-700)] dark:text-[var(--wine-300)] border border-[var(--wine-200)]/60">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-[var(--text-2)] leading-tight mt-0.5">
                                  {item.description}
                                </div>
                              </div>
                              <ArrowRight
                                size={12}
                                strokeWidth={1.8}
                                className="text-[var(--text-3)] group-hover:text-[var(--wine-600)] group-hover:translate-x-0.5 transition-all mt-1 opacity-0 group-hover:opacity-100"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. Tools Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("tools")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => handleToggle("tools")}
                aria-expanded={activeMenu === "tools"}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border-none bg-transparent ${
                  activeMenu === "tools"
                    ? "text-[var(--wine-700)] dark:text-[var(--wine-300)] bg-[var(--wine-50)] dark:bg-[var(--wine-950)]/70 font-semibold shadow-2xs"
                    : "text-[var(--text-2)] hover:text-[var(--text-1)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                <span>Tools</span>
                <ChevronDown
                  size={13}
                  strokeWidth={1.8}
                  className={`transition-transform duration-200 ${
                    activeMenu === "tools" ? "rotate-180 text-[var(--wine-600)]" : "text-[var(--text-3)]"
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeMenu === "tools" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full left-0 pt-2 z-50 w-96"
                    onMouseEnter={() => {
                      if (timeoutRef.current) clearTimeout(timeoutRef.current);
                    }}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="rounded-[22px] bg-[var(--surface)] text-[var(--text-1)] border border-[var(--hairline)] p-2.5 shadow-modal">
                      <div className="space-y-1">
                        {TOOLS_ITEMS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setActiveMenu(null)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-alt)] transition-colors no-underline group"
                            >
                              <div className="w-8.5 h-8.5 rounded-xl bg-[var(--wine-50)] text-[var(--wine-600)] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[var(--wine-600)] group-hover:text-white transition-colors shadow-2xs">
                                <Icon size={16} strokeWidth={1.75} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-semibold text-[var(--text-1)] group-hover:text-[var(--wine-700)] transition-colors">
                                    {item.title}
                                  </span>
                                  {item.badge && (
                                    <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold font-mono uppercase bg-[var(--wine-50)] dark:bg-[var(--wine-950)] text-[var(--wine-700)] dark:text-[var(--wine-300)] border border-[var(--wine-200)]/60">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-[var(--text-2)] leading-tight mt-0.5">
                                  {item.description}
                                </div>
                              </div>
                              <ArrowRight
                                size={12}
                                strokeWidth={1.8}
                                className="text-[var(--text-3)] group-hover:text-[var(--wine-600)] group-hover:translate-x-0.5 transition-all mt-1 opacity-0 group-hover:opacity-100"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. Organizations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("orgs")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => handleToggle("orgs")}
                aria-expanded={activeMenu === "orgs"}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border-none bg-transparent ${
                  activeMenu === "orgs"
                    ? "text-[var(--wine-700)] dark:text-[var(--wine-300)] bg-[var(--wine-50)] dark:bg-[var(--wine-950)]/70 font-semibold shadow-2xs"
                    : "text-[var(--text-2)] hover:text-[var(--text-1)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                <span>Organizations</span>
                <ChevronDown
                  size={13}
                  strokeWidth={1.8}
                  className={`transition-transform duration-200 ${
                    activeMenu === "orgs" ? "rotate-180 text-[var(--wine-600)]" : "text-[var(--text-3)]"
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeMenu === "orgs" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full left-0 pt-2 z-50 w-84"
                    onMouseEnter={() => {
                      if (timeoutRef.current) clearTimeout(timeoutRef.current);
                    }}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="rounded-[22px] bg-[var(--surface)] text-[var(--text-1)] border border-[var(--hairline)] p-2.5 shadow-modal">
                      <div className="space-y-1">
                        {ORGS_ITEMS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setActiveMenu(null)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-alt)] transition-colors no-underline group"
                            >
                              <div className="w-8.5 h-8.5 rounded-xl bg-[var(--wine-50)] text-[var(--wine-600)] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[var(--wine-600)] group-hover:text-white transition-colors shadow-2xs">
                                <Icon size={16} strokeWidth={1.75} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-semibold text-[var(--text-1)] group-hover:text-[var(--wine-700)] transition-colors">
                                    {item.title}
                                  </span>
                                  {item.badge && (
                                    <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold font-mono uppercase bg-[var(--wine-50)] dark:bg-[var(--wine-950)] text-[var(--wine-700)] dark:text-[var(--wine-300)] border border-[var(--wine-200)]/60">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-[var(--text-2)] leading-tight mt-0.5">
                                  {item.description}
                                </div>
                              </div>
                              <ArrowRight
                                size={12}
                                strokeWidth={1.8}
                                className="text-[var(--text-3)] group-hover:text-[var(--wine-600)] group-hover:translate-x-0.5 transition-all mt-1 opacity-0 group-hover:opacity-100"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 5. Direct Link: Pricing */}
            <Link
              href="/pricing"
              onClick={() => setActiveMenu(null)}
              className="px-3.5 py-2 rounded-full text-xs font-medium text-[var(--text-2)] hover:text-[var(--text-1)] hover:bg-[var(--surface-alt)] transition-colors no-underline"
            >
              Pricing
            </Link>

            {/* 6. Direct Link: About */}
            <Link
              href="/about"
              onClick={() => setActiveMenu(null)}
              className="px-3.5 py-2 rounded-full text-xs font-medium text-[var(--text-2)] hover:text-[var(--text-1)] hover:bg-[var(--surface-alt)] transition-colors no-underline"
            >
              About
            </Link>
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <Link
              href="/login"
              onClick={() => setActiveMenu(null)}
              className="px-4 py-2 rounded-full text-xs font-medium text-[var(--text-2)] hover:text-[var(--text-1)] hover:bg-[var(--surface-alt)] transition-colors no-underline"
            >
              Sign in
            </Link>

            <Link
              href="/resume/analyze"
              onClick={() => setActiveMenu(null)}
              className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-[var(--wine-600)] hover:bg-[var(--wine-700)] active:bg-[var(--wine-800)] text-white text-xs font-semibold shadow-soft hover:shadow transition-all no-underline min-h-[38px] active:scale-[0.98]"
            >
              <span>Get started</span>
              <ArrowRight size={13} strokeWidth={1.8} />
            </Link>
          </div>

          {/* Mobile Menu Hamburger Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl cursor-pointer border border-[var(--hairline)] bg-[var(--surface-alt)] hover:bg-[var(--surface)] text-[var(--text-1)] transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Full-Screen Sheet with Staggered Reveal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[var(--bg)]/98 backdrop-blur-2xl pt-22 px-6 pb-8 overflow-y-auto flex flex-col justify-between lg:hidden"
          >
            <div className="space-y-6">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-3)] mb-2">
                Navigation
              </div>

              <div className="space-y-1">
                <Link
                  href="/resume/analyze"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-[var(--hairline)] text-base font-semibold text-[var(--text-1)] no-underline"
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck size={18} className="text-[var(--wine-600)]" />
                    <span>ATS Resume Analyzer (28-Pt)</span>
                  </div>
                  <ArrowRight size={16} strokeWidth={1.8} className="text-[var(--wine-600)]" />
                </Link>

                <Link
                  href="/resume/builder"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-[var(--hairline)] text-base font-semibold text-[var(--text-1)] no-underline"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText size={18} className="text-[var(--wine-600)]" />
                    <span>Resume Studio (Builder)</span>
                  </div>
                  <ArrowRight size={16} strokeWidth={1.8} className="text-[var(--wine-600)]" />
                </Link>

                <Link
                  href="/templates"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-[var(--hairline)] text-base font-semibold text-[var(--text-1)] no-underline"
                >
                  <div className="flex items-center gap-2.5">
                    <Sparkles size={18} className="text-[var(--wine-600)]" />
                    <span>Templates Library (30+)</span>
                  </div>
                  <ArrowRight size={16} strokeWidth={1.8} className="text-[var(--wine-600)]" />
                </Link>

                <Link
                  href="/jobs"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-[var(--hairline)] text-base font-semibold text-[var(--text-1)] no-underline"
                >
                  <div className="flex items-center gap-2.5">
                    <Briefcase size={18} className="text-[var(--wine-600)]" />
                    <span>Job Matching & Requisitions</span>
                  </div>
                  <ArrowRight size={16} strokeWidth={1.8} className="text-[var(--wine-600)]" />
                </Link>

                <Link
                  href="/interview"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-[var(--hairline)] text-base font-semibold text-[var(--text-1)] no-underline"
                >
                  <div className="flex items-center gap-2.5">
                    <Mic size={18} className="text-[var(--wine-600)]" />
                    <span>STAR Interview Arena</span>
                  </div>
                  <ArrowRight size={16} strokeWidth={1.8} className="text-[var(--wine-600)]" />
                </Link>

                <Link
                  href="/career-path"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-[var(--hairline)] text-base font-semibold text-[var(--text-1)] no-underline"
                >
                  <div className="flex items-center gap-2.5">
                    <Compass size={18} className="text-[var(--wine-600)]" />
                    <span>Career Path & Skills</span>
                  </div>
                  <ArrowRight size={16} strokeWidth={1.8} className="text-[var(--wine-600)]" />
                </Link>

                <Link
                  href="/pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-[var(--hairline)] text-base font-semibold text-[var(--text-1)] no-underline"
                >
                  <span>Pricing</span>
                  <ArrowRight size={16} strokeWidth={1.8} className="text-[var(--wine-600)]" />
                </Link>

                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-[var(--hairline)] text-base font-semibold text-[var(--text-1)] no-underline"
                >
                  <span>About</span>
                  <ArrowRight size={16} strokeWidth={1.8} className="text-[var(--wine-600)]" />
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--hairline)] space-y-3">
              <Link
                href="/resume/analyze"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[var(--wine-600)] text-white font-semibold text-sm no-underline shadow-soft"
              >
                <span>Get started free</span>
                <ArrowRight size={16} strokeWidth={1.8} />
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center py-3 rounded-full border border-[var(--hairline)] bg-[var(--surface)] text-[var(--text-1)] font-semibold text-sm no-underline"
              >
                Sign in
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default LandingNavbarEnhancv;
