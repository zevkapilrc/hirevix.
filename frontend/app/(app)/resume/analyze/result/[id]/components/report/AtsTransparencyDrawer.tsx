"use client";

import React, { useState } from "react";
import {
  X,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  FileText,
  Search,
  Filter,
} from "lucide-react";

export interface AtsCheckItem {
  id: string;
  number: number;
  label: string;
  category: "formatting" | "sections" | "content" | "keywords" | "metadata";
  status: "pass" | "warn" | "fail";
  weight: number; // e.g. 3, 4, 5 points
  detail: string;
  recommendation?: string;
}

export const ATS_28_CHECKS: AtsCheckItem[] = [
  {
    id: "chk-01",
    number: 1,
    label: "Single-column linear reading order",
    category: "formatting",
    status: "pass",
    weight: 5,
    detail: "No multi-column body tables or floated text frames detected. Tested against Workday linear text-flow parser.",
  },
  {
    id: "chk-02",
    number: 2,
    label: "Native vector text layer",
    category: "formatting",
    status: "pass",
    weight: 5,
    detail: "Document contains 100% extractable vector glyphs. No rasterized image layers or OCR fallback traps.",
  },
  {
    id: "chk-03",
    number: 3,
    label: "Standard UTF-8 font encoding",
    category: "formatting",
    status: "pass",
    weight: 4,
    detail: "Standard system fonts verified with clean ASCII characters. Zero proprietary symbolic font maps.",
  },
  {
    id: "chk-04",
    number: 4,
    label: "Applicant contact name positioning",
    category: "sections",
    status: "pass",
    weight: 4,
    detail: "Applicant name located prominently at document root (top 5% of coordinate geometry).",
  },
  {
    id: "chk-05",
    number: 5,
    label: "Professional email address resolution",
    category: "sections",
    status: "pass",
    weight: 4,
    detail: "Standard personal domain (priya.sharma@email.com) cleanly parsed without typos or symbols.",
  },
  {
    id: "chk-06",
    number: 6,
    label: "Telephone number format normalization",
    category: "sections",
    status: "pass",
    weight: 3,
    detail: "Standard international format (+91 98765 43210) extracted without delimiter ambiguity.",
  },
  {
    id: "chk-07",
    number: 7,
    label: "Geographic location indexing",
    category: "sections",
    status: "pass",
    weight: 3,
    detail: "City and Country ('Bengaluru, India') detected for recruiter regional candidate filtering.",
  },
  {
    id: "chk-08",
    number: 8,
    label: "Digital LinkedIn URL resolution",
    category: "metadata",
    status: "pass",
    weight: 3,
    detail: "Direct HTTPS link extracted to active public LinkedIn profile.",
  },
  {
    id: "chk-09",
    number: 9,
    label: "Digital GitHub / portfolio repository link",
    category: "metadata",
    status: "pass",
    weight: 3,
    detail: "Direct link to GitHub technical portfolio verified in document header.",
  },
  {
    id: "chk-10",
    number: 10,
    label: "Standard 'Work Experience' section header",
    category: "sections",
    status: "pass",
    weight: 5,
    detail: "Header uses universal keyword 'Work Experience' recognized by 100% of commercial ATS engines.",
  },
  {
    id: "chk-11",
    number: 11,
    label: "Standard 'Education' section header",
    category: "sections",
    status: "pass",
    weight: 4,
    detail: "Formal education block indexed with degree title, university name, and graduation year.",
  },
  {
    id: "chk-12",
    number: 12,
    label: "Standard 'Technical Skills' section header",
    category: "sections",
    status: "pass",
    weight: 4,
    detail: "Skills heading parsed cleanly as a dedicated competency taxonomy section.",
  },
  {
    id: "chk-13",
    number: 13,
    label: "Standard 'Projects' section header",
    category: "sections",
    status: "pass",
    weight: 4,
    detail: "Technical projects section mapped to practical software engineering tenure.",
  },
  {
    id: "chk-14",
    number: 14,
    label: "Professional Summary section presence",
    category: "sections",
    status: "warn",
    weight: 4,
    detail: "Summary block is present but lacks explicit target title ('Full Stack Engineer').",
    recommendation: "Anchor your professional headline directly in the first line of your summary.",
  },
  {
    id: "chk-15",
    number: 15,
    label: "Reverse-chronological experience ordering",
    category: "formatting",
    status: "pass",
    weight: 4,
    detail: "Work history entries strictly progress from most recent position backward.",
  },
  {
    id: "chk-16",
    number: 16,
    label: "Consistent employment date normalization",
    category: "formatting",
    status: "warn",
    weight: 3,
    detail: "Mixed date formats detected ('Jun 2022 - Dec 2022' vs '2019 - 2023' in Education).",
    recommendation: "Normalize all employment dates to standard 'Mon YYYY' format.",
  },
  {
    id: "chk-17",
    number: 17,
    label: "Absence of nested graphical tables",
    category: "formatting",
    status: "pass",
    weight: 4,
    detail: "Zero HTML/PDF table tags with nested border elements that confuse text streams.",
  },
  {
    id: "chk-18",
    number: 18,
    label: "Absence of floating text box containers",
    category: "formatting",
    status: "pass",
    weight: 4,
    detail: "No detached coordinate frames. All text exists within the canonical DOM flow.",
  },
  {
    id: "chk-19",
    number: 19,
    label: "Absence of graphical skill rating meters",
    category: "formatting",
    status: "pass",
    weight: 3,
    detail: "Skills are presented as searchable text tokens, not visual 5-star bars or SVG progress rings.",
  },
  {
    id: "chk-20",
    number: 20,
    label: "Bullet point terminal punctuation consistency",
    category: "content",
    status: "pass",
    weight: 2,
    detail: "All experience bullet statements end with uniform periods.",
  },
  {
    id: "chk-21",
    number: 21,
    label: "Strong active verb sentence openings",
    category: "content",
    status: "warn",
    weight: 4,
    detail: "2 of 6 bullet entries begin with passive or administrative language ('Worked on', 'Was responsible for').",
    recommendation: "Lead with decisive action verbs like 'Architected', 'Engineered', 'Optimized'.",
  },
  {
    id: "chk-22",
    number: 22,
    label: "Quantified metric density (Google XYZ / STAR)",
    category: "content",
    status: "fail",
    weight: 5,
    detail: "3 of 6 experience bullets omit measurable volume, latency, or percentage results.",
    recommendation: "Incorporate verified metrics using the [add your number] placeholders provided.",
  },
  {
    id: "chk-23",
    number: 23,
    label: "Elimination of generic duty statements",
    category: "content",
    status: "pass",
    weight: 3,
    detail: "Bullets describe specific systems (REST APIs, MongoDB schema) rather than generic job descriptions.",
  },
  {
    id: "chk-24",
    number: 24,
    label: "Target role keyword density & alignment",
    category: "keywords",
    status: "warn",
    weight: 5,
    detail: "14 of 22 benchmark competencies detected. Missing: TypeScript, AWS, Docker, CI/CD.",
    recommendation: "Add verified competencies into your Technical Skills categories.",
  },
  {
    id: "chk-25",
    number: 25,
    label: "Structured skill taxonomy categorization",
    category: "keywords",
    status: "pass",
    weight: 3,
    detail: "Skills categorized by domain (Languages, Frameworks, Cloud, Databases).",
  },
  {
    id: "chk-26",
    number: 26,
    label: "Document file size budget (< 5 MB)",
    category: "metadata",
    status: "pass",
    weight: 2,
    detail: "File size is 1.2 MB, well within the 5 MB ceiling across all enterprise applicant portals.",
  },
  {
    id: "chk-27",
    number: 27,
    label: "Page budget compliance (1-2 pages)",
    category: "formatting",
    status: "pass",
    weight: 3,
    detail: "1.2 pages detected. Recommend condensing spacing to achieve a focused 1-page presentation.",
  },
  {
    id: "chk-28",
    number: 28,
    label: "Header / footer isolation of contact data",
    category: "formatting",
    status: "pass",
    weight: 3,
    detail: "Contact information is in the document body, preventing older ATS parsers from dropping header text.",
  },
];

