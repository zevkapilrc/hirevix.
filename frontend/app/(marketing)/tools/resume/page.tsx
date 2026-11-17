"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { ResumeToolsWorkspace } from "@/src/components/tools/ResumeToolsWorkspace";

export default function ResumeToolsPage() {
  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <ResumeToolsWorkspace />
      </div>
      <HirevixFooter />
    </div>
  );
}
