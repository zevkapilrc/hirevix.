"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { WorkspaceSidebar } from "./WorkspaceSidebar";
import { AIAssistantDock } from "./AIAssistantDock";
import { Search, Bell, Command, ChevronRight, User } from "lucide-react";

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  // Simple hotkeys handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const cmdPressed = isMac ? e.metaKey : e.ctrlKey;

      if (cmdPressed) {
        switch (e.key.toLowerCase()) {
          case "h":
            e.preventDefault();
            router.push("/dashboard");
            break;
          case "r":
            e.preventDefault();
            router.push("/resume-ai");
            break;
          case "d":
            e.preventDefault();
            router.push("/skill-dna");
            break;
          case "c":
            e.preventDefault();
            router.push("/job-match");
            break;
          case "p":
            e.preventDefault();
            router.push("/career-path");
            break;
          case "l":
            e.preventDefault();
            router.push("/learning-roadmap");
            break;
          case "i":
            e.preventDefault();
            router.push("/interview");
            break;
          case "a":
            e.preventDefault();
            router.push("/analytics");
            break;
          case "s":
            e.preventDefault();
            router.push("/settings");
            break;
          case "k":
            e.preventDefault();
            setSearchOpen(prev => !prev);
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  // Compute breadcrumbs from pathname
  const pathParts = pathname.split("/").filter(Boolean);
  const breadcrumbs = pathParts.map((part, index) => {
    const href = "/" + pathParts.slice(0, index + 1).join("/");
    // clean display labels
    let label = part;
    if (part === "dashboard") label = "Home";
    else if (part === "resume-ai") label = "Resume Intelligence";
    else if (part === "skill-dna") label = "Skill DNA";
    else if (part === "job-match") label = "Company Readiness";
    else if (part === "career-path") label = "Career Paths";
    else if (part === "learning-roadmap") label = "Learning Roadmap";
    else if (part === "interview") label = "Interview Arena";
    else if (part === "analytics") label = "Analytics";
    else if (part === "settings") label = "Settings";

    return { label, href };
  });

  return (
    <div className="flex h-screen bg-surface-0 overflow-hidden text-text-primary">
      {/* Sidebar */}
      <WorkspaceSidebar />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Header */}
        <header className="h-16 px-6 bg-[var(--color-black-elevated)] border-b border-white/[0.04] flex items-center justify-between z-30 shrink-0">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-xs text-text-muted">
            <span className="font-mono text-[10px] text-text-faint uppercase">workspace</span>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.href}>
                <ChevronRight size={10} className="text-text-faint" />
                <span
                  className={`font-semibold capitalize tracking-wide transition-colors ${
                    idx === breadcrumbs.length - 1 ? "text-white" : "hover:text-white"
                  }`}
                >
                  {crumb.label}
                </span>
              </React.Fragment>
            ))}
          </div>

          {/* Quick Controls */}
          <div className="flex items-center gap-4">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/[0.05] text-[11px] text-text-muted hover:text-white hover:bg-white/[0.04] transition-all cursor-pointer font-medium"
            >
              <Search size={12} />
              <span>Search workspace...</span>
              <kbd className="text-[9px] font-mono font-bold text-text-faint bg-white/[0.04] border border-white/[0.05] px-1 py-0.5 rounded leading-none">
                ⌘K
              </kbd>
            </button>

            {/* Notifications */}
            <button className="relative w-8 h-8 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center text-text-muted hover:text-white transition-colors cursor-pointer border-none">
              <Bell size={13} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-burgundy-light" />
            </button>
          </div>
        </header>

        {/* Content Container (leaves padding at bottom for dock) */}
        <main className="flex-1 overflow-y-auto pb-[92px] bg-[#050507] relative z-10">
          <div className="w-full h-full">
            {children}
          </div>
        </main>

        {/* AI Dock */}
        <AIAssistantDock />
      </div>

      {/* Command Palette / Search Overlay Modal Mock */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-start justify-center pt-[15vh]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#0C0C12] border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden animate-fade-in"
          >
            <div className="p-4 border-b border-white/[0.05] flex items-center gap-3">
              <Search className="text-text-muted" size={16} />
              <input
                autoFocus
                type="text"
                placeholder="Type a command or search modules..."
                className="flex-1 bg-transparent text-sm text-white outline-none border-none placeholder:text-text-faint"
              />
              <Command size={14} className="text-text-faint" />
            </div>
            <div className="p-2 max-h-[300px] overflow-y-auto">
              <div className="text-[10px] uppercase font-mono tracking-widest text-text-faint p-2">
                Navigation Commands
              </div>
              {[
                { label: "Go to Overview", shortcut: "⌘H", action: "/dashboard" },
                { label: "Go to Resume Intelligence", shortcut: "⌘R", action: "/resume-ai" },
                { label: "Go to Skill DNA", shortcut: "⌘D", action: "/skill-dna" },
                { label: "Go to Company Readiness", shortcut: "⌘C", action: "/job-match" },
              ].map((cmd) => (
                <button
                  key={cmd.label}
                  onClick={() => {
                    router.push(cmd.action);
                    setSearchOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/[0.03] text-left text-xs font-semibold text-text-secondary hover:text-white transition-all cursor-pointer border-none bg-transparent"
                >
                  <span>{cmd.label}</span>
                  <span className="font-mono text-[9px] text-text-faint bg-white/[0.03] px-1.5 py-0.5 rounded">
                    {cmd.shortcut}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
