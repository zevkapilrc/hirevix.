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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-[#E9E2FF] shadow-2xl flex flex-col overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E9E2FF] bg-[#F5F7FC] flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase font-mono tracking-wider text-[#4A5578] bg-white border border-[#E9E2FF] px-2 py-0.5 rounded-md">
                {resource.resourceType}
              </span>
              <span className="text-[10px] font-bold font-mono text-[#10B981] bg-[#EBF5EE] px-2 py-0.5 rounded-md border border-[#10B981]/20">
                100% FREE
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-[#0B1535] leading-snug m-0">
              {resource.title}
            </h2>

            <span className="text-xs text-[#4A5578] font-semibold block">
              Provided by {resource.provider}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F5F7FC] text-[#4A5578] hover:text-[#0B1535] cursor-pointer transition border-none bg-transparent"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-[#0B1535] leading-relaxed">
          <div className="space-y-1.5">
            <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] m-0">
              About this Resource
            </h4>
            <p className="text-[#4A5578] leading-relaxed m-0">
              {resource.description}
            </p>
          </div>

          {resource.topics && resource.topics.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] m-0">
                Curriculum Topics Covered
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {resource.topics.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-[#F5F7FC] border border-[#E9E2FF] text-[#0B1535] text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E9E2FF]">
            <div>
              <span className="text-[10px] font-bold text-[#4A5578] uppercase tracking-wider block">
                Estimated Duration
              </span>
              <span className="text-xs font-semibold text-[#0B1535]">{resource.duration}</span>
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#4A5578] uppercase tracking-wider block">
                Difficulty Level
              </span>
              <span className="text-xs font-semibold text-[#0B1535] capitalize">{resource.difficulty}</span>
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#4A5578] uppercase tracking-wider block">
                Language
              </span>
              <span className="text-xs font-semibold text-[#0B1535]">{resource.language}</span>
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#4A5578] uppercase tracking-wider block">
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
        <div className="p-4 bg-[#F5F7FC] border-t border-[#E9E2FF] flex items-center justify-between gap-3">
          <button
            onClick={onToggleSave}
            className={`px-3 py-2 rounded-xl border text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
              isSaved
                ? "bg-[#120D2B]/10 border-[#120D2B]/30 text-[#120D2B]"
                : "border-[#E9E2FF] hover:bg-white text-[#0B1535] bg-white"
            }`}
          >
            {isSaved ? (
              <BookmarkCheck size={14} className="fill-current text-[#120D2B]" />
            ) : (
              <Bookmark size={14} />
            )}
            <span>{isSaved ? "Saved in My Learning" : "Save Resource"}</span>
          </button>

          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-white text-xs font-semibold transition shadow-xs flex items-center gap-1.5 cursor-pointer no-underline"
          >
            <span>Open Provider Source</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
};
