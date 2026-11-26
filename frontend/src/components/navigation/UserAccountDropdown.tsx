"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  User as UserIcon,
  FileText,
  Bookmark,
  TrendingUp,
  CreditCard,
  Settings,
  Bell,
  ShieldCheck,
  HelpCircle,
  LogOut,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { paymentService, SubscriptionStatusResult } from "@/src/lib/services/paymentService";
import { cn } from "@/lib/utils";

export interface UserAccountDropdownProps {
  className?: string;
  align?: "left" | "right";
}

export function UserAccountDropdown({
  className,
  align = "right",
}: UserAccountDropdownProps) {
  const router = useRouter();
  const pathname = usePathname() || "";
  const { user, signOut } = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);

  const [isOpen, setIsOpen] = useState(false);
  const [subInfo, setSubInfo] = useState<SubscriptionStatusResult | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>([]);

  // Resolve user identity
  const currentUser = user || authStoreUser;
  const userDisplayName =
    (user?.displayName || authStoreUser?.name || "Candidate") as string;
  const userEmail = (user?.email || authStoreUser?.email || "") as string;
  const isEmailVerified = Boolean((user as any)?.emailVerified);
  const photoURL = (user as any)?.photoURL || null;

  const userInitials = userDisplayName
    ? userDisplayName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : userEmail
    ? userEmail[0].toUpperCase()
    : "U";

  // Fetch live subscription state
  useEffect(() => {
    let isMounted = true;
    paymentService
      .getSubscriptionStatus()
      .then((res) => {
        if (isMounted) setSubInfo(res);
      })
      .catch(() => {
        if (isMounted) setSubInfo(null);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const planLabel = subInfo?.is_pro
    ? "Pro Plan"
    : subInfo?.state === "PAYMENT_PENDING"
    ? "Payment Pending"
    : "Free Tier";

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Handle escape & keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!isOpen) {
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
          e.preventDefault();
          setIsOpen(true);
          setFocusedIndex(0);
        }
        return;
      }

      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        setFocusedIndex(-1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedIndex((prev) => (prev + 1) % menuItemsRef.current.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedIndex((prev) =>
          prev <= 0 ? menuItemsRef.current.length - 1 : prev - 1
        );
      } else if (e.key === "Home") {
        e.preventDefault();
        setFocusedIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setFocusedIndex(menuItemsRef.current.length - 1);
      }
    },
    [isOpen]
  );

  useEffect(() => {
    if (isOpen && focusedIndex >= 0 && menuItemsRef.current[focusedIndex]) {
      menuItemsRef.current[focusedIndex]?.focus();
    }
  }, [isOpen, focusedIndex]);

  const handleSignOut = async () => {
    setIsOpen(false);
    try {
      await signOut();
    } catch {
      // Ignore signOut error
    } finally {
      window.location.href = "/";
    }
  };

  const navItems = [
    {
      group: "primary",
      id: "dashboard",
      label: "My Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      active: pathname === "/dashboard",
    },
    {
      group: "primary",
      id: "profile",
      label: "My Profile",
      href: "/profile",
      icon: UserIcon,
      active: pathname.startsWith("/profile"),
    },
    {
      group: "primary",
      id: "resumes",
      label: "My Resumes",
      href: "/resume",
      icon: FileText,
      active: pathname.startsWith("/resume"),
    },
    {
      group: "primary",
      id: "saved",
      label: "Saved Items",
      href: "/dashboard/saved",
      icon: Bookmark,
      active: pathname.startsWith("/dashboard/saved") || pathname.startsWith("/saved"),
    },
    {
      group: "primary",
      id: "progress",
      label: "My Progress",
      href: "/dashboard/progress",
      icon: TrendingUp,
      active: pathname.startsWith("/dashboard/progress") || pathname.startsWith("/progress"),
    },
    {
      group: "primary",
      id: "billing",
      label: "Plans & Billing",
      href: "/pricing",
      icon: CreditCard,
      active: pathname === "/pricing" || pathname === "/dashboard/payments",
    },
    {
      group: "management",
      id: "settings",
      label: "Account Settings",
      href: "/settings",
      icon: Settings,
      active: pathname.startsWith("/settings"),
    },
    {
      group: "management",
      id: "notifications",
      label: "Notifications",
      href: "/notifications",
      icon: Bell,
      active: pathname.startsWith("/notifications"),
    },
    {
      group: "management",
      id: "privacy",
      label: "Privacy & Security",
      href: "/settings?tab=privacy",
      icon: ShieldCheck,
      active: false,
    },
    {
      group: "management",
      id: "help",
      label: "Help & Support",
      href: "mailto:founders@hyrevix.com",
      icon: HelpCircle,
      isExternal: true,
      active: false,
    },
  ];

  let itemRefCounter = 0;

  return (
    <div
      ref={containerRef}
      className={cn("relative inline-block text-left", className)}
      onKeyDown={handleKeyDown}
    >
      {/* ── Trigger Button ── */}
      <button
        type="button"
        id="hirevix-profile-dropdown-trigger"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setFocusedIndex(-1);
        }}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`User account menu for ${userDisplayName}`}
        className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full hover:bg-lavender-50/70 border border-transparent hover:border-[#E9E2FF] focus:outline-none focus:ring-2 focus:ring-[#6941F5]/30 transition-all cursor-pointer group"
      >
        <div className="w-8 h-8 rounded-full bg-[#6941F5] text-white flex items-center justify-center text-xs font-bold shadow-xs ring-2 ring-white overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
          {photoURL ? (
            <img
              src={photoURL}
              alt={userDisplayName}
              className="w-full h-full object-cover"
            />
          ) : (
            <span>{userInitials}</span>
          )}
        </div>
        <span className="hidden sm:inline-block text-xs font-semibold text-[#1B1535] max-w-[110px] truncate">
          {userDisplayName.split(" ")[0]}
        </span>
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 text-[#51607A] group-hover:text-[#1B1535] transition-transform duration-200 stroke-[2.2]",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* ── Dropdown Popover ── */}
      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="hirevix-profile-dropdown-trigger"
          className={cn(
            "absolute mt-2 w-72 sm:w-80 rounded-2xl bg-white border border-[#E9E2FF] shadow-xl z-50 text-left overflow-hidden transition-all duration-150 animate-in fade-in-0 zoom-in-95",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          {/* ── 1. ACCOUNT HEADER ── */}
          <div className="p-4 bg-gradient-to-br from-[#FAF8FF] to-white border-b border-[#E9E2FF]">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#6941F5] text-white flex items-center justify-center text-sm font-bold shadow-xs shrink-0 overflow-hidden ring-2 ring-white">
                {photoURL ? (
                  <img
                    src={photoURL}
                    alt={userDisplayName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{userInitials}</span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-bold text-[#1B1535] truncate m-0">
                    {userDisplayName}
                  </p>
                  {isEmailVerified && (
                    <span title="Verified account" className="inline-flex">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#51607A] truncate font-mono m-0 mt-0.5">
                  {userEmail}
                </p>
              </div>
            </div>

            {/* Plan Badge & Upgrade Shortcut */}
            <div className="mt-3 pt-2.5 border-t border-[#E9E2FF]/70 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white border border-[#E9E2FF] text-[10px] font-mono font-bold text-[#6941F5]">
                <Sparkles className="w-3 h-3 text-[#6941F5]" />
                <span>{planLabel}</span>
              </div>

              {!subInfo?.is_pro ? (
                <Link
                  href="/pricing"
                  onClick={() => setIsOpen(false)}
                  className="text-[11px] font-semibold text-[#6941F5] hover:text-[#5427D9] flex items-center gap-1 no-underline"
                >
                  <span>Upgrade (₹99)</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </Link>
              ) : (
                <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  All Access
                </span>
              )}
            </div>
          </div>

          {/* ── 2. PRIMARY NAVIGATION ── */}
          <div className="p-2 space-y-0.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] px-3 py-1 block">
              Workspace
            </span>

            {navItems
              .filter((item) => item.group === "primary")
              .map((item) => {
                const Icon = item.icon;
                const itemIndex = itemRefCounter++;
                return (
                  <Link
                    key={item.id}
                    ref={(el) => {
                      menuItemsRef.current[itemIndex] = el;
                    }}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors no-underline",
                      item.active
                        ? "bg-[#FAF8FF] text-[#6941F5] font-semibold border border-[#E9E2FF]"
                        : "text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5]"
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-4 h-4 shrink-0",
                        item.active ? "text-[#6941F5]" : "text-[#51607A]"
                      )}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
          </div>

          {/* ── 3. ACCOUNT MANAGEMENT ── */}
          <div className="p-2 pt-1 border-t border-[#E9E2FF] space-y-0.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] px-3 py-1 block">
              Account
            </span>

            {navItems
              .filter((item) => item.group === "management")
              .map((item) => {
                const Icon = item.icon;
                const itemIndex = itemRefCounter++;
                if (item.isExternal) {
                  return (
                    <a
                      key={item.id}
                      ref={(el) => {
                        menuItemsRef.current[itemIndex] = el;
                      }}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5] transition-colors no-underline"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-[#51607A] shrink-0" />
                        <span>{item.label}</span>
                      </div>
                      <ExternalLink className="w-3 h-3 text-[#51607A]" />
                    </a>
                  );
                }
                return (
                  <Link
                    key={item.id}
                    ref={(el) => {
                      menuItemsRef.current[itemIndex] = el;
                    }}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors no-underline",
                      item.active
                        ? "bg-[#FAF8FF] text-[#6941F5] font-semibold border border-[#E9E2FF]"
                        : "text-[#1B1535] hover:bg-[#FAF8FF] hover:text-[#6941F5]"
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-4 h-4 shrink-0",
                        item.active ? "text-[#6941F5]" : "text-[#51607A]"
                      )}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
          </div>

          {/* ── 4. SESSION & SIGN OUT ── */}
          <div className="p-2 border-t border-[#E9E2FF] bg-[#FAF8FF]/40">
            <button
              type="button"
              role="menuitem"
              ref={(el) => {
                menuItemsRef.current[itemRefCounter++] = el;
              }}
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition-colors cursor-pointer text-left border-none bg-transparent"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserAccountDropdown;
