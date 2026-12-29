"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackNavButtonProps {
  fallbackHref?: string;
  label?: string;
  className?: string;
}

export function BackNavButton({
  fallbackHref = "/dashboard",
  label = "Back",
  className = "",
}: BackNavButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      data-testid="settings-back-btn"
      aria-label={label}
      className={`type-button inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[#E6E1EC] bg-white hover:border-[#5F4A8B] hover:text-[#5F4A8B] text-[#28252D] text-xs font-medium transition-colors cursor-pointer shrink-0 ${className}`}
    >
      <ArrowLeft className="w-3.5 h-3.5" />
      <span>{label}</span>
    </button>
  );
}

export default BackNavButton;
