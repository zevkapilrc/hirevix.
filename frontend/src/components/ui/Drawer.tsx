"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SPRINGS } from "@/lib/motion";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  position?: "right" | "left" | "bottom";
  width?: "sm" | "md" | "lg" | "xl" | "full";
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

/**
 * Hirevix Drawer Primitive — Locked System v3.0
 * Pure white surface, 1px #E5EAF1 border, wine-tinted shadow.
 * Motion: 200ms backdrop fade, spring slide-in with focus containment.
 */
export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  description,
  position = "right",
  width = "md",
  children,
  footer,
  className = "",
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const widthClasses: Record<string, string> = {
    sm: "max-w-xs",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-2xl",
    full: "max-w-full",
  };

  const getInitialPosition = () => {
    switch (position) {
      case "left":
        return { x: "-100%" };
      case "bottom":
        return { y: "100%" };
      case "right":
      default:
        return { x: "100%" };
    }
  };

  const positionClasses: Record<string, string> = {
    right: "top-0 right-0 h-full border-l",
    left: "top-0 left-0 h-full border-r",
    bottom: "bottom-0 left-0 right-0 max-h-[85vh] rounded-t-panel border-t",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? "drawer-title" : undefined}
        >
          {/* Backdrop (200ms fade) */}
          <motion.div
            ref={overlayRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B1D33]/30 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Drawer Panel (Spring slide-in) */}
          <motion.div
            initial={getInitialPosition()}
            animate={{ x: 0, y: 0 }}
            exit={getInitialPosition()}
            transition={SPRINGS.snappy}
            className={`fixed ${positionClasses[position]} z-10 flex flex-col w-full ${
              position !== "bottom" ? widthClasses[width] : ""
            } bg-white shadow-navy-lg border-[#E5EAF1] ${className}`}
          >
            {/* Header */}
            {(title || description) && (
              <div className="flex items-start justify-between p-5 sm:p-6 border-b border-[#E5EAF1] shrink-0">
                <div>
                  {title && (
                    <h3
                      id="drawer-title"
                      className="font-display font-medium text-lg sm:text-xl text-[#120D2B] tracking-tight"
                    >
                      {title}
                    </h3>
                  )}
                  {description && (
                    <p className="font-sans text-xs text-[#6B6585] mt-1 leading-relaxed">
                      {description}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B6585] hover:text-[#120D2B] hover:bg-[#F4F6F9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D66A8] cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="w-4 h-4 stroke-[1.75]" />
                </button>
              </div>
            )}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 text-xs sm:text-sm text-[#6B6585] leading-relaxed">
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div className="p-4 sm:p-5 border-t border-[#E5EAF1] bg-[#F4F6F9] shrink-0">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Drawer;
