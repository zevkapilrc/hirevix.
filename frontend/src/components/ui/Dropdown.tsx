"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASINGS } from "@/lib/motion";

export interface DropdownItem {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  danger?: boolean;
  disabled?: boolean;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: "left" | "right";
  className?: string;
}

/**
 * Hirevix. Dropdown Primitive — Locked System v3.0
 * 16px radius, pure white surface, 1px #E6E1EC border, wine-tinted shadow.
 * Framer-motion 180ms ease-out-expo scale & fade transition.
 */
export const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  items,
  align = "right",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className={`relative inline-block text-left ${className}`} ref={containerRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer inline-flex items-center"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen(!isOpen);
          }
        }}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {trigger}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            transition={{ duration: 0.18, ease: EASINGS.easeOutExpo }}
            className={`absolute mt-2 w-56 rounded-card bg-[#FFFFFF] shadow-navy-md border border-[#E6E1EC] p-1.5 z-40 origin-top ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            <div className="space-y-0.5" role="menu">
              {items.map((item, index) => (
                <button
                  key={index}
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={() => {
                    if (item.disabled) return;
                    setIsOpen(false);
                    requestAnimationFrame(() => {
                      item.onClick();
                    });
                  }}
                  className={`w-full px-3 py-2 text-xs font-sans rounded-btn text-left flex items-center gap-2.5 transition-colors duration-150 cursor-pointer ${
                    item.disabled
                      ? "opacity-50 cursor-not-allowed text-[#7E778B]"
                      : item.danger
                      ? "text-[#C2272D] hover:bg-[#FCEAEB] active:bg-[#F8D2D5]"
                      : "text-[#7E778B] hover:text-[#5F4A8B] hover:bg-[#FFFFFF] active:bg-[#FFFFFF]"
                  }`}
                >
                  {item.icon && (
                    <span className="w-4 h-4 inline-flex items-center justify-center shrink-0">
                      {item.icon}
                    </span>
                  )}
                  <span className="font-medium truncate">{item.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dropdown;
