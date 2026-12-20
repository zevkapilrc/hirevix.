"use client";

import React, { useState, useEffect } from "react";
import { Plus, X, Tag } from "lucide-react";
import { SkillCategoryMap } from "@/src/modules/templates/types/template-types";

export type SkillCategoryKey = "technical" | "frameworks" | "tools" | "languages" | "soft";

interface SkillsEditorProps {
  skills: SkillCategoryMap | Record<string, string[]>;
  onChange: (updated: SkillCategoryMap) => void;
  initialCategory?: SkillCategoryKey;
}

const CATEGORY_LABELS: Record<SkillCategoryKey, string> = {
  technical: "Technical & Core Skills",
  frameworks: "Frameworks & Libraries",
  tools: "Tools & Infrastructure",
  languages: "Programming Languages",
  soft: "Leadership & Soft Skills",
};

const SUGGESTED_SKILLS: Record<SkillCategoryKey, string[]> = {
  technical: ["Distributed Systems", "REST APIs", "Microservices", "Data Structures", "Cloud Architecture", "System Design", "SQL"],
  frameworks: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS", "FastAPI", "PyTorch", "Spring Boot"],
  tools: ["Docker", "Kubernetes", "AWS", "Git", "PostgreSQL", "Redis", "Kafka", "Linux", "CI/CD"],
  languages: ["TypeScript", "Python", "Java", "Go", "C++", "JavaScript", "Rust"],
  soft: ["Cross-functional Leadership", "Agile / Scrum", "Technical Mentorship", "Stakeholder Communication", "Problem Solving"],
};

export function SkillsEditor({ skills, onChange, initialCategory = "technical" }: SkillsEditorProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryKey>(initialCategory);
  const [newSkillInput, setNewSkillInput] = useState("");

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  // Normalize skill map
  const skillMap: SkillCategoryMap = {
    technical: Array.isArray((skills as any)?.technical) ? (skills as any).technical : [],
    frameworks: Array.isArray((skills as any)?.frameworks) ? (skills as any).frameworks : [],
    tools: Array.isArray((skills as any)?.tools) ? (skills as any).tools : [],
    languages: Array.isArray((skills as any)?.languages) ? (skills as any).languages : [],
    soft: Array.isArray((skills as any)?.soft) ? (skills as any).soft : [],
  };

  const currentCategorySkills = skillMap[activeCategory] || [];

  const handleAddSkill = (skillToAdd?: string) => {
    const text = (skillToAdd || newSkillInput).trim();
    if (!text) return;

    if (currentCategorySkills.includes(text)) {
      setNewSkillInput("");
      return;
    }

    const updated = {
      ...skillMap,
      [activeCategory]: [...currentCategorySkills, text],
    };

    onChange(updated);
    setNewSkillInput("");
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    const updated = {
      ...skillMap,
      [activeCategory]: currentCategorySkills.filter((s) => s !== skillToRemove),
    };
    onChange(updated);
  };

  const totalSkillCount = Object.values(skillMap).reduce(
    (acc, curr) => acc + (Array.isArray(curr) ? curr.length : 0),
    0
  );

  return (
    <div className="space-y-3">
      {/* ── Main Card: Categories, Add Input & Active Chips ── */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-[0_1px_3px_rgba(20,31,25,0.04)] p-3.5 space-y-3">
        {/* Category Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-2 border-b border-[#F7F5F2]">
          {(Object.keys(CATEGORY_LABELS) as SkillCategoryKey[]).map((cat) => {
            const count = (skillMap[cat] || []).length;
            const isActive = activeCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold tracking-tight transition-all shrink-0 cursor-pointer border ${
                  isActive
                    ? "bg-[#6D28D9] text-white border-[#6D28D9] shadow-2xs font-bold"
                    : "bg-[#F7FAF9] text-[#7E778B] border-[#E6E1EC]/60 hover:text-[#28252D] hover:bg-[#F5F3FF]"
                }`}
              >
                <span>{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                {count > 0 && (
                  <span
                    className={`ml-1.5 text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isActive ? "bg-white/20 text-white" : "bg-[#F5F3FF] text-[#6D28D9]"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Add Skill Input Box */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B]">
              Add {CATEGORY_LABELS[activeCategory]}
            </label>
            <span className="text-[10.5px] font-bold text-[#6D28D9] bg-[#F5F3FF] border border-[#DDD6FE] px-2 py-0.5 rounded-full tabular-nums">
              {totalSkillCount} Total
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newSkillInput}
              onChange={(e) => setNewSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddSkill();
                }
              }}
              placeholder={`Type ${activeCategory} skill & press Enter...`}
              className="flex-1 h-9 px-3 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
            />
            <button
              type="button"
              onClick={() => handleAddSkill()}
              className="h-9 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#24352B] text-white border-none text-xs font-semibold transition-all cursor-pointer shadow-2xs shrink-0"
            >
              Add
            </button>
          </div>
        </div>

        {/* Current Skills Chips */}
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B] block mb-1.5">
            Added in {activeCategory} ({currentCategorySkills.length})
          </span>

          {currentCategorySkills.length === 0 ? (
            <p className="text-xs text-[#7E778B] italic py-1.5 px-2.5 rounded-xl bg-[#F7FAF9] border border-dashed border-[#E6E1EC]">
              No {activeCategory} skills yet. Tap a suggestion below or type above.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {currentCategorySkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] text-[#4C1D95] text-[11px] font-semibold transition-all"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="w-4 h-4 rounded-full flex items-center justify-center text-[#6D28D9]/70 hover:text-[#B74747] hover:bg-[#FDF0F0] transition-colors cursor-pointer border-none bg-transparent p-0"
                    title={`Remove ${skill}`}
                  >
                    <X size={10} strokeWidth={2.5} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Secondary Card: Recommended Skill Suggestions ── */}
      <div className="rounded-2xl border border-[#E6E1EC]/80 bg-[#FFFFFF] p-3.5 shadow-[0_1px_2px_rgba(20,31,25,0.03)]">
        <div className="flex items-center gap-1.5 mb-2">
          <Tag size={12} className="text-[#6D28D9]" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B]">
            One-Tap Suggested {activeCategory} Skills
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(SUGGESTED_SKILLS[activeCategory] || [])
            .filter((s) => !currentCategorySkills.includes(s))
            .slice(0, 7)
            .map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => handleAddSkill(sug)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#F7FAF9] hover:bg-[#F5F3FF] border border-[#E6E1EC] hover:border-[#6D28D9]/40 text-[#575163] hover:text-[#4C1D95] text-[11px] font-medium transition-all cursor-pointer"
              >
                <Plus size={10} className="text-[#6D28D9]" />
                <span>{sug}</span>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
