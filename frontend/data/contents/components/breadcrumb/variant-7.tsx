import React from "react";

export default function Breadcrumb7() {
  return (
    <nav className="flex items-center gap-2 font-mono text-xs text-white/50" aria-label="Breadcrumb">
      <span className="text-[#8A1F38] font-bold">HIREVIX</span>
      <span className="text-white/20">/</span>
      <span className="hover:text-white transition-colors cursor-pointer">PIPELINE</span>
      <span className="text-white/20">/</span>
      <span className="text-white font-semibold border-b border-[#8A1F38] pb-0.5">
        ATS-ENGINE
      </span>
    </nav>
  );
}
