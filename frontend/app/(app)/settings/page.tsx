"use client";

import React, { Suspense } from "react";
import { HirevixSettingsView } from "@/src/components/settings/HirevixSettingsView";

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#7E778B]">
          Loading Settings...
        </div>
      }
    >
      <HirevixSettingsView />
    </Suspense>
  );
}
