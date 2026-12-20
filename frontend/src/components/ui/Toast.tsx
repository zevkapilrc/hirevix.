"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ToastProps {
  id: string;
  type?: "success" | "error" | "info" | "warning";
  title: string;
  message?: string;
  duration?: number;
  onDismiss: (id: string) => void;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * TOAST NOTIFICATION PRIMITIVE — Section 7 & 9
 * Spring slide-in bottom-right, 4s auto-dismiss with progress hairline.
 * ═══════════════════════════════════════════════════════════════
 */
export function Toast({
  id,
  type = "info",
  title,
  message,
  duration = 4000,
  onDismiss,
}: ToastProps) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const startTime = performance.now();
    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);
      if (remaining === 0) {
        clearInterval(interval);
        onDismiss(id);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [id, duration, onDismiss]);

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0" />,
    warning: <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0" />,
    info: <Info className="w-4 h-4 text-[#5F4A8B] shrink-0" />,
  };

  const barColors = {
    success: "bg-[#16A34A]",
    error: "bg-[#DC2626]",
    warning: "bg-[#F59E0B]",
    info: "bg-[#5F4A8B]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.15 } }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="relative w-84 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-[0_12px_36px_-6px_rgba(18,13,43,0.14)] overflow-hidden p-4 flex items-start gap-3 text-left"
    >
      <div className="mt-0.5">{icons[type]}</div>
      <div className="flex-1 pr-2">
        <h4 className="text-xs font-bold text-[#28252D] leading-snug">{title}</h4>
        {message && <p className="text-[11px] text-[#7E778B] mt-0.5 leading-relaxed">{message}</p>}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(id)}
        className="text-[#B7B2CC] hover:text-[#28252D] p-1 rounded-md transition-colors cursor-pointer border-none bg-transparent"
        aria-label="Dismiss notification"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      {/* Progress Hairline */}
      <div
        className={cn("absolute bottom-0 left-0 h-[2px] transition-all", barColors[type])}
        style={{ width: `${progress}%` }}
      />
    </motion.div>
  );
}

export function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: Omit<ToastProps, "onDismiss">[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2.5 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <Toast {...toast} onDismiss={onDismiss} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default Toast;
