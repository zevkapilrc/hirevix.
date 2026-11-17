"use client";

import React, { Suspense } from "react";
import { HelixFullPageView } from "@/src/components/helix/HelixFullPageView";

export default function HelixPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#6B6585]">
          Connecting to Helix Copilot...
        </div>
      }
    >
      <HelixFullPageView />
    </Suspense>
  );
}
