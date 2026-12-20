"use client";

import React, { useState } from "react";
import {
  X,
  RotateCcw,
  Search,
  Check,
  ChevronDown,
  ChevronUp,
  MapPin,
  Briefcase,
  Layers,
  Sparkles,
  Calendar,
  Building2,
  DollarSign,
} from "lucide-react";

export interface FilterState {
  workModes: string[];
  jobTypes: string[];
  experienceLevels: string[];
  selectedSkills: string[];
  locations: string[];
  datePosted: string;
  minSalary?: number;
}

interface JobFilterSidebarProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onReset: () => void;
  availableSkills?: string[];
  availableLocations?: string[];
  totalJobsCount: number;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

const COMMON_SKILLS = [
  "Python",
  "Machine Learning",
  "SQL",
  "React",
  "FastAPI",
  "TypeScript",
  "Docker",
  "AWS",
  "PyTorch",
  "Node.js",
  "Git",
  "PostgreSQL",
];

const WORK_MODES = [
  { id: "Remote", label: "Remote Only" },
  { id: "Hybrid", label: "Hybrid" },
  { id: "On-site", label: "On-site" },
];

const JOB_TYPES = [
  { id: "Full-time", label: "Full-Time" },
  { id: "Internship", label: "Internship" },
  { id: "Part-time", label: "Part-Time" },
  { id: "Contract", label: "Contract" },
];

const EXPERIENCE_LEVELS = [
  { id: "Entry level", label: "Entry Level (0-2 yrs)" },
  { id: "Associate", label: "Associate / Junior" },
  { id: "Mid level", label: "Mid Level (2-5 yrs)" },
  { id: "Senior", label: "Senior (5+ yrs)" },
  { id: "Lead", label: "Lead / Principal" },
];

const DATE_POSTED_OPTIONS = [
  { id: "any", label: "Any time" },
  { id: "today", label: "Past 24 hours" },
  { id: "3d", label: "Past 3 days" },
  { id: "7d", label: "Past week" },
  { id: "30d", label: "Past month" },
];

