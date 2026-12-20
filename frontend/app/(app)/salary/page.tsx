"use client";
import React from "react";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import { SalaryIntelligenceShell } from "@/src/components/workspace/SalaryIntelligence/SalaryIntelligenceShell";

export default function SalaryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#5F4A8B]">
      <GlobalNavbar />
      <main id="main-content" className="flex-1">
        <SalaryIntelligenceShell />
      </main>
      <GlobalFooter />
    </div>
  );
}
