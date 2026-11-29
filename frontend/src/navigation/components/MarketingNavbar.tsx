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
import { NotificationDropdown } from "./NotificationDropdown";
import { NotificationCenterDrawer } from "@/src/components/notifications/NotificationCenterDrawer";
import { NotificationPermissionModal } from "@/src/components/notifications/NotificationPermissionModal";
import { NavPreviewPanel } from "./NavPreviewPanel";
import { UserAccountDropdown } from "@/components/navigation/UserAccountDropdown";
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
    case "resume":
      return "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE] group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB]";
    case "career":
      return "bg-[#ECFDF5] text-[#059669] border-[#A7F3D0] group-hover:bg-[#059669] group-hover:text-white group-hover:border-[#059669]";
    case "interview":
      return "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A] group-hover:bg-[#D97706] group-hover:text-white group-hover:border-[#D97706]";
    case "jobs":
      return "bg-[#F0FDFA] text-[#0D9488] border-[#99F6E4] group-hover:bg-[#0D9488] group-hover:text-white group-hover:border-[#0D9488]";
    case "learning":
      return "bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3] group-hover:bg-[#E11D48] group-hover:text-white group-hover:border-[#E11D48]";
    default:
      return "bg-[#F1F5F9] text-[#334155] border-[#E2E8F0] group-hover:bg-[#0F172A] group-hover:text-white group-hover:border-[#0F172A]";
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
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const fetchNotifications = useNotificationStore((s) => s.fetchNotifications);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const activePillars = isUserAuthenticated ? AUTH_NAV_PILLARS : PUBLIC_NAV_PILLARS;

  // Real-time notification synchronization and reactive bell events
  useEffect(() => {
    const uid = (currentUser as any)?.uid || (currentUser as any)?.id || "default_user";
    fetchNotifications(uid);

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchNotifications(uid);
      }
    }, 30000);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchNotifications(uid);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const handleOpenNotifications = () => {
      if (typeof window !== "undefined" && window.innerWidth < 768) {
        setIsDrawerOpen(true);
        setIsNotificationsOpen(false);
      } else {
        setIsNotificationsOpen((prev) => !prev);
      }
    };
    window.addEventListener("hirevix-open-notifications", handleOpenNotifications);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("hirevix-open-notifications", handleOpenNotifications);
    };
  }, [currentUser, fetchNotifications]);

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
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full h-16 transition-all duration-200 select-none",
          isScrolled
            ? "bg-white/95 dark:bg-[#111417]/95 backdrop-blur-xl border-b border-[#E2E8F0] dark:border-white/10 shadow-[0_2px_10px_rgba(22,27,29,0.05)]"
            : "bg-white/92 dark:bg-[#111417]/92 backdrop-blur-xl border-b border-[#E2E8F0]/90 dark:border-white/10"
        )}
      >
      <div className="w-full max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">
        {/* ── Left Corner: Brand Logo and Wordmark ── */}
        <div className="flex items-center gap-4 shrink-0 z-20">
          <HirevixLogo size="md" href="/" isDark={false} />
        </div>

        {/* ── Center: Desktop Primary Navigation (Strictly Centered in Page) ── */}
        <nav
          className="hidden xl:flex items-center gap-1 text-sm font-medium absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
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
                  prefetch={true}
                  onMouseEnter={() => {
                    setHoveredTab(pillar.id);
                    setActiveDropdown(null);
                  }}
                  className={cn(
                    "relative px-3.5 py-1.5 rounded-lg transition-colors duration-150 no-underline font-sans text-[13.5px]",
                    active
                      ? "text-[#09090B] dark:text-white font-semibold"
                      : "text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white"
                  )}
                >
                  {hoveredTab === pillar.id && (
                    <motion.div
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 bg-[#F4F4F7] dark:bg-white/10 rounded-lg -z-10"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.25 }}
                    />
                  )}
                  <span>{pillar.label}</span>
                  {active && (
                    <motion.div
                      layoutId="nav-active-indicator"
                      className="absolute -bottom-[15px] left-3.5 right-3.5 h-[2.5px] bg-[#0F172A] dark:bg-white rounded-full"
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
                    prefetch={true}
                    onClick={() => setActiveDropdown(null)}
                    className={cn(
                      "relative pl-3.5 pr-1 py-1.5 rounded-l-lg transition-colors duration-150 no-underline flex items-center gap-1 font-sans text-[13.5px]",
                      active
                        ? "text-[#09090B] dark:text-white font-semibold"
                        : "text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white"
                    )}
                  >
                    {hoveredTab === pillar.id && (
                      <motion.div
                        layoutId="nav-hover-pill"
                        className="absolute inset-0 bg-[#F4F4F7] dark:bg-white/10 rounded-lg -z-10"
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
                      "pr-2.5 pl-0.5 py-1.5 rounded-r-lg transition-colors flex items-center cursor-pointer",
                      isOpen || active
                        ? "text-[#5B3FD9]"
                        : "text-[#52525B] hover:text-[#09090B]"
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
                      className="absolute -bottom-[15px] left-3.5 right-3.5 h-[2.5px] bg-[#0F172A] dark:bg-white rounded-full"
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
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2.5 w-[660px] p-5 bg-white dark:bg-[#111115] border border-[#E4E4EA] dark:border-white/10 rounded-2xl shadow-[0_20px_48px_-12px_rgba(9,9,11,0.16)] z-50 grid grid-cols-12 gap-5"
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

        {/* ── Right Corner: Action Buttons & Authenticated Account Cluster ── */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 z-20">
          {/* Search bar removed per user specification */}
          {isUserAuthenticated ? (
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Notifications Trigger & Desktop Dropdown Anchor */}
              <div className="relative">
                <button
                  id="hirevix-notification-bell"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (typeof window !== "undefined" && window.innerWidth < 768) {
                      setIsDrawerOpen(true);
                      setIsNotificationsOpen(false);
                    } else {
                      setIsNotificationsOpen((prev) => !prev);
                    }
                  }}
                  className="relative p-2 rounded-full text-ink-700 hover:text-ink-950 hover:bg-lavender-50 transition-colors cursor-pointer"
                  aria-label={`Notifications (${unreadCount} unread)`}
                  aria-expanded={isNotificationsOpen}
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-600 ring-2 ring-white" />
                  )}
                </button>

                <NotificationDropdown
                  isOpen={isNotificationsOpen}
                  onClose={() => setIsNotificationsOpen(false)}
                  onOpenFullDrawer={() => {
                    setIsNotificationsOpen(false);
                    setIsDrawerOpen(true);
                  }}
                />
              </div>

              {/* User Account Dropdown */}
              <UserAccountDropdown align="right" />
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex items-center justify-center text-[13.5px] font-bold text-[#0F172A] bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] dark:text-white dark:bg-transparent dark:border-white/20 px-4 py-2 rounded-[9px] transition-colors no-underline whitespace-nowrap"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-1.5 px-4.5 py-2 rounded-[9px] bg-[#8064D8] hover:bg-[#6C4EC7] active:scale-[0.98] text-white font-bold text-[13.5px] transition-all shadow-[0_6px_18px_rgba(128,100,216,0.28)] no-underline whitespace-nowrap"
              >
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* ── Mobile Hamburger Toggle (Viewport < 1280px) ── */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((p) => !p)}
            className="xl:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-[#0F172A] hover:bg-[#F1F5F9] dark:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle mobile navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>
      </header>

      {/* ── Mobile Navigation Drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-[999] bg-white dark:bg-[#09090B] flex flex-col justify-between p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] overflow-y-auto xl:hidden shadow-2xl"
          >
            <div className="space-y-1.5">
              {activePillars.map((pillar) => {
                const hasSub = Boolean(!isUserAuthenticated && pillar.config);
                const isExpanded = mobileExpandedPillar === pillar.id;

                if (!hasSub) {
                  return (
                    <Link
                      key={pillar.id}
                      href={pillar.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] font-semibold text-[#0F172A] dark:text-white hover:bg-[#F8FAFC] dark:hover:bg-ink-900 no-underline min-h-[46px] transition-colors"
                    >
                      <span>{pillar.label}</span>
                      <ArrowRight className="w-4 h-4 text-[#64748B]" />
                    </Link>
                  );
                }

                return (
                  <div key={pillar.id} className="border-b border-[#E2E8F0] dark:border-border-dark pb-2">
                    <div className="flex items-center justify-between min-h-[46px] px-3.5">
                      <Link
                        href={pillar.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-[15px] font-semibold text-[#0F172A] dark:text-white hover:text-[#2563EB] no-underline py-2 flex-1"
                      >
                        {pillar.label}
                      </Link>

                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpandedPillar(isExpanded ? null : pillar.id)
                        }
                        className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#475569] hover:text-[#0F172A] rounded-xl hover:bg-[#F1F5F9] cursor-pointer"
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
                      <div className="p-2 space-y-1 bg-[#F8FAFC] dark:bg-ink-900 border border-[#E2E8F0] dark:border-border-dark rounded-xl mt-1">
                        {pillar.config.categories.flatMap((c) => c.items).map((subItem) => {
                          const SubIcon = subItem.icon;
                          return (
                            <Link
                              key={subItem.id}
                              href={subItem.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#0F172A] dark:text-white hover:bg-white hover:text-[#2563EB] no-underline min-h-[44px] transition-colors"
                            >
                              {SubIcon && <SubIcon className="w-4 h-4 text-[#2563EB] shrink-0" />}
                              <span className="font-semibold">{subItem.label}</span>
                              {subItem.badge && (
                                <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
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
            <div className="pt-5 border-t border-[#E2E8F0] dark:border-border-dark flex flex-col gap-3">
              {!isUserAuthenticated ? (
                <>
                  <Link
                    href="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-[10px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white font-bold text-sm min-h-[48px] shadow-[0_6px_18px_rgba(128,100,216,0.28)] no-underline transition-colors"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center py-3 rounded-[10px] border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-sm font-bold text-[#0F172A] dark:text-white min-h-[46px] no-underline transition-colors"
                  >
                    Log in
                  </Link>
                </>
              ) : (
                <div className="space-y-2.5">
                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-ink-900 border border-[#E2E8F0]">
                    <p className="text-xs font-bold text-[#0F172A] dark:text-white truncate">
                      {userDisplayName || "Candidate"}
                    </p>
                    <p className="text-[11px] text-[#64748B] truncate font-mono">
                      {userEmail}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[44px] flex items-center justify-center p-2.5 rounded-xl bg-[#0F172A] text-white font-bold text-center no-underline hover:bg-[#1E293B]"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[44px] flex items-center justify-center p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-semibold text-center no-underline hover:bg-[#F1F5F9]"
                    >
                      Profile
                    </Link>
                    <Link
                      href="/dashboard/saved"
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[44px] flex items-center justify-center p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-semibold text-center no-underline hover:bg-[#F1F5F9]"
                    >
                      Saved Items
                    </Link>
                    <Link
                      href="/dashboard/progress"
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[44px] flex items-center justify-center p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-semibold text-center no-underline hover:bg-[#F1F5F9]"
                    >
                      My Progress
                    </Link>
                    <Link
                      href="/resume"
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[44px] flex items-center justify-center p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-semibold text-center no-underline hover:bg-[#F1F5F9]"
                    >
                      My Resumes
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setIsDrawerOpen(true);
                      }}
                      className="min-h-[44px] p-2.5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-bold text-center flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Notifications</span>
                      {unreadCount > 0 && (
                        <span className="px-1.5 py-0.2 rounded-full bg-[#2563EB] text-white text-[10px] font-bold">
                          {unreadCount}
                        </span>
                      )}
                    </button>
                    <Link
                      href="/settings"
                      onClick={() => setMobileMenuOpen(false)}
                      className="col-span-2 min-h-[44px] flex items-center justify-center p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-semibold text-center no-underline hover:bg-[#F1F5F9]"
                    >
                      Settings
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      setMobileMenuOpen(false);
                      await signOut?.();
                      window.location.href = "/";
                    }}
                    className="w-full min-h-[44px] py-2.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 text-center cursor-pointer border border-rose-200 mt-1"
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

      {/* Mobile Notification Center Drawer */}
      <NotificationCenterDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      {/* Contextual Push Notification Permission Modal */}
      <NotificationPermissionModal />
    </>
  );
}

export default MarketingNavbar;
