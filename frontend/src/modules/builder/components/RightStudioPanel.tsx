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
      <div className="h-9 px-2.5 border-b border-[#E6E1EC] flex items-center justify-between gap-2 shrink-0 bg-white">
        <div className="flex-1 inline-flex items-center bg-[#FAF8F5] p-0.5 rounded-lg border border-[#E6E1EC]">
          <button
            type="button"
            data-testid="right-panel-design-tab"
            onClick={() => onSelectTab("design")}
            className={`flex-1 h-6 inline-flex items-center justify-center gap-1.5 px-2 rounded-md text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
              activeTab === "design"
                ? "bg-[#5F4A8B] text-white font-semibold"
                : "bg-transparent text-[#575163] hover:text-[#28252D] font-medium"
            }`}
          >
            <Sliders className={`w-3 h-3 ${activeTab === "design" ? "text-white" : "text-[#7E778B]"}`} />
            <span>Design</span>
          </button>

          <button
            type="button"
            data-testid="right-panel-templates-tab"
            onClick={() => onSelectTab("templates")}
            className={`flex-1 h-6 inline-flex items-center justify-center gap-1.5 px-2 rounded-md text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
              activeTab === "templates"
                ? "bg-[#5F4A8B] text-white font-semibold"
                : "bg-transparent text-[#575163] hover:text-[#28252D] font-medium"
            }`}
          >
            <LayoutTemplate className={`w-3 h-3 ${activeTab === "templates" ? "text-white" : "text-[#7E778B]"}`} />
            <span>Templates</span>
          </button>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="px-2 md:p-1 h-6 md:h-auto rounded-md text-[#5F4A8B] md:text-[#7E778B] hover:text-[#28252D] bg-[#FAF8F5] md:bg-transparent hover:bg-[#EFEBF5] transition-colors cursor-pointer border border-[#E6E1EC] md:border-none shrink-0 text-[11px] font-semibold inline-flex items-center gap-1"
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
