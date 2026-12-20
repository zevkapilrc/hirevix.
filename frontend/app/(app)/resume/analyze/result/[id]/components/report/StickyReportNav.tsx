"use client";

import React from "react";
import {
  Activity,
  FileCheck,
  LayoutGrid,
  ShieldCheck,
  Eye,
  TrendingUp,
  Award,
  Target,
  ListTodo,
} from "lucide-react";

interface NavSection {
  id: string;
  label: string;
  icon: React.ElementType;
}

const NAV_SECTIONS: NavSection[] = [
  { id: "overview", label: "Health Overview", icon: Activity },
  { id: "content", label: "Content & Impact", icon: FileCheck },
  { id: "sections", label: "Structure", icon: LayoutGrid },
  { id: "ats", label: "ATS Essentials", icon: ShieldCheck },
  { id: "recruiter", label: "Recruiter 6s", icon: Eye },
  { id: "career", label: "Seniority Signals", icon: TrendingUp },
  { id: "skills", label: "Skills Taxonomy", icon: Award },
  { id: "tailoring", label: "Job Tailoring", icon: Target },
  { id: "action-plan", label: "Action Roadmap", icon: ListTodo },
];

interface StickyReportNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function StickyReportNav({ activeSection, onNavigate }: StickyReportNavProps) {
  return (
    <nav
      className="sticky top-14 z-30 bg-[#FFFFFF]/95  border-b border-[#E6E1EC] px-4 sm:px-6 select-none shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
      aria-label="Report table of contents"
    >
      <div className="max-w-5xl mx-auto flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-2">
        {NAV_SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          const Icon = sec.icon;

          return (
            <button
              key={sec.id}
              onClick={() => onNavigate(sec.id)}
              className={`inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? "bg-[#FFFFFF] text-[#5F4A8B] border border-[#DBEAFE] shadow-2xs"
                  : "text-[#7E778B] hover:text-navy-900 hover:bg-[#FFFFFF] border border-transparent"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#5F4A8B]" : "text-[#7E778B]"}`} />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
