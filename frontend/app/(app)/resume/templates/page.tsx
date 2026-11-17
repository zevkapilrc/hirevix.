"use client";

import React, { Suspense } from "react";
import ResumeTemplatesGalleryPage from "@/app/(marketing)/templates/resume/page";

export default function ResumeTemplatesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">Loading ATS Resume Templates...</div>}>
      <ResumeTemplatesGalleryPage />
    </Suspense>
  );
}
