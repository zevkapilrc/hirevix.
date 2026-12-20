"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { HirevixLogo } from "@/components/ui/HirevixLogo";
import { useCookieConsent } from "@/src/context/ConsentContext";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { openLoginRequiredModal } from "@/src/lib/auth/guestActivityClient";

const PUBLIC_FOOTER_ROUTES = new Set(["/privacy", "/terms", "/cookies", "/refund"]);

const SITEMAP_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Resume", href: "/resume" },
      { label: "Career", href: "/career" },
      { label: "Interview", href: "/interview" },
      { label: "Jobs", href: "/jobs" },
      { label: "Learning", href: "/learning" },
    ],
  },
  {
    heading: "Career OS",
    links: [
      { label: "Career Twin", href: "/career/twin" },
      { label: "Skill Passport", href: "/career/skill-passport" },
      { label: "Roadmap", href: "/career/roadmap" },
      { label: "Learning Hub", href: "/learning" },
    ],
  },
  {
    heading: "Templates",
    links: [
      { label: "Resume Templates", href: "/templates/resume" },
      { label: "Cover Letter Templates", href: "/templates/cover-letter" },
      { label: "Personal Branding Templates", href: "/templates/professional-branding" },
      { label: "Job Description Templates", href: "/templates/job-description" },
      { label: "Professional Documents", href: "/templates" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Login", href: "/login" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

/**
 * HirevixFooter — Architectural 4-column dark sitemap footer.
 * Preserves the obsidian-black layout, Manrope/Inter/Geist Mono typography,
 * subtle hover glow, release notes form, legal links, and hirevix. watermark.
 */
export function HirevixFooter() {
  const { openPreferences } = useCookieConsent();
  const { user } = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const isAuthenticated = Boolean(user || authStoreUser);
  const currentYear = new Date().getFullYear();

  const handleFooterLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (isAuthenticated || PUBLIC_FOOTER_ROUTES.has(href)) return;
    e.preventDefault();
    openLoginRequiredModal(
      href,
      "Sign in to access your Hirevix tools, saved documents, and personal workspace."
    );
  };
  const [dispatchEmail, setDispatchEmail] = useState("");
  const [dispatchState, setDispatchState] = useState<"idle" | "saved" | "error">("idle");
  const [dispatchError, setDispatchError] = useState("");

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = dispatchEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setDispatchState("error");
      setDispatchError("Please enter a valid email address.");
      return;
    }
    setDispatchError("");
    setDispatchState("saved");
    setDispatchEmail("");
  };

  return (
    <footer
      aria-label="Site footer"
      data-testid="hirevix-footer"
      className="relative z-40 bg-[#09090B] border-t border-white/10 text-[#F7F5F2] font-sans overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-10 sm:pt-16 pb-[calc(6rem+env(safe-area-inset-bottom,0px))] lg:pb-8">
        {/* TOP: Brand / Release Updates (4 cols) + 4-Column Sitemap (8 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-8 sm:pb-12 border-b border-white/10">
          {/* Left: Brand Lockup & Description */}
          <div className="lg:col-span-4 space-y-5 text-left">
            <HirevixLogo size="md" href="/" isDark />

            <div className="space-y-2 max-w-sm">
              <p className="text-sm font-semibold text-white leading-snug m-0">
                Your career journey, intelligently connected.
              </p>
              <p className="type-body text-sm text-[#B8B0C6] leading-relaxed m-0">
                Build a stronger resume, discover the right career path, develop in-demand skills, prepare for interviews and find opportunities — all in one connected career platform.
              </p>
            </div>

            {/* Inline Release Notes & Product Updates Input */}
            <div className="pt-1">
              <div className="type-tech-label text-[11px] font-mono font-normal uppercase tracking-[0.1em] text-[#9E95AF] mb-2">
                Release Notes &amp; Product Updates
              </div>
              {dispatchState === "saved" ? (
                <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#5F4A8B]/45 border border-[#7966A0]/45 text-xs font-medium text-[#E8DFF0]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#FEF8D4]" />
                  <span>Subscribed to release updates.</span>
                </div>
              ) : (
                <form onSubmit={handleDispatchSubmit} noValidate className="space-y-2 max-w-sm">
                  <div className="flex items-center gap-2">
                    <input
                      type="email"
                      required
                      value={dispatchEmail}
                      onChange={(e) => {
                        setDispatchEmail(e.target.value);
                        if (dispatchState === "error") {
                          setDispatchState("idle");
                          setDispatchError("");
                        }
                      }}
                      placeholder="Enter your email address"
                      aria-label="Email for product release notes"
                      className="flex-1 min-w-0 h-10 px-3.5 rounded-xl bg-[#141418] border border-white/15 text-xs text-white placeholder:text-[#9E95AF] focus:outline-none focus:border-[#8561C9] focus:shadow-[0_0_0_3px_rgba(133,97,201,0.28)] transition-all"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to release updates"
                      className="type-button h-10 px-4 rounded-xl bg-[#6D44B8] hover:bg-[#7E54CC] hover:shadow-[0_0_22px_rgba(133,97,201,0.55)] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer border border-[#9E7BE0]/45 transition-all shrink-0"
                    >
                      <span>Join</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                  {dispatchState === "error" && dispatchError && (
                    <div className="flex items-center gap-1.5 text-[11px] text-[#F2B8B5]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{dispatchError}</span>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Right: Exact 4-Column Sitemap */}
          <nav
            aria-label="Footer Sitemap"
            className="lg:col-span-8 grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 text-left"
          >
            {SITEMAP_COLUMNS.map((col) => (
              <div key={col.heading} className="space-y-3.5">
                <div className="type-tech-label text-[11px] font-mono font-normal uppercase tracking-[0.12em] text-[#9E95AF]">
                  {col.heading}
                </div>
                <ul className="space-y-2.5 m-0 p-0 list-none">
                  {col.links.map((item) => (
                    <li key={`${col.heading}-${item.label}`}>
                      <Link
                        href={item.href}
                        onClick={(e) => handleFooterLinkClick(e, item.href)}
                        className="text-[13.5px] font-normal text-[#CFC7DC] hover:text-white hover:drop-shadow-[0_0_10px_rgba(232,223,240,0.55)] transition-all duration-200 no-underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* MIDDLE: Copyright & Legal Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E95AF]">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <span>© {currentYear} Hirevix. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/privacy"
              className="text-[#B8B0C6] hover:text-white hover:drop-shadow-[0_0_10px_rgba(232,223,240,0.45)] transition-all no-underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/cookies"
              className="text-[#B8B0C6] hover:text-white hover:drop-shadow-[0_0_10px_rgba(232,223,240,0.45)] transition-all no-underline"
            >
              Cookie Policy
            </Link>
            <Link
              href="/terms"
              className="text-[#B8B0C6] hover:text-white hover:drop-shadow-[0_0_10px_rgba(232,223,240,0.45)] transition-all no-underline"
            >
              Terms
            </Link>
            <Link
              href="/refund"
              className="text-[#B8B0C6] hover:text-white hover:drop-shadow-[0_0_10px_rgba(232,223,240,0.45)] transition-all no-underline"
            >
              Refunds
            </Link>
            <button
              type="button"
              onClick={openPreferences}
              data-testid="footer-manage-cookies"
              className="bg-transparent border-none p-0 text-xs font-medium text-[#B8B0C6] hover:text-white hover:drop-shadow-[0_0_10px_rgba(232,223,240,0.45)] cursor-pointer transition-all"
            >
              Manage Cookie Preferences
            </button>
          </div>
        </div>

        {/* BOTTOM SIGNATURE: Subtle Wordmark with Soft Cursor Hover Glow */}
        <div
          aria-hidden="true"
          className="pt-2 pb-2 select-none overflow-hidden text-center"
        >
          <div
            data-testid="footer-giant-wordmark"
            className="font-bold lowercase tracking-[-0.04em] leading-[0.82] text-white/[0.06] hover:text-[#A78BFA]/35 hover:drop-shadow-[0_0_32px_rgba(133,97,201,0.55)] transition-all duration-500 cursor-default"
            style={{
              fontFamily: 'var(--font-bricolage-grotesque), "Bricolage Grotesque", sans-serif',
              fontSize: "clamp(3.6rem, 17vw, 14.5rem)",
            }}
          >
            hirevix.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default HirevixFooter;
