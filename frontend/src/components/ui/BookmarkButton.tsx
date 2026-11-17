"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bookmark } from "lucide-react";

export interface BookmarkButtonProps {
  isSaved?: boolean;
  onToggle?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  saveText?: string;
  savedText?: string;
  size?: "sm" | "md" | "lg";
}

export function BookmarkButton({
  isSaved = false,
  onToggle,
  className = "",
  saveText = "Save",
  savedText = "Saved",
  size = "sm"
}: BookmarkButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      className={`relative inline-flex items-center justify-center gap-1.5 rounded-full font-mono font-bold transition-all duration-300 cursor-pointer border select-none shrink-0 ${
        size === "sm"
          ? "px-3 py-1.5 text-[11px]"
          : size === "md"
          ? "px-4 py-2 text-xs"
          : "px-5 py-2.5 text-xs"
      } ${
        isSaved
          ? "bg-gradient-to-r from-[#3D66A8] via-[#DC2626] to-[#7A1527] text-white border-rose-400/40 shadow-[0_0_20px_rgba(225,29,72,0.45)]"
          : "bg-white/[0.05] hover:bg-rose-500/10 text-slate-300 hover:text-white border-white/[0.12] hover:border-rose-500/40 shadow-sm"
      } ${className}`}
      aria-label={isSaved ? "Remove from saved" : "Save job"}
      title={isSaved ? savedText : saveText}
    >
      {/* Icon with animated spring rotation and glow */}
      <motion.div
        key={isSaved ? "saved-icon" : "unsaved-icon"}
        initial={{ scale: 0.6, rotate: -25 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
        className="flex items-center justify-center shrink-0"
      >
        <Bookmark
          size={size === "sm" ? 13 : 15}
          className={`transition-all duration-300 ${
            isSaved ? "fill-white text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]" : "text-slate-400"
          }`}
        />
      </motion.div>

      {/* Animated text morphing */}
      <AnimatePresence mode="wait">
        <motion.span
          key={isSaved ? "saved-txt" : "save-txt"}
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 3 }}
          transition={{ duration: 0.15 }}
          className="whitespace-nowrap"
        >
          {isSaved ? savedText : saveText}
        </motion.span>
      </AnimatePresence>

      {/* Subtle pulse ring on saved state */}
      {isSaved && (
        <span className="absolute inset-0 rounded-full bg-rose-500/20 animate-ping pointer-events-none opacity-40" />
      )}
    </motion.button>
  );
}

export default BookmarkButton;
