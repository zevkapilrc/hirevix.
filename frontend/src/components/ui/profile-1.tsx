"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  MapPin,
  Sparkles,
  ShieldCheck,
  Settings,
  LogOut,
  Edit3,
  LayoutDashboard,
  Bookmark,
  ChevronRight,
  Share2,
  CheckCircle2,
  X,
  Route,
  FileText,
  GraduationCap,
  CreditCard,
  HelpCircle,
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";

export interface Profile1Props {
  avatarUrl?: string;
  name?: string;
  handle?: string;
  role?: string;
  location?: string;
  email?: string;
  bio?: string;
  statusText?: string;
  isOnline?: boolean;
  tier?: "FREE" | "PRO" | "ELITE";
  stats?: Array<{
    label: string;
    value: string | number;
    sublabel?: string;
  }>;
  onEditProfile?: () => void;
  onSignOut?: () => void;
  onViewSettings?: () => void;
  onClose?: () => void;
  className?: string;
}

export function Profile1({
  avatarUrl: customAvatar,
  name: customName,
  handle: customHandle,
  role: customRole,
  location: customLocation,
  email: customEmail,
  bio: customBio,
  statusText = "Open to Opportunities",
  isOnline = true,
  tier = "PRO",
  stats: customStats,
  onEditProfile,
  onSignOut,
  onViewSettings,
  onClose,
  className = "",
}: Profile1Props) {
  const authStoreUser = useAuthStore((s) => s?.user);
  const clearAuthStore = useAuthStore((s) => s?.clearAuth);
  const authCtx = useFirebaseAuth();
  const user = authCtx?.user || authStoreUser;

  const profile = useCareerProfileStore((s) => s?.profile);

  const userEmail =
    customEmail ||
    user?.email ||
    profile?.personalInfo?.email ||
    "candidate@hirevix.ai";

  const displayName =
    customName ||
    (user as any)?.displayName ||
    profile?.personalInfo?.name ||
    userEmail.split("@")[0] ||
    "Kapil Dev";

  const handle =
    customHandle ||
    `@${userEmail.split("@")[0].toLowerCase().replace(/[^a-z0-9_]/g, "")}`;

  const role =
    customRole ||
    (Array.isArray(profile?.targetRoles) ? profile.targetRoles[0] : null) ||
    profile?.currentRole ||
    "Full-Stack Software Engineer";

  const location =
    customLocation ||
    profile?.personalInfo?.location ||
    (Array.isArray(profile?.preferredLocations)
      ? profile.preferredLocations[0]
      : null) ||
    "Bengaluru, IN";

  const bio =
    customBio ||
    profile?.personalInfo?.summary ||
    "Crafting scalable distributed architectures, deterministic ATS resumes, and AI-enabled product experiences.";

  const avatarUrl =
    customAvatar ||
    (user as any)?.photoURL ||
    profile?.profilePhoto ||
    undefined;

  const initials =
    displayName
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "HD";

  const stats = customStats || [
    { label: "ATS Score", value: "96%", sublabel: "Top 4%" },
    { label: "Readiness", value: "92%", sublabel: "Verified" },
    { label: "Pipeline", value: "8", sublabel: "Active" },
  ];

  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.origin + "/profile");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSignOutClick = async () => {
    if (onSignOut) {
      onSignOut();
      return;
    }
    try {
      if (authCtx?.signOut) await authCtx.signOut();
    } catch (e) {
      console.error("Sign out error", e);
    }
    try {
      if (clearAuthStore) clearAuthStore();
    } catch (e) {
      console.error("Clear auth store error", e);
    }
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.96 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`relative w-[280px] sm:w-[290px] rounded-2xl bg-[#FFFFFF] border border-[#E7E1DE] shadow-[0_16px_40px_-8px_rgba(23,20,24,0.14),0_4px_12px_rgba(23,20,24,0.06)] overflow-hidden text-left font-sans select-none ${className}`}
    >
      {/* ── 1. COMPACT USER IDENTITY HEADER ── */}
      <div className="p-3.5 bg-[#FAF8F6] border-b border-[#E7E1DE] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {/* Avatar with Online Dot */}
          <div className="relative w-9 h-9 shrink-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={displayName}
                className="w-9 h-9 rounded-full object-cover ring-1 ring-[#5F4A8B]/20 bg-[#FFFFFF]"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-[#F7F5F2] text-[#28252D] flex items-center justify-center text-xs font-bold tracking-tight ring-1 ring-[#5F4A8B]/20">
                {initials}
              </div>
            )}
            {isOnline && (
              <span
                className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white shadow-2xs"
                title="Active"
              />
            )}
          </div>

          {/* Name & Email */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="font-bold text-[13.5px] text-[#171418] truncate leading-snug">
                {displayName}
              </span>
              <ShieldCheck size={13} className="text-[#28252D] shrink-0" />
            </div>
            <p className="text-[11px] text-[#626262] truncate leading-tight mt-0.5 m-0">
              {userEmail}
            </p>
          </div>
        </div>

        {/* Current Plan Badge */}
        <span className="px-2 py-0.5 rounded-md bg-[#F7F5F2] text-[#28252D] border border-[#5F4A8B]/20 text-[9.5px] font-bold font-mono tracking-wider shrink-0 uppercase">
          {tier}
        </span>
      </div>

      {/* ── 2. QUICK TELEMETRY STRIP ── */}
      <div className="px-3.5 py-1.5 bg-[#FFFFFF] border-b border-[#E7E1DE] flex items-center justify-between text-[11px] text-[#626262]">
        <div className="flex items-center gap-1 font-medium text-[#171418]">
          <span className="text-[#8A8A8A]">ATS:</span>
          <span className="font-semibold text-[#28252D] font-mono">
            {stats?.[0]?.value || "96%"}
          </span>
        </div>
        <div className="h-3 w-[1px] bg-[#E7E1DE]" />
        <div className="flex items-center gap-1 font-medium text-[#171418]">
          <span className="text-[#8A8A8A]">Readiness:</span>
          <span className="font-semibold text-[#287A55] font-mono">
            {stats?.[1]?.value || "92%"}
          </span>
        </div>
        <div className="h-3 w-[1px] bg-[#E7E1DE]" />
        <div className="flex items-center gap-1 font-medium text-[#171418]">
          <span className="text-[#8A8A8A]">Rank:</span>
          <span className="font-semibold text-[#28252D] font-mono">
            Top 4%
          </span>
        </div>
      </div>

      {/* ── 3. EXACT 9 MENU DESTINATIONS ── */}
      <div className="p-1.5 space-y-0.5 bg-[#FFFFFF]">
        <Link
          href="/profile"
          onClick={onClose}
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium text-[#171418] hover:text-[#5F4A8B] hover:bg-[#FAF8F6] transition-colors no-underline group cursor-pointer"
        >
          <User size={13.5} className="text-[#28252D] shrink-0" />
          <span className="flex-1 font-semibold">Profile</span>
          <ChevronRight
            size={12}
            className="text-[#8A8A8A] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 transition-all"
          />
        </Link>

        <Link
          href="/career-dna"
          onClick={onClose}
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium text-[#171418] hover:text-[#5F4A8B] hover:bg-[#FAF8F6] transition-colors no-underline group cursor-pointer"
        >
          <Route size={13.5} className="text-[#28252D] shrink-0" />
          <span className="flex-1 font-semibold">Career Profile</span>
          <ChevronRight
            size={12}
            className="text-[#8A8A8A] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 transition-all"
          />
        </Link>

        <Link
          href="/resume/builder"
          onClick={onClose}
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium text-[#171418] hover:text-[#5F4A8B] hover:bg-[#FAF8F6] transition-colors no-underline group cursor-pointer"
        >
          <FileText size={13.5} className="text-[#28252D] shrink-0" />
          <span className="flex-1 font-semibold">My Resumes</span>
          <ChevronRight
            size={12}
            className="text-[#8A8A8A] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 transition-all"
          />
        </Link>

        <Link
          href="/saved-jobs"
          onClick={onClose}
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium text-[#171418] hover:text-[#5F4A8B] hover:bg-[#FAF8F6] transition-colors no-underline group cursor-pointer"
        >
          <Bookmark size={13.5} className="text-[#28252D] shrink-0" />
          <span className="flex-1 font-semibold">Saved Jobs</span>
          <ChevronRight
            size={12}
            className="text-[#8A8A8A] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 transition-all"
          />
        </Link>

        <Link
          href="/learning-hub"
          onClick={onClose}
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium text-[#171418] hover:text-[#5F4A8B] hover:bg-[#FAF8F6] transition-colors no-underline group cursor-pointer"
        >
          <GraduationCap size={13.5} className="text-[#28252D] shrink-0" />
          <span className="flex-1 font-semibold">Learning</span>
          <ChevronRight
            size={12}
            className="text-[#8A8A8A] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 transition-all"
          />
        </Link>

        <Link
          href="/settings"
          onClick={onClose}
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium text-[#171418] hover:text-[#5F4A8B] hover:bg-[#FAF8F6] transition-colors no-underline group cursor-pointer"
        >
          <Settings size={13.5} className="text-[#28252D] shrink-0" />
          <span className="flex-1 font-semibold">Settings</span>
          <ChevronRight
            size={12}
            className="text-[#8A8A8A] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 transition-all"
          />
        </Link>

        <Link
          href="/pricing"
          onClick={onClose}
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium text-[#171418] hover:text-[#5F4A8B] hover:bg-[#FAF8F6] transition-colors no-underline group cursor-pointer"
        >
          <CreditCard size={13.5} className="text-[#28252D] shrink-0" />
          <span className="flex-1 font-semibold">Subscription</span>
          <ChevronRight
            size={12}
            className="text-[#8A8A8A] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 transition-all"
          />
        </Link>

        <Link
          href="/about#faq"
          onClick={onClose}
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium text-[#171418] hover:text-[#5F4A8B] hover:bg-[#FAF8F6] transition-colors no-underline group cursor-pointer"
        >
          <HelpCircle size={13.5} className="text-[#28252D] shrink-0" />
          <span className="flex-1 font-semibold">Help</span>
          <ChevronRight
            size={12}
            className="text-[#8A8A8A] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 transition-all"
          />
        </Link>

        {/* Separator before Sign Out */}
        <div className="border-t border-[#E7E1DE] my-1 mx-1" />

        {/* Sign Out Action */}
        <button
          type="button"
          onClick={handleSignOutClick}
          className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-semibold text-[#DC2626] hover:bg-[#FDF0F0] transition-colors cursor-pointer border-none bg-transparent group text-left"
        >
          <LogOut size={13.5} className="text-[#DC2626] shrink-0" />
          <span className="flex-1 font-semibold">Sign Out</span>
          <ChevronRight
            size={12}
            className="text-rose-300 group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all"
          />
        </button>
      </div>
    </motion.div>
  );
}

export default Profile1;
