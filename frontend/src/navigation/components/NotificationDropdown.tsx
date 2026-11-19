"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Bell,
  Target,
  FileText,
  Compass,
  Mic,
  Check,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Settings,
} from "lucide-react";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { AppNotification, NotificationType } from "@/src/types/notifications";

function getNotificationIcon(type: NotificationType) {
  if (type.startsWith("JOB_")) return <Target size={15} className="text-[#17143F]" />;
  if (type.startsWith("RESUME_")) return <FileText size={15} className="text-[#17143F]" />;
  if (type.includes("CAREER") || type.includes("SKILL") || type.includes("GROWTH"))
    return <Compass size={15} className="text-[#17143F]" />;
  if (type.startsWith("INTERVIEW_")) return <Mic size={15} className="text-[#17143F]" />;
  return <Bell size={15} className="text-[#17143F]" />;
}

function formatRelativeTime(dateString: string): string {
  try {
    const diffMs = Date.now() - new Date(dateString).getTime();
    const mins = Math.floor(diffMs / (1000 * 60));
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
    fetchNotifications,
    markAsRead,
    markAllAsRead,
  } = useNotificationStore();

  const authCtx = useFirebaseAuth();
  const userId = authCtx?.user?.uid || "default_user";

  const [activeFilter, setActiveFilter] = useState<"ALL" | "JOBS" | "RESUME" | "INTERVIEW" | "CAREER">("ALL");

  useEffect(() => {
    if (isOpen) {
      fetchNotifications(userId);
    }
  }, [isOpen, userId, fetchNotifications]);

  // Close on outside click (excluding the bell trigger button)
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      const bell = document.getElementById("hirevix-notification-bell");
      if (bell && bell.contains(e.target as Node)) {
        return;
      }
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
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filteredNotifications = notifications.filter((n) => {
    if (activeFilter === "JOBS") return n.type.startsWith("JOB_") || n.type === "NEW_JOB_MATCH" || n.type === "URGENT_JOB_MATCH";
    if (activeFilter === "RESUME") return n.type.startsWith("RESUME_");
    if (activeFilter === "INTERVIEW") return n.type.startsWith("INTERVIEW_");
    if (activeFilter === "CAREER") return n.type.includes("CAREER") || n.type.includes("SKILL") || n.type.includes("GROWTH");
    return true;
  });

  return (
    <div
      ref={panelRef}
      role="menu"
      aria-hidden={!isOpen}
      className={`absolute right-0 top-full pt-2 z-50 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible"
          : "opacity-0 -translate-y-1.5 scale-[0.985] pointer-events-none invisible"
      }`}
      style={{
        width: "380px",
        maxWidth: "calc(100vw - 2rem)",
      }}
    >
      <div
        style={{
          boxShadow:
            "0 20px 48px -12px rgba(37, 35, 38, 0.14), 0 4px 16px -4px rgba(0, 0, 0, 0.04)",
        }}
        className="bg-[#FFFCF7] rounded-[16px] border border-[#E7E3F5] p-5 overflow-hidden transition-all duration-200 select-none text-[#1B1535]"
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E7E3F5]">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold tracking-[0.08em] text-[#6B6585] uppercase">
              Notifications
            </span>
            {unreadCount > 0 && (
              <span className="text-[9.5px] font-bold px-1.5 py-0.2 rounded-full bg-[#FAF8FF] text-[#6B6585] border border-[#E7E3F5]/50">
                {unreadCount} new
              </span>
            )}
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => markAllAsRead(userId)}
              className="text-[11.5px] font-semibold text-[#17143F] hover:underline cursor-pointer flex items-center gap-1"
            >
              <Check size={12} strokeWidth={2.2} />
              <span>Mark all read</span>
            </button>
          )}
        </div>

        {/* ── Filter Pills ── */}
        <div className="flex items-center gap-1.5 py-2.5 overflow-x-auto scrollbar-none">
          {(["ALL", "RESUME", "JOBS", "INTERVIEW", "CAREER"] as const).map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer select-none whitespace-nowrap ${
                activeFilter === filter
                  ? "bg-[#6941F5] text-white font-bold border border-[#6941F5] shadow-xs"
                  : "bg-[#EEE9E0] text-[#6B6585] hover:text-[#1B1535] hover:bg-[#FFFCF7] border border-[#E7E3F5]"
              }`}
            >
              {filter === "ALL" ? "All" : filter.charAt(0) + filter.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        {/* ── Notifications List ── */}
        <div className="max-h-[250px] overflow-y-auto divide-y divide-[#E7E3F5] pr-1 space-y-0.5">
          {filteredNotifications.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-[#EEE9E0] border border-[#E7E3F5] flex items-center justify-center mx-auto text-[#6B6585]">
                <CheckCircle2 size={18} />
              </div>
              <div className="text-[13px] font-semibold text-[#1B1535]">
                All caught up
              </div>
              <p className="text-[11.5px] text-[#6B6585] max-w-[220px] mx-auto">
                No active notifications in this category right now.
              </p>
            </div>
          ) : (
            filteredNotifications.slice(0, 5).map((n) => (
              <div
                key={n.id}
                onClick={() => !n.isRead && markAsRead(n.id)}
                className={`flex items-start gap-3 p-2.5 rounded-[9px] hover:bg-[#EEE9E0] transition-colors cursor-pointer ${
                  !n.isRead ? "bg-[#EEE9E0]/60" : ""
                }`}
              >
                <div className="w-8 h-8 rounded-[8px] bg-[#FFFCF7] border border-[#E7E3F5] flex items-center justify-center shrink-0 mt-0.5">
                  {getNotificationIcon(n.type)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[12.5px] font-semibold text-[#1B1535] truncate">
                      {n.title}
                    </span>
                    <span className="text-[10px] text-[#6B6585] shrink-0">
                      {formatRelativeTime(n.createdAt)}
                    </span>
                  </div>

                  <p className="text-[11.5px] text-[#6B6585] line-clamp-1 mt-0.5">
                    {n.message}
                  </p>

                  {n.actionUrl && (
                    <Link
                      href={n.actionUrl}
                      onClick={onClose}
                      className="text-[11px] font-semibold text-[#17143F] hover:underline inline-flex items-center gap-1 mt-1"
                    >
                      <span>View details</span>
                      <ChevronRight size={10} />
                    </Link>
                  )}
                </div>

                {!n.isRead && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5] shrink-0 mt-2" />
                )}
              </div>
            ))
          )}
        </div>

        {/* ── Footer Link ── */}
        <div className="pt-2.5 mt-2 border-t border-[#E7E3F5] flex items-center justify-between text-[11.5px]">
          <Link
            href="/notifications"
            onClick={onClose}
            className="text-[#6B6585] hover:text-[#17143F] flex items-center gap-1 transition-colors no-underline"
          >
            <Settings size={12} />
            <span>Preferences</span>
          </Link>
          {onOpenFullDrawer ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullDrawer();
              }}
              className="font-semibold text-[#17143F] hover:underline cursor-pointer bg-transparent border-none"
            >
              Open Center →
            </button>
          ) : (
            <Link
              href="/notifications"
              onClick={onClose}
              className="font-semibold text-[#17143F] hover:underline no-underline"
            >
              View All →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default NotificationDropdown;
