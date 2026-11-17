"use client";

import React from "react";
import {
  User,
  GraduationCap,
  Briefcase,
  Target,
  MapPin,
  Sparkles,
  ChevronDown,
  Layers,
  Award,
  CheckCircle2,
} from "lucide-react";
import { PersonalizedCareerPath } from "@/src/store/useCareerProfileStore";

interface PersonalCareerSnapshotProps {
  candidateName: string;
  currentRole: string;
  domainStream: string;
  careerLevel: string;
  experienceYears?: number;
  isFresher?: boolean;
  educationSummary: string;
  targetRole: string;
  preferredLocation: string;
  preferredWorkMode: string;
  topSkills: string[];
  personalizedPaths: PersonalizedCareerPath[];
  isRoleDropdownOpen: boolean;
  setIsRoleDropdownOpen: (open: boolean) => void;
  onSelectPath: (path: PersonalizedCareerPath) => void;
}

export function PersonalCareerSnapshot({
  candidateName,
  currentRole,
  domainStream,
  careerLevel,
  experienceYears,
  isFresher,
  educationSummary,
  targetRole,
  preferredLocation,
  preferredWorkMode,
  topSkills,
  personalizedPaths,
  isRoleDropdownOpen,
  setIsRoleDropdownOpen,
  onSelectPath,
}: PersonalCareerSnapshotProps) {
  return (
    <section className="bg-white rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#17143F] mb-1">
            <User size={13} />
            <span>Profile Telemetry</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
            Your Personal Career Snapshot
          </h2>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Derived from your verified resume &amp; academic background
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        
        {/* Col 1: Domain & Level */}
        <div className="space-y-3 p-4.5 rounded-2xl bg-[#F4F6F9] border border-slate-200/80">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <Layers size={14} className="text-[#17143F]" />
            <span>Domain &amp; Discipline</span>
          </div>

          <div>
            <div className="text-base font-black text-slate-900 leading-tight">
              {domainStream || "Universal Discipline"}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Level: <strong className="text-slate-800 font-bold">{careerLevel || (isFresher ? "Entry Level / Fresher" : "Experienced")}</strong>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-600 flex items-center gap-1.5">
            <GraduationCap size={13} className="text-slate-400 shrink-0" />
            <span className="truncate">{educationSummary || "Verified Degree"}</span>
          </div>
        </div>

        {/* Col 2: Active Target Role Selector */}
        <div className="space-y-3 p-4.5 rounded-2xl bg-[#F4F6F9] border border-slate-200/80 relative">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <Target size={14} className="text-[#17143F]" />
            <span>Active Target Role</span>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#6941F5] text-xs font-bold text-[#17143F] shadow-xs flex items-center justify-between gap-2 hover:bg-[#FAF8FF]/50 transition cursor-pointer"
            >
              <span className="truncate">{targetRole}</span>
              <ChevronDown size={14} className={`shrink-0 transition-transform duration-200 ${isRoleDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Options */}
            {isRoleDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#E5E7EB] rounded-2xl shadow-xl z-50 p-2.5 space-y-1 max-h-60 overflow-y-auto">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                  Select Focus Pathway ({personalizedPaths.length} Available)
                </div>
                {personalizedPaths.map((p) => {
                  const isSelected = p.title.toLowerCase() === targetRole.toLowerCase();
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSelectPath(p)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center justify-between border-none bg-transparent cursor-pointer ${
                        isSelected
                          ? "bg-[#FAF8FF] text-[#17143F] font-bold"
                          : "text-slate-700 hover:bg-[#F4F6F9] hover:text-[#6941F5]"
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="truncate">{p.title}</div>
                        <div className="text-[10px] text-slate-400 font-normal">{p.domain}</div>
                      </div>
                      <span className="text-[11px] font-bold text-emerald-700 shrink-0">{p.matchScore}%</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-500">
            Click to switch target trajectory
          </div>
        </div>

        {/* Col 3: Experience & Location */}
        <div className="space-y-3 p-4.5 rounded-2xl bg-[#F4F6F9] border border-slate-200/80">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <Briefcase size={14} className="text-[#17143F]" />
            <span>Experience &amp; Market</span>
          </div>

          <div>
            <div className="text-base font-black text-slate-900 leading-tight">
              {isFresher || (experienceYears ?? 0) === 0 ? "Fresher / Entry" : `${experienceYears} Years Exp`}
            </div>
            <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              <MapPin size={12} className="text-slate-400" />
              <span>{preferredLocation || "Bengaluru / Remote"}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-600">
            Mode: <strong className="text-slate-800">{preferredWorkMode || "Hybrid & Remote"}</strong>
          </div>
        </div>

        {/* Col 4: Top Verified Skills */}
        <div className="space-y-3 p-4.5 rounded-2xl bg-[#F4F6F9] border border-slate-200/80">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <Sparkles size={14} className="text-purple-600" />
            <span>Top Verified Skills</span>
          </div>

          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
            {topSkills.length > 0 ? (
              topSkills.slice(0, 6).map((sk, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-800 text-[11px] font-semibold shadow-2xs"
                >
                  ✓ {sk}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">No skills extracted yet</span>
            )}
          </div>

          <div className="pt-2 border-t border-slate-200/60 text-[11px] text-emerald-700 font-bold flex items-center gap-1">
            <CheckCircle2 size={12} />
            <span>{topSkills.length} Total Verified Signals</span>
          </div>
        </div>

      </div>
    </section>
  );
}
