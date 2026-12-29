"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  CheckCircle2,
  X,
  Target,
  FileText,
  Compass,
  Mic,
  CreditCard,
  ShieldCheck,
  Clock,
  Trash2,
  Settings,
  ExternalLink,
  Zap,
  Check,
  AlertCircle,
} from "lucide-react";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { AppNotification, NotificationType } from "@/src/types/notifications";

function getNotificationIcon(type: NotificationType) {
  if (type.startsWith("JOB_")) return <Target size={15} className="text-emerald-600" />;
  if (type.startsWith("RESUME_")) return <FileText size={15} className="text-[#28252D]" />;
  if (type.includes("CAREER") || type.includes("SKILL") || type.includes("GROWTH"))
    return <Compass size={15} className="text-amber-600" />;
  if (type.startsWith("INTERVIEW_")) return <Mic size={15} className="text-forest-600" />;
  if (type.startsWith("PAYMENT_") || type.startsWith("SUBSCRIPTION_"))
    return <CreditCard size={15} className="text-[#5F4A8B]" />;
  return <Bell size={15} className="text-[#7E778B]" />;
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
    return new Date(dateString).toLocaleDateString("en-IN", { month: "short", day: "numeric" });
  } catch {
    return "Recently";
  }
}

interface NotificationCenterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationCenterDrawer({ isOpen, onClose }: NotificationCenterDrawerProps) {
  const {
    notifications,
    unreadCount,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotificationStore();

  const authCtx = useFirebaseAuth();
  const userId = authCtx?.user?.uid || "default_user";

  const [activeFilter, setActiveFilter] = useState<"ALL" | "JOBS" | "RESUME" | "CAREER" | "INTERVIEW">("ALL");

  useEffect(() => {
    if (isOpen) {
      fetchNotifications(userId);
    }
  }, [isOpen, userId, fetchNotifications]);

  // Lock body scroll & close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const filteredNotifications = notifications.filter((n) => {
    if (activeFilter === "JOBS") return n.type.startsWith("JOB_");
    if (activeFilter === "RESUME") return n.type.startsWith("RESUME_");
    if (activeFilter === "CAREER")
      return n.type.includes("CAREER") || n.type.includes("SKILL") || n.type.includes("GROWTH");
    if (activeFilter === "INTERVIEW") return n.type.startsWith("INTERVIEW_");
    return true;
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 "
          />

          {/* Slide-in Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative w-full max-w-md bg-[#FFFFFF] h-full shadow-2xl border-l border-[#E6E1EC] flex flex-col z-10 font-sans"
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-[#E6E1EC] bg-gradient-to-r from-slate-50/80 to-[#FFFFFF] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#5F4A8B]/10 text-[#5F4A8B] flex items-center justify-center font-bold">
                  <Bell size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-black text-[#28252D] m-0 flex items-center gap-2">
                    <span>Career Intelligence Hub</span>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.2 rounded-full bg-[#5F4A8B] text-white text-[10px] font-bold">
                        {unreadCount} new
                      </span>
                    )}
                  </h3>
                  <p className="text-[11px] text-[#7E778B] m-0">Real-time alerts & matched insights</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {unreadCount > 0 && (
                  <button
                    onClick={() => markAllAsRead(userId)}
                    className="text-[11px] font-bold text-[#28252D] hover:underline px-2 py-1 rounded-lg hover:bg-[#FFFFFF] transition border-none bg-transparent cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full text-[#7E778B] hover:text-[#575163] hover:bg-[#FFFFFF] border-none bg-transparent cursor-pointer transition"
                  aria-label="Close Notification Center"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="px-4 py-2.5 border-b border-[#E6E1EC] bg-slate-50/50 flex items-center gap-1.5 overflow-x-auto text-xs font-bold scrollbar-none">
              {[
                { id: "ALL", label: "All" },
                { id: "JOBS", label: "Job Radar" },
                { id: "RESUME", label: "Resume" },
                { id: "CAREER", label: "Career Path" },
                { id: "INTERVIEW", label: "Interview" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  className={`px-3 py-1 rounded-xl whitespace-nowrap transition cursor-pointer border text-xs font-semibold ${
                    activeFilter === tab.id
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-2xs"
                      : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC] hover:border-[#E6E1EC]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Notification List */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#E6E1EC] p-2">
              {filteredNotifications.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFFFFF] text-[#7E778B] flex items-center justify-center">
                    <Bell size={24} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#575163] m-0">You&apos;re All Caught Up</p>
                    <p className="text-[11px] text-[#7E778B] m-0">
                      New career matches, resume results, and radar updates will appear here.
                    </p>
                  </div>
                </div>
              ) : (
                filteredNotifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-3.5 rounded-2xl transition-all flex items-start gap-3 relative group ${
                      !notif.isRead ? "bg-[#5F4A8B]/4 border border-[#5F4A8B]/15 my-1" : "hover:bg-[#FFFFFF]"
                    }`}
                  >
                    {/* Unread Indicator */}
                    {!notif.isRead && (
                      <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#5F4A8B] ring-2 ring-white" />
                    )}

                    {/* Icon */}
                    <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs shrink-0 mt-0.5">
                      {getNotificationIcon(notif.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between pr-4">
                        <h4 className="text-xs font-bold text-[#28252D] leading-tight m-0 truncate">
                          {notif.title}
                        </h4>
                      </div>

                      <p className="text-xs text-[#7E778B] leading-relaxed m-0">{notif.message}</p>

                      <div className="flex items-center justify-between pt-1.5">
                        <span className="text-[10px] font-mono text-[#7E778B]">
                          {formatRelativeTime(notif.sentAt || notif.createdAt)}
                        </span>

                        <div className="flex items-center gap-2">
                          {notif.actionUrl ? (
                            <Link
                              href={notif.actionUrl}
                              onClick={() => {
                                markAsRead(notif.id, userId);
                                onClose();
                              }}
                              className="text-[11px] font-bold text-[#28252D] hover:underline flex items-center gap-1 no-underline"
                            >
                              <span>Explore</span>
                              <ExternalLink size={11} />
                            </Link>
                          ) : (
                            <span />
                          )}

                          <button
                            onClick={() => deleteNotification(notif.id, userId)}
                            className="p-1 rounded text-[#575163] hover:text-[#B74747] border-none bg-transparent cursor-pointer transition opacity-0 group-hover:opacity-100"
                            title="Delete notification"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-[#E6E1EC] bg-slate-50/80 flex items-center justify-between text-xs text-[#7E778B]">
              <Link
                href="/notifications"
                onClick={onClose}
                className="flex items-center gap-1.5 font-bold text-[#575163] hover:text-[#5F4A8B] transition no-underline"
              >
                <Settings size={13} />
                <span>Open Notification Center</span>
              </Link>

              <span className="text-[10px] text-[#7E778B] font-mono">Zero-Spam Safe</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
