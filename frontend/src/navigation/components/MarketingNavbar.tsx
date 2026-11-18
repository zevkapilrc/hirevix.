"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  Settings,
  CreditCard,
  Bell,
  Send,
  GraduationCap,
  Search,
  User,
  FileText,
} from "lucide-react";
import { CommandPalette } from "@/src/components/navigation/CommandPalette";
import { motion, AnimatePresence } from "framer-motion";
import { HirevixLogo } from "@/components/ui/HirevixLogo";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { NavPreviewPanel } from "./NavPreviewPanel";
import { cn } from "@/lib/utils";

// Centralized navigation dropdown configuration (only for Tools before login)
import { TOOLS_DROPDOWN_CONFIG } from "../config";
import { NavDropdownSection } from "../types";

export interface NavPillar {
  id: string;
  label: string;
  href: string;
  config?: NavDropdownSection;
  align?: "left" | "center" | "right";
}

/**
 * 1. PUBLIC STATE (Before user login):
 * Home, Resume, Templates, Tools (with dropdown), Pricing, About, Log in
 * Rule: No dropdowns anywhere except Tools!
 */
export const PUBLIC_NAV_PILLARS: NavPillar[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "resume", label: "Resume", href: "/resume" },
  { id: "templates", label: "Templates", href: "/templates" },
  { id: "tools", label: "Tools", href: "/tools", config: TOOLS_DROPDOWN_CONFIG, align: "center" },
  { id: "pricing", label: "Pricing", href: "/pricing" },
  { id: "about", label: "About", href: "/about" },
];

/**
 * 2. AUTHENTICATED STATE (After user login):
 * Home, Resume, Templates, Career, Interview, Jobs, Learning, and Profile Icon
 * Rule: Zero dropdowns on top navigation pillars; direct one-click navigation!
 */
export const AUTH_NAV_PILLARS: NavPillar[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "resume", label: "Resume", href: "/resume" },
  { id: "templates", label: "Templates", href: "/templates" },
  { id: "career", label: "Career", href: "/career" },
  { id: "interview", label: "Interview", href: "/interview" },
  { id: "jobs", label: "Jobs", href: "/jobs" },
  { id: "learning", label: "Learning", href: "/learning" },
];

function getCategoryColor(categoryKey: string) {
  switch (categoryKey) {
    case "career":
      return "bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white";
    case "interview":
      return "bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white";
    case "jobs":
      return "bg-teal-50 text-teal-600 border-teal-100 group-hover:bg-teal-600 group-hover:text-white";
    case "learning":
      return "bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-600 group-hover:text-white";
    case "resume":
      return "bg-violet-50 text-violet-600 border-violet-100 group-hover:bg-violet-600 group-hover:text-white";
    case "tools":
    default:
      return "bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white";
  }
}

