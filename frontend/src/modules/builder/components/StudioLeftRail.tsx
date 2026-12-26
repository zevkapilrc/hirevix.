"use client";

import React from "react";
import {
  FileText,
  Palette,
  LayoutTemplate,
  Layers,
  Sparkles,
  Eye,
} from "lucide-react";

export type StudioRailTool =
  | "content"
  | "design"
  | "templates"
  | "rearrange"
  | "fix-mistakes"
  | "preview";

interface StudioLeftRailProps {
  activeTool: StudioRailTool | null;
  onSelectTool: (tool: StudioRailTool) => void;
  qualityScore?: number;
  mistakesCount?: number;
}

const RAIL_ITEMS: {
  id: StudioRailTool;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "content", label: "Content", icon: FileText },
  { id: "design", label: "Design", icon: Palette },
  { id: "templates", label: "Templates", icon: LayoutTemplate },
  { id: "rearrange", label: "Arrange", icon: Layers },
  { id: "fix-mistakes", label: "Fix Mistakes", icon: Sparkles },
  { id: "preview", label: "Preview", icon: Eye },
];

export function StudioLeftRail({
  activeTool,
  onSelectTool,
  mistakesCount = 0,
}: StudioLeftRailProps) {
  return (
    <nav
      aria-label="Resume Builder Tools"
      data-testid="studio-left-rail"
      className="hidden md:flex flex-col items-center w-16 shrink-0 bg-[#FFFFFF] border-r border-[#E4E4E7] py-2 gap-1 select-none z-20"
    >
      {RAIL_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.id === "preview" ? activeTool === null : activeTool === item.id;
        return (
          <button
            key={item.id}
            type="button"
            data-testid={`rail-tool-${item.id}`}
            aria-pressed={isActive}
            onClick={() => onSelectTool(item.id)}
            className="relative w-14 min-h-[54px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 text-[11px] leading-tight transition-colors duration-150 cursor-pointer border-none bg-transparent hover:bg-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]"
            title={item.label}
          >
            <span
              className={`inline-flex items-center justify-center w-9 h-8 rounded-xl transition-all duration-150 ${
                isActive
                  ? "bg-[#ECFDF5] ring-1 ring-[#A7F3D0] text-[#059669]"
                  : "bg-transparent text-[#52525B]"
              }`}
            >
              <Icon className="w-[19px] h-[19px] shrink-0" />
            </span>
            <span
              className={`truncate max-w-full text-[9.5px] tracking-tight ${
                isActive ? "text-[#174C3C] font-semibold" : "text-[#52525B] font-medium"
              }`}
            >
              {item.id === "fix-mistakes" ? "Fix" : item.label}
            </span>
            {item.id === "fix-mistakes" && mistakesCount > 0 && (
              <span
                aria-label={`${mistakesCount} mistakes to review`}
                className="absolute top-1.5 right-2 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center tabular-nums"
              >
                {mistakesCount > 9 ? "9+" : mistakesCount}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
