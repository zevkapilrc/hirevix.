"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { LinkedInSummaryWorkspace } from "@/src/components/tools/LinkedInSummaryWorkspace";

export default function LinkedinSummaryToolPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <LinkedInSummaryWorkspace />
      </div>
      <HirevixFooter />
    </div>
  );
}
