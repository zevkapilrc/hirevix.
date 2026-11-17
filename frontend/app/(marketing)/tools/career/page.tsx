"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { CareerToolsWorkspace, CareerToolTab } from "@/src/components/tools/CareerToolsWorkspace";

function CareerToolsRouter() {
  const searchParams = useSearchParams();
  const rawTab = searchParams?.get("tab");
  const initialTab: CareerToolTab = rawTab === "skill-gap" ? "skill-gap" : "trajectory";

  return <CareerToolsWorkspace initialTab={initialTab} />;
}

export default function CareerToolsPage() {
  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center font-mono text-xs text-[#51607A]">
              Loading Career Planning Tools...
            </div>
          }
        >
          <CareerToolsRouter />
        </Suspense>
      </div>
      <HirevixFooter />
    </div>
  );
}
