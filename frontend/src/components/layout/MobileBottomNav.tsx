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
  UploadCloud,
  ScanLine,
  Target,
  LogIn,
  ArrowRight,
  Video,
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { MobileUploadSheet } from "./MobileUploadSheet";

export function MobileBottomNav() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { user, signOut } = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const unreadCount = useNotificationStore((s) => s.unreadCount || 0);

  const [moreSheetOpen, setMoreSheetOpen] = useState(false);
  const [uploadSheetOpen, setUploadSheetOpen] = useState(false);
  const isAuthenticated = Boolean(user || authStoreUser);

  // Close overlays smoothly on navigation
  useEffect(() => {
    setMoreSheetOpen(false);
    setUploadSheetOpen(false);
  }, [pathname]);

  // Prevent background scroll when any sheet is open & allow Escape dismissal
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
      window.removeEventListener("keydown", handleEsc);
    };
  }, [moreSheetOpen, uploadSheetOpen]);

  // ── STRICT SUPPRESSION RULES ──
  if (pathname.startsWith("/admin") || pathname.startsWith("/enterprise")) {
    return null;
  }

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

  // Live full-screen webcam rooms
  const isMockInterviewSession =
    pathname.startsWith("/interview/mock") ||
    pathname.startsWith("/interview/session") ||
    pathname.startsWith("/interview/room");

  if (isMockInterviewSession) {
    return null;
  }

  // Full-screen editor studios already render their own bottom studio bar
  const isStudioWorkspace =
    pathname.startsWith("/resume/builder") ||
    pathname.startsWith("/cover-letter") ||
    pathname.startsWith("/templates/studio");

  if (isStudioWorkspace) {
    return null;
  }

  // Active item matchers
  const isHomeActive = pathname === "/";
  const isTemplatesActive = pathname.startsWith("/templates");
  const isJobsActive =
    pathname.startsWith("/jobs") ||
    pathname.startsWith("/job-") ||
    pathname.startsWith("/application-") ||
    pathname.startsWith("/saved-jobs");

  const isMoreActive =
    moreSheetOpen ||
    pathname.startsWith("/interview") ||
    pathname.startsWith("/career") ||
    pathname.startsWith("/learning") ||
    pathname.startsWith("/resume") ||
    pathname.startsWith("/tools") ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/pricing") ||
    pathname.startsWith("/settings") ||
    pathname.startsWith("/profile");

  return (
    <>
      {/* Safe bottom spacer matching mobile dock height */}
      <div className="h-[74px] lg:hidden pointer-events-none" aria-hidden="true" />

      {/* ── Persistent Premium 5-Slot Mobile Bottom Dock (Home · Templates · Upload · Jobs · More) ── */}
      <div className="fixed bottom-0 left-0 right-0 z-[45] lg:hidden bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xl border-t border-[#E2E8F0] dark:border-white/10 shadow-[0_-10px_32px_rgba(15,23,42,0.08)] pt-1.5 pb-[calc(0.45rem+env(safe-area-inset-bottom,0px))] px-2">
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
            className={`min-h-[48px] flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all active:scale-95 no-underline ${
              isHomeActive
                ? "text-[#0F172A] dark:text-white font-bold bg-[#F1F5F9] dark:bg-white/10"
                : "text-[#64748B] dark:text-slate-300 hover:text-[#0F172A] font-medium"
            }`}
          >
            <Home
              size={20}
              className={
                isHomeActive
                  ? "text-[#2563EB] dark:text-[#38BDF8] stroke-[2.3]"
                  : "text-[#64748B] dark:text-slate-400 stroke-[1.8]"
              }
            />
            <span className="text-[10.5px] tracking-tight mt-1 leading-none">
              Home
            </span>
          </Link>

          {/* 2. Templates */}
          <Link
            href="/templates"
            prefetch={true}
            aria-current={isTemplatesActive ? "page" : undefined}
            className={`min-h-[48px] flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all active:scale-95 no-underline ${
              isTemplatesActive
                ? "text-[#0F172A] dark:text-white font-bold bg-[#F1F5F9] dark:bg-white/10"
                : "text-[#64748B] dark:text-slate-300 hover:text-[#0F172A] font-medium"
            }`}
          >
            <LayoutTemplate
              size={20}
              className={
                isTemplatesActive
                  ? "text-[#2563EB] dark:text-[#38BDF8] stroke-[2.3]"
                  : "text-[#64748B] dark:text-slate-400 stroke-[1.8]"
              }
            />
            <span className="text-[10.5px] tracking-tight mt-1 leading-none">
              Templates
            </span>
          </Link>

          {/* 3. Center Featured Upload Action (Royal Lavender Primary Button) */}
          <button
            type="button"
            onClick={() => {
              setMoreSheetOpen(false);
              setUploadSheetOpen(true);
            }}
            data-testid="mobile-dock-upload-btn"
            aria-label="Upload resume for ATS analysis"
            aria-expanded={uploadSheetOpen}
            className="min-h-[48px] w-full flex flex-col items-center justify-end pb-0.5 cursor-pointer group border-none bg-transparent"
          >
            <span className="w-12 h-12 -mt-5 rounded-2xl bg-[#8064D8] group-hover:bg-[#6C4EC7] text-white shadow-[0_8px_22px_rgba(128,100,216,0.42)] ring-4 ring-white dark:ring-[#0F172A] flex items-center justify-center transition-transform group-active:scale-95">
              <UploadCloud size={21} className="stroke-[2.2]" />
            </span>
            <span className="text-[10.5px] font-bold tracking-tight text-[#0F172A] dark:text-white mt-1 leading-none">
              Upload
            </span>
          </button>

          {/* 4. Jobs */}
          <Link
            href="/jobs"
            prefetch={true}
            aria-current={isJobsActive ? "page" : undefined}
            className={`min-h-[48px] flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all active:scale-95 no-underline ${
              isJobsActive
                ? "text-[#0F172A] dark:text-white font-bold bg-[#F1F5F9] dark:bg-white/10"
                : "text-[#64748B] dark:text-slate-300 hover:text-[#0F172A] font-medium"
            }`}
          >
            <Briefcase
              size={20}
              className={
                isJobsActive
                  ? "text-[#0D9488] dark:text-[#2DD4BF] stroke-[2.3]"
                  : "text-[#64748B] dark:text-slate-400 stroke-[1.8]"
              }
            />
            <span className="text-[10.5px] tracking-tight mt-1 leading-none">
              Jobs
            </span>
          </Link>

          {/* 5. More (Interview & Tools) */}
          <button
            type="button"
            onClick={() => {
              setUploadSheetOpen(false);
              setMoreSheetOpen((v) => !v);
            }}
            data-testid="mobile-dock-more-btn"
            aria-expanded={moreSheetOpen}
            aria-haspopup="dialog"
            aria-label="Open interview and additional tools menu"
            className={`min-h-[48px] flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all active:scale-95 cursor-pointer border-none ${
              isMoreActive
                ? "text-[#0F172A] dark:text-white font-bold bg-[#F1F5F9] dark:bg-white/10"
                : "text-[#64748B] dark:text-slate-300 hover:text-[#0F172A] font-medium bg-transparent"
            }`}
          >
            <div className="relative">
              <MoreHorizontal
                size={20}
                className={
                  isMoreActive
                    ? "text-[#2563EB] dark:text-[#38BDF8] stroke-[2.3]"
                    : "text-[#64748B] dark:text-slate-400 stroke-[1.8]"
                }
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

      {/* ── Live Backend Upload & ATS Scan Bottom Sheet ── */}
      <MobileUploadSheet
        isOpen={uploadSheetOpen}
        onClose={() => setUploadSheetOpen(false)}
      />

      {/* ── Slide-Up "More" Sheet (Interview Spotlight + Tools + Account) ── */}
      {moreSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interview and Career Tools Menu"
          data-testid="mobile-more-sheet"
          className="lg:hidden fixed inset-0 z-[1000] bg-[#0F172A]/55 backdrop-blur-sm flex flex-col justify-end animate-in fade-in duration-150"
          onClick={() => setMoreSheetOpen(false)}
        >
          <div
            className="bg-white dark:bg-[#0F172A] rounded-t-3xl border-t border-[#E2E8F0] dark:border-white/10 p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] max-h-[86vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1.5 bg-[#CBD5E1] dark:bg-white/20 rounded-full mx-auto mb-4" />

            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E2E8F0] dark:border-white/10">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A] dark:text-white m-0">
                  Interview &amp; Career Suite
                </h3>
                <p className="text-[11px] text-[#64748B] m-0">
                  Direct access to HR practice, diagnostics &amp; tools
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMoreSheetOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-[#F1F5F9] dark:hover:bg-white/5 text-[#64748B] cursor-pointer"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Featured Primary Destination: 1-on-1 AI HR Interview */}
            <div className="mb-4 rounded-2xl bg-[#0F172A] text-white p-4 space-y-3 shadow-md">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#E11D48] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Video size={18} />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">1-on-1 AI HR Interview</div>
                    <div className="text-[11px] text-[#CBD5E1]">
                      Live adaptive calls &amp; STAR debrief
                    </div>
                  </div>
                </div>
                <Link
                  href="/interview"
                  onClick={() => setMoreSheetOpen(false)}
                  className="px-3.5 py-2 min-h-[38px] rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold inline-flex items-center gap-1 no-underline shrink-0"
                >
                  <span>Start</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
              <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                <Link
                  href="/interview/mock"
                  onClick={() => setMoreSheetOpen(false)}
                  className="flex-1 py-2 px-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-semibold text-white text-center no-underline"
                >
                  Mock Arena
                </Link>
                <Link
                  href="/interview/questions"
                  onClick={() => setMoreSheetOpen(false)}
                  className="flex-1 py-2 px-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-semibold text-white text-center no-underline"
                >
                  Question Bank
                </Link>
              </div>
            </div>

            {/* Core Career OS Modules Grid */}
            <div className="grid grid-cols-2 gap-2.5 pb-4">
              <Link
                href="/resume/builder"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] no-underline min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                  <FileText size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Resume Studio</span>
                  <span className="text-[10px] text-[#64748B] font-normal">A4 PDF Editor</span>
                </div>
              </Link>

              <Link
                href="/resume/analyzer"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] no-underline min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0">
                  <ScanLine size={16} />
                </div>
                <div>
                  <span className="block leading-tight">28-Point ATS</span>
                  <span className="text-[10px] text-[#64748B] font-normal">Full Audit</span>
                </div>
              </Link>

              <Link
                href="/resume/tailor"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] no-underline min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#059669] text-white flex items-center justify-center shrink-0">
                  <Target size={16} />
                </div>
                <div>
                  <span className="block leading-tight">JD Tailoring</span>
                  <span className="text-[10px] text-[#64748B] font-normal">Keyword Match</span>
                </div>
              </Link>

              <Link
                href="/career"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] no-underline min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                  <Compass size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Career Twin OS</span>
                  <span className="text-[10px] text-[#64748B] font-normal">Roadmaps &amp; Fit</span>
                </div>
              </Link>

              <Link
                href="/learning"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] no-underline min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#D97706] text-white flex items-center justify-center shrink-0">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Learning Hub</span>
                  <span className="text-[10px] text-[#64748B] font-normal">Courses &amp; Paths</span>
                </div>
              </Link>

              <Link
                href="/tools"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] no-underline min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
                  <Sparkles size={16} />
                </div>
                <div>
                  <span className="block leading-tight">All Career Tools</span>
                  <span className="text-[10px] text-[#64748B] font-normal">Cover Letter &amp; AI</span>
                </div>
              </Link>

              <Link
                href="/saved-jobs"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] no-underline min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0">
                  <Bookmark size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Saved Jobs</span>
                  <span className="text-[10px] text-[#64748B] font-normal">Pipeline Shortlist</span>
                </div>
              </Link>

              <Link
                href="/pricing"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] no-underline min-h-[48px]"
              >
                <div className="w-8 h-8 rounded-xl bg-[#334155] text-white flex items-center justify-center shrink-0">
                  <CreditCard size={16} />
                </div>
                <div>
                  <span className="block leading-tight">Plans &amp; Pricing</span>
                  <span className="text-[10px] text-[#64748B] font-normal">Free · ₹99 Pro</span>
                </div>
              </Link>
            </div>

            {/* Account Section */}
            <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5">
              {isAuthenticated ? (
                <>
                  <div className="grid grid-cols-4 gap-2">
                    <Link
                      href="/dashboard"
                      onClick={() => setMoreSheetOpen(false)}
                      className="min-h-[44px] px-2 py-2 rounded-xl bg-[#0F172A] text-white text-[11px] font-bold flex flex-col items-center justify-center gap-1 no-underline"
                    >
                      <TrendingUp size={15} />
                      <span>Dashboard</span>
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setMoreSheetOpen(false)}
                      className="min-h-[44px] px-2 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] text-[11px] font-semibold flex flex-col items-center justify-center gap-1 no-underline"
                    >
                      <User size={15} />
                      <span>Profile</span>
                    </Link>
                    <Link
                      href="/notifications"
                      onClick={() => setMoreSheetOpen(false)}
                      className="min-h-[44px] px-2 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] text-[11px] font-semibold flex flex-col items-center justify-center gap-1 no-underline relative"
                    >
                      <Bell size={15} />
                      <span>Alerts</span>
                      {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-3 w-2 h-2 rounded-full bg-rose-500" />
                      )}
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setMoreSheetOpen(false)}
                      className="min-h-[44px] px-2 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] text-[11px] font-semibold flex flex-col items-center justify-center gap-1 no-underline"
                    >
                      <Settings size={15} />
                      <span>Settings</span>
                    </Link>
                  </div>

                  <button
                    type="button"
                    onClick={async () => {
                      setMoreSheetOpen(false);
                      await signOut?.();
                      router.push("/login");
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 cursor-pointer min-h-[44px] transition-colors"
                  >
                    <LogOut size={15} />
                    <span>Sign Out of Hirevix</span>
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/login"
                    onClick={() => setMoreSheetOpen(false)}
                    className="min-h-[46px] py-2.5 px-3 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] text-xs font-bold flex items-center justify-center gap-1.5 no-underline"
                  >
                    <LogIn size={15} />
                    <span>Log in</span>
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMoreSheetOpen(false)}
                    className="min-h-[46px] py-2.5 px-3 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold flex items-center justify-center gap-1.5 no-underline shadow-xs"
                  >
                    <span>Get Started Free</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MobileBottomNav;
