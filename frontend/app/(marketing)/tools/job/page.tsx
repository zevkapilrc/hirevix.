"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { JobToolsWorkspace } from "@/src/components/tools/JobToolsWorkspace";

export default function JobToolCanonicalPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <JobToolsWorkspace />
      </div>
      <HirevixFooter />
    </div>
  );
}
