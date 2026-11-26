"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  UserCheck,
  LayoutDashboard,
  Bookmark,
  Settings,
  LogOut,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";

interface ProfileMenuProps {
  userRole?: string;
  careerGoal?: string;
  readinessScore?: number;
}

export function ProfileMenu({
  userRole = "user",
  careerGoal: propCareerGoal,
  readinessScore,
}: ProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const authCtx = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const careerProfile = useCareerProfileStore((s) => s.profile);
  const savedJobsMap = useSavedJobsStore((s) => s.savedJobs);

  const user = authCtx?.user || authStoreUser;
  const email =
    user?.email ||
    careerProfile?.personalInfo?.email ||
    "";

  // Display Name logic
  const displayName =
    (user as any)?.displayName ||
    authStoreUser?.name ||
    (careerProfile?.personalInfo?.name && careerProfile.personalInfo.name !== "Candidate Profile"
      ? careerProfile.personalInfo.name
      : "") ||
    (email ? email.split("@")[0] : "") ||
    "Account";

  const firstName = displayName.split(" ")[0] || "Account";

  const careerSubtitle =
    propCareerGoal ||
    careerProfile?.currentRole ||
    careerProfile?.targetRoles?.[0] ||
    "Career Workspace";

  const photoURL =
    (user as any)?.photoURL || careerProfile?.profilePhoto || null;

  const initials =
    displayName
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  const realAtsScore = careerProfile?.atsScore > 0 ? `${careerProfile.atsScore}%` : "—";
  const resolvedReadiness =
    typeof readinessScore === "number"
      ? `${readinessScore}%`
      : careerProfile?.careerReadiness > 0
      ? `${careerProfile.careerReadiness}%`
      : "—";
  const savedJobsCount = Object.keys(savedJobsMap || {}).length;

  const handleSignOut = async () => {
    try {
      if (authCtx?.signOut) {
        await authCtx.signOut();
      }
      clearAuth();
      setIsOpen(false);
      router.push("/");
    } catch (e) {
      console.error("Sign out error", e);
    }
  };

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div ref={menuRef} className="relative inline-block text-left">
      {/* ── Profile Trigger Button [Avatar] Name ▼ ── */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="User profile menu"
        className={`flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-[8px] transition-all duration-150 cursor-pointer outline-none border shadow-2xs group ${
          isOpen
            ? "bg-[#6941F5] text-[#FFFCF7] border-[#6941F5] shadow-sm"
            : "bg-[#FFFCF7] hover:bg-[#EEE9E0] text-[#1B1535] hover:text-[#6941F5] border-[#E7E3F5] hover:border-[#E7E3F5]"
        }`}
      >
        {photoURL ? (
          <img
            src={photoURL}
            alt={displayName}
            className="w-7 h-7 rounded-full object-cover ring-1 ring-[#E7E3F5]"
          />
        ) : (
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold tracking-tight ring-1 transition-colors ${
              isOpen
                ? "bg-white/20 text-[#FFFCF7] ring-white/30"
                : "bg-[#FAF8FF] text-[#6B6585] ring-[#E7E3F5] group-hover:bg-[#EEE9E0]"
            }`}
          >
            {initials}
          </div>
        )}

        <span className="text-[13px] font-semibold transition-colors tracking-tight max-w-[100px] truncate">
          {firstName}
        </span>

        <ChevronDown
          size={13}
          strokeWidth={2.2}
          className={`transition-transform duration-200 shrink-0 ${
            isOpen ? "rotate-180 text-[#FFFCF7]" : "text-[#6B6585] group-hover:text-[#6941F5]"
          }`}
          aria-hidden="true"
        />
      </button>

      {/* ── Refined Animated Uiverse Profile Card Dropdown ── */}
      <div
        role="menu"
        aria-hidden={!isOpen}
        className={`absolute right-0 top-full pt-2 z-50 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible hx-profile-dropdown"
            : "opacity-0 -translate-y-2 scale-[0.96] pointer-events-none invisible"
        }`}
        style={{
          width: "320px",
          maxWidth: "calc(100vw - 1.5rem)",
        }}
      >
        <div className="hx-profile-card select-none">
          {/* 1. Geometric Faceted Cover Header with Hyrevix Luxury Editorial Palette */}
          <div className="hx-profile-card__img">
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="none">
              <defs>
                <linearGradient id="hx-prof-grad" gradientUnits="userSpaceOnUse" x1="0" x2="100%" y1="0" y2="100%">
                  <stop offset="0%" stopColor="#EEE9E0" />
                  <stop offset="35%" stopColor="#FAF8FF" />
                  <stop offset="70%" stopColor="#E7E3F5" />
                  <stop offset="100%" stopColor="#102844" />
                </linearGradient>
                <pattern patternUnits="userSpaceOnUse" id="hx-prof-pattern" width="300" height="250" x="0" y="0" viewBox="0 0 1080 900">
                  <g fillOpacity="0.35">
                    <polygon fill="#102844" points="90 150 0 300 180 300" />
                    <polygon fill="#6B6585" points="90 150 180 0 0 0" />
                    <polygon fill="#E7E3F5" points="270 150 360 0 180 0" />
                    <polygon fill="#B39A72" points="450 150 360 300 540 300" />
                    <polygon fill="#1B1535" points="450 150 540 0 360 0" />
                    <polygon fill="#0B1D33" points="630 150 540 300 720 300" />
                    <polygon fill="#E7E3F5" points="630 150 720 0 540 0" />
                    <polygon fill="#102844" points="810 150 720 300 900 300" />
                    <polygon fill="#FFFCF7" points="810 150 900 0 720 0" />
                    <polygon fill="#FAF8FF" points="990 150 900 300 1080 300" />
                    <polygon fill="#102844" points="990 150 1080 0 900 0" />
                    <polygon fill="#E7E3F5" points="90 450 0 600 180 600" />
                    <polygon fill="#1B1535" points="90 450 180 300 0 300" />
                    <polygon fill="#0B1D33" points="270 450 180 600 360 600" />
                    <polygon fill="#E7E3F5" points="270 450 360 300 180 300" />
                    <polygon fill="#EEE9E0" points="450 450 360 600 540 600" />
                    <polygon fill="#6B6585" points="450 450 540 300 360 300" />
                    <polygon fill="#102844" points="630 450 540 600 720 600" />
                    <polygon fill="#FFFCF7" points="630 450 720 300 540 300" />
                    <polygon fill="#0B1D33" points="810 450 720 600 900 600" />
                    <polygon fill="#E7E3F5" points="810 450 900 300 720 300" />
                    <polygon fill="#E7E3F5" points="990 450 900 600 1080 600" />
                    <polygon fill="#102844" points="990 450 1080 300 900 300" />
                    <polygon fill="#B39A72" points="90 750 0 900 180 900" />
                    <polygon fill="#1B1535" points="270 750 180 900 360 900" />
                    <polygon fill="#FAF8FF" points="270 750 360 600 180 600" />
                    <polygon fill="#6B6585" points="450 750 540 600 360 600" />
                    <polygon fill="#102844" points="630 750 540 900 720 900" />
                    <polygon fill="#0B1D33" points="630 750 720 600 540 600" />
                    <polygon fill="#E7E3F5" points="810 750 720 900 900 900" />
                    <polygon fill="#1B1535" points="810 750 900 600 720 600" />
                    <polygon fill="#102844" points="990 750 900 900 1080 900" />
                    <polygon fill="#6B6585" points="180 0 90 150 270 150" />
                    <polygon fill="#102844" points="360 0 270 150 450 150" />
                    <polygon fill="#FFFCF7" points="540 0 450 150 630 150" />
                    <polygon fill="#B39A72" points="900 0 810 150 990 150" />
                  </g>
                </pattern>
              </defs>
              <rect x="0" y="0" fill="url(#hx-prof-grad)" width="100%" height="100%" />
              <rect x="0" y="0" fill="url(#hx-prof-pattern)" width="100%" height="100%" />
            </svg>

            <div className="hx-profile-card__badge">
              <div className="hx-profile-card__badge-dot" />
              <span>{userRole === "admin" ? "Admin" : userRole === "organization" ? "Org Partner" : "Member Account"}</span>
            </div>
          </div>

          {/* 2. Floating Circular Avatar with Surface Halo & Elevation */}
          <div className="hx-profile-card__avatar">
            {photoURL ? (
              <img src={photoURL} alt={displayName} className="w-[78px] h-[78px] rounded-full object-cover" />
            ) : (
              <div className="w-[78px] h-[78px] rounded-full bg-[#EEE9E0] flex items-center justify-center text-[#17143F] text-2xl font-bold tracking-tight">
                {initials}
              </div>
            )}
          </div>

          {/* 3. Title & Subtitle */}
          <div className="hx-profile-card__title">
            <span>{displayName}</span>
          </div>
          <div className="hx-profile-card__subtitle font-ui">
            {careerSubtitle}
          </div>
          {email && (
            <div className="hx-profile-card__email font-mono">
              {email}
            </div>
          )}

          {/* 4. Career Telemetry */}
          <div className="hx-profile-card__stats">
            <div>
              <div className="hx-profile-card__stat-label">ATS Score</div>
              <div className="hx-profile-card__stat-val text-[#17143F]">{realAtsScore}</div>
            </div>
            <div className="border-x border-[#E7E3F5]">
              <div className="hx-profile-card__stat-label">Readiness</div>
              <div className="hx-profile-card__stat-val text-[#16A34A]">{resolvedReadiness}</div>
            </div>
            <div>
              <div className="hx-profile-card__stat-label">Saved Jobs</div>
              <div className="hx-profile-card__stat-val text-[#1B1535]">{savedJobsCount}</div>
            </div>
          </div>

          {/* 5. Interactive Action Buttons */}
          <div className="hx-profile-card__wrapper">
            <Link
              href="/profile"
              onClick={() => setIsOpen(false)}
              className="hx-profile-card__btn no-underline"
            >
              Profile
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="hx-profile-card__btn hx-profile-card__btn-solid no-underline"
            >
              Dashboard
            </Link>
          </div>

          {/* 6. Footer Navigation & Sign Out */}
          <div className="hx-profile-card__footer">
            <Link
              href="/billing"
              onClick={() => setIsOpen(false)}
              className="hx-profile-card__footer-link"
            >
              Billing
            </Link>
            <Link
              href="/settings"
              onClick={() => setIsOpen(false)}
              className="hx-profile-card__footer-link"
            >
              Settings
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="hx-profile-card__footer-signout"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileMenu;
