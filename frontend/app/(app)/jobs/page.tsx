"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { JobsPlatformShell } from "@/src/components/jobs/JobsPlatformShell";

function JobsRouterContent() {
  const searchParams = useSearchParams();
  const tab = searchParams?.get("tab");
  return <JobsPlatformShell initialTab={tab || undefined} showProfileBanner />;
}

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Jobs Ecosystem...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Explore high-match job opportunities calibrated to your verified technical skills.",
          impactLabel: "+10% Alignment",
          ctaText: "Discover Roles",
          ctaHref: "/jobs",
          module: "jobs",
        }}
      >
        <JobsRouterContent />
      </HirevixAppShell>
    </Suspense>
  );
}
