"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Sparkles,
  FileText,
  Mail,
  Share2,
  FolderKanban,
  FileBadge,
} from "lucide-react";

export type TemplatesHubTab =
  | "all"
  | "resume"
  | "cover-letter"
  | "branding"
  | "other-documents"
  | "job-description"
  | "summary";

interface TemplatesHubNavProps {
  activeTab: TemplatesHubTab;
  onSelect?: (tab: TemplatesHubTab) => void;
  counts?: Partial<Record<TemplatesHubTab, number>>;
}

export function TemplatesHubNav({
  activeTab,
  onSelect,
  counts,
}: TemplatesHubNavProps) {
  const normalizedActive =
    activeTab === "job-description" ? "other-documents" : activeTab;
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const activeEl = itemRefs.current[normalizedActive];
    if (!activeEl) return;
    try {
      activeEl.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    } catch {
      // ignore in non-DOM test environments
    }
  }, [normalizedActive]);

  const items: {
    id: TemplatesHubTab;
    label: string;
    shortLabel?: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    count?: number;
  }[] = [
    {
      id: "all",
      label: "All Templates",
      shortLabel: "All",
      href: "/templates",
      icon: Sparkles,
      count: counts?.all,
    },
    {
      id: "resume",
      label: "Resume",
      href: "/templates?category=resume",
      icon: FileText,
      count: counts?.resume,
    },
    {
      id: "cover-letter",
      label: "Cover Letter",
      href: "/templates?category=cover-letter",
      icon: Mail,
      count: counts?.["cover-letter"],
    },
    {
      id: "branding",
      label: "Personal Branding",
      shortLabel: "Branding",
      href: "/templates?category=branding",
      icon: Share2,
      count: counts?.branding,
    },
    {
      id: "other-documents",
      label: "Other Documents",
      shortLabel: "Other Docs",
      href: "/templates?category=other-documents",
      icon: FolderKanban,
      count: counts?.["other-documents"] ?? counts?.["job-description"],
    },
    ...(onSelect
      ? []
      : [
          {
            id: "summary" as TemplatesHubTab,
            label: "Profile Summaries",
            shortLabel: "Summaries",
            href: "/templates/professional-summary",
            icon: FileBadge,
          },
        ]),
  ];

  const setItemRef = (id: string) => (el: HTMLElement | null) => {
    itemRefs.current[id] = el;
  };

  return (
    <div className="w-full" data-testid="templates-label-bar-wrapper">
      <nav
        aria-label="Templates Marketplace Categories"
        data-testid="templates-category-bar"
        className="fixed top-[60px] lg:top-[64px] left-0 right-0 z-40 h-[56px] bg-[#F7F5F2]/95 backdrop-blur-md border-b border-[#E6E1EC] shadow-[0_6px_18px_-8px_rgba(95,74,139,0.14)]"
      >
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center">
          <div
            role="tablist"
            aria-label="Document template categories"
            className="flex items-center gap-1.5 w-full overflow-x-auto no-scrollbar snap-x snap-mandatory py-1"
          >
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = normalizedActive === item.id;
              const baseClass = `inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold whitespace-nowrap shrink-0 snap-center border transition-all duration-150 ${
                isActive
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-[0_4px_12px_-4px_rgba(95,74,139,0.45)]"
                  : "bg-white text-[#575163] border-[#E6E1EC] hover:text-[#28252D] hover:border-[#CBBCE2] hover:bg-[#FAF8FD]"
              }`;

              const content = (
                <>
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                      isActive ? "text-[#FEF8D4]" : "text-[#5F4A8B]"
                    }`}
                  />
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="sm:hidden">{item.shortLabel || item.label}</span>
                  {item.count !== undefined && (
                    <span
                      className={`ml-0.5 px-1.5 py-0.5 rounded-full font-mono text-[10px] leading-none tabular-nums font-bold ${
                        isActive
                          ? "bg-[#FEF8D4] text-[#49376F]"
                          : "bg-[#F3EEF8] text-[#5F4A8B]"
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </>
              );

              if (onSelect) {
                return (
                  <button
                    key={item.id}
                    ref={setItemRef(item.id)}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`templates-tab-${item.id}`}
                    onClick={() => onSelect(item.id)}
                    className={`${baseClass} cursor-pointer`}
                  >
                    {content}
                  </button>
                );
              }

              return (
                <Link
                  key={item.id}
                  ref={setItemRef(item.id)}
                  href={item.href}
                  data-testid={`templates-tab-${item.id}`}
                  className={`${baseClass} no-underline`}
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
      <div className="h-[56px] w-full shrink-0" aria-hidden="true" />
    </div>
  );
}
