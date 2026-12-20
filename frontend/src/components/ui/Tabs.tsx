"use client";

import React, { createContext, useContext, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface TabsProps {
  tabs?: Tab[];
  activeTab?: string;
  onChange?: (id: string) => void;
  value?: string;
  defaultValue?: string;
  className?: string;
  variant?: "pill" | "underline" | "contained";
  size?: "sm" | "md";
  layoutId?: string;
  children?: React.ReactNode;
}

interface TabsContextType {
  selectedTab: string;
  setSelectedTab: (id: string) => void;
  layoutId?: string;
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

/**
 * ═══════════════════════════════════════════════════════════════
 * TABS PRIMITIVE — Section 7 & 9
 * Sliding active indicator with Framer Motion, never an instant jump.
 * Variants: "pill" | "underline" | "contained"
 * ═══════════════════════════════════════════════════════════════
 */
export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  value,
  defaultValue = "",
  className = "",
  variant = "pill",
  size = "md",
  layoutId = "activeTabIndicator",
  children,
}) => {
  const [internalTab, setInternalTab] = useState(defaultValue || (tabs && tabs[0]?.id) || "");
  const currentTab = value !== undefined ? value : activeTab !== undefined ? activeTab : internalTab;

  const handleSelect = (id: string) => {
    setInternalTab(id);
    if (onChange) onChange(id);
  };

  // If children are passed, render as compound context provider
  if (children) {
    return (
      <TabsContext.Provider value={{ selectedTab: currentTab, setSelectedTab: handleSelect, layoutId }}>
        <div className={cn("w-full", className)}>{children}</div>
      </TabsContext.Provider>
    );
  }

  // Otherwise render data-driven tabs
  if (!tabs) return null;

  if (variant === "underline") {
    return (
      <div className={cn("flex items-center gap-6 border-b border-[#E6E1EC] overflow-x-auto relative select-none", className)}>
        {tabs.map((tab) => {
          const isActive = tab.id === currentTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelect(tab.id)}
              className={cn(
                "relative flex items-center gap-2 pb-3 pt-1 text-xs sm:text-sm font-sans transition-colors whitespace-nowrap cursor-pointer border-none bg-transparent",
                isActive ? "text-[#28252D] font-bold" : "text-[#7E778B] hover:text-[#28252D]"
              )}
            >
              {tab.icon && (
                <span className="w-4 h-4 inline-flex items-center justify-center shrink-0 [&_svg]:stroke-[1.5]">
                  {tab.icon}
                </span>
              )}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold",
                    isActive
                      ? "bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]"
                      : "bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC]"
                  )}
                >
                  {tab.badge}
                </span>
              )}

              {isActive && (
                <motion.div
                  layoutId={layoutId}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#5F4A8B]"
                />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  // Contained / Segmented Pill Variant (Default)
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 p-1 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl max-w-full overflow-x-auto relative select-none shadow-2xs",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === currentTab;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleSelect(tab.id)}
            className={cn(
              "relative px-4 py-1.5 text-xs sm:text-sm font-sans font-medium rounded-lg transition-colors select-none whitespace-nowrap cursor-pointer border-none bg-transparent",
              isActive ? "text-[#28252D] font-bold" : "text-[#7E778B] hover:text-[#28252D]"
            )}
          >
            {isActive && (
              <motion.div
                layoutId={`${layoutId}-pill`}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#FFFFFF] rounded-lg shadow-xs border border-[#E6E1EC]"
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {tab.icon && <span className="w-4 h-4 shrink-0">{tab.icon}</span>}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold bg-[#E8DFF0] text-[#5F4A8B]">
                  {tab.badge}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {}
export const TabsList: React.FC<TabsListProps> = ({ className = "", children, ...props }) => (
  <div
    className={cn(
      "inline-flex items-center gap-1 p-1 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl shadow-2xs relative overflow-x-auto max-w-full no-scrollbar",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}
export const TabsTrigger: React.FC<TabsTriggerProps> = ({ className = "", value, children, ...props }) => {
  const ctx = useContext(TabsContext);
  const isSelected = ctx?.selectedTab === value;
  const layoutId = ctx?.layoutId || "compoundTab";

  return (
    <button
      type="button"
      onClick={() => ctx?.setSelectedTab(value)}
      className={cn(
        "relative px-4 py-1.5 text-xs sm:text-sm font-sans rounded-lg transition-colors cursor-pointer border-none bg-transparent select-none whitespace-nowrap shrink-0",
        isSelected ? "text-[#28252D] font-bold" : "text-[#7E778B] hover:text-[#28252D]",
        className
      )}
      {...props}
    >
      {isSelected && (
        <motion.div
          layoutId={`${layoutId}-trigger`}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-[#FFFFFF] rounded-lg shadow-xs border border-[#E6E1EC]"
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}
export const TabsContent: React.FC<TabsContentProps> = ({ className = "", value, children, ...props }) => {
  const ctx = useContext(TabsContext);
  if (ctx && ctx.selectedTab !== value) return null;
  return (
    <div className={cn("mt-4 animate-fade-in", className)} {...props}>
      {children}
    </div>
  );
};

export default Tabs;
