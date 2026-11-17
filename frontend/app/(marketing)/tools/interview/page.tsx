"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { InterviewToolsWorkspace } from "@/src/components/tools/InterviewToolsWorkspace";

export default function InterviewToolPage() {
  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <InterviewToolsWorkspace />
      </div>
      <HirevixFooter />
    </div>
  );
}
