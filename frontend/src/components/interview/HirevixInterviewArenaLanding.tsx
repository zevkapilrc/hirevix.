"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import InterviewArenaShell from "@/src/components/workspace/InterviewArena/InterviewArenaShell";

export default function HirevixInterviewArenaLanding() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] font-sans flex flex-col selection:bg-[#5F4A8B] selection:text-white">
      <MarketingNavbar />
      <main className="flex-1">
        <InterviewArenaShell />
      </main>
      <HirevixFooter />
    </div>
  );
}
