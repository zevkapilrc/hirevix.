"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, X, ArrowRight } from "lucide-react";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    const isDismissed = localStorage.getItem("hv_announcement_dismissed");
    if (!isDismissed) {
      setDismissed(false);
    }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem("hv_announcement_dismissed", "true");
  };

  if (dismissed) return null;

  return (
    <aside
      aria-label="Product announcement"
      className="w-full bg-[var(--wine-950)] border-b border-[var(--wine-900)] text-[var(--wine-100)] py-2 px-4 text-xs font-sans relative z-50 flex items-center justify-between"
    >
      <div className="max-w-[1240px] mx-auto w-full flex items-center justify-center gap-2.5 text-center pr-6">
        <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-medium tracking-wide text-white border border-white/15">
          <Sparkles size={10} strokeWidth={1.5} className="text-white" />
          Verified
        </span>
        <span className="truncate text-xs text-[var(--wine-100)]">
          <strong className="font-semibold text-white">28-point ATS diagnostic engine:</strong> Audit resume geometry, keyword density, and Google XYZ metrics free.
        </span>
        <Link
          href="/resume-ai"
          className="no-underline font-medium text-white hover:text-[var(--wine-200)] transition-colors inline-flex items-center gap-1 shrink-0 ml-1 underline underline-offset-2"
        >
          <span>Run audit</span>
          <ArrowRight size={12} strokeWidth={1.5} />
        </Link>
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        className="p-1 rounded-full text-[var(--wine-200)] hover:text-white hover:bg-white/10 transition-colors cursor-pointer border-none bg-transparent"
        aria-label="Dismiss announcement"
      >
        <X size={14} strokeWidth={1.5} />
      </button>
    </aside>
  );
}

