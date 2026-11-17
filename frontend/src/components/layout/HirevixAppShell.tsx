"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Compass,
  Briefcase,
  Mic,
  GraduationCap,
  Layers,
  Search,
  Bell,
  User,
  Sliders,
  Settings,
  CreditCard,
  Activity,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { HirevixEditorialLogo } from "@/src/components/ui/HirevixEditorialLogo";
import { NextBestActionBar } from "@/src/components/ui/NextBestActionBar";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useNotificationStore } from "@/src/store/useNotificationStore";

export interface HirevixAppShellProps {
  children: React.ReactNode;
  showNextBestAction?: boolean;
  nextBestActionProps?: {
    actionText?: string;
    impactLabel?: string;
    ctaText?: string;
    ctaHref?: string;
    module?: "resume" | "career" | "jobs" | "interview" | "learning";
  };
}

const PRIMARY_TABS = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { id: "resume", label: "Resume Studio", href: "/resume", icon: FileText },
  { id: "career", label: "Career Growth", href: "/career", icon: Compass },
  { id: "jobs", label: "Find Jobs", href: "/jobs", icon: Briefcase },
  { id: "interview", label: "Interview", href: "/interview", icon: Mic },
  { id: "learning", label: "Learning", href: "/learning", icon: GraduationCap },
  { id: "templates", label: "Templates", href: "/templates", icon: Layers },
];

/**
 * Hirevix Authenticated App Shell
 * Top-bar only (no heavy sidebar), primary tabs, notification bell, profile menu,
 * persistent Next Best Action bar, max-width 1280.
 */
export function HirevixAppShell({
  children,
  showNextBestAction = true,
  nextBestActionProps,
}: HirevixAppShellProps) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { user, signOut } = useFirebaseAuth();
  const unreadCount = useNotificationStore((s) => s.unreadCount || 0);

  const [profileOpen, setProfileOpen] = useState(false);
  const [nextActionDismissed, setNextActionDismissed] = useState(false);

  const isTabActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-white text-[#17143F] font-sans flex flex-col selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      
      {/* ── Top Bar (Sticky, 64px, Pure White Background) ── */}
      <header className="sticky top-0 z-40 w-full h-16 bg-white/95 backdrop-blur-md border-b border-[#E9E2FF] select-none">
        <div className="w-full h-full px-4 sm:px-6 lg:px-8 xl:px-12 relative flex items-center justify-between gap-4">
          
          {/* Left corner: Brand Wordmark */}
          <div className="shrink-0 z-10">
            <HirevixEditorialLogo size="sm" href="/" />
          </div>

          {/* Center: Primary Product Tabs placed at the center */}
          <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2 z-0">
            {PRIMARY_TABS.map((tab) => {
              const active = isTabActive(tab.href);
              const IconComp = tab.icon;

              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-sans text-xs font-semibold transition-all no-underline ${
                    active
                      ? "bg-[#6941F5] text-white shadow-xs"
                      : "text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF]"
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right corner: Notification Bell & Avatar kept in right corner */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto shrink-0 z-10">

            {/* Notification Bell */}
            <button
              type="button"
              onClick={() => router.push("/notifications")}
              className="relative p-2 rounded-xl text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#6941F5] ring-2 ring-white" />
              )}
            </button>

            {/* Profile Menu Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                className="w-8 h-8 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-sans text-xs font-bold flex items-center justify-center ring-2 ring-[#E9E2FF] cursor-pointer transition-colors"
                aria-label="Open account menu"
              >
                {user?.displayName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 p-2 rounded-2xl bg-white border border-[#E9E2FF] shadow-md z-50 text-left">
                  <div className="p-2.5 border-b border-[#E9E2FF] mb-1">
                    <div className="font-sans text-xs font-semibold text-[#17143F] truncate">
                      {user?.displayName || user?.email?.split("@")[0] || "Account"}
                    </div>
                    <div className="font-mono text-[10px] text-[#51607A] truncate">
                      {user?.email || "Not signed in"}
                    </div>
                  </div>

                  {[
                    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
                    { label: "Profile", href: "/profile", icon: User },
                    { label: "Preferences", href: "/preferences", icon: Sliders },
                    { label: "Notifications", href: "/notifications", icon: Bell },
                    { label: "Account Settings", href: "/settings", icon: Settings },
                    { label: "Billing & Plans", href: "/billing", icon: CreditCard },
                    { label: "Usage & Quotas", href: "/usage", icon: Activity },
                  ].map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setProfileOpen(false)}
                        className="p-2 rounded-xl text-xs font-medium text-[#17143F] hover:bg-[#FAF8FF] hover:text-[#6941F5] flex items-center justify-between gap-2 no-underline transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <ItemIcon className="w-3.5 h-3.5 text-[#51607A]" />
                          <span>{item.label}</span>
                        </span>
                        {item.href === "/notifications" && unreadCount > 0 && (
                          <span className="px-1.5 py-0.2 rounded-full bg-[#F0ECFF] text-[#6941F5] text-[10px] font-bold">
                            {unreadCount}
                          </span>
                        )}
                      </Link>
                    );
                  })}

                  <div className="my-1 border-t border-[#E9E2FF]" />

                  <button
                    type="button"
                    onClick={async () => {
                      setProfileOpen(false);
                      await signOut?.();
                      router.push("/");
                    }}
                    className="w-full p-2 rounded-xl text-xs font-medium text-[#DC2626] hover:bg-[#FEF2F2] flex items-center gap-2 transition-colors cursor-pointer bg-transparent border-none"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>
      </header>

      {/* ── Persistent Next Best Action Bar (Under Top Bar) ── */}
      {showNextBestAction && !nextActionDismissed && (
        <div className="w-full border-b border-[#EBE5FF] bg-white">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-2">
            <NextBestActionBar
              actionText={nextBestActionProps?.actionText || "Upload your latest resume to compute your 28-point ATS diagnostic score."}
              impactLabel={nextBestActionProps?.impactLabel || "+28 Checks"}
              ctaText={nextBestActionProps?.ctaText || "Analyze resume"}
              ctaHref={nextBestActionProps?.ctaHref || "/resume/analyze"}
              module={nextBestActionProps?.module || "resume"}
              onDismiss={() => setNextActionDismissed(true)}
            />
          </div>
        </div>
      )}

      {/* ── Main Content Container (Widescreen 1720px width) ── */}
      <main className="flex-1 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8">
        {children}
      </main>

      {/* ── Mobile Bottom Navigation Bar (5 Primary Items) ── */}
      <div className="md:hidden fixed bottom-0 inset-x-0 h-16 bg-white/95 backdrop-blur-md border-t border-[#EBE5FF] z-40 flex items-center justify-around px-2">
        {PRIMARY_TABS.slice(0, 5).map((tab) => {
          const active = isTabActive(tab.href);
          const IconComp = tab.icon;

          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex flex-col items-center justify-center p-1 rounded-xl transition-colors no-underline ${
                active ? "text-[#120D2B]" : "text-[#51607A] hover:text-[#120D2B]"
              }`}
            >
              <IconComp className="w-4 h-4" />
              <span className="text-[10px] font-sans font-semibold mt-0.5">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>

    </div>
  );
}

export default HirevixAppShell;
