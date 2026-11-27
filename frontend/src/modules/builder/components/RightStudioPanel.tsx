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
}

export function RightStudioPanel({
  activeTab,
  onSelectTab,
  onClose,
  className = "",
}: RightStudioPanelProps) {
  return (
    <aside
      aria-label="Design and Templates Studio Panel"
      data-lenis-prevent="true"
      className={`shrink-0 border-l border-[#E2E8F0] bg-white flex flex-col h-full min-h-0 overflow-hidden select-none z-10 ${className || "w-[255px] xl:w-[320px]"}`}
    >
      {/* ── Segmented Top Tabs: Design & Font | Templates ── */}
      <div className="h-11 px-2.5 border-b border-[#E2E8F0] flex items-center justify-between gap-1.5 shrink-0 bg-white">
        <div className="flex-1 inline-flex items-center bg-[#F1F5F9] p-0.5 rounded-lg border border-[#E2E8F0]">
          <button
            type="button"
            data-testid="right-panel-design-tab"
            onClick={() => onSelectTab("design")}
            className={`flex-1 h-7 inline-flex items-center justify-center gap-1.5 px-2 rounded-md text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
              activeTab === "design"
                ? "bg-white text-[#0F172A] font-bold shadow-2xs"
                : "bg-transparent text-[#64748B] hover:text-[#0F172A] font-medium"
            }`}
          >
            <Sliders className={`w-3.5 h-3.5 ${activeTab === "design" ? "text-[#2563EB]" : "text-[#64748B]"}`} />
            <span>Design</span>
          </button>

          <button
            type="button"
            data-testid="right-panel-templates-tab"
            onClick={() => onSelectTab("templates")}
            className={`flex-1 h-7 inline-flex items-center justify-center gap-1.5 px-2 rounded-md text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
              activeTab === "templates"
                ? "bg-white text-[#0F172A] font-bold shadow-2xs"
                : "bg-transparent text-[#64748B] hover:text-[#0F172A] font-medium"
            }`}
          >
            <LayoutTemplate className={`w-3.5 h-3.5 ${activeTab === "templates" ? "text-[#2563EB]" : "text-[#64748B]"}`} />
            <span>Templates</span>
          </button>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer border-none bg-transparent shrink-0"
            title="Hide right panel"
            aria-label="Hide right panel"
          >
            <X className="w-4 h-4" />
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
