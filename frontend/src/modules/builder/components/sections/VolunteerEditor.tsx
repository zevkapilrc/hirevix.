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
        <span className="text-xs font-semibold text-[#575163]">
          {volunteer.length} {volunteer.length === 1 ? "Role" : "Roles"} Logged
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E8DFF0] hover:bg-[#392A59] text-[#5F4A8B] hover:text-white border border-[#5F4A8B]/25 text-xs font-bold transition-all duration-150 cursor-pointer shadow-2xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Role</span>
        </button>
      </div>

      {volunteer.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-[#E6E1EC] bg-[#FFFFFF] text-center space-y-2">
          <HeartHandshake className="w-8 h-8 text-[#28252D]/40 mx-auto" />
          <p className="text-xs font-semibold text-[#28252D]">No community or volunteer work</p>
          <p className="text-[11px] text-[#575163]">
            Add open-source contributions, non-profit mentoring, or community leadership roles.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] transition-colors shadow-sm"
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
              className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] transition-all overflow-hidden shadow-2xs"
            >
              {/* Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className="flex items-center justify-between p-3 cursor-pointer select-none hover:bg-[#FFFFFF] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#F0FDF4] flex items-center justify-center text-[#18794E] shrink-0 font-bold text-xs">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#28252D] truncate">
                      {item.role || "Volunteer Role"}
                    </p>
                    <p className="text-[11px] text-[#575163] truncate">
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
                  <div className="pt-2">
                    <label className="block text-[13px] font-semibold text-[#28252D] mb-1.5">
                      Volunteer Role / Title <span className="text-[#5F4A8B] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      value={item.role}
                      onChange={(e) => handleUpdate(item.id, { role: e.target.value })}
                      placeholder="e.g. Open Source Mentor & Contributor"
                      className="w-full h-11 px-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium placeholder:text-[#28252D]/50 shadow-2xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[13px] font-semibold text-[#28252D] mb-1.5">
                        Organization
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#28252D]/70" />
                        <input
                          type="text"
                          value={item.organization}
                          onChange={(e) => handleUpdate(item.id, { organization: e.target.value })}
                          placeholder="e.g. Non-profit / Open Source Org"
                          className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium placeholder:text-[#28252D]/50 shadow-2xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#28252D] mb-1.5">
                        Timeline
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#28252D]/70" />
                        <input
                          type="text"
                          value={item.date}
                          onChange={(e) => handleUpdate(item.id, { date: e.target.value })}
                          placeholder="2022 - Present"
                          className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium placeholder:text-[#28252D]/50 shadow-2xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#28252D] mb-1.5">
                      Description of Impact
                    </label>
                    <textarea
                      rows={3}
                      value={item.description || ""}
                      onChange={(e) => handleUpdate(item.id, { description: e.target.value })}
                      placeholder="Mentored junior engineers and contributed bug fixes to core open source repositories..."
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
