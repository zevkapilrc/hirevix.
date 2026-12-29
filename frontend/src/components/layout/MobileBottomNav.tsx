"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Briefcase02Icon,
  Cancel01Icon,
  Compass01Icon,
  CreditCardIcon,
  File01Icon,
  GraduationScrollIcon,
  Home01Icon,
  Layout01Icon,
  Logout01Icon,
  Mic01Icon,
  MoreHorizontalIcon,
  Notification01Icon,
  Settings01Icon,
  ShieldEnergyIcon,
  SparklesIcon,
  Upload01Icon,
  User02Icon,
} from "@hugeicons/core-free-icons";
import { Crown } from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { paymentService, SubscriptionStatusResult } from "@/src/lib/services/paymentService";
import { AnimatedMenuSwitch } from "@/src/components/ui/AnimatedMenuSwitch";
import {
  getPrimaryNavigationItems,
  isNavigationItemActive,
  LockedNavigationItem,
} from "@/src/navigation/config/navigation";
import { PublicNavActions } from "@/src/navigation/components/PublicNavActions";
import { MobileUploadSheet } from "./MobileUploadSheet";

const NAV_SUBTITLES: Record<LockedNavigationItem["id"], string> = {
  home: "Workspace overview",
  resume: "28-pt ATS & Studio",
  career: "Twin & roadmap",
  jobs: "Direct company apply",
  interview: "Mock loop arena",
  templates: "ATS-safe layouts",
  learning: "Curated skill labs",
  pricing: "Plans & credits",
  about: "Mission & trust",
};

const NAV_ICON_TONES: Record<LockedNavigationItem["id"], string> = {
  home: "bg-[#EEE8FA] border-[#D9CEE6] text-[#6D44B8]",
  resume: "bg-[#F7F5F2] border-[#E6E1EC] text-[#28252D]",
  career: "bg-[#F7F5F2] border-[#E6E1EC] text-[#28252D]",
  jobs: "bg-[#F7F5F2] border-[#E6E1EC] text-[#28252D]",
  interview: "bg-[#F7F5F2] border-[#E6E1EC] text-[#28252D]",
  templates: "bg-[#F7F5F2] border-[#E6E1EC] text-[#28252D]",
  learning: "bg-[#F7F5F2] border-[#E6E1EC] text-[#28252D]",
  pricing: "bg-[#EEE8FA] border-[#D9CEE6] text-[#6D44B8]",
  about: "bg-[#F7F5F2] border-[#E6E1EC] text-[#28252D]",
};

type NavCategoryGroup = {
  id: string;
  title: string;
  itemIds: LockedNavigationItem["id"][];
};

const AUTH_NAV_CATEGORIES: NavCategoryGroup[] = [
  { id: "workspace", title: "Workspace & Documents", itemIds: ["home", "resume"] },
  { id: "growth", title: "Career, Jobs & Prep", itemIds: ["career", "jobs", "interview"] },
  { id: "studio", title: "Templates, Learning & Trust", itemIds: ["templates", "learning", "about"] },
];

const PUBLIC_NAV_CATEGORIES: NavCategoryGroup[] = [
  { id: "core", title: "Core Studio", itemIds: ["home", "resume", "templates"] },
  { id: "plans", title: "Plans & Company", itemIds: ["pricing", "about"] },
];

