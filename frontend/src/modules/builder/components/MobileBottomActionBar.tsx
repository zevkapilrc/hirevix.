"use client";

import React from "react";
import { Eye, FileText, Palette, LayoutTemplate, Sparkles, ShieldCheck } from "lucide-react";

export type MobileStudioMode = "preview" | "content" | "design" | "templates" | "ai" | "check";

interface MobileBottomActionBarProps {
  activeMode: MobileStudioMode;
  onSelectMode: (mode: MobileStudioMode) => void;
  qualityScore: number;
  className?: string;
}

export function MobileBottomActionBar({
  activeMode,
  onSelectMode,
  qualityScore,
  className = "",
}: MobileBottomActionBarProps) {
  const items: {
    id: MobileStudioMode;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "preview", label: "Preview", icon: Eye },
    { id: "content", label: "Content", icon: FileText },
    { id: "design", label: "Design", icon: Palette },
    { id: "templates", label: "Templates", icon: LayoutTemplate },
    { id: "ai", label: "AI", icon: Sparkles },
    { id: "check", label: `Check ${qualityScore}`, icon: ShieldCheck },
  ];

  return (
    <nav
      aria-label="Mobile Resume Builder Navigation"
      data-testid="mobile-bottom-nav"
      className={`md:hidden fixed bottom-0 left-0 right-0 min-h-[56px] pb-[env(safe-area-inset-bottom)] bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E4E4E7] px-1 flex items-center justify-around z-40 select-none ${className}`}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeMode === item.id;
        return (
          <button
            key={item.id}
            type="button"
            data-testid={`mobile-tab-${item.id}`}
            onClick={() => onSelectMode(item.id)}
            className={`min-h-[44px] min-w-[44px] flex-1 flex flex-col items-center justify-center gap-0.5 py-1 rounded-lg transition-colors duration-150 cursor-pointer border-none bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
              isActive ? "text-[#6D28D9]" : "text-[#71717A] hover:text-[#18181B]"
            }`}
          >
            <div
              className={`px-2.5 py-0.5 rounded-full transition-colors duration-150 ${
                isActive ? "bg-[#F5F3FF] text-[#6D28D9]" : "bg-transparent"
              }`}
            >
              <Icon className="w-[18px] h-[18px]" />
            </div>
            <span className={`text-[10px] leading-none truncate max-w-full ${isActive ? "font-semibold" : "font-medium"}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
