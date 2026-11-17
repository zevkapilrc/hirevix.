"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Bell,
  ArrowRight,
  Sparkles,
  FileText,
  FileSearch,
  ShieldCheck,
  LayoutTemplate,
  Briefcase,
  Bot,
  ExternalLink,
} from "lucide-react";

export interface NavDropdownItem {
  title: string;
  description?: string;
  href: string;
  icon?: React.ElementType;
  badge?: string;
}

export interface NavItem {
  title: string;
  href?: string;
  badge?: string;
  dropdown?: NavDropdownItem[];
}

export interface Navigation1Props {
  brand?: {
    name?: string;
    logo?: React.ReactNode;
    href?: string;
  };
  items?: NavItem[];
  actions?: {
    notifications?: {
      show?: boolean;
      unreadCount?: number;
      onClick?: () => void;
    };
    signIn?: {
      label?: string;
      href?: string;
      onClick?: () => void;
    };
    primaryCta?: {
      label?: string;
      href?: string;
      onClick?: () => void;
    };
  };
  className?: string;
  sticky?: boolean;
}

export function Navigation1({
  brand = {
    name: "Hirevix",
    href: "/",
  },
  items,
  actions,
  className = "",
  sticky = true,
}: Navigation1Props) {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<{ [key: string]: boolean }>({});
  const [scrolled, setScrolled] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Default navigation items if none provided
  const navItems: NavItem[] = items || [
    {
      title: "Products",
      dropdown: [
        {
          title: "Resume Analyzer",
          description: "Instant 28-point ATS compliance & parsing audit",
          href: "/resume-ai",
          icon: FileSearch,
          badge: "Deep Scan",
        },
        {
          title: "ATS Checker",
          description: "Deterministic scoring against Taleo, Workday & Greenhouse",
          href: "/ats-lab",
          icon: ShieldCheck,
          badge: "28-Pt",
        },
        {
          title: "Resume Builder",
          description: "Live interactive canvas with dual A4 layout control",
          href: "/resume/builder",
          icon: FileText,
          badge: "Live",
        },
        {
          title: "AI Career Copilot",
          description: "Real-time interview simulator & market benchmarks",
          href: "/resume-ai?tab=copilot",
          icon: Bot,
        },
      ],
    },
    {
      title: "Templates",
      badge: "30+",
      dropdown: [
        {
          title: "ATS-Optimized Templates",
          description: "Single-column layouts built for 99% parse rate",
          href: "/templates?category=ats",
          icon: ShieldCheck,
          badge: "99% Parse",
        },
        {
          title: "Executive & Modern",
          description: "Dual-column layouts crafted for senior leadership",
          href: "/templates?category=executive",
          icon: LayoutTemplate,
        },
        {
          title: "Cover Letter Builder",
          description: "Synchronized typography matching your resume",
          href: "/cover-letter",
          icon: FileText,
        },
        {
          title: "All 30+ Gallery",
          description: "Explore the full free ATS & designer collection",
          href: "/templates",
          icon: Sparkles,
          badge: "30+ Free",
        },
      ],
    },
    {
      title: "Solutions",
      dropdown: [
        {
          title: "Job Search Platform",
          description: "Aggregate high-match postings from top job boards",
          href: "/jobs",
          icon: Briefcase,
        },
        {
          title: "Live Interview Arena",
          description: "Interactive voice rehearsal with STAR rubric feedback",
          href: "/interview",
          icon: Bot,
        },
      ],
    },
    {
      title: "Pricing",
      href: "/pricing",
    },
  ];

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Outside click & escape handler
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeydown);
    };
  }, []);

  const handleMouseEnter = (title: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(title);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  const toggleMobileAccordion = (key: string) => {
    setMobileAccordion((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <>
      <header
        ref={navRef}
        className={`${sticky ? "fixed top-0 left-0 right-0 z-50" : "relative"} transition-all duration-200 ${
          scrolled
            ? "bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm"
            : "bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900"
        } ${className}`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[68px] gap-4">
          
          {/* ── Brand Logo ── */}
          <div className="flex items-center gap-6">
            <Link
              href={brand.href || "/"}
              className="flex items-center gap-2.5 text-slate-900 dark:text-white no-underline group select-none"
            >
              {brand.logo || (
                <div className="w-8 h-8 rounded-xl bg-navy-900 text-white font-black flex items-center justify-center text-base shadow-xs group-hover:scale-105 transition-transform">
                  H
                </div>
              )}
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white group-hover:opacity-90 transition-opacity">
                {brand.name || "Hirevix"}
              </span>
            </Link>

            {/* ── Desktop Nav Links & Dropdowns ── */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => {
                const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
                const isOpen = activeDropdown === item.title;

                if (!hasDropdown && item.href) {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className={`text-sm font-medium px-3.5 py-2 rounded-xl transition-colors no-underline inline-flex items-center gap-1.5 ${
                        isActive
                          ? "text-navy-900 dark:text-navy-300 font-semibold bg-navy-50/70 dark:bg-navy-950/40"
                          : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-900/70"
                      }`}
                    >
                      <span>{item.title}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold font-mono uppercase bg-navy-50 dark:bg-navy-950/60 text-navy-900 dark:text-navy-300 border border-navy-200/60 dark:border-navy-800/60">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                }

                return (
                  <div
                    key={item.title}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.title)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveDropdown(isOpen ? null : item.title)}
                      aria-expanded={isOpen}
                      className={`text-sm font-medium px-3.5 py-2 rounded-xl transition-all inline-flex items-center gap-1.5 border-none bg-transparent cursor-pointer ${
                        isOpen
                          ? "text-navy-900 dark:text-navy-300 font-semibold bg-navy-50/70 dark:bg-navy-950/40"
                          : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-900/70"
                      }`}
                    >
                      <span>{item.title}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold font-mono uppercase bg-navy-50 dark:bg-navy-950/60 text-navy-900 dark:text-navy-300 border border-navy-200/60 dark:border-navy-800/60">
                          {item.badge}
                        </span>
                      )}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-navy-900 dark:text-navy-300" : "text-slate-400"
                        }`}
                      />
                    </button>

                    {/* Animated Dropdown Menu */}
                    <AnimatePresence>
                      {isOpen && item.dropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="absolute top-full left-0 pt-2 z-50 w-[420px] max-w-[calc(100vw-32px)]"
                          onMouseEnter={() => {
                            if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                          }}
                          onMouseLeave={handleMouseLeave}
                        >
                          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl p-3 text-left">
                            <div className="space-y-1">
                              {item.dropdown.map((subItem) => {
                                const Icon = subItem.icon;
                                return (
                                  <Link
                                    key={subItem.title}
                                    href={subItem.href}
                                    onClick={() => setActiveDropdown(null)}
                                    className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors no-underline block"
                                  >
                                    {Icon && (
                                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-navy-900 group-hover:text-white flex items-center justify-center shrink-0 transition-colors mt-0.5 shadow-2xs">
                                        <Icon size={16} />
                                      </div>
                                    )}
                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-center gap-1.5">
                                        <span className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-navy-900 dark:group-hover:text-navy-300 transition-colors">
                                          {subItem.title}
                                        </span>
                                        {subItem.badge && (
                                          <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold font-mono uppercase bg-navy-50 dark:bg-navy-950/60 text-navy-900 dark:text-navy-300 border border-navy-200/60 dark:border-navy-800/60">
                                            {subItem.badge}
                                          </span>
                                        )}
                                      </div>
                                      {subItem.description && (
                                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug line-clamp-1 mt-0.5">
                                          {subItem.description}
                                        </p>
                                      )}
                                    </div>
                                    <ArrowRight
                                      size={12}
                                      className="text-slate-300 dark:text-slate-600 group-hover:text-navy-900 dark:group-hover:text-navy-300 group-hover:translate-x-0.5 transition-all mt-1 opacity-0 group-hover:opacity-100"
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
                );
              })}
            </nav>
          </div>

          {/* ── Right Actions ── */}
          <div className="hidden lg:flex items-center gap-3">
            {actions?.notifications?.show !== false && (
              <button
                type="button"
                onClick={actions?.notifications?.onClick}
                aria-label="Notifications"
                className="relative w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 transition-colors cursor-pointer bg-transparent"
              >
                <Bell size={16} />
                {(actions?.notifications?.unreadCount ?? 0) > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-navy-900 ring-2 ring-white dark:ring-slate-900" />
                )}
              </button>
            )}

            <Link
              href={actions?.signIn?.href || "/login"}
              onClick={actions?.signIn?.onClick}
              className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white px-3.5 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors no-underline"
            >
              {actions?.signIn?.label || "Sign In"}
            </Link>

            <Link
              href={actions?.primaryCta?.href || "/resume-ai"}
              onClick={actions?.primaryCta?.onClick}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-navy-900 to-indigo-600 hover:from-navy-950 hover:to-indigo-700 text-white text-sm font-semibold inline-flex items-center gap-1.5 no-underline shadow-sm hover:shadow transition-all"
            >
              <span>{actions?.primaryCta?.label || "Try it FREE"}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* ── Mobile Hamburger Button ── */}
          <div className="flex items-center gap-2 lg:hidden">
            {actions?.notifications?.show !== false && (
              <button
                type="button"
                onClick={actions?.notifications?.onClick}
                aria-label="Notifications"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 bg-transparent"
              >
                <Bell size={16} />
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors bg-transparent cursor-pointer"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>
      </div>

      {/* ── Mobile Overlay Menu ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 sm:px-6 py-4 shadow-xl overflow-hidden"
          >
            <div className="space-y-2 text-left">
              {navItems.map((item) => {
                const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
                const isAccordionOpen = Boolean(mobileAccordion[item.title]);

                if (!hasDropdown && item.href) {
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block p-3 rounded-xl text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors no-underline"
                    >
                      {item.title}
                    </Link>
                  );
                }

                return (
                  <div key={item.title} className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleMobileAccordion(item.title)}
                      className="w-full p-3 flex items-center justify-between font-semibold text-sm text-slate-900 dark:text-white bg-transparent border-none cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span>{item.title}</span>
                        {item.badge && (
                          <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-navy-50 dark:bg-navy-950 text-navy-900 dark:text-navy-300">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <ChevronDown
                        size={15}
                        className={`text-slate-400 transition-transform ${isAccordionOpen ? "rotate-180 text-navy-900" : ""}`}
                      />
                    </button>

                    {isAccordionOpen && item.dropdown && (
                      <div className="p-2 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 space-y-1">
                        {item.dropdown.map((subItem) => {
                          const Icon = subItem.icon;
                          return (
                            <Link
                              key={subItem.title}
                              href={subItem.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 no-underline transition-colors"
                            >
                              {Icon && <Icon size={14} className="text-navy-900 dark:text-navy-300" />}
                              <span className="flex-1">{subItem.title}</span>
                              {subItem.badge && (
                                <span className="text-[8px] font-bold font-mono px-1 py-0.2 bg-navy-50 text-navy-900 rounded">
                                  {subItem.badge}
                                </span>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile Actions */}
            <div className="pt-4 mt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <Link
                href={actions?.primaryCta?.href || "/resume-ai"}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-navy-900 to-indigo-600 text-white text-xs font-semibold text-center no-underline shadow-sm"
              >
                {actions?.primaryCta?.label || "Try it FREE"}
              </Link>
              <Link
                href={actions?.signIn?.href || "/login"}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold text-center no-underline hover:bg-slate-50 dark:hover:bg-slate-900"
              >
                {actions?.signIn?.label || "Sign In"}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    {sticky && <div className="h-16 sm:h-[68px] w-full shrink-0" aria-hidden="true" />}
  </>
  );
}

export default Navigation1;
