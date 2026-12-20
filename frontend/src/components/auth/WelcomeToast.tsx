"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export const WELCOME_TOAST_KEY = "hv_welcome_toast_name";
export const WELCOME_TOAST_EVENT = "hv:welcome-toast";

export function triggerWelcomeToast(displayName?: string | null) {
  if (typeof window === "undefined") return;
  const cleaned = (displayName || "").trim();
  const firstName = cleaned ? cleaned.split(/\s+/)[0] : "";
  try {
    sessionStorage.setItem(WELCOME_TOAST_KEY, firstName || "__user__");
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(WELCOME_TOAST_EVENT, { detail: { name: firstName } }));
}

export function WelcomeToast() {
  const [name, setName] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;

    const show = (rawName: string) => {
      // Never display on admin routes
      if (typeof window !== "undefined" && window.location.pathname.startsWith("/admin")) {
        return;
      }
      const clean = rawName === "__user__" ? "" : rawName.trim();
      setName(clean);
      setVisible(true);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setVisible(false);
      }, 3200);
    };

    // Consume one-shot flag written immediately prior to post-login redirect
    try {
      const pending = sessionStorage.getItem(WELCOME_TOAST_KEY);
      if (pending) {
        sessionStorage.removeItem(WELCOME_TOAST_KEY);
        show(pending);
      }
    } catch {
      // ignore
    }

    const onEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ name?: string }>).detail;
      try {
        sessionStorage.removeItem(WELCOME_TOAST_KEY);
      } catch {
        // ignore
      }
      show(detail?.name || "__user__");
    };

    window.addEventListener(WELCOME_TOAST_EVENT, onEvent);
    return () => {
      window.removeEventListener(WELCOME_TOAST_EVENT, onEvent);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          data-testid="welcome-toast"
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-5 right-5 z-[120] flex items-center gap-3 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-3 shadow-lg shadow-[#5F4A8B]/10"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#5F4A8B]/10 text-base">
            👋
          </span>
          <p className="m-0 text-sm font-semibold text-[#28252D] font-sans">
            {name ? `Welcome, ${name}!` : "Welcome!"}
          </p>
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Dismiss welcome message"
            className="ml-1 rounded-lg p-1 text-[#7E778B] transition-colors hover:bg-[#F7F5F2] hover:text-[#28252D]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
