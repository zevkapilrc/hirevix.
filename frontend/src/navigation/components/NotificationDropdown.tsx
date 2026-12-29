"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import {
  Bell,
  Target,
  FileText,
  Compass,
  Mic,
  CreditCard,
  GraduationCap,
  ShieldCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  Settings,
  Trash2,
  X,
} from "lucide-react";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { AppNotification, NotificationType } from "@/src/types/notifications";

function getNotificationIcon(type: NotificationType) {
  if (type.startsWith("JOB_") || type === "NEW_JOB_MATCH" || type === "URGENT_JOB_MATCH") {
    return <Target size={15} className="text-[#247A57]" />;
  }
  if (type.startsWith("RESUME_")) {
    return <FileText size={15} className="text-[#6D44B8]" />;
  }
  if (type.includes("LEARNING") || type.includes("SKILL")) {
    return <GraduationCap size={15} className="text-[#6D44B8]" />;
  }
  if (type.includes("CAREER") || type.includes("GROWTH")) {
    return <Compass size={15} className="text-[#6D44B8]" />;
  }
  if (type.startsWith("INTERVIEW_")) {
    return <Mic size={15} className="text-[#4D5E8C]" />;
  }
  if (type.startsWith("PAYMENT_") || type.startsWith("SUBSCRIPTION_")) {
    return <CreditCard size={15} className="text-[#B8860B]" />;
  }
  if (type.includes("SECURITY") || type.includes("AUTH") || type.includes("LOGIN")) {
    return <ShieldCheck size={15} className="text-[#B34040]" />;
  }
  return <Bell size={15} className="text-[#6D44B8]" />;
}

