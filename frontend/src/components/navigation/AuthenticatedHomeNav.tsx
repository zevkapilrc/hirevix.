"use client";

import React from "react";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";

export interface AuthenticatedHomeNavProps {
  onOpenSearch?: () => void;
  onOpenCopilot?: () => void;
}

export const AUTH_NAV_LINKS = [
  { label: "Home", href: "/home", matchPrefix: false },
  { label: "Resume Forge", href: "/resume-ai", matchPrefix: true },
  { label: "Templates", href: "/templates", matchPrefix: true },
  { label: "Jobs", href: "/jobs", matchPrefix: true },
  { label: "Career Radar", href: "/career-radar", matchPrefix: true },
  { label: "Interview Arena", href: "/interview", matchPrefix: true },
  { label: "Pricing", href: "/pricing", matchPrefix: true },
];

export default function AuthenticatedHomeNav(_props: AuthenticatedHomeNavProps) {
  return <GlobalNavbar />;
}
