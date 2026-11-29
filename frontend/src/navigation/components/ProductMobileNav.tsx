"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  Compass,
  Briefcase,
  Mic,
  MoreHorizontal,
  BookOpen,
  LayoutTemplate,
  Bookmark,
  Bell,
  Settings,
  HelpCircle,
  X,
  Layers,
  BrainCircuit,
  ShieldCheck,
  Target,
} from "lucide-react";
import { ProductArea } from "../types";

interface ProductMobileNavProps {
  activeArea: ProductArea;
}

export function ProductMobileNav({ activeArea }: ProductMobileNavProps) {
  const pathname = usePathname() || "";
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

  const mainTabs = [
    { id: "resume", label: "Resume", href: "/resume-ai", icon: FileText },
    { id: "career", label: "Career", href: "/career-path", icon: Compass },
    { id: "jobs", label: "Jobs", href: "/jobs", icon: Briefcase },
    { id: "interview", label: "Interview", href: "/interview", icon: Mic },
  ];

  return (
    <>
      {/* ── Fixed Bottom Navigation Bar (44px+ touch targets) ── */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-2 py-1 pb-[calc(0.35rem+env(safe-area-inset-bottom,0px))] shadow-[0_-4px_16px_rgba(15,23,42,0.06)]">
        <div className="flex items-center justify-around">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeArea === tab.id;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`flex-1 flex flex-col items-center justify-center min-h-[48px] py-1 px-1 rounded-xl transition-colors no-underline ${
                  isActive ? "text-[#0F172A] bg-[#F1F5F9]" : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                <Icon size={19} className={isActive ? "text-[#2563EB]" : "text-[#64748B]"} />
                <span className={`text-[10.5px] tracking-tight mt-0.5 ${isActive ? "font-bold" : "font-medium"}`}>
                  {tab.label}
                </span>
                {isActive && (
                  <span className="w-1 h-1 rounded-full bg-[#2563EB] mt-0.5" />
                )}
              </Link>
            );
          })}

          {/* "More" Trigger */}
          <button
            type="button"
            onClick={() => setMoreSheetOpen(!moreSheetOpen)}
            className={`flex-1 flex flex-col items-center justify-center min-h-[48px] py-1 px-1 rounded-xl transition-colors cursor-pointer ${
              moreSheetOpen ? "text-[#0F172A] bg-[#F1F5F9]" : "text-[#64748B] hover:text-[#0F172A]"
            }`}
            aria-label="More navigation items"
          >
            <MoreHorizontal size={19} className={moreSheetOpen ? "text-[#2563EB]" : "text-[#64748B]"} />
            <span className={`text-[10.5px] tracking-tight mt-0.5 ${moreSheetOpen ? "font-bold" : "font-medium"}`}>
              More
            </span>
          </button>
        </div>
      </div>

      {/* ── More Sheet Overlay ── */}
      {moreSheetOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-150">
          <div className="bg-white rounded-t-3xl border-t border-[#E2E8F0] p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] max-h-[82vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-200">
            {/* Grab handle */}
            <div className="w-12 h-1.5 rounded-full bg-[#CBD5E1] mx-auto mb-4" />

            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E2E8F0]">
              <span className="text-sm font-bold text-[#0F172A]">More Destinations</span>
              <button
                type="button"
                onClick={() => setMoreSheetOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A] cursor-pointer transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pb-6">
              <Link
                href="/career-intelligence/twin"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-semibold text-[#0F172A] hover:bg-blue-100/70 transition-colors no-underline"
              >
                <BrainCircuit size={16} className="text-[#2563EB]" />
                <span>Career Twin</span>
              </Link>

              <Link
                href="/career-intelligence/passport"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-semibold text-[#065F46] hover:bg-emerald-100/70 transition-colors no-underline"
              >
                <ShieldCheck size={16} className="text-[#059669]" />
                <span>Skill Passport</span>
              </Link>

              <Link
                href="/career-intelligence/missions"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-xs font-semibold text-[#92400E] hover:bg-amber-100/70 transition-colors no-underline"
              >
                <Target size={16} className="text-[#D97706]" />
                <span>Career Missions</span>
              </Link>

              <Link
                href="/job-tailoring"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors no-underline"
              >
                <Layers size={16} className="text-[#0D9488]" />
                <span>Tailor Resume</span>
              </Link>

              <Link
                href="/learning-hub"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors no-underline"
              >
                <BookOpen size={16} className="text-[#2563EB]" />
                <span>Learning Hub</span>
              </Link>

              <Link
                href="/tools"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors no-underline"
              >
                <Layers size={16} className="text-[#0F172A]" />
                <span>All Tools</span>
              </Link>

              <Link
                href="/templates"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors no-underline"
              >
                <LayoutTemplate size={16} className="text-[#059669]" />
                <span>Templates</span>
              </Link>

              <Link
                href="/saved-jobs"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors no-underline"
              >
                <Bookmark size={16} className="text-[#0D9488]" />
                <span>Saved Jobs</span>
              </Link>

              <Link
                href="/settings#notifications"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors no-underline"
              >
                <Bell size={16} className="text-[#475569]" />
                <span>Notifications</span>
              </Link>

              <Link
                href="/settings"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors no-underline"
              >
                <Settings size={16} className="text-[#475569]" />
                <span>Settings</span>
              </Link>

              <Link
                href="/contact"
                onClick={() => setMoreSheetOpen(false)}
                className="col-span-2 flex items-center gap-2.5 min-h-[46px] p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] transition-colors no-underline"
              >
                <HelpCircle size={16} className="text-[#2563EB]" />
                <span>Help &amp; Support</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductMobileNav;
