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
  Crown,
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { paymentService, SubscriptionStatusResult } from "@/src/lib/services/paymentService";
import { ProfileCard } from "@/src/components/ui/ProfileCard";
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
  const masterBundle = useCareerProfileStore((s) => s.masterBundle);
  const careerProfile = useCareerProfileStore((s) => s.profile);

  const [isOpen, setIsOpen] = useState(false);
  const [subInfo, setSubInfo] = useState<SubscriptionStatusResult | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>([]);

  // Resolve user identity from Master Profile + Auth
  const currentUser = user || authStoreUser;
  const userDisplayName =
    masterBundle?.personal?.full_name ||
    (user?.displayName || authStoreUser?.name || "Candidate") as string;
  const userEmail = (masterBundle?.personal?.email || user?.email || authStoreUser?.email || "") as string;
  const targetSubtitle =
    masterBundle?.personal?.headline ||
    masterBundle?.personal?.primary_career_goal ||
    careerProfile?.currentRole ||
    userEmail ||
    "Career Workspace";
  const isEmailVerified = Boolean((user as any)?.emailVerified);
  const photoURL = (user as any)?.photoURL || masterBundle?.personal?.profile_photo_url || null;
  const profileCompletionPct =
    masterBundle?.completion?.percentage !== undefined
      ? masterBundle.completion.percentage
      : undefined;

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

  // Fetch live subscription state (also refresh when dropdown opens)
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
  }, [isOpen, user?.uid]);

  const planLabel = subInfo?.is_pro
    ? "Pro Plan"
    : subInfo?.state === "PAYMENT_PENDING"
    ? "Payment Pending"
    : "Free Tier";

  // Lock background scroll via wheel/touch interception without mutating body/html overflow
  // (prevents scrollbar-width jump and GPU compositor flicker on hero backdrops underneath).
  useEffect(() => {
    if (typeof window === "undefined" || !isOpen) return;

    const handleWheel = (e: WheelEvent) => {
      const target = e.target as Node | null;
      if (containerRef.current && target && containerRef.current.contains(target)) {
        return;
      }
      e.preventDefault();
    };

    const handleTouchMove = (e: TouchEvent) => {
      const target = e.target as Node | null;
      if (containerRef.current && target && containerRef.current.contains(target)) {
        return;
      }
      e.preventDefault();
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [isOpen]);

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
      label: "My Account",
      href: "/profile",
      icon: UserIcon,
      active: pathname.startsWith("/profile"),
    },
    {
      group: "primary",
      id: "resumes",
      label: "My Resumes",
      href: "/resume/my-resumes",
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
      label: "Subscription",
      href: "/billing",
      icon: CreditCard,
      active: pathname.startsWith("/billing") || pathname === "/pricing" || pathname === "/dashboard/payments",
    },
    {
      group: "management",
      id: "settings",
      label: "Settings",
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
      href: "/help",
      icon: HelpCircle,
      isExternal: false,
      active: pathname.startsWith("/help"),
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
        className="flex items-center gap-2 h-9 pl-1 pr-2.5 rounded-full bg-white hover:bg-[#F7F5F2] border border-[#E6E1EC] hover:border-[#5F4A8B]/30 shadow-[0_1px_2px_rgba(20,31,25,0.04)] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20 transition-all cursor-pointer group"
      >
        <div className="relative shrink-0">
          <div
            className={cn(
              "w-7 h-7 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center text-xs font-semibold overflow-hidden shrink-0 group-hover:scale-105 transition-transform",
              subInfo?.is_pro ? "ring-2 ring-[#F5C542] shadow-[0_0_8px_rgba(245,197,66,0.45)]" : "ring-1 ring-[#E8DFF0]"
            )}
          >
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
          {subInfo?.is_pro && (
            <span
              title="Pro Member"
              data-testid="desktop-avatar-pro-badge"
              className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#F9D45B] via-[#D4A017] to-[#9A6B06] text-[#1E1136] ring-1 ring-white flex items-center justify-center shadow-xs"
            >
              <Crown className="w-2 h-2 fill-current" />
            </span>
          )}
        </div>
        <span className="hidden xl:inline-block text-xs font-semibold text-[#28252D] max-w-[110px] truncate">
          {userDisplayName.split(" ")[0]}
        </span>
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 text-[#575163] group-hover:text-[#5F4A8B] transition-transform duration-200 stroke-[2]",
            isOpen && "rotate-180 text-[#5F4A8B]"
          )}
        />
      </button>

      {/* ── Profile Card Dropdown Popover ── */}
      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="hirevix-profile-dropdown-trigger"
          className={cn(
            "absolute mt-2.5 z-50 transition-all duration-150 animate-in fade-in-0 zoom-in-95 overscroll-contain max-h-[calc(100dvh-84px)] overflow-y-auto rounded-[22px]",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          <ProfileCard
            name={userDisplayName}
            subtitle={targetSubtitle}
            photoURL={photoURL}
            verified={isEmailVerified}
            badgeText={planLabel}
            completionPercentage={profileCompletionPct}
            primaryAction={{
              label: "Dashboard",
              href: "/dashboard",
              icon: <LayoutDashboard className="w-3.5 h-3.5" />,
              onClick: () => setIsOpen(false),
            }}
            secondaryAction={{
              label: "My Profile",
              href: "/profile",
              icon: <UserIcon className="w-3.5 h-3.5" />,
              onClick: () => setIsOpen(false),
            }}
            footer={
              <div className="p-2 flex items-center justify-between gap-2">
                {!subInfo?.is_pro ? (
                  <Link
                    href="/pricing"
                    onClick={() => setIsOpen(false)}
                    className="type-button inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EEE8FA] hover:bg-[#E1D5F5] border border-[#D9CEE6] text-[#6D44B8] text-[11px] font-semibold no-underline transition-colors"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Upgrade Pro</span>
                  </Link>
                ) : (
                  <span className="text-[11px] font-medium text-[#287A55] px-2">
                    Pro Active
                  </span>
                )}
                <button
                  type="button"
                  role="menuitem"
                  ref={(el) => {
                    menuItemsRef.current[itemRefCounter++] = el;
                  }}
                  onClick={handleSignOut}
                  className="type-button inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11.5px] text-[#B74747] hover:bg-[#FDF0F0] transition-colors cursor-pointer border-none bg-transparent ml-auto"
                >
                  <LogOut className="w-3.5 h-3.5 shrink-0" />
                  <span>Logout</span>
                </button>
              </div>
            }
          >
            <div className="p-2 grid grid-cols-2 gap-1 text-left">
              {navItems
                .filter((item) => item.id !== "dashboard" && item.id !== "profile")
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
                        "flex items-center gap-2 px-2.5 py-2 rounded-[9px] text-[11.5px] font-medium transition-colors no-underline",
                        item.active
                          ? "bg-[#EEE8FA] text-[#6D44B8] font-semibold"
                          : "text-[#575163] hover:bg-[#FAF8FC] hover:text-[#28252D]"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-3.5 h-3.5 shrink-0",
                          item.active ? "text-[#6D44B8]" : "text-[#7E778B]"
                        )}
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
            </div>
          </ProfileCard>
        </div>
      )}
    </div>
  );
}

export default UserAccountDropdown;
