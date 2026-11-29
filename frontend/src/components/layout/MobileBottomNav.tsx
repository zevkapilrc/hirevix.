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
      {/* Safe bottom layout spacer only on routes where MobileBottomNav mounts */}
      <div className="h-16 lg:hidden pointer-events-none" aria-hidden="true" />

      {/* ── Persistent Floating Mobile Bottom Bar ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xl border-t border-[#E2E8F0] dark:border-white/10 shadow-[0_-4px_24px_rgba(15,23,42,0.08)] pt-1 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] px-2 transition-all duration-200"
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
                    ? "text-[#0F172A] dark:text-white font-bold bg-[#F1F5F9] dark:bg-white/10"
                    : "text-[#64748B] dark:text-ink-300 hover:text-[#0F172A] dark:hover:text-white font-medium"
                }`}
              >
                <div className="relative">
                  <Icon
                    size={20}
                    className={`transition-colors ${
                      active
                        ? "text-[#2563EB] dark:text-[#38BDF8] stroke-[2.3]"
                        : "text-[#64748B] dark:text-ink-400 stroke-[1.8]"
                    }`}
                  />
                  {active && (
                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-[#2563EB] dark:bg-[#38BDF8] ring-2 ring-white dark:ring-[#0F172A]" />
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
                ? "text-[#0F172A] dark:text-white font-bold bg-[#F1F5F9] dark:bg-white/10"
                : "text-[#64748B] dark:text-ink-300 hover:text-[#0F172A] dark:hover:text-white font-medium"
            }`}
          >
            <div className="relative">
              <MoreHorizontal
                size={20}
                className={`transition-colors ${
                  isMoreActive
                    ? "text-[#2563EB] dark:text-[#38BDF8] stroke-[2.3]"
                    : "text-[#64748B] dark:text-ink-400 stroke-[1.8]"
                }`}
              />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-[#0F172A]" />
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
            className="bg-white dark:bg-[#0F172A] rounded-t-3xl border-t border-[#E2E8F0] dark:border-white/10 p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] max-h-[85vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sheet Handle */}
            <div className="w-12 h-1.5 bg-[#CBD5E1] dark:bg-white/20 rounded-full mx-auto mb-4" />

            {/* Sheet Header */}
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E2E8F0] dark:border-white/10">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
                  More Destinations &amp; Tools
                </h3>
                <p className="text-[11px] text-[#64748B] dark:text-ink-400">
                  Quick access across your career workspace
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMoreSheetOpen(false)}
                className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-[#F1F5F9] dark:hover:bg-white/5 text-[#64748B] dark:text-ink-400 cursor-pointer"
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
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#FFF1F2] dark:bg-rose-950/20 border border-[#FECDD3] dark:border-rose-900/30 text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-rose-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#E11D48] text-white flex items-center justify-center shrink-0">
                  <Mic size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Interview</span>
                  <span className="text-[10px] text-[#64748B] dark:text-ink-400 font-normal">AI Mock &amp; Prep</span>
                </div>
              </Link>

              {/* Learning */}
              <Link
                href="/learning"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#FFFBEB] dark:bg-amber-950/20 border border-[#FDE68A] dark:border-amber-900/30 text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-amber-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#D97706] text-white flex items-center justify-center shrink-0">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Learning Hub</span>
                  <span className="text-[10px] text-[#64748B] dark:text-ink-400 font-normal">Skills &amp; Courses</span>
                </div>
              </Link>

              {/* Templates */}
              <Link
                href="/templates"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#EFF6FF] dark:bg-sky-950/20 border border-[#BFDBFE] dark:border-sky-900/30 text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-blue-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                  <LayoutTemplate size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Templates</span>
                  <span className="text-[10px] text-[#64748B] dark:text-ink-400 font-normal">Resume Designs</span>
                </div>
              </Link>

              {/* Tools */}
              <Link
                href="/tools"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F0FDFA] dark:bg-teal-950/20 border border-[#99F6E4] dark:border-teal-900/30 text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-teal-50 no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0">
                  <Sparkles size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Career Tools</span>
                  <span className="text-[10px] text-[#64748B] dark:text-ink-400 font-normal">ATS &amp; Analyzers</span>
                </div>
              </Link>

              {/* Profile */}
              <Link
                href="/profile"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-[#F1F5F9] no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                  <User size={16} />
                </div>
                <div>
                  <span className="block leading-tight">My Profile</span>
                  <span className="text-[10px] text-[#64748B] dark:text-ink-400 font-normal">Account &amp; Bio</span>
                </div>
              </Link>

              {/* Progress */}
              <Link
                href="/dashboard"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-[#F1F5F9] no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#059669] text-white flex items-center justify-center shrink-0">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <span className="block leading-tight">My Progress</span>
                  <span className="text-[10px] text-[#64748B] dark:text-ink-400 font-normal">Goal Velocity</span>
                </div>
              </Link>

              {/* Saved Items */}
              <Link
                href="/saved-jobs"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-[#F1F5F9] no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0">
                  <Bookmark size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Saved Items</span>
                  <span className="text-[10px] text-[#64748B] dark:text-ink-400 font-normal">Jobs &amp; Roles</span>
                </div>
              </Link>

              {/* Plans & Billing */}
              <Link
                href="/pricing"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-[#F1F5F9] no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                  <CreditCard size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Plans &amp; Billing</span>
                  <span className="text-[10px] text-[#64748B] dark:text-ink-400 font-normal">Upgrade &amp; Invoices</span>
                </div>
              </Link>

              {/* Notifications */}
              <Link
                href="/notifications"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-[#F1F5F9] no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#475569] text-white flex items-center justify-center shrink-0 relative">
                  <Bell size={16} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 border border-white" />
                  )}
                </div>
                <div>
                  <span className="block leading-tight">Notifications</span>
                  <span className="text-[10px] text-[#64748B] dark:text-ink-400 font-normal">
                    {unreadCount > 0 ? `${unreadCount} unread alerts` : "Alerts & updates"}
                  </span>
                </div>
              </Link>

              {/* Settings */}
              <Link
                href="/settings"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-[#F1F5F9] no-underline transition-transform active:scale-[0.98] min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#334155] text-white flex items-center justify-center shrink-0">
                  <Settings size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Settings</span>
                  <span className="text-[10px] text-[#64748B] dark:text-ink-400 font-normal">Preferences &amp; App</span>
                </div>
              </Link>
            </div>

            {/* Sign Out CTA Button */}
            <div className="pt-2 border-t border-[#E2E8F0] dark:border-white/10">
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
                <span>Sign Out of Hirevix</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MobileBottomNav;
