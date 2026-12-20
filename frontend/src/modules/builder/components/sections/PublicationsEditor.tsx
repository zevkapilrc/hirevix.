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
        <span className="text-xs font-semibold text-[#575163]">
          {publications.length} {publications.length === 1 ? "Publication" : "Publications"} Logged
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E8DFF0] hover:bg-[#392A59] text-[#5F4A8B] hover:text-white border border-[#5F4A8B]/25 text-xs font-bold transition-all duration-150 cursor-pointer shadow-2xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Publication</span>
        </button>
      </div>

      {publications.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-[#E6E1EC] bg-[#FFFFFF] text-center space-y-2">
          <BookOpen className="w-8 h-8 text-[#28252D]/40 mx-auto" />
          <p className="text-xs font-semibold text-[#28252D]">No publications added</p>
          <p className="text-[11px] text-[#575163]">
            Add academic research papers, technical articles, IEEE/ACM conference proceedings, or book chapters.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] transition-colors shadow-sm"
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
              className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] transition-all overflow-hidden shadow-2xs"
            >
              {/* Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className="flex items-center justify-between p-3 cursor-pointer select-none hover:bg-[#FFFFFF] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#E8DFF0] flex items-center justify-center text-[#5F4A8B] shrink-0 font-bold text-xs">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#28252D] truncate">
                      {item.title || "Untitled Publication"}
                    </p>
                    <p className="text-[11px] text-[#575163] truncate">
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
                      Publication Title <span className="text-[#5F4A8B] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => handleUpdate(item.id, { title: e.target.value })}
                      placeholder="e.g. Scalable Vector Embeddings for Real-Time Querying"
                      className="w-full h-11 px-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium placeholder:text-[#28252D]/50 shadow-2xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[13px] font-semibold text-[#28252D] mb-1.5">
                        Publisher / Journal / Conference
                      </label>
                      <input
                        type="text"
                        value={item.publisher}
                        onChange={(e) => handleUpdate(item.id, { publisher: e.target.value })}
                        placeholder="IEEE Transactions on Software Engineering"
                        className="w-full h-11 px-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium placeholder:text-[#28252D]/50 shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#28252D] mb-1.5">
                        Date / Year
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#28252D]/70" />
                        <input
                          type="text"
                          value={item.date}
                          onChange={(e) => handleUpdate(item.id, { date: e.target.value })}
                          placeholder="June 2024"
                          className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium placeholder:text-[#28252D]/50 shadow-2xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#28252D] mb-1.5">
                      Publication URL / DOI
                    </label>
                    <div className="relative">
                      <ExternalLink className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#28252D]/70" />
                      <input
                        type="url"
                        value={item.url || ""}
                        onChange={(e) => handleUpdate(item.id, { url: e.target.value })}
                        placeholder="https://doi.org/..."
                        className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium placeholder:text-[#28252D]/50 shadow-2xs"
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
