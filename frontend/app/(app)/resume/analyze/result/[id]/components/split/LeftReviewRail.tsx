"use client";

import React from "react";
import {
  FileText,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Trophy,
  Layout,
  Code,
  Tag,
  Zap,
  TrendingUp,
  Cpu,
  Layers,
  Target,
} from "lucide-react";
import {
  CategoryGroupId,
  SectionKey,
  REVIEW_NAV_GROUPS,
  ReviewNavItem,
} from "../../data/mockSplitViewData";

interface LeftReviewRailProps {
  selectedSection: SectionKey;
  onSelectSection: (sectionKey: SectionKey, groupId: CategoryGroupId) => void;
  openIssueCountBySection: Record<string, number>;
}

export function LeftReviewRail({
  selectedSection,
  onSelectSection,
  openIssueCountBySection,
}: LeftReviewRailProps) {
  // Helper for row icons
  const getNavIcon = (id: string) => {
    switch (id) {
      case "nav-summary":
        return <FileText className="w-3.5 h-3.5" />;
      case "nav-exp":
        return <Briefcase className="w-3.5 h-3.5" />;
      case "nav-edu":
        return <GraduationCap className="w-3.5 h-3.5" />;
      case "nav-proj":
        return <FolderGit2 className="w-3.5 h-3.5" />;
      case "nav-achieve":
        return <Trophy className="w-3.5 h-3.5" />;
      case "nav-struct":
      case "nav-parsing":
        return <Layout className="w-3.5 h-3.5" />;
      case "nav-format":
        return <Code className="w-3.5 h-3.5" />;
      case "nav-kw":
        return <Tag className="w-3.5 h-3.5" />;
      case "nav-verbs":
      case "nav-metrics":
      case "nav-clarity":
        return <TrendingUp className="w-3.5 h-3.5" />;
      case "nav-tech-skills":
      case "nav-soft-skills":
      case "nav-miss-skills":
        return <Cpu className="w-3.5 h-3.5" />;
      case "nav-jd":
        return <Target className="w-3.5 h-3.5" />;
      default:
        return <Layers className="w-3.5 h-3.5" />;
    }
  };

  return (
    <nav
      className="w-full lg:w-[22%] xl:w-[20%] shrink-0 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto bg-[#FFFFFF] border-r border-[#E6E1EC] p-3.5 sm:p-4 space-y-5 select-none"
      aria-label="Review Navigation"
    >
      <div className="flex items-center justify-between pb-1 px-1">
        <h2 className="text-xs font-bold uppercase tracking-wider text-navy-900">
          Review
        </h2>
        <span className="text-[11px] text-[#7E778B]">Audit Rail</span>
      </div>

      <div className="space-y-4">
        {REVIEW_NAV_GROUPS.map((grp) => (
          <div key={grp.groupId} className="space-y-1">
            <div className="text-[11px] font-semibold text-[#7E778B] uppercase tracking-wider px-2 py-0.5">
              {grp.title}
            </div>

            <div className="space-y-0.5">
              {grp.items.map((item: ReviewNavItem) => {
                const isSelected = selectedSection === item.sectionKey;
                const dynamicCount = openIssueCountBySection[item.sectionKey] ?? item.issueCount;

                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectSection(item.sectionKey, item.groupId)}
                    className={`w-full text-left rounded-md px-2.5 py-1.5 transition-all text-xs flex items-center justify-between group cursor-pointer ${
                      isSelected
                        ? "bg-[#FFFFFF] text-[#5F4A8B] font-bold border-l-2 border-[#5F4A8B] pl-2"
                        : "text-[#7E778B] hover:bg-[#FFFFFF] hover:text-navy-900 font-medium"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`shrink-0 ${
                          isSelected ? "text-[#5F4A8B]" : "text-[#7E778B] group-hover:text-navy-900"
                        }`}
                      >
                        {getNavIcon(item.id)}
                      </span>
                      <span className="truncate">{item.name}</span>
                    </div>

                    {dynamicCount > 0 && (
                      <span
                        className={`font-mono text-[11px] px-1.5 py-0.2 rounded ${
                          isSelected
                            ? "bg-[#5F4A8B] text-white font-bold"
                            : "bg-[#E6E1EC] text-[#7E778B] font-medium"
                        }`}
                      >
                        {dynamicCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}
