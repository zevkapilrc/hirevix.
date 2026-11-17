"use client";

import React, { Suspense } from "react";
import { HirevixSettingsView } from "@/src/components/settings/HirevixSettingsView";

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#6B6585]">
          Loading Settings...
        </div>
      }
    >
      <HirevixSettingsView />
    </Suspense>
  );
}
