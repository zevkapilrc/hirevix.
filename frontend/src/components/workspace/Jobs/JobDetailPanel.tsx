"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Briefcase,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  ArrowLeft,
  FileText,
  Mic,
  CheckCircle2,
  AlertCircle,
  Building2,
  Calendar,
  Layers,
  ArrowRight,
  BrainCircuit,
  ShieldCheck,
  Target,
  Sliders,
} from "lucide-react";
import { NormalizedJob } from "@/src/lib/services/universalJobService";
import { MatchBreakdownDetail } from "@/src/modules/jobs/services/jobIntelligenceEngine";

interface JobDetailPanelProps {
  job: NormalizedJob | null;
  matchDetail?: MatchBreakdownDetail | null;
  isSaved: boolean;
  onToggleSave: () => void;
  onApply: () => void;
  onOptimizeResume: () => void;
  onPrepareInterview: () => void;
  onExplainMatch: () => void;
  onBackMobile?: () => void;
  similarJobs?: NormalizedJob[];
  onSelectSimilarJob?: (job: NormalizedJob) => void;
}

export const JobDetailPanel: React.FC<JobDetailPanelProps> = ({
  job,
  matchDetail,
  isSaved,
  onToggleSave,
  onApply,
  onOptimizeResume,
  onPrepareInterview,
  onExplainMatch,
  onBackMobile,
  similarJobs = [],
  onSelectSimilarJob,
}) => {
  if (!job) {
    return (
      <div className="bg-white rounded-2xl border border-[#E9E2FF] p-8 text-center text-[#4A5578] text-xs shadow-xs">
        <Briefcase size={28} className="mx-auto mb-2 text-[#4A5578]" />
        <p className="font-semibold text-[#0B1535]">Select an opportunity</p>
        <p className="text-[#4A5578] mt-1">
          Click any job card to preview comprehensive role specifications, requirements, and AI fit analysis.
        </p>
      </div>
    );
  }

  const matchScore = matchDetail?.overallAlignment ?? 75;
  const companyInitial = job.company ? job.company.charAt(0).toUpperCase() : "J";

  return (
    <div className="bg-white rounded-2xl border border-[#E9E2FF] shadow-xs overflow-hidden flex flex-col">
      {/* Mobile Back Button */}
      {onBackMobile && (
        <div className="lg:hidden p-3.5 border-b border-[#E9E2FF] bg-[#F5F7FC]">
          <button
            onClick={onBackMobile}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#120D2B] hover:underline cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to all opportunities</span>
          </button>
        </div>
      )}

      {/* Header Area */}
      <div className="p-6 border-b border-[#E9E2FF] space-y-4">
        {/* Top Company & Match Score Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {job.companyLogo ? (
              <img
                src={job.companyLogo}
                alt={job.company}
                className="w-12 h-12 rounded-xl object-contain border border-[#E9E2FF] bg-[#F5F7FC] p-1.5 shrink-0"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] flex items-center justify-center font-bold text-[#120D2B] text-lg shrink-0 font-mono">
                {companyInitial}
              </div>
            )}
            <div>
              <span className="text-xs font-medium text-[#4A5578] block leading-tight">
                {job.company}
              </span>
              <h2 className="text-xl font-bold text-[#0B1535] leading-snug mt-0.5">
                {job.title}
              </h2>
            </div>
          </div>

          {/* AI Match Badge */}
          {matchDetail && (
            <div className="shrink-0 text-right">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold font-mono bg-[#F5F7FC] text-[#120D2B] border border-[#E9E2FF]">
                <Sparkles size={11} />
                <span>{matchScore}% Fit Score</span>
              </span>
            </div>
          )}
        </div>

        {/* Metadata Badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5578]">
          <span className="flex items-center gap-1 bg-[#F5F7FC] px-2.5 py-1 rounded-lg border border-[#E9E2FF]">
            <MapPin size={12} className="text-[#4A5578]" />
            <span>{job.location || "Multiple locations"}</span>
          </span>
          <span className="flex items-center gap-1 bg-[#F5F7FC] px-2.5 py-1 rounded-lg border border-[#E9E2FF]">
            <Briefcase size={12} className="text-[#4A5578]" />
            <span>{job.workMode || "Hybrid"}</span>
          </span>
          <span className="bg-[#F5F7FC] px-2.5 py-1 rounded-lg border border-[#E9E2FF]">
            {job.employmentType || "Full-time"}
          </span>
          {job.salaryDisplay && (
            <span className="font-semibold text-[#10B981] bg-[#F0FAF4] px-2.5 py-1 rounded-lg border border-[#D0F0DE]">
              {job.salaryDisplay}
            </span>
          )}
        </div>

        {/* Primary Actions Row */}
        <div className="pt-2 flex items-center gap-2.5">
          <button
            onClick={onApply}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] active:bg-[#0B1D33] text-white text-xs font-semibold transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer border-none"
          >
            <span>Apply on Company Site</span>
            <ExternalLink size={13} />
          </button>

          <button
            onClick={onToggleSave}
            className={`py-2.5 px-3.5 rounded-xl border text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              isSaved
                ? "bg-[#F5F7FC] border-[#E9E2FF] text-[#120D2B]"
                : "border-[#E9E2FF] hover:border-[#E9E2FF] hover:bg-[#F5F7FC] text-[#0B1535] bg-white"
            }`}
            title={isSaved ? "Saved" : "Save Job"}
          >
            {isSaved ? (
              <>
                <BookmarkCheck size={14} className="fill-current text-[#120D2B]" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Bookmark size={14} />
                <span>Save</span>
              </>
            )}
          </button>
        </div>

        {/* Prepare for this opportunity */}
        <div className="pt-2 border-t border-[#E9E2FF] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#120D2B] flex items-center gap-1.5">
              <Sparkles size={12} className="text-[#120D2B]" />
              <span>Prepare for this opportunity</span>
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#EBF1FA] text-[#120D2B]">
              Action Suite
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-left">
            <Link
              href={`/job-tailoring?company=${encodeURIComponent(job.company || "")}&role=${encodeURIComponent(job.title || "")}&jobId=${encodeURIComponent(job.id || "")}`}
              className="p-2.5 rounded-xl border border-[#E9E2FF] hover:border-[#120D2B] hover:bg-[#F5F7FC] transition flex flex-col justify-between no-underline group bg-white shadow-2xs"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Sliders size={13} className="text-[#120D2B]" />
                <span className="text-xs font-bold text-[#0B1535] group-hover:text-[#120D2B]">Tailor Resume</span>
              </div>
              <p className="text-[10.5px] text-[#4A5578] leading-tight">Calibrate CV against this JD</p>
            </Link>

            <Link
              href={`/career-intelligence/twin?role=${encodeURIComponent(job.title || "")}`}
              className="p-2.5 rounded-xl border border-[#E9E2FF] hover:border-[#120D2B] hover:bg-[#F5F7FC] transition flex flex-col justify-between no-underline group bg-white shadow-2xs"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <BrainCircuit size={13} className="text-[#120D2B]" />
                <span className="text-xs font-bold text-[#0B1535] group-hover:text-[#120D2B]">Check Role Readiness</span>
              </div>
              <p className="text-[10.5px] text-[#4A5578] leading-tight">Evaluate fit with Career Twin</p>
            </Link>

            <Link
              href="/career-intelligence/missions"
              className="p-2.5 rounded-xl border border-[#E9E2FF] hover:border-[#2F5BFF] hover:bg-[#E8EEFF] transition flex flex-col justify-between no-underline group bg-white shadow-2xs"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Target size={13} className="text-[#2F5BFF]" />
                <span className="text-xs font-bold text-[#0B1535] group-hover:text-[#2F5BFF]">Build Missing Skills</span>
              </div>
              <p className="text-[10.5px] text-[#4A5578] leading-tight">Active tasks for qualification gaps</p>
            </Link>

            <Link
              href="/career-intelligence/passport"
              className="p-2.5 rounded-xl border border-[#E9E2FF] hover:border-[#10B981] hover:bg-[#E8F6EF] transition flex flex-col justify-between no-underline group bg-white shadow-2xs"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <ShieldCheck size={13} className="text-[#10B981]" />
                <span className="text-xs font-bold text-[#0B1535] group-hover:text-[#10B981]">View Skill Passport</span>
              </div>
              <p className="text-[10.5px] text-[#4A5578] leading-tight">Review evidence &amp; badges</p>
            </Link>
          </div>
        </div>
      </div>

      {/* Scrollable Content Body */}
      <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-280px)] text-xs text-[#4A5578] font-sans leading-relaxed">
        {/* ── AI MATCH BREAKDOWN ── */}
        {matchDetail && (
          <div className="p-4 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] space-y-3 font-sans">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#0B1535] text-xs uppercase tracking-wider flex items-center gap-1.5 font-mono">
                <Sparkles size={13} className="text-[#120D2B]" />
                <span>Why This Opportunity Aligns</span>
              </span>
              <button
                onClick={onExplainMatch}
                className="text-[11px] font-semibold text-[#120D2B] hover:underline cursor-pointer border-none bg-transparent"
              >
                Full Breakdown →
              </button>
            </div>

            {/* Strong Matches */}
            {matchDetail.matchedEvidence && matchDetail.matchedEvidence.length > 0 && (
              <div>
                <span className="text-[10px] font-mono font-medium text-[#4A5578] uppercase tracking-wider block mb-1">
                  Strong Skill Matches:
                </span>
                <div className="flex flex-wrap gap-1">
                  {matchDetail.matchedEvidence.map((ev, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#F0FAF4] text-[#10B981] border border-[#D0F0DE] flex items-center gap-1"
                    >
                      <CheckCircle2 size={10} />
                      <span>{ev.skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Skill Gaps */}
            {matchDetail.missingSkills && matchDetail.missingSkills.length > 0 && (
              <div>
                <span className="text-[10px] font-mono font-medium text-[#4A5578] uppercase tracking-wider block mb-1">
                  Skill Gaps to Address:
                </span>
                <div className="flex flex-wrap gap-1">
                  {matchDetail.missingSkills.map((sk, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#FDF9F0] text-[#9A6700] border border-[#FCEECF] flex items-center gap-1"
                    >
                      <AlertCircle size={10} />
                      <span>{sk}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── REQUIRED SKILLS ── */}
        {job.requiredSkills && job.requiredSkills.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] font-mono">
              Required & Preferred Skills
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {job.requiredSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-[#F5F7FC] border border-[#E9E2FF] text-[#0B1535] text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── JOB DESCRIPTION ── */}
        <div className="space-y-2">
          <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] font-mono">
            About the Role & Responsibilities
          </h4>
          <div className="space-y-2 text-[#4A5578] leading-relaxed whitespace-pre-line">
            {job.description || "Detailed role specifications available on the employer application page."}
          </div>
        </div>

        {/* ── PREFERRED SKILLS (if present) ── */}
        {job.preferredSkills && job.preferredSkills.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] font-mono">
              Preferred / Nice-to-Have Skills
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {job.preferredSkills.map((ps, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-md bg-[#F5F7FC] text-[#120D2B] border border-[#E9E2FF] text-[11px] font-medium"
                >
                  {ps}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── JOB SOURCE & FRESHNESS ── */}
        <div className="pt-4 border-t border-[#E9E2FF] flex flex-wrap items-center justify-between gap-2 text-[#4A5578] text-[11px]">
          <span>
            Source: <strong className="text-[#0B1535] font-semibold">{job.source || "Direct Verified Employer"}</strong>
          </span>
          <span>
            Posted: <strong className="text-[#0B1535] font-semibold">{job.postedDateFormatted || "Recently"}</strong>
          </span>
        </div>

        {/* ── SIMILAR OPPORTUNITIES (Section 28) ── */}
        {similarJobs.length > 0 && (
          <div className="pt-4 border-t border-[#E9E2FF] space-y-3">
            <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] font-mono">
              Similar Opportunities
            </h4>
            <div className="space-y-2">
              {similarJobs.slice(0, 3).map((simJob) => (
                <div
                  key={simJob.id}
                  onClick={() => onSelectSimilarJob?.(simJob)}
                  className="p-3 rounded-xl border border-[#E9E2FF] hover:border-[#E9E2FF] hover:bg-[#F5F7FC] transition cursor-pointer flex items-center justify-between gap-2"
                >
                  <div>
                    <h5 className="font-bold text-xs text-[#0B1535] hover:text-[#120D2B]">
                      {simJob.title}
                    </h5>
                    <span className="text-[11px] text-[#4A5578]">
                      {simJob.company} · {simJob.location}
                    </span>
                  </div>
                  <ArrowRight size={13} className="text-[#4A5578] shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
