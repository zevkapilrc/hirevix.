"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  FileCode,
  UserCheck,
  GitCompare,
  ArrowRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { IssueItem, RESUME_DOCUMENT } from "../../data/mockSplitViewData";

interface CenterResumeViewerProps {
  issues: IssueItem[];
  appliedFixIds: string[];
  activeIssueId?: string;
  onSelectIssue: (issue: IssueItem) => void;
  onOpenRecruiterView: () => void;
  onOpenCompareVersions: () => void;
  isAtsView: boolean;
  onToggleAtsView: (active: boolean) => void;
}

export function CenterResumeViewer({
  issues,
  appliedFixIds,
  activeIssueId,
  onSelectIssue,
  onOpenRecruiterView,
  onOpenCompareVersions,
  isAtsView,
  onToggleAtsView,
}: CenterResumeViewerProps) {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [viewMode, setViewMode] = useState<"improved" | "original">("improved");
  const [hoveredIssue, setHoveredIssue] = useState<IssueItem | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll when active issue changes
  useEffect(() => {
    if (activeIssueId && containerRef.current) {
      const activeEl = containerRef.current.querySelector(`[data-issue-id="${activeIssueId}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [activeIssueId]);

  // Map issues by ID and line
  const issuesById = new Map<string, IssueItem>();
  issues.forEach((iss) => issuesById.set(iss.id, iss));

  const handleMouseEnter = (e: React.MouseEvent, issue: IssueItem) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredIssue(issue);
    setTooltipPos({ x: rect.left, y: rect.bottom + 6 });
  };

  const handleMouseLeave = () => {
    setHoveredIssue(null);
    setTooltipPos(null);
  };

  return (
    <div className="flex-1 min-w-0 flex flex-col bg-[#FFFFFF] border-r border-[#E6E1EC]">
      {/* 12. Realistic Document Toolbar */}
      <div className="h-11 bg-[#FFFFFF] border-b border-[#E6E1EC] px-4 flex items-center justify-between text-xs shrink-0 select-none">
        {/* Left: Zoom & Fit */}
        <div className="flex items-center gap-1 text-[#7E778B]">
          <button
            onClick={() => setZoomLevel((z) => Math.max(z - 10, 70))}
            className="p-1 hover:bg-[#E8DFF0] rounded text-[#575163] hover:text-[#28252D] border-none bg-transparent cursor-pointer"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[11px] w-9 text-center font-medium text-[#28252D]">
            {zoomLevel}%
          </span>
          <button
            onClick={() => setZoomLevel((z) => Math.min(z + 10, 130))}
            className="p-1 hover:bg-[#E8DFF0] rounded text-[#575163] hover:text-[#28252D] border-none bg-transparent cursor-pointer"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoomLevel(100)}
            className="px-2 py-0.5 hover:bg-[#E8DFF0] rounded text-[11px] text-[#575163] hover:text-[#28252D] border-none bg-transparent cursor-pointer"
          >
            Fit
          </button>

          <div className="h-3.5 w-px bg-[#E6E1EC] mx-1" />

          {/* Page indicator */}
          <span className="text-[11px] text-[#575163] font-medium">Page 1 / 1</span>
        </div>

        {/* Center: Original | Improved Toggle */}
        <div className="inline-flex p-0.5 rounded-lg bg-[#F7F5F2] border border-[#E6E1EC]">
          <button
            onClick={() => {
              setViewMode("improved");
              onToggleAtsView(false);
            }}
            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all border-none cursor-pointer ${
              viewMode === "improved" && !isAtsView
                ? "bg-[#5F4A8B] text-white shadow-2xs"
                : "bg-transparent text-[#7E778B] hover:text-[#28252D]"
            }`}
          >
            Improved
          </button>
          <button
            onClick={() => {
              setViewMode("original");
              onToggleAtsView(false);
            }}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all border-none cursor-pointer ${
              viewMode === "original" && !isAtsView
                ? "bg-[#5F4A8B] text-white shadow-2xs"
                : "bg-transparent text-[#7E778B] hover:text-[#28252D]"
            }`}
          >
            Original
          </button>
        </div>

        {/* Right: ATS View, Recruiter View, Compare Versions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* ATS View Toggle */}
          <button
            onClick={() => onToggleAtsView(!isAtsView)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
              isAtsView
                ? "bg-[#5F4A8B] text-white border-[#49376F]"
                : "bg-[#F7F5F2] text-[#575163] border-[#E6E1EC] hover:bg-[#E8DFF0]"
            }`}
            title="Toggle ATS parser representation"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ATS View</span>
          </button>

          {/* Recruiter 6-sec view */}
          <button
            onClick={onOpenRecruiterView}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold text-[#5F4A8B] bg-[#E8DFF0] hover:bg-[#E6E1EC] border border-[#E6E1EC] transition-colors cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Recruiter view</span>
          </button>

          {/* Compare versions */}
          <button
            onClick={onOpenCompareVersions}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0] bg-transparent border-none transition-colors cursor-pointer"
            title="Compare with v2"
          >
            <GitCompare className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Compare</span>
          </button>
        </div>
      </div>

      {/* Main Resume Canvas: Dark Surround + Preserved White Realistic Paper Document */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-6 sm:p-8 flex flex-col items-center custom-scrollbar bg-[#FFFFFF]"
      >
        <div
          data-resume-paper="true"
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
          className="hirevix-paper-preserve w-full max-w-[620px] bg-white rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.75)] border border-[#E6E1EC] p-8 sm:p-10 text-slate-900 font-sans transition-transform duration-150 relative"
        >
          {/* Header & Identity */}
          <div className="text-center pb-4 border-b border-slate-200">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {RESUME_DOCUMENT.name}
            </h1>
            <div className="text-xs font-bold text-[#5F4A8B] mt-0.5">
              {RESUME_DOCUMENT.title}
            </div>
            <p className="text-[11px] text-[#575163] mt-1.5 leading-relaxed">
              {RESUME_DOCUMENT.contact}
            </p>
          </div>

          {/* Professional Summary */}
          <div className="mt-4 pb-3 border-b border-stone-100">
            <h2 className="text-[10px] font-bold uppercase tracking-wider text-[#28252D] mb-1">
              Professional Summary
            </h2>
            <p className="text-xs text-[#1C1917] leading-relaxed">
              {RESUME_DOCUMENT.summary}
            </p>
          </div>

          {/* Work Experience */}
          <div className="mt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1C1917] pb-1 border-b border-[#1C1917]">
              Work Experience
            </h2>

            <div className="mt-3 space-y-3">
              <div>
                <div className="flex justify-between items-baseline text-xs font-bold text-[#1C1917]">
                  <span>Machine Learning Engineer Intern</span>
                  <span className="text-[#575163] font-normal text-[11px]">
                    Jun 2023 - Present
                  </span>
                </div>
                <div className="text-[11px] text-[#575163] mb-2 font-medium">
                  Nexus AI Labs | Bengaluru, India
                </div>

                {/* Bullets with Intelligent Highlighting */}
                <ul className="space-y-2 list-disc list-outside pl-4 text-xs text-[#1C1917] leading-relaxed">
                  {/* Bullet 1 (iss-1: Weak achievement statement) */}
                  {(() => {
                    const iss = issuesById.get("iss-1");
                    const isApplied = appliedFixIds.includes("iss-1");
                    const isActive = activeIssueId === "iss-1";

                    return (
                      <li
                        data-issue-id="iss-1"
                        className={`transition-all rounded px-1 -mx-1 ${
                          isActive
                            ? "bg-[#F7F5F2] ring-1 ring-[#5F4A8B]"
                            : ""
                        } ${
                          iss && !isApplied
                            ? "border-b-2 border-[#5F4A8B]/40 bg-[#F7F5F2]/50 cursor-pointer"
                            : ""
                        }`}
                        onMouseEnter={(e) => iss && !isApplied && handleMouseEnter(e, iss)}
                        onMouseLeave={handleMouseLeave}
                        onClick={() => iss && onSelectIssue(iss)}
                      >
                        {isApplied && viewMode === "improved" ? (
                          <span className="bg-[#16A34A]/10 text-[#1C1917]">
                            Developed an AI-based recommendation system using Python and collaborative filtering, improving recommendation relevance by [add verified metric]%.
                          </span>
                        ) : (
                          <span>Developed an AI-based recommendation system.</span>
                        )}
                      </li>
                    );
                  })()}

                  {/* Bullet 2 (iss-2: Missing measurable outcome) */}
                  {(() => {
                    const iss = issuesById.get("iss-2");
                    const isApplied = appliedFixIds.includes("iss-2");
                    const isActive = activeIssueId === "iss-2";

                    return (
                      <li
                        data-issue-id="iss-2"
                        className={`transition-all rounded px-1 -mx-1 ${
                          isActive
                            ? "bg-[#F7F5F2] ring-1 ring-[#5F4A8B]"
                            : ""
                        } ${
                          iss && !isApplied
                            ? "border-b-2 border-[#5F4A8B]/40 bg-[#F7F5F2]/50 cursor-pointer"
                            : ""
                        }`}
                        onMouseEnter={(e) => iss && !isApplied && handleMouseEnter(e, iss)}
                        onMouseLeave={handleMouseLeave}
                        onClick={() => iss && onSelectIssue(iss)}
                      >
                        {isApplied && viewMode === "improved" ? (
                          <span className="bg-[#16A34A]/10 text-[#1C1917]">
                            Architected automated data ingestion pipelines in Python and SQL processing [add records/day], cutting training batch preparation time by [add verified %].
                          </span>
                        ) : (
                          <span>Built automated data ingestion pipelines for machine learning models.</span>
                        )}
                      </li>
                    );
                  })()}

                  {/* Bullet 3 (iss-3: Passive wording) */}
                  {(() => {
                    const iss = issuesById.get("iss-3");
                    const isApplied = appliedFixIds.includes("iss-3");
                    const isActive = activeIssueId === "iss-3";

                    return (
                      <li
                        data-issue-id="iss-3"
                        className={`transition-all rounded px-1 -mx-1 ${
                          isActive
                            ? "bg-[#F7F5F2] ring-1 ring-[#5F4A8B]"
                            : ""
                        } ${
                          iss && !isApplied
                            ? "border-b-2 border-[#5F4A8B]/40 bg-[#F7F5F2]/50 cursor-pointer"
                            : ""
                        }`}
                        onMouseEnter={(e) => iss && !isApplied && handleMouseEnter(e, iss)}
                        onMouseLeave={handleMouseLeave}
                        onClick={() => iss && onSelectIssue(iss)}
                      >
                        {isApplied && viewMode === "improved" ? (
                          <span className="bg-[#16A34A]/10 text-[#1C1917]">
                            Led cross-validation testing across 14 regression models using Scikit-Learn, establishing baseline latency standards before production release.
                          </span>
                        ) : (
                          <span>Assisted the engineering team in model testing and evaluation.</span>
                        )}
                      </li>
                    );
                  })()}
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1C1917] pb-1 border-b border-[#1C1917]">
              Education
            </h2>
            <div className="mt-2.5">
              <div className="flex justify-between items-baseline text-xs font-bold text-[#1C1917]">
                <span>B.Tech in Computer Science & Artificial Intelligence</span>
                <span className="text-[#575163] font-normal text-[11px]">2019 - 2023</span>
              </div>
              <div className="text-[11px] text-[#575163]">
                National Institute of Technology | CGPA: 8.7 / 10.0
              </div>
            </div>
          </div>

          {/* Projects */}
          <div className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1C1917] pb-1 border-b border-[#1C1917]">
              Projects
            </h2>
            <div className="mt-2.5 space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between items-baseline font-bold text-[#1C1917]">
                  <span>Real-Time Semantic Search Engine</span>
                  {/* Bullet iss-4: Date normalization */}
                  {(() => {
                    const iss = issuesById.get("iss-4");
                    const isApplied = appliedFixIds.includes("iss-4");
                    const isActive = activeIssueId === "iss-4";

                    return (
                      <span
                        data-issue-id="iss-4"
                        className={`text-[11px] font-normal transition-all ${
                          isActive ? "bg-[#F7F5F2] ring-1 ring-[#5F4A8B] px-1 rounded" : ""
                        } ${
                          iss && !isApplied
                            ? "border-b border-[#5F4A8B]/40 text-[#5F4A8B] font-bold cursor-pointer"
                            : "text-[#575163]"
                        }`}
                        onClick={() => iss && onSelectIssue(iss)}
                      >
                        {isApplied && viewMode === "improved" ? "Sep 2022 - May 2023" : "2022-2023"}
                      </span>
                    );
                  })()}
                </div>
                <p className="text-[11px] text-[#575163] mt-0.5 leading-relaxed">
                  Engineered vector embedding search across 100K academic abstracts using sentence transformers and Pinecone.
                </p>
              </div>

              <div>
                <div className="flex justify-between items-baseline font-bold text-[#1C1917]">
                  <span>Customer Churn Prediction Service</span>
                  <span className="text-[#575163] font-normal text-[11px]">
                    Jan 2023 - Apr 2023
                  </span>
                </div>
                <p className="text-[11px] text-[#575163] mt-0.5 leading-relaxed">
                  Trained gradient boosted trees achieving 0.89 AUC, exposed as a containerized REST inference service.
                </p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1C1917] pb-1 border-b border-[#1C1917]">
              Skills
            </h2>
            <div className="mt-2.5 space-y-1.5 text-xs text-[#1C1917]">
              <div>
                <span className="font-semibold text-[#1C1917]">Languages: </span>
                <span className="text-[#575163]">Python, SQL, JavaScript, C++</span>
              </div>

              {/* Tools & DevOps (iss-5) */}
              <div
                data-issue-id="iss-5"
                onClick={() => {
                  const iss = issuesById.get("iss-5");
                  if (iss) onSelectIssue(iss);
                }}
                className={`transition-all rounded px-1 -mx-1 ${
                  activeIssueId === "iss-5" ? "bg-[#F7F5F2] ring-1 ring-[#5F4A8B]" : ""
                }`}
              >
                <span className="font-semibold text-[#1C1917]">Tools & DevOps: </span>
                {appliedFixIds.includes("iss-5") && viewMode === "improved" ? (
                  <span className="bg-[#16A34A]/10 text-[#1C1917]">
                    Docker, Git, Linux, Jupyter, MLflow
                  </span>
                ) : (
                  <span className="text-[#575163]">Git, Linux, Jupyter, MLflow</span>
                )}
              </div>

              {/* Frameworks (iss-6) */}
              <div
                data-issue-id="iss-6"
                onClick={() => {
                  const iss = issuesById.get("iss-6");
                  if (iss) onSelectIssue(iss);
                }}
                className={`transition-all rounded px-1 -mx-1 ${
                  activeIssueId === "iss-6" ? "bg-[#F7F5F2] ring-1 ring-[#5F4A8B]" : ""
                }`}
              >
                <span className="font-semibold text-[#1C1917]">Frameworks: </span>
                {appliedFixIds.includes("iss-6") && viewMode === "improved" ? (
                  <span className="bg-[#16A34A]/10 text-[#1C1917]">
                    FastAPI, Flask, PyTorch, Scikit-Learn, Pandas, NumPy
                  </span>
                ) : (
                  <span className="text-[#575163]">Flask, PyTorch, Scikit-Learn, Pandas, NumPy</span>
                )}
              </div>

              {/* Storage & Cloud (iss-7) */}
              <div
                data-issue-id="iss-7"
                onClick={() => {
                  const iss = issuesById.get("iss-7");
                  if (iss) onSelectIssue(iss);
                }}
                className={`transition-all rounded px-1 -mx-1 ${
                  activeIssueId === "iss-7" ? "bg-[#F7F5F2] ring-1 ring-[#5F4A8B]" : ""
                }`}
              >
                <span className="font-semibold text-[#1C1917]">Storage: </span>
                {appliedFixIds.includes("iss-7") && viewMode === "improved" ? (
                  <span className="bg-[#16A34A]/10 text-[#1C1917]">
                    AWS (S3, EC2), PostgreSQL, Redis
                  </span>
                ) : (
                  <span className="text-[#575163]">PostgreSQL, Redis</span>
                )}
              </div>
            </div>
          </div>

          {/* Document Footer */}
          <div className="mt-8 pt-3 border-t border-[#E6E1EC] flex items-center justify-between text-[10px] text-[#28252D]">
            <span>1-Page Professional Document Standard</span>
            <span>Hirevix. Document Engine v3</span>
          </div>
        </div>
      </div>

      {/* 13. Hover Tooltip */}
      {hoveredIssue && (
        <div className="p-3 bg-[#1C1917] text-white text-xs rounded-lg shadow-xl mx-4 mb-3 border border-stone-800 flex items-center justify-between gap-3 animate-in fade-in-50">
          <div className="min-w-0">
            <div className="font-semibold text-white">Low impact statement</div>
            <div className="text-[11px] text-stone-300">
              This bullet describes the task but does not show the result.
            </div>
          </div>
          <button
            onClick={() => onSelectIssue(hoveredIssue)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#5F4A8B] hover:bg-[#392A59] text-white rounded-lg text-xs font-bold shrink-0 shadow-xs transition-all cursor-pointer"
          >
            <span>Review suggestion</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
}
