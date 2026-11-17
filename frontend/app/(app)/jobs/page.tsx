"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { FindJobsWorkspace } from "@/src/components/jobs/FindJobsWorkspace";
import { SavedJobsWorkspace } from "@/src/components/jobs/SavedJobsWorkspace";
import { MyApplicationsWorkspace } from "@/src/components/jobs/MyApplicationsWorkspace";
import { ApplicationTrackerWorkspace } from "@/src/components/jobs/ApplicationTrackerWorkspace";

function JobsRouterContent() {
  const searchParams = useSearchParams();
  const tab = searchParams?.get("tab");

  if (tab === "saved") {
    return <SavedJobsWorkspace />;
  }

  if (tab === "applications") {
    return <MyApplicationsWorkspace />;
  }

  if (tab === "tracker") {
    return <ApplicationTrackerWorkspace />;
  }

  return <FindJobsWorkspace />;
}

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Jobs Ecosystem...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Explore high-match job opportunities calibrated to your verified technical skills.",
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
