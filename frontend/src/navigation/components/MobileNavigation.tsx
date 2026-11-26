"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  X,
  ArrowRight,
  LogOut,
  Zap,
  Gem,
  Building2,
  LogIn,
  Sparkles,
  LayoutDashboard,
  Briefcase,
  GraduationCap,
  Compass,
} from "lucide-react";
import { MobileAccordion } from "./MobileAccordion";
import { PrimaryButton } from "./PrimaryButton";
import {
  RESUME_DROPDOWN_CONFIG,
  TEMPLATES_DROPDOWN_CONFIG,
  TOOLS_DROPDOWN_CONFIG,
  JOBS_DROPDOWN_CONFIG,
  INTERVIEW_DROPDOWN_CONFIG,
  CAREER_DROPDOWN_CONFIG,
  ORGANIZATIONS_DROPDOWN_CONFIG,
} from "../config";
import { NavigationMode } from "../types";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: NavigationMode;
  isAuthenticated?: boolean;
}

export function MobileNavigation({
  isOpen,
  onClose,
  mode = "marketing",
  isAuthenticated = false,
}: MobileNavigationProps) {
  const authCtx = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const user = authCtx?.user || authStoreUser;

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isProductMode = mode === "product";

  const handleSignOut = async () => {
    try {
      if (authCtx?.signOut) await authCtx.signOut();
      clearAuth();
      onClose();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-start">
      {/* ── Backdrop ── */}
      <div
        className="fixed inset-0 bg-[var(--hx-dark)]/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* ── Slide-Down Drawer Container ── */}
      <div className="relative w-full max-h-[92vh] bg-[var(--hx-card)] border-b border-[var(--hx-border)] shadow-[0_16px_40px_rgba(0,0,0,0.12)] flex flex-col overflow-hidden animate-in slide-in-from-top duration-200">
        
        {/* Mobile Header Bar */}
        <div className="h-[72px] px-5 sm:px-6 flex items-center justify-between border-b border-[var(--hx-border)]">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-bold text-[var(--hx-text)] tracking-tight">
              Navigation Menu
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--hx-primary-soft)] text-[var(--hx-primary)] border border-[var(--hx-primary)]/20 uppercase">
              {isProductMode ? "Product" : "Explore"}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--hx-text-muted)] hover:text-[var(--hx-text)] hover:bg-[var(--hx-bg-alt)] transition-colors cursor-pointer border border-[var(--hx-border)]"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 py-3 divide-y divide-[var(--hx-border)]/60">
          
          <div className="space-y-1">
            {(isProductMode || isAuthenticated) && (
              <div className="py-1">
                <Link
                  href="/dashboard"
                  onClick={onClose}
                  className="flex items-center gap-3 py-2.5 px-3 rounded-[11px] text-[14.5px] font-semibold text-[var(--hx-text)] hover:text-[var(--hx-primary)] hover:bg-[var(--hx-bg-alt)] transition-colors no-underline group"
                >
                  <div className="w-8 h-8 rounded-[8px] bg-[var(--hx-primary-soft)] text-[var(--hx-primary)] flex items-center justify-center border border-[var(--hx-primary)]/20 shrink-0 transition-colors">
                    <LayoutDashboard size={16} strokeWidth={2} />
                  </div>
                  <span>Career Dashboard</span>
                </Link>
              </div>
            )}

            <MobileAccordion section={RESUME_DROPDOWN_CONFIG} onNavigate={onClose} />
            <MobileAccordion section={JOBS_DROPDOWN_CONFIG} onNavigate={onClose} />
            <MobileAccordion section={INTERVIEW_DROPDOWN_CONFIG} onNavigate={onClose} />
            <MobileAccordion section={CAREER_DROPDOWN_CONFIG} onNavigate={onClose} />
            <MobileAccordion section={TOOLS_DROPDOWN_CONFIG} onNavigate={onClose} />
            
            {!isProductMode && (
              <>
                <MobileAccordion section={TEMPLATES_DROPDOWN_CONFIG} onNavigate={onClose} />
                <MobileAccordion section={ORGANIZATIONS_DROPDOWN_CONFIG} onNavigate={onClose} />
                
                {/* Direct links with luxury icons */}
                <div className="py-1">
                  <Link
                    href="/pricing"
                    onClick={onClose}
                    className="flex items-center gap-3 py-2.5 px-3 rounded-[11px] text-[14.5px] font-semibold text-[var(--hx-text)] hover:text-[var(--hx-primary)] hover:bg-[var(--hx-bg-alt)] transition-colors no-underline group"
                  >
                    <div className="w-8 h-8 rounded-[8px] bg-[var(--hx-bg-alt)] text-[var(--hx-text-muted)] group-hover:text-[var(--hx-primary)] group-hover:bg-white flex items-center justify-center border border-[var(--hx-border)] shrink-0 transition-colors">
                      <Gem size={16} strokeWidth={2} />
                    </div>
                    <span>Pricing</span>
                  </Link>
                </div>

                <div className="py-1">
                  {isAuthenticated ? (
                    <div className="space-y-1">
                      <Link
                        href="/jobs"
                        onClick={onClose}
                        className="flex items-center gap-3 py-2.5 px-3 rounded-[11px] text-[14.5px] font-semibold text-[var(--hx-text)] hover:text-[var(--hx-primary)] hover:bg-[var(--hx-bg-alt)] transition-colors no-underline group"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-[var(--hx-bg-alt)] text-[var(--hx-text-muted)] group-hover:text-[var(--hx-primary)] group-hover:bg-white flex items-center justify-center border border-[var(--hx-border)] shrink-0 transition-colors">
                          <Briefcase size={16} strokeWidth={2} />
                        </div>
                        <span>Jobs</span>
                      </Link>
                      <Link
                        href="/learning-roadmap"
                        onClick={onClose}
                        className="flex items-center gap-3 py-2.5 px-3 rounded-[11px] text-[14.5px] font-semibold text-[var(--hx-text)] hover:text-[var(--hx-primary)] hover:bg-[var(--hx-bg-alt)] transition-colors no-underline group"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-[var(--hx-bg-alt)] text-[var(--hx-text-muted)] group-hover:text-[var(--hx-primary)] group-hover:bg-white flex items-center justify-center border border-[var(--hx-border)] shrink-0 transition-colors">
                          <GraduationCap size={16} strokeWidth={2} />
                        </div>
                        <span>Learning</span>
                      </Link>
                      <Link
                        href="/career-path"
                        onClick={onClose}
                        className="flex items-center gap-3 py-2.5 px-3 rounded-[11px] text-[14.5px] font-semibold text-[var(--hx-text)] hover:text-[var(--hx-primary)] hover:bg-[var(--hx-bg-alt)] transition-colors no-underline group"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-[var(--hx-bg-alt)] text-[var(--hx-text-muted)] group-hover:text-[var(--hx-primary)] group-hover:bg-white flex items-center justify-center border border-[var(--hx-border)] shrink-0 transition-colors">
                          <Compass size={16} strokeWidth={2} />
                        </div>
                        <span>Career Path</span>
                      </Link>
                    </div>
                  ) : (
                    <Link
                      href="/about"
                      onClick={onClose}
                      className="flex items-center gap-3 py-2.5 px-3 rounded-[11px] text-[14.5px] font-semibold text-[var(--hx-text)] hover:text-[var(--hx-primary)] hover:bg-[var(--hx-bg-alt)] transition-colors no-underline group"
                    >
                      <div className="w-8 h-8 rounded-[8px] bg-[var(--hx-bg-alt)] text-[var(--hx-text-muted)] group-hover:text-[var(--hx-primary)] group-hover:bg-white flex items-center justify-center border border-[var(--hx-border)] shrink-0 transition-colors">
                        <Building2 size={16} strokeWidth={2} />
                      </div>
                      <span>About Hyrevix</span>
                    </Link>
                  )}
                </div>
              </>
            )}
          </div>

          {/* AI Feature Strip */}
          <div className="p-2 my-2">
            <Link
              href="/resume-ai"
              onClick={onClose}
              className="flex items-center justify-between p-3.5 rounded-[12px] bg-[#FAF8FF] border border-[#E7E3F5]/50 text-[#1B1535] no-underline group shadow-2xs"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-[7px] bg-[#6941F5] text-white flex items-center justify-center shadow-2xs">
                  <Zap size={14} className="text-[#E7E3F5]" />
                </div>
                <div>
                  <span className="text-[13px] font-bold block leading-tight text-[#1B1535]">Hyrevix AI Copilot</span>
                  <span className="text-[11px] text-[#6B6585] font-medium">Real-time career intelligence</span>
                </div>
              </div>
              <ArrowRight size={15} className="text-[#17143F] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Mobile Footer CTAs */}
        <div className="p-4 sm:p-5 border-t border-[var(--hx-border)] bg-[var(--hx-bg-alt)] flex flex-col gap-2.5">
          {isAuthenticated ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-[var(--hx-primary-soft)] text-[var(--hx-primary)] flex items-center justify-center font-bold text-xs border border-[var(--hx-primary)]/20">
                  {user?.email?.[0]?.toUpperCase() || "U"}
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-[var(--hx-text)] truncate">
                    {(user as any)?.displayName || user?.email || "Candidate"}
                  </div>
                  <div className="text-[11px] text-[var(--hx-text-muted)] truncate">
                    {user?.email}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[var(--hx-error-bg)] text-[var(--hx-error)] text-[12px] font-semibold hover:bg-red-100 transition-colors cursor-pointer border border-[var(--hx-error)]/20"
              >
                <LogOut size={13} />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/login"
                onClick={onClose}
                className="h-[42px] rounded-[11px] border border-[var(--hx-border)] bg-white text-[var(--hx-text)] hover:text-[var(--hx-primary)] hover:bg-[var(--hx-primary-soft)] text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-all no-underline shadow-2xs"
              >
                <LogIn size={15} />
                <span>Sign In</span>
              </Link>
              <PrimaryButton href="/resume-ai" onClick={onClose} size="md" icon={Sparkles}>
                Get Started
              </PrimaryButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MobileNavigation;
