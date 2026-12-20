"use client";

import React from "react";
import Link from "next/link";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { RollingBlindsBg } from "@/src/components/effects/RollingBlindsBg";
import { ArrowLeft } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden font-sans selection:bg-[#E6E1EC] selection:text-[#5F4A8B]">
      {/* ── FULL-BLEED ROLLING BLINDS LIGHT BACKDROP ── */}
      <RollingBlindsBg slatCount={18} />

      {/* ── MINIMAL TOP BAR ── */}
      <header className="relative z-10 w-full px-5 sm:px-10 py-5 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 hover:text-white transition-colors no-underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Back to home</span>
        </Link>

        <Link
          href="/contact"
          className="text-xs font-medium text-white/80 hover:text-white no-underline transition-colors"
        >
          Need help?
        </Link>
      </header>

      {/* ── CENTERED AUTH CARD ── */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
        <div className="w-full max-w-[440px] mx-auto flex flex-col items-center gap-5">
          {/* Authentic Hirevix Wordmark (White variant for dark rolling blinds backdrop) */}
          <HirevixLogo size="md" showText={true} showBadge={false} href="/" isDark={true} />

          {/* Elevated Auth Card */}
          <div className="w-full">
            {children}
          </div>
        </div>
      </main>

      {/* ── SUBTLE FOOTER ── */}
      <footer className="relative z-10 w-full px-5 sm:px-10 py-5 flex flex-wrap items-center justify-center gap-3 text-xs text-white/65">
        <span>© {new Date().getFullYear()} Hirevix</span>
        <span className="opacity-40">·</span>
        <Link href="/privacy" className="hover:text-white transition-colors no-underline text-white/65">
          Privacy Policy
        </Link>
        <span className="opacity-40">·</span>
        <Link href="/terms" className="hover:text-white transition-colors no-underline text-white/65">
          Terms of Service
        </Link>
        <span className="opacity-40">·</span>
        <Link href="/contact" className="hover:text-white transition-colors no-underline text-white/65">
          Contact Support
        </Link>
      </footer>
    </div>
  );
}

export default AuthLayout;
