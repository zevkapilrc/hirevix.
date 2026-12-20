"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Download,
  Share2,
  RefreshCw,
  FileText,
  Check,
  Command,
  ArrowLeft,
} from "lucide-react";
import { RoleContext } from "../../data/mockStudioData";

interface StudioTopBarProps {
  fileName?: string;
  version?: string;
  roleContext: RoleContext;
  onSelectRoleContext: (role: RoleContext) => void;
  onReanalyze: () => void;
  onDownload: () => void;
  onShare: () => void;
  onOpenCommandBar: () => void;
}

export function StudioTopBar({
  fileName = "Kapil_Resume.pdf",
  version = "v4",
  roleContext,
  onSelectRoleContext,
  onReanalyze,
  onDownload,
  onShare,
  onOpenCommandBar,
}: StudioTopBarProps) {
  const [isVersionMenuOpen, setIsVersionMenuOpen] = useState(false);
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);

  const roles: RoleContext[] = [
    "General Review",
    "AI Engineer",
    "Data Scientist",
    "Software Engineer",
    "Custom Job",
  ];

  const versions = ["v4", "v3", "v2", "v1"];

  return (
    <header className="h-[60px] bg-[#FFFFFF] border-b border-[#E6E1EC] px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 select-none">
      {/* LEFT: Logo + Title + File + Version */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <Link
          href="/resume"
          className="flex items-center gap-2 group text-[#1C1917] hover:text-[#5F4A8B] transition-colors"
          title="Back to Resume Dashboard"
        >
          <div className="w-7 h-7 rounded-md bg-[#5F4A8B] text-white flex items-center justify-center font-bold text-xs shadow-2xs">
            H
          </div>
          <span className="font-semibold text-xs tracking-tight text-[#1C1917] hidden sm:inline">
            Resume Intelligence
          </span>
        </Link>

        <span className="text-[#E6E1EC] text-sm">/</span>

        <div className="flex items-center gap-1.5 min-w-0">
          <FileText className="w-3.5 h-3.5 text-[#575163] shrink-0" />
          <span className="text-xs font-medium text-[#1C1917] truncate max-w-[150px] sm:max-w-[200px]">
            {fileName}
          </span>
        </div>

        {/* Version dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsVersionMenuOpen(!isVersionMenuOpen)}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold text-[#7E778B] bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-stone-200/60 transition-colors"
          >
            <span>{version}</span>
            <ChevronDown className="w-3 h-3 text-[#575163]" />
          </button>

          {isVersionMenuOpen && (
            <div className="absolute left-0 mt-1 w-32 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] shadow-lg py-1 z-50 animate-in fade-in-50 zoom-in-95">
              {versions.map((v) => (
                <button
                  key={v}
                  onClick={() => {
                    setIsVersionMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs text-[#1C1917] hover:bg-[#FFFFFF] flex items-center justify-between"
                >
                  <span className={v === version ? "font-bold text-[#5F4A8B]" : ""}>{v}</span>
                  {v === version && <Check className="w-3 h-3 text-[#5F4A8B]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CENTER: Context Selector (General Review, AI Engineer...) */}
      <div className="hidden md:flex items-center">
        <div className="relative">
          <button
            onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1C1917] bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-stone-200/50 transition-colors"
          >
            <span className="text-[11px] text-[#575163] font-normal">Context:</span>
            <span>{roleContext}</span>
            <ChevronDown className="w-3 h-3 text-[#575163]" />
          </button>

          {isRoleMenuOpen && (
            <div className="absolute left-1/2 -translate-x-1/2 mt-1 w-48 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] shadow-lg py-1 z-50 animate-in fade-in-50 zoom-in-95">
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    onSelectRoleContext(r);
                    setIsRoleMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs text-[#1C1917] hover:bg-[#FFFFFF] flex items-center justify-between"
                >
                  <span className={r === roleContext ? "font-semibold text-[#5F4A8B]" : ""}>
                    {r}
                  </span>
                  {r === roleContext && <Check className="w-3 h-3 text-[#5F4A8B]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: Actions + Ask Hirevix. (Cmd+K) + Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Command Key hint */}
        <button
          onClick={onOpenCommandBar}
          className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] text-[#7E778B] bg-[#FFFFFF] border border-[#E6E1EC] hover:text-[#1C1917] hover:bg-stone-200/60 transition-colors"
          title="Open Hirevix. Command Bar"
        >
          <Command className="w-3 h-3 text-[#575163]" />
          <span>Ask</span>
          <span className="text-[10px] text-[#575163] bg-[#FFFFFF] px-1 py-0.2 rounded border border-[#E6E1EC]">
            Ctrl+K
          </span>
        </button>

        <button
          onClick={onReanalyze}
          className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#7E778B] hover:text-[#1C1917] hover:bg-[#FFFFFF] transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#575163]" />
          <span>Re-analyze</span>
        </button>

        <button
          onClick={onShare}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#7E778B] hover:text-[#1C1917] hover:bg-[#FFFFFF] transition-colors"
        >
          <Share2 className="w-3.5 h-3.5 text-[#575163]" />
          <span className="hidden sm:inline">Share</span>
        </button>

        <button
          onClick={onDownload}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#5F4A8B] hover:bg-[#392A59] shadow-2xs transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download</span>
        </button>

        {/* User avatar */}
        <div className="w-7 h-7 rounded-full bg-[#1C1917] text-white flex items-center justify-center font-bold text-xs select-none">
          K
        </div>
      </div>
    </header>
  );
}