export function MobileBottomNav() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const { user, signOut } = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const unreadCount = useNotificationStore((s) => s.unreadCount || 0);

  const [moreSheetOpen, setMoreSheetOpen] = useState(false);
  const [subInfo, setSubInfo] = useState<SubscriptionStatusResult | null>(null);

  useEffect(() => {
    if (!user?.uid && !authStoreUser) {
      setSubInfo(null);
      return;
    }
    let mounted = true;
    paymentService
      .getSubscriptionStatus()
      .then((res) => {
        if (mounted) setSubInfo(res);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [moreSheetOpen, user?.uid, authStoreUser]);
  const [uploadSheetOpen, setUploadSheetOpen] = useState(false);
  const [latestScan, setLatestScan] = useState<{ score: number; role: string } | null>(null);
  const isAuthenticated = Boolean(user || authStoreUser);

  const currentUser = user || authStoreUser;
  const displayName =
    (user?.displayName || authStoreUser?.name || "").trim() || "Career Explorer";
  const email = (user?.email || authStoreUser?.email || "").trim();
  const photoURL =
    (user as { photoURL?: string | null } | null)?.photoURL ??
    (authStoreUser as { photoURL?: string | null; avatar?: string | null } | null)?.photoURL ??
    (authStoreUser as { avatar?: string | null } | null)?.avatar ??
    null;
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  useEffect(() => {
    if (!moreSheetOpen || typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("hirevix_analysis_latest");
      if (raw) {
        const parsed = JSON.parse(raw);
        const score = Math.round(parsed?.overallScore || parsed?.atsScore || 0);
        if (score > 0) {
          setLatestScan({
            score,
            role: (parsed?.detectedRole || parsed?.specialization || "Resume Verified") as string,
          });
        }
      }
    } catch {
      // Ignore storage parse error
    }
  }, [moreSheetOpen]);

  useEffect(() => {
    setMoreSheetOpen(false);
    setUploadSheetOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleToggleMore = () => {
      setUploadSheetOpen(false);
      setMoreSheetOpen((v) => !v);
    };
    window.addEventListener("hirevix-toggle-mobile-more", handleToggleMore);
    return () => window.removeEventListener("hirevix-toggle-mobile-more", handleToggleMore);
  }, []);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("hirevix-mobile-more-state", {
        detail: { open: moreSheetOpen },
      })
    );
  }, [moreSheetOpen]);

  useEffect(() => {
    if (moreSheetOpen || uploadSheetOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreSheetOpen(false);
        setUploadSheetOpen(false);
      }
    };
    if (moreSheetOpen || uploadSheetOpen) {
      window.addEventListener("keydown", handleEsc);
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [moreSheetOpen, uploadSheetOpen]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (moreSheetOpen || uploadSheetOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
  }, [moreSheetOpen, uploadSheetOpen]);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const isAuthRoute =
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/signup" ||
    pathname.startsWith("/forgot-password") ||
    pathname.startsWith("/reset-password") ||
    pathname.startsWith("/verify") ||
    pathname.startsWith("/onboarding") ||
    pathname.startsWith("/career-onboarding");

  if (isAuthRoute) {
    return null;
  }

  const isMockInterviewSession =
    pathname.startsWith("/interview/mock") ||
    pathname.startsWith("/interview/session") ||
    pathname.startsWith("/interview/room");

  if (isMockInterviewSession) {
    return null;
  }

  const isStudioWorkspace =
    pathname.startsWith("/resume/builder") ||
    pathname.startsWith("/cover-letter") ||
    pathname.startsWith("/templates/studio");

  if (isStudioWorkspace) {
    return null;
  }

  const isHomeActive =
    pathname === "/" || pathname === "/home" || pathname === "/dashboard";
  const isResumeActive = pathname.startsWith("/resume");
  const isTemplatesActive = pathname.startsWith("/templates");
  const isProfileActive =
    pathname.startsWith("/profile") || pathname.startsWith("/settings");

  const lockedNavItems = getPrimaryNavigationItems(isAuthenticated);
  const categoryGroups = isAuthenticated ? AUTH_NAV_CATEGORIES : PUBLIC_NAV_CATEGORIES;

  const getItemIcon = (id: LockedNavigationItem["id"]) => {
    switch (id) {
      case "home":
        return Home01Icon;
      case "resume":
        return File01Icon;
      case "career":
        return Compass01Icon;
      case "jobs":
        return Briefcase02Icon;
      case "interview":
        return Mic01Icon;
      case "templates":
        return Layout01Icon;
      case "learning":
        return GraduationScrollIcon;
      case "pricing":
        return CreditCardIcon;
      case "about":
        return ShieldEnergyIcon;
    }
  };

  return (
    <>
      {/* ── Premium Native-Style Bottom Dock (Home · Resume · Scan ATS · Templates · Profile) ── */}
      <div className="fixed bottom-0 left-0 right-0 z-[45] lg:hidden bg-white/95 backdrop-blur-xl border-t border-[#E6E1EC] shadow-[0_-10px_32px_rgba(20,18,24,0.1)] pt-1.5 pb-[calc(0.45rem+env(safe-area-inset-bottom,0px))] px-2.5">
        <nav
          className="grid grid-cols-5 items-end max-w-md mx-auto gap-1"
          role="navigation"
          aria-label="Mobile Bottom Dock"
        >
          {/* 1. Home */}
          <Link
            href="/"
            prefetch={true}
            aria-current={isHomeActive ? "page" : undefined}
            className={`relative type-nav min-h-[48px] flex flex-col items-center justify-center py-1 px-1 rounded-2xl font-medium transition-colors active:scale-95 no-underline ${
              isHomeActive
                ? "text-[#6D44B8]"
                : "text-[#575163] hover:text-[#28252D]"
            }`}
          >
            {isHomeActive && (
              <motion.span
                layoutId="mobile-dock-active-pill"
                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-2xl bg-[#EEE8FA] border border-[#D9CEE6] shadow-[0_2px_10px_-2px_rgba(109,68,184,0.22)] -z-10"
              />
            )}
            {isHomeActive && (
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-[#6D44B8] shadow-[0_0_8px_rgba(109,68,184,0.55)]" />
            )}
            <HugeiconsIcon icon={Home01Icon} size={19} strokeWidth={isHomeActive ? 2.2 : 1.75} />
            <span className={`text-[10px] tracking-tight mt-1 leading-none ${isHomeActive ? "font-semibold" : "font-medium"}`}>Home</span>
          </Link>

          {/* 2. Resume */}
          <Link
            href="/resume"
            prefetch={true}
            aria-current={isResumeActive ? "page" : undefined}
            className={`relative type-nav min-h-[48px] flex flex-col items-center justify-center py-1 px-1 rounded-2xl font-medium transition-colors active:scale-95 no-underline ${
              isResumeActive
                ? "text-[#6D44B8]"
                : "text-[#575163] hover:text-[#28252D]"
            }`}
          >
            {isResumeActive && (
              <motion.span
                layoutId="mobile-dock-active-pill"
                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-2xl bg-[#EEE8FA] border border-[#D9CEE6] shadow-[0_2px_10px_-2px_rgba(109,68,184,0.22)] -z-10"
              />
            )}
            {isResumeActive && (
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-[#6D44B8] shadow-[0_0_8px_rgba(109,68,184,0.55)]" />
            )}
            <HugeiconsIcon icon={File01Icon} size={19} strokeWidth={isResumeActive ? 2.2 : 1.75} />
            <span className={`text-[10px] tracking-tight mt-1 leading-none ${isResumeActive ? "font-semibold" : "font-medium"}`}>Resume</span>
          </Link>

          {/* 3. Center Scan / Upload Action (Continuously Animated) */}
          <button
            type="button"
            onClick={() => {
              setMoreSheetOpen(false);
              setUploadSheetOpen(true);
            }}
            data-testid="mobile-dock-upload-btn"
            aria-label="Upload resume for ATS analysis"
            aria-expanded={uploadSheetOpen}
            className="type-button min-h-[48px] w-full flex flex-col items-center justify-end pb-1 cursor-pointer group border-none bg-transparent font-semibold"
          >
            <span className="relative -mt-6 flex items-center justify-center">
              {/* Soft breathing pulse halo */}
              {!reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl bg-[#6D44B8]/40"
                  animate={{ scale: [1, 1.24, 1], opacity: [0.65, 0, 0.65] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
              <motion.span
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -2.5, 0], scale: [1, 1.04, 1] }
                }
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8561C9] via-[#6D44B8] to-[#4A2B8A] text-white shadow-[0_10px_24px_rgba(109,68,184,0.42)] ring-4 ring-white border border-[#9B7BD8]/50 flex items-center justify-center transition-transform group-active:scale-95"
              >
                <motion.span
                  animate={reduceMotion ? undefined : { y: [0, -1.5, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  className="flex items-center justify-center"
                >
                  <HugeiconsIcon icon={Upload01Icon} size={20} strokeWidth={2.1} />
                </motion.span>
              </motion.span>
            </span>
            <span className="text-[10px] font-semibold tracking-tight text-[#6D44B8] mt-1 leading-none">
              Scan ATS
            </span>
          </button>

          {/* 4. Templates */}
          <Link
            href="/templates"
            prefetch={true}
            aria-current={isTemplatesActive ? "page" : undefined}
            className={`relative type-nav min-h-[48px] flex flex-col items-center justify-center py-1 px-1 rounded-2xl font-medium transition-colors active:scale-95 no-underline ${
              isTemplatesActive
                ? "text-[#6D44B8]"
                : "text-[#575163] hover:text-[#28252D]"
            }`}
          >
            {isTemplatesActive && (
              <motion.span
                layoutId="mobile-dock-active-pill"
                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-2xl bg-[#EEE8FA] border border-[#D9CEE6] shadow-[0_2px_10px_-2px_rgba(109,68,184,0.22)] -z-10"
              />
            )}
            {isTemplatesActive && (
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-[#6D44B8] shadow-[0_0_8px_rgba(109,68,184,0.55)]" />
            )}
            <HugeiconsIcon icon={Layout01Icon} size={19} strokeWidth={isTemplatesActive ? 2.2 : 1.75} />
            <span className={`text-[10px] tracking-tight mt-1 leading-none ${isTemplatesActive ? "font-semibold" : "font-medium"}`}>Templates</span>
          </Link>

          {/* 5. Profile Button (Replaces More in Bottom Dock) */}
          <Link
            href={isAuthenticated ? "/profile" : "/login"}
            prefetch={true}
            data-testid="mobile-dock-profile-btn"
            aria-current={isProfileActive ? "page" : undefined}
            aria-label={isAuthenticated ? "Open your profile" : "Sign in to your profile"}
            className={`relative type-nav min-h-[48px] flex flex-col items-center justify-center py-1 px-1 rounded-2xl font-medium transition-colors active:scale-95 no-underline ${
              isProfileActive
                ? "text-[#6D44B8]"
                : "text-[#575163] hover:text-[#28252D]"
            }`}
          >
            {isProfileActive && (
              <motion.span
                layoutId="mobile-dock-active-pill"
                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-2xl bg-[#EEE8FA] border border-[#D9CEE6] shadow-[0_2px_10px_-2px_rgba(109,68,184,0.22)] -z-10"
              />
            )}
            {isProfileActive && (
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-[#6D44B8] shadow-[0_0_8px_rgba(109,68,184,0.55)]" />
            )}
            <div className="relative">
              {isAuthenticated && photoURL ? (
                <img
                  src={photoURL}
                  alt={displayName}
                  className={`w-5 h-5 rounded-full object-cover ${isProfileActive ? "ring-2 ring-[#6D44B8]" : "ring-1 ring-[#6D44B8]/35"}`}
                />
              ) : (
                <HugeiconsIcon icon={User02Icon} size={19} strokeWidth={isProfileActive ? 2.2 : 1.75} />
              )}
              {isAuthenticated && unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#6D44B8] ring-2 ring-white" />
              )}
            </div>
            <span className={`text-[10px] tracking-tight mt-1 leading-none ${isProfileActive ? "font-semibold" : "font-medium"}`}>Profile</span>
          </Link>
        </nav>
      </div>

      <MobileUploadSheet
        isOpen={uploadSheetOpen}
        onClose={() => setUploadSheetOpen(false)}
      />

      {/* ── Hirevix Command Hub Sheet ── */}
      <AnimatePresence>
        {moreSheetOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Hirevix Command Hub"
            data-testid="mobile-more-sheet"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, transition: { duration: 0.14 } }}
            transition={{ duration: 0.16 }}
            className="lg:hidden fixed inset-0 z-[1000] bg-[#141218]/55 backdrop-blur-sm flex flex-col justify-end overscroll-contain touch-none"
            onClick={() => setMoreSheetOpen(false)}
          >
            <motion.div
              initial={reduceMotion ? { y: 0 } : { y: "100%" }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { y: 0 } : { y: "100%", transition: { duration: 0.14, ease: "easeIn" } }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 390, damping: 36, mass: 0.9 }
              }
              className="bg-[#F7F5F2] rounded-t-[28px] border-t border-[#E6E1EC] max-h-[88dvh] flex flex-col overflow-hidden overscroll-contain touch-auto shadow-[0_-20px_56px_rgba(20,18,24,0.28)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Fixed Pinned Header (stands completely still on scroll) */}
              <div className="shrink-0 bg-[#F7F5F2] px-4 pt-2.5 pb-3 border-b border-[#E6E1EC]">
                {/* Drag Indicator */}
                <div className="w-10 h-1 bg-[#CFC7DC] rounded-full mx-auto mb-3" />

                {/* Top Header Row: Title + Logout + Close (X) */}
                <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-gradient-to-br from-[#F5C542] via-[#D4A017] to-[#A16207] text-[#28252D] shadow-[0_2px_10px_rgba(212,160,23,0.45)] shrink-0">
                    <HugeiconsIcon icon={Layout01Icon} size={13} strokeWidth={2.2} />
                  </span>
                  <span className="type-tech-label text-[11px] uppercase tracking-[0.11em] font-medium truncate bg-gradient-to-r from-[#B8860B] via-[#D4A017] to-[#9A6B06] bg-clip-text text-transparent">
                    {isAuthenticated ? "Hirevix Command Hub" : "Hirevix Career OS"}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {isAuthenticated && currentUser && (
                    <button
                      type="button"
                      onClick={async () => {
                        setMoreSheetOpen(false);
                        try {
                          await signOut?.();
                        } finally {
                          clearAuth();
                        }
                        router.push("/");
                      }}
                      className="type-button h-8 px-2.5 rounded-full text-[11px] font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] active:scale-[0.96] flex items-center gap-1 cursor-pointer transition-all shadow-xs"
                      aria-label="Log out"
                    >
                      <HugeiconsIcon icon={Logout01Icon} size={13} strokeWidth={2} />
                      <span>Logout</span>
                    </button>
                  )}
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-[#E6E1EC] hover:border-[#9941fc]/45 transition-colors shadow-2xs">
                    <AnimatedMenuSwitch
                      checked={moreSheetOpen}
                      compact
                      onChange={() => setMoreSheetOpen(false)}
                      ariaLabel="Close navigation menu"
                    />
                  </div>
                </div>
              </div>
              </div>

              {/* Independently Scrollable Body */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-4 pt-3.5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))]">

              {/* Executive Identity / Guest Hero Banner (Matches Home Hero Porcelain + Checker Style) */}
              {isAuthenticated ? (
                <Link
                  href="/profile"
                  data-testid="mobile-auth-profile-card"
                  onClick={() => setMoreSheetOpen(false)}
                  className="group relative overflow-hidden mb-4 p-4 rounded-2xl bg-[#1E1136] border border-[#8561C9]/45 text-white shadow-[0_14px_34px_-10px_rgba(40,37,45,0.45)] flex items-center justify-between gap-3 no-underline transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  {/* Exact Desktop Profile Card Architectural Pattern (Royal Purple Gradient + Hairlines + Dot-Matrix + Arcs + Subtle Gold Glow) */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="100%"
                    height="100%"
                    preserveAspectRatio="xMidYMid slice"
                    viewBox="0 0 360 120"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="hx-hub-pcard-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1E1136" />
                        <stop offset="50%" stopColor="#4A2B8A" />
                        <stop offset="100%" stopColor="#6D44B8" />
                      </linearGradient>
                      <radialGradient id="hx-hub-pcard-glow1" cx="85%" cy="18%" r="55%">
                        <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#6D44B8" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient id="hx-hub-pcard-glow2" cx="14%" cy="92%" r="48%">
                        <stop offset="0%" stopColor="#F5C542" stopOpacity="0.24" />
                        <stop offset="100%" stopColor="#1E1136" stopOpacity="0" />
                      </radialGradient>
                      <pattern id="hx-hub-pcard-dots" width="16" height="16" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1" fill="#FFFFFF" fillOpacity="0.16" />
                      </pattern>
                      <pattern id="hx-hub-pcard-lines" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                        <line x1="0" y1="0" x2="0" y2="40" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="360" height="120" fill="url(#hx-hub-pcard-grad)" />
                    <rect width="360" height="120" fill="url(#hx-hub-pcard-glow1)" />
                    <rect width="360" height="120" fill="url(#hx-hub-pcard-glow2)" />
                    <rect width="360" height="120" fill="url(#hx-hub-pcard-lines)" />
                    <rect width="360" height="120" fill="url(#hx-hub-pcard-dots)" />
                    <g fill="none" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1">
                      <circle cx="310" cy="22" r="44" />
                      <circle cx="310" cy="22" r="76" strokeOpacity="0.07" />
                      <circle cx="36" cy="112" r="52" strokeOpacity="0.08" />
                    </g>
                  </svg>

                  <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                    <div className="relative shrink-0">
                      {photoURL ? (
                        <img
                          src={photoURL}
                          alt={displayName}
                          className={`w-12 h-12 rounded-full object-cover shadow-md shrink-0 ${
                            subInfo?.is_pro
                              ? "ring-2 ring-[#F5C542] shadow-[0_0_14px_rgba(245,197,66,0.5)]"
                              : "ring-2 ring-white/40"
                          }`}
                        />
                      ) : (
                        <div
                          className={`w-12 h-12 rounded-full bg-white/15 border text-white font-semibold text-base flex items-center justify-center shrink-0 ${
                            subInfo?.is_pro
                              ? "border-[#F5C542] ring-2 ring-[#F5C542]/50 shadow-[0_0_14px_rgba(245,197,66,0.45)]"
                              : "border-white/30"
                          }`}
                        >
                          {initials || "U"}
                        </div>
                      )}
                      {subInfo?.is_pro && (
                        <span
                          title="Pro Member"
                          data-testid="hub-avatar-pro-badge"
                          className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-[#F9D45B] via-[#D4A017] to-[#9A6B06] text-[#1E1136] ring-2 ring-[#1E1136] flex items-center justify-center shadow-md"
                        >
                          <Crown className="w-2.5 h-2.5 fill-current" />
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="type-section-heading text-[15px] font-semibold text-white truncate">
                          {displayName}
                        </span>
                        {latestScan && (
                          <span className="type-tech-label px-1.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[10px] text-[#FEF8D4] shrink-0">
                            ATS {latestScan.score}%
                          </span>
                        )}
                      </div>
                      <p className="type-body text-[11.5px] text-white/80 m-0 truncate mt-0.5">
                        {email || "Open Master Profile & settings"}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#F9D45B] tracking-wide">
                          <HugeiconsIcon icon={ShieldEnergyIcon} size={11} />
                          Verified Account
                        </span>
                        {subInfo?.is_pro && (
                          <span
                            data-testid="hub-pro-pill"
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#F9D45B] via-[#D4A017] to-[#A16207] text-[#1E1136] text-[9.5px] font-bold tracking-wider uppercase shadow-[0_2px_8px_rgba(245,197,66,0.4)]"
                          >
                            <Crown className="w-2.5 h-2.5 fill-current" />
                            PRO
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="relative z-10 w-8 h-8 rounded-full bg-white/12 border border-white/25 group-hover:bg-white group-hover:border-white flex items-center justify-center shrink-0 transition-colors">
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={15}
                      className="text-white group-hover:text-[#6D44B8] transition-colors"
                    />
                  </div>
                </Link>
              ) : (
                <div className="mb-4 p-4 rounded-2xl bg-white border border-[#E6E1EC] shadow-[0_4px_16px_rgba(20,31,25,0.04)] space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="type-section-heading text-base font-semibold text-[#28252D] m-0">
                        Build your verified career stack
                      </h3>
                      <p className="type-body text-xs text-[#7E778B] m-0 mt-0.5">
                        28-point deterministic ATS audit, resume studio & AI career tools.
                      </p>
                    </div>
                    {latestScan && (
                      <span className="type-tech-label px-2 py-0.5 rounded-full bg-[#E3F4EC] border border-[#B8DFCD] text-[#5F4A8B] text-[10px] shrink-0">
                        ATS {latestScan.score}%
                      </span>
                    )}
                  </div>
                  <PublicNavActions
                    layout="stacked"
                    onActionClick={() => setMoreSheetOpen(false)}
                  />
                </div>
              )}

              {/* Categorized Primary Navigation */}
              <nav
                aria-label="Mobile Sheet Navigation"
                data-testid="mobile-more-nav-list"
                className="space-y-4 mb-4"
              >
                {categoryGroups.map((group) => {
                  const groupItems = group.itemIds
                    .map((id) => lockedNavItems.find((item) => item.id === id))
                    .filter((item): item is LockedNavigationItem => Boolean(item));
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group.id} className="space-y-2">
                      <div className="flex items-center justify-between px-0.5">
                        <span className="type-tech-label text-[10px] uppercase tracking-[0.12em] text-[#7E778B]">
                          {group.title}
                        </span>
                        <span className="type-tech-label text-[10px] text-[#7D9186]">
                          {groupItems.length}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        {groupItems.map((item) => {
                          const active = isNavigationItemActive(item, pathname);
                          const icon = getItemIcon(item.id);
                          const iconTone = NAV_ICON_TONES[item.id];
                          return (
                            <Link
                              key={item.id}
                              href={item.href}
                              data-testid={`mobile-more-link-${item.id}`}
                              onClick={() => setMoreSheetOpen(false)}
                              aria-current={active ? "page" : undefined}
                              className={`group relative overflow-hidden flex items-center gap-2.5 p-2.5 rounded-2xl border no-underline transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${
                                active
                                  ? "bg-gradient-to-br from-[#EEE8FA] via-[#F7F3FC] to-white border-[#6D44B8] shadow-[0_8px_20px_-8px_rgba(109,68,184,0.35)] ring-1 ring-[#6D44B8]/20"
                                  : "bg-white border-[#E6E1EC] hover:border-[#6D44B8]/45 hover:bg-[#FAF8FC] hover:shadow-[0_10px_22px_-10px_rgba(109,68,184,0.22)] shadow-[0_1px_2px_rgba(20,18,24,0.03)]"
                              }`}
                            >
                              {active && (
                                <span
                                  aria-hidden="true"
                                  className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#6D44B8]"
                                />
                              )}
                              <span
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-200 group-hover:scale-105 ${
                                  active
                                    ? "bg-[#6D44B8] border-[#6D44B8] text-white shadow-[0_4px_12px_-2px_rgba(109,68,184,0.45)]"
                                    : `${iconTone} group-hover:bg-[#EEE8FA] group-hover:border-[#D9CEE6] group-hover:text-[#6D44B8]`
                                }`}
                              >
                                <HugeiconsIcon icon={icon} size={17} strokeWidth={active ? 2.1 : 1.85} />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1">
                                  <span
                                    className={`type-nav text-[12.5px] truncate transition-colors ${
                                      active
                                        ? "text-[#6D44B8] font-semibold"
                                        : "text-[#28252D] font-medium group-hover:text-[#6D44B8]"
                                    }`}
                                  >
                                    {item.label}
                                  </span>
                                  {active ? (
                                    <span className="px-1.5 py-0.5 rounded-full bg-[#E6F4EE] border border-[#047857]/30 text-[#047857] text-[9px] font-semibold leading-none tracking-wide shrink-0">
                                      Active
                                    </span>
                                  ) : (
                                    <HugeiconsIcon
                                      icon={ArrowRight01Icon}
                                      size={12}
                                      className="text-[#AEA7BA] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#6D44B8] transition-all duration-200 shrink-0"
                                    />
                                  )}
                                </div>
                                <span className="type-body block text-[10px] text-[#7E778B] truncate">
                                  {NAV_SUBTITLES[item.id]}
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </nav>

              {/* Authenticated Quick Controls (Separate Profile button removed; Logout moved to top) */}
              {isAuthenticated && currentUser && (
                <div className="pt-3 border-t border-[#E6E1EC]">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/notifications"
                      data-testid="mobile-nav-notifications-btn"
                      onClick={() => setMoreSheetOpen(false)}
                      className="type-button h-10 rounded-xl bg-white border border-[#E6E1EC] text-[#28252D] text-xs font-semibold flex items-center justify-center gap-1.5 no-underline relative hover:border-[#6D44B8]/40 transition-colors"
                    >
                      <HugeiconsIcon icon={Notification01Icon} size={14} className="text-[#6D44B8]" />
                      <span>Alerts</span>
                      {unreadCount > 0 && (
                        <span className="px-1.5 py-0.2 rounded-full bg-[#6D44B8] text-white text-[9px] leading-tight">
                          {unreadCount > 9 ? "9+" : unreadCount}
                        </span>
                      )}
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setMoreSheetOpen(false)}
                      className="type-button h-10 rounded-xl bg-white border border-[#E6E1EC] text-[#28252D] text-xs font-semibold flex items-center justify-center gap-1.5 no-underline hover:border-[#6D44B8]/40 transition-colors"
                    >
                      <HugeiconsIcon icon={Settings01Icon} size={14} className="text-[#6D44B8]" />
                      <span>Settings</span>
                    </Link>
                  </div>
                </div>
              )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default MobileBottomNav;
