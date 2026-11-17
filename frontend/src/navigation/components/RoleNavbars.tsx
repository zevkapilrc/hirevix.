"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExecutiveCartTieLogo, HirevixWordmark } from "@/src/components/shared/HirevixLogo";
import { ProfileMenu } from "./ProfileMenu";
import { ORGANIZATION_NAV_ITEMS, ADMIN_NAV_ITEMS } from "../navigationConfig";

export function OrganizationNavbar() {
  const pathname = usePathname() || "";

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFCF7]/95 backdrop-blur-md border-b border-[#E7E3F5] transition-all">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 h-16 relative flex items-center justify-between gap-4">
        {/* Left corner: Logo and wordmark */}
        <div className="flex items-center gap-3 shrink-0 z-10">
          <Link href="/organizations" className="inline-flex items-center gap-2.5 no-underline group">
            <div className="w-8 h-8 rounded-[9px] bg-[#6941F5] border border-[#0B1D33] shadow-xs flex items-center justify-center shrink-0 group-hover:bg-[#0B1D33] transition-colors">
              <ExecutiveCartTieLogo color="#FFFFFF" className="w-5 h-5 shrink-0" />
            </div>
            <HirevixWordmark className="h-[22px] w-auto text-[#1B1535]" isDark={false} />
          </Link>
          <span className="hidden sm:inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FAF8FF] text-[#6B6585] border border-[#E7E3F5]/40">
            Organization Portal
          </span>
        </div>

        {/* Center: Organization Navigation tabs */}
        <nav className="hidden md:flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2 z-0" aria-label="Organization Navigation">
          {ORGANIZATION_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/organizations" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group px-3 py-1.5 rounded-[8px] text-xs font-semibold tracking-tight transition-all duration-150 inline-flex items-center gap-2 no-underline border select-none ${
                  isActive
                    ? "text-[#FFFCF7] font-bold bg-[#6941F5] border-[#0B1D33] shadow-xs"
                    : "text-[#6B6585] hover:text-[#1B1535] hover:bg-[#EEE9E0] border-transparent hover:border-[#E7E3F5]"
                }`}
              >
                {Icon && (
                  <span
                    className={`w-5 h-5 rounded-[5px] flex items-center justify-center shrink-0 border transition-all ${
                      isActive
                        ? "bg-white/20 text-[#FFFCF7] border-white/25 shadow-inner"
                        : "bg-[#EEE9E0] text-[#6B6585] group-hover:bg-[#FFFCF7] group-hover:text-[#6941F5] border-[#E7E3F5]"
                    }`}
                  >
                    <Icon size={12} strokeWidth={isActive ? 2.2 : 1.9} />
                  </span>
                )}
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0 animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right corner: Profile menu */}
        <div className="flex items-center gap-3 shrink-0 ml-auto z-10">
          <ProfileMenu userRole="organization" />
        </div>
      </div>
    </header>
  );
}

export function AdminNavbar() {
  const pathname = usePathname() || "";

  return (
    <header className="sticky top-0 z-40 w-full bg-[#1B1535] text-[#FFFCF7] border-b border-[#6941F5] transition-all">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 h-16 relative flex items-center justify-between gap-4">
        {/* Left corner: Logo and wordmark */}
        <div className="flex items-center gap-3 shrink-0 z-10">
          <Link href="/admin" className="inline-flex items-center gap-2.5 no-underline group">
            <div className="w-8 h-8 rounded-[9px] bg-[#6941F5] border border-[#0B1D33] shadow-xs flex items-center justify-center shrink-0 group-hover:bg-[#0B1D33] transition-colors">
              <ExecutiveCartTieLogo color="#FFFFFF" className="w-5 h-5 shrink-0" />
            </div>
            <HirevixWordmark className="h-[22px] w-auto text-white" isDark={true} />
          </Link>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#6941F5] text-[#B39A72] border border-[#B39A72]/40">
            Admin Console
          </span>
        </div>

        {/* Center: Admin Navigation tabs */}
        <nav className="hidden md:flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2 z-0" aria-label="Admin Navigation">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group px-3 py-1.5 rounded-[8px] text-xs font-semibold tracking-tight transition-all duration-150 inline-flex items-center gap-2 no-underline border select-none ${
                  isActive
                    ? "text-[#FFFCF7] font-bold bg-[#1B1535] border-[#B39A72]/30 shadow-xs"
                    : "text-[#E5DED3] hover:text-white hover:bg-[#6941F5] border-transparent hover:border-[#1B1535]"
                }`}
              >
                {Icon && (
                  <span
                    className={`w-5 h-5 rounded-[5px] flex items-center justify-center shrink-0 border transition-all ${
                      isActive
                        ? "bg-white/20 text-[#FFFCF7] border-white/25 shadow-inner"
                        : "bg-[#6941F5] text-[#E5DED3] group-hover:bg-[#1B1535] group-hover:text-white border-[#1B1535]"
                    }`}
                  >
                    <Icon size={12} strokeWidth={isActive ? 2.2 : 1.9} />
                  </span>
                )}
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0 animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right corner: Profile menu */}
        <div className="flex items-center gap-3 shrink-0 ml-auto z-10">
          <ProfileMenu userRole="admin" />
        </div>
      </div>
    </header>
  );
}
