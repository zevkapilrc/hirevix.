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
      className="w-full bg-[#FFFFFF]/95  border-b border-[#E6E1EC] py-1.5 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-x-auto no-scrollbar transition-all"
      aria-label={`${config.title || "Page"} Sub-navigation`}
    >
      <div className="w-full max-w-[1720px] mx-auto flex items-center justify-between gap-4">
        {/* Title or Category Indicator */}
        {config.title && (
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
            <span className="type-tech-label text-[11px] font-mono font-normal uppercase tracking-wider text-[#7E778B]">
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
                className={`type-nav group px-2.5 py-1 rounded-[7px] text-xs font-medium tracking-tight transition-all duration-150 inline-flex items-center gap-1.5 shrink-0 no-underline border select-none ${
                  isActive
                    ? "text-white bg-[#5F4A8B] border-[#5F4A8B] shadow-xs"
                    : "text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] border-transparent hover:border-[#E6E1EC]"
                }`}
              >
                {Icon && (
                  <span
                    className={`w-4 h-4 rounded-[4px] flex items-center justify-center shrink-0 border transition-all ${
                      isActive
                        ? "bg-white/20 text-white border-white/25 shadow-inner"
                        : "bg-[#F7F5F2] text-[#7E778B] group-hover:bg-[#FFFFFF] group-hover:text-[#5F4A8B] border-[#E6E1EC]"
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
                        : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]/50"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <span
                    className="w-1 h-1 rounded-full bg-[#FFFFFF] shrink-0 animate-pulse"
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
