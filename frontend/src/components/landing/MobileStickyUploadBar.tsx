"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { UploadCloud, Sparkles } from "lucide-react";

export default function MobileStickyUploadBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 450) {
        setShow(true);
      } else {
        setShow(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-[#FFFFFF]/95  border-t border-[#E6E1EC] shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#28252D] font-mono">
            <Sparkles size={12} className="text-[#F59E0B]" />
            <span>Instant ATS Check</span>
          </div>
          <div className="text-[11px] text-[#7E778B] truncate">
            No signup needed &bull; Free
          </div>
        </div>

        <Link
          href="/resume-ai"
          className="shrink-0 px-4 py-2.5 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold shadow-md hover:bg-[#49376F] active:bg-[#28252D] transition-all flex items-center gap-1.5 no-underline"
        >
          <UploadCloud size={15} />
          <span>Upload Resume</span>
        </Link>
      </div>
    </div>
  );
}