export const JobFilterSidebar: React.FC<JobFilterSidebarProps> = ({
  filters,
  onFilterChange,
  onReset,
  availableSkills = COMMON_SKILLS,
  availableLocations = ["Chennai", "Bengaluru", "Hyderabad", "Pune", "Mumbai", "Delhi NCR"],
  totalJobsCount,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const [skillSearch, setSkillSearch] = useState("");
  const [isSkillsExpanded, setIsSkillsExpanded] = useState(false);

  // Active filter count calculation
  const activeCount =
    filters.workModes.length +
    filters.jobTypes.length +
    filters.experienceLevels.length +
    filters.selectedSkills.length +
    filters.locations.length +
    (filters.datePosted && filters.datePosted !== "any" ? 1 : 0);

  const toggleArrayItem = (key: keyof FilterState, item: string) => {
    const current = (filters[key] as string[]) || [];
    const updated = current.includes(item)
      ? current.filter((x) => x !== item)
      : [...current, item];
    onFilterChange({ ...filters, [key]: updated });
  };

  const filteredSkillList = availableSkills.filter((sk) =>
    sk.toLowerCase().includes(skillSearch.toLowerCase())
  );
  const displayedSkills = isSkillsExpanded
    ? filteredSkillList
    : filteredSkillList.slice(0, 6);

  const filterContent = (
    <div className="space-y-6 text-xs text-[#7E778B]">
      {/* ── WORK MODE ── */}
      <div className="space-y-2.5">
        <label className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <MapPin size={13} className="text-[#28252D]" />
          <span>Work Mode</span>
        </label>
        <div className="space-y-1.5">
          {WORK_MODES.map((wm) => {
            const checked = filters.workModes.includes(wm.id);
            return (
              <label
                key={wm.id}
                className="flex items-center justify-between py-1 px-1.5 rounded-lg hover:bg-[#F7F5F2]/40 cursor-pointer select-none transition"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition ${
                      checked
                        ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                        : "border-[#E6E1EC] bg-[#FFFFFF]"
                    }`}
                  >
                    {checked && <Check size={11} strokeWidth={3} />}
                  </div>
                  <span className="font-medium text-[#28252D]">{wm.label}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* ── LOCATIONS ── */}
      <div className="space-y-2.5 pt-4 border-t border-[#E6E1EC]">
        <label className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Building2 size={13} className="text-[#28252D]" />
          <span>Location</span>
        </label>
        <div className="space-y-1.5">
          {availableLocations.map((loc) => {
            const checked = filters.locations.includes(loc);
            return (
              <label
                key={loc}
                className="flex items-center justify-between py-1 px-1.5 rounded-lg hover:bg-[#F7F5F2]/40 cursor-pointer select-none transition"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition ${
                      checked
                        ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                        : "border-[#E6E1EC] bg-[#FFFFFF]"
                    }`}
                  >
                    {checked && <Check size={11} strokeWidth={3} />}
                  </div>
                  <span className="font-medium text-[#28252D]">{loc}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* ── JOB TYPE ── */}
      <div className="space-y-2.5 pt-4 border-t border-[#E6E1EC]">
        <label className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Briefcase size={13} className="text-[#28252D]" />
          <span>Job Type</span>
        </label>
        <div className="space-y-1.5">
          {JOB_TYPES.map((jt) => {
            const checked = filters.jobTypes.includes(jt.id);
            return (
              <label
                key={jt.id}
                onClick={() => toggleArrayItem("jobTypes", jt.id)}
                className="flex items-center justify-between py-1 px-1.5 rounded-lg hover:bg-[#F7F5F2]/40 cursor-pointer select-none transition"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition ${
                      checked
                        ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                        : "border-[#E6E1EC] bg-[#FFFFFF]"
                    }`}
                  >
                    {checked && <Check size={11} strokeWidth={3} />}
                  </div>
                  <span className="font-medium text-[#28252D]">{jt.label}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* ── EXPERIENCE LEVEL ── */}
      <div className="space-y-2.5 pt-4 border-t border-[#E6E1EC]">
        <label className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Layers size={13} className="text-[#28252D]" />
          <span>Experience Level</span>
        </label>
        <div className="space-y-1.5">
          {EXPERIENCE_LEVELS.map((exp) => {
            const checked = filters.experienceLevels.includes(exp.id);
            return (
              <label
                key={exp.id}
                onClick={() => toggleArrayItem("experienceLevels", exp.id)}
                className="flex items-center justify-between py-1 px-1.5 rounded-lg hover:bg-[#F7F5F2]/40 cursor-pointer select-none transition"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition ${
                      checked
                        ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                        : "border-[#E6E1EC] bg-[#FFFFFF]"
                    }`}
                  >
                    {checked && <Check size={11} strokeWidth={3} />}
                  </div>
                  <span className="font-medium text-[#28252D]">{exp.label}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* ── KEY SKILLS (Searchable multi-select) ── */}
      <div className="space-y-2.5 pt-4 border-t border-[#E6E1EC]">
        <label className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Sparkles size={13} className="text-[#28252D]" />
            <span>Key Skills</span>
          </span>
          {filters.selectedSkills.length > 0 && (
            <span className="text-[10px] text-[#28252D] font-bold">
              {filters.selectedSkills.length} selected
            </span>
          )}
        </label>

        {/* Skill Search Input */}
        <div className="relative">
          <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#7E778B]" />
          <input
            type="text"
            value={skillSearch}
            onChange={(e) => setSkillSearch(e.target.value)}
            placeholder="Search skills..."
            className="w-full pl-7 pr-2.5 py-1.5 rounded-lg bg-[#F7F5F2]/30 border border-[#E6E1EC] text-xs text-[#28252D] placeholder:text-[#7E778B] outline-none focus:border-[#000000] transition"
          />
        </div>

        {/* Skill Checkboxes */}
        <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
          {displayedSkills.map((skill) => {
            const checked = filters.selectedSkills.includes(skill);
            return (
              <label
                key={skill}
                onClick={() => toggleArrayItem("selectedSkills", skill)}
                className="flex items-center justify-between py-1 px-1.5 rounded-lg hover:bg-[#F7F5F2]/40 cursor-pointer select-none transition"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition ${
                      checked
                        ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                        : "border-[#E6E1EC] bg-[#FFFFFF]"
                    }`}
                  >
                    {checked && <Check size={11} strokeWidth={3} />}
                  </div>
                  <span className="font-medium text-[#28252D]">{skill}</span>
                </div>
              </label>
            );
          })}
        </div>

        {filteredSkillList.length > 6 && (
          <button
            onClick={() => setIsSkillsExpanded(!isSkillsExpanded)}
            className="text-[11px] font-bold text-[#28252D] hover:underline flex items-center gap-1 cursor-pointer pt-1"
          >
            {isSkillsExpanded ? (
              <>
                <span>Show less</span>
                <ChevronUp size={12} />
              </>
            ) : (
              <>
                <span>+ {filteredSkillList.length - 6} more skills</span>
                <ChevronDown size={12} />
              </>
            )}
          </button>
        )}
      </div>

      {/* ── DATE POSTED ── */}
      <div className="space-y-2.5 pt-4 border-t border-[#E6E1EC]">
        <label className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Calendar size={13} className="text-[#28252D]" />
          <span>Date Posted</span>
        </label>
        <div className="space-y-1.5">
          {DATE_POSTED_OPTIONS.map((dp) => {
            const isSelected = (filters.datePosted || "any") === dp.id;
            return (
              <label
                key={dp.id}
                onClick={() => onFilterChange({ ...filters, datePosted: dp.id })}
                className="flex items-center gap-2 py-1 px-1.5 rounded-lg hover:bg-[#F7F5F2]/40 cursor-pointer select-none transition"
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition ${
                    isSelected
                      ? "border-[#5F4A8B] bg-[#FFFFFF] ring-2 ring-[#5F4A8B]/25"
                      : "border-[#E6E1EC] bg-[#FFFFFF]"
                  }`}
                >
                  {isSelected && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
                  )}
                </div>
                <span className="font-medium text-[#28252D]">{dp.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* ── DESKTOP FILTER SIDEBAR (240px - 260px) ── */}
      <aside className="hidden lg:block w-64 shrink-0 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-2xs space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-[#E6E1EC]">
          <div className="flex items-center gap-2">
            <h3 className="font-extrabold text-sm text-[#28252D]">Filters</h3>
            {activeCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#5F4A8B] text-white text-[11px] font-bold">
                {activeCount}
              </span>
            )}
          </div>
          {activeCount > 0 && (
            <button
              onClick={onReset}
              className="text-xs font-semibold text-[#7E778B] hover:text-[#28252D] flex items-center gap-1 transition cursor-pointer"
            >
              <RotateCcw size={11} />
              <span>Clear all</span>
            </button>
          )}
        </div>

        {/* Content */}
        {filterContent}
      </aside>

      {/* ── MOBILE TOUCH DRAWER / BOTTOM SHEET ── */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-[#000000]/50  animate-fadeIn">
          <div
            className="w-full bg-[#FFFFFF] rounded-t-3xl max-h-[85vh] flex flex-col shadow-2xl animate-slideUp overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Header */}
            <div className="p-4 border-b border-[#E6E1EC] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-[#28252D]">Filter Opportunities</h3>
                {activeCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#5F4A8B] text-white text-xs font-bold">
                    {activeCount}
                  </span>
                )}
              </div>
              <button
                onClick={onCloseMobile}
                className="p-1.5 rounded-full hover:bg-[#F7F5F2] text-[#7E778B] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Filters */}
            <div className="p-5 overflow-y-auto flex-1">{filterContent}</div>

            {/* Mobile Action Bar */}
            <div className="p-4 border-t border-[#E6E1EC] bg-[#F7F5F2]/40 flex items-center gap-3">
              <button
                onClick={onReset}
                className="flex-1 py-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] text-xs font-bold hover:bg-[#F7F5F2]/40 transition cursor-pointer"
              >
                Reset All
              </button>
              <button
                onClick={onCloseMobile}
                className="flex-2 py-3 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition shadow-xs cursor-pointer"
              >
                Show Results
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
