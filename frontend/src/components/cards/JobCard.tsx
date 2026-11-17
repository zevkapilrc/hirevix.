"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bookmark, MapPin, Building, ChevronDown, ChevronUp, ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface JobMatchData {
  id: string;
  role: string;
  company: string;
  location: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  matchScore: number;
  salaryRange?: string;
  skills: string[];
  matchReasons: string[];
  postedDaysAgo: number;
  companyInitials?: string;
  companyLogoBg?: string;
  applyUrl?: string;
}

export interface JobCardProps {
  job: JobMatchData;
  onBookmark?: (jobId: string, bookmarked: boolean) => void;
  isBookmarked?: boolean;
  className?: string;
}

export function JobCard({ job, onBookmark, isBookmarked: initialBookmarked = false, className }: JobCardProps) {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [showMatchReasons, setShowMatchReasons] = useState(false);

  const handleBookmarkToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextState = !bookmarked;
    setBookmarked(nextState);
    onBookmark?.(job.id, nextState);
  };

  // Semantic color for match score
  const matchColor =
    job.matchScore >= 85
      ? "text-[#16A34A] bg-[#FAF8FF] border-[#E7E3F5]/40"
      : job.matchScore >= 70
      ? "text-[#3D66A8] bg-[#FAF8FF] border-[#3D66A8]/20"
      : "text-[#D97706] bg-[#FAF8FF] border-[#B39A72]/30";

  const initials = job.companyInitials || job.company.slice(0, 2).toUpperCase();

  return (
    <div
      className={cn(
        "group relative flex flex-col rounded-[14px] bg-[#FFFCF7] border border-[#E7E3F5] p-5 sm:p-6",
        "transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#E7E3F5]",
        className
      )}
    >
      {/* Top Header: Company Avatar + Role + Match Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          {/* Monogram Company Icon */}
          <div
            className={cn(
              "w-11 h-11 rounded-[10px] flex items-center justify-center shrink-0 font-ui font-bold text-sm tracking-tight border border-[#E7E3F5] shadow-xs select-none",
              job.companyLogoBg || "bg-[#EEE9E0] text-[#1B1535]"
            )}
          >
            {initials}
          </div>

          <div className="min-w-0">
            <h3 className="font-ui font-semibold text-base text-[#1B1535] tracking-tight group-hover:text-[#6941F5] transition-colors truncate">
              {job.role}
            </h3>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-[#6B6585] font-ui">
              <span className="font-medium text-[#1B1535]">{job.company}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#6B6585]" />
                {job.location}
              </span>
              <span>•</span>
              <span className="px-1.5 py-0.5 rounded bg-[#EEE9E0] border border-[#E7E3F5] text-[10px] font-mono text-[#6B6585]">
                {job.workMode}
              </span>
            </div>
          </div>
        </div>

        {/* Right Action: Bookmark + Match Badge */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleBookmarkToggle}
            className={cn(
              "p-2 rounded-lg border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6941F5]",
              bookmarked
                ? "bg-[#E7E3F5] border-[#B39A72]/40 text-[#D97706]"
                : "bg-[#FFFCF7] border-[#E7E3F5] text-[#6B6585] hover:text-[#1B1535] hover:bg-[#EEE9E0]"
            )}
            title={bookmarked ? "Remove bookmark" : "Save job"}
            aria-label="Bookmark job"
          >
            <Bookmark className={cn("w-4 h-4", bookmarked && "fill-[#D97706]")} />
          </button>

          {/* Match Score Badge */}
          <div
            className={cn(
              "inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-mono text-xs font-semibold shadow-xs",
              matchColor
            )}
          >
            <Sparkles className="w-3 h-3" />
            <span>{job.matchScore}% Match</span>
          </div>
        </div>
      </div>

      {/* Salary & Post info */}
      <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-[#E7E3F5]">
        <div className="flex items-center gap-2">
          {job.salaryRange ? (
            <span className="font-mono text-xs font-semibold text-[#1B1535] bg-[#EEE9E0] px-2.5 py-1 rounded-md border border-[#E7E3F5]">
              {job.salaryRange}
            </span>
          ) : (
            <span className="font-ui text-xs text-[#6B6585]">Salary undisclosed</span>
          )}
          <span className="font-ui text-xs text-[#6B6585]">
            {job.postedDaysAgo === 0 ? "Posted today" : `Posted ${job.postedDaysAgo}d ago`}
          </span>
        </div>

        {/* Match Reasons Expander */}
        {job.matchReasons.length > 0 && (
          <button
            type="button"
            onClick={() => setShowMatchReasons(!showMatchReasons)}
            className="inline-flex items-center gap-1 font-ui text-xs font-medium text-[#17143F] hover:underline focus:outline-none cursor-pointer"
          >
            <span>Why matched</span>
            {showMatchReasons ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        )}
      </div>

      {/* Expandable Why Matched Breakdown */}
      {showMatchReasons && job.matchReasons.length > 0 && (
        <div className="mt-3 p-3 rounded-lg bg-[#EEE9E0] border border-[#E7E3F5] space-y-1.5 animate-fadeIn">
          <p className="font-ui text-[11px] font-semibold uppercase tracking-wider text-[#6B6585]">
            AI Match Insights
          </p>
          <ul className="space-y-1">
            {job.matchReasons.map((reason, idx) => (
              <li key={idx} className="font-ui text-xs text-[#6B6585] flex items-start gap-1.5">
                <span className="text-[#16A34A] mt-0.5">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Skill Tags + Apply link */}
      <div className="mt-4 flex items-center justify-between gap-3 pt-3 border-t border-[#E7E3F5]">
        <div className="flex flex-wrap gap-1.5 overflow-hidden max-h-6">
          {job.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="font-ui text-[11px] px-2 py-0.5 rounded-full bg-[#EEE9E0] text-[#6B6585] border border-[#E7E3F5]"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="font-mono text-[10px] text-[#6B6585] self-center">
              +{job.skills.length - 4} more
            </span>
          )}
        </div>

        <Link
          href={job.applyUrl || `/jobs/${job.id}`}
          className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#6941F5] text-[#FFFCF7] font-ui text-xs font-semibold hover:bg-[#1B1535] transition-colors no-underline shadow-xs"
        >
          <span>View Match</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

export default JobCard;
