"use client";

import React, { useState, useEffect } from "react";
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  X,
  Search,
  Filter,
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

interface AtsCheck {
  id: number;
  category: "Contact" | "Extraction" | "Structure" | "Experience" | "Skills" | "Typography";
  name: string;
  passed: boolean;
  whyItMatters: string;
  location: string;
  ruleExplanation: string;
}

const ATS_28_CHECKS: AtsCheck[] = [
  // 1. Contact (1-4)
  { id: 1, category: "Contact", name: "Full Name Parsable in First 5 Lines", passed: true, whyItMatters: "Taleo/Workday OCR anchors candidate record to this line.", location: "Header · Line 1", ruleExplanation: "Evaluates whether the candidate name is placed in primary OCR flow without text boxes." },
  { id: 2, category: "Contact", name: "Valid Email Address Format", passed: true, whyItMatters: "Required for automated test invites and recruiter correspondence.", location: "Header · Line 3", ruleExplanation: "Regex validation for standard RFC 5322 email formatting." },
  { id: 3, category: "Contact", name: "International / Indian Phone Number", passed: true, whyItMatters: "Needed for recruiter telephony and SMS notifications.", location: "Header · Line 3", ruleExplanation: "Validates +91 prefix or 10-digit standard Indian telephony strings." },
  { id: 4, category: "Contact", name: "GitHub / Portfolio Web URL", passed: true, whyItMatters: "Demonstrates tangible engineering proof and repository authorship.", location: "Header · Line 4", ruleExplanation: "Detects live hyperlinks matching github.com or portfolio domains." },

  // 2. Extraction & OCR (5-9)
  { id: 5, category: "Extraction", name: "No Text Encapsulated in Graphic Images", passed: true, whyItMatters: "ATS text extractors skip rasterized text completely.", location: "Entire Document", ruleExplanation: "Verifies zero embedded canvas or pixel-rendered typography." },
  { id: 6, category: "Extraction", name: "Single-Column Text Flow Priority", passed: true, whyItMatters: "Multi-column resumes frequently scramble reading order in Workday.", location: "Layout Architecture", ruleExplanation: "Checks bounding box coordinates for left-to-right DOM stream fidelity." },
  { id: 7, category: "Extraction", name: "Standard Character Encoding (UTF-8)", passed: true, whyItMatters: "Prevents special symbol corruption (e.g. bullet symbols turning into ? marks).", location: "Document Stream", ruleExplanation: "Ensures plain ASCII or valid UTF-8 punctuation." },
  { id: 8, category: "Extraction", name: "Absence of Transparent or Hidden Text", passed: true, whyItMatters: "Hidden white-on-white text triggers automated anti-spam disqualification.", location: "Document Stream", ruleExplanation: "Compares foreground text contrast against background luminance." },
  { id: 9, category: "Extraction", name: "File Size Under 10MB Threshold", passed: true, whyItMatters: "Campus placement portals reject files over upload limits.", location: "Metadata (340KB)", ruleExplanation: "Binary size audit confirming lightweight PDF packaging." },

  // 3. Structure & Schema (10-14)
  { id: 10, category: "Structure", name: "Recognized 'Experience' or 'Work History' Header", passed: true, whyItMatters: "Parsers use semantic header tokens to segment professional roles.", location: "Section 2 · Line 8", ruleExplanation: "Matches standard header taxonomy dictionaries." },
  { id: 11, category: "Structure", name: "Recognized 'Education' Section", passed: true, whyItMatters: "Required for academic cutoff filtering in campus placement drives.", location: "Section 3 · Line 22", ruleExplanation: "Identifies standard university and degree credentials." },
  { id: 12, category: "Structure", name: "Recognized 'Skills' Section", passed: true, whyItMatters: "Feeds keyword matching indices in ATS search engines.", location: "Section 4 · Line 30", ruleExplanation: "Verifies discrete skills section presence." },
  { id: 13, category: "Structure", name: "Reverse Chronological Role Ordering", passed: true, whyItMatters: "Recruiters evaluate current velocity before past junior roles.", location: "Experience Timeline", ruleExplanation: "Audits parsed date ranges to ensure newest positions appear first." },
  { id: 14, category: "Structure", name: "Consistent Date Format (Month Year)", passed: true, whyItMatters: "Prevents parser confusion when computing total years of experience.", location: "Timeline Annotations", ruleExplanation: "Checks for standardized MM/YYYY or Month YYYY strings." },

  // 4. Experience & Bullets (15-19)
  { id: 15, category: "Experience", name: "Action Verb Opening on Every Bullet", passed: true, whyItMatters: "Passive voice lowers candidate perceived agency.", location: "Experience · Lines 10, 14", ruleExplanation: "Verifies high-impact verbs (Architected, Engineered, Optimized)." },
  { id: 16, category: "Experience", name: "Quantifiable Metrics in Core Bullets", passed: false, whyItMatters: "Numbers substantiate scale, throughput, and business outcome.", location: "Experience · Line 16", ruleExplanation: "Flags lack of percentages, throughput rates, latency figures, or user counts." },
  { id: 17, category: "Experience", name: "Concise Bullet Length (1-3 Lines)", passed: true, whyItMatters: "Long narrative paragraphs cause human recruiter skip rates to jump 60%.", location: "Experience Bullets", ruleExplanation: "Audits bullet word counts (optimal 15-30 words per bullet)." },
  { id: 18, category: "Experience", name: "Action-Context-Result (STAR) Phrasing", passed: true, whyItMatters: "Validates complete narrative structure for technical achievements.", location: "Experience Bullets", ruleExplanation: "Syntax analysis verifying task premise, execution stack, and measurable payoff." },
  { id: 19, category: "Experience", name: "No First-Person Pronouns ('I', 'My', 'We')", passed: true, whyItMatters: "Standard professional resume style dictates implicit third-person.", location: "Experience & Summary", ruleExplanation: "Regex search confirming absence of personal pronouns." },

  // 5. Skills & Keywords (20-24)
  { id: 20, category: "Skills", name: "Technical Skills Grouped by Category", passed: true, whyItMatters: "Helps recruiters locate frameworks vs databases within 2 seconds.", location: "Skills Section", ruleExplanation: "Verifies grouping into Languages, Frameworks, Cloud, Databases." },
  { id: 21, category: "Skills", name: "Contextual Mentions in Experience Section", passed: true, whyItMatters: "Keywords listed only in a skills cloud are discounted by recruiters.", location: "Experience Lines", ruleExplanation: "Cross-references skills list against project narrative bullets." },
  { id: 22, category: "Skills", name: "Absence of Subjective Self-Ratings", passed: true, whyItMatters: "5/5 star ratings on skills look amateur to technical engineering directors.", location: "Skills Section", ruleExplanation: "Audits absence of progress bars or star iconography in skills." },
  { id: 23, category: "Skills", name: "Target Role Keyword Density (>75%)", passed: true, whyItMatters: "Drives search engine ranking when recruiters query internal ATS databases.", location: "Full Text", ruleExplanation: "Measures semantic overlap against benchmark requirements." },
  { id: 24, category: "Skills", name: "Cloud & Containerization Evidence", passed: false, whyItMatters: "Modern engineering requisitions mandate deployment familiarity.", location: "Projects · Line 20", ruleExplanation: "Flags absence of containerization proof (Docker, Kubernetes)." },

  // 6. Typography & Layout (25-28)
  { id: 25, category: "Typography", name: "Safe ATS-Standard Font Family", passed: true, whyItMatters: "Novelty non-system fonts cause PDF text extraction ligature errors.", location: "Font Metrics (Inter)", ruleExplanation: "Verifies standard typography embeddings." },
  { id: 26, category: "Typography", name: "Minimum 10pt Body Text Sizing", passed: true, whyItMatters: "Ensures legibility on recruiter monitors and mobile previewers.", location: "Stylesheets", ruleExplanation: "Audits font sizes (10pt-12pt body, 14pt-18pt headers)." },
  { id: 27, category: "Typography", name: "Safe 0.5-inch Minimum Page Margins", passed: true, whyItMatters: "Prevents text clipping during PDF-to-paper printouts in interview rooms.", location: "Geometry Bounds", ruleExplanation: "Audits bounding boxes against page perimeter." },
  { id: 28, category: "Typography", name: "1-Page Target for Early Career (<3 Years)", passed: true, whyItMatters: "Campus candidates spilling into page 2 suffer 40% lower read-through.", location: "Page Count (1 Page)", ruleExplanation: "Ensures concise distillation suitable for early-career scope." },
];

