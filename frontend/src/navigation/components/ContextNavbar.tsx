"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SecondaryContextNav } from "../types";

interface ContextNavbarProps {
  config: SecondaryContextNav;
}

export function ContextNavbar({ config }: ContextNavbarProps) {
  const pathname = usePathname() || "";

  return (
    <nav
      className="w-full bg-[#FFFCF7]/95 backdrop-blur-md border-b border-[#E7E3F5] py-1.5 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-x-auto no-scrollbar transition-all"
      aria-label={`${config.title || "Page"} Sub-navigation`}
    >
      <div className="w-full max-w-[1720px] mx-auto flex items-center justify-between gap-4">
        {/* Title or Category Indicator */}
        {config.title && (
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5]" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6B6585]">
              {config.title}
            </span>
          </div>
        )}

        {/* Links row */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {config.items.map((item) => {
            const Icon = item.icon;
            const isAnchor = item.href.startsWith("#");
            const isActive = isAnchor
              ? false
              : pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group px-2.5 py-1 rounded-[7px] text-xs tracking-tight transition-all duration-150 inline-flex items-center gap-1.5 shrink-0 no-underline border select-none ${
                  isActive
                    ? "text-white font-semibold bg-[#6941F5] border-[#6941F5] shadow-xs"
                    : "text-[#6B6585] hover:text-[#1B1535] hover:bg-[#EEE9E0] border-transparent hover:border-[#E7E3F5] font-medium"
                }`}
              >
                {Icon && (
                  <span
                    className={`w-4 h-4 rounded-[4px] flex items-center justify-center shrink-0 border transition-all ${
                      isActive
                        ? "bg-white/20 text-white border-white/25 shadow-inner"
                        : "bg-[#EEE9E0] text-[#6B6585] group-hover:bg-[#FFFCF7] group-hover:text-[#6941F5] border-[#E7E3F5]"
                    }`}
                  >
                    <Icon size={11} strokeWidth={isActive ? 2.2 : 1.9} />
                  </span>
                )}
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold border leading-none ${
                      isActive
                        ? "bg-white/20 text-white border-white/30"
                        : "bg-[#FAF8FF] text-[#6B6585] border-[#E7E3F5]/50"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <span
                    className="w-1 h-1 rounded-full bg-white shrink-0 animate-pulse"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
