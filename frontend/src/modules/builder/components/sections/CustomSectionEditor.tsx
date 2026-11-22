"use client";

import React, { useState } from "react";
import {
  FileText,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { CustomSectionItem } from "@/src/modules/templates/types/template-types";

interface CustomSectionEditorProps {
  customSections: CustomSectionItem[];
  onChange: (sections: CustomSectionItem[]) => void;
  onAIImprove?: (text: string, onApply: (improved: string) => void) => void;
}

export function CustomSectionEditor({
  customSections = [],
  onChange,
  onAIImprove,
}: CustomSectionEditorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    customSections[0]?.id || null
  );

  const handleAdd = () => {
    const newSec: CustomSectionItem = {
      id: "custom-" + Date.now().toString(36),
      title: "",
      content: "",
      items: [""],
    };
    onChange([...customSections, newSec]);
    setExpandedId(newSec.id);
  };

  const handleUpdate = (id: string, updates: Partial<CustomSectionItem>) => {
    onChange(
      customSections.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  };

  const handleDelete = (id: string) => {
    onChange(customSections.filter((s) => s.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  const handleAddBullet = (secId: string) => {
    const sec = customSections.find((s) => s.id === secId);
    if (!sec) return;
    const items = [...(sec.items || []), ""];
    handleUpdate(secId, { items });
  };

  const handleUpdateBullet = (secId: string, index: number, value: string) => {
    const sec = customSections.find((s) => s.id === secId);
    if (!sec) return;
    const items = [...(sec.items || [])];
    items[index] = value;
    handleUpdate(secId, { items });
  };

  const handleDeleteBullet = (secId: string, index: number) => {
    const sec = customSections.find((s) => s.id === secId);
    if (!sec) return;
    const items = (sec.items || []).filter((_, i) => i !== index);
    handleUpdate(secId, { items });
  };

  return (
    <div className="space-y-3">
      {/* ── Top Header Bar ── */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-semibold text-[#51607A]">
          {customSections.length} {customSections.length === 1 ? "Section" : "Sections"} Configured
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-bold transition-all duration-150 cursor-pointer shadow-2xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Custom Section</span>
        </button>
      </div>

      {customSections.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-[#E9E2FF] bg-[#FAF8FF] text-center space-y-2">
          <FileText className="w-8 h-8 text-[#51607A]/40 mx-auto" />
          <p className="text-xs font-semibold text-[#17143F]">No custom sections added</p>
          <p className="text-[11px] text-[#51607A]">
            Add patents, speaking engagements, publications, or customized career highlights.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Custom Section</span>
          </button>
        </div>
      ) : (
        customSections.map((sec, index) => {
          const isExpanded = expandedId === sec.id;
          return (
            <div
              key={sec.id}
              className="rounded-xl border border-[#E9E2FF] bg-white transition-all overflow-hidden shadow-2xs"
            >
              {/* Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : sec.id)}
                className="flex items-center justify-between p-3 cursor-pointer select-none hover:bg-[#FAF8FF] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#F0ECFF] flex items-center justify-center text-[#6941F5] shrink-0 font-bold text-xs">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17143F] truncate">
                      {sec.title || "Custom Section"}
                    </p>
                    <p className="text-[11px] text-[#51607A] truncate">
                      {sec.items?.length || 0} bullet items
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 ml-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(sec.id);
                    }}
                    className="p-1.5 rounded-lg text-[#51607A] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer border-none bg-transparent"
                    title="Delete section"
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
                    <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                      Section Title <span className="text-[#6941F5] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      value={sec.title}
                      onChange={(e) => handleUpdate(sec.id, { title: e.target.value })}
                      placeholder="e.g. Speaking Engagements & Conferences"
                      className="w-full h-11 px-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                      Optional Introductory Note
                    </label>
                    <textarea
                      rows={3}
                      value={sec.content}
                      onChange={(e) => handleUpdate(sec.id, { content: e.target.value })}
                      placeholder="Invited keynote speaker at regional technology symposiums..."
                      className="w-full p-3 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 resize-y font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                    />
                  </div>

                  {/* Bullet items */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[13px] font-semibold text-[#17143F]">
                        Bullet Points
                      </label>
                      <button
                        type="button"
                        onClick={() => handleAddBullet(sec.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#6941F5] hover:underline cursor-pointer bg-transparent border-none"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Bullet</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {(sec.items || []).map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#6941F5] shrink-0" />
                          <input
                            type="text"
                            value={bullet}
                            onChange={(e) =>
                              handleUpdateBullet(sec.id, bIdx, e.target.value)
                            }
                            placeholder="Detail item..."
                            className="flex-1 h-11 px-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                          />
                          <button
                            type="button"
                            onClick={() => handleDeleteBullet(sec.id, bIdx)}
                            className="p-2 rounded-lg text-[#51607A] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer border-none bg-transparent"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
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
