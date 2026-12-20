"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { InterviewToolsWorkspace } from "@/src/components/tools/InterviewToolsWorkspace";

export default function InterviewToolPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <InterviewToolsWorkspace />
      </div>
      <HirevixFooter />
    </div>
  );
}
