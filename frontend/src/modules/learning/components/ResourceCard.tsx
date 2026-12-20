"use client";

import React from "react";
import {
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Clock,
  BookOpen,
  FileCode,
  Video,
  GraduationCap,
  Layers,
  CheckCircle,
  ShieldCheck,
  Info,
} from "lucide-react";
import { LearningResource } from "../types";

interface ResourceCardProps {
  resource: LearningResource;
  isSaved: boolean;
  onToggleSave: (e: React.MouseEvent) => void;
  onOpenDetail?: () => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  isSaved,
  onToggleSave,
  onOpenDetail,
}) => {
  const getResourceIcon = () => {
    switch (resource.resourceType) {
      case "documentation":
        return <FileCode size={12} />;
      case "video":
        return <Video size={12} />;
      case "course":
        return <GraduationCap size={12} />;
      case "practice":
        return <Layers size={12} />;
      default:
        return <BookOpen size={12} />;
    }
  };

  const getAccessBadge = () => {
    switch (resource.accessType) {
      case "free":
        return (
          <span className="text-[10px] font-bold font-mono text-[#10B981] bg-[#EBF5EE] px-2 py-0.5 rounded-md border border-[#10B981]/20 flex items-center gap-1">
            <CheckCircle size={10} />
            <span>FREE</span>
          </span>
        );
      case "free_with_account":
        return (
          <span className="text-[10px] font-bold font-mono text-[#28252D] bg-[#F7F5F2] px-2 py-0.5 rounded-md border border-[#000000]/20 flex items-center gap-1">
            <span>FREE W/ ACCOUNT</span>
          </span>
        );
      case "free_audit":
        return (
          <span className="text-[10px] font-bold font-mono text-[#5F4A8B] bg-[#FFFFFF] px-2 py-0.5 rounded-md border border-[#5F4A8B]/20">
            FREE AUDIT
          </span>
        );
      case "freemium":
        return (
          <span className="text-[10px] font-bold font-mono text-[#9A6700] bg-[#FFF8E6] px-2 py-0.5 rounded-md border border-[#9A6700]/20">
            FREEMIUM
          </span>
        );
      case "free_section":
        return (
          <span className="text-[10px] font-bold font-mono text-[#9A6700] bg-[#FFF8E6] px-2 py-0.5 rounded-md border border-[#9A6700]/20">
            FREE SECTION
          </span>
        );
      default:
        return (
          <span className="text-[10px] font-bold font-mono text-[#575163] bg-[#F7F5F2] px-2 py-0.5 rounded-md border border-[#E6E1EC]">
            PAID
          </span>
        );
    }
  };

  return (
    <article className="group bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] hover:border-[#E6E1EC] hover:shadow-xs transition-all duration-200 p-5 flex flex-col justify-between select-none">
      <div>
        {/* Top Badges Row */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163] bg-[#F7F5F2] border border-[#E6E1EC] px-2 py-0.5 rounded-md flex items-center gap-1">
              {getResourceIcon()}
              <span>{resource.resourceType}</span>
            </span>
            {getAccessBadge()}
          </div>

          {/* Bookmark Toggle */}
          <button
            onClick={onToggleSave}
            className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
              isSaved
                ? "bg-[#000000]/10 border-[#000000]/30 text-[#28252D]"
                : "border-transparent text-[#575163] hover:border-[#E6E1EC] hover:text-[#28252D] hover:bg-[#F7F5F2]"
            }`}
            title={isSaved ? "Saved in My Learning" : "Save Resource"}
            aria-label={isSaved ? "Remove from saved" : "Save resource"}
          >
            {isSaved ? (
              <BookmarkCheck size={15} className="fill-current text-[#28252D]" />
            ) : (
              <Bookmark size={15} />
            )}
          </button>
        </div>

        {/* Title & Description */}
        <h3
          onClick={onOpenDetail}
          className="text-sm sm:text-base font-bold text-[#28252D] group-hover:text-[#28252D] transition-colors leading-snug cursor-pointer mb-1.5"
        >
          {resource.title}
        </h3>

        <p className="text-xs text-[#575163] leading-relaxed line-clamp-2 mb-3">
          {resource.description}
        </p>

        {/* Provider Source */}
        <div className="text-[11px] text-[#575163] mb-2.5 flex items-center gap-1.5">
          <span className="text-[#575163] font-medium">Provider:</span>
          <span className="font-semibold text-[#28252D]">{resource.provider}</span>
        </div>

        {/* Meta Row: Duration, Level, Language, Verified */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#575163] mb-3">
          <span className="flex items-center gap-1">
            <Clock size={11} className="text-[#575163]" />
            <span>{resource.duration}</span>
          </span>
          <span className="text-[#E6E1EC]">•</span>
          <span className="capitalize">{resource.difficulty}</span>
          <span className="text-[#E6E1EC]">•</span>
          <span className="flex items-center gap-1 text-[#10B981]">
            <ShieldCheck size={11} />
            <span>Verified</span>
          </span>
        </div>

        {/* Skills Covered Pills */}
        <div className="flex flex-wrap gap-1 mb-4">
          {resource.skills.map((sk) => (
            <span
              key={sk}
              className="px-2 py-0.5 rounded-md bg-[#F7F5F2] text-[#28252D] text-[10px] font-medium border border-[#E6E1EC]"
            >
              {sk}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom CTA Row */}
      <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between gap-2">
        <button
          onClick={onOpenDetail}
          className="text-[11px] font-semibold text-[#575163] hover:text-[#28252D] transition cursor-pointer flex items-center gap-1"
        >
          <Info size={12} />
          <span>View Details</span>
        </button>

        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer no-underline"
        >
          <span>Open Resource</span>
          <ExternalLink size={12} />
        </a>
      </div>
    </article>
  );
};
