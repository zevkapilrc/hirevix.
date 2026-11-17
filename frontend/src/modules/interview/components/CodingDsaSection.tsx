"use client";

import React, { useState } from "react";
import {
  Code2,
  Search,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  X,
  AlertTriangle,
  Clock,
  Sparkles,
  Layers,
} from "lucide-react";
import { DsaTopic } from "../types";
import { DSA_TOPICS_CATALOG } from "../data/dsaTopicsCatalog";

interface CodingDsaSectionProps {
  onPracticeTopic: (topic: DsaTopic) => void;
}

export const CodingDsaSection: React.FC<CodingDsaSectionProps> = ({
  onPracticeTopic,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");
  const [selectedTopic, setSelectedTopic] = useState<DsaTopic | null>(null);

  const filteredTopics = DSA_TOPICS_CATALOG.filter((t) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.patterns.some((p) => p.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (difficultyFilter !== "all" && t.difficulty.toLowerCase() !== difficultyFilter.toLowerCase()) {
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
              Pattern-Based Learning
            </span>
            <span className="text-xs text-[#6B6585]">•</span>
            <span className="text-xs text-[#6B6585] font-semibold">20 Core Categories</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1535] tracking-tight">
            Data Structures & Algorithms Roadmap
          </h2>
          <p className="text-xs text-[#6B6585] mt-0.5">
            Master the underlying algorithmic patterns instead of blindly memorizing hundreds of disconnected questions.
          </p>
        </div>

        {/* Quick Search & Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6585]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search DSA topics (e.g. Sliding Window, Trees)..."
              className="pl-8 pr-3 py-2 rounded-xl border border-[#E7E3F5] bg-[#EEE9E0]/40 text-xs font-medium text-[#1B1535] placeholder:text-[#6B6585] outline-none focus:border-[#120D2B] focus:bg-[#FFFCF7] w-64"
            />
          </div>

          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="py-2 px-3 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] text-xs font-bold text-[#1B1535] outline-none focus:border-[#120D2B]"
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Grid of 20 DSA Topics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {filteredTopics.map((topic) => {
          return (
            <div
              key={topic.id}
              onClick={() => setSelectedTopic(topic)}
              className="bg-[#EEE9E0]/40 hover:bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] hover:border-[#120D2B]/40 p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-3 group shadow-2xs hover:shadow-xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] font-bold text-[#6B6585] uppercase tracking-wider">
                    {topic.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      topic.difficulty === "Easy"
                        ? "bg-[#FAF8FF] text-[#16A34A] border border-[#16A34A]/30"
                        : topic.difficulty === "Medium"
                        ? "bg-[#FAF8FF] text-[#D97706] border border-[#D97706]/30"
                        : "bg-[#FAF8FF] text-[#DC2626] border border-[#DC2626]/30"
                    }`}
                  >
                    {topic.difficulty}
                  </span>
                </div>

                <h3 className="text-sm font-extrabold text-[#1B1535] group-hover:text-[#120D2B] transition">
                  {topic.name}
                </h3>

                <p className="text-[11px] text-[#6B6585] line-clamp-2 leading-relaxed">
                  {topic.overview}
                </p>
              </div>

              {/* Progress & Quick Stats */}
              <div className="space-y-2 pt-2 border-t border-[#E7E3F5]/70">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#6B6585] font-medium">Mastery</span>
                  <span className="font-mono font-bold text-[#1B1535]">
                    {topic.progressPercent}%
                  </span>
                </div>

                <div className="w-full bg-[#E7E3F5] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#120D2B] h-full rounded-full transition-all duration-500"
                    style={{ width: `${topic.progressPercent}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] text-[#6B6585] pt-1">
                  <span>{topic.questionsCount} questions</span>
                  <span className="text-[#120D2B] font-bold flex items-center gap-0.5 group-hover:translate-x-0.5 transition">
                    <span>Study & Practice</span>
                    <ChevronRight size={11} />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── TOPIC DEEP STUDY DRAWER (Section 13) ── */}
      {selectedTopic && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
          <div
            className="w-full max-w-2xl bg-[#FFFCF7] h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-[#E7E3F5] flex items-start justify-between gap-4 sticky top-0 bg-[#FFFCF7] z-10">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#6B6585] bg-[#EEE9E0] px-2 py-0.5 rounded">
                    {selectedTopic.category}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#16A34A] bg-[#FAF8FF] px-2 py-0.5 rounded border border-[#16A34A]/30">
                    {selectedTopic.difficulty}
                  </span>
                </div>

                <h2 className="text-2xl font-extrabold text-[#1B1535] tracking-tight">
                  {selectedTopic.name}
                </h2>
                <p className="text-xs text-[#6B6585]">
                  Estimated study time: ~{selectedTopic.estimatedHours} hours • {selectedTopic.questionsCount} curated problems
                </p>
              </div>

              <button
                onClick={() => setSelectedTopic(null)}
                className="w-8 h-8 rounded-full bg-[#EEE9E0] hover:bg-[#E7E3F5] text-[#6B6585] hover:text-[#1B1535] flex items-center justify-center transition cursor-pointer shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="p-6 space-y-6 flex-1 text-xs leading-relaxed">
              
              {/* Why it Matters */}
              <div className="space-y-1.5 bg-[#EEE9E0]/40 p-4 rounded-2xl border border-[#E7E3F5]">
                <span className="font-extrabold text-[#1B1535] block">Why it matters in interviews:</span>
                <p className="text-[#6B6585]">{selectedTopic.whyItMatters}</p>
              </div>

              {/* Core Concepts */}
              <div className="space-y-2">
                <span className="font-extrabold uppercase tracking-wider text-[#6B6585] text-[10px] block">
                  Core Concepts to Know
                </span>
                <ul className="space-y-1.5 list-disc pl-4 text-[#1B1535]">
                  {selectedTopic.coreConcepts.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>

              {/* Complexity Analysis */}
              <div className="space-y-2 bg-[#EEE9E0]/40 p-4 rounded-2xl border border-[#E7E3F5]">
                <span className="font-extrabold uppercase tracking-wider text-[#6B6585] text-[10px] block">
                  Time & Space Complexity
                </span>
                <div className="space-y-1 text-[#1B1535]">
                  <div><strong>Time: </strong><span className="font-mono text-[#120D2B] font-bold">{selectedTopic.complexity.time}</span></div>
                  <div><strong>Space: </strong><span className="font-mono text-[#6B6585]">{selectedTopic.complexity.space}</span></div>
                  <p className="text-[11px] text-[#6B6585] mt-1">{selectedTopic.complexity.notes}</p>
                </div>
              </div>

              {/* Patterns & Templates */}
              <div className="space-y-2">
                <span className="font-extrabold uppercase tracking-wider text-[#6B6585] text-[10px] block">
                  Recurring Interview Patterns
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTopic.patterns.map((p) => (
                    <span key={p} className="px-2.5 py-1 rounded-lg bg-[#FFFCF7] border border-[#E7E3F5] font-semibold text-[#1B1535] text-[11px]">
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Common Pitfalls & Mistakes */}
              <div className="space-y-2 bg-[#FAF8FF]/60 p-4 rounded-2xl border border-[#DC2626]/20">
                <span className="font-extrabold uppercase tracking-wider text-[#DC2626] text-[10px] flex items-center gap-1">
                  <AlertTriangle size={12} />
                  <span>Common Interview Mistakes</span>
                </span>
                <ul className="space-y-1 list-disc pl-4 text-[#DC2626] text-[11px]">
                  {selectedTopic.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>

              {/* Practice Questions List */}
              <div className="space-y-2.5">
                <span className="font-extrabold uppercase tracking-wider text-[#6B6585] text-[10px] block">
                  Curated Practice Problems
                </span>
                <div className="space-y-1.5">
                  {selectedTopic.practiceQuestions.map((q, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] flex items-center justify-between hover:border-[#120D2B]/40 transition"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-md bg-[#EEE9E0] text-[#1B1535] flex items-center justify-center font-mono font-bold text-[10px]">
                          {i + 1}
                        </span>
                        <span className="font-bold text-[#1B1535]">{q.title}</span>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        q.difficulty === "Easy" ? "bg-[#FAF8FF] text-[#16A34A] border border-[#16A34A]/30" :
                        q.difficulty === "Medium" ? "bg-[#FAF8FF] text-[#D97706] border border-[#D97706]/30" : "bg-[#FAF8FF] text-[#DC2626] border border-[#DC2626]/30"
                      }`}>
                        {q.difficulty}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Free Resource Attribution */}
              {selectedTopic.freeResource && (
                <div className="p-4 rounded-2xl border border-[#E7E3F5] bg-[#EEE9E0]/40 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-[#6B6585] font-bold uppercase tracking-wider block">
                      Free Open-Source Reference
                    </span>
                    <span className="font-bold text-[#1B1535] block mt-0.5">
                      {selectedTopic.freeResource.title}
                    </span>
                    <span className="text-[11px] text-[#6B6585]">
                      Source: {selectedTopic.freeResource.source}
                    </span>
                  </div>
                  <a
                    href={selectedTopic.freeResource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-[#FFFCF7] hover:bg-[#EEE9E0] text-[#120D2B] font-bold text-xs border border-[#E7E3F5] transition flex items-center gap-1 shrink-0"
                  >
                    <span>Open Resource</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              )}

            </div>

            {/* Drawer Footer CTA */}
            <div className="p-5 border-t border-[#E7E3F5] bg-[#EEE9E0]/30 flex items-center justify-between gap-3 sticky bottom-0 z-10">
              <button
                onClick={() => setSelectedTopic(null)}
                className="px-4 py-2.5 rounded-xl bg-[#FFFCF7] hover:bg-[#EEE9E0] text-[#1B1535] font-bold text-xs border border-[#E7E3F5] transition cursor-pointer"
              >
                Close Study Sheet
              </button>

              <button
                onClick={() => {
                  onPracticeTopic(selectedTopic);
                  setSelectedTopic(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] font-bold text-xs transition cursor-pointer flex items-center gap-1.5 shadow-xs"
              >
                <Code2 size={13} />
                <span>Launch Practice Lab</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
