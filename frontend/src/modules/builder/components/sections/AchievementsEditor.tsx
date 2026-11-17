"use client";

import React, { useState } from "react";
import {
  Trophy,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Calendar,
  FileEdit,
} from "lucide-react";
import { AchievementItem } from "@/src/modules/templates/types/template-types";

interface AchievementsEditorProps {
  achievements: AchievementItem[];
  onChange: (achievements: AchievementItem[]) => void;
  onAIImprove?: (text: string, onApply: (improved: string) => void) => void;
}

export function AchievementsEditor({
  achievements,
  onChange,
  onAIImprove,
}: AchievementsEditorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    achievements[0]?.id || null
  );

  const handleAdd = () => {
    const newAch: AchievementItem = {
      id: "ach-" + Date.now().toString(36),
      title: "",
      description: "",
      date: "",
    };
    onChange([...achievements, newAch]);
    setExpandedId(newAch.id);
  };

  const handleUpdate = (id: string, updates: Partial<AchievementItem>) => {
    onChange(
      achievements.map((a) => (a.id === id ? { ...a, ...updates } : a))
    );
  };

  const handleDelete = (id: string) => {
    onChange(achievements.filter((a) => a.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  return (
    <div className="space-y-3">
      {/* ── Top Header Bar ── */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-semibold text-[#51607A]">
          {achievements.length} {achievements.length === 1 ? "Honor" : "Honors"} Logged
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-bold transition-all duration-150 cursor-pointer shadow-2xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Honor</span>
        </button>
      </div>

      {achievements.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-[#E9E2FF] bg-[#FAF8FF] text-center space-y-2">
          <Trophy className="w-8 h-8 text-[#51607A]/40 mx-auto" />
          <p className="text-xs font-semibold text-[#17143F]">No honors or achievements added</p>
          <p className="text-[11px] text-[#51607A]">
            Highlight hackathon wins, top performer awards, publications, or competitive recognitions.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add First Achievement</span>
          </button>
        </div>
      ) : (
        achievements.map((item, index) => {
          const isExpanded = expandedId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-xl border border-[#E9E2FF] bg-white transition-all overflow-hidden shadow-2xs"
            >
              {/* Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className="flex items-center justify-between p-3 cursor-pointer select-none hover:bg-[#FAF8FF] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#FAF8FF] flex items-center justify-center text-[#9A6700] shrink-0 font-bold text-xs">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17143F] truncate">
                      {item.title || "Untitled Achievement"}
                    </p>
                    <p className="text-[11px] text-[#51607A] truncate">
                      {item.date || "No date specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 ml-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(item.id);
                    }}
                    className="p-1.5 rounded-lg text-[#51607A] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <div className="p-1 text-[#51607A]">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </div>
              </div>

              {/* Collapsible Content */}
              {isExpanded && (
                <div className="p-3.5 pt-0 border-t border-[#E9E2FF] mt-1 space-y-3 bg-white">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#17143F] mb-1">
                        Achievement Title <span className="text-[#6941F5] font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => handleUpdate(item.id, { title: e.target.value })}
                        placeholder="e.g. 1st Place - Global FinTech Hackathon"
                        className="w-full h-9.5 px-3 text-xs sm:text-[13px] rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#17143F] mb-1">
                        Date / Year
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#51607A]/70" />
                        <input
                          type="text"
                          value={item.date || ""}
                          onChange={(e) => handleUpdate(item.id, { date: e.target.value })}
                          placeholder="2024"
                          className="w-full h-9.5 pl-8 pr-3 text-xs sm:text-[13px] rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-semibold text-[#17143F]">
                        Description & Impact
                      </label>
                      {onAIImprove && (
                        <button
                          type="button"
                          onClick={() => {
                            if (item.description) {
                              onAIImprove(item.description, (improved) =>
                                handleUpdate(item.id, { description: improved })
                              );
                            }
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6941F5] hover:underline cursor-pointer bg-transparent border-none"
                        >
                          <FileEdit className="w-3 h-3 text-[#6941F5]" />
                          Refine Phrasing
                        </button>
                      )}
                    </div>
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) =>
                        handleUpdate(item.id, { description: e.target.value })
                      }
                      placeholder="Selected out of 2,400+ international developers for building an autonomous fraud-detection bot..."
                      className="w-full p-2.5 text-xs sm:text-[13px] rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 resize-none font-medium placeholder:text-[#51607A]/50"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
