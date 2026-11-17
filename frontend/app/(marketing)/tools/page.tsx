"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { AllToolsWorkspace } from "@/src/components/tools/AllToolsWorkspace";

export default function ToolsHubPage() {
  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <AllToolsWorkspace />
      </div>
      <HirevixFooter />
    </div>
  );
}
