"use client";

import React from "react";
import {
  MapPin,
  Briefcase,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  ArrowRight,
  Clock,
} from "lucide-react";
import { NormalizedJob } from "@/src/lib/services/universalJobService";
import { MatchBreakdownDetail } from "@/src/modules/jobs/services/jobIntelligenceEngine";

interface JobCardProps {
  job: NormalizedJob & { calculatedMatch?: MatchBreakdownDetail };
  isSelected: boolean;
  isSaved: boolean;
  onSelect: () => void;
  onToggleSave: (e: React.MouseEvent) => void;
  onExplainMatch?: (e: React.MouseEvent) => void;
  onApplyClick?: (e: React.MouseEvent) => void;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  isSelected,
  isSaved,
  onSelect,
  onToggleSave,
  onExplainMatch,
}) => {
  const match = job.calculatedMatch;
  const matchScore = match?.overallAlignment ?? 86;

  // Derive match badge styling
  const getMatchTheme = (score: number) => {
    if (score >= 85) {
      return {
        bg: "bg-[#F5F7FC]",
        text: "text-[#120D2B]",
        border: "border-[#E9E2FF]",
        label: "Hyrevix Match",
      };
    }
    if (score >= 70) {
      return {
        bg: "bg-[#F0FAF4]",
        text: "text-[#10B981]",
        border: "border-[#D0F0DE]",
        label: "Good Alignment",
      };
    }
    return {
      bg: "bg-[#FDF9F0]",
      text: "text-[#9A6700]",
      border: "border-[#FCEECF]",
      label: "Growth Alignment",
    };
  };

  const matchTheme = getMatchTheme(matchScore);
  const companyInitial = job.company ? job.company.charAt(0).toUpperCase() : "J";

  return (
    <article
      onClick={onSelect}
      className={`group relative p-5 rounded-xl border transition-all duration-200 cursor-pointer select-none bg-white ${
        isSelected
          ? "border-[#120D2B] shadow-xs ring-1 ring-[#120D2B]/20"
          : "border-[#E9E2FF] hover:border-[#E9E2FF] hover:shadow-xs"
      }`}
    >
      {/* Active Indicator Bar (Left Edge) */}
      {isSelected && (
        <div className="absolute left-0 top-3 bottom-3 w-1 bg-[#120D2B] rounded-r-md" />
      )}

      {/* Top Row: Company Avatar + Job Title + Save Button */}
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <div className="flex items-center gap-3">
          {job.companyLogo ? (
            <img
              src={job.companyLogo}
              alt={job.company}
              className="w-10 h-10 rounded-lg object-contain border border-[#E9E2FF] bg-[#F5F7FC] p-1"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-[#F5F7FC] border border-[#E9E2FF] flex items-center justify-center text-sm text-[#120D2B] shrink-0 font-bold font-mono">
              {companyInitial}
            </div>
          )}
          <div>
            <span className="text-xs font-sans font-medium text-[#4A5578] block leading-tight">
              {job.company}
            </span>
            <h3 className="text-sm sm:text-base font-sans font-bold text-[#0B1535] leading-snug group-hover:text-[#120D2B] transition-colors mt-0.5 m-0">
              {job.title}
            </h3>
          </div>
        </div>

        {/* Save Toggle */}
        <button
          onClick={onToggleSave}
          className={`p-2 rounded-lg border transition-colors cursor-pointer ${
            isSaved
              ? "bg-[#F5F7FC] border-[#E9E2FF] text-[#120D2B]"
              : "bg-white border-transparent text-[#4A5578] hover:border-[#E9E2FF] hover:text-[#0B1535] hover:bg-[#F5F7FC]"
          }`}
          title={isSaved ? "Saved in your pipeline" : "Save this opportunity"}
          aria-label={isSaved ? "Saved job" : "Save job"}
        >
          {isSaved ? (
            <BookmarkCheck size={16} className="fill-current text-[#120D2B]" />
          ) : (
            <Bookmark size={16} />
          )}
        </button>
      </div>

      {/* Meta Row: Location, Work Mode, Job Type, Salary */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-[#4A5578] mb-3">
        <span className="flex items-center gap-1">
          <MapPin size={12} className="text-[#4A5578] shrink-0" />
          <span>{job.location || "Bengaluru, India"}</span>
        </span>
        <span className="text-[#E9E2FF]">•</span>
        <span className="flex items-center gap-1">
          <Briefcase size={12} className="text-[#4A5578] shrink-0" />
          <span>{job.workMode || "Hybrid"}</span>
        </span>
        <span className="text-[#E9E2FF]">•</span>
        <span>{job.employmentType || "Full-time"}</span>
        {job.salaryDisplay && (
          <>
            <span className="text-[#E9E2FF]">•</span>
            <span className="font-mono font-semibold text-[#0B1535] bg-[#F5F7FC] px-2 py-0.5 rounded text-[11px] border border-[#E9E2FF]">
              {job.salaryDisplay}
            </span>
          </>
        )}
      </div>

      {/* Required / Matched Skills (Soft neutral chips) */}
      {job.requiredSkills && job.requiredSkills.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
          {job.requiredSkills.slice(0, 4).map((sk, idx) => (
            <span
              key={idx}
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-sans font-medium border ${
                idx < 2
                  ? "bg-[#F5F7FC] text-[#120D2B] border-[#E9E2FF]"
                  : "bg-[#F5F7FC] text-[#4A5578] border-[#E9E2FF]"
              }`}
            >
              {sk}
            </span>
          ))}
          {job.requiredSkills.length > 4 && (
            <span className="text-[10px] font-sans text-[#4A5578] font-medium">
              +{job.requiredSkills.length - 4} more
            </span>
          )}
        </div>
      )}

      {/* Bottom Row: Match Score + Posted Date + Arrow */}
      <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-xs font-sans">
        {/* Hyrevix Match Badge */}
        {match ? (
          <div className="flex items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border flex items-center gap-1.5 ${matchTheme.bg} ${matchTheme.text} ${matchTheme.border}`}
            >
              <Sparkles size={11} />
              <span>
                <strong className="font-mono font-bold">{matchScore}%</strong> Match
              </span>
            </span>
            {onExplainMatch && (
              <button
                onClick={onExplainMatch}
                className="text-[11px] text-[#4A5578] hover:text-[#120D2B] font-semibold underline underline-offset-2 transition-colors cursor-pointer border-none bg-transparent"
              >
                Why?
              </button>
            )}
          </div>
        ) : (
          <span className="text-[#4A5578] text-xs">Verified Opportunity</span>
        )}

        {/* Date and Navigation Arrow */}
        <div className="flex items-center gap-2 text-[#4A5578] text-[11px]">
          <span className="flex items-center gap-1">
            <Clock size={11} />
            <span>{job.postedDateFormatted || "Active"}</span>
          </span>
          <ArrowRight
            size={14}
            className="text-[#4A5578] group-hover:text-[#120D2B] group-hover:translate-x-1 transition-all"
          />
        </div>
      </div>
    </article>
  );
};
