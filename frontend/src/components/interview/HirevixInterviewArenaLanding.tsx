"use client";

import React from "react";
import Navbar from "@/src/components/layout/Navbar";
import Footer12 from "@/src/components/ui/footer-12";
import InterviewArenaShell from "@/src/components/workspace/InterviewArena/InterviewArenaShell";

export default function HirevixInterviewArenaLanding() {
  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#120D2B] font-sans selection:bg-[#6941F5] selection:text-white">
      <Navbar />
      <main>
        <InterviewArenaShell />
      </main>
      <Footer12 />
    </div>
  );
}
