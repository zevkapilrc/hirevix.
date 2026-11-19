"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Sliders,
  Check,
  Compass,
  Code2,
  GraduationCap,
  FolderGit2,
  FileText,
  MessagesSquare,
  Briefcase,
  Wrench,
  Clock,
  Sparkles
} from "lucide-react";
import { RecommendationPreferencesDTO } from "../../types/recommendation";

interface RecommendationPreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: RecommendationPreferencesDTO;
  onSave: (updated: Partial<RecommendationPreferencesDTO>) => void;
}

export function RecommendationPreferencesModal({
  isOpen,
  onClose,
  preferences,
  onSave,
}: RecommendationPreferencesModalProps) {
  const [targetRole, setTargetRole] = useState(preferences.target_role_override || "");
  const [categories, setCategories] = useState<string[]>(preferences.preferred_categories || []);
  const [difficulty, setDifficulty] = useState(preferences.preferred_difficulty || "all");
  const [weeklyHours, setWeeklyHours] = useState(preferences.weekly_learning_hours || 5);
  const [explorationRate, setExplorationRate] = useState(preferences.exploration_rate || 0.2);

  useEffect(() => {
    if (isOpen) {
      setTargetRole(preferences.target_role_override || "");
      setCategories(preferences.preferred_categories || []);
      setDifficulty(preferences.preferred_difficulty || "all");
      setWeeklyHours(preferences.weekly_learning_hours || 5);
      setExplorationRate(preferences.exploration_rate || 0.2);
    }
  }, [isOpen, preferences]);

  if (!isOpen) return null;

  const allCategories = [
    { id: "career", label: "Career & Roles", icon: Compass },
    { id: "skills", label: "Skill Priorities", icon: Code2 },
    { id: "learning", label: "Courses & Paths", icon: GraduationCap },
    { id: "projects", label: "Practical Projects", icon: FolderGit2 },
    { id: "resume", label: "Resume Enhancements", icon: FileText },
    { id: "interview", label: "Interview Practice", icon: MessagesSquare },
    { id: "jobs", label: "Job Opportunities", icon: Briefcase },
    { id: "tools", label: "Platform Tools", icon: Wrench },
  ];

  const handleCategoryToggle = (catId: string) => {
    setCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      target_role_override: targetRole.trim() || undefined,
      preferred_categories: categories,
      preferred_difficulty: difficulty,
      weekly_learning_hours: weeklyHours,
      exploration_rate: explorationRate,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rec-preferences-title"
      className="fixed inset-0 bg-[#0E0C22]/50 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full border border-[#E9E2FF] shadow-2xl overflow-hidden flex flex-col max-h-[85vh] select-none">
        {/* Header */}
        <div className="p-5 border-b border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#6941F5] flex items-center justify-center text-white shadow-xs">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 id="rec-preferences-title" className="text-sm font-bold text-[#17143F]">
                Recommendation Controls & Preferences
              </h2>
              <p className="text-xs text-[#51607A]">
                Customize your target focus and discovery categories
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#E9E2FF]/60 transition-colors border-none bg-transparent cursor-pointer"
            aria-label="Close preferences"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Target Role Override */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block mb-1">
              Target Career Role
            </label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. AI Systems Engineer, Full Stack Architect"
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:ring-2 focus:ring-[#6941F5]/20 font-medium"
            />
            <p className="text-[11px] text-[#51607A] mt-1">
              Recommendations will automatically calibrate opportunities and prerequisites for this role.
            </p>
          </div>

          {/* Preferred Categories */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block mb-2">
              Active Recommendation Categories
            </label>
            <div className="grid grid-cols-2 gap-2">
              {allCategories.map((c) => {
                const isChecked = categories.includes(c.id);
                const Icon = c.icon;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleCategoryToggle(c.id)}
                    className={`p-2.5 rounded-xl border text-left flex items-center justify-between text-xs font-semibold transition-all cursor-pointer ${
                      isChecked
                        ? "bg-[#F0ECFF]/40 border-[#6941F5] text-[#17143F]"
                        : "bg-white border-[#E9E2FF] text-[#51607A] hover:border-[#6941F5]/30"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-3.5 h-3.5 text-[#6941F5]" />
                      <span>{c.label}</span>
                    </div>
                    {isChecked && <Check className="w-3.5 h-3.5 text-[#6941F5]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Learning Hours & Difficulty */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block mb-1">
                Weekly Study Time
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(parseInt(e.target.value) || 5)}
                  className="w-20 px-3 py-1.5 text-xs rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] font-bold"
                />
                <span className="text-xs text-[#51607A]">hours / week</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#17143F] block mb-1">
                Difficulty Level
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] font-semibold"
              >
                <option value="all">All Levels (Balanced)</option>
                <option value="beginner">Foundational</option>
                <option value="intermediate">Intermediate / Standard</option>
                <option value="advanced">Advanced / Production</option>
              </select>
            </div>
          </div>

          {/* Discovery / Exploration Rate */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold uppercase tracking-wider text-[#17143F]">
                Discovery Exploration Rate
              </label>
              <span className="text-xs font-bold text-[#6941F5]">
                {Math.round(explorationRate * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={0.5}
              step={0.05}
              value={explorationRate}
              onChange={(e) => setExplorationRate(parseFloat(e.target.value))}
              className="w-full accent-[#6941F5] cursor-pointer"
            />
            <p className="text-[10px] text-[#51607A] mt-1">
              Higher rates introduce adjacent career disciplines and emerging technology trends.
            </p>
          </div>

          {/* Footer Save */}
          <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-[#51607A] hover:bg-[#FAF8FF] cursor-pointer border-none bg-transparent"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
            >
              Save Preferences
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
