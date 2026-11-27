"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { CareerWorkspaceHub, type CareerTab } from "@/src/components/career/CareerWorkspaceHub";
import { CareerCommandStudio } from "@/src/components/career/CareerCommandStudio";

function CareerContent() {
  const searchParams = useSearchParams();
  const currentView = searchParams?.get("view");
  const tabParam = searchParams?.get("tab") as CareerTab | null;

  // Preserve deep-linked focused workspace modes (?view=workspace or ?tab=explorer|roadmap|skill-gap|radar|growth-path)
  if (currentView === "workspace" || tabParam) {
    return <CareerWorkspaceHub initialTab={tabParam || "explorer"} />;
  }

  return (
    <HirevixAppShell
      nextBestActionProps={{
        actionText:
          "Calibrate your target role, test skill-gap simulations, and verify high-leverage career missions.",
        impactLabel: "+12% Readiness",
        ctaText: "Launch Roadmap",
        ctaHref: "/career/roadmap",
        module: "career",
      }}
    >
      <CareerCommandStudio />
    </HirevixAppShell>
  );
}

export default function CareerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Career Command Studio...
        </div>
      }
    >
      <CareerContent />
    </Suspense>
  );
}
