"use client";

import React from "react";
import { ExecutiveCartTieLogo } from "@/src/components/shared/HirevixLogo";
import { useNavigationContext } from "@/src/navigation/useNavigationContext";
import { MarketingNavbar } from "@/src/navigation/components/MarketingNavbar";
import { PUBLIC_NAVIGATION_ITEMS } from "@/src/navigation/config/navigation";
import { ProductNavbar } from "@/src/navigation/components/ProductNavbar";
import { ContextNavbar } from "@/src/navigation/components/ContextNavbar";
import { AdminNavbar } from "@/src/navigation/components/RoleNavbars";
import CareerIntelligenceBar from "@/src/components/shared/CareerIntelligenceBar";

/* ── Backward Compatibility Exports ── */
export interface GlobalNavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownId?: string;
  badge?: string;
}

export const GLOBAL_NAV_LINKS: GlobalNavLink[] = PUBLIC_NAVIGATION_ITEMS.map((item) => ({
  label: item.label,
  href: item.href,
  hasDropdown: false,
}));

export function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export const BrandMark = ExecutiveCartTieLogo;

/* ═══════════════════════════════════════════════════════════════
   Hirevix. CONTEXT-AWARE INTELLIGENT NAVIGATION SYSTEM
   Mode A: Marketing / Public Navbar (Home, Pricing, About, etc.)
   Mode B: Product / Career Navbar (Resume, Career, Learning, Jobs, Interview, Tools)
   + Page-level Contextual Secondary Navigation
   + Role-aware Navigation (Organization, Admin)
   ═══════════════════════════════════════════════════════════════ */

export default function GlobalNavbar() {
  const { mode, userRole } = useNavigationContext();

  if (mode === "admin") {
    return <AdminNavbar />;
  }

  return <MarketingNavbar userRole={userRole} />;
}

export { MarketingNavbar, ProductNavbar, ContextNavbar, AdminNavbar };
