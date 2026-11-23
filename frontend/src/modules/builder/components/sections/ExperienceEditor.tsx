"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Plus,
  Trash2,
  Copy,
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

const EMPLOYMENT_TYPES = [
  "Full-time",
  "Contract",
  "Part-time",
  "Internship",
  "Freelance",
];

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

  const handleDuplicateRole = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const existing = experience.find((exp) => exp.id === id);
    if (!existing) return;
    const duplicated: WorkExperience = {
      ...existing,
      id: `exp_${Date.now()}`,
      position: existing.position ? `${existing.position} (Copy)` : "Position (Copy)",
      achievements: [...(existing.achievements || [""])],
    };
    const targetIdx = experience.findIndex((exp) => exp.id === id);
    const updated = [...experience];
    updated.splice(targetIdx + 1, 0, duplicated);
    onChange(updated);
    setExpandedId(duplicated.id);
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
        <span className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
          {experience.length} {experience.length === 1 ? "Position" : "Positions"} Added
        </span>
        <button
          type="button"
          data-testid="add-position-btn"
          onClick={handleAddRole}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-semibold transition-all duration-150 cursor-pointer shadow-xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Position</span>
        </button>
      </div>

      {/* ── Experience Entries List ── */}
      {experience.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#FAF8FF] border border-dashed border-[#E2E8F0] text-center space-y-2">
          <Briefcase className="w-8 h-8 text-[#94A3B8] mx-auto" />
          <p className="text-xs font-semibold text-[#17143F]">
            No work experience documented yet
          </p>
          <p className="text-[11px] text-[#64748B]">
            Add your professional history to demonstrate career progression and real-world impact.
          </p>
          <button
            type="button"
            onClick={handleAddRole}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-colors cursor-pointer border-none shadow-xs"
          >
            <Plus size={13} />
            <span>Add First Role</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {experience.map((exp) => {
            const isExpanded = expandedId === exp.id;
            const titleDisplay = exp.position || "Untitled Position";
            const companyDisplay = exp.company || "Company Name";

            return (
              <div
                key={exp.id}
                className="rounded-xl bg-white border border-[#E2E8F0] transition-all overflow-hidden shadow-xs"
              >
                {/* ── Collapsible Role Header ── */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                  className="px-3 py-2 bg-white hover:bg-[#F8FAFC] flex items-center justify-between cursor-pointer transition-colors select-none"
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <div className="w-6 h-6 rounded-md bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center shrink-0">
                      <Briefcase size={13} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#17143F] truncate leading-tight">
                        {titleDisplay}
                      </div>
                      <div className="text-[11px] text-[#64748B] truncate">
                        {companyDisplay} {exp.startDate ? `• ${exp.startDate} - ${exp.current ? "Present" : exp.endDate || "Present"}` : ""}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      data-testid={`duplicate-role-${exp.id}`}
                      onClick={(e) => handleDuplicateRole(exp.id, e)}
                      className="p-1 rounded-md text-[#64748B] hover:text-[#6941F5] hover:bg-[#F0ECFF] transition-colors cursor-pointer border-none bg-transparent"
                      title="Duplicate this role"
                      aria-label="Duplicate this role"
                    >
                      <Copy size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteRole(exp.id, e)}
                      className="p-1 rounded-md text-[#64748B] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer border-none bg-transparent"
                      title="Delete this role"
                      aria-label="Delete this role"
                    >
                      <Trash2 size={13} />
                    </button>
                    <div className="p-0.5 text-[#94A3B8]">
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </div>
                  </div>
                </div>

                {/* ── Collapsible Role Body ── */}
                {isExpanded && (
                  <div className="p-3.5 space-y-3 border-t border-[#E2E8F0] bg-[#FFFFFF]">
                    {/* Job Title & Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          Job Title <span className="text-[#6941F5] font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          value={exp.position || ""}
                          onChange={(e) => handleUpdateField(exp.id, "position", e.target.value)}
                          placeholder="e.g. Senior Software Engineer"
                          className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          Company / Organization <span className="text-[#6941F5] font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          value={exp.company || ""}
                          onChange={(e) => handleUpdateField(exp.id, "company", e.target.value)}
                          placeholder="e.g. Stripe, Acme Corp"
                          className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>
                    </div>

                    {/* Employment Type & Location */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          Employment Type
                        </label>
                        <select
                          value={(exp as any).employmentType || "Full-time"}
                          onChange={(e) => handleUpdateField(exp.id, "employmentType" as any, e.target.value)}
                          className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all font-medium cursor-pointer"
                        >
                          {EMPLOYMENT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={exp.location || ""}
                          onChange={(e) => handleUpdateField(exp.id, "location", e.target.value)}
                          placeholder="San Francisco, CA (or Remote)"
                          className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>
                    </div>

                    {/* Dates & Current checkbox */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          Start Date
                        </label>
                        <input
                          type="text"
                          value={exp.startDate || ""}
                          onChange={(e) => handleUpdateField(exp.id, "startDate", e.target.value)}
                          placeholder="e.g. Jan 2021"
                          className="w-full h-9 px-3 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                            End Date
                          </label>
                          <label className="inline-flex items-center gap-1.5 text-[11px] text-[#64748B] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(exp.current)}
                              onChange={(e) => handleUpdateField(exp.id, "current", e.target.checked)}
                              className="w-3.5 h-3.5 accent-[#6941F5] rounded cursor-pointer"
                            />
                            <span>Current Position</span>
                          </label>
                        </div>
                        <input
                          type="text"
                          disabled={Boolean(exp.current)}
                          value={exp.current ? "Present" : exp.endDate || ""}
                          onChange={(e) => handleUpdateField(exp.id, "endDate", e.target.value)}
                          placeholder="e.g. Present, Mar 2023"
                          className={`w-full h-9 px-3 text-xs rounded-lg border outline-none transition-all font-medium ${
                            exp.current
                              ? "bg-slate-50 border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed"
                              : "bg-white border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F]"
                          }`}
                        />
                      </div>
                    </div>

                    {/* ── Key Achievements / Bullet Points ── */}
                    <div className="pt-2 border-t border-[#E2E8F0] space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                          Impact & Achievements Bullets
                        </label>
                        <span className="text-[10px] text-[#94A3B8] font-medium">
                          Formula: Accomplished [X] measured by [Y], by doing [Z]
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        {(exp.achievements || []).map((ach, achIdx) => (
                          <div key={achIdx} className="group/bullet flex items-start gap-1.5">
                            <div className="pt-2.5 text-[#6941F5]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5] inline-block" />
                            </div>

                            <div className="flex-1 min-w-0 relative">
                              <textarea
                                rows={2}
                                value={ach}
                                onChange={(e) => handleUpdateBullet(exp.id, achIdx, e.target.value)}
                                placeholder="Engineered high-throughput event streaming with Kafka, reducing end-to-end latency by 35%..."
                                className="w-full min-h-[56px] p-2 text-xs rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all resize-y placeholder:text-[#94A3B8] font-normal leading-relaxed pr-14"
                              />

                              {/* Right bullet actions: AI improve & delete */}
                              <div className="absolute right-1.5 top-1.5 flex items-center gap-0.5">
                                {triggerImprove && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      triggerImprove(ach, (improved) =>
                                        handleUpdateBullet(exp.id, achIdx, improved)
                                      )
                                    }
                                    className="p-1 rounded text-[#6941F5] hover:bg-[#F0ECFF] transition-colors cursor-pointer border-none bg-transparent"
                                    title="AI Improve bullet"
                                  >
                                    <Sparkles size={12} />
                                  </button>
                                )}
                                {(exp.achievements?.length || 0) > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteBullet(exp.id, achIdx)}
                                    className="p-1 rounded text-[#64748B] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer border-none bg-transparent"
                                    title="Remove bullet"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddBullet(exp.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6941F5] hover:text-[#5427D9] pt-0.5 cursor-pointer border-none bg-transparent"
                      >
                        <Plus size={12} />
                        <span>Add Achievement Bullet</span>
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
