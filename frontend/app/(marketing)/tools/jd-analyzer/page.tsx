"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { JDAnalyzerWorkspace } from "@/src/components/tools/JDAnalyzerWorkspace";

export default function JdAnalyzerToolPage() {
  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <JDAnalyzerWorkspace />
      </div>
      <HirevixFooter />
    </div>
  );
}
