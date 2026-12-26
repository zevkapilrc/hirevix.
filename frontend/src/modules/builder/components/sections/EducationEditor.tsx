"use client";

import React, { useState } from "react";
import { GraduationCap, Plus, Trash2, Copy, ChevronDown, ChevronUp, ArrowUp, ArrowDown } from "lucide-react";
import { Education } from "@/src/modules/templates/types/template-types";

interface EducationEditorProps {
  education: Education[];
  onChange: (updated: Education[]) => void;
}

export function EducationEditor({ education, onChange }: EducationEditorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    education[0]?.id || null
  );

  const handleAddEdu = () => {
    const newId = `edu_${Date.now()}`;
    const newEdu: Education = {
      id: newId,
      institution: "",
      degree: "",
      field: "",
      location: "",
      startDate: "",
      endDate: "",
      grade: "",
      honors: [],
    };
    onChange([newEdu, ...education]);
    setExpandedId(newId);
  };

  const handleDeleteEdu = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(education.filter((edu) => edu.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  const handleDuplicateEdu = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const existing = education.find((edu) => edu.id === id);
    if (!existing) return;
    const duplicated: Education = {
      ...existing,
      id: `edu_${Date.now()}`,
      degree: existing.degree ? `${existing.degree} (Copy)` : "Degree (Copy)",
      honors: [...(existing.honors || [])],
    };
    const targetIdx = education.findIndex((edu) => edu.id === id);
    const updated = [...education];
    updated.splice(targetIdx + 1, 0, duplicated);
    onChange(updated);
    setExpandedId(duplicated.id);
  };

  const handleUpdateField = (
    id: string,
    field: keyof Education,
    val: string | string[]
  ) => {
    onChange(
      education.map((edu) => (edu.id === id ? { ...edu, [field]: val } : edu))
    );
  };

  const handleMoveEdu = (idx: number, dir: -1 | 1, e: React.MouseEvent) => {
    e.stopPropagation();
    const target = idx + dir;
    if (target < 0 || target >= education.length) return;
    const next = [...education];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {/* ── Top Header Bar ── */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-[11px] font-semibold text-[#7E778B] uppercase tracking-wider">
          {education.length} {education.length === 1 ? "Program" : "Programs"} Logged
        </span>
        <button
          type="button"
          onClick={handleAddEdu}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#174C3C] hover:bg-[#123D30] text-white text-xs font-semibold transition-colors cursor-pointer border-none shadow-sm"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Education</span>
        </button>
      </div>

      {education.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#FFFFFF] border border-dashed border-[#E6E1EC] text-center space-y-2">
          <GraduationCap className="w-8 h-8 text-[#94A3B8] mx-auto" />
          <p className="text-xs font-semibold text-[#28252D]">
            No education programs added yet
          </p>
          <p className="text-[11px] text-[#7E778B]">
            Document your degrees, certificates, or relevant academic training.
          </p>
          <button
            type="button"
            onClick={handleAddEdu}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] transition-colors cursor-pointer border-none shadow-xs"
          >
            <Plus size={13} />
            <span>Add Degree / School</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {education.map((edu, eduIdx) => {
            const isExpanded = expandedId === edu.id;
            const degreeDisplay = edu.degree ? `${edu.degree}${edu.field ? ` in ${edu.field}` : ""}` : "Degree Program";
            const schoolDisplay = edu.institution || "College / University";

            return (
              <div
                key={edu.id}
                className={`rounded-2xl bg-[#FFFFFF] border transition-all overflow-hidden ${
                  isExpanded
                    ? "border-[#5F4A8B]/45 shadow-[0_2px_8px_rgba(49,71,58,0.08)]"
                    : "border-[#E6E1EC] hover:border-[#5F4A8B]/30 shadow-[0_1px_2px_rgba(20,31,25,0.03)]"
                }`}
              >
                {/* Header */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : edu.id)}
                  className={`px-3.5 py-2.5 flex items-center justify-between cursor-pointer transition-colors select-none ${
                    isExpanded
                      ? "bg-gradient-to-r from-[#F7F5F2]/80 to-[#F7FAF9]"
                      : "bg-[#FFFFFF] hover:bg-[#F7FAF9]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <div className="w-7 h-7 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] flex items-center justify-center shrink-0">
                      <GraduationCap size={13} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#28252D] truncate leading-tight">
                        {degreeDisplay}
                      </div>
                      <div className="text-[11px] text-[#7E778B] truncate">
                        {schoolDisplay} {edu.endDate ? `• ${edu.endDate}` : ""}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    {education.length > 1 && (
                      <>
                        <button
                          type="button"
                          disabled={eduIdx === 0}
                          onClick={(e) => handleMoveEdu(eduIdx, -1, e)}
                          className="p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#E8DFF0] disabled:opacity-25 transition-colors cursor-pointer border-none bg-transparent"
                          title="Move program up"
                          aria-label="Move program up"
                        >
                          <ArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          disabled={eduIdx === education.length - 1}
                          onClick={(e) => handleMoveEdu(eduIdx, 1, e)}
                          className="p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#E8DFF0] disabled:opacity-25 transition-colors cursor-pointer border-none bg-transparent"
                          title="Move program down"
                          aria-label="Move program down"
                        >
                          <ArrowDown size={12} />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      data-testid={`duplicate-edu-${edu.id}`}
                      onClick={(e) => handleDuplicateEdu(edu.id, e)}
                      className="p-1 rounded-md text-[#7E778B] hover:text-[#5F4A8B] hover:bg-[#E8DFF0] transition-colors cursor-pointer border-none bg-transparent"
                      title="Duplicate this education entry"
                      aria-label="Duplicate this education entry"
                    >
                      <Copy size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteEdu(edu.id, e)}
                      className="p-1 rounded-md text-[#7E778B] hover:text-[#B74747] hover:bg-[#FDF0F0] transition-colors cursor-pointer border-none bg-transparent"
                      title="Delete education entry"
                    >
                      <Trash2 size={13} />
                    </button>
                    <div className="p-0.5 text-[#7E778B]">
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-3.5 space-y-3 border-t border-[#E4E4E7] bg-white">
                    <div>
                      <label className="block text-[12px] font-medium text-[#374151] mb-1">
                        Degree <span className="text-[#174C3C] font-semibold">*</span>
                      </label>
                      <input
                        type="text"
                        data-testid={`edu-degree-${edu.id}`}
                        value={edu.degree || ""}
                        onChange={(e) => handleUpdateField(edu.id, "degree", e.target.value)}
                        placeholder="e.g. Bachelor of Technology (B.Tech)"
                        className="w-full h-9 px-3 text-[13px] rounded-[10px] bg-white border border-[#E4E4E7] focus:border-[#174C3C] text-[#18181B] outline-none transition-all placeholder:text-[#9CA3AF]"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] font-medium text-[#374151] mb-1">
                        Field of Study / Major
                      </label>
                      <input
                        type="text"
                        data-testid={`edu-field-${edu.id}`}
                        value={edu.field || ""}
                        onChange={(e) => handleUpdateField(edu.id, "field", e.target.value)}
                        placeholder="e.g. Computer Science & Engineering"
                        className="w-full h-9 px-3 text-[13px] rounded-[10px] bg-white border border-[#E4E4E7] focus:border-[#174C3C] text-[#18181B] outline-none transition-all placeholder:text-[#9CA3AF]"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] font-medium text-[#374151] mb-1">
                        Institution / University <span className="text-[#174C3C] font-semibold">*</span>
                      </label>
                      <input
                        type="text"
                        data-testid={`edu-institution-${edu.id}`}
                        value={edu.institution || ""}
                        onChange={(e) => handleUpdateField(edu.id, "institution", e.target.value)}
                        placeholder="e.g. Anna University / NIT Trichy"
                        className="w-full h-9 px-3 text-[13px] rounded-[10px] bg-white border border-[#E4E4E7] focus:border-[#174C3C] text-[#18181B] outline-none transition-all placeholder:text-[#9CA3AF]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[12px] font-medium text-[#374151] mb-1">
                          Start Year
                        </label>
                        <input
                          type="text"
                          value={edu.startDate || ""}
                          onChange={(e) => handleUpdateField(edu.id, "startDate", e.target.value)}
                          placeholder="e.g. 2020"
                          className="w-full h-9 px-3 text-[13px] rounded-[10px] bg-white border border-[#E4E4E7] focus:border-[#174C3C] text-[#18181B] outline-none transition-all placeholder:text-[#9CA3AF]"
                        />
                      </div>

                      <div>
                        <label className="block text-[12px] font-medium text-[#374151] mb-1">
                          Grad Year
                        </label>
                        <input
                          type="text"
                          value={edu.endDate || ""}
                          onChange={(e) => handleUpdateField(edu.id, "endDate", e.target.value)}
                          placeholder="e.g. 2024"
                          className="w-full h-9 px-3 text-[13px] rounded-[10px] bg-white border border-[#E4E4E7] focus:border-[#174C3C] text-[#18181B] outline-none transition-all placeholder:text-[#9CA3AF]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[12px] font-medium text-[#374151] mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={edu.location || ""}
                          onChange={(e) => handleUpdateField(edu.id, "location", e.target.value)}
                          placeholder="e.g. Chennai, IN"
                          className="w-full h-9 px-3 text-[13px] rounded-[10px] bg-white border border-[#E4E4E7] focus:border-[#174C3C] text-[#18181B] outline-none transition-all placeholder:text-[#9CA3AF]"
                        />
                      </div>

                      <div>
                        <label className="block text-[12px] font-medium text-[#374151] mb-1">
                          GPA / Grade
                        </label>
                        <input
                          type="text"
                          value={edu.grade || ""}
                          onChange={(e) => handleUpdateField(edu.id, "grade", e.target.value)}
                          placeholder="e.g. 8.9 / 10"
                          className="w-full h-9 px-3 text-[13px] rounded-[10px] bg-white border border-[#E4E4E7] focus:border-[#174C3C] text-[#18181B] outline-none transition-all placeholder:text-[#9CA3AF]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
