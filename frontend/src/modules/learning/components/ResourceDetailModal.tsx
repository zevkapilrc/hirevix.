"use client";

import React from "react";
import {
  X,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Clock,
  BookOpen,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";
import { LearningResource } from "../types";

interface ResourceDetailModalProps {
  resource: LearningResource | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: () => void;
}

export const ResourceDetailModal: React.FC<ResourceDetailModalProps> = ({
  resource,
  onClose,
  isSaved,
  onToggleSave,
}) => {
  if (!resource) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40  animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl flex flex-col overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E6E1EC] bg-[#F7F5F2] flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase font-mono tracking-wider text-[#575163] bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-0.5 rounded-md">
                {resource.resourceType}
              </span>
              <span className="text-[10px] font-bold font-mono text-[#10B981] bg-[#EBF5EE] px-2 py-0.5 rounded-md border border-[#10B981]/20">
                100% FREE
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-[#28252D] leading-snug m-0">
              {resource.title}
            </h2>

            <span className="text-xs text-[#575163] font-semibold block">
              Provided by {resource.provider}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D] cursor-pointer transition border-none bg-transparent"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-[#28252D] leading-relaxed">
          <div className="space-y-1.5">
            <h4 className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] m-0">
              About this Resource
            </h4>
            <p className="text-[#575163] leading-relaxed m-0">
              {resource.description}
            </p>
          </div>

          {resource.topics && resource.topics.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] m-0">
                Curriculum Topics Covered
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {resource.topics.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E6E1EC]">
            <div>
              <span className="text-[10px] font-bold text-[#575163] uppercase tracking-wider block">
                Estimated Duration
              </span>
              <span className="text-xs font-semibold text-[#28252D]">{resource.duration}</span>
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#575163] uppercase tracking-wider block">
                Difficulty Level
              </span>
              <span className="text-xs font-semibold text-[#28252D] capitalize">{resource.difficulty}</span>
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#575163] uppercase tracking-wider block">
                Language
              </span>
              <span className="text-xs font-semibold text-[#28252D]">{resource.language}</span>
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#575163] uppercase tracking-wider block">
                Verification Status
              </span>
              <span className="text-xs font-semibold text-[#10B981] flex items-center gap-1 font-mono">
                <ShieldCheck size={12} />
                <span>Verified ({resource.verifiedAt})</span>
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F7F5F2] border-t border-[#E6E1EC] flex items-center justify-between gap-3">
          <button
            onClick={onToggleSave}
            className={`px-3 py-2 rounded-xl border text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
              isSaved
                ? "bg-[#000000]/10 border-[#000000]/30 text-[#28252D]"
                : "border-[#E6E1EC] hover:bg-[#FFFFFF] text-[#28252D] bg-[#FFFFFF]"
            }`}
          >
            {isSaved ? (
              <BookmarkCheck size={14} className="fill-current text-[#28252D]" />
            ) : (
              <Bookmark size={14} />
            )}
            <span>{isSaved ? "Saved in My Learning" : "Save Resource"}</span>
          </button>

          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition shadow-xs flex items-center gap-1.5 cursor-pointer no-underline"
          >
            <span>Open Provider Source</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
};
