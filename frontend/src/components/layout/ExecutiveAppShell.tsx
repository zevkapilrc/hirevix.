"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Compass,
  FileText,
  Target,
  Mic,
  GraduationCap,
  Sparkles,
  Settings,
  Menu,
  X,
  Search,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Briefcase,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import Footer from "@/src/components/layout/Footer";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import GlobalCommandPalette from "@/src/components/shared/GlobalCommandPalette";
import HelixAICopilotDrawer from "@/src/components/shared/HelixAICopilotDrawer";
import CareerIntelligenceBar from "@/src/components/shared/CareerIntelligenceBar";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  isAi?: boolean;
  toneClass: string;
  activeClass: string;
}

const PRIMARY_NAVIGATION: NavItem[] = [
  { label: "Home", href: "/home", icon: LayoutDashboard, toneClass: "bg-[#E8DFF0] text-[#5F4A8B]", activeClass: "bg-[#5F4A8B] text-white" },
  { label: "Resume", href: "/resume/my-resumes", icon: FileText, badge: "Studio", toneClass: "bg-[#E8DFF0] text-[#5F4A8B]", activeClass: "bg-[#5F4A8B] text-white" },
  { label: "Templates", href: "/templates", icon: Layers, toneClass: "bg-[#F3EEF8] text-[#5F4A8B]", activeClass: "bg-[#5F4A8B] text-white" },
  { label: "Career", href: "/career", icon: Compass, toneClass: "bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D]", activeClass: "bg-[#28252D] text-white" },
  { label: "Interview", href: "/interview", icon: Mic, toneClass: "bg-[#F3EEF8] text-[#5F4A8B]", activeClass: "bg-[#5F4A8B] text-white" },
  { label: "Jobs", href: "/jobs", icon: Briefcase, toneClass: "bg-[#ECF4EF] text-[#287A55]", activeClass: "bg-[#287A55] text-white" },
  { label: "Learning", href: "/learning", icon: GraduationCap, toneClass: "bg-[#E8DFF0] text-[#5F4A8B]", activeClass: "bg-[#5F4A8B] text-white" },
  { label: "Tools", href: "/tools", icon: Target, toneClass: "bg-[#F3EEF8] text-[#8C693A]", activeClass: "bg-[#5F4A8B] text-white" },
];

