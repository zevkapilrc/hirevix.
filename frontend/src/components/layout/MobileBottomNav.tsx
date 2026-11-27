"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  Compass,
  FileText,
  Briefcase,
  MoreHorizontal,
  Mic,
  GraduationCap,
  LayoutTemplate,
  Sparkles,
  User,
  TrendingUp,
  Bookmark,
  CreditCard,
  Bell,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { useNavigationContext } from "@/src/navigation/useNavigationContext";

export function MobileBottomNav() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { mode } = useNavigationContext();
  const { user, signOut } = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const unreadCount = useNotificationStore((s) => s.unreadCount || 0);

  const [moreSheetOpen, setMoreSheetOpen] = useState(false);
  const isAuthenticated = Boolean(user || authStoreUser);

  // Close sheet on route change
  useEffect(() => {
    setMoreSheetOpen(false);
  }, [pathname]);

  // Prevent background scroll when bottom sheet is open
  useEffect(() => {
    if (moreSheetOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [moreSheetOpen]);

  // ── STRICT SUPPRESSION RULES ──
  // 1. Never show on admin routes
  if (pathname.startsWith("/admin")) {
    return null;
  }

  // 2. Never show on enterprise routes
  if (pathname.startsWith("/enterprise")) {
    return null;
  }

  // 3. Never show on authentication pages
  const isAuthRoute =
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/signup" ||
    pathname.startsWith("/forgot-password") ||
    pathname.startsWith("/reset-password") ||
    pathname.startsWith("/verify") ||
    pathname.startsWith("/career-onboarding");

  if (isAuthRoute) {
    return null;
  }

  // 4. Never show during active mock interview sessions (preserve full-screen webcam/audio UX)
  const isMockInterviewSession =
    pathname.startsWith("/interview/mock") ||
    pathname.startsWith("/interview/session") ||
    pathname.startsWith("/interview/room");

  if (isMockInterviewSession) {
    return null;
  }

  // 4b. Never show on full-screen Hyrevix Studio workspaces (which have dedicated studio navigation)
  const isStudioWorkspace =
    pathname.startsWith("/resume/builder") ||
    pathname.startsWith("/cover-letter") ||
    pathname.startsWith("/templates/studio");

  if (isStudioWorkspace) {
    return null;
  }

  // 5. If unauthenticated and on marketing landing pages, hide bottom nav
  if (!isAuthenticated && mode !== "product") {
    return null;
  }

  // Active item matchers
  const isHomeActive = pathname === "/dashboard" || pathname === "/home";
  const isCareerActive =
    pathname.startsWith("/career") ||
    pathname.startsWith("/skill-");
  const isResumeActive =
    pathname.startsWith("/resume") ||
    pathname.startsWith("/ats-") ||
    pathname.startsWith("/document-");
  const isJobsActive =
    pathname.startsWith("/jobs") ||
    pathname.startsWith("/job-") ||
    pathname.startsWith("/application-") ||
    pathname.startsWith("/saved-jobs");

  const isMoreActive =
    moreSheetOpen ||
    pathname.startsWith("/interview") ||
    pathname.startsWith("/learning") ||
    pathname.startsWith("/templates") ||
    pathname.startsWith("/tools") ||
    pathname.startsWith("/settings") ||
    pathname.startsWith("/profile");

  const mainTabs = [
    {
      id: "home",
      label: "Home",
      href: "/dashboard",
      icon: Home,
      isActive: isHomeActive,
    },
    {
      id: "career",
      label: "Career",
      href: "/career",
      icon: Compass,
      isActive: isCareerActive,
    },
    {
      id: "resume",
      label: "Resume",
      href: "/resume",
      icon: FileText,
      isActive: isResumeActive,
    },
    {
      id: "jobs",
      label: "Jobs",
      href: "/jobs",
      icon: Briefcase,
      isActive: isJobsActive,
    },
  ];

  return (
    <>
      {/* ── Persistent Floating Mobile Bottom Bar ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 dark:bg-[#110D2E]/95 backdrop-blur-xl border-t border-[#EBE5FF] dark:border-white/10 shadow-[0_-4px_24px_rgba(23,20,63,0.07)] pt-1 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] px-2 transition-all duration-200"
      >
        <nav
          className="flex items-center justify-around max-w-md mx-auto"
          role="navigation"
          aria-label="Mobile Bottom Navigation"
        >
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const active = tab.isActive;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                prefetch={true}
                aria-current={active ? "page" : undefined}
                className={`flex-1 min-h-[48px] flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all active:scale-95 no-underline ${
                  active
                    ? "text-[#6941F5] dark:text-[#A78BFA] font-bold"
                    : "text-ink-600 dark:text-ink-300 hover:text-ink-950 dark:hover:text-white font-medium"
                }`}
              >
                <div className="relative">
                  <Icon
                    size={20}
                    className={`transition-colors ${
                      active
                        ? "text-[#6941F5] dark:text-[#A78BFA] stroke-[2.3]"
                        : "text-ink-500 dark:text-ink-400 stroke-[1.8]"
                    }`}
                  />
                  {active && (
                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-[#6941F5] dark:bg-[#A78BFA] ring-2 ring-white dark:ring-[#110D2E]" />
                  )}
                </div>
                <span className="text-[10.5px] tracking-tight mt-1 leading-none">
                  {tab.label}
                </span>
              </Link>
            );
          })}

          {/* 5th Pillar: More Bottom Sheet Trigger */}
          <button
            type="button"
            onClick={() => setMoreSheetOpen(!moreSheetOpen)}
            aria-expanded={moreSheetOpen}
            aria-haspopup="dialog"
            aria-label="Open secondary navigation and account menu"
            className={`flex-1 min-h-[48px] flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all active:scale-95 cursor-pointer ${
              isMoreActive
                ? "text-[#6941F5] dark:text-[#A78BFA] font-bold"
                : "text-ink-600 dark:text-ink-300 hover:text-ink-950 dark:hover:text-white font-medium"
            }`}
          >
            <div className="relative">
              <MoreHorizontal
                size={20}
                className={`transition-colors ${
                  isMoreActive
                    ? "text-[#6941F5] dark:text-[#A78BFA] stroke-[2.3]"
                    : "text-ink-500 dark:text-ink-400 stroke-[1.8]"
                }`}
              />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-[#110D2E]" />
              )}
            </div>
            <span className="text-[10.5px] tracking-tight mt-1 leading-none">
              More
            </span>
          </button>
        </nav>
      </div>

      {/* ── Native Slide-Up "More" Bottom Sheet ── */}
      {moreSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All Navigation Modules and Tools"
          className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-150"
          onClick={() => setMoreSheetOpen(false)}
        >
          <div
            className="bg-white dark:bg-[#16123D] rounded-t-3xl border-t border-[#EBE5FF] dark:border-white/10 p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] max-h-[85vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sheet Handle */}
            <div className="w-12 h-1.5 bg-ink-200 dark:bg-white/20 rounded-full mx-auto mb-4" />

            {/* Sheet Header */}
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#EBE5FF] dark:border-white/10">
              <div>
                <h3 className="text-sm font-bold text-ink-950 dark:text-white">
                  More Destinations & Tools
                </h3>
                <p className="text-[11px] text-ink-500 dark:text-ink-400">
                  Quick access across your career workspace
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMoreSheetOpen(false)}
                className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-lavender-50 dark:hover:bg-white/5 text-ink-500 dark:text-ink-400 cursor-pointer"
                aria-label="Close destinations menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Grid of 10 Secondary Modules */}
            <div className="grid grid-cols-2 gap-2.5 pb-5">
              {/* Interview */}
              <Link
                href="/interview"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 text-xs font-semibold text-ink-950 dark:text-white hover:bg-rose-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0">
                  <Mic size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Interview</span>
                  <span className="text-[10px] text-ink-500 dark:text-ink-400 font-normal">AI Mock & Prep</span>
                </div>
              </Link>

              {/* Learning */}
              <Link
                href="/learning"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 text-xs font-semibold text-ink-950 dark:text-white hover:bg-amber-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Learning Hub</span>
                  <span className="text-[10px] text-ink-500 dark:text-ink-400 font-normal">Skills & Courses</span>
                </div>
              </Link>

              {/* Templates */}
              <Link
                href="/templates"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-violet-50/60 dark:bg-violet-950/20 border border-violet-100 dark:border-violet-900/30 text-xs font-semibold text-ink-950 dark:text-white hover:bg-violet-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#6941F5] text-white flex items-center justify-center shrink-0">
                  <LayoutTemplate size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Templates</span>
                  <span className="text-[10px] text-ink-500 dark:text-ink-400 font-normal">Resume Designs</span>
                </div>
              </Link>

              {/* Tools */}
              <Link
                href="/tools"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/30 text-xs font-semibold text-ink-950 dark:text-white hover:bg-sky-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0">
                  <Sparkles size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Career Tools</span>
                  <span className="text-[10px] text-ink-500 dark:text-ink-400 font-normal">ATS & Analyzers</span>
                </div>
              </Link>

              {/* Profile */}
              <Link
                href="/profile"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8F7FC] dark:bg-white/5 border border-[#EBE5FF] dark:border-white/10 text-xs font-semibold text-ink-950 dark:text-white hover:bg-lavender-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center shrink-0">
                  <User size={16} />
                </div>
                <div>
                  <span className="block leading-tight">My Profile</span>
                  <span className="text-[10px] text-ink-500 dark:text-ink-400 font-normal">Account & Bio</span>
                </div>
              </Link>

              {/* Progress */}
              <Link
                href="/dashboard"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8F7FC] dark:bg-white/5 border border-[#EBE5FF] dark:border-white/10 text-xs font-semibold text-ink-950 dark:text-white hover:bg-lavender-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <span className="block leading-tight">My Progress</span>
                  <span className="text-[10px] text-ink-500 dark:text-ink-400 font-normal">Goal Velocity</span>
                </div>
              </Link>

              {/* Saved Items */}
              <Link
                href="/saved-jobs"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8F7FC] dark:bg-white/5 border border-[#EBE5FF] dark:border-white/10 text-xs font-semibold text-ink-950 dark:text-white hover:bg-lavender-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-teal-500 text-white flex items-center justify-center shrink-0">
                  <Bookmark size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Saved Items</span>
                  <span className="text-[10px] text-ink-500 dark:text-ink-400 font-normal">Jobs & Roles</span>
                </div>
              </Link>

              {/* Plans & Billing */}
              <Link
                href="/pricing"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8F7FC] dark:bg-white/5 border border-[#EBE5FF] dark:border-white/10 text-xs font-semibold text-ink-950 dark:text-white hover:bg-lavender-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
                  <CreditCard size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Plans & Billing</span>
                  <span className="text-[10px] text-ink-500 dark:text-ink-400 font-normal">Upgrade & Invoices</span>
                </div>
              </Link>

              {/* Notifications */}
              <Link
                href="/notifications"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8F7FC] dark:bg-white/5 border border-[#EBE5FF] dark:border-white/10 text-xs font-semibold text-ink-950 dark:text-white hover:bg-lavender-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-slate-600 text-white flex items-center justify-center shrink-0 relative">
                  <Bell size={16} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 border border-white" />
                  )}
                </div>
                <div>
                  <span className="block leading-tight">Notifications</span>
                  <span className="text-[10px] text-ink-500 dark:text-ink-400 font-normal">
                    {unreadCount > 0 ? `${unreadCount} unread alerts` : "Alerts & updates"}
                  </span>
                </div>
              </Link>

              {/* Settings */}
              <Link
                href="/settings"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8F7FC] dark:bg-white/5 border border-[#EBE5FF] dark:border-white/10 text-xs font-semibold text-ink-950 dark:text-white hover:bg-lavender-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-zinc-600 text-white flex items-center justify-center shrink-0">
                  <Settings size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Settings</span>
                  <span className="text-[10px] text-ink-500 dark:text-ink-400 font-normal">Preferences & App</span>
                </div>
              </Link>
            </div>

            {/* Sign Out CTA Button */}
            <div className="pt-2 border-t border-[#EBE5FF] dark:border-white/10">
              <button
                type="button"
                onClick={async () => {
                  setMoreSheetOpen(false);
                  await signOut?.();
                  router.push("/login");
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-900/40 border border-rose-200 dark:border-rose-900/40 cursor-pointer min-h-[44px] transition-colors"
              >
                <LogOut size={16} />
                <span>Sign Out of Hyrevix</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MobileBottomNav;
