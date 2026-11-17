"use client";

import React from "react";
import { Navigation1 } from "@/src/components/blocks/navigation-1";

export default function TestNavigation1Page() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white">
      {/* React Bits Pro Navigation 1 Block */}
      <Navigation1 />

      <main className="max-w-5xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#6941F5]">
          <span>React Bits Pro Block</span>
          <span>•</span>
          <span>Navigation 1</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Classic Top Nav with Dropdown Menus & Mobile Overlay
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base leading-relaxed">
          The Navigation 1 block from React Bits Pro is integrated into the project with Framer Motion animated dropdowns, notification triggers, and mobile overlay drawer.
        </p>
      </main>
    </div>
  );
}
