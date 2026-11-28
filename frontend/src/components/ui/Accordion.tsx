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
  variant?: "cards" | "divider";
  className?: string;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * ACCORDION PRIMITIVE — Editorial Divider & Clean Surface Variants
 * ═══════════════════════════════════════════════════════════════
 */
export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultExpanded = [],
  variant = "divider",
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

  if (variant === "divider") {
    return (
      <div className={cn("divide-y divide-[#E4E4EA] dark:divide-white/10 border-t border-b border-[#E4E4EA] dark:border-white/10 w-full", className)}>
        {items.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div key={item.id} className="w-full">
              <button
                type="button"
                onClick={() => handleToggle(item.id)}
                className="w-full py-5 flex items-center justify-between text-left font-sans font-semibold text-sm sm:text-base text-[#09090B] dark:text-white hover:text-[#5B3FD9] dark:hover:text-[#A78BFA] transition-colors cursor-pointer select-none bg-transparent border-none gap-4"
                aria-expanded={isOpen}
              >
                <span className="leading-snug">{item.title}</span>
                <motion.div
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                    isOpen
                      ? "bg-[#09090B] text-white dark:bg-[#5B3FD9]"
                      : "bg-[#F4F4F7] text-[#52525B] dark:bg-white/10 dark:text-[#A1A1AA]"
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
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 pr-8 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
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
  }

  return (
    <div className={cn("flex flex-col gap-3 w-full", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className={cn(
              "rounded-2xl border transition-all duration-200 overflow-hidden bg-white dark:bg-[#111115]",
              isOpen
                ? "border-[#09090B] dark:border-[#5B3FD9] shadow-[0_4px_16px_rgba(9,9,11,0.06)]"
                : "border-[#E4E4EA] dark:border-white/10 hover:border-[#D4D4DD]"
            )}
          >
            <button
              type="button"
              onClick={() => handleToggle(item.id)}
              className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between text-left font-sans font-bold text-sm sm:text-base text-[#09090B] dark:text-white hover:text-[#5B3FD9] transition-colors cursor-pointer select-none bg-transparent border-none"
              aria-expanded={isOpen}
            >
              <span className="pr-4 leading-snug">{item.title}</span>
              <motion.div
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                  isOpen
                    ? "bg-[#09090B] text-white dark:bg-[#5B3FD9]"
                    : "bg-[#F4F4F7] text-[#52525B] border border-[#E4E4EA]"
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
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed border-t border-[#E4E4EA] dark:border-white/10 pt-3">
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
