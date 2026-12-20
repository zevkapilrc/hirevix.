"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedMenuSwitch } from "@/src/components/ui/AnimatedMenuSwitch";
import { HirevixLogo } from "@/components/ui/HirevixLogo";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { PublicNavActions } from "./PublicNavActions";
import { cn } from "@/lib/utils";

const BellToggle = dynamic(() => import("@/src/components/ui/BellToggle"), { ssr: false });
const CommandPalette = dynamic(
  () => import("@/src/components/navigation/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);
const NotificationDropdown = dynamic(
  () => import("./NotificationDropdown").then((m) => m.NotificationDropdown),
  { ssr: false }
);
const NotificationCenterDrawer = dynamic(
  () => import("@/src/components/notifications/NotificationCenterDrawer").then((m) => m.NotificationCenterDrawer),
  { ssr: false }
);
const NotificationPermissionModal = dynamic(
  () => import("@/src/components/notifications/NotificationPermissionModal").then((m) => m.NotificationPermissionModal),
  { ssr: false }
);
const UserAccountDropdown = dynamic(
  () => import("@/components/navigation/UserAccountDropdown").then((m) => m.UserAccountDropdown),
  { ssr: false }
);

import {
  PUBLIC_NAVIGATION_ITEMS,
  AUTHENTICATED_NAVIGATION_ITEMS,
  LockedNavigationItem,
  getPrimaryNavigationItems,
  isNavigationItemActive,
} from "../config";

export type NavPillar = LockedNavigationItem;

export const PUBLIC_NAV_PILLARS: readonly NavPillar[] = PUBLIC_NAVIGATION_ITEMS;
export const AUTH_NAV_PILLARS: readonly NavPillar[] =
  AUTHENTICATED_NAVIGATION_ITEMS;
export const NAV_PILLARS: readonly NavPillar[] = PUBLIC_NAV_PILLARS;

export function MarketingNavbar({
  isAuthenticated: propAuth,
}: {
  isAuthenticated?: boolean;
  userRole?: string;
}) {
  const pathname = usePathname() || "/";
  const reduceMotion = useReducedMotion();
  const { user } = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const unreadCount = useNotificationStore((s) => s.unreadCount || 0);
  const fetchNotifications = useNotificationStore((s) => s.fetchNotifications);

  const currentUser = user || authStoreUser;
  const isUserAuthenticated =
    propAuth !== undefined ? propAuth : Boolean(currentUser);
  const resolvedUid = (
    (currentUser as { uid?: string; id?: string } | null)?.uid ||
    (currentUser as { uid?: string; id?: string } | null)?.id ||
    ""
  ).trim();

  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobileMoreOpen, setIsMobileMoreOpen] = useState(false);

  const navItemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const activePillars = useMemo(
    () => getPrimaryNavigationItems(isUserAuthenticated),
    [isUserAuthenticated]
  );

  // Close authenticated-only overlays immediately if auth transitions to public
  useEffect(() => {
    if (!isUserAuthenticated) {
      setIsNotificationsOpen(false);
      setIsDrawerOpen(false);
    }
  }, [isUserAuthenticated]);

  // Poll real notifications only when an authenticated user session exists
  useEffect(() => {
    if (!isUserAuthenticated || !resolvedUid) {
      return;
    }

    fetchNotifications(resolvedUid);

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchNotifications(resolvedUid);
      }
    }, 30000);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchNotifications(resolvedUid);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const handleOpenNotifications = () => {
      if (typeof window !== "undefined" && window.innerWidth < 768) {
        setIsDrawerOpen(true);
        setIsNotificationsOpen(false);
      } else {
        setIsNotificationsOpen((prev) => !prev);
      }
    };
    window.addEventListener("hirevix-open-notifications", handleOpenNotifications);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener(
        "hirevix-open-notifications",
        handleOpenNotifications
      );
    };
  }, [isUserAuthenticated, resolvedUid, fetchNotifications]);

  useEffect(() => {
    const handleOpenCmd = () => setIsCommandPaletteOpen(true);
    window.addEventListener("open-command-palette", handleOpenCmd);
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("open-command-palette", handleOpenCmd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMobileMoreState = (e: Event) => {
      const detail = (e as CustomEvent<{ open?: boolean }>).detail;
      setIsMobileMoreOpen(Boolean(detail?.open));
    };
    window.addEventListener("hirevix-mobile-more-state", handleMobileMoreState);
    return () =>
      window.removeEventListener(
        "hirevix-mobile-more-state",
        handleMobileMoreState
      );
  }, []);

  const handleTopNavKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIdx = (idx + 1) % activePillars.length;
      navItemRefs.current[nextIdx]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIdx =
        (idx - 1 + activePillars.length) % activePillars.length;
      navItemRefs.current[prevIdx]?.focus();
    }
  };

  return (
    <>
      <header
        data-testid="marketing-navbar"
        data-auth-state={isUserAuthenticated ? "authenticated" : "public"}
        className={cn(
          "sticky top-0 z-50 w-full h-[60px] lg:h-[64px] transition-[background-color,box-shadow] duration-200 ease-out select-none",
          "border-b border-[#E6E1EC]",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_3px_rgba(40,37,45,0.05),0_12px_28px_-8px_rgba(95,74,139,0.10)]"
            : "bg-[#F7F5F2]/95 backdrop-blur-sm shadow-[0_1px_2px_rgba(40,37,45,0.03)]"
        )}
      >
        <div className="w-full max-w-[1760px] mx-auto h-full px-4 sm:px-6 lg:px-10 xl:px-12 flex items-center justify-between gap-3 relative">
          {/* Shared Hirevix Brand Logo */}
          <div
            data-testid="navbar-brand-logo"
            className="flex items-center shrink-0 z-20"
          >
            <HirevixLogo
              size="md"
              href={isUserAuthenticated ? "/dashboard" : "/"}
              isDark={false}
            />
          </div>

          {/* Primary Navigation Rail (Desktop & Landscape Tablet lg+, direct links only — no dropdowns) */}
          <nav
            data-testid="desktop-primary-nav"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 p-1 rounded-full bg-[#F3EEF8]/90 border border-[#E6E1EC] shadow-[inset_0_1px_1px_rgba(40,37,45,0.03)] z-10 min-w-0"
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredTab(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setHoveredTab(null);
              }
            }}
          >
            {activePillars.map((pillar, idx) => {
              const active = isNavigationItemActive(pillar, pathname);
              const isHighlighted = hoveredTab ? hoveredTab === pillar.id : active;

              return (
                <Link
                  key={pillar.id}
                  ref={(el) => {
                    navItemRefs.current[idx] = el;
                  }}
                  href={pillar.href}
                  prefetch={true}
                  data-testid={`nav-link-${pillar.id}`}
                  aria-current={active ? "page" : undefined}
                  onKeyDown={(e) => handleTopNavKeyDown(e, idx)}
                  onFocus={() => setHoveredTab(pillar.id)}
                  onMouseEnter={() => setHoveredTab(pillar.id)}
                  className={cn(
                    "type-nav relative h-8 px-2.5 xl:px-3.5 rounded-full transition-colors duration-150 no-underline inline-flex items-center justify-center font-sans text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#6D44B8]/30",
                    isHighlighted
                      ? "text-[#6D44B8]"
                      : "text-[#575163] hover:text-[#28252D]"
                  )}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-active-pill"
                      data-testid="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(40,37,45,0.08),0_0_0_1px_rgba(109,68,184,0.09)] pointer-events-none"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 460, damping: 36 }
                      }
                    />
                  )}
                  <span className="relative z-10">{pillar.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Public (Login / Get Started) vs Authenticated (Notifications / Profile) */}
          <div className="flex items-center gap-2 shrink-0 z-20">
            {isUserAuthenticated ? (
              <div
                data-testid="auth-nav-controls"
                className="flex items-center gap-2"
              >
                <div className="relative">
                  <BellToggle
                    id="hirevix-notification-bell"
                    testId="nav-notification-bell"
                    compact
                    size="sm"
                    radius={999}
                    count={unreadCount}
                    pressed={isNotificationsOpen}
                    ariaExpanded={isNotificationsOpen}
                    showBadgeWhenOff
                    color="#28252D"
                    background="#FFFFFF"
                    onColor="#FFFFFF"
                    onBackground="#6D44B8"
                    badgeColor="#6D44B8"
                    badgeTextColor="#FFFFFF"
                    offLabel="Notifications"
                    onLabel="Inbox open"
                    onChange={(_next, e) => {
                      e?.stopPropagation?.();
                      if (
                        typeof window !== "undefined" &&
                        window.innerWidth < 768
                      ) {
                        setIsDrawerOpen(true);
                        setIsNotificationsOpen(false);
                      } else {
                        setIsNotificationsOpen((prev) => !prev);
                      }
                    }}
                  />

                  <NotificationDropdown
                    isOpen={isNotificationsOpen}
                    onClose={() => setIsNotificationsOpen(false)}
                    onOpenFullDrawer={() => {
                      setIsNotificationsOpen(false);
                      setIsDrawerOpen(true);
                    }}
                  />
                </div>

                <div data-testid="nav-profile-control" className="hidden lg:block">
                  <UserAccountDropdown align="right" />
                </div>

                {/* Mobile 3-line Categorized More Menu (replaces Profile in top bar on < lg) */}
                <div className="lg:hidden w-9 h-9 inline-flex items-center justify-center rounded-full bg-white hover:bg-[#F7F5F2] border border-[#E6E1EC] shadow-[0_1px_2px_rgba(40,37,45,0.04)] transition-colors">
                  <AnimatedMenuSwitch
                    checked={isMobileMoreOpen}
                    testId="mobile-nav-menu-btn"
                    onChange={() =>
                      window.dispatchEvent(
                        new CustomEvent("hirevix-toggle-mobile-more")
                      )
                    }
                    ariaLabel={
                      isMobileMoreOpen
                        ? "Close categorized navigation menu"
                        : "Open categorized navigation menu"
                    }
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <PublicNavActions layout="inline" />
                <div className="lg:hidden w-9 h-9 inline-flex items-center justify-center rounded-full bg-white hover:bg-[#F7F5F2] border border-[#E6E1EC] shadow-[0_1px_2px_rgba(40,37,45,0.04)] transition-colors">
                  <AnimatedMenuSwitch
                    checked={isMobileMoreOpen}
                    testId="mobile-nav-menu-btn"
                    onChange={() =>
                      window.dispatchEvent(
                        new CustomEvent("hirevix-toggle-mobile-more")
                      )
                    }
                    ariaLabel={
                      isMobileMoreOpen
                        ? "Close categorized navigation menu"
                        : "Open categorized navigation menu"
                    }
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {isCommandPaletteOpen && (
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
        />
      )}

      {isUserAuthenticated && (
        <>
          {isDrawerOpen && (
            <NotificationCenterDrawer
              isOpen={isDrawerOpen}
              onClose={() => setIsDrawerOpen(false)}
            />
          )}
          <NotificationPermissionModal />
        </>
      )}
    </>
  );
}

export default MarketingNavbar;
