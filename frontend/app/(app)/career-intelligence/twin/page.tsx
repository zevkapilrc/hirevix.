"use client";

import React, { Suspense } from "react";
import CareerTwinWorkspace from "@/src/components/career/CareerTwinWorkspace";

export default function CareerTwinPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[500px] bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Career Digital Twin...
        </div>
      }
    >
      <CareerTwinWorkspace />
    </Suspense>
  );
}
