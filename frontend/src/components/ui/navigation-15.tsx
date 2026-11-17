"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Bell,
  LogIn,
  FileText,
  Compass,
  Target,
  Mic,
  Tag,
  LayoutTemplate,
  LogOut,
  LayoutDashboard,
  Settings,
  Sparkles,
  ShieldCheck,
  User,
  CreditCard,
  ChevronRight,
  Wrench,
  Info,
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { NotificationCenterDrawer } from "@/src/components/notifications/NotificationCenterDrawer";
import { NotificationPermissionModal } from "@/src/components/notifications/NotificationPermissionModal";
import { Profile1 } from "@/src/components/ui/profile-1";

export interface NavItem {
  label: string;
  href: string;
  icon?: React.ElementType;
  badge?: string;
  isExternal?: boolean;
}

export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: Sparkles },
  { label: "Resume AI", href: "/resume-ai", icon: FileText },
  { label: "Templates", href: "/templates", icon: LayoutTemplate },
  { label: "Career Path", href: "/career-path", icon: Compass },
  { label: "Jobs", href: "/jobs", icon: Target },
  { label: "Tools", href: "/tools", icon: Wrench },
  { label: "Pricing", href: "/pricing", icon: Tag },
  { label: "About", href: "/about", icon: Info },
];

export interface Navigation15Props {
  brandName?: string;
  items?: NavItem[];
  className?: string;
  showNotifications?: boolean;
}

