"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExecutiveCartTieLogo, HirevixWordmark } from "@/src/components/shared/HirevixLogo";
import { ProfileMenu } from "./ProfileMenu";
import { ADMIN_NAV_ITEMS } from "../navigationConfig";

export function AdminNavbar() {
  const pathname = usePathname() || "";

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] text-[#28252D] border-b border-[#E6E1EC] transition-all">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 h-16 relative flex items-center justify-between gap-4">
        {/* Left corner: Logo and wordmark */}
        <div className="flex items-center gap-3 shrink-0 z-10">
          <Link href="/admin" className="inline-flex items-center gap-2.5 no-underline group">
            <div className="w-8 h-8 rounded-[9px] bg-[#5F4A8B] border border-[#5F4A8B] shadow-xs flex items-center justify-center shrink-0 group-hover:bg-[#49376F] transition-colors">
              <ExecutiveCartTieLogo color="#FFFFFF" className="w-5 h-5 shrink-0" />
            </div>
            <HirevixWordmark className="h-[22px] w-auto text-[#28252D]" isDark={false} />
          </Link>
          <span className="type-tech-label text-[10px] font-mono font-normal uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]">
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
                className={`type-nav group px-3 py-1.5 rounded-[8px] text-xs font-medium tracking-tight transition-all duration-150 inline-flex items-center gap-2 no-underline border select-none ${
                  isActive
                    ? "text-white bg-[#5F4A8B] border-[#5F4A8B] shadow-xs"
                    : "text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] border-transparent hover:border-[#E6E1EC]"
                }`}
              >
                {Icon && (
                  <span
                    className={`w-5 h-5 rounded-[5px] flex items-center justify-center shrink-0 border transition-all ${
                      isActive
                        ? "bg-white/20 text-white border-white/25"
                        : "bg-[#E8DFF0] text-[#5F4A8B] group-hover:bg-[#E8DFF0] border-[#E6E1EC]"
                    }`}
                  >
                    <Icon size={12} strokeWidth={isActive ? 2.2 : 1.9} />
                  </span>
                )}
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] shrink-0" />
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
