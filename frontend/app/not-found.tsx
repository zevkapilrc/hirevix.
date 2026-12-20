"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  FileEdit,
  Home,
  LayoutTemplate,
  type LucideIcon,
  ScanSearch,
} from "lucide-react";
import { MarketingNavbar } from "@/src/navigation/components/MarketingNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";

interface DestinationCard {
  index: string;
  label: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const DESTINATION_CARDS: readonly DestinationCard[] = [
  {
    index: "01",
    label: "Build",
    title: "Resume Studio",
    description:
      "Draft or refine structured A4 resumes with clean section ordering and selectable vector PDF export.",
    href: "/resume/builder",
    icon: FileEdit,
  },
  {
    index: "02",
    label: "Audit",
    title: "28-Point ATS Analyzer",
    description:
      "Inspect linear reading order, parser extraction health, and keyword coverage against a real role.",
    href: "/resume/analyze",
    icon: ScanSearch,
  },
  {
    index: "03",
    label: "Templates",
    title: "Template Gallery",
    description:
      "Browse ATS-verified resume layouts, matching cover letters, and editorial folio styles.",
    href: "/templates",
    icon: LayoutTemplate,
  },
] as const;

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#FFFFFF] font-sans text-[#28252D]">
      <MarketingNavbar />

      <main
        data-testid="not-found-404-4"
        className="relative isolate flex-1 overflow-hidden border-b border-[#E6E1EC] px-4 py-14 sm:px-6 sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl">
          {/* Editorial 404 Masthead */}
          <div className="grid grid-cols-1 items-end gap-8 border-b border-[#E6E1EC] pb-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F4A8B]">
                <Compass className="h-3.5 w-3.5 text-[#5F4A8B]" strokeWidth={1.75} />
                <span>Index 404 · Route Not Found</span>
              </div>

              <h1 className="mt-5 mb-0 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#28252D] sm:text-6xl">
                This page stepped{" "}
                <span className="font-serif font-normal italic text-[#5F4A8B]">
                  off the career map.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#575163] sm:text-base">
                The address may have moved, expired, or never existed. Step back onto a verified Hirevix workspace below or return to the main showcase.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#5F4A8B] px-6 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#392A59]"
                >
                  <Home className="h-4 w-4" strokeWidth={1.75} />
                  <span>Return Home</span>
                </Link>
                <Link
                  href="/recommendations"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#28252D] no-underline transition-colors hover:border-[#5F4A8B]/40 hover:bg-[#F7F5F2]"
                >
                  <span>Recommendation Engine</span>
                </Link>
              </div>
            </div>

            <div className="flex items-end lg:col-span-4 lg:justify-end">
              <div className="inline-flex items-baseline gap-3 rounded-2xl border border-[#E6E1EC] bg-[#F7F5F2] px-6 py-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7E778B]">
                  HTTP
                </span>
                <span className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-[#5F4A8B] tabular-nums sm:text-6xl">
                  404
                </span>
              </div>
            </div>
          </div>

          {/* Three-Card Editorial Destination Grid (404-4) */}
          <div className="mt-10">
            <p className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7E778B]">
              Direct Workspaces · Choose Where to Continue
            </p>

            <div
              data-testid="not-found-card-grid"
              className="grid grid-cols-1 gap-5 md:grid-cols-3"
            >
              {DESTINATION_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.href}
                    href={card.href}
                    data-testid={`not-found-card-${card.index}`}
                    className="group flex flex-col justify-between gap-6 rounded-[20px] border border-[#E6E1EC] bg-[#FFFFFF] p-6 text-left no-underline shadow-[0_14px_34px_-26px_rgba(16,46,39,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5F4A8B]/50 hover:shadow-[0_20px_44px_-24px_rgba(16,46,39,0.25)] sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E6E1EC] bg-[#E8DFF0] text-[#5F4A8B]">
                          <Icon className="h-5 w-5" strokeWidth={1.7} />
                        </span>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#7E778B]">
                          {card.index} / {card.label}
                        </span>
                      </div>

                      <ArrowUpRight
                        className="h-4 w-4 text-[#7E778B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5F4A8B]"
                        strokeWidth={1.75}
                      />
                    </div>

                    <div>
                      <h2 className="m-0 font-display text-xl font-bold tracking-tight text-[#28252D] transition-colors group-hover:text-[#5F4A8B]">
                        {card.title}
                      </h2>
                      <p className="mt-2 mb-0 text-sm leading-relaxed text-[#575163]">
                        {card.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <HirevixFooter />
    </div>
  );
}