export function Navigation15({
  brandName = "Hirevix",
  items = DEFAULT_NAV_ITEMS,
  className = "",
  showNotifications = true,
}: Navigation15Props) {
  const pathname = usePathname();
  const router = useRouter();

  const authStoreUser = useAuthStore((s) => s.user);
  const clearAuthStore = useAuthStore((s) => s.clearAuth);
  const authCtx = useFirebaseAuth();
  const user = authCtx?.user || authStoreUser;
  const isLoggedIn = Boolean(user);
  const userUid = (user as any)?.uid || (user as any)?.id || "default_user";

  const { unreadCount, fetchNotifications, checkPermissionAndPrompt } = useNotificationStore();

  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLoggedIn) {
      fetchNotifications(userUid);
      checkPermissionAndPrompt(userUid);
    }
  }, [isLoggedIn, userUid, fetchNotifications, checkPermissionAndPrompt]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNotifDrawerOpen(false);
        setProfileOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleSignOut = useCallback(async () => {
    try {
      if (authCtx?.signOut) await authCtx.signOut();
    } catch {}
    try {
      if (clearAuthStore) clearAuthStore();
    } catch {}
    setProfileOpen(false);
    setMobileOpen(false);
    router.push("/");
  }, [authCtx, clearAuthStore, router]);

  const userEmail = user?.email || "candidate@hirevix.ai";
  const displayName = (user as any)?.displayName || userEmail.split("@")[0] || "Candidate";
  const avatarUrl =
    (user as any)?.photoURL ||
    `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(userEmail)}`;

  // Find active item
  const activeItem = items.find((item) =>
    item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/")
  );

  return (
    <>
      {/* ══════════════════════════════════════════════════════════════════
          QUIET HAIRLINE NAVBAR (Navigation 15)
          - Hairline bottom border
          - Translucent blurred backdrop
          - Traveling underline indicator tracking active/hover state
          - Clean executive typography & spacing
          ══════════════════════════════════════════════════════════════════ */}
      <header
        className={`sticky top-0 left-0 right-0 w-full z-50 transition-all duration-300 border-b border-black/[0.08] dark:border-white/[0.08] ${
          scrolled
            ? "bg-white/95 dark:bg-[#0B0F17]/95 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
            : "bg-white/85 dark:bg-[#0B0F17]/85 backdrop-blur-sm"
        } ${className}`}
      >
        <div
          className={`w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? "h-[58px]" : "h-[66px]"
          }`}
        >
          {/* ── Brand Logo ── */}
          <div className="flex items-center shrink-0">
            <Link href="/" className="no-underline flex items-center gap-2 group">
              <HirevixLogo size="md" showText={true} showBadge={false} href="/" iconColor="#102844" />
            </Link>
          </div>

          {/* ── Center Navigation with Traveling Underline Indicator ── */}
          <nav
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden lg:flex items-center h-full relative"
          >
            <div className="flex items-center gap-0.5 h-full">
              {items.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(item.href + "/");
                const isHovered = hoveredHref === item.href;
                const isIndicatorActive = hoveredHref ? isHovered : isActive;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className={`relative px-3.5 h-full flex items-center gap-1.5 text-[13px] font-medium tracking-tight transition-colors no-underline ${
                      isActive
                        ? "text-[#17143F] dark:text-[#9EB6D9] font-semibold"
                        : "text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white"
                    }`}
                  >
                    {/* Subtle hover background capsule */}
                    <span className="relative z-10 flex items-center gap-1.5 py-1 px-1.5 rounded-md transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.03]">
                      {Icon && (
                        <Icon
                          size={14}
                          strokeWidth={isActive ? 2 : 1.75}
                          className={
                            isActive
                              ? "text-[#17143F] dark:text-[#9EB6D9]"
                              : "text-[#6B7280] dark:text-[#9CA3AF]"
                          }
                        />
                      )}
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="text-[10px] uppercase font-mono px-1.5 py-0.2 rounded-full bg-[#6941F5]/10 text-[#17143F] dark:bg-[#9EB6D9]/15 dark:text-[#9EB6D9] font-semibold tracking-wider">
                          {item.badge}
                        </span>
                      )}
                    </span>

                    {/* ── Traveling Hairline Underline Indicator ── */}
                    {isIndicatorActive && (
                      <motion.div
                        layoutId="nav15-traveling-underline"
                        className="absolute bottom-[-1px] left-2 right-2 h-[2px] bg-gradient-to-r from-[#6941F5] via-[#1B1535] to-[#5B3FD9] dark:from-[#9EB6D9] dark:via-[#C5D3E8] dark:to-[#9EB6D9] rounded-full shadow-[0_1px_6px_rgba(30, 38, 77,0.4)] z-20 pointer-events-none"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* ── Right Actions (Notifications, Profile / Sign In, Mobile Toggle) ── */}
          <div className="flex items-center gap-2.5 shrink-0">
            {isLoggedIn ? (
              <>
                {/* Notifications Bell */}
                {showNotifications && (
                  <button
                    onClick={() => {
                      setNotifDrawerOpen(true);
                      setProfileOpen(false);
                    }}
                    className="relative w-9 h-9 rounded-md flex items-center justify-center text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] transition-colors cursor-pointer bg-white/80 dark:bg-[#111827]/80"
                    aria-label="Notifications"
                  >
                    <Bell size={15} strokeWidth={1.8} />
                    {unreadCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#6941F5] ring-2 ring-white dark:ring-[#0B0F17]" />
                    )}
                  </button>
                )}

                {/* Profile Menu Trigger */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen((p) => !p)}
                    className="flex items-center gap-1.5 p-1 rounded-md border border-black/[0.08] dark:border-white/[0.08] hover:border-[#6941F5] dark:hover:border-[#9EB6D9] transition-colors cursor-pointer bg-white/80 dark:bg-[#111827]/80"
                    aria-label="User Profile Menu"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={avatarUrl} alt={displayName} className="w-7 h-7 rounded object-cover" />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <div className="absolute right-0 mt-3 w-[330px] sm:w-[380px] z-50">
                        <Profile1
                          name={displayName}
                          email={userEmail}
                          avatarUrl={avatarUrl}
                          onClose={() => setProfileOpen(false)}
                          onSignOut={handleSignOut}
                        />
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              /* Signed Out CTA - Hairline Burgundy Button */
              <Link
                href="/login"
                className="px-4 py-2 rounded-md bg-[#6941F5] hover:bg-[#1B1535] text-white text-[13px] font-medium tracking-tight transition-colors flex items-center gap-2 no-underline shadow-xs"
              >
                <LogIn size={14} className="text-white" />
                <span>Sign in</span>
              </Link>
            )}

            {/* Mobile Drawer Hamburger Trigger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 rounded-md flex items-center justify-center text-[#111827] dark:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] transition cursor-pointer bg-white/80 dark:bg-[#111827]/80"
              aria-label="Toggle Navigation Menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════════
          SLIDE-IN MOBILE DRAWER (Navigation 15)
          - Slide from right with spring entrance
          - Translucent blurred backdrop
          - Quiet hairline dividers
          - Vertical link list with active hairline indicator
          ══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
            />

            {/* Slide-in Drawer */}
            <motion.div
              initial={{ x: "100%", opacity: 0.9 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.9 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[320px] z-50 bg-white dark:bg-[#0B0F17] border-l border-black/[0.08] dark:border-white/[0.08] flex flex-col lg:hidden shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="p-4 border-b border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between">
                <HirevixLogo size="sm" showText={true} href="/" iconColor="#102844" />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-8 h-8 rounded-md flex items-center justify-center text-[#6B7280] hover:text-[#111827] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.04] border-none bg-transparent cursor-pointer transition"
                  aria-label="Close Menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-1">
                <div className="flex items-center justify-between px-2 mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#6B7280] dark:text-[#9CA3AF]">
                    Platform Navigation
                  </span>
                  <span className="text-[10px] font-mono text-[#17143F] dark:text-[#9EB6D9]">
                    v3.2
                  </span>
                </div>

                {items.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href || pathname.startsWith(item.href + "/");
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-md text-sm font-medium transition no-underline relative ${
                        isActive
                          ? "bg-[#F4F7FC] dark:bg-[#6941F5]/15 text-[#17143F] dark:text-[#9EB6D9] font-semibold"
                          : "text-[#1F2937] dark:text-[#D1D5DB] hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {Icon && (
                          <Icon
                            size={16}
                            className={
                              isActive
                                ? "text-[#17143F] dark:text-[#9EB6D9]"
                                : "text-[#6B7280] dark:text-[#9CA3AF]"
                            }
                          />
                        )}
                        <span>{item.label}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.badge && (
                          <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded-full bg-[#6941F5]/10 text-[#17143F] dark:bg-[#9EB6D9]/20 dark:text-[#9EB6D9] font-semibold">
                            {item.badge}
                          </span>
                        )}
                        <ChevronRight
                          size={14}
                          className={isActive ? "text-[#17143F]" : "text-[#9CA3AF] opacity-40"}
                        />
                      </div>

                      {/* Hairline active indicator on the left */}
                      {isActive && (
                        <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#6941F5] dark:bg-[#9EB6D9] rounded-r-full" />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-black/[0.06] dark:border-white/[0.06] bg-[#F9FAFB]/50 dark:bg-white/[0.01]">
                {isLoggedIn ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={avatarUrl}
                        alt=""
                        className="w-9 h-9 rounded border border-black/[0.08] dark:border-white/[0.08]"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#111827] dark:text-white truncate m-0">
                          {displayName}
                        </p>
                        <p className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] truncate m-0">
                          {userEmail}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="w-full py-2.5 rounded-md bg-[#6941F5] text-white text-xs font-medium flex items-center justify-center gap-2 no-underline shadow-xs"
                    >
                      <LayoutDashboard size={14} />
                      <span>Executive Dashboard</span>
                    </Link>

                    <button
                      onClick={handleSignOut}
                      className="w-full py-2 rounded-md text-[#A1303A] dark:text-red-400 hover:bg-[#FAEAEC] dark:hover:bg-red-950/20 text-xs font-medium border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#111827] transition cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div>
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="w-full py-2.5 rounded-md bg-[#6941F5] text-white text-xs font-medium flex items-center justify-center gap-2 no-underline shadow-xs"
                    >
                      <LogIn size={14} />
                      <span>Sign In to Hirevix</span>
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Notifications Drawer & Modal */}
      {showNotifications && (
        <>
          <NotificationCenterDrawer
            isOpen={notifDrawerOpen}
            onClose={() => setNotifDrawerOpen(false)}
          />
          <NotificationPermissionModal />
        </>
      )}
    </>
  );
}

export default Navigation15;
