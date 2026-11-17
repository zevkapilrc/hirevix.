"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
}

export type AccordionItemData = AccordionItem;

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultExpanded?: string[];
  className?: string;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * ACCORDION PRIMITIVE — Section 7 & 10.1
 * Plus rotates 45° to cross, animated height via Framer Motion,
 * card-crafted borders and clean typography.
 * ═══════════════════════════════════════════════════════════════
 */
export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultExpanded = [],
  className = "",
}) => {
  const [openIds, setOpenIds] = useState<string[]>(defaultExpanded);

  const handleToggle = (id: string) => {
    if (allowMultiple) {
      setOpenIds(openIds.includes(id) ? openIds.filter((x) => x !== id) : [...openIds, id]);
    } else {
      setOpenIds(openIds.includes(id) ? [] : [id]);
    }
  };

  return (
    <div className={cn("flex flex-col gap-3 w-full", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className={cn(
              "rounded-2xl border transition-all duration-200 overflow-hidden bg-white",
              isOpen
                ? "border-[#5B3FD9] shadow-[0_4px_16px_rgba(91,63,217,0.08)]"
                : "border-[#E7E3F5] hover:border-[#D9CEFF]"
            )}
          >
            <button
              type="button"
              onClick={() => handleToggle(item.id)}
              className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between text-left font-sans font-bold text-sm sm:text-base text-[#1B1535] hover:text-[#5B3FD9] transition-colors cursor-pointer select-none bg-transparent border-none"
              aria-expanded={isOpen}
            >
              <span className="pr-4 leading-snug">{item.title}</span>
              <motion.div
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                  isOpen
                    ? "bg-[#F3EFFF] text-[#5B3FD9]"
                    : "bg-[#FAF8FF] text-[#6B6585] border border-[#E7E3F5]"
                )}
              >
                <Plus className="w-4 h-4" />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#3B3558] leading-relaxed border-t border-[#E7E3F5] pt-3">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
