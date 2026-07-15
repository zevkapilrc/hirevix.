"use client";
import React, { useState } from "react";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ items, allowMultiple = false }) => {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const handleToggle = (id: string) => {
    if (allowMultiple) {
      setOpenIds(openIds.includes(id) ? openIds.filter((x) => x !== id) : [...openIds, id]);
    } else {
      setOpenIds(openIds.includes(id) ? [] : [id]);
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className="card transition-all duration-300 overflow-hidden"
            style={{
              background: isOpen ? "var(--bg-surface)" : "var(--bg-secondary)",
              borderColor: isOpen ? "var(--burgundy-light)" : "var(--border)",
            }}
          >
            <button
              onClick={() => handleToggle(item.id)}
              className="w-full px-6 py-5 flex items-center justify-between text-left font-semibold text-sm sm:text-base text-text-primary"
            >
              <span>{item.title}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="transition-transform duration-300"
                style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)" }}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <div
              className="transition-all duration-500 ease-spring"
              style={{
                height: isOpen ? "auto" : "0px",
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0)" : "translateY(-8px)",
                visibility: isOpen ? "visible" : "hidden",
              }}
            >
              <div className="px-6 pb-6 pt-1 text-sm text-text-secondary leading-relaxed">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
