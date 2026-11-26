"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Sparkles,
  Bell,
  User,
  LogOut,
  Settings,
  CreditCard,
  Search,
  Menu,
  X,
  ChevronDown,
  CheckCircle2,
  Briefcase,
  FileText,
  Compass,
  Mic,
  LayoutDashboard,
  ExternalLink,
  ShieldCheck,
  ArrowLeft
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import GlobalCommandPalette from "@/src/components/shared/GlobalCommandPalette";
import HelixAICopilotDrawer from "@/src/components/shared/HelixAICopilotDrawer";
import { Profile1 } from "@/src/components/profile-1";

interface DashboardHeaderProps {
  onOpenCopilot?: () => void;
}

export default function DashboardHeader({ onOpenCopilot }: DashboardHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  const authStoreUser = useAuthStore((s) => s.user);
  const clearAuthStore = useAuthStore((s) => s.clearAuth);
  const authCtx = useFirebaseAuth();
  const user = authCtx?.user || authStoreUser;

  const { profile } = useCareerProfileStore();
  const { savedJobs } = useSavedJobsStore();

  const [commandOpen, setCommandOpen] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const userEmail = user?.email || "candidate@hyrevix.ai";
  const displayName = profile?.personalInfo?.name || (user as any)?.displayName || userEmail.split("@")[0] || "Candidate";
  const avatarUrl = (user as any)?.photoURL || `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(userEmail)}`;

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    try { if (authCtx?.signOut) await authCtx.signOut(); } catch {}
    try { if (clearAuthStore) clearAuthStore(); } catch {}
    router.push("/login");
  };

  const navLinks = [
    { label: "Resume", href: "/resume-ai" },
    { label: "Career Path", href: "/career-path" },
    { label: "Jobs", href: "/job-match" },
    { label: "Interview", href: "/interview" },
  ];

  const handleTriggerCopilot = () => {
    if (onOpenCopilot) {
      onOpenCopilot();
    } else {
      setCopilotOpen(true);
    }
  };

  return (
    <>
      <GlobalCommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenHelix={handleTriggerCopilot}
      />
      <HelixAICopilotDrawer
        isOpen={copilotOpen}
        onClose={() => setCopilotOpen(false)}
      />

      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E8E5E2] transition-all">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between gap-4">
          
          {/* Left: Brand Logo & Desktop Nav */}
          <div className="flex items-center gap-3 sm:gap-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#E8E5E2] bg-[#FAF9F7] hover:bg-[#F2F0EB] text-[#51607A] hover:text-[#111827] text-xs font-bold transition no-underline shadow-2xs group"
              title="Close Dashboard / Exit to Home"
            >
              <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" />
              <span className="hidden sm:inline">Exit</span>
            </Link>

            <Link href="/" className="no-underline flex items-center gap-2 select-none">
              <HirevixLogo size="sm" showText={true} showBadge={false} href="/" iconColor="#102844" isDark={false} />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold no-underline transition-all ${
                      isActive
                        ? "bg-[#6941F5]/10 text-[#17143F] font-bold"
                        : "text-[#51607A] hover:text-[#111827] hover:bg-[#FAF9F7]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center Search / Command Palette Shortcut */}
          <div className="hidden lg:flex items-center flex-1 max-w-xs mx-4">
            <button
              onClick={() => setCommandOpen(true)}
              className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#FAF9F7] hover:bg-[#F2F0EB] border border-[#E8E5E2] text-xs text-[#51607A] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 truncate">
                <Search size={13} className="text-[#17143F]" />
                <span className="truncate">Search intelligence & tools...</span>
              </div>
              <kbd className="px-1.5 py-0.5 rounded-md bg-white border border-[#E8E5E2] font-mono text-[10px] text-[#94A3B8] shadow-2xs">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right Action Tools */}
          <div className="flex items-center gap-2.5">
            {/* AI Copilot Trigger */}
            <button
              type="button"
              onClick={handleTriggerCopilot}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#6941F5]/8 hover:bg-[#6941F5]/15 border border-[#6941F5]/20 text-[#17143F] text-xs font-bold transition-all cursor-pointer shadow-2xs"
            >
              <Sparkles size={13} className="text-[#17143F]" />
              <span className="hidden sm:inline">✦ AI Copilot</span>
            </button>

            {/* Notifications Menu */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-xl text-[#51607A] hover:text-[#111827] hover:bg-[#FAF9F7] transition border-none bg-transparent cursor-pointer"
                title="Notifications"
              >
                <Bell size={17} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#6941F5] ring-2 ring-white" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-[#E8E5E2] shadow-xl p-3 space-y-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between px-2 py-1 border-b border-[#E8E5E2] pb-2">
                    <span className="text-xs font-bold text-[#111827]">Notifications</span>
                    <span className="text-[10px] text-[#17143F] font-semibold cursor-pointer">Mark read</span>
                  </div>
                  <div className="space-y-1.5 max-h-64 overflow-y-auto">
                    <div className="p-2 rounded-xl hover:bg-[#FAF9F7] transition text-left cursor-pointer space-y-0.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#111827]">
                        <Sparkles size={12} className="text-[#17143F]" />
                        <span>AI Analysis Ready</span>
                      </div>
                      <p className="text-[11px] text-[#51607A] m-0">Your profile audit and career matches are updated.</p>
                    </div>
                    {Object.keys(savedJobs || {}).length > 0 && (
                      <div className="p-2 rounded-xl hover:bg-[#FAF9F7] transition text-left cursor-pointer space-y-0.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#111827]">
                          <Briefcase size={12} className="text-emerald-700" />
                          <span>{Object.keys(savedJobs).length} Saved Opportunities</span>
                        </div>
                        <p className="text-[11px] text-[#51607A] m-0">Review your tracked job applications in Job Center.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border border-[#E8E5E2] hover:border-[#D0CBC4] bg-white hover:bg-[#FAF9F7] transition cursor-pointer"
              >
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="w-6 h-6 rounded-full bg-slate-100 object-cover"
                />
                <span className="hidden sm:inline text-xs font-bold text-[#111827] max-w-[100px] truncate">
                  {displayName.split(" ")[0]}
                </span>
                <ChevronDown size={13} className="text-[#51607A]" />
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-3 w-[320px] sm:w-[360px] z-50 animate-in fade-in zoom-in-95 duration-150">
                  <Profile1
                    avatarUrl={avatarUrl}
                    name={displayName}
                    handle={`@${userEmail.split("@")[0]}`}
                    role={profile?.targetRoles?.[0] || profile?.currentRole || "Executive Professional"}
                    location={profile?.personalInfo?.location || "Bengaluru, IN · Hybrid"}
                    email={userEmail}
                    bio={profile?.personalInfo?.bio || profile?.summary || "Executive candidate leveraging AI-assisted workflows and modern system architecture."}
                    tier="ELITE"
                    isOnline={true}
                    statusText="Open to Opportunities"
                    stats={[
                      { label: "ATS Score", value: `${profile?.atsScore || 91}%`, sublabel: "Top 5%" },
                      { label: "Readiness", value: `${profile?.careerReadiness || 84}%`, sublabel: "Verified" },
                      { label: "Saved Jobs", value: Object.keys(savedJobs || {}).length || "8", sublabel: "Tracked" },
                    ]}
                    onEditProfile={() => setProfileDropdownOpen(false)}
                    onViewSettings={() => setProfileDropdownOpen(false)}
                    onSignOut={handleSignOut}
                    onClose={() => setProfileDropdownOpen(false)}
                  />
                </div>
              )}
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-[#51607A] hover:bg-[#FAF9F7] border-none bg-transparent cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E8E5E2] bg-white px-4 py-3 space-y-1 animate-in slide-in-from-top-2 duration-150">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3.5 py-2 rounded-xl text-xs font-bold no-underline transition ${
                    isActive
                      ? "bg-[#6941F5]/10 text-[#17143F]"
                      : "text-[#51607A] hover:text-[#111827] hover:bg-[#FAF9F7]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>
    </>
  );
}
