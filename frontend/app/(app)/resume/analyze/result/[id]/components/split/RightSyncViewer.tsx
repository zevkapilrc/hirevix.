"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  FileText,
  Terminal,
  ZoomIn,
  ZoomOut,
  ChevronRight,
  ChevronLeft,
  Eye,
  CheckCircle2,
  AlertTriangle,
  X,
  ExternalLink,
} from "lucide-react";
import type { IssueItem } from "../../data/mockSplitViewData";

interface RightSyncViewerProps {
  fileName?: string;
  issues: IssueItem[];
  activeIssueId: string | null;
  hoveredIssueId: string | null;
  onSelectIssue: (issue: IssueItem) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  rawText?: string;
  candidateName?: string;
  summaryText?: string;
}

export function RightSyncViewer({
  fileName = "Resume.pdf",
  issues,
  activeIssueId,
  hoveredIssueId,
  onSelectIssue,
  isCollapsed,
  onToggleCollapse,
  rawText,
  candidateName,
  summaryText,
}: RightSyncViewerProps) {
  // Mode: "formatted" (document view) vs "ats" (raw parsed text)
  const [viewMode, setViewMode] = useState<"formatted" | "ats">("formatted");
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  const activeLineRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to active line in document viewer
  useEffect(() => {
    const targetId = hoveredIssueId || activeIssueId;
    if (!targetId) return;

    const el = document.getElementById(`doc-highlight-${targetId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [activeIssueId, hoveredIssueId]);

  if (isCollapsed) {
    return (
      <div className="hidden lg:flex flex-col items-center py-6 px-2 bg-[var(--surface)] border-l border-[var(--border)] shrink-0">
        <button
          type="button"
          onClick={onToggleCollapse}
          className="p-2 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--border)] text-[var(--text-2)] hover:text-[var(--text)] transition-colors cursor-pointer border border-[var(--border)]"
          title="Expand resume viewer"
          aria-label="Expand resume viewer"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="text-[11px] font-mono font-bold text-[var(--text-3)] [writing-mode:vertical-lr] mt-8 tracking-wider uppercase">
          Live Document
        </span>
      </div>
    );
  }

  return (
    <div className="w-full lg:w-[420px] shrink-0 bg-[var(--surface)] border-t lg:border-t-0 lg:border-l border-[var(--border)] flex flex-col lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] overflow-hidden">
      
      {/* ── Top Bar: Mode Switcher, Zoom, Collapse ── */}
      <div className="h-14 px-4 border-b border-[var(--hairline)] flex items-center justify-between bg-[var(--surface-2)] shrink-0">
        
        {/* Toggle Mode: Formatted vs ATS */}
        <div className="inline-flex p-1 rounded-full bg-[var(--surface)] border border-[var(--border)]">
          <button
            type="button"
            onClick={() => setViewMode("formatted")}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "formatted"
                ? "bg-[var(--wine-600)] text-white shadow-xs"
                : "text-[var(--text-2)] hover:text-[var(--text)]"
            }`}
          >
            Formatted
          </button>
          <button
            type="button"
            onClick={() => setViewMode("ats")}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "ats"
                ? "bg-[var(--wine-600)] text-white shadow-xs"
                : "text-[var(--text-2)] hover:text-[var(--text)]"
            }`}
          >
            ATS plain text
          </button>
        </div>

        {/* Zoom & Collapse controls */}
        <div className="flex items-center gap-1.5 text-xs text-[var(--text-2)]">
          {viewMode === "formatted" && (
            <div className="flex items-center gap-1 mr-2">
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(80, z - 10))}
                className="w-7 h-7 rounded-lg bg-[var(--surface)] hover:bg-[var(--border)] flex items-center justify-center text-[var(--text-2)] cursor-pointer border border-[var(--border)]"
                title="Zoom out"
                aria-label="Zoom out"
              >
                <ZoomOut size={13} />
              </button>
              <span className="text-[11px] font-mono tabular-nums px-1">{zoomLevel}%</span>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(140, z + 10))}
                className="w-7 h-7 rounded-lg bg-[var(--surface)] hover:bg-[var(--border)] flex items-center justify-center text-[var(--text-2)] cursor-pointer border border-[var(--border)]"
                title="Zoom in"
                aria-label="Zoom in"
              >
                <ZoomIn size={13} />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleCollapse}
            className="p-1.5 rounded-lg bg-[var(--surface)] hover:bg-[var(--border)] text-[var(--text-2)] cursor-pointer border border-[var(--border)] hidden lg:block"
            title="Collapse viewer"
            aria-label="Collapse viewer"
          >
            <ChevronRight size={15} />
          </button>
        </div>

      </div>

      {/* ── Document Body Canvas ── */}
      <div className="flex-1 overflow-y-auto p-4 bg-[var(--bg-alt)] flex justify-center">
        
        {/* ── A. FORMATTED DOCUMENT VIEW WITH SYNCHRONIZED HIGHLIGHTS ── */}
        {viewMode === "formatted" && (
          <div
            className="w-full max-w-[380px] bg-white text-zinc-900 rounded-xl shadow-md border border-[var(--border)] p-6 font-sans text-xs space-y-4 select-none relative transition-transform origin-top"
            style={{ transform: `scale(${zoomLevel / 100})` }}
          >
            
            {/* Document Header */}
            <div className="border-b border-zinc-200 pb-3">
              <h1 className="text-base font-bold text-zinc-950 tracking-tight m-0">
                {candidateName || "Priya Sharma"}
              </h1>
              <p className="text-[11px] text-zinc-600 mt-0.5 m-0">
                Bengaluru, India &bull; priya.sharma@email.com &bull; +91 98765 43210
              </p>
              <p className="text-[10px] text-zinc-500 font-mono mt-0.5 m-0">
                linkedin.com/in/priyasharma &bull; github.com/priyasharma
              </p>
            </div>

            {/* Section: Summary */}
            <div className="space-y-1">
              <h2 className="text-[11px] font-bold text-[var(--wine-700)] uppercase tracking-wider border-b border-zinc-100 pb-0.5 m-0">
                Professional Summary
              </h2>
              <p className="text-[11px] text-zinc-700 leading-relaxed m-0">
                Full Stack Software Engineer with 2+ years experience architecting scalable web applications, REST microservices, and responsive React component libraries.
              </p>
            </div>

            {/* Section: Work Experience */}
            <div className="space-y-2">
              <h2 className="text-[11px] font-bold text-[var(--wine-700)] uppercase tracking-wider border-b border-zinc-100 pb-0.5 m-0">
                Work Experience
              </h2>

              <div>
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-zinc-900 text-[11.5px]">Software Engineer Intern</span>
                  <span className="text-[10px] font-mono text-zinc-500">Jun 2022 - Dec 2022</span>
                </div>
                <div className="text-[10.5px] text-zinc-600">Zoho Corporation &bull; Chennai, India</div>

                <ul className="mt-1.5 space-y-1.5 pl-0 list-none m-0">
                  {/* Line 14: iss-1 Highlight */}
                  <li
                    id="doc-highlight-iss-1"
                    onClick={() => {
                      const iss = issues.find((i) => i.id === "iss-1");
                      if (iss) onSelectIssue(iss);
                    }}
                    className={`p-1.5 rounded-lg transition-all cursor-pointer relative ${
                      activeIssueId === "iss-1" || hoveredIssueId === "iss-1"
                        ? "bg-[var(--wine-50)] border border-[var(--wine-400)] shadow-xs ring-1 ring-[var(--wine-500)]/30"
                        : "hover:bg-zinc-100"
                    }`}
                  >
                    <span className="text-[11px] leading-relaxed block text-zinc-800">
                      &bull; Developed an AI-based recommendation system.
                    </span>
                    {(activeIssueId === "iss-1" || hoveredIssueId === "iss-1") && (
                      <span className="inline-block mt-0.5 text-[9px] font-mono font-bold text-[var(--wine-700)] bg-[var(--wine-100)] px-1.5 py-0.2 rounded border border-[var(--wine-300)]">
                        Finding 1: Missing Outcome Metric
                      </span>
                    )}
                  </li>

                  {/* Line 16: iss-2 Highlight */}
                  <li
                    id="doc-highlight-iss-2"
                    onClick={() => {
                      const iss = issues.find((i) => i.id === "iss-2");
                      if (iss) onSelectIssue(iss);
                    }}
                    className={`p-1.5 rounded-lg transition-all cursor-pointer relative ${
                      activeIssueId === "iss-2" || hoveredIssueId === "iss-2"
                        ? "bg-[var(--wine-50)] border border-[var(--wine-400)] shadow-xs ring-1 ring-[var(--wine-500)]/30"
                        : "hover:bg-zinc-100"
                    }`}
                  >
                    <span className="text-[11px] leading-relaxed block text-zinc-800">
                      &bull; Built automated data ingestion pipelines for machine learning models.
                    </span>
                    {(activeIssueId === "iss-2" || hoveredIssueId === "iss-2") && (
                      <span className="inline-block mt-0.5 text-[9px] font-mono font-bold text-[var(--wine-700)] bg-[var(--wine-100)] px-1.5 py-0.2 rounded border border-[var(--wine-300)]">
                        Finding 2: Throughput / Volume Unspecified
                      </span>
                    )}
                  </li>

                  {/* Line 18: iss-3 Highlight */}
                  <li
                    id="doc-highlight-iss-3"
                    onClick={() => {
                      const iss = issues.find((i) => i.id === "iss-3");
                      if (iss) onSelectIssue(iss);
                    }}
                    className={`p-1.5 rounded-lg transition-all cursor-pointer relative ${
                      activeIssueId === "iss-3" || hoveredIssueId === "iss-3"
                        ? "bg-[var(--wine-50)] border border-[var(--wine-400)] shadow-xs ring-1 ring-[var(--wine-500)]/30"
                        : "hover:bg-zinc-100"
                    }`}
                  >
                    <span className="text-[11px] leading-relaxed block text-zinc-800">
                      &bull; Assisted the engineering team in model testing and evaluation.
                    </span>
                    {(activeIssueId === "iss-3" || hoveredIssueId === "iss-3") && (
                      <span className="inline-block mt-0.5 text-[9px] font-mono font-bold text-[var(--wine-700)] bg-[var(--wine-100)] px-1.5 py-0.2 rounded border border-[var(--wine-300)]">
                        Finding 3: Passive Action Verb
                      </span>
                    )}
                  </li>
                </ul>
              </div>
            </div>

            {/* Section: Technical Skills */}
            <div className="space-y-1">
              <h2 className="text-[11px] font-bold text-[var(--wine-700)] uppercase tracking-wider border-b border-zinc-100 pb-0.5 m-0">
                Technical Skills
              </h2>
              <div
                id="doc-highlight-iss-5"
                onClick={() => {
                  const iss = issues.find((i) => i.id === "iss-5");
                  if (iss) onSelectIssue(iss);
                }}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  activeIssueId === "iss-5" || hoveredIssueId === "iss-5"
                    ? "bg-[var(--wine-50)] border border-[var(--wine-400)] shadow-xs"
                    : "hover:bg-zinc-100"
                }`}
              >
                <p className="text-[11px] text-zinc-700 leading-relaxed m-0">
                  <strong>Languages:</strong> JavaScript, Python, SQL, HTML/CSS<br />
                  <strong>Frameworks &amp; Tools:</strong> React, Node.js, Git, Linux, MongoDB
                </p>
                {(activeIssueId === "iss-5" || hoveredIssueId === "iss-5") && (
                  <span className="inline-block mt-1 text-[9px] font-mono font-bold text-[var(--wine-700)] bg-[var(--wine-100)] px-1.5 py-0.2 rounded border border-[var(--wine-300)]">
                    Finding 5: Missing Docker / Cloud Keyword
                  </span>
                )}
              </div>
            </div>

            {/* Section: Education */}
            <div className="space-y-1">
              <h2 className="text-[11px] font-bold text-[var(--wine-700)] uppercase tracking-wider border-b border-zinc-100 pb-0.5 m-0">
                Education
              </h2>
              <div className="flex justify-between items-baseline text-[11px]">
                <span className="font-semibold text-zinc-900">B.Tech in Computer Science</span>
                <span className="font-mono text-zinc-500">2019 - 2023</span>
              </div>
              <div className="text-[10px] text-zinc-600">VIT Vellore &bull; CGPA 8.9</div>
            </div>

          </div>
        )}

        {/* ── B. RAW ATS PLAIN TEXT VIEW (Zero Markup, Monospace) ── */}
        {viewMode === "ats" && (
          <div className="w-full bg-[#18181B] text-zinc-300 rounded-xl p-4 font-mono text-[11px] leading-relaxed overflow-x-auto border border-white/[0.08] shadow-inner select-text">
            <div className="text-[10px] text-zinc-500 pb-2 mb-2 border-b border-zinc-800 flex justify-between">
              <span>RAW ATS EXTRACTOR STREAM</span>
              <span className="text-[var(--wine-400)]">
                UTF-8 &bull; {rawText ? `${rawText.trim().split(/\s+/).length} words` : "412 words"}
              </span>
            </div>
            <pre className="m-0 whitespace-pre-wrap font-mono text-[10.5px]">
{rawText || `PRIYA SHARMA
Bengaluru, India | priya.sharma@email.com | +91 98765 43210
linkedin.com/in/priyasharma | github.com/priyasharma

[SECTION: PROFESSIONAL SUMMARY]
Full Stack Software Engineer with 2+ years experience building web architectures, REST APIs, and responsive React interfaces.

[SECTION: WORK EXPERIENCE]
SOFTWARE ENGINEER INTERN | Zoho Corporation | Chennai, India
Jun 2022 - Dec 2022
- Developed an AI-based recommendation system.
- Built automated data ingestion pipelines for machine learning models.
- Assisted the engineering team in model testing and evaluation.

[SECTION: TECHNICAL SKILLS]
Languages: JavaScript, Python, SQL, HTML/CSS
Frameworks: React, Node.js, Express, MongoDB, Git, Linux

[SECTION: EDUCATION]
B.Tech in Computer Science & Engineering | 2019 - 2023
Vellore Institute of Technology (VIT) | CGPA: 8.9 / 10

[PARSER METRICS]
Single-column: VALID
Font encoding: UTF-8 VALID
Table tags detected: 0
OCR status: Vector native`}
            </pre>
          </div>
        )}

      </div>

      {/* Footer Info Strip */}
      <div className="px-4 py-2.5 bg-[var(--surface-2)] border-t border-[var(--hairline)] flex items-center justify-between text-[11px] text-[var(--text-2)] shrink-0">
        <span className="flex items-center gap-1.5">
          <Eye size={12} className="text-[var(--wine-600)]" />
          <span>Click highlight to jump to finding</span>
        </span>
        <span className="font-mono text-[10px] text-[var(--text-3)]">
          Sync: Active
        </span>
      </div>

    </div>
  );
}
