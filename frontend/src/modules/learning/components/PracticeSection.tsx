"use client";

import React, { useState } from "react";
import { Code2, HelpCircle, ArrowRight } from "lucide-react";
import { PRACTICE_CATALOG } from "../data/practiceCatalog";
import { useRouter } from "next/navigation";

export const PracticeSection: React.FC = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});

  const categories = [
    { id: "all", label: "All Drills" },
    { id: "coding", label: "Coding & Algorithms" },
    { id: "sql", label: "SQL & Relational" },
    { id: "machine_learning", label: "Machine Learning" },
    { id: "system_design", label: "System Design" },
  ];

  const filteredDrills = selectedCategory === "all"
    ? PRACTICE_CATALOG
    : PRACTICE_CATALOG.filter((d) => d.category === selectedCategory);

  const toggleHint = (drillId: string) => {
    setRevealedHints((prev) => ({
      ...prev,
      [drillId]: !prev[drillId],
    }));
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0B1535] tracking-tight flex items-center gap-2 m-0">
            <Code2 size={20} className="text-[#120D2B]" />
            <span>Interactive Code & Architectural Drills</span>
          </h2>
          <p className="text-xs text-[#4A5578] mt-1 m-0">
            Reinforce theoretical concepts with algorithmic challenges, SQL queries, and system design problems.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                selectedCategory === cat.id
                  ? "bg-[#120D2B] text-white border-[#120D2B] shadow-xs"
                  : "bg-white text-[#4A5578] border-[#E9E2FF] hover:bg-[#F5F7FC]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Drills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDrills.map((drill) => (
          <div
            key={drill.id}
            className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#E9E2FF] transition-all shadow-xs space-y-3 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold font-mono uppercase px-2 py-0.5 rounded bg-[#F5F7FC] border border-[#E9E2FF] text-[#4A5578]">
                  {drill.category} · {drill.difficulty}
                </span>
                <span className="text-[11px] font-semibold text-[#120D2B]">
                  {drill.skill}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-[#0B1535] leading-snug mb-1.5 m-0">
                {drill.title}
              </h3>

              <p className="text-xs text-[#4A5578] leading-relaxed line-clamp-3 mb-3 m-0">
                {drill.problemStatement}
              </p>

              {drill.starterCode && (
                <pre className="p-3 rounded-xl bg-[#0B1D33] text-[#F5F7FC] text-[11px] font-mono overflow-x-auto leading-relaxed max-h-32 mb-3 border border-[#120D2B]/20">
                  {drill.starterCode}
                </pre>
              )}

              {/* Hints Drawer */}
              {drill.hints && drill.hints.length > 0 && (
                <div className="pt-1">
                  <button
                    onClick={() => toggleHint(drill.id)}
                    className="text-[11px] font-bold text-[#4A5578] hover:text-[#120D2B] flex items-center gap-1 cursor-pointer transition bg-transparent border-none p-0"
                  >
                    <HelpCircle size={12} />
                    <span>{revealedHints[drill.id] ? "Hide Hints" : `View Hints (${drill.hints.length})`}</span>
                  </button>

                  {revealedHints[drill.id] && (
                    <ul className="mt-2 p-3 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] space-y-1 text-[11px] text-[#4A5578] list-disc pl-5">
                      {drill.hints.map((hint, hIdx) => (
                        <li key={hIdx}>{hint}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between">
              <span className="text-[10px] text-[#4A5578]">
                Platform: {drill.practicePlatform}
              </span>

              <button
                onClick={() => router.push(`/interview?role=${encodeURIComponent(drill.skill)}`)}
                className="px-3 py-1.5 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] hover:bg-[#F5F7FC] hover:text-[#120D2B] text-[#0B1535] text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
              >
                <span>Live Interview Drill</span>
                <ArrowRight size={11} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
