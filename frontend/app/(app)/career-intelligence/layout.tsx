"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Cpu,
  ShieldCheck,
  Target,
  ArrowUpRight,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";

const SUB_TABS = [
  {
    id: "twin",
    label: "Career Digital Twin",
    href: "/career-intelligence/twin",
    icon: Cpu,
    badge: "Readiness Model",
  },
  {
    id: "passport",
    label: "Proof-of-Skill Passport",
    href: "/career-intelligence/passport",
    icon: ShieldCheck,
    badge: "Verifiable Evidence",
  },
  {
    id: "missions",
    label: "Adaptive Missions",
    href: "/career-intelligence/missions",
    icon: Target,
    badge: "Gap Closers",
  },
];

export default function CareerIntelligenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "";

  return (
    <HirevixAppShell>
      <div className="w-full bg-[#FAF8FF] min-h-[calc(100vh-64px)] py-6 sm:py-8">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 space-y-6">
          {/* ── Section Header ── */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E5EAF1] bg-white rounded-2xl p-6 shadow-2xs">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] text-[11px] font-bold tracking-wide uppercase">
                <Compass size={12} className="text-[#6941F5]" />
                <span>Evidence-Based Career OS</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17143F] tracking-tight">
                Career Intelligence Studio
              </h1>
              <p className="text-xs sm:text-sm text-[#51607A] max-w-2xl">
                Living career model evaluating multi-target role readiness, managing verifiable proof-of-skill evidence, and executing gap-closing milestones with zero hallucinated metrics.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/job-tailoring"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E5EAF1] text-xs font-bold text-[#172B45] hover:bg-[#F4F6F9] transition shadow-2xs no-underline"
              >
                <span>Job Tailoring</span>
                <ArrowUpRight size={13} className="text-[#536174]" />
              </Link>
            </div>
          </div>

          {/* ── Sub-Navigation Tabs ── */}
          <div className="flex items-center gap-2 border-b border-[#E5EAF1] pb-2 overflow-x-auto scrollbar-none">
            {SUB_TABS.map((tab) => {
              const active = pathname.startsWith(tab.href);
              const IconComp = tab.icon;

              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold transition-all no-underline shrink-0 ${
                    active
                      ? "bg-[#6941F5] text-white shadow-xs"
                      : "bg-white text-[#536174] border border-[#E5EAF1] hover:text-[#172B45] hover:bg-[#F4F6F9]"
                  }`}
                >
                  <IconComp className="w-4 h-4" />
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#F4F6F9] text-[#536174]"
                    }`}
                  >
                    {tab.badge}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* ── Main Tab Content ── */}
          <main>{children}</main>
        </div>
      </div>
    </HirevixAppShell>
  );
}
