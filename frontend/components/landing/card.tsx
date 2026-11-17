import { cn } from "@/lib/utils";
import React from "react";

export default function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex justify-center p-4 border border-neutral-800 bg-neutral-900/80 rounded-3xl w-full h-80 overflow-hidden relative",
        className
      )}
    >
      <div className="absolute -top-10 -left-10 w-28 h-28 bg-[#102844]/10 border border-dashed border-[#8A1F38]/30 rounded-full" />
      <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-[#102844]/10 border border-dashed border-[#8A1F38]/30 rounded-full" />
      <div className="absolute -top-28 -right-20 w-36 h-36 bg-white/5 border border-dashed border-white/10 rounded-full" />
      <div className="absolute -bottom-20 -left-20 w-44 h-36 bg-white/5 border border-dashed border-white/10 rounded-full" />

      <div className="absolute h-full w-px bg-white/10 left-1/2 top-0 transform -translate-x-1/2" />
      <div className="absolute w-full h-px bg-white/10 left-0 top-1/2 transform -translate-y-1/2" />

      {/* --- INNER CARD CONTENT --- */}
      <div className="h-full w-full border border-white/10 rounded-xl bg-[#0D0709] overflow-hidden relative z-10 flex">
        {children}
      </div>
    </div>
  );
}
