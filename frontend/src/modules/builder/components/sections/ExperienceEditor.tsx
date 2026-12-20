"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Plus,
  Trash2,
  Copy,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  FileEdit,
  Building2,
  MapPin,
  Calendar,
  Sparkles,
} from "lucide-react";
import { WorkExperience } from "@/src/modules/templates/types/template-types";
import { Checkbox } from "@/src/components/ui/Checkbox";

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

  const handleMoveRole = (idx: number, dir: -1 | 1, e: React.MouseEvent) => {
    e.stopPropagation();
    const target = idx + dir;
    if (target < 0 || target >= experience.length) return;
    const next = [...experience];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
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
    <div className="space-y-2.5">
      {/* ── Top Add Experience Action ── */}
      <div className="flex items-center justify-between pb-0.5">
        <span className="text-[10.5px] font-semibold text-[#7E778B] uppercase tracking-wider">
          {experience.length} {experience.length === 1 ? "Position" : "Positions"}
        </span>
        <button
          type="button"
          data-testid="add-position-btn"
          onClick={handleAddRole}
          className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-[11px] font-semibold transition-colors cursor-pointer border-none"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Position</span>
        </button>
      </div>

      {/* ── Experience Entries List ── */}
      {experience.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#FFFFFF] border border-dashed border-[#E6E1EC] text-center space-y-2">
          <Briefcase className="w-8 h-8 text-[#94A3B8] mx-auto" />
          <p className="text-xs font-semibold text-[#28252D]">
            No work experience documented yet
          </p>
          <p className="text-[11px] text-[#7E778B]">
            Add your professional history to demonstrate career progression and real-world impact.
          </p>
          <button
            type="button"
            onClick={handleAddRole}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] transition-colors cursor-pointer border-none shadow-xs"
          >
            <Plus size={13} />
            <span>Add First Role</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {experience.map((exp, expIdx) => {
            const isExpanded = expandedId === exp.id;
            const titleDisplay = exp.position || "Untitled Position";
            const companyDisplay = exp.company || "Company Name";
            const bulletCount = (exp.achievements || []).filter((b) => b.trim()).length;

            return (
              <div
                key={exp.id}
                className={`rounded-2xl bg-[#FFFFFF] border transition-all overflow-hidden ${
                  isExpanded
                    ? "border-[#5F4A8B]/45 shadow-[0_2px_8px_rgba(49,71,58,0.08)]"
                    : "border-[#E6E1EC] hover:border-[#5F4A8B]/30 shadow-[0_1px_2px_rgba(20,31,25,0.03)]"
                }`}
              >
                {/* ── Collapsible Role Header ── */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                  className={`px-3.5 py-2.5 flex items-center justify-between cursor-pointer transition-colors select-none ${
                    isExpanded
                      ? "bg-gradient-to-r from-[#F7F5F2]/80 to-[#F7FAF9]"
                      : "bg-[#FFFFFF] hover:bg-[#F7FAF9]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <div className="w-7 h-7 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] flex items-center justify-center shrink-0">
                      <Briefcase size={13} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[#28252D] truncate leading-tight">
                          {titleDisplay}
                        </span>
                        {bulletCount > 0 && (
                          <span className="px-1.5 py-0.2 rounded bg-[#ECFDF5] border border-[#A7F3D0]/70 text-[#047857] text-[9.5px] font-bold shrink-0">
                            {bulletCount}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#7E778B] truncate">
                        {companyDisplay} {exp.startDate ? `• ${exp.startDate} - ${exp.current ? "Present" : exp.endDate || "Present"}` : ""}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    {experience.length > 1 && (
                      <>
                        <button
                          type="button"
                          disabled={expIdx === 0}
                          onClick={(e) => handleMoveRole(expIdx, -1, e)}
                          className="p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#E8DFF0] disabled:opacity-25 transition-colors cursor-pointer border-none bg-transparent"
                          title="Move role up"
                          aria-label="Move role up"
                        >
                          <ArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          disabled={expIdx === experience.length - 1}
                          onClick={(e) => handleMoveRole(expIdx, 1, e)}
                          className="p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#E8DFF0] disabled:opacity-25 transition-colors cursor-pointer border-none bg-transparent"
                          title="Move role down"
                          aria-label="Move role down"
                        >
                          <ArrowDown size={12} />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      data-testid={`duplicate-role-${exp.id}`}
                      onClick={(e) => handleDuplicateRole(exp.id, e)}
                      className="p-1 rounded-md text-[#7E778B] hover:text-[#5F4A8B] hover:bg-[#E8DFF0] transition-colors cursor-pointer border-none bg-transparent"
                      title="Duplicate this role"
                      aria-label="Duplicate this role"
                    >
                      <Copy size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteRole(exp.id, e)}
                      className="p-1 rounded-md text-[#7E778B] hover:text-[#B74747] hover:bg-[#FDF0F0] transition-colors cursor-pointer border-none bg-transparent"
                      title="Delete this role"
                      aria-label="Delete this role"
                    >
                      <Trash2 size={13} />
                    </button>
                    <div className="p-0.5 text-[#7E778B]">
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </div>
                  </div>
                </div>

                {/* ── Collapsible Role Body ── */}
                {isExpanded && (
                  <div className="p-3.5 space-y-3 border-t border-[#E6E1EC]/80 bg-[#FFFFFF]">
                    {/* Job Title & Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                          Job Title <span className="text-[#5F4A8B] font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          value={exp.position || ""}
                          onChange={(e) => handleUpdateField(exp.id, "position", e.target.value)}
                          placeholder="e.g. Senior Software Engineer"
                          className="w-full h-9 px-3 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                          Company <span className="text-[#5F4A8B] font-bold">*</span>
                        </label>
                        <input
                          type="text"
                          value={exp.company || ""}
                          onChange={(e) => handleUpdateField(exp.id, "company", e.target.value)}
                          placeholder="e.g. Stripe, Acme Corp"
                          className="w-full h-9 px-3 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>
                    </div>

                    {/* Employment Type & Location */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                          Type
                        </label>
                        <select
                          value={(exp as any).employmentType || "Full-time"}
                          onChange={(e) => handleUpdateField(exp.id, "employmentType" as any, e.target.value)}
                          className="w-full h-9 px-2.5 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 text-[#28252D] outline-none transition-all font-medium cursor-pointer"
                        >
                          {EMPLOYMENT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={exp.location || ""}
                          onChange={(e) => handleUpdateField(exp.id, "location", e.target.value)}
                          placeholder="Remote / City"
                          className="w-full h-9 px-2.5 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                        />
                      </div>
                    </div>

                    {/* Dates & Current toggle pill */}
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                            Start Date
                          </label>
                          <input
                            type="text"
                            value={exp.startDate || ""}
                            onChange={(e) => handleUpdateField(exp.id, "startDate", e.target.value)}
                            placeholder="Jan 2021"
                            className="w-full h-9 px-2.5 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7E778B] mb-1">
                            End Date
                          </label>
                          <input
                            type="text"
                            disabled={Boolean(exp.current)}
                            value={exp.current ? "Present" : exp.endDate || ""}
                            onChange={(e) => handleUpdateField(exp.id, "endDate", e.target.value)}
                            placeholder="Present"
                            className={`w-full h-9 px-2.5 text-xs rounded-xl border outline-none transition-all font-medium ${
                              exp.current
                                ? "bg-[#F7F5F2]/60 border-[#E6E1EC] text-[#5F4A8B] font-semibold cursor-not-allowed"
                                : "bg-[#F7FAF9] focus:bg-[#FFFFFF] border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 text-[#28252D]"
                            }`}
                          />
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#F7FAF9] border border-[#E6E1EC]/70">
                        <Checkbox
                          checked={Boolean(exp.current)}
                          onChange={(e) => handleUpdateField(exp.id, "current", e.target.checked)}
                          label={
                            <span className="text-[11px] font-semibold text-[#575163]">
                              Currently working in this role
                            </span>
                          }
                        />
                      </div>
                    </div>

                    {/* ── Key Achievements / Bullet Points ── */}
                    <div className="pt-2.5 border-t border-[#F7F5F2] space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-3 rounded-full bg-[#059669]" />
                          <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#28252D]">
                            Key Impact Bullets
                          </label>
                        </div>
                        <span className="text-[10px] text-[#047857] font-semibold truncate">
                          Action + Metric + Result
                        </span>
                      </div>

                      <div className="space-y-2">
                        {(exp.achievements || []).map((ach, achIdx) => (
                          <div
                            key={achIdx}
                            className="rounded-xl border border-[#E6E1EC]/80 bg-[#F7FAF9] p-2.5 space-y-2 focus-within:border-[#059669] focus-within:bg-[#FFFFFF] focus-within:shadow-2xs transition-all"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                                <span className="w-5 h-5 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] inline-flex items-center justify-center tabular-nums text-[9.5px] font-extrabold">
                                  {String(achIdx + 1).padStart(2, "0")}
                                </span>
                                Impact Bullet
                              </span>

                              <div className="flex items-center gap-1">
                                {triggerImprove && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      triggerImprove(ach, (improved) =>
                                        handleUpdateBullet(exp.id, achIdx, improved)
                                      )
                                    }
                                    className="h-6 px-2.5 rounded-full bg-[#ECFDF5] hover:bg-[#047857] text-[#047857] hover:text-white border border-[#A7F3D0] text-[10px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                                    title="AI Improve bullet"
                                  >
                                    <Sparkles size={10} />
                                    <span>AI Polish</span>
                                  </button>
                                )}
                                {(exp.achievements?.length || 0) > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteBullet(exp.id, achIdx)}
                                    className="h-6 w-6 rounded-full text-[#7E778B] hover:text-[#B74747] hover:bg-[#FDF0F0] inline-flex items-center justify-center transition-colors cursor-pointer border-none bg-transparent"
                                    title="Remove bullet"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                )}
                              </div>
                            </div>

                            <textarea
                              rows={2}
                              value={ach}
                              onChange={(e) => handleUpdateBullet(exp.id, achIdx, e.target.value)}
                              placeholder="Engineered high-throughput event streaming with Kafka, reducing end-to-end latency by 35%..."
                              className="w-full min-h-[54px] p-2 text-xs rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]/80 focus:border-[#5F4A8B] text-[#28252D] outline-none transition-all resize-y placeholder:text-[#94A3B8] font-normal leading-relaxed"
                            />
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddBullet(exp.id)}
                        className="w-full h-8 rounded-xl bg-[#F7F5F2]/75 hover:bg-[#F7F5F2] border border-dashed border-[#5F4A8B]/35 text-[11px] font-bold text-[#5F4A8B] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Plus size={12} />
                        <span>Add Impact Bullet</span>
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
