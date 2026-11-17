"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  FileEdit,
  Building2,
  MapPin,
  Calendar,
  Sparkles,
} from "lucide-react";
import { WorkExperience } from "@/src/modules/templates/types/template-types";

interface ExperienceEditorProps {
  experience: WorkExperience[];
  onChange: (updated: WorkExperience[]) => void;
  onImproveBullet?: (bulletText: string, onApply: (improved: string) => void) => void;
  onAIImprove?: (text: string, onApply: (improved: string) => void) => void;
}

export function ExperienceEditor({
  experience,
  onChange,
  onImproveBullet,
  onAIImprove,
}: ExperienceEditorProps) {
  const triggerImprove = onAIImprove || onImproveBullet;
  const [expandedId, setExpandedId] = useState<string | null>(
    experience[0]?.id || null
  );

  const handleAddRole = () => {
    const newId = `exp_${Date.now()}`;
    const newRole: WorkExperience = {
      id: newId,
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      achievements: [""],
    };
    onChange([newRole, ...experience]);
    setExpandedId(newId);
  };

  const handleDeleteRole = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(experience.filter((exp) => exp.id !== id));
    if (expandedId === id) {
      setExpandedId(null);
    }
  };

  const handleUpdateField = (
    id: string,
    field: keyof WorkExperience,
    value: any
  ) => {
    onChange(
      experience.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

  // Bullet Point Operations
  const handleAddBullet = (expId: string) => {
    onChange(
      experience.map((exp) => {
        if (exp.id === expId) {
          return {
            ...exp,
            achievements: [...(exp.achievements || []), ""],
          };
        }
        return exp;
      })
    );
  };

  const handleUpdateBullet = (expId: string, idx: number, text: string) => {
    onChange(
      experience.map((exp) => {
        if (exp.id === expId) {
          const newAchs = [...(exp.achievements || [])];
          newAchs[idx] = text;
          return { ...exp, achievements: newAchs };
        }
        return exp;
      })
    );
  };

  const handleDeleteBullet = (expId: string, idx: number) => {
    onChange(
      experience.map((exp) => {
        if (exp.id === expId) {
          const newAchs = (exp.achievements || []).filter((_, i) => i !== idx);
          return { ...exp, achievements: newAchs.length ? newAchs : [""] };
        }
        return exp;
      })
    );
  };

  return (
    <div className="space-y-3">
      {/* ── Top Add Experience Action ── */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-semibold text-[#51607A]">
          {experience.length} {experience.length === 1 ? "Position" : "Positions"} Added
        </span>
        <button
          type="button"
          onClick={handleAddRole}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-bold transition-all duration-150 cursor-pointer shadow-2xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Position</span>
        </button>
      </div>

      {/* ── Experience Entries List ── */}
      {experience.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#FAF8FF] border border-dashed border-[#E9E2FF] text-center space-y-2">
          <Briefcase className="w-8 h-8 text-[#51607A]/40 mx-auto" />
          <p className="text-xs font-semibold text-[#17143F]">
            No work experience documented yet
          </p>
          <p className="text-[11px] text-[#51607A]">
            Add your professional history to demonstrate career progression and real-world impact.
          </p>
          <button
            type="button"
            onClick={handleAddRole}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-colors cursor-pointer border-none shadow-sm"
          >
            <Plus size={13} />
            <span>Add First Role</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {experience.map((exp) => {
            const isExpanded = expandedId === exp.id;
            const titleDisplay = exp.position || "Untitled Position";
            const companyDisplay = exp.company || "Company Name";

            return (
              <div
                key={exp.id}
                className="rounded-xl bg-white border border-[#E9E2FF] transition-all overflow-hidden shadow-2xs"
              >
                {/* ── Collapsible Role Header ── */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                  className="p-3 bg-white hover:bg-[#FAF8FF] flex items-center justify-between cursor-pointer transition-colors select-none"
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <div className="w-7 h-7 rounded-lg bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center shrink-0">
                      <Briefcase size={14} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#17143F] truncate leading-tight">
                        {titleDisplay}
                      </div>
                      <div className="text-[11px] text-[#51607A] truncate mt-0.5">
                        {companyDisplay} {exp.startDate ? `• ${exp.startDate} - ${exp.current ? "Present" : exp.endDate || "Present"}` : ""}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => handleDeleteRole(exp.id, e)}
                      className="p-1.5 rounded-lg text-[#51607A] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer border-none bg-transparent"
                      title="Delete this role"
                    >
                      <Trash2 size={13} />
                    </button>
                    <div className="p-1 text-[#51607A]">
                      {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </div>
                  </div>
                </div>

                {/* ── Collapsible Role Body ── */}
                {isExpanded && (
                  <div className="p-3.5 space-y-3.5 border-t border-[#E9E2FF] bg-[#FFFFFF]">
                    {/* Job Title & Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#17143F] mb-1">
                          Job Title <span className="text-[#6941F5] font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          value={exp.position || ""}
                          onChange={(e) => handleUpdateField(exp.id, "position", e.target.value)}
                          placeholder="e.g. Senior Software Engineer"
                          className="w-full h-9.5 px-3 text-xs sm:text-[13px] rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#17143F] mb-1">
                          Company / Organization <span className="text-[#6941F5] font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          value={exp.company || ""}
                          onChange={(e) => handleUpdateField(exp.id, "company", e.target.value)}
                          placeholder="e.g. Stripe, Acme Corp"
                          className="w-full h-9.5 px-3 text-xs sm:text-[13px] rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium"
                        />
                      </div>
                    </div>

                    {/* Location, Dates & Current checkbox */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#17143F] mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={exp.location || ""}
                          onChange={(e) => handleUpdateField(exp.id, "location", e.target.value)}
                          placeholder="San Francisco, CA (or Remote)"
                          className="w-full h-9.5 px-3 text-xs sm:text-[13px] rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#17143F] mb-1">
                          Start Date
                        </label>
                        <input
                          type="text"
                          value={exp.startDate || ""}
                          onChange={(e) => handleUpdateField(exp.id, "startDate", e.target.value)}
                          placeholder="e.g. Jan 2021"
                          className="w-full h-9.5 px-3 text-xs sm:text-[13px] rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-xs font-semibold text-[#17143F]">
                            End Date
                          </label>
                          <label className="inline-flex items-center gap-1.5 text-[11px] text-[#51607A] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(exp.current)}
                              onChange={(e) => handleUpdateField(exp.id, "current", e.target.checked)}
                              className="w-3.5 h-3.5 accent-[#6941F5] rounded cursor-pointer"
                            />
                            <span>Current</span>
                          </label>
                        </div>
                        <input
                          type="text"
                          disabled={Boolean(exp.current)}
                          value={exp.current ? "Present" : exp.endDate || ""}
                          onChange={(e) => handleUpdateField(exp.id, "endDate", e.target.value)}
                          placeholder="e.g. Present, Mar 2023"
                          className={`w-full h-9.5 px-3 text-xs sm:text-[13px] rounded-xl border outline-none transition-all font-medium ${
                            exp.current
                              ? "bg-slate-50 border-[#E9E2FF] text-[#51607A]/60 cursor-not-allowed"
                              : "bg-white border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F]"
                          }`}
                        />
                      </div>
                    </div>

                    {/* ── Key Achievements / Bullet Points ── */}
                    <div className="pt-2 border-t border-[#E9E2FF] space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[#17143F]">
                          Impact & Achievements Bullets
                        </label>
                        <span className="text-[10px] text-[#51607A] font-medium">
                          Formula: Accomplished [X] measured by [Y], by doing [Z]
                        </span>
                      </div>

                      <div className="space-y-2">
                        {(exp.achievements || []).map((ach, achIdx) => (
                          <div key={achIdx} className="group/bullet flex items-start gap-2">
                            <div className="pt-3 text-[#6941F5]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5] inline-block" />
                            </div>

                            <div className="flex-1 min-w-0 relative">
                              <textarea
                                rows={2}
                                value={ach}
                                onChange={(e) => handleUpdateBullet(exp.id, achIdx, e.target.value)}
                                placeholder="Engineered high-throughput event processing pipeline in Python & Kafka, reducing p99 latency by 34%..."
                                className="w-full p-2.5 text-xs sm:text-[13px] leading-snug rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 resize-y font-medium"
                              />

                              {/* Inline STAR enhancement button */}
                              {ach.trim() && triggerImprove && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    triggerImprove(ach, (improved) =>
                                      handleUpdateBullet(exp.id, achIdx, improved)
                                    )
                                  }
                                  className="absolute right-2 bottom-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-[10.5px] font-bold transition-all duration-150 cursor-pointer shadow-2xs group/btn"
                                  title="Refine bullet with quantifiable impact using Google XYZ format"
                                >
                                  <FileEdit size={10} className="text-[#6941F5] group-hover/btn:text-white" />
                                  <span>Enhance (STAR)</span>
                                </button>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleDeleteBullet(exp.id, achIdx)}
                              className="pt-2 text-[#51607A] hover:text-rose-600 transition-colors cursor-pointer border-none bg-transparent"
                              title="Delete bullet point"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddBullet(exp.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] hover:underline pt-1 cursor-pointer bg-transparent border-none"
                      >
                        <Plus size={13} strokeWidth={2.5} />
                        <span>Add achievement bullet</span>
                      </button>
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
