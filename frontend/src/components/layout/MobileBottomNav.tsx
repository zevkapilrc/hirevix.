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
} from "lucide-react";
import { useNavigationContext } from "@/src/navigation/useNavigationContext";

export function MobileBottomNav() {
  const { mode, activeProductArea } = useNavigationContext();
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

  // Strictly only show on internal product pages
  if (mode !== "product") {
    return null;
  }

  const mainTabs = [
    { id: "resume", label: "Resume", href: "/resume-ai", icon: FileText },
    { id: "career", label: "Career", href: "/career-path", icon: Compass },
    { id: "jobs", label: "Jobs", href: "/jobs", icon: Briefcase },
    { id: "interview", label: "Interview", href: "/interview", icon: Mic },
  ];

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[var(--hx-nav-bg)] backdrop-blur-lg border-t border-[var(--hx-nav-border)] py-1 px-2 shadow-lg shadow-black/8">
        <nav className="flex items-center justify-around" aria-label="Mobile Product Navigation">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeProductArea === tab.id;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-lg transition-colors no-underline ${
                  isActive ? "text-[var(--hx-primary)]" : "text-[var(--hx-text-2)] hover:text-[var(--hx-text)]"
                }`}
              >
                <Icon size={19} className={isActive ? "text-[var(--hx-primary)]" : "text-[var(--hx-text-muted)]"} />
                <span className={`text-[10px] tracking-tight mt-0.5 ${isActive ? "font-bold" : "font-medium"}`}>
                  {tab.label}
                </span>
                {isActive && (
                  <span className="w-1 h-1 rounded-full bg-[var(--hx-primary)] mt-0.5" />
                )}
              </Link>
            );
          })}

          {/* More Sheet Trigger */}
          <button
            type="button"
            onClick={() => setMoreSheetOpen(!moreSheetOpen)}
            className={`flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-lg transition-colors cursor-pointer ${
              moreSheetOpen ? "text-[var(--hx-primary)]" : "text-[var(--hx-text-2)] hover:text-[var(--hx-text)]"
            }`}
            aria-label="More navigation items"
          >
            <MoreHorizontal size={19} className={moreSheetOpen ? "text-[var(--hx-primary)]" : "text-[var(--hx-text-muted)]"} />
            <span className={`text-[10px] tracking-tight mt-0.5 ${moreSheetOpen ? "font-bold" : "font-medium"}`}>
              More
            </span>
          </button>
        </nav>
      </div>

      {/* More Sheet */}
      {moreSheetOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-150">
          <div className="bg-white rounded-t-3xl border-t border-[var(--hx-border)] p-6 max-h-[80vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--hx-border)]">
              <span className="text-sm font-bold text-[var(--hx-text)]">More Destinations</span>
              <button
                type="button"
                onClick={() => setMoreSheetOpen(false)}
                className="p-1.5 rounded-full hover:bg-[var(--hx-primary-soft)] text-[var(--hx-text-2)] cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pb-8">
              <Link
                href="/learning-hub"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--hx-card)] border border-[var(--hx-border)] text-xs font-semibold text-[var(--hx-text)] hover:bg-[var(--hx-learning-bg)] hover:text-[var(--hx-learning)] no-underline"
              >
                <BookOpen size={16} className="text-[var(--hx-learning)]" />
                <span>Learning Hub</span>
              </Link>

              <Link
                href="/tools"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--hx-card)] border border-[var(--hx-border)] text-xs font-semibold text-[var(--hx-text)] hover:bg-[var(--hx-career-bg)] hover:text-[var(--hx-career)] no-underline"
              >
                <Layers size={16} className="text-[var(--hx-career)]" />
                <span>Career Tools</span>
              </Link>

              <Link
                href="/templates"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--hx-card)] border border-[var(--hx-border)] text-xs font-semibold text-[var(--hx-text)] hover:bg-[var(--hx-templates-bg)] hover:text-[var(--hx-templates)] no-underline"
              >
                <LayoutTemplate size={16} className="text-[var(--hx-templates)]" />
                <span>Templates</span>
              </Link>

              <Link
                href="/saved-jobs"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--hx-card)] border border-[var(--hx-border)] text-xs font-semibold text-[var(--hx-text)] hover:bg-[var(--hx-jobs-bg)] hover:text-[var(--hx-jobs)] no-underline"
              >
                <Bookmark size={16} className="text-[var(--hx-jobs)]" />
                <span>Saved Jobs</span>
              </Link>

              <Link
                href="/settings"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--hx-card)] border border-[var(--hx-border)] text-xs font-semibold text-[var(--hx-text)] hover:bg-[var(--hx-primary-soft)] hover:text-[var(--hx-primary)] no-underline"
              >
                <Settings size={16} className="text-[var(--hx-primary)]" />
                <span>Settings</span>
              </Link>

              <Link
                href="/contact"
                onClick={() => setMoreSheetOpen(false)}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--hx-card)] border border-[var(--hx-border)] text-xs font-semibold text-[var(--hx-text)] hover:bg-[var(--hx-primary-soft)] hover:text-[var(--hx-primary)] no-underline"
              >
                <HelpCircle size={16} className="text-[var(--hx-primary)]" />
                <span>Help & Support</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MobileBottomNav;
