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
        "flex justify-center p-4 border border-[#E6E1EC] bg-[#F7F5F2] rounded-2xl w-full h-80 overflow-hidden relative",
        className
      )}
    >
      <div className="absolute -top-10 -left-10 w-28 h-28 bg-[#E8DFF0] border border-dashed border-[#E8DFF0] rounded-full" />
      <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-[#E8DFF0] border border-dashed border-[#E8DFF0] rounded-full" />
      <div className="absolute -top-28 -right-20 w-36 h-36 bg-[#F5F1F2] border border-dashed border-[#E6E1EC] rounded-full" />
      <div className="absolute -bottom-20 -left-20 w-44 h-36 bg-[#F5F1F2] border border-dashed border-[#E6E1EC] rounded-full" />

      <div className="absolute h-full w-px bg-[#E6E1EC] left-1/2 top-0 transform -translate-x-1/2" />
      <div className="absolute w-full h-px bg-[#E6E1EC] left-0 top-1/2 transform -translate-y-1/2" />

      {/* --- INNER CARD CONTENT --- */}
      <div className="h-full w-full border border-[#E6E1EC] rounded-xl bg-[#FFFFFF] overflow-hidden relative z-10 flex shadow-level-1">
        {children}
      </div>
    </div>
  );
}
