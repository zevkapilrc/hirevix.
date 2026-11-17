"use client";

import React, { Suspense } from "react";
import { CareerWorkspaceHub } from "@/src/components/career/CareerWorkspaceHub";

export default function CareerSkillGapPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#6B6585]">Loading Skill Gap Intelligence...</div>}>
      <CareerWorkspaceHub initialTab="skill-gap" />
    </Suspense>
  );
}