export function MarketingNavbar({
  isAuthenticated: propAuth,
}: {
  isAuthenticated?: boolean;
  userRole?: string;
}) {
  const pathname = usePathname() || "/";
  const { user, signOut } = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const unreadCount = useNotificationStore((s) => s.unreadCount || 0);

  const currentUser = user || authStoreUser;
  const isUserAuthenticated = propAuth !== undefined ? propAuth : Boolean(currentUser);

  const userDisplayName = (user?.displayName || authStoreUser?.name || "") as string;
  const userEmail = (user?.email || authStoreUser?.email || "") as string;
  const userInitials = userDisplayName
    ? userDisplayName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : userEmail
    ? userEmail[0].toUpperCase()
    : "U";

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedPillar, setMobileExpandedPillar] = useState<string | null>(null);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  const activePillars = isUserAuthenticated ? AUTH_NAV_PILLARS : PUBLIC_NAV_PILLARS;

  // Keyboard shortcut for command palette (Ctrl+K or ⌘K)
  useEffect(() => {
    const handleOpenCmd = () => setIsCommandPaletteOpen(true);
    window.addEventListener("open-command-palette", handleOpenCmd);
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setAvatarOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("open-command-palette", handleOpenCmd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Scroll detection for sticky elevation and background transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click outside to close user avatar menu
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) {
        setAvatarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = (pillarId: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(pillarId);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const isPillarActive = (pillar: NavPillar) => {
    if (pillar.href === "/") {
      return pathname === "/";
    }
    if (pillar.id === "resume") {
      return pathname.startsWith("/resume");
    }
    if (pillar.id === "career") {
      return pathname.startsWith("/career");
    }
    if (pillar.id === "interview") {
      return pathname.startsWith("/interview");
    }
    if (pillar.id === "jobs") {
      return pathname.startsWith("/jobs");
    }
    if (pillar.id === "learning") {
      return pathname.startsWith("/learning") || pathname.startsWith("/learning-hub") || pathname.startsWith("/learning-roadmap");
    }
    if (pillar.id === "tools") {
      return pathname.startsWith("/tools");
    }
    if (pillar.id === "templates") {
      return pathname.startsWith("/templates");
    }
    if (pillar.id === "pricing") {
      return pathname.startsWith("/pricing");
    }
    if (pillar.id === "about") {
      return pathname.startsWith("/about");
    }
    return pathname.startsWith(pillar.href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full h-[72px] transition-all duration-200 select-none",
        isScrolled
          ? "bg-white/95 dark:bg-ink-950/95 backdrop-blur-md border-b border-border-light dark:border-border-dark shadow-xs"
          : "bg-white/90 dark:bg-ink-950/90 backdrop-blur-md border-b border-border-light/70 dark:border-border-dark/70"
      )}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">
        {/* ── Left: Brand Logo and Wordmark ── */}
        <div className="flex items-center gap-4 shrink-0 z-10">
          <HirevixLogo size="md" href="/" isDark={false} />
        </div>

        {/* ── Center: Desktop Primary Navigation ── */}
        <nav
          className="hidden xl:flex items-center gap-1 text-sm font-medium"
          aria-label="Primary Navigation"
          onMouseLeave={() => {
            setHoveredTab(null);
            handleMouseLeave();
          }}
        >
          {activePillars.map((pillar) => {
            // Only public Tools has dropdown!
            const hasDropdown = Boolean(!isUserAuthenticated && pillar.config);
            const active = isPillarActive(pillar);
            const isOpen = activeDropdown === pillar.id;

            if (!hasDropdown) {
              return (
                <Link
                  key={pillar.id}
                  href={pillar.href}
                  onMouseEnter={() => {
                    setHoveredTab(pillar.id);
                    setActiveDropdown(null);
                  }}
                  className={cn(
                    "relative px-4 py-2 rounded-full transition-colors duration-150 no-underline font-sans text-sm",
                    active
                      ? "text-violet-600 font-semibold"
                      : "text-ink-700 hover:text-ink-950 hover:bg-lavender-50/50"
                  )}
                >
                  {hoveredTab === pillar.id && (
                    <motion.div
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 bg-lavender-100/70 rounded-full -z-10"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.25 }}
                    />
                  )}
                  <span>{pillar.label}</span>
                  {active && (
                    <motion.div
                      layoutId="nav-active-indicator"
                      className="absolute -bottom-1 left-4 right-4 h-[2px] bg-violet-600 rounded-full"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.25 }}
                    />
                  )}
                </Link>
              );
            }

            const config = pillar.config!;

            return (
              <div
                key={pillar.id}
                className="relative"
                onMouseEnter={() => {
                  setHoveredTab(pillar.id);
                  handleMouseEnter(pillar.id);
                }}
                onMouseLeave={handleMouseLeave}
              >
                {/* Parent pill button */}
                <div className="flex items-center">
                  <Link
                    href={pillar.href}
                    onClick={() => setActiveDropdown(null)}
                    className={cn(
                      "relative pl-4 pr-1 py-2 rounded-l-full transition-colors duration-150 no-underline flex items-center gap-1 font-sans text-sm",
                      active
                        ? "text-violet-600 font-semibold"
                        : "text-ink-700 hover:text-ink-950"
                    )}
                  >
                    {hoveredTab === pillar.id && (
                      <motion.div
                        layoutId="nav-hover-pill"
                        className="absolute inset-0 bg-lavender-100/70 rounded-full -z-10"
                        transition={{ type: "spring", bounce: 0.15, duration: 0.25 }}
                      />
                    )}
                    <span>{pillar.label}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveDropdown(isOpen ? null : pillar.id);
                    }}
                    aria-expanded={isOpen}
                    aria-label={`Toggle ${pillar.label} menu`}
                    className={cn(
                      "pr-3 pl-0.5 py-2 rounded-r-full transition-colors flex items-center cursor-pointer",
                      isOpen || active
                        ? "text-violet-600"
                        : "text-ink-700 hover:text-ink-950"
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200 stroke-[2.2]",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {active && (
                    <motion.div
                      layoutId="nav-active-indicator"
                      className="absolute -bottom-1 left-4 right-4 h-[2px] bg-violet-600 rounded-full"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.25 }}
                    />
                  )}
                </div>

                {/* ── Desktop Mega Menu Dropdown Popover ── */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[680px] p-5 bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark rounded-2xl shadow-xl z-50 grid grid-cols-12 gap-5"
                    >
                      {/* Left: Categorized Menu Items (7 cols) */}
                      <div className="col-span-7 space-y-1 text-left">
                        <div className="flex items-center justify-between pb-2 border-b border-border-light dark:border-border-dark mb-2 px-1">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                            {config.headerTitle}
                          </span>
                          <Link
                            href={pillar.href}
                            onClick={() => setActiveDropdown(null)}
                            className="text-[11px] font-semibold text-violet-600 hover:text-violet-700 flex items-center gap-1 transition-colors no-underline"
                          >
                            <span>Overview</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>

                        {config.categories.flatMap((cat) => cat.items).map((item) => {
                          const ItemIcon = item.icon;
                          const iconColorClasses = getCategoryColor(item.categoryKey || pillar.id);

                          return (
                            <Link
                              key={item.id}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className="group flex items-start gap-3 p-2 rounded-xl hover:bg-lavender-50 dark:hover:bg-ink-900 border border-transparent hover:border-border-light dark:hover:border-border-dark transition-all duration-150 no-underline"
                            >
                              <div
                                className={cn(
                                  "w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 transition-colors",
                                  iconColorClasses
                                )}
                              >
                                {ItemIcon && <ItemIcon className="w-4 h-4 stroke-[1.8]" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold text-ink-950 dark:text-white group-hover:text-violet-600 transition-colors leading-tight">
                                    {item.label}
                                  </span>
                                  {item.badge && (
                                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-lavender-100 text-violet-700 border border-violet-200">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-ink-500 dark:text-ink-400 leading-snug line-clamp-1 mt-0.5">
                                  {item.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      {/* Right: Code-Rendered Preview Panel (5 cols) */}
                      <div className="col-span-5">
                        <NavPreviewPanel
                          pillarId={pillar.id}
                          onNavigate={() => setActiveDropdown(null)}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* ── Right: Action Buttons & Authenticated Account Cluster ── */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 z-10">
          {/* Quick Search / Command Palette Trigger (glass-pill) */}
          <button
            type="button"
            onClick={() => setIsCommandPaletteOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-lavender-50/80 border border-border-light text-xs text-ink-700 hover:border-violet-300 hover:text-ink-950 transition-all cursor-pointer"
            title="Search pages, tools and commands (Ctrl+K or ⌘K)"
          >
            <Search className="w-3.5 h-3.5 text-violet-600" />
            <span className="text-[11px] font-medium">Search</span>
            <kbd className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-white dark:bg-ink-900 border border-border-light text-ink-500">
              ⌘K
            </kbd>
          </button>

          {isUserAuthenticated ? (
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Notifications Trigger */}
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("hirevix-open-notifications"));
                }}
                className="relative p-2 rounded-full text-ink-700 hover:text-ink-950 hover:bg-lavender-50 transition-colors cursor-pointer"
                aria-label={`Notifications (${unreadCount} unread)`}
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-600 ring-2 ring-white" />
                )}
              </button>

              {/* User Avatar Menu */}
              <div className="relative" ref={avatarRef}>
                <button
                  type="button"
                  onClick={() => setAvatarOpen((p) => !p)}
                  className="w-9 h-9 rounded-full bg-violet-600 hover:bg-violet-700 text-white flex items-center justify-center text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 transition-transform hover:scale-105 cursor-pointer shadow-xs border-2 border-white dark:border-ink-900"
                  aria-label="User account menu"
                >
                  {userInitials}
                </button>

                {avatarOpen && (
                  <div className="absolute right-0 mt-2 w-64 p-2 bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark rounded-2xl shadow-xl z-50 text-left">
                    <div className="px-3 py-2.5 border-b border-border-light dark:border-border-dark mb-1">
                      <p className="text-xs font-bold text-ink-950 dark:text-white truncate">
                        {userDisplayName || "Candidate"}
                      </p>
                      <p className="text-[11px] text-ink-500 truncate font-mono">
                        {userEmail}
                      </p>
                    </div>

                    <Link
                      href="/dashboard"
                      onClick={() => setAvatarOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-ink-950 dark:text-white hover:bg-lavender-50 dark:hover:bg-ink-900 hover:text-violet-600 rounded-lg no-underline transition-colors"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5 text-violet-600" />
                      <span>Dashboard</span>
                    </Link>

                    <Link
                      href="/profile"
                      onClick={() => setAvatarOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-ink-950 dark:text-white hover:bg-lavender-50 dark:hover:bg-ink-900 hover:text-violet-600 rounded-lg no-underline transition-colors"
                    >
                      <User className="w-3.5 h-3.5 text-indigo-600" />
                      <span>My Profile</span>
                    </Link>

                    <Link
                      href="/resume"
                      onClick={() => setAvatarOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-ink-950 dark:text-white hover:bg-lavender-50 dark:hover:bg-ink-900 hover:text-violet-600 rounded-lg no-underline transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-violet-600" />
                      <span>My Resumes</span>
                    </Link>

                    <Link
                      href="/jobs/applications"
                      onClick={() => setAvatarOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-ink-950 dark:text-white hover:bg-lavender-50 dark:hover:bg-ink-900 hover:text-violet-600 rounded-lg no-underline transition-colors"
                    >
                      <Send className="w-3.5 h-3.5 text-teal-600" />
                      <span>My Applications</span>
                    </Link>

                    <Link
                      href="/learning?tab=mylearning"
                      onClick={() => setAvatarOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-ink-950 dark:text-white hover:bg-lavender-50 dark:hover:bg-ink-900 hover:text-violet-600 rounded-lg no-underline transition-colors"
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
                      <span>My Learning</span>
                    </Link>

                    <Link
                      href="/settings"
                      onClick={() => setAvatarOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-ink-950 dark:text-white hover:bg-lavender-50 dark:hover:bg-ink-900 hover:text-violet-600 rounded-lg no-underline transition-colors"
                    >
                      <Settings className="w-3.5 h-3.5 text-ink-500" />
                      <span>Settings</span>
                    </Link>

                    <Link
                      href="/pricing"
                      onClick={() => setAvatarOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-ink-950 dark:text-white hover:bg-lavender-50 dark:hover:bg-ink-900 hover:text-violet-600 rounded-lg no-underline transition-colors"
                    >
                      <CreditCard className="w-3.5 h-3.5 text-violet-600" />
                      <span>Plan &amp; Billing</span>
                    </Link>

                    <div className="pt-1 mt-1 border-t border-border-light dark:border-border-dark">
                      <button
                        type="button"
                        onClick={async () => {
                          setAvatarOpen(false);
                          await signOut?.();
                          window.location.href = "/";
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg cursor-pointer transition-colors bg-transparent border-none text-left"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-3">
              <Link
                href="/login"
                className="inline-block text-sm font-semibold text-ink-700 hover:text-ink-950 px-3.5 py-2 rounded-xl transition-colors no-underline"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="btn-sheen inline-flex items-center justify-center gap-1 px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm transition-all shadow-xs no-underline"
              >
                <span>Sign up</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </Link>
            </div>
          )}

          {/* ── Mobile Hamburger Toggle (Viewport < 1280px) ── */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((p) => !p)}
            className="xl:hidden p-1.5 sm:p-2 rounded-xl text-ink-950 hover:bg-lavender-50 transition-colors cursor-pointer"
            aria-label="Toggle mobile navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Navigation Drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[72px] z-50 bg-white dark:bg-ink-950 flex flex-col justify-between p-6 overflow-y-auto xl:hidden"
          >
            <div className="space-y-2">
              {activePillars.map((pillar) => {
                const hasSub = Boolean(!isUserAuthenticated && pillar.config);
                const isExpanded = mobileExpandedPillar === pillar.id;

                if (!hasSub) {
                  return (
                    <Link
                      key={pillar.id}
                      href={pillar.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl text-base font-semibold text-ink-950 dark:text-white hover:bg-lavender-50 dark:hover:bg-ink-900 no-underline min-h-[44px]"
                    >
                      <span>{pillar.label}</span>
                      <ArrowRight className="w-4 h-4 text-ink-400" />
                    </Link>
                  );
                }

                return (
                  <div key={pillar.id} className="border-b border-border-light dark:border-border-dark pb-2">
                    <div className="flex items-center justify-between min-h-[44px]">
                      <Link
                        href={pillar.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-base font-semibold text-ink-950 dark:text-white hover:text-violet-600 no-underline"
                      >
                        {pillar.label}
                      </Link>

                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpandedPillar(isExpanded ? null : pillar.id)
                        }
                        className="p-2 text-ink-500 hover:text-violet-600 cursor-pointer"
                        aria-label={`Expand ${pillar.label} section`}
                      >
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-200 stroke-[2.2]",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </button>
                    </div>

                    {isExpanded && pillar.config && (
                      <div className="pl-3 pr-1 pt-1 pb-2 space-y-1 bg-lavender-50 dark:bg-ink-900 border border-border-light dark:border-border-dark rounded-xl mt-1">
                        {pillar.config.categories.flatMap((c) => c.items).map((subItem) => {
                          const SubIcon = subItem.icon;
                          return (
                            <Link
                              key={subItem.id}
                              href={subItem.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center gap-2.5 p-2 rounded-lg text-sm text-ink-950 dark:text-white hover:text-violet-600 no-underline min-h-[44px]"
                            >
                              {SubIcon && <SubIcon className="w-4 h-4 text-violet-600 shrink-0" />}
                              <span className="font-medium">{subItem.label}</span>
                              {subItem.badge && (
                                <span className="ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full bg-lavender-100 text-violet-700 border border-violet-200">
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

            {/* Mobile Footer Actions */}
            <div className="pt-6 border-t border-border-light dark:border-border-dark flex flex-col gap-3">
              {!isUserAuthenticated ? (
                <>
                  <Link
                    href="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm min-h-[44px] shadow-xs no-underline"
                  >
                    <span>Sign up free</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center py-3 rounded-xl border border-border-light text-sm font-semibold text-ink-950 dark:text-white hover:bg-lavender-50 min-h-[44px] no-underline"
                  >
                    Log in
                  </Link>
                </>
              ) : (
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-lavender-50 dark:bg-ink-900 border border-border-light">
                    <p className="text-xs font-bold text-ink-950 dark:text-white truncate">
                      {userDisplayName || "Candidate"}
                    </p>
                    <p className="text-[11px] text-ink-500 truncate font-mono">
                      {userEmail}
                    </p>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm no-underline shadow-xs"
                  >
                    Go to Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={async () => {
                      setMobileMenuOpen(false);
                      await signOut?.();
                      window.location.href = "/";
                    }}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 text-center cursor-pointer border border-rose-200"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />
    </header>
  );
}

export default MarketingNavbar;
