"use client";

import React, { Suspense } from "react";
import { CareerWorkspaceHub } from "@/src/components/career/CareerWorkspaceHub";

export default function CareerRoadmapPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">Loading Career Roadmap...</div>}>
      <CareerWorkspaceHub initialTab="roadmap" />
    </Suspense>
  );
}

