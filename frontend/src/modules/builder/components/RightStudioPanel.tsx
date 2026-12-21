"use client";

import React from "react";
import { Sliders, LayoutTemplate, X } from "lucide-react";
import { DesignPanel } from "./DesignPanel";
import { TemplatesPanel } from "./TemplatesPanel";

export type RightStudioTab = "design" | "templates";

interface RightStudioPanelProps {
  activeTab: RightStudioTab;
  onSelectTab: (tab: RightStudioTab) => void;
  onClose?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export function RightStudioPanel({
  activeTab,
  onSelectTab,
  onClose,
  className = "",
  style,
}: RightStudioPanelProps) {
  return (
    <aside
      aria-label="Design and Templates Studio Panel"
      data-lenis-prevent="true"
      style={style}
      className={`shrink-0 border-l border-[#E6E1EC] bg-white flex flex-col h-full min-h-0 overflow-hidden select-none z-10 ${className || "w-[265px] xl:w-[310px]"}`}
    >
      {/* ── Compact Segmented Top Tabs: Design | Templates ── */}
      <div className="h-11 md:h-10 px-2.5 border-b border-[#E6E1EC] flex items-center justify-between gap-2 shrink-0 bg-white">
        <div className="flex-1 inline-flex items-center bg-[#FAF8F5] p-0.5 rounded-xl md:rounded-lg border border-[#E6E1EC]">
          <button
            type="button"
            data-testid="right-panel-design-tab"
            onClick={() => onSelectTab("design")}
            className={`flex-1 h-8 md:h-7 inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg md:rounded-md text-xs md:text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
              activeTab === "design"
                ? "bg-[#174C3C] text-white font-semibold shadow-xs"
                : "bg-transparent text-[#575163] hover:text-[#28252D] font-medium"
            }`}
          >
            <Sliders className={`w-3.5 h-3.5 md:w-3 md:h-3 ${activeTab === "design" ? "text-white" : "text-[#7E778B]"}`} />
            <span>Design</span>
          </button>

          <button
            type="button"
            data-testid="right-panel-templates-tab"
            onClick={() => onSelectTab("templates")}
            className={`flex-1 h-8 md:h-7 inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg md:rounded-md text-xs md:text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
              activeTab === "templates"
                ? "bg-[#174C3C] text-white font-semibold shadow-xs"
                : "bg-transparent text-[#575163] hover:text-[#28252D] font-medium"
            }`}
          >
            <LayoutTemplate className={`w-3.5 h-3.5 md:w-3 md:h-3 ${activeTab === "templates" ? "text-white" : "text-[#7E778B]"}`} />
            <span>Templates</span>
          </button>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="px-3 md:p-1.5 h-8 md:h-auto rounded-lg md:rounded-md text-[#FFFFFF] md:text-[#7E778B] hover:text-[#28252D] bg-[#174C3C] md:bg-transparent hover:bg-[#174C3C]/90 md:hover:bg-[#EFEBF5] transition-colors cursor-pointer border-none shrink-0 text-xs font-semibold inline-flex items-center gap-1"
            title="Done — View Preview"
            aria-label="Done customizing"
          >
            <span className="md:hidden">Done</span>
            <X className="hidden md:block w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* ── Active Embedded Panel Body ── */}
      {activeTab === "design" ? (
        <DesignPanel embedded />
      ) : (
        <TemplatesPanel embedded />
      )}
    </aside>
  );
}
