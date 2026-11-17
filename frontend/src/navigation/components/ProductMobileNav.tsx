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
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFCF7]/95 backdrop-blur-md border-t border-[#E7E3F5] px-2 py-1 shadow-[0_-4px_16px_rgba(37,35,38,0.06)]">
        <div className="flex items-center justify-around">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeArea === tab.id;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`flex-1 flex flex-col items-center justify-center min-h-[46px] py-1 px-1 rounded-xl transition-colors no-underline ${
                  isActive ? "text-[#17143F]" : "text-[#6B6585] hover:text-[#1B1535]"
                }`}
              >
                <Icon size={19} className={isActive ? "text-[#17143F]" : "text-[#6B6585]"} />
                <span className={`text-[10px] tracking-tight mt-0.5 ${isActive ? "font-bold" : "font-medium"}`}>
                  {tab.label}
                </span>
                {isActive && (
                  <span className="w-1 h-1 rounded-full bg-[#6941F5] mt-0.5" />
                )}
              </Link>
            );
          })}

          {/* "More" Trigger */}
          <button
            type="button"
            onClick={() => setMoreSheetOpen(!moreSheetOpen)}
            className={`flex-1 flex flex-col items-center justify-center min-h-[46px] py-1 px-1 rounded-xl transition-colors cursor-pointer ${
              moreSheetOpen ? "text-[#17143F]" : "text-[#6B6585] hover:text-[#1B1535]"
            }`}
            aria-label="More navigation items"
          >
            <MoreHorizontal size={19} className={moreSheetOpen ? "text-[#17143F]" : "text-[#6B6585]"} />
            <span className={`text-[10px] tracking-tight mt-0.5 ${moreSheetOpen ? "font-bold" : "font-medium"}`}>
              More
            </span>
          </button>
        </div>
      </div>

      {/* ── More Sheet Overlay ── */}
      {moreSheetOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#1B1535]/40 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-150">
          <div className="bg-[#FFFCF7] rounded-t-3xl border-t border-[#E7E3F5] p-6 max-h-[80vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-200">
            {/* Grab handle */}
            <div className="w-12 h-1.5 rounded-full bg-[#E7E3F5] mx-auto mb-4" />

            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E7E3F5]">
              <span className="text-sm font-bold text-[#1B1535]">More Destinations</span>
              <button
                type="button"
                onClick={() => setMoreSheetOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#EEE9E0] text-[#6B6585] hover:text-[#6941F5] cursor-pointer transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pb-8">
              <Link
                href="/career-intelligence/twin"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#EBF1FA] border border-[#CFD7E2] text-xs font-semibold text-[#17143F] hover:bg-[#DDE8F6] transition-colors no-underline"
              >
                <BrainCircuit size={16} className="text-[#17143F]" />
                <span>Career Twin</span>
              </Link>

              <Link
                href="/career-intelligence/passport"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#E8F6EF] border border-[#BCE6D2] text-xs font-semibold text-[#1F8A5B] hover:bg-[#D6F0E3] transition-colors no-underline"
              >
                <ShieldCheck size={16} className="text-[#1F8A5B]" />
                <span>Skill Passport</span>
              </Link>

              <Link
                href="/career-intelligence/missions"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#FAF8FF] border border-[#D5D8FF] text-xs font-semibold text-[#6941F5] hover:bg-[#E2E5FF] transition-colors no-underline"
              >
                <Target size={16} className="text-[#6941F5]" />
                <span>Career Missions</span>
              </Link>

              <Link
                href="/job-tailoring"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#EEE9E0] border border-[#E7E3F5] text-xs font-semibold text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5] transition-colors no-underline"
              >
                <Layers size={16} className="text-[#17143F]" />
                <span>Tailor Resume</span>
              </Link>

              <Link
                href="/learning-hub"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#EEE9E0] border border-[#E7E3F5] text-xs font-semibold text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5] transition-colors no-underline"
              >
                <BookOpen size={16} className="text-[#17143F]" />
                <span>Learning Hub</span>
              </Link>

              <Link
                href="/tools"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#EEE9E0] border border-[#E7E3F5] text-xs font-semibold text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5] transition-colors no-underline"
              >
                <Layers size={16} className="text-[#17143F]" />
                <span>All Tools</span>
              </Link>

              <Link
                href="/templates"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#EEE9E0] border border-[#E7E3F5] text-xs font-semibold text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5] transition-colors no-underline"
              >
                <LayoutTemplate size={16} className="text-[#17143F]" />
                <span>Templates</span>
              </Link>

              <Link
                href="/saved-jobs"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#EEE9E0] border border-[#E7E3F5] text-xs font-semibold text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5] transition-colors no-underline"
              >
                <Bookmark size={16} className="text-[#17143F]" />
                <span>Saved Jobs</span>
              </Link>

              <Link
                href="/settings#notifications"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#EEE9E0] border border-[#E7E3F5] text-xs font-semibold text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5] transition-colors no-underline"
              >
                <Bell size={16} className="text-[#17143F]" />
                <span>Notifications</span>
              </Link>

              <Link
                href="/settings"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#EEE9E0] border border-[#E7E3F5] text-xs font-semibold text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5] transition-colors no-underline"
              >
                <Settings size={16} className="text-[#17143F]" />
                <span>Settings</span>
              </Link>

              <Link
                href="/contact"
                onClick={() => setMoreSheetOpen(false)}
                className="col-span-2 flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-[#EEE9E0] border border-[#E7E3F5] text-xs font-semibold text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5] transition-colors no-underline"
              >
                <HelpCircle size={16} className="text-[#17143F]" />
                <span>Help & Support</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductMobileNav;
