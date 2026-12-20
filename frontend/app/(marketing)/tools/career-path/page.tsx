"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { CareerToolsWorkspace } from "@/src/components/tools/CareerToolsWorkspace";

export default function CareerPathToolPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <CareerToolsWorkspace initialTab="trajectory" />
      </div>
      <HirevixFooter />
    </div>
  );
}
