"use client";

import React from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { LearningHubNav } from "@/src/components/learning/LearningHubNav";
import { FreeSkillsWorkspace } from "@/src/components/learning/FreeSkillsWorkspace";

export default function FreeSkillsLibraryPage() {
  return (
    <HirevixAppShell>
      <div className="space-y-6 pb-12">
        <LearningHubNav activeTab="skills" />
        <FreeSkillsWorkspace />
      </div>
    </HirevixAppShell>
  );
}
