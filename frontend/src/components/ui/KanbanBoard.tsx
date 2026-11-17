"use client";

import React from "react";
import { Plus, MoreVertical, Calendar, DollarSign, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export interface KanbanItem {
  id: string;
  company: string;
  role: string;
  salary?: string;
  stage: "Saved" | "Applied" | "Interview" | "Offer" | "Rejected";
  appliedDate?: string;
  notes?: string;
  matchScore?: number;
}

export interface KanbanColumn {
  id: "Saved" | "Applied" | "Interview" | "Offer" | "Rejected";
  label: string;
  color: string;
}

const DEFAULT_COLUMNS: KanbanColumn[] = [
  { id: "Saved", label: "Saved", color: "#625D7E" },
  { id: "Applied", label: "Applied", color: "#5B3DF5" },
  { id: "Interview", label: "Interview", color: "#F59E0B" },
  { id: "Offer", label: "Offer", color: "#12A36B" },
  { id: "Rejected", label: "Archived", color: "#E5484D" },
];

export interface KanbanBoardProps {
  items: KanbanItem[];
  onMoveItem?: (itemId: string, newStage: KanbanItem["stage"]) => void;
  onItemClick?: (item: KanbanItem) => void;
  onAddItem?: (stage: KanbanItem["stage"]) => void;
  className?: string;
}

export function KanbanBoard({
  items,
  onMoveItem,
  onItemClick,
  onAddItem,
  className,
}: KanbanBoardProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4", className)}>
      {DEFAULT_COLUMNS.map((col) => {
        const colItems = items.filter((i) => i.stage === col.id);

        return (
          <div
            key={col.id}
            className="flex flex-col rounded-[20px] bg-[#FAF8FF] dark:bg-[#15112B] border border-[#E6E1F6] dark:border-[#2A2254] p-3 min-w-[240px]"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between pb-3 px-1 border-b border-[#E6E1F6] dark:border-[#2A2254] mb-3">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: col.color }}
                />
                <span className="text-xs font-bold text-[#1A1535] dark:text-[#F6F4FF]">
                  {col.label}
                </span>
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-full bg-[#EFEAFF] dark:bg-[#211B44] text-[#5B3DF5] dark:text-[#A78BFA] font-bold">
                  {colItems.length}
                </span>
              </div>

              {onAddItem && (
                <button
                  type="button"
                  onClick={() => onAddItem(col.id)}
                  className="w-6 h-6 rounded-lg hover:bg-white dark:hover:bg-[#211B44] text-[#625D7E] flex items-center justify-center cursor-pointer border-none bg-transparent"
                  title={`Add application to ${col.label}`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Column Cards */}
            <div className="flex-1 space-y-2.5 min-h-[300px]">
              {colItems.length === 0 ? (
                <div className="h-full flex items-center justify-center text-center p-4">
                  <p className="text-[11px] text-[#625D7E] dark:text-[#9E98C2] m-0">
                    No applications in {col.label}
                  </p>
                </div>
              ) : (
                colItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onItemClick && onItemClick(item)}
                    className="p-3.5 rounded-[14px] bg-white dark:bg-[#211B44] border border-[#E6E1F6] dark:border-[#2A2254] shadow-xs hover:shadow-sm hover:border-[#5B3DF5]/40 transition-all cursor-pointer space-y-2 text-left"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold text-[#625D7E] dark:text-[#9E98C2]">
                          {item.company}
                        </div>
                        <h5 className="text-xs font-bold text-[#1A1535] dark:text-[#F6F4FF] m-0 mt-0.5">
                          {item.role}
                        </h5>
                      </div>
                      {item.matchScore && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#E6F7F0] text-[#12A36B]">
                          {item.matchScore}%
                        </span>
                      )}
                    </div>

                    {item.salary && (
                      <div className="text-[11px] font-mono text-[#5B3DF5] dark:text-[#A78BFA] font-medium">
                        {item.salary}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[10px] text-[#625D7E] pt-1 border-t border-[#E6E1F6]/60 dark:border-[#2A2254]/60">
                      <span>{item.appliedDate || "Saved"}</span>
                      {onMoveItem && (
                        <select
                          value={item.stage}
                          onChange={(e) => {
                            e.stopPropagation();
                            onMoveItem(item.id, e.target.value as KanbanItem["stage"]);
                          }}
                          className="text-[10px] bg-[#FAF8FF] dark:bg-[#15112B] border border-[#E6E1F6] dark:border-[#2A2254] rounded-md px-1 py-0.5 outline-none cursor-pointer text-[#1A1535] dark:text-[#F6F4FF]"
                        >
                          {DEFAULT_COLUMNS.map((c) => (
                            <option key={c.id} value={c.id}>
                              Move: {c.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default KanbanBoard;

