"use client";
import React from "react";

export interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange, className = "" }) => {
  return (
    <div className={`flex items-center gap-1.5 p-1 bg-surface-3 border border-border-dark rounded-full ${className}`}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300 select-none
              ${isActive 
                ? "bg-gradient-primary text-white shadow-soft" 
                : "text-text-muted hover:text-text-primary hover:bg-surface-4"}
            `}
          >
            {tab.icon && <span className="text-sm inline-flex">{tab.icon}</span>}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