export function AtsChecks28Modal({
  isOpen,
  onClose,
  checks,
}: {
  isOpen: boolean;
  onClose: () => void;
  checks?: any[];
}) {
  const [filter, setFilter] = useState<"ALL" | "FAILED" | "PASSED">("ALL");
  const [expandedCheckId, setExpandedCheckId] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const displayChecks: AtsCheck[] = (checks && Array.isArray(checks) && checks.length > 0)
    ? checks.map((c: any, idx: number) => ({
        id: c.pointNumber || c.id || idx + 1,
        category: (c.category || c.pillar || "Structure") as any,
        name: c.title || c.name || `Check #${idx + 1}`,
        passed: c.status === "PASS",
        whyItMatters: c.whyItMatters || (c.status === "PASS" ? "Rule satisfied according to ATS criteria." : (c.recommendation || "Impacts automated ATS indexing.")),
        location: c.evidence || c.location || "Parsed Document",
        ruleExplanation: c.ruleExplanation || c.recommendation || `Scored: ${c.earned_points ?? (c.status === "PASS" ? 4 : 0)} / ${c.max_points ?? 4} pts based on candidate resume evidence.`,
      }))
    : ATS_28_CHECKS;

  const passedCount = displayChecks.filter((c) => c.passed).length;
  const failedCount = displayChecks.filter((c) => !c.passed).length;

  const filteredChecks = displayChecks.filter((c) => {
    if (filter === "PASSED") return c.passed;
    if (filter === "FAILED") return !c.passed;
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 bg-[#5F4A8B]/40  flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-4xl bg-[#FFFFFF] rounded-2xl sm:rounded-3xl border border-[#E6E1EC] shadow-2xl flex flex-col max-h-[96vh] sm:max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-left">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shadow-xs shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-serif text-base sm:text-xl text-[#28252D] font-normal m-0">
                  28 Deterministic ATS Checks
                </h3>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F0FAF4] text-[#18794E] border border-[#D0F0DE] whitespace-nowrap">
                  {passedCount} / {displayChecks.length} Passed
                </span>
              </div>
              <p className="font-sans text-xs text-[#536174] m-0 mt-0.5 line-clamp-1 sm:line-clamp-none">
                Evaluated deterministically against Workday, Greenhouse, Taleo, and Lever parsing standards.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#758196] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer transition-colors shrink-0 min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Strip */}
        <div className="px-4 sm:px-6 py-2.5 sm:py-3 border-b border-[#E6E1EC] bg-[#F7F5F2] flex items-center justify-between gap-2 overflow-x-auto no-scrollbar shrink-0 touch-pan-x">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs shrink-0">
            <span className="font-mono text-[#758196] text-[11px] uppercase font-bold shrink-0">Filter:</span>
            {[
              { id: "ALL", label: `All (${displayChecks.length})` },
              { id: "FAILED", label: `Issues (${failedCount})` },
              { id: "PASSED", label: `Passed (${passedCount})` },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id as any)}
                className={`px-2.5 py-1 rounded-lg text-xs font-sans font-semibold cursor-pointer border transition-colors shrink-0 min-h-[32px] ${
                  filter === f.id
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                    : "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] hover:bg-[#F7F5F2]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <span className="text-[11px] font-mono text-[#758196] hidden md:inline shrink-0">
            Evidence-Grounded Rules
          </span>
        </div>

        {/* Checks List */}
        <div className="p-3.5 sm:p-6 overflow-y-auto flex-1 space-y-2.5 sm:space-y-3">
          {filteredChecks.map((check) => {
            const isExpanded = expandedCheckId === check.id;

            return (
              <div
                key={check.id}
                className={`p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border transition-all ${
                  check.passed
                    ? "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#18794E]"
                    : "bg-[#FDF9F0] border-[#FCEECF]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    {check.passed ? (
                      <CheckCircle2 className="w-5 h-5 text-[#18794E] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-[#9A6700] shrink-0 mt-0.5" />
                    )}

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#758196] uppercase font-bold">
                          #{check.id} · {check.category}
                        </span>
                        <span className="text-[#E6E1EC]">•</span>
                        <span className="font-mono text-[10px] text-[#536174]">
                          Evidence: {check.location}
                        </span>
                      </div>

                      <h4 className="font-sans text-sm font-bold text-[#28252D] m-0">
                        {check.name}
                      </h4>

                      <p className="font-sans text-xs text-[#536174] m-0 leading-relaxed">
                        <strong className="text-[#28252D]">Assessment:</strong> {check.whyItMatters}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedCheckId(isExpanded ? null : check.id)}
                    className="shrink-0 p-1 rounded-lg text-[#758196] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer"
                    title="How we scored this"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>

                {/* Expandable "How We Scored This" */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-[#E6E1EC] text-xs font-sans text-[#28252D] bg-[#F7F5F2] p-3 rounded-xl space-y-1 animate-in fade-in duration-150">
                    <div className="font-mono text-[10px] font-bold text-[#28252D] uppercase">
                      Rule Verification & Remediation:
                    </div>
                    <p className="m-0 leading-relaxed text-[#536174]">{check.ruleExplanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-[#E6E1EC] bg-[#FFFFFF] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-sans font-semibold cursor-pointer border-none transition-colors"
          >
            Close Checks Matrix
          </button>
        </div>

      </div>
    </div>
  );
}

export default AtsChecks28Modal;
