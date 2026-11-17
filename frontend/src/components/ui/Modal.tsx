"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SPRINGS } from "@/lib/motion";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

/**
 * Hirevix Modal Primitive — Locked System v3.0
 * 24px panel radius, pure white surface, 1px #E5EAF1 line border, wine-tinted shadow.
 * Motion: 200ms backdrop fade, panel spring from 12px offset (y: 12 -> 0).
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const sizeClasses: Record<string, string> = {
    sm: "max-w-md",
    md: "max-w-xl",
    lg: "max-w-3xl",
    xl: "max-w-5xl",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop Fade (200ms) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#120D2B]/55 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Panel Spring from 12px offset */}
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={SPRINGS.snappy}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${sizeClasses[size] || sizeClasses.md} bg-white rounded-2xl overflow-hidden shadow-soft-md border border-[#E9E2FF] z-10`}
          >
            {/* Header */}
            <div className="flex items-start justify-between px-6 sm:px-8 py-5 sm:py-6 border-b border-[#E9E2FF]">
              <div>
                {title && (
                  <h3 className="font-display font-medium text-xl sm:text-2xl text-[#0B1535] tracking-tight">
                    {title}
                  </h3>
                )}
                {description && (
                  <p className="text-xs sm:text-sm text-[#4A5578] mt-1 leading-relaxed">
                    {description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#7A85A4] hover:text-[#0B1535] hover:bg-[#F5F7FC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BFF] cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4 stroke-[1.75]" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 overflow-y-auto max-h-[70vh] text-xs sm:text-sm text-[#4A5578] leading-relaxed">
              {children}
            </div>

            {/* Footer */}
            {footer !== undefined ? (
              <div className="px-6 sm:px-8 py-4 sm:py-5 border-t border-[#E9E2FF] flex items-center justify-end gap-3 bg-[#F5F7FC]">
                {footer}
              </div>
            ) : null}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

Modal.displayName = "Modal";
export default Modal;
