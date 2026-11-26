"use client";

import React from "react";
import Link from "next/link";
import { MessageSquarePlus, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReviewCtaCardProps {
  className?: string;
}

export function ReviewCtaCard({ className }: ReviewCtaCardProps) {
  return (
    <div
      style={{
        background: "linear-gradient(195deg, #0B1D33 0%, #102844 50%, #1B1535 100%)",
      }}
      className={cn(
        "rounded-[16px] border border-[#1B1535] p-6 text-[#FFFCF7]",
        "shadow-[0_8px_24px_rgba(45, 7, 21,0.18)]",
        "flex flex-col items-center text-center justify-between transition-all relative overflow-hidden",
        className
      )}
    >
      <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 text-[#B39A72] flex items-center justify-center mb-3">
        <MessageSquarePlus className="w-5 h-5" />
      </div>

      <div className="mb-4">
        <h3 className="font-ui text-base font-bold text-[#FFFCF7] mb-1">
          Share your outcome
        </h3>
        <p className="font-ui text-xs text-[#EAE4DB] max-w-[220px] leading-relaxed">
          Tell us how Hyrevix helped your ATS conversion and campus placements.
        </p>
      </div>

      <Link
        href="/contact"
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFCF7] text-[#17143F] text-xs font-bold hover:bg-[#EEE9E0] transition-all shadow-sm no-underline cursor-pointer"
      >
        <span>Submit feedback</span>
        <ArrowRight className="w-3.5 h-3.5 text-[#17143F]" />
      </Link>
    </div>
  );
}
