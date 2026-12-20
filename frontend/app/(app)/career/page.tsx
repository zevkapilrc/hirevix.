"use client";

import React from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { CareerPlatformShell } from "@/src/components/career/CareerPlatformShell";
import { ProgressiveProfileBanner } from "@/src/components/profile/ProgressiveProfileBanner";

export default function CareerPage() {
  return (
    <HirevixAppShell
      nextBestActionProps={{
        actionText:
          "Calibrate your target role, test skill-gap simulations, and verify high-leverage career missions.",
        impactLabel: "+12% Readiness",
        ctaText: "Launch Roadmap",
        ctaHref: "/career?tab=roadmap",
        module: "career",
      }}
    >
      <CareerPlatformShell
        profileBanner={
          <ProgressiveProfileBanner
            featureName="Career Intelligence"
            reason="Set your target role, experience track, and core skills to generate accurate career trajectories and gap analyses."
            requiredFields={["primary_career_goal", "experience_level", "skills"]}
          />
        }
      />
    </HirevixAppShell>
  );
}
