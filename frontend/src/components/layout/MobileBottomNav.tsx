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
  ArrowUpRight,
  ChevronRight,
  BookOpen,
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
  const [latestScan, setLatestScan] = useState<{ score: number; role: string } | null>(null);
  const isAuthenticated = Boolean(user || authStoreUser);

  // Sync latest local scan telemetry when opening the More command sheet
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

      {/* ── Slide-Up Luxury "More" Sheet (Executive Career OS Command Suite) ── */}
      {moreSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interview and Career Tools Menu"
          data-testid="mobile-more-sheet"
          className="lg:hidden fixed inset-0 z-[1000] bg-[#090D16]/60 backdrop-blur-md flex flex-col justify-end animate-in fade-in duration-150"
          onClick={() => setMoreSheetOpen(false)}
        >
          <div
            className="bg-white dark:bg-[#0B0F19] rounded-t-[28px] border-t border-white/80 dark:border-white/10 px-4 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] max-h-[89vh] overflow-y-auto shadow-[0_-24px_64px_rgba(15,23,42,0.24)] animate-in slide-in-from-bottom duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tactile Sheet Handle */}
            <div className="w-10 h-1 bg-[#CBD5E1] dark:bg-white/20 rounded-full mx-auto mb-3.5" />

            {/* Executive Header */}
            <div className="flex items-start justify-between gap-3 pb-3.5 mb-4 border-b border-[#F1F5F9] dark:border-white/10">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                    Hirevix Career OS
                  </span>
                  {latestScan && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>ATS {latestScan.score}%</span>
                    </span>
                  )}
                </div>
                <h3 className="text-[17px] font-extrabold tracking-tight text-[#0F172A] dark:text-white m-0 leading-snug">
                  Interview &amp; Career Suite
                </h3>
                <p className="text-[11.5px] text-[#64748B] m-0 mt-0.5">
                  Voice interviewer, 28-point diagnostics &amp; growth tools
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMoreSheetOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] dark:bg-white/5 dark:hover:bg-white/10 border border-[#E2E8F0] dark:border-white/10 text-[#475569] dark:text-slate-300 cursor-pointer shrink-0 transition-colors"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            {/* Featured Hero Spotlight: 1-on-1 AI HR Interview */}
            <div className="relative overflow-hidden mb-4 rounded-[22px] bg-[#0B0F19] text-white p-4 shadow-[0_14px_34px_rgba(15,23,42,0.24)] ring-1 ring-white/10">
              {/* Architectural Dark Dotted Pattern Layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(226,232,240,0.13) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
              {/* Subtle Ambient Specular Glows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-10 w-36 h-36 rounded-full bg-[#E11D48]/20 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -right-8 w-40 h-40 rounded-full bg-[#0284C7]/20 blur-2xl"
              />

              <div className="relative space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.13em] text-emerald-400">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    <span>Adaptive Voice AI</span>
                  </span>
                  <span className="text-[10px] font-semibold text-slate-300 bg-white/10 border border-white/10 px-2 py-0.5 rounded-full">
                    STAR Rubric
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F43F5E] to-[#E11D48] text-white flex items-center justify-center shrink-0 shadow-[0_8px_20px_rgba(225,29,72,0.36)]">
                      <Video size={20} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[15px] font-extrabold tracking-tight text-white truncate">
                        1-on-1 AI HR Interview
                      </div>
                      <div className="text-[11.5px] text-slate-300/90 leading-snug">
                        Live mock calls &amp; structured debrief
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/interview"
                    onClick={() => setMoreSheetOpen(false)}
                    className="px-4 py-2.5 min-h-[40px] rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold inline-flex items-center gap-1 no-underline shrink-0 shadow-[0_8px_20px_rgba(128,100,216,0.45)] active:scale-95 transition-all"
                  >
                    <span>Start</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-1.5 bg-white/[0.06] border border-white/10 rounded-xl p-1">
                  <Link
                    href="/interview/mock"
                    onClick={() => setMoreSheetOpen(false)}
                    className="min-h-[36px] py-1.5 px-2.5 rounded-lg hover:bg-white/10 text-[11.5px] font-semibold text-white flex items-center justify-center gap-1.5 no-underline transition-colors"
                  >
                    <Mic size={13} className="text-amber-400 shrink-0" />
                    <span>Mock Arena</span>
                  </Link>
                  <Link
                    href="/interview/questions"
                    onClick={() => setMoreSheetOpen(false)}
                    className="min-h-[36px] py-1.5 px-2.5 rounded-lg hover:bg-white/10 text-[11.5px] font-semibold text-white flex items-center justify-center gap-1.5 no-underline transition-colors"
                  >
                    <BookOpen size={13} className="text-sky-400 shrink-0" />
                    <span>Question Bank</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Section 1: Core Workspace Elevated Bento Cards */}
            <div className="mb-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#64748B] px-1 mb-2">
                Core Workspace
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/resume/builder"
                  onClick={() => setMoreSheetOpen(false)}
                  className="group relative flex flex-col justify-between p-3.5 rounded-2xl bg-white dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 shadow-[0_4px_14px_rgba(15,23,42,0.04)] hover:border-[#CBD5E1] no-underline min-h-[86px] transition-all active:scale-[0.98]"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#2563EB] border border-[#DBEAFE] flex items-center justify-center shrink-0">
                      <FileText size={17} />
                    </div>
                    <ArrowUpRight size={15} className="text-[#94A3B8] group-hover:text-[#0F172A] transition-colors" />
                  </div>
                  <div className="mt-2.5">
                    <span className="block text-[13px] font-extrabold text-[#0F172A] dark:text-white leading-tight">
                      Resume Studio
                    </span>
                    <span className="block text-[10.5px] text-[#64748B] mt-0.5">
                      A4 precision PDF editor
                    </span>
                  </div>
                </Link>

                <Link
                  href="/resume/analyzer"
                  onClick={() => setMoreSheetOpen(false)}
                  className="group relative flex flex-col justify-between p-3.5 rounded-2xl bg-white dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 shadow-[0_4px_14px_rgba(15,23,42,0.04)] hover:border-[#CBD5E1] no-underline min-h-[86px] transition-all active:scale-[0.98]"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-9 h-9 rounded-xl bg-[#F0FDFA] text-[#0D9488] border border-[#CCFBF1] flex items-center justify-center shrink-0">
                      <ScanLine size={17} />
                    </div>
                    {latestScan ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {latestScan.score}%
                      </span>
                    ) : (
                      <ArrowUpRight size={15} className="text-[#94A3B8] group-hover:text-[#0F172A] transition-colors" />
                    )}
                  </div>
                  <div className="mt-2.5">
                    <span className="block text-[13px] font-extrabold text-[#0F172A] dark:text-white leading-tight">
                      28-Point ATS
                    </span>
                    <span className="block text-[10.5px] text-[#64748B] mt-0.5">
                      Full parser &amp; score audit
                    </span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Section 2: Intelligence & Growth Grouped Inset Surface */}
            <div className="mb-3.5">
              <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#64748B] px-1 mb-2">
                Intelligence &amp; Growth
              </div>
              <div className="rounded-2xl bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0]/90 dark:border-white/10 divide-y divide-[#E2E8F0]/80 dark:divide-white/5 overflow-hidden">
                <Link
                  href="/resume/tailor"
                  onClick={() => setMoreSheetOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-white dark:hover:bg-white/5 no-underline min-h-[50px] transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] flex items-center justify-center shrink-0">
                    <Target size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block text-[12.5px] font-bold text-[#0F172A] dark:text-white leading-tight">
                      JD Tailoring
                    </span>
                    <span className="block text-[10.5px] text-[#64748B] truncate">
                      Align keywords to target job descriptions
                    </span>
                  </div>
                  <ChevronRight size={15} className="text-[#94A3B8] shrink-0" />
                </Link>

                <Link
                  href="/career"
                  onClick={() => setMoreSheetOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-white dark:hover:bg-white/5 no-underline min-h-[50px] transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                    <Compass size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block text-[12.5px] font-bold text-[#0F172A] dark:text-white leading-tight">
                      Career Twin OS
                    </span>
                    <span className="block text-[10.5px] text-[#64748B] truncate">
                      Role trajectories, readiness &amp; fit
                    </span>
                  </div>
                  <ChevronRight size={15} className="text-[#94A3B8] shrink-0" />
                </Link>

                <Link
                  href="/learning"
                  onClick={() => setMoreSheetOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-white dark:hover:bg-white/5 no-underline min-h-[50px] transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A] flex items-center justify-center shrink-0">
                    <GraduationCap size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block text-[12.5px] font-bold text-[#0F172A] dark:text-white leading-tight">
                      Learning Hub
                    </span>
                    <span className="block text-[10.5px] text-[#64748B] truncate">
                      Targeted skill tracks &amp; courses
                    </span>
                  </div>
                  <ChevronRight size={15} className="text-[#94A3B8] shrink-0" />
                </Link>

                <Link
                  href="/tools"
                  onClick={() => setMoreSheetOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-white dark:hover:bg-white/5 no-underline min-h-[50px] transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#F0F9FF] text-[#0284C7] border border-[#BAE6FD] flex items-center justify-center shrink-0">
                    <Sparkles size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block text-[12.5px] font-bold text-[#0F172A] dark:text-white leading-tight">
                      All Career Tools
                    </span>
                    <span className="block text-[10.5px] text-[#64748B] truncate">
                      Cover letter, recruiter outreach &amp; more
                    </span>
                  </div>
                  <ChevronRight size={15} className="text-[#94A3B8] shrink-0" />
                </Link>
              </div>
            </div>

            {/* Section 3: Compact Utility Strip */}
            <div className="grid grid-cols-2 gap-2.5 pb-4">
              <Link
                href="/saved-jobs"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] no-underline min-h-[46px]"
              >
                <div className="w-7 h-7 rounded-lg bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0">
                  <Bookmark size={14} />
                </div>
                <div className="min-w-0">
                  <span className="block leading-tight truncate">Saved Jobs</span>
                  <span className="text-[10px] text-[#64748B] font-normal">Shortlist</span>
                </div>
              </Link>

              <Link
                href="/pricing"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] no-underline min-h-[46px]"
              >
                <div className="w-7 h-7 rounded-lg bg-[#F1F5F9] text-[#334155] flex items-center justify-center shrink-0">
                  <CreditCard size={14} />
                </div>
                <div className="min-w-0">
                  <span className="block leading-tight truncate">Plans &amp; Pricing</span>
                  <span className="text-[10px] text-[#64748B] font-normal">Free · ₹99 Pro</span>
                </div>
              </Link>
            </div>

            {/* Account Section */}
            <div className="pt-3 border-t border-[#F1F5F9] dark:border-white/10 space-y-2.5">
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
                    className="min-h-[46px] py-2.5 px-3 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-bold flex items-center justify-center gap-1.5 no-underline transition-colors"
                  >
                    <LogIn size={15} />
                    <span>Log in</span>
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMoreSheetOpen(false)}
                    className="min-h-[46px] py-2.5 px-3 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold flex items-center justify-center gap-1.5 no-underline shadow-[0_6px_18px_rgba(128,100,216,0.3)] transition-colors"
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
