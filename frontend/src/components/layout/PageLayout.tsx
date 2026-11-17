"use client";

import React from "react";
import GlobalNavbar from "./GlobalNavbar";
import GlobalFooter from "./GlobalFooter";

export interface PageLayoutProps {
  children: React.ReactNode;
  showPreFooter?: boolean;
  className?: string;
  mainClassName?: string;
}

export default function PageLayout({
  children,
  showPreFooter = true,
  className = "",
  mainClassName = "",
}: PageLayoutProps) {
  return (
    <div
      className={`min-h-screen flex flex-col bg-[#FFFFFF] text-[#120D2B] font-ui selection:bg-navy-50 selection:text-[#6941F5] antialiased ${className}`}
    >
      {/* ── 01. Canonical Executive Global Navbar ── */}
      <GlobalNavbar />

      {/* ── 02. Page Content Shell ── */}
      <main id="main-content" className={`flex-1 w-full ${mainClassName}`}>
        {children}
      </main>

      {/* ── 03. Canonical Corporate Global Footer ── */}
      <GlobalFooter showPreFooter={showPreFooter} />
    </div>
  );
}
