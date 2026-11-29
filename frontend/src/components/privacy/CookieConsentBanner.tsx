"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cookie, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { useCookieConsent } from "@/src/context/ConsentContext";

function hasMobileBottomDock(pathname: string): boolean {
  if (pathname.startsWith("/admin") || pathname.startsWith("/enterprise")) return false;
  if (
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/signup" ||
    pathname.startsWith("/forgot-password") ||
    pathname.startsWith("/reset-password") ||
    pathname.startsWith("/verify") ||
    pathname.startsWith("/career-onboarding")
  ) {
    return false;
  }
  if (
    pathname.startsWith("/interview/mock") ||
    pathname.startsWith("/interview/session") ||
    pathname.startsWith("/interview/room")
  ) {
    return false;
  }
  if (
    pathname.startsWith("/resume/builder") ||
    pathname.startsWith("/cover-letter") ||
    pathname.startsWith("/templates/studio")
  ) {
    return false;
  }
  return true;
}

export function CookieConsentBanner() {
  const pathname = usePathname() || "/";
  const {
    showBanner,
    renewalReason,
    policyConfig,
    saving,
    acceptAll,
    rejectOptional,
    openPreferences,
  } = useCookieConsent();

  if (!showBanner) {
    return null;
  }

  const liftAboveMobileDock = hasMobileBottomDock(pathname);

  return (
    <aside
      role="region"
      aria-label="Cookie consent notice"
      data-testid="cookie-consent-banner"
      className={`fixed left-0 right-0 z-[80] px-3 sm:px-5 pointer-events-none transition-opacity duration-150 ${
        liftAboveMobileDock
          ? "bottom-[86px] lg:bottom-5"
          : "bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] lg:bottom-5"
      }`}
    >
      <div className="mx-auto w-full max-w-[1100px] pointer-events-auto rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_20px_50px_-14px_rgba(15,23,42,0.16)] p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-6">
          {/* Left: Branded Privacy Icon + Copy */}
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className="w-10 h-10 rounded-xl bg-[#F4F1FC] border border-[#E5DDF9] text-[#8064D8] flex items-center justify-center shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <Cookie className="w-5 h-5 stroke-[1.9]" />
            </div>

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[15px] sm:text-base font-bold tracking-tight text-[#0F172A] m-0">
                  Your Privacy Matters
                </h2>
                {renewalReason === "policy_changed" && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F4F1FC] text-[#6C4EC7] border border-[#E5DDF9] text-[10.5px] font-semibold">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Policy Updated (v{policyConfig.policyVersion})</span>
                  </span>
                )}
                {renewalReason === "expired" && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] text-[10.5px] font-semibold">
                    <span>Annual Review</span>
                  </span>
                )}
              </div>

              <p className="text-[12.5px] sm:text-[13px] leading-relaxed text-[#475569] m-0 max-w-2xl">
                HYREVIX uses cookies to keep your experience secure, improve platform performance, and understand how our services are used. You can customize your preferences at any time.{" "}
                <Link
                  href="/cookies"
                  className="text-[#8064D8] hover:text-[#6C4EC7] font-semibold underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8064D8] rounded"
                >
                  Cookie Policy
                </Link>
              </p>
            </div>
          </div>

          {/* Right: Accessible, Equally Prominent Non-Deceptive Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch sm:items-center gap-2 sm:gap-2.5 shrink-0 pt-1 lg:pt-0">
            <button
              type="button"
              onClick={openPreferences}
              disabled={saving}
              data-testid="cookie-btn-customize"
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#0F172A] text-[12.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8064D8] focus-visible:ring-offset-1 whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#64748B]" />
              <span>Customize Preferences</span>
            </button>

            <div className="grid grid-cols-2 sm:flex items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => rejectOptional("banner")}
                disabled={saving}
                data-testid="cookie-btn-reject"
                className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-[12.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8064D8] focus-visible:ring-offset-1 whitespace-nowrap"
              >
                Reject Optional
              </button>

              <button
                type="button"
                onClick={() => acceptAll("banner")}
                disabled={saving}
                data-testid="cookie-btn-accept"
                className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-[12.5px] font-semibold shadow-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8064D8] focus-visible:ring-offset-1 whitespace-nowrap"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default CookieConsentBanner;