const SYSTEM_NAVIGATION: Omit<NavItem, "toneClass" | "activeClass">[] = [
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function ExecutiveAppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const authStoreUser = useAuthStore((s) => s.user);
  const clearAuthStore = useAuthStore((s) => s.clearAuth);
  const authCtx = useFirebaseAuth();
  const user = authCtx?.user || authStoreUser;

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [helixOpen, setHelixOpen] = useState(false);

  const userEmail = user?.email || "candidate@hirevix.ai";
  const displayName = (user as any)?.displayName || userEmail.split("@")[0] || "Candidate";
  const avatarUrl = (user as any)?.photoURL || `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(userEmail)}`;

  const handleSignOut = async () => {
    try { if (authCtx?.signOut) await authCtx.signOut(); } catch {}
    try { if (clearAuthStore) clearAuthStore(); } catch {}
    router.push("/");
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        if (commandOpen) setCommandOpen(false);
        if (helixOpen) setHelixOpen(false);
        if (mobileOpen) setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [commandOpen, helixOpen, mobileOpen]);

  return (
    <div className="min-h-screen bg-[var(--hx-bg)] text-[var(--hx-text)] flex flex-col font-sans selection:bg-[var(--hx-primary-soft)] selection:text-[var(--hx-primary-active)]">
      {/* ── COMMAND PALETTE & HELIX COPILOT DRAWERS ── */}
      <GlobalCommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenHelix={() => setHelixOpen(true)}
      />
      <HelixAICopilotDrawer
        isOpen={helixOpen}
        onClose={() => setHelixOpen(false)}
      />

      {/* ── TOP EXECUTIVE APP HEADER ── */}
      <header className="sticky top-0 z-40 h-[60px] bg-[var(--hx-nav-bg)]  border-b border-[var(--hx-nav-border)] px-4 sm:px-6 flex items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-[10px] text-[var(--hx-text-2)] hover:bg-[var(--hx-bg-alt)] hover:text-[var(--hx-text)] border-none bg-transparent cursor-pointer transition-colors"
            aria-label="Toggle Mobile Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex p-2 rounded-[10px] text-[var(--hx-text-2)] hover:bg-[var(--hx-bg-alt)] hover:text-[var(--hx-text)] border-none bg-transparent cursor-pointer transition-colors"
            title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={18} strokeWidth={1.5} /> : <PanelLeftClose size={18} strokeWidth={1.5} />}
          </button>

          <Link href="/" className="no-underline flex items-center gap-2">
            <HirevixLogo size="sm" showText={true} showBadge={false} href="/" isDark={false} />
          </Link>
        </div>

        {/* Center Search / Command Palette Trigger */}
        <div className="flex-1 max-w-md hidden md:block">
          <button
            onClick={() => setCommandOpen(true)}
            className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-[8px] bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs text-[#575163] cursor-pointer transition-all"
          >
            <div className="flex items-center gap-2">
              <Search size={14} className="text-[#5F4A8B]" strokeWidth={1.6} />
              <span>Search intelligence, resumes, radar, or commands...</span>
            </div>
            <kbd className="px-1.5 py-0.5 rounded-[5px] bg-white border border-[#E6E1EC] font-mono text-[10px] text-[#7E778B]">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-2.5">
          {/* Quick Mobile Search */}
          <button
            onClick={() => setCommandOpen(true)}
            className="md:hidden p-2 rounded-[8px] text-[#575163] hover:bg-[#F7F5F2] border-none bg-transparent cursor-pointer"
          >
            <Search size={18} strokeWidth={1.6} />
          </button>

          {/* Profile Badge */}
          <div className="flex items-center gap-2 pl-2 border-l border-[#E6E1EC]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={avatarUrl} alt="" className="w-8 h-8 rounded-full object-cover bg-[#E8DFF0] border border-[#E6E1EC]" />
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-semibold text-[#28252D] max-w-[110px] truncate leading-none">
                {displayName}
              </span>
              <span className="text-[10px] text-[#5F4A8B] font-mono font-semibold mt-0.5">
                CAREER OS
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ── MAIN WORKSPACE BODY ── */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* ── DESKTOP EXECUTIVE SIDEBAR (250px) ── */}
        <aside
          className={`hidden lg:flex flex-col justify-between bg-[var(--hx-bg-alt)] border-r border-[var(--hx-border)] transition-all duration-200 ${
            sidebarCollapsed ? "w-[68px]" : "w-[250px]"
          } shrink-0 p-3`}
        >
          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-140px)] pr-1">
            {/* Main Navigation */}
            <div className="space-y-1">
              {!sidebarCollapsed && (
                <div className="px-2.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--hx-text-muted)] mb-1">
                  Core Platform
                </div>
              )}
              {PRIMARY_NAVIGATION.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-[10px] text-xs font-medium no-underline transition-all ${
                      isActive
                        ? "bg-[var(--hx-primary-soft)] border border-[var(--hx-primary-border)] text-[var(--hx-primary)] font-semibold shadow-xs"
                        : "text-[var(--hx-text-2)] hover:bg-[var(--hx-border-light)] hover:text-[var(--hx-text)]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-[7px] flex items-center justify-center shrink-0 transition-colors ${
                          isActive ? item.activeClass : item.toneClass
                        }`}
                      >
                        <Icon size={13.5} strokeWidth={1.75} />
                      </span>
                      {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                    </div>

                    {!sidebarCollapsed && item.badge && !isActive && (
                      <span className="text-[10px] font-mono font-semibold px-1.5 py-0.2 rounded-full bg-[#F3EEF8] border border-[#CFC7DC] text-[#5F4A8B]">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* System Navigation */}
            <div className="pt-2 border-t border-[var(--hx-border)] space-y-1">
              {SYSTEM_NAVIGATION.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`flex items-center justify-between px-3 py-2 rounded-[10px] text-xs font-medium no-underline transition-all ${
                      isActive
                        ? "bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC] font-semibold shadow-xs"
                        : "text-[#575163] hover:bg-[#E8DFF0] hover:text-[#28252D]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon size={16} strokeWidth={1.5} className="text-[var(--hx-text-muted)]" />
                      {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Sidebar Footer Info */}
          <div className="pt-3 border-t border-[var(--hx-border)]">
            {!sidebarCollapsed ? (
              <div className="flex items-center justify-between px-2">
                <div className="text-[11px] font-mono text-[var(--hx-text-muted)]">
                  <span>Tier: </span>
                  <strong className="text-[var(--hx-warning)]">✦ Elite AI</strong>
                </div>
                <button
                  onClick={handleSignOut}
                  className="p-1 rounded-[6px] text-[var(--hx-text-2)] hover:bg-[var(--hx-error-bg)] hover:text-[var(--hx-error)] border-none bg-transparent cursor-pointer transition-colors"
                  title="Log Out"
                >
                  <LogOut size={15} strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <button
                onClick={handleSignOut}
                className="w-full flex items-center justify-center p-2 rounded-[10px] text-[var(--hx-text-2)] hover:bg-[var(--hx-error-bg)] hover:text-[var(--hx-error)] border-none bg-transparent cursor-pointer transition-colors"
                title="Log Out"
              >
                <LogOut size={16} strokeWidth={1.5} />
              </button>
            )}
          </div>
        </aside>

        {/* ── MAIN CONTENT OUTLET (1440px Max Width) ── */}
        <main className="flex-1 overflow-y-auto min-w-0 bg-[var(--hx-bg)] flex flex-col justify-between">
          <CareerIntelligenceBar />
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 py-6 sm:py-8 flex-1">
            {children}
          </div>
          <Footer />
        </main>
      </div>

      {/* ── MOBILE SLIDE-IN NAVIGATION ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-[#28252D]/30 flex">
          <div className="w-[280px] bg-[#FFFFFF] border-r border-[#E6E1EC] h-full p-4 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                <HirevixLogo size="sm" showText={true} showBadge={false} href="/" isDark={false} />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-[8px] text-[#575163] hover:bg-[#F7F5F2] border-none bg-transparent cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-1">
                <div className="px-2 text-[10px] font-mono font-bold uppercase tracking-wider text-[#7E778B]">
                  Navigation
                </div>
                {PRIMARY_NAVIGATION.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.href !== "/home" && pathname.startsWith(item.href));

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-[10px] text-xs font-medium no-underline ${
                        isActive
                          ? "bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-semibold"
                          : "text-[#575163] hover:bg-[#F7F5F2] hover:text-[#28252D]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon size={16} strokeWidth={1.6} className={isActive ? "text-[#5F4A8B]" : "text-[#7E778B]"} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && !isActive && (
                        <span className="text-[10px] font-mono font-semibold px-1.5 py-0.2 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B]">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#E6E1EC] space-y-1">
                {SYSTEM_NAVIGATION.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-[10px] text-xs font-medium no-underline ${
                        isActive
                          ? "bg-[#E8DFF0] text-[#5F4A8B] font-semibold"
                          : "text-[#575163] hover:bg-[#F7F5F2] hover:text-[#28252D]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon size={16} strokeWidth={1.6} className="text-[#7E778B]" />
                        <span>{item.label}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6E1EC]">
              <button
                onClick={handleSignOut}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-[10px] bg-[#FDF0F0] hover:bg-[#F9E1E1] text-[#B74747] text-xs font-semibold border border-[#F2D2D2] cursor-pointer transition-colors"
              >
                <LogOut size={15} strokeWidth={1.5} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
