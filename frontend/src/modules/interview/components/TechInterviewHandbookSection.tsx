"use client";

import React, { useState } from "react";
import { BookOpen, ExternalLink, Sparkles, HelpCircle, CheckCircle2, ChevronRight, X } from "lucide-react";
import { TECH_INTERVIEW_HANDBOOK_RESOURCES } from "../data/techInterviewHandbookResources";
import { TechInterviewHandbookResource } from "../types";

export const TechInterviewHandbookSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeExplainModal, setActiveExplainModal] = useState<TechInterviewHandbookResource | null>(null);

  const filteredResources = TECH_INTERVIEW_HANDBOOK_RESOURCES.filter((r) => {
    if (selectedCategory !== "all" && r.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <section className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E3F5] pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#120D2B]/8 px-2 py-0.5 rounded-full border border-[#120D2B]/20">
              Free Open-Source Hub
            </span>
            <span className="text-xs text-[#6B6585]">•</span>
            <span className="text-xs text-[#6B6585] font-semibold">Tech Interview Handbook Layer</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1535] tracking-tight">
            Curated Free Interview Resources
          </h2>
          <p className="text-xs text-[#6B6585] mt-0.5">
            Battle-tested open-source guides curated from the industry-standard Tech Interview Handbook by Yangshun Tay, enhanced with Hyrevix personalizations.
          </p>
        </div>
      </div>

      {/* Attribution Banner (Section 14 & 56) */}
      <div className="bg-[#EEE9E0]/40 border border-[#E7E3F5] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <span className="font-extrabold text-[#1B1535] block">
            Open-Source Attribution Notice:
          </span>
          <p className="text-[#6B6585] text-[11px] leading-relaxed">
            Resources below reference public educational materials created by <strong>Yangshun Tay</strong> and the open-source contributors of <strong>Tech Interview Handbook</strong>. Hyrevix personalizes and maps these study guides to your active Skill Gap profile.
          </p>
        </div>

        <a
          href="https://www.techinterviewhandbook.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3.5 py-1.5 rounded-xl bg-[#FFFCF7] hover:bg-[#EEE9E0] text-[#1B1535] font-bold border border-[#E7E3F5] transition flex items-center gap-1.5 shrink-0 shadow-2xs"
        >
          <span>Visit Official Handbook</span>
          <ExternalLink size={12} />
        </a>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
        {["all", "Coding Interview Preparation", "Coding Cheatsheets", "Algorithm Study Guides", "Behavioral Interview Prep", "Interview Best Practices"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer whitespace-nowrap ${
              selectedCategory === cat
                ? "bg-[#120D2B] text-[#FFFCF7]"
                : "bg-[#EEE9E0]/40 text-[#6B6585] hover:bg-[#EEE9E0] border border-[#E7E3F5]"
            }`}
          >
            {cat === "all" ? "All Resources" : cat}
          </button>
        ))}
      </div>

      {/* Grid of Resource Cards (Section 14 & 58) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] p-5 space-y-4 hover:border-[#120D2B]/40 transition flex flex-col justify-between shadow-2xs hover:shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[10px] font-bold text-[#6B6585] uppercase tracking-wider">
                  {res.category}
                </span>
                <span className="text-[9px] font-mono font-bold bg-[#FAF8FF] text-[#16A34A] px-1.5 py-0.2 rounded border border-[#16A34A]/30">
                  FREE
                </span>
              </div>

              <div>
                <h3 className="text-base font-extrabold text-[#1B1535] leading-snug">
                  {res.title}
                </h3>
                <p className="text-xs text-[#6B6585] mt-1 leading-relaxed">
                  {res.description}
                </p>
              </div>

              {/* Hyrevix Recommendation Layer */}
              <div className="bg-[#EEE9E0]/40 p-3 rounded-xl border border-[#E7E3F5] space-y-1 text-xs">
                <span className="font-bold text-[#120D2B] text-[11px] block">
                  Why Hyrevix Recommends This:
                </span>
                <p className="text-[#6B6585] text-[11px] leading-snug">
                  {res.whyHirevixRecommends}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-[#E7E3F5] flex items-center justify-between gap-2 text-xs">
              <button
                onClick={() => setActiveExplainModal(res)}
                className="text-[#120D2B] font-bold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Sparkles size={12} />
                <span>Explain with AI</span>
              </button>

              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Open Free Resource</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* ── AI EXPLAIN ASSISTANT MODAL (Section 59) ── */}
      {activeExplainModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#E7E3F5] pb-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-[#120D2B] text-xs font-bold">
                  <Sparkles size={13} />
                  <span>Hyrevix AI Study Assistant</span>
                </div>
                <h3 className="text-base font-extrabold text-[#1B1535]">
                  Concept Breakdown: {activeExplainModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveExplainModal(null)}
                className="w-7 h-7 rounded-full bg-[#EEE9E0] hover:bg-[#E7E3F5] text-[#6B6585] flex items-center justify-center cursor-pointer transition"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-3 text-xs text-[#6B6585] leading-relaxed">
              <p>
                Here is how Hyrevix AI synthesizes this topic for high-retention interview prep:
              </p>

              <div className="bg-[#EEE9E0]/40 p-3.5 rounded-xl border border-[#E7E3F5] space-y-2">
                <span className="font-bold text-[#1B1535] block">Core takeaways to remember:</span>
                <ul className="list-disc pl-4 space-y-1 text-[#6B6585] text-[11px]">
                  {activeExplainModal.whatYouWillLearn.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <p className="text-[11px] text-[#6B6585]">
                To read the full in-depth chapter with all code illustrations, open the original open-source document below.
              </p>
            </div>

            <div className="pt-2 border-t border-[#E7E3F5] flex items-center justify-between">
              <button
                onClick={() => setActiveExplainModal(null)}
                className="px-4 py-2 rounded-xl bg-[#FFFCF7] hover:bg-[#EEE9E0] text-[#1B1535] font-bold text-xs border border-[#E7E3F5] cursor-pointer transition"
              >
                Close
              </button>
              <a
                href={activeExplainModal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] font-bold text-xs transition flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Read Original Guide</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
