"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, FileText, Compass, Target,
  Mic, GraduationCap, Settings, ChevronLeft, ChevronRight,
  Sparkles, LogOut, Trophy
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { Profile1 } from "@/src/components/profile-1";

/* ─── Nav Structure ─────────────────────────── */
const NAV_GROUPS = [
  {
    label: "Career Intelligence",
    items: [
      { icon: LayoutDashboard, label: "Overview",       href: "/dashboard",       shortcut: "D", badge: null },
      { icon: FileText,        label: "Resume Forge",    href: "/resume-ai",       shortcut: "R", badge: "ATS" },
      { icon: Compass,         label: "Career Path",     href: "/career-path",     shortcut: "C", badge: "Path" },
      { icon: Target,          label: "Job Matches",     href: "/job-matches",     shortcut: "M", badge: "87%" },
      { icon: GraduationCap,   label: "Growth Path",     href: "/learning-hub",    shortcut: "G", badge: null },
      { icon: Mic,             label: "Interview Arena", href: "/interview",       shortcut: "I", badge: "Live" },
    ],
  },
  {
    label: "Preferences",
    items: [
      { icon: Settings,        label: "Settings",        href: "/settings",        shortcut: "S", badge: null },
    ],
  },
];

const INDICATOR_ID = "sidebarActive";

