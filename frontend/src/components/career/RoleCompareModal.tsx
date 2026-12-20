"use client";

import React, { useMemo, useState } from "react";
import {
  X,
  Check,
  AlertCircle,
  ArrowRight,
  GitCompare,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  CAREER_ROLES_CATALOG,
  type CareerRoleItem,
} from "@/src/components/career/CareerWorkspaceHub";
import { useModalScrollLock } from "@/src/modules/builder/hooks/useModalScrollLock";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  candidateSkills: string[];
  activeRoleId: string;
  currency: "INR" | "USD";
  onSelectTargetRole: (role: CareerRoleItem) => void;
}

export function RoleCompareModal({
  isOpen,
  onClose,
  candidateSkills,
  activeRoleId,
  currency,
  onSelectTargetRole,
}: Props) {
  useModalScrollLock(isOpen);

  const initialIds = useMemo(() => {
    const others = CAREER_ROLES_CATALOG.filter((r) => r.id !== activeRoleId).slice(0, 2);
    return [activeRoleId, ...others.map((o) => o.id)].slice(0, 3);
  }, [activeRoleId]);

  const [selectedIds, setSelectedIds] = useState<string[]>(initialIds);

  const comparedRoles = useMemo(() => {
    const picked = selectedIds
      .map((id) => CAREER_ROLES_CATALOG.find((r) => r.id === id))
      .filter((r): r is CareerRoleItem => Boolean(r));
    return picked.length >= 2 ? picked : CAREER_ROLES_CATALOG.slice(0, 3);
  }, [selectedIds]);

  const normalizedCandidate = useMemo(
    () => candidateSkills.map((s) => s.toLowerCase()),
    [candidateSkills]
  );

  if (!isOpen) return null;

  const updateSlot = (slotIdx: number, nextId: string) => {
    setSelectedIds((prev) => {
      const next = [...prev];
      next[slotIdx] = nextId;
      return next;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#000000]/55  flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Compare Career Roles Matrix"
    >
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] shadow-2xl w-full max-w-6xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shrink-0">
              <GitCompare size={18} />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#28252D] m-0">
                Side-by-Side Career Role Comparison
              </h3>
              <p className="text-xs text-[#575163] m-0 mt-0.5">
                Compare skill fit against your verified competencies, compensation bands, and progression trajectories.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close role comparison modal"
            className="w-9 h-9 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#575163] hover:text-[#28252D] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Comparison Grid */}
        <div className="p-6 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {comparedRoles.map((role, slotIdx) => {
              const matched = role.requiredTechnicalSkills.filter((skill) =>
                normalizedCandidate.some(
                  (cs) => cs === skill.toLowerCase() || cs.includes(skill.toLowerCase()) || skill.toLowerCase().includes(cs)
                )
              );
              const missing = role.requiredTechnicalSkills.filter((s) => !matched.includes(s));
              const fitScore = Math.round(
                (matched.length / Math.max(1, role.requiredTechnicalSkills.length)) * 100
              );
              const isCurrentTarget = role.id === activeRoleId;

              return (
                <div
                  key={`${slotIdx}-${role.id}`}
                  className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                    isCurrentTarget
                      ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-sm"
                      : "bg-[#FFFFFF] border-[#E6E1EC]"
                  }`}
                >
                  <div className="space-y-4">
                    {/* Role Picker */}
                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163] mb-1.5">
                        Track Slot {slotIdx + 1}
                      </label>
                      <select
                        value={role.id}
                        onChange={(e) => updateSlot(slotIdx, e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-bold text-[#28252D] focus:outline-none focus:border-[#5F4A8B] cursor-pointer"
                      >
                        {CAREER_ROLES_CATALOG.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.title} ({opt.category})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Overlap Score Banner */}
                    <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-[#575163] font-medium">Your Skill Overlap</span>
                        <span className="font-mono font-bold text-[#5F4A8B]">{fitScore}% Fit</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#EFEAFE] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#5F4A8B] transition-all duration-300"
                          style={{ width: `${fitScore}%` }}
                        />
                      </div>
                    </div>

                    {/* Compensation & Velocity */}
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between py-1.5 border-b border-[#E6E1EC]">
                        <span className="text-[#575163]">Compensation</span>
                        <span className="font-mono font-bold text-[#287A55]">
                          {currency === "INR" ? role.salaryRange : role.usdSalaryRange}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-[#E6E1EC]">
                        <span className="text-[#575163]">Seniority</span>
                        <span className="font-semibold text-[#28252D]">{role.level}</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-[#E6E1EC]">
                        <span className="text-[#575163]">Hiring Signal</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#5F4A8B]">
                          <TrendingUp size={12} />
                          {role.demandRating.split("•")[0]?.trim()}
                        </span>
                      </div>
                    </div>

                    {/* Matched vs Missing Skills */}
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#287A55] mb-1.5">
                        Matched Capabilities ({matched.length})
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {matched.length > 0 ? (
                          matched.map((s) => (
                            <span
                              key={s}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#ECF5F0] border border-[#CBE3D6] text-[11px] font-medium text-[#287A55]"
                            >
                              <Check size={10} /> {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-[11px] text-[#575163]">
                            Add skills in your profile to calculate matches.
                          </span>
                        )}
                      </div>

                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] mb-1.5">
                        Skills to Bridge ({missing.length})
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {missing.slice(0, 6).map((s) => (
                          <span
                            key={s}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FEF8D4] border border-[#E6E1EC]/35 text-[11px] font-medium text-[#5F4A8B]"
                          >
                            <AlertCircle size={10} /> {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Career Ladder */}
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#575163] mb-1.5">
                        Progression Ladder
                      </div>
                      <div className="text-[11px] text-[#5F4A8B] leading-relaxed">
                        {role.progression.join(" → ")}
                      </div>
                    </div>
                  </div>

                  {/* Select Action */}
                  <div className="pt-4 mt-4 border-t border-[#E6E1EC]">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectTargetRole(role);
                        onClose();
                      }}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        isCurrentTarget
                          ? "bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]"
                          : "bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white shadow-xs"
                      }`}
                    >
                      {isCurrentTarget ? (
                        <>
                          <Sparkles size={13} /> Active Target Role
                        </>
                      ) : (
                        <>
                          <span>Set as Active Target</span>
                          <ArrowRight size={13} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoleCompareModal;
