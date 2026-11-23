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
      {/* ── Category Tabs ── */}
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1 border-b border-[#E2E8F0]">
        {(Object.keys(CATEGORY_LABELS) as SkillCategoryKey[]).map((cat) => {
          const count = (skillMap[cat] || []).length;
          const isActive = activeCategory === cat;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold tracking-tight transition-all shrink-0 cursor-pointer border-none ${
                isActive
                  ? "bg-[#6941F5] text-white shadow-xs font-bold"
                  : "bg-transparent text-[#64748B] hover:text-[#17143F] hover:bg-[#F8FAFC]"
              }`}
            >
              <span>{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
              {count > 0 && (
                <span
                  className={`ml-1 text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? "bg-white/25 text-white" : "bg-[#F0ECFF] text-[#6941F5]"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── Add Skill Input Box ── */}
      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
          Add {CATEGORY_LABELS[activeCategory]}
        </label>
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
            placeholder={`Type ${activeCategory} skill and press Enter...`}
            className="flex-1 h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
          />
          <button
            type="button"
            onClick={() => handleAddSkill()}
            className="h-9 px-4 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-semibold transition-all cursor-pointer shadow-xs shrink-0"
          >
            Add
          </button>
        </div>
      </div>

      {/* ── Display Selected Skills as Compact Chips ── */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
            Current {CATEGORY_LABELS[activeCategory]} ({currentCategorySkills.length})
          </span>
          <span className="text-[11px] text-[#10B981] font-semibold">
            Total indexed: {totalSkillCount}
          </span>
        </div>

        {currentCategorySkills.length === 0 ? (
          <p className="text-xs text-[#64748B] italic py-1">
            No {activeCategory} skills added yet. Select from suggestions below or type above.
          </p>
        ) : (
          <div className="flex flex-wrap gap-1">
            {currentCategorySkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-0.5 rounded-md bg-[#F0ECFF] border border-[#6941F5]/20 text-[#6941F5] text-[11px] font-semibold transition-all group"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[#6941F5]/60 hover:text-[#6941F5] hover:bg-[#6941F5]/10 transition-colors cursor-pointer border-none bg-transparent p-0"
                  title={`Remove ${skill}`}
                >
                  <X size={10} strokeWidth={2.5} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ── Recommended Skill Suggestions ── */}
      <div className="pt-2 border-t border-[#E2E8F0]">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block mb-1">
          Suggested for {activeCategory}
        </span>
        <div className="flex flex-wrap gap-1">
          {(SUGGESTED_SKILLS[activeCategory] || [])
            .filter((s) => !currentCategorySkills.includes(s))
            .slice(0, 7)
            .map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => handleAddSkill(sug)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E2E8F0] hover:border-[#6941F5]/30 text-[#64748B] hover:text-[#6941F5] text-[11px] font-medium transition-all cursor-pointer"
              >
                <Plus size={9} />
                <span>{sug}</span>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
