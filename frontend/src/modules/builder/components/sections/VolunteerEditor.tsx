"use client";

import React, { useState } from "react";
import {
  HeartHandshake,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Calendar,
  Building,
} from "lucide-react";
import { VolunteerItem } from "@/src/modules/templates/types/template-types";

interface VolunteerEditorProps {
  volunteer: VolunteerItem[];
  onChange: (volunteer: VolunteerItem[]) => void;
}

export function VolunteerEditor({
  volunteer = [],
  onChange,
}: VolunteerEditorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    volunteer[0]?.id || null
  );

  const handleAdd = () => {
    const newItem: VolunteerItem = {
      id: "vol-" + Date.now().toString(36),
      role: "",
      organization: "",
      date: "",
      description: "",
    };
    onChange([...volunteer, newItem]);
    setExpandedId(newItem.id);
  };

  const handleUpdate = (id: string, updates: Partial<VolunteerItem>) => {
    onChange(
      volunteer.map((v) => (v.id === id ? { ...v, ...updates } : v))
    );
  };

  const handleDelete = (id: string) => {
    onChange(volunteer.filter((v) => v.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  return (
    <div className="space-y-3">
      {/* ── Top Header Bar ── */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-semibold text-[#51607A]">
          {volunteer.length} {volunteer.length === 1 ? "Role" : "Roles"} Logged
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-bold transition-all duration-150 cursor-pointer shadow-2xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Role</span>
        </button>
      </div>

      {volunteer.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-[#E9E2FF] bg-[#FAF8FF] text-center space-y-2">
          <HeartHandshake className="w-8 h-8 text-[#51607A]/40 mx-auto" />
          <p className="text-xs font-semibold text-[#17143F]">No community or volunteer work</p>
          <p className="text-[11px] text-[#51607A]">
            Add open-source contributions, non-profit mentoring, or community leadership roles.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Volunteer Role</span>
          </button>
        </div>
      ) : (
        volunteer.map((item, index) => {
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
                  <div className="w-7 h-7 rounded-lg bg-[#F0FDF4] flex items-center justify-center text-[#18794E] shrink-0 font-bold text-xs">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17143F] truncate">
                      {item.role || "Volunteer Role"}
                    </p>
                    <p className="text-[11px] text-[#51607A] truncate">
                      {item.organization || "Organization"} {item.date ? `• ${item.date}` : ""}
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
                  <div className="pt-2">
                    <label className="block text-xs font-semibold text-[#17143F] mb-1">
                      Volunteer Role / Title <span className="text-[#6941F5] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      value={item.role}
                      onChange={(e) => handleUpdate(item.id, { role: e.target.value })}
                      placeholder="e.g. Open Source Mentor & Contributor"
                      className="w-full h-9.5 px-3 text-xs sm:text-[13px] rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#17143F] mb-1">
                        Organization
                      </label>
                      <div className="relative">
                        <Building className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#51607A]/70" />
                        <input
                          type="text"
                          value={item.organization}
                          onChange={(e) => handleUpdate(item.id, { organization: e.target.value })}
                          placeholder="e.g. Non-profit / Open Source Org"
                          className="w-full h-9.5 pl-8 pr-3 text-xs sm:text-[13px] rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#17143F] mb-1">
                        Timeline
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#51607A]/70" />
                        <input
                          type="text"
                          value={item.date}
                          onChange={(e) => handleUpdate(item.id, { date: e.target.value })}
                          placeholder="2022 - Present"
                          className="w-full h-9.5 pl-8 pr-3 text-xs sm:text-[13px] rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#17143F] mb-1">
                      Description of Impact
                    </label>
                    <textarea
                      rows={2}
                      value={item.description || ""}
                      onChange={(e) => handleUpdate(item.id, { description: e.target.value })}
                      placeholder="Mentored junior engineers and contributed bug fixes to core open source repositories..."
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
