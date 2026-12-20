"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Bell,
  Briefcase,
  ChevronRight,
  Compass,
  Cookie,
  CreditCard,
  FileText,
  GraduationCap,
  Home,
  Info,
  LayoutGrid,
  LogOut,
  Mic,
  User as UserIcon,
} from "lucide-react";
import {
  LockedNavigationItem,
  isNavigationItemActive,
} from "../config/navigation";
import { PublicNavActions } from "./PublicNavActions";
import { cn } from "@/lib/utils";

export interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
  pillars: readonly LockedNavigationItem[];
  pathname: string;
  userDisplayName: string;
  userEmail: string;
  userInitials: string;
  photoURL?: string | null;
  unreadCount: number;
  onOpenNotificationsDrawer: () => void;
  onOpenCookiePreferences: () => void;
  onSignOut: () => Promise<void> | void;
}

function getMobileNavIcon(id: LockedNavigationItem["id"]) {
  switch (id) {
    case "home":
      return Home;
    case "resume":
      return FileText;
    case "career":
      return Compass;
    case "jobs":
      return Briefcase;
    case "interview":
      return Mic;
    case "templates":
      return LayoutGrid;
    case "learning":
      return GraduationCap;
    case "pricing":
      return CreditCard;
    case "about":
      return Info;
  }
}

/**
 * Shared responsive mobile navigation drawer (< lg).
 * Preserves exact locked menu order and public vs authenticated visibility rules.
 */
export function MobileNavDrawer({
  isOpen,
  onClose,
  isAuthenticated,
  pillars,
  pathname,
  userDisplayName,
  userEmail,
  userInitials,
  photoURL,
  unreadCount,
  onOpenNotificationsDrawer,
  onOpenCookiePreferences,
  onSignOut,
}: MobileNavDrawerProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          data-testid="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-x-0 top-[60px] bottom-0 z-[999] bg-[#F7F5F2] flex flex-col justify-between p-4 pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))] overflow-y-auto lg:hidden border-t border-[#D4E2DC]"
        >
          <div className="space-y-4">
            {/* Authenticated Profile Header or Public CTA Header */}
            {isAuthenticated ? (
              <div
                data-testid="mobile-auth-profile-card"
                className="rounded-2xl bg-white border border-[#D4E2DC] p-3.5 shadow-[0_2px_10px_rgba(20,31,25,0.04)] space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center font-semibold text-sm shrink-0 overflow-hidden ring-2 ring-[#E8DFF0]">
                    {photoURL ? (
                      <img
                        src={photoURL}
                        alt={userDisplayName || "Profile"}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{userInitials}</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#28252D] truncate m-0">
                      {userDisplayName || "Candidate Profile"}
                    </p>
                    <p className="type-tech-label text-[11px] text-[#575163] truncate font-mono mt-0.5 mb-0">
                      {userEmail || "Synced across Hirevix"}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-testid="mobile-nav-notifications-btn"
                    onClick={() => {
                      onClose();
                      onOpenNotificationsDrawer();
                    }}
                    className="type-button h-9 rounded-full bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#D4E2DC] text-[#28252D] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Bell className="w-3.5 h-3.5 text-[#5F4A8B]" strokeWidth={1.75} />
                    <span>Notifications</span>
                    {unreadCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-[#5F4A8B] text-white text-[10px] leading-none font-semibold">
                        {unreadCount > 99 ? "99+" : unreadCount}
                      </span>
                    )}
                  </button>
                  <Link
                    href="/profile"
                    data-testid="mobile-nav-profile-link"
                    onClick={onClose}
                    className="type-button h-9 rounded-full bg-[#F7F5F2] hover:bg-[#E8DFF0] border border-[#D4E2DC] text-[#28252D] text-xs font-semibold flex items-center justify-center gap-1.5 no-underline"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-[#5F4A8B]" strokeWidth={1.75} />
                    <span>Profile</span>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-white border border-[#D4E2DC] p-3.5 shadow-[0_2px_10px_rgba(20,31,25,0.04)]">
                <PublicNavActions layout="stacked" onActionClick={onClose} />
              </div>
            )}

            {/* Locked Ordered Primary Navigation List (Direct links, zero dropdowns) */}
            <nav
              aria-label="Mobile Primary Navigation"
              data-testid="mobile-nav-list"
              className="rounded-2xl bg-white border border-[#D4E2DC] p-1.5 space-y-0.5 shadow-[0_2px_10px_rgba(20,31,25,0.04)]"
            >
              {pillars.map((pillar) => {
                const active = isNavigationItemActive(pillar, pathname);
                const Icon = getMobileNavIcon(pillar.id);
                return (
                  <Link
                    key={pillar.id}
                    href={pillar.href}
                    onClick={onClose}
                    data-testid={`mobile-nav-link-${pillar.id}`}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "type-nav flex items-center justify-between px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-150 no-underline",
                      active
                        ? "bg-[#E8F1ED] text-[#5F4A8B]"
                        : "text-[#28252D] hover:bg-[#F7F5F2]"
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "w-7 h-7 rounded-lg flex items-center justify-center transition-colors",
                          active
                            ? "bg-[#5F4A8B] text-white"
                            : "bg-[#F3F8F6] text-[#4C6156]"
                        )}
                      >
                        <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </span>
                      <span>{pillar.label}</span>
                    </span>
                    <ChevronRight
                      className={cn(
                        "w-4 h-4 shrink-0",
                        active ? "text-[#5F4A8B]" : "text-[#7A8D83]"
                      )}
                      strokeWidth={1.6}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="pt-4 space-y-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCookiePreferences();
              }}
              data-testid="mobile-profile-manage-cookies"
              className="type-button w-full flex items-center justify-between px-4 h-10 rounded-full bg-white border border-[#D4E2DC] text-xs font-semibold text-[#575163] cursor-pointer hover:bg-[#F7F5F2]"
            >
              <span className="flex items-center gap-2">
                <Cookie className="w-4 h-4 text-[#5F4A8B]" strokeWidth={1.6} />
                <span>Cookie Preferences</span>
              </span>
              <ChevronRight className="w-4 h-4 text-[#7E778B]" strokeWidth={1.6} />
            </button>

            {isAuthenticated && (
              <button
                type="button"
                data-testid="mobile-nav-signout-btn"
                onClick={async () => {
                  onClose();
                  await onSignOut();
                }}
                className="type-button w-full h-10 rounded-full text-xs font-semibold text-[#B74747] bg-[#FDF0F0] hover:bg-[#FBE4E4] border border-[#F2D2D2] flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <LogOut className="w-4 h-4" strokeWidth={1.5} />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MobileNavDrawer;
