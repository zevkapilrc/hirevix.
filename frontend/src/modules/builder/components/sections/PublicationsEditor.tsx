"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Calendar,
} from "lucide-react";
import { PublicationItem } from "@/src/modules/templates/types/template-types";

interface PublicationsEditorProps {
  publications: PublicationItem[];
  onChange: (publications: PublicationItem[]) => void;
}

export function PublicationsEditor({
  publications = [],
  onChange,
}: PublicationsEditorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    publications[0]?.id || null
  );

  const handleAdd = () => {
    const newItem: PublicationItem = {
      id: "pub-" + Date.now().toString(36),
      title: "",
      publisher: "",
      date: "",
      url: "",
    };
    onChange([...publications, newItem]);
    setExpandedId(newItem.id);
  };

  const handleUpdate = (id: string, updates: Partial<PublicationItem>) => {
    onChange(
      publications.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const handleDelete = (id: string) => {
    onChange(publications.filter((p) => p.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  return (
    <div className="space-y-3">
      {/* ── Top Header Bar ── */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-semibold text-[#51607A]">
          {publications.length} {publications.length === 1 ? "Publication" : "Publications"} Logged
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-bold transition-all duration-150 cursor-pointer shadow-2xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Publication</span>
        </button>
      </div>

      {publications.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-[#E9E2FF] bg-[#FAF8FF] text-center space-y-2">
          <BookOpen className="w-8 h-8 text-[#51607A]/40 mx-auto" />
          <p className="text-xs font-semibold text-[#17143F]">No publications added</p>
          <p className="text-[11px] text-[#51607A]">
            Add academic research papers, technical articles, IEEE/ACM conference proceedings, or book chapters.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Publication</span>
          </button>
        </div>
      ) : (
        publications.map((item, index) => {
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
                  <div className="w-7 h-7 rounded-lg bg-[#F0ECFF] flex items-center justify-center text-[#6941F5] shrink-0 font-bold text-xs">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17143F] truncate">
                      {item.title || "Untitled Publication"}
                    </p>
                    <p className="text-[11px] text-[#51607A] truncate">
                      {item.publisher || "Publisher"} {item.date ? `• ${item.date}` : ""}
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
                    <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                      Publication Title <span className="text-[#6941F5] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => handleUpdate(item.id, { title: e.target.value })}
                      placeholder="e.g. Scalable Vector Embeddings for Real-Time Querying"
                      className="w-full h-11 px-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                        Publisher / Journal / Conference
                      </label>
                      <input
                        type="text"
                        value={item.publisher}
                        onChange={(e) => handleUpdate(item.id, { publisher: e.target.value })}
                        placeholder="IEEE Transactions on Software Engineering"
                        className="w-full h-11 px-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                        Date / Year
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#51607A]/70" />
                        <input
                          type="text"
                          value={item.date}
                          onChange={(e) => handleUpdate(item.id, { date: e.target.value })}
                          placeholder="June 2024"
                          className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                      Publication URL / DOI
                    </label>
                    <div className="relative">
                      <ExternalLink className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#51607A]/70" />
                      <input
                        type="url"
                        value={item.url || ""}
                        onChange={(e) => handleUpdate(item.id, { url: e.target.value })}
                        placeholder="https://doi.org/..."
                        className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                      />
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
