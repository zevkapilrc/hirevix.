"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Target,
  FileText,
  Compass,
  Mic,
  X,
  Zap,
} from "lucide-react";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import toast from "react-hot-toast";

export function NotificationPermissionModal() {
  const { showPermissionPrompt, dismissPermissionPrompt, enablePushNotifications } = useNotificationStore();
  const authCtx = useFirebaseAuth();
  const userId = authCtx?.user?.uid || "default_user";
  const [subscribing, setSubscribing] = useState(false);

  if (!showPermissionPrompt) return null;

  const handleEnable = async () => {
    setSubscribing(true);
    try {
      const res = await enablePushNotifications(userId);
      if (res.success) {
        toast.success("Push notifications successfully activated!");
      } else {
        toast.error(res.error || "Unable to enable browser notifications.");
      }
    } catch (err: any) {
      toast.error("Failed to enable notifications.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={dismissPermissionPrompt}
          className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-6 text-left font-sans z-10"
        >
          {/* Close button */}
          <button
            onClick={dismissPermissionPrompt}
            className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 border-none bg-transparent cursor-pointer transition"
            aria-label="Close"
          >
            <X size={18} />
          </button>

          {/* Header Icon */}
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#6941F5]/10 text-[#17143F] flex items-center justify-center shadow-xs">
              <Bell size={24} className="animate-bounce" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#17143F] flex items-center gap-1">
                <Sparkles size={11} />
                <span>Personal Career Radar</span>
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 m-0">
                Stay Ahead with Hyrevix
              </h2>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed m-0">
            Enable timely, non-spam notifications to get real-time career intelligence tailored to your verified profile:
          </p>

          {/* Feature Benefit Points */}
          <div className="space-y-2.5 bg-slate-50/80 p-4 rounded-2xl border border-slate-100 text-xs text-slate-700">
            <div className="flex items-center gap-2.5 font-semibold">
              <Target size={15} className="text-emerald-600 shrink-0" />
              <span>High-match verified job openings (Match &gt; 80%)</span>
            </div>
            <div className="flex items-center gap-2.5 font-semibold">
              <FileText size={15} className="text-[#17143F] shrink-0" />
              <span>Instant alerts when resume ATS audits finish</span>
            </div>
            <div className="flex items-center gap-2.5 font-semibold">
              <Compass size={15} className="text-amber-600 shrink-0" />
              <span>90-Day career milestone & salary radar shifts</span>
            </div>
            <div className="flex items-center gap-2.5 font-semibold">
              <Mic size={15} className="text-purple-600 shrink-0" />
              <span>AI technical & behavioral mock interview ready</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
            <span>Zero-spam guarantee. Manage anytime in Settings.</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
            <button
              onClick={handleEnable}
              disabled={subscribing}
              className="w-full sm:flex-1 py-3 px-4 rounded-2xl bg-[#6941F5] hover:bg-[#601830] text-white text-xs font-bold transition-all shadow-md shadow-[#6941F5]/10/20 hover:scale-[1.02] active:scale-[0.98] cursor-pointer border-none flex items-center justify-center gap-2"
            >
              <Zap size={14} className="text-amber-300" />
              <span>{subscribing ? "Activating..." : "Enable Notifications"}</span>
            </button>

            <button
              onClick={dismissPermissionPrompt}
              className="w-full sm:w-auto py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer border-none"
            >
              Not Now
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
