"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Check, Cloud, Loader2 } from "lucide-react";
import { ScoreRing } from "@/src/components/ui/ScoreRing";
import { cn } from "@/lib/utils";

export interface WorkspacePageProps {
  backHref?: string;
  backLabel?: string;
  documentTitle: string;
  onTitleChange?: (newTitle: string) => void;
  autosaveStatus?: "saving" | "saved" | "idle" | "error";
  score?: number;
  scoreLabel?: string;
  toolbarActions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function WorkspacePage({
  backHref = "/dashboard",
  backLabel = "Back",
  documentTitle,
  onTitleChange,
  autosaveStatus = "saved",
  score,
  scoreLabel = "ATS Match",
  toolbarActions,
  children,
  className = "",
}: WorkspacePageProps) {
  return (
    <div className={cn("min-h-screen flex flex-col bg-[#F6F4FC] dark:bg-ink-950 text-ink-950 dark:text-white select-none", className)}>
      {/* ── Minimal Focus Bar ── */}
      <header className="h-14 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-40 shrink-0">
        {/* Left: Back & Title */}
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={backHref}
            className="p-1.5 rounded-lg text-ink-500 hover:text-ink-950 dark:hover:text-white hover:bg-lavender-100 dark:hover:bg-ink-900 transition-colors flex items-center gap-1.5 text-xs font-semibold no-underline shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{backLabel}</span>
          </Link>

          <div className="h-4 w-px bg-border-light dark:bg-border-dark shrink-0" />

          {/* Document Title */}
          <div className="min-w-0">
            {onTitleChange ? (
              <input
                type="text"
                value={documentTitle}
                onChange={(e) => onTitleChange(e.target.value)}
                className="font-bold text-sm text-ink-950 dark:text-white bg-transparent border-b border-transparent hover:border-border-light focus:border-violet-500 focus:outline-none px-1 py-0.5 rounded truncate max-w-[200px] sm:max-w-xs"
              />
            ) : (
              <span className="font-bold text-sm text-ink-950 dark:text-white truncate block max-w-[200px] sm:max-w-xs">
                {documentTitle}
              </span>
            )}
          </div>

          {/* Autosave Indicator */}
          <div className="hidden md:flex items-center gap-1 text-[11px] text-ink-400 font-mono shrink-0 ml-1">
            {autosaveStatus === "saving" ? (
              <>
                <Loader2 className="w-3 h-3 text-violet-600 animate-spin" />
                <span>Saving...</span>
              </>
            ) : autosaveStatus === "saved" ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" />
                <span>Saved</span>
              </>
            ) : null}
          </div>
        </div>

        {/* Right: Score & Toolbar */}
        <div className="flex items-center gap-3 shrink-0">
          {typeof score === "number" && (
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-lavender-50 dark:bg-ink-900 border border-border-light dark:border-border-dark">
              <ScoreRing score={score} size="sm" showBandLabel={false} />
              <div className="text-[11px] font-bold text-ink-950 dark:text-white">
                <span className="font-mono">{score}</span>
                <span className="text-[10px] text-ink-500 font-normal ml-1 hidden sm:inline">
                  {scoreLabel}
                </span>
              </div>
            </div>
          )}

          {toolbarActions}
        </div>
      </header>

      {/* ── Full Height Workspace Canvas ── */}
      <main className="flex-1 w-full overflow-hidden flex flex-col">
        {children}
      </main>
    </div>
  );
}

export default WorkspacePage;

