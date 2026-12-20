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
        background: "linear-gradient(195deg, #28252D 0%, #000000 50%, #000000 100%)",
      }}
      className={cn(
        "rounded-[16px] border border-[#000000] p-6 text-white",
        "shadow-[0_8px_24px_rgba(45, 7, 21,0.18)]",
        "flex flex-col items-center text-center justify-between transition-all relative overflow-hidden",
        className
      )}
    >
      <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 text-[#B39A72] flex items-center justify-center mb-3">
        <MessageSquarePlus className="w-5 h-5" />
      </div>

      <div className="mb-4">
        <h3 className="font-ui text-base font-bold text-white mb-1">
          Share your outcome
        </h3>
        <p className="font-ui text-xs text-[#EAE4DB] max-w-[220px] leading-relaxed">
          Tell us how Hirevix. helped your ATS conversion and campus placements.
        </p>
      </div>

      <Link
        href="/contact"
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFFFF] text-[#28252D] text-xs font-bold hover:bg-[#F7F5F2] transition-all shadow-sm no-underline cursor-pointer"
      >
        <span>Submit feedback</span>
        <ArrowRight className="w-3.5 h-3.5 text-[#28252D]" />
      </Link>
    </div>
  );
}