function formatRelativeTime(dateString: string): string {
  try {
    const diffMs = Date.now() - new Date(dateString).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days}d ago`;
    return new Date(dateString).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  } catch {
    return "Recently";
  }
}

function groupByDate(list: AppNotification[]): Array<[string, AppNotification[]]> {
  const buckets: Record<string, AppNotification[]> = {
    Today: [],
    Yesterday: [],
    Earlier: [],
  };
  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startYesterday = startToday - 86400000;

  for (const n of list) {
    const ts = new Date(n.createdAt || n.sentAt).getTime();
    if (ts >= startToday) buckets.Today.push(n);
    else if (ts >= startYesterday) buckets.Yesterday.push(n);
    else buckets.Earlier.push(n);
  }

  return (Object.entries(buckets) as Array<[string, AppNotification[]]>).filter(
    ([, items]) => items.length > 0
  );
}

type FilterKey = "ALL" | "UNREAD" | "RESUME" | "JOBS" | "CAREER" | "LEARNING" | "BILLING";

const FILTER_OPTIONS: Array<{ key: FilterKey; label: string }> = [
  { key: "ALL", label: "All" },
  { key: "UNREAD", label: "Unread" },
  { key: "RESUME", label: "Resume" },
  { key: "JOBS", label: "Jobs" },
  { key: "CAREER", label: "Career" },
  { key: "LEARNING", label: "Learning" },
  { key: "BILLING", label: "Billing" },
];

interface NotificationDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFullDrawer?: () => void;
}

export function NotificationDropdown({
  isOpen,
  onClose,
  onOpenFullDrawer,
}: NotificationDropdownProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const {
    notifications,
    unreadCount,
    loading: isLoading,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotificationStore();

  const authCtx = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const userId = authCtx?.user?.uid || authStoreUser?.id || "";

  const [activeFilter, setActiveFilter] = useState<FilterKey>("ALL");

  useEffect(() => {
    if (isOpen && userId) {
      fetchNotifications(userId);
    }
  }, [isOpen, userId, fetchNotifications]);

  // Lock background scroll on mobile when open
  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return;
    const isMobile = window.innerWidth < 640;
    if (isMobile) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  // Close on outside click (excluding the bell trigger button)
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const bell = document.getElementById("hirevix-notification-bell");
      if (bell && bell.contains(e.target as Node)) return;
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      if (activeFilter === "UNREAD") return !n.isRead;
      if (activeFilter === "JOBS") {
        return n.type.startsWith("JOB_") || n.type === "NEW_JOB_MATCH" || n.type === "URGENT_JOB_MATCH";
      }
      if (activeFilter === "RESUME") return n.type.startsWith("RESUME_");
      if (activeFilter === "CAREER") {
        return n.type.includes("CAREER") || n.type.includes("INTERVIEW") || n.type.includes("GROWTH");
      }
      if (activeFilter === "LEARNING") return n.type.includes("LEARNING") || n.type.includes("SKILL");
      if (activeFilter === "BILLING") {
        return n.type.startsWith("PAYMENT_") || n.type.startsWith("SUBSCRIPTION_");
      }
      return true;
    });
  }, [notifications, activeFilter]);

  const grouped = useMemo(
    () => groupByDate(filteredNotifications.slice(0, 10)),
    [filteredNotifications]
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="sm:hidden fixed inset-0 z-[998] bg-[#141218]/45 backdrop-blur-xs"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div
        ref={panelRef}
        role="menu"
        aria-label="Notifications"
        aria-hidden={!isOpen}
        className={`fixed sm:absolute inset-x-0 bottom-0 sm:inset-auto sm:right-0 sm:top-full sm:pt-2 z-[999] sm:z-50 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[400px] sm:max-w-[calc(100vw-2rem)] ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible"
            : "opacity-0 translate-y-4 sm:-translate-y-1.5 sm:scale-[0.985] pointer-events-none invisible"
        }`}
      >
        <div className="bg-[#FFFFFF] rounded-t-[24px] sm:rounded-[16px] border border-[#E6E1EC] shadow-[0_24px_56px_-14px_rgba(20,18,24,0.22)] overflow-hidden flex flex-col max-h-[85dvh] sm:max-h-[520px] pb-[env(safe-area-inset-bottom)] sm:pb-0 text-[#28252D]">
          {/* Mobile Drag Handle */}
          <div className="sm:hidden pt-2.5 pb-1.5 flex justify-center shrink-0 bg-[#174C3C]">
            <div className="w-10 h-1 rounded-full bg-white/30" />
          </div>

          {/* ── Header ── */}
          <div className="px-4 sm:px-5 py-3.5 border-b border-[#113A2E]/15 sm:border-[#E6E1EC] flex items-center justify-between gap-3 shrink-0 bg-[#174C3C] sm:bg-[#FAF8FC] text-white sm:text-[#28252D]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center w-8 h-8 sm:w-7 sm:h-7 rounded-xl sm:rounded-lg bg-white/15 sm:bg-[#ECFDF5] text-white sm:text-[#174C3C] shrink-0">
                <Bell size={15} strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[15px] sm:text-[13px] font-bold sm:font-semibold font-heading text-white sm:text-[#28252D] truncate">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/20 sm:bg-[#174C3C] text-white tabular-nums shrink-0">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <p className="sm:hidden text-[11px] text-white/75 m-0 truncate">
                  Real-time updates &amp; alerts
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {unreadCount > 0 && userId && (
                <button
                  type="button"
                  onClick={() => markAllAsRead(userId)}
                  className="text-[11px] font-semibold text-white sm:text-[#174C3C] bg-white/15 sm:bg-transparent hover:bg-white/25 sm:hover:underline px-2.5 py-1.5 sm:p-0 rounded-lg cursor-pointer flex items-center gap-1 border-none whitespace-nowrap transition"
                >
                  <Check size={12} strokeWidth={2.2} />
                  <span>Mark all</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notifications"
                className="sm:hidden w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white cursor-pointer transition"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* ── Filter Pills ── */}
          <div className="px-4 py-2.5 border-b border-[#E6E1EC]/70 flex items-center gap-1.5 overflow-x-auto no-scrollbar overscroll-x-contain shrink-0 bg-white">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setActiveFilter(opt.key)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer select-none whitespace-nowrap shrink-0 border ${
                  activeFilter === opt.key
                    ? "bg-[#174C3C] border-[#174C3C] text-white shadow-2xs"
                    : "bg-[#F7F5F2] border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:border-[#CFC7DC]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* ── Grouped Notifications List ── */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-2.5 py-2 space-y-3 custom-scrollbar">
            {isLoading && filteredNotifications.length === 0 ? (
              <div className="space-y-2 p-2" aria-label="Loading notifications">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl bg-[#F7F5F2] animate-pulse">
                    <div className="w-8 h-8 rounded-lg bg-[#E6E1EC] shrink-0" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 w-2/3 rounded bg-[#E6E1EC]" />
                      <div className="h-2.5 w-full rounded bg-[#EFEBF5]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredNotifications.length === 0 ? (
              <div className="py-10 px-4 text-center space-y-2">
                <div className="w-11 h-11 rounded-full bg-[#EEE8FA] border border-[#D9CEE6] flex items-center justify-center mx-auto text-[#6D44B8]">
                  <CheckCircle2 size={19} />
                </div>
                <div className="text-[13.5px] font-semibold text-[#28252D]">
                  All caught up
                </div>
                <p className="text-[12px] text-[#575163] max-w-[240px] mx-auto m-0">
                  {activeFilter === "ALL"
                    ? "No notifications yet. Activity updates will appear here."
                    : "No notifications in this category right now."}
                </p>
              </div>
            ) : (
              grouped.map(([groupLabel, items]) => (
                <div key={groupLabel} className="space-y-1">
                  <div className="px-2.5 pt-1 text-[10px] font-mono uppercase tracking-[0.12em] text-[#7E778B]">
                    {groupLabel}
                  </div>
                  {items.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => !n.isRead && markAsRead(n.id)}
                      className={`group flex items-start gap-3 p-2.5 rounded-xl transition-colors cursor-pointer border ${
                        !n.isRead
                          ? "bg-[#EEE8FA]/45 border-[#D9CEE6]/80 hover:bg-[#EEE8FA]/70"
                          : "bg-white border-transparent hover:bg-[#F7F5F2]"
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-center shrink-0 mt-0.5">
                        {getNotificationIcon(n.type)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`text-[12.5px] leading-snug line-clamp-1 ${
                              !n.isRead ? "font-semibold text-[#28252D]" : "font-medium text-[#575163]"
                            }`}
                          >
                            {n.title}
                          </span>
                          <span className="text-[10px] text-[#7E778B] shrink-0 whitespace-nowrap mt-0.5">
                            {formatRelativeTime(n.createdAt)}
                          </span>
                        </div>

                        <p className="text-[11.5px] text-[#575163] line-clamp-2 mt-0.5 mb-0 leading-relaxed">
                          {n.message}
                        </p>

                        <div className="flex items-center justify-between gap-2 mt-1.5">
                          {n.actionUrl ? (
                            <Link
                              href={n.actionUrl}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (!n.isRead) markAsRead(n.id, userId);
                                onClose();
                              }}
                              className="text-[11px] font-semibold text-[#6D44B8] hover:underline inline-flex items-center gap-0.5 no-underline"
                            >
                              <span>View details</span>
                              <ChevronRight size={11} />
                            </Link>
                          ) : (
                            <span />
                          )}

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteNotification?.(n.id, userId);
                            }}
                            aria-label="Delete notification"
                            className="p-1 rounded-md text-[#AEA7BA] hover:text-[#B34040] hover:bg-[#FCEEEE] transition-colors cursor-pointer bg-transparent border-none opacity-80 sm:opacity-0 sm:group-hover:opacity-100"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>

                      {!n.isRead && (
                        <span
                          className="w-2 h-2 rounded-full bg-[#6D44B8] shrink-0 mt-1.5"
                          aria-label="Unread"
                        />
                      )}
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>

          {/* ── Footer Bar ── */}
          <div className="px-4 sm:px-5 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] sm:pb-3 border-t border-[#E6E1EC] bg-[#FAF8FC] flex items-center justify-between text-[12px] shrink-0">
            <Link
              href="/notifications"
              onClick={onClose}
              className="text-[#575163] hover:text-[#28252D] flex items-center gap-1.5 transition-colors no-underline font-medium"
            >
              <Settings size={13} />
              <span>Preferences</span>
            </Link>

            {onOpenFullDrawer ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenFullDrawer();
                }}
                className="font-semibold text-[#6D44B8] hover:text-[#5B34A3] hover:underline cursor-pointer bg-transparent border-none p-0 inline-flex items-center gap-1"
              >
                <span>Open Center</span>
                <ChevronRight size={13} />
              </button>
            ) : (
              <Link
                href="/notifications"
                onClick={onClose}
                className="font-semibold text-[#6D44B8] hover:text-[#5B34A3] hover:underline no-underline inline-flex items-center gap-1"
              >
                <span>View All</span>
                <ChevronRight size={13} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default NotificationDropdown;
