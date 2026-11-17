"use client";

import React from "react";
import { ExecutiveCartTieLogo } from "@/src/components/shared/HirevixLogo";
import { useNavigationContext } from "@/src/navigation/useNavigationContext";
import { MarketingNavbar } from "@/src/navigation/components/MarketingNavbar";
import { ProductNavbar } from "@/src/navigation/components/ProductNavbar";
import { ContextNavbar } from "@/src/navigation/components/ContextNavbar";
import { OrganizationNavbar, AdminNavbar } from "@/src/navigation/components/RoleNavbars";
import CareerIntelligenceBar from "@/src/components/shared/CareerIntelligenceBar";

/* ── Backward Compatibility Exports ── */
export interface GlobalNavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownId?: string;
  badge?: string;
}

export const GLOBAL_NAV_LINKS: GlobalNavLink[] = [
  { label: "Resume", href: "/resume-ai", hasDropdown: true, dropdownId: "resume" },
  { label: "Templates", href: "/templates", hasDropdown: true, dropdownId: "templates", badge: "30+" },
  { label: "Tools", href: "/tools", hasDropdown: true, dropdownId: "tools" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export const BrandMark = ExecutiveCartTieLogo;

/* ═══════════════════════════════════════════════════════════════
   HIREVIX CONTEXT-AWARE INTELLIGENT NAVIGATION SYSTEM
   Mode A: Marketing / Public Navbar (Home, Pricing, About, etc.)
   Mode B: Product / Career Navbar (Resume, Career, Learning, Jobs, Interview, Tools)
   + Page-level Contextual Secondary Navigation
   + Role-aware Navigation (Organization, Admin)
   ═══════════════════════════════════════════════════════════════ */

export default function GlobalNavbar() {
  const { mode, activeProductArea, contextNav, isAuthenticated, userRole, pathname } = useNavigationContext();

  if (mode === "admin") {
    return <AdminNavbar />;
  }

  if (mode === "organization") {
    return <OrganizationNavbar />;
  }

  // UNIFIED MASTER 8-PILLAR NAVIGATION:
  // Render the canonical 8-pillar navbar across all user-facing product and marketing routes
  return <MarketingNavbar isAuthenticated={isAuthenticated} userRole={userRole} />;
}

export { MarketingNavbar, ProductNavbar, ContextNavbar, OrganizationNavbar, AdminNavbar };
