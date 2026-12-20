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
        <span className="text-xs font-semibold text-[#575163]">
          {achievements.length} {achievements.length === 1 ? "Honor" : "Honors"} Logged
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E8DFF0] hover:bg-[#392A59] text-[#5F4A8B] hover:text-white border border-[#5F4A8B]/25 text-xs font-bold transition-all duration-150 cursor-pointer shadow-2xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Honor</span>
        </button>
      </div>

      {achievements.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-[#E6E1EC] bg-[#FFFFFF] text-center space-y-2">
          <Trophy className="w-8 h-8 text-[#28252D]/40 mx-auto" />
          <p className="text-xs font-semibold text-[#28252D]">No honors or achievements added</p>
          <p className="text-[11px] text-[#575163]">
            Highlight hackathon wins, top performer awards, publications, or competitive recognitions.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] transition-colors shadow-sm"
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
              className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] transition-all overflow-hidden shadow-2xs"
            >
              {/* Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className="flex items-center justify-between p-3 cursor-pointer select-none hover:bg-[#FFFFFF] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#FFFFFF] flex items-center justify-center text-[#9A6700] shrink-0 font-bold text-xs">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#28252D] truncate">
                      {item.title || "Untitled Achievement"}
                    </p>
                    <p className="text-[11px] text-[#575163] truncate">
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
                    className="p-1.5 rounded-lg text-[#575163] hover:text-[#B74747] hover:bg-[#FDF0F0] transition-colors"
                    title="Delete item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <div className="p-1 text-[#575163]">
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
                <div className="p-3.5 pt-0 border-t border-[#E6E1EC] mt-1 space-y-3 bg-[#FFFFFF]">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="sm:col-span-2">
                      <label className="block text-[13px] font-semibold text-[#28252D] mb-1.5">
                        Achievement Title <span className="text-[#5F4A8B] font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => handleUpdate(item.id, { title: e.target.value })}
                        placeholder="e.g. 1st Place - Global FinTech Hackathon"
                        className="w-full h-11 px-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium placeholder:text-[#28252D]/50 shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#28252D] mb-1.5">
                        Date / Year
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#28252D]/70" />
                        <input
                          type="text"
                          value={item.date || ""}
                          onChange={(e) => handleUpdate(item.id, { date: e.target.value })}
                          placeholder="2024"
                          className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium placeholder:text-[#28252D]/50 shadow-2xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[13px] font-semibold text-[#28252D]">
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
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5F4A8B] hover:underline cursor-pointer bg-transparent border-none"
                        >
                          <FileEdit className="w-3 h-3 text-[#5F4A8B]" />
                          Refine Phrasing
                        </button>
                      )}
                    </div>
                    <textarea
                      rows={3}
                      value={item.description}
                      onChange={(e) =>
                        handleUpdate(item.id, { description: e.target.value })
                      }
                      placeholder="Selected out of 2,400+ international developers for building an autonomous fraud-detection bot..."
                      className="w-full p-3 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 resize-y font-medium placeholder:text-[#28252D]/50 shadow-2xs"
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
