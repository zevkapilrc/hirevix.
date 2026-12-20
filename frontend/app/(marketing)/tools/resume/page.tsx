"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { ResumeToolsWorkspace } from "@/src/components/tools/ResumeToolsWorkspace";

export default function ResumeToolsPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <ResumeToolsWorkspace />
      </div>
      <HirevixFooter />
    </div>
  );
}
