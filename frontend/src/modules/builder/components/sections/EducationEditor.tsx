"use client";

import React, { useState } from "react";
import { GraduationCap, Plus, Trash2, Copy, ChevronDown, ChevronUp } from "lucide-react";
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

  const handleUpdateField = (id: string, field: keyof Education, val: any) => {
    onChange(
      education.map((edu) => (edu.id === id ? { ...edu, [field]: val } : edu))
    );
  };

  return (
    <div className="space-y-3">
      {/* ── Top Header Bar ── */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
          {education.length} {education.length === 1 ? "Program" : "Programs"} Logged
        </span>
        <button
          type="button"
          onClick={handleAddEdu}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-semibold transition-all duration-150 cursor-pointer shadow-xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Education</span>
        </button>
      </div>

      {education.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#FAF8FF] border border-dashed border-[#E2E8F0] text-center space-y-2">
          <GraduationCap className="w-8 h-8 text-[#94A3B8] mx-auto" />
          <p className="text-xs font-semibold text-[#17143F]">
            No education programs added yet
          </p>
          <p className="text-[11px] text-[#64748B]">
            Document your degrees, certificates, or relevant academic training.
          </p>
          <button
            type="button"
            onClick={handleAddEdu}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-colors cursor-pointer border-none shadow-xs"
          >
            <Plus size={13} />
            <span>Add Degree / School</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {education.map((edu) => {
            const isExpanded = expandedId === edu.id;
            const degreeDisplay = edu.degree ? `${edu.degree}${edu.field ? ` in ${edu.field}` : ""}` : "Degree Program";
            const schoolDisplay = edu.institution || "College / University";

            return (
              <div
                key={edu.id}
                className="rounded-xl bg-white border border-[#E2E8F0] transition-all overflow-hidden shadow-xs"
              >
                {/* Header */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : edu.id)}
                  className="px-3 py-2 bg-white hover:bg-[#F8FAFC] flex items-center justify-between cursor-pointer transition-colors select-none"
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <div className="w-6 h-6 rounded-md bg-[#F0ECFF] text-[#245FA8] flex items-center justify-center shrink-0">
                      <GraduationCap size={13} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#17143F] truncate leading-tight">
                        {degreeDisplay}
                      </div>
                      <div className="text-[11px] text-[#64748B] truncate">
                        {schoolDisplay} {edu.endDate ? `• ${edu.endDate}` : ""}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      data-testid={`duplicate-edu-${edu.id}`}
                      onClick={(e) => handleDuplicateEdu(edu.id, e)}
                      className="p-1 rounded-md text-[#64748B] hover:text-[#6941F5] hover:bg-[#F0ECFF] transition-colors cursor-pointer border-none bg-transparent"
                      title="Duplicate this education entry"
                      aria-label="Duplicate this education entry"
                    >
                      <Copy size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteEdu(edu.id, e)}
                      className="p-1 rounded-md text-[#64748B] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer border-none bg-transparent"
                      title="Delete education entry"
                    >
                      <Trash2 size={13} />
                    </button>
                    <div className="p-0.5 text-[#94A3B8]">
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-3.5 space-y-3 border-t border-[#E2E8F0] bg-white">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          Degree <span className="text-[#6941F5] font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          value={edu.degree || ""}
                          onChange={(e) => handleUpdateField(edu.id, "degree", e.target.value)}
                          placeholder="e.g. Bachelor of Science"
                          className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          Field of Study / Major
                        </label>
                        <input
                          type="text"
                          value={edu.field || ""}
                          onChange={(e) => handleUpdateField(edu.id, "field", e.target.value)}
                          placeholder="e.g. Computer Science"
                          className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                        Institution / University <span className="text-[#6941F5] font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        value={edu.institution || ""}
                        onChange={(e) => handleUpdateField(edu.id, "institution", e.target.value)}
                        placeholder="e.g. Stanford University"
                        className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={edu.location || ""}
                          onChange={(e) => handleUpdateField(edu.id, "location", e.target.value)}
                          placeholder="Stanford, CA"
                          className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          Graduation Year
                        </label>
                        <input
                          type="text"
                          value={edu.endDate || ""}
                          onChange={(e) => handleUpdateField(edu.id, "endDate", e.target.value)}
                          placeholder="2020 (or May 2024)"
                          className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          GPA / Honors (Optional)
                        </label>
                        <input
                          type="text"
                          value={edu.grade || ""}
                          onChange={(e) => handleUpdateField(edu.id, "grade", e.target.value)}
                          placeholder="e.g. 3.9 / 4.0 or Cum Laude"
                          className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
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