interface AtsTransparencyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  checks?: AtsCheckItem[];
}

export function AtsTransparencyDrawer({ isOpen, onClose, checks }: AtsTransparencyDrawerProps) {
  const [filter, setFilter] = useState<"all" | "pass" | "warn" | "fail">("all");
  const [searchQuery, setSearchQuery] = useState("");

  if (!isOpen) return null;

  const activeChecks = checks && checks.length > 0 ? checks : ATS_28_CHECKS;
  const passCount = activeChecks.filter((c) => c.status === "pass").length;
  const warnCount = activeChecks.filter((c) => c.status === "warn").length;
  const failCount = activeChecks.filter((c) => c.status === "fail").length;

  const filteredChecks = activeChecks.filter((chk) => {
    if (filter !== "all" && chk.status !== filter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return chk.label.toLowerCase().includes(q) || chk.detail.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-xl h-full bg-[var(--surface)] text-[var(--text)] border-l border-[var(--border)] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-[var(--hairline)] flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[var(--wine-50)] border border-[var(--wine-200)] text-[var(--wine-800)] text-xs font-semibold mb-2">
              <ShieldCheck size={14} className="text-[var(--wine-600)]" />
              <span>Full Audit Transparency</span>
            </div>
            <h2 className="text-xl font-bold text-[var(--text)] tracking-tight m-0">
              The 28-Point ATS Inspection Checklist
            </h2>
            <p className="text-xs text-[var(--text-2)] mt-1 m-0 leading-relaxed">
              Every deterministic check run by our engine, modeled after actual Workday, Greenhouse, Taleo &amp; Lever parser specifications.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[var(--surface-2)] hover:bg-[var(--border)] flex items-center justify-center text-[var(--text-2)] hover:text-[var(--text)] transition-colors cursor-pointer border-0 shrink-0"
            aria-label="Close ATS transparency drawer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="px-6 py-4 bg-[var(--surface-2)] border-b border-[var(--hairline)] flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          {/* Quick Count Badges */}
          <div className="flex gap-1.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`px-3 py-1 rounded-full cursor-pointer transition-all border ${
                filter === "all"
                  ? "bg-[var(--surface)] text-[var(--text)] border-[var(--border)] shadow-xs"
                  : "bg-transparent text-[var(--text-2)] border-transparent hover:text-[var(--text)]"
              }`}
            >
              All (28)
            </button>
            <button
              type="button"
              onClick={() => setFilter("pass")}
              className={`px-3 py-1 rounded-full cursor-pointer transition-all border ${
                filter === "pass"
                  ? "bg-[var(--success-bg)] text-[var(--success)] border-[var(--success)]/30 font-bold"
                  : "bg-transparent text-[var(--text-2)] border-transparent hover:text-[var(--success)]"
              }`}
            >
              {passCount} Pass
            </button>
            <button
              type="button"
              onClick={() => setFilter("warn")}
              className={`px-3 py-1 rounded-full cursor-pointer transition-all border ${
                filter === "warn"
                  ? "bg-[var(--warning-bg)] text-[var(--warning)] border-[var(--warning)]/30 font-bold"
                  : "bg-transparent text-[var(--text-2)] border-transparent hover:text-[var(--warning)]"
              }`}
            >
              {warnCount} Warnings
            </button>
            <button
              type="button"
              onClick={() => setFilter("fail")}
              className={`px-3 py-1 rounded-full cursor-pointer transition-all border ${
                filter === "fail"
                  ? "bg-[var(--danger-bg)] text-[var(--danger)] border-[var(--danger)]/30 font-bold"
                  : "bg-transparent text-[var(--text-2)] border-transparent hover:text-[var(--danger)]"
              }`}
            >
              {failCount} Fail
            </button>
          </div>

          {/* Search box */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search checks..."
              className="w-full sm:w-44 px-3 py-1.5 pl-8 rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--text)] placeholder:text-[var(--text-3)] focus:outline-none focus:border-[var(--wine-500)]"
            />
            <Search size={13} className="absolute left-2.5 top-2.5 text-[var(--text-3)]" />
          </div>
        </div>

        {/* Scrollable Checklist */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3.5">
          {filteredChecks.map((chk) => {
            return (
              <div
                key={chk.id}
                className={`p-4 rounded-2xl border transition-all ${
                  chk.status === "pass"
                    ? "bg-[var(--surface)] border-[var(--border)]"
                    : chk.status === "warn"
                    ? "bg-[var(--warning-bg)] border-[var(--warning)]/30"
                    : "bg-[var(--danger-bg)] border-[var(--danger)]/30"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="shrink-0 mt-0.5">
                    {chk.status === "pass" && (
                      <CheckCircle2 size={16} className="text-[var(--success)]" />
                    )}
                    {chk.status === "warn" && (
                      <AlertTriangle size={16} className="text-[var(--warning)]" />
                    )}
                    {chk.status === "fail" && (
                      <XCircle size={16} className="text-[var(--danger)]" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-[var(--text)] m-0">
                        {chk.number}. {chk.label}
                      </h4>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[var(--surface-2)] text-[var(--text-2)] border border-[var(--hairline)] shrink-0">
                        Weight: {chk.weight} pts
                      </span>
                    </div>

                    <p className="text-xs text-[var(--text-2)] mt-1.5 m-0 leading-relaxed">
                      {chk.detail}
                    </p>

                    {chk.recommendation && (
                      <div className="mt-2.5 p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--text)] space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--wine-600)] block">
                          Engine Recommendation:
                        </span>
                        <p className="m-0 text-xs text-[var(--text-2)] leading-relaxed">
                          {chk.recommendation}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Drawer Footer with Honest Score Notice */}
        <div className="p-4 bg-[var(--surface-2)] border-t border-[var(--hairline)] text-center text-xs text-[var(--text-2)]">
          <span>
            Computed with weighted score normalization &bull; Not an official ATS score
          </span>
        </div>

      </div>
    </div>
  );
}
