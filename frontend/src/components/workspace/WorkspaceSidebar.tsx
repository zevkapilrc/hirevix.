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
      className="h-screen bg-[#FFFFFF] border-r border-[#E6E1EC] flex flex-col relative shrink-0 z-40 select-none shadow-sm text-[#28252D]"
    >
      {/* Toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-6 -right-3 w-6 h-6 rounded-full border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#F7F5F2] flex items-center justify-center text-[#7E778B] hover:text-[#28252D] transition-all z-50 shadow-sm cursor-pointer"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Brand */}
      <div className="h-[64px] px-5 flex items-center border-b border-[#E6E1EC] overflow-hidden shrink-0">
        <HirevixLogo showText={!collapsed} size="sm" showBadge={false} isDark={false} />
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
                  className="px-3 pb-1 pt-0.5 text-[10px] font-mono font-bold uppercase tracking-[0.12em] text-[#7E778B]"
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
                if (badge === "ATS") return "bg-[#FFFFFF] text-[#16A34A] border border-[#16A34A]/30";
                if (badge.includes("%")) return "bg-[#5F4A8B]/10 text-white border border-[#5F4A8B]/20";
                if (badge === "Live") return "bg-[#FFFFFF] text-[#5F4A8B] border border-[#D97706]/30";
                return "bg-[#F7F5F2]/40 text-[#28252D] border border-[#E6E1EC]";
              };

              return (
                <Link key={item.href} href={item.href} className="no-underline group relative">
                  <div
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 relative cursor-pointer ${
                      isActive
                        ? "text-white bg-[#5F4A8B]/8 font-semibold shadow-xs"
                        : "text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2]/50"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId={INDICATOR_ID}
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#5F4A8B]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}

                    <div className={`shrink-0 transition-all ${isActive ? "text-[#28252D]" : "text-[#7E778B] group-hover:text-[#28252D]"}`}>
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
                          <span className={`text-[13px] truncate ${isActive ? "text-[#28252D] font-semibold" : "font-medium text-[#28252D]"}`}>
                            {item.label}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {item.badge && (
                              <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full ${getBadgeClass(item.badge)}`}>
                                {item.badge}
                              </span>
                            )}
                            {!item.badge && item.shortcut && (
                              <span className="text-[10px] font-mono text-[#7E778B] bg-[#F7F5F2] px-1.5 py-0.5 rounded border border-[#E6E1EC]">
                                ⌘{item.shortcut}
                              </span>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Tooltip when collapsed */}
                    {collapsed && (
                      <div className="absolute left-full ml-3 px-3 py-1.5 bg-[#5F4A8B] border border-[#49376F] rounded-lg text-xs font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl z-50">
                        {item.label}
                        {item.badge && (
                          <span className="ml-1.5 text-[9px] bg-[#5F4A8B] text-white px-1.5 py-0.5 rounded-full">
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
            className="mx-3 mb-3 p-3.5 rounded-2xl bg-[#F7F5F2]/30 border border-[#E6E1EC]"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#7E778B] font-bold">Career Score</span>
              <span className="text-xs font-black text-[#28252D]">{careerScore}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#F7F5F2] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#5F4A8B] to-[#575163] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${careerScore}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </div>
            <div className="flex items-center justify-between mt-2 text-[10px]">
              <span className="text-[#7E778B] font-medium">ATS: <span className="font-bold text-[#28252D]">{atsScore}%</span></span>
              <span className="text-[#28252D] font-bold flex items-center gap-1">
                <Trophy size={11} />
                TOP 5%
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User section */}
      <div className="p-3 border-t border-[#E6E1EC] bg-[#FFFFFF] flex flex-col gap-2 shrink-0 relative">
        <div
          onClick={() => setProfileCardOpen(!profileCardOpen)}
          className="flex items-center gap-2.5 overflow-hidden p-1.5 rounded-xl hover:bg-[#F7F5F2]/40 transition-colors cursor-pointer"
          title="View profile card"
        >
          {/* Avatar with score ring */}
          <div className="relative w-8 h-8 shrink-0">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 32 32">
              <circle cx="16" cy="16" r="14" fill="transparent" stroke="#E6E1EC" strokeWidth="2.5" />
              <motion.circle
                cx="16" cy="16" r="14"
                fill="transparent"
                stroke="#000000"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 14}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 14 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 14 * (1 - careerScore / 100) }}
                transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold text-[#28252D]">{careerScore || "-"}</span>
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
                <p className="text-xs font-semibold text-[#28252D] truncate leading-snug">
                  {user?.displayName || "Candidate"}
                </p>
                <p className="text-[10px] text-[#28252D] font-medium">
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
            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#F7F5F2]/40 border border-[#E6E1EC] text-[10px] font-semibold text-[#7E778B] hover:text-[#DC2626] hover:bg-[#FFFFFF] hover:border-[#DC2626]/30 transition-all cursor-pointer uppercase tracking-wider"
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