export function WorkspaceSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [profileCardOpen, setProfileCardOpen] = useState(false);
  const pathname = usePathname();
  const { resumeData } = useResume();
  const { profile } = useCareerProfileStore();
  const { user, signOut } = useFirebaseAuth();

  const careerScore = profile?.careerReadiness || resumeData?.scores?.careerReadiness || resumeData?.score || 87;
  const atsScore    = profile?.atsScore || resumeData?.scores?.ats || 91;

  return (
    <motion.div
      animate={{ width: collapsed ? 72 : 256 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="h-screen bg-[#FFFCF7] border-r border-[#E7E3F5] flex flex-col relative shrink-0 z-40 select-none shadow-sm text-[#1B1535]"
    >
      {/* Toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-6 -right-3 w-6 h-6 rounded-full border border-[#E7E3F5] bg-[#FFFCF7] hover:bg-[#EEE9E0] flex items-center justify-center text-[#6B6585] hover:text-[#1B1535] transition-all z-50 shadow-sm cursor-pointer"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Brand */}
      <div className="h-[64px] px-5 flex items-center border-b border-[#E7E3F5] overflow-hidden shrink-0">
        <HirevixLogo showText={!collapsed} size="sm" showBadge={false} iconColor="#102844" />
      </div>

      {/* Nav groups */}
      <div className="flex-1 py-4 px-3 flex flex-col gap-4 overflow-y-auto scrollbar-none">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col gap-1">
            <AnimatePresence mode="wait">
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-3 pb-1 pt-0.5 text-[10px] font-mono font-bold uppercase tracking-[0.12em] text-[#6B6585]"
                >
                  {group.label}
                </motion.div>
              )}
            </AnimatePresence>

            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));

              // Semantic badge colors
              const getBadgeClass = (badge: string | null) => {
                if (!badge) return "";
                if (badge === "ATS") return "bg-[#FAF8FF] text-[#16A34A] border border-[#16A34A]/30";
                if (badge.includes("%")) return "bg-[#6941F5]/10 text-[#17143F] border border-[#6941F5]/20";
                if (badge === "Live") return "bg-[#FAF8FF] text-[#D97706] border border-[#D97706]/30";
                return "bg-[#EEE9E0]/40 text-[#17143F] border border-[#E7E3F5]";
              };

              return (
                <Link key={item.href} href={item.href} className="no-underline group relative">
                  <div
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 relative cursor-pointer ${
                      isActive
                        ? "text-[#17143F] bg-[#6941F5]/8 font-semibold shadow-xs"
                        : "text-[#6B6585] hover:text-[#1B1535] hover:bg-[#EEE9E0]/50"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId={INDICATOR_ID}
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#6941F5]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}

                    <div className={`shrink-0 transition-all ${isActive ? "text-[#17143F]" : "text-[#6B6585] group-hover:text-[#1B1535]"}`}>
                      <Icon size={17} strokeWidth={isActive ? 2.2 : 1.8} />
                    </div>

                    <AnimatePresence mode="wait">
                      {!collapsed && (
                        <motion.div
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -6 }}
                          transition={{ duration: 0.15 }}
                          className="flex-1 flex items-center justify-between min-w-0"
                        >
                          <span className={`text-[13px] truncate ${isActive ? "text-[#17143F] font-semibold" : "font-medium text-[#1B1535]"}`}>
                            {item.label}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {item.badge && (
                              <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full ${getBadgeClass(item.badge)}`}>
                                {item.badge}
                              </span>
                            )}
                            {!item.badge && item.shortcut && (
                              <span className="text-[10px] font-mono text-[#6B6585] bg-[#EEE9E0] px-1.5 py-0.5 rounded border border-[#E7E3F5]">
                                ⌘{item.shortcut}
                              </span>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Tooltip when collapsed */}
                    {collapsed && (
                      <div className="absolute left-full ml-3 px-3 py-1.5 bg-[#1B1535] border border-[#6941F5] rounded-lg text-xs font-medium text-[#FFFCF7] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl z-50">
                        {item.label}
                        {item.badge && (
                          <span className="ml-1.5 text-[9px] bg-[#6941F5] text-[#FFFCF7] px-1.5 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Career Score mini display */}
      <AnimatePresence>
        {!collapsed && careerScore > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mx-3 mb-3 p-3.5 rounded-2xl bg-[#EEE9E0]/30 border border-[#E7E3F5]"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#6B6585] font-bold">Career Score</span>
              <span className="text-xs font-black text-[#1B1535]">{careerScore}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#EEE9E0] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#6941F5] to-[#6B6585] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${careerScore}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </div>
            <div className="flex items-center justify-between mt-2 text-[10px]">
              <span className="text-[#6B6585] font-medium">ATS: <span className="font-bold text-[#1B1535]">{atsScore}%</span></span>
              <span className="text-[#17143F] font-bold flex items-center gap-1">
                <Trophy size={11} />
                TOP 5%
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User section */}
      <div className="p-3 border-t border-[#E7E3F5] bg-[#FFFCF7] flex flex-col gap-2 shrink-0 relative">
        <div
          onClick={() => setProfileCardOpen(!profileCardOpen)}
          className="flex items-center gap-2.5 overflow-hidden p-1.5 rounded-xl hover:bg-[#EEE9E0]/40 transition-colors cursor-pointer"
          title="View profile card"
        >
          {/* Avatar with score ring */}
          <div className="relative w-8 h-8 shrink-0">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 32 32">
              <circle cx="16" cy="16" r="14" fill="transparent" stroke="#E7E3F5" strokeWidth="2.5" />
              <motion.circle
                cx="16" cy="16" r="14"
                fill="transparent"
                stroke="#102844"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 14}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 14 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 14 * (1 - careerScore / 100) }}
                transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold text-[#1B1535]">{careerScore || "-"}</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="flex-1 min-w-0"
              >
                <p className="text-xs font-semibold text-[#1B1535] truncate leading-snug">
                  {user?.displayName || "Candidate"}
                </p>
                <p className="text-[10px] text-[#17143F] font-medium">
                  ✦ Pro Member
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile1 Popover Card */}
        <AnimatePresence>
          {profileCardOpen && (
            <div className="absolute bottom-16 left-3 sm:left-4 z-50 w-[280px] sm:w-[290px]">
              <Profile1
                avatarUrl={(user as any)?.photoURL || (profile as any)?.personalInfo?.avatar || undefined}
                name={user?.displayName || "Alex Chen"}
                handle={`@${(user?.email ? user.email.split("@")[0] : "alexchen")}`}
                role={profile?.targetRoles?.[0] || profile?.currentRole || "Senior Software Engineer"}
                location={profile?.personalInfo?.location || "Bengaluru, IN · Hybrid"}
                email={user?.email || "alex.chen@hirevix.io"}
                bio={profile?.personalInfo?.bio || profile?.summary || "Specializing in distributed systems, modern web apps, and machine learning infrastructure."}
                tier="PRO"
                isOnline={true}
                statusText="Pro Candidate"
                stats={[
                  { label: "Career Score", value: `${careerScore}%`, sublabel: "Top 5%" },
                  { label: "ATS Score", value: `${atsScore}%`, sublabel: "Verified" },
                  { label: "Active Path", value: "Level 4", sublabel: "Target" },
                ]}
                onEditProfile={() => setProfileCardOpen(false)}
                onViewSettings={() => setProfileCardOpen(false)}
                onSignOut={() => { setProfileCardOpen(false); signOut(); }}
                onClose={() => setProfileCardOpen(false)}
              />
            </div>
          )}
        </AnimatePresence>

        {!collapsed && (
          <button
            onClick={() => signOut()}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#EEE9E0]/40 border border-[#E7E3F5] text-[10px] font-semibold text-[#6B6585] hover:text-[#DC2626] hover:bg-[#FAF8FF] hover:border-[#DC2626]/30 transition-all cursor-pointer uppercase tracking-wider"
          >
            <LogOut size={11} />
            Sign Out
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default WorkspaceSidebar;
