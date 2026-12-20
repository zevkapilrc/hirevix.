"use client";

import React from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { UserProfileWorkspace } from "@/src/components/account/UserProfileWorkspace";

export default function ProfilePage() {
  return (
    <HirevixAppShell>
      <UserProfileWorkspace />
    </HirevixAppShell>
  );
}
