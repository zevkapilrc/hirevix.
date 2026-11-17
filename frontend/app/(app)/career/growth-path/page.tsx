"use client";

import React, { Suspense } from "react";
import { CareerWorkspaceHub } from "@/src/components/career/CareerWorkspaceHub";

export default function CareerGrowthPathPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#6B6585]">Loading Growth Path...</div>}>
      <CareerWorkspaceHub initialTab="growth-path" />
    </Suspense>
  );
}
