"use client";

import React, { Suspense } from "react";
import ResumeAnalyzePage from "../analyze/page";

export default function ResumeAnalyzerCanonicalPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#7E778B]">Loading ATS Diagnostic Studio...</div>}>
      <ResumeAnalyzePage />
    </Suspense>
  );
}

