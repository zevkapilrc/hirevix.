/*
From Uiverse.io by andrew-demchenk0 - https://uiverse.io/andrew-demchenk0/chatty-hound-50
MIT License, Copyright (c) Frank Esteban, andrew-demchenk0 (A)
*/

"use client";

import React, { useId } from "react";
import Link from "next/link";
import { CheckCircle2, Sparkles } from "lucide-react";
import styles from "./ProfileCard.module.css";

export interface ProfileCardAction {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export interface ProfileCardProps {
  name: string;
  subtitle?: string;
  photoURL?: string | null;
  verified?: boolean;
  badgeText?: string;
  completionPercentage?: number;
  primaryAction?: ProfileCardAction;
  secondaryAction?: ProfileCardAction;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function ProfileCard({
  name,
  subtitle = "Career Workspace",
  photoURL,
  verified = false,
  badgeText,
  completionPercentage,
  primaryAction,
  secondaryAction,
  children,
  footer,
  className = "",
}: ProfileCardProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `hx-pcard-grad-${uid}`;
  const patId = `hx-pcard-pat-${uid}`;

  return (
    <div className={`${styles.card} ${className}`.trim()} data-testid="uiverse-profile-card">
      {/* Architectural Royal Purple banner with refined dot-matrix, rings & ambient sheen */}
      <div className={styles.cardImg} style={{ position: "relative", overflow: "hidden" }}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 360 120"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E1136" />
              <stop offset="50%" stopColor="#4A2B8A" />
              <stop offset="100%" stopColor="#6D44B8" />
            </linearGradient>
            <radialGradient id={`${gradId}-glow1`} cx="85%" cy="18%" r="55%">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#6D44B8" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${gradId}-glow2`} cx="14%" cy="92%" r="48%">
              <stop offset="0%" stopColor="#F5C542" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1E1136" stopOpacity="0" />
            </radialGradient>
            <pattern id={patId} width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#FFFFFF" fillOpacity="0.16" />
            </pattern>
            <pattern id={`${patId}-lines`} width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <line x1="0" y1="0" x2="0" y2="40" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="360" height="120" fill={`url(#${gradId})`} />
          <rect width="360" height="120" fill={`url(#${gradId}-glow1)`} />
          <rect width="360" height="120" fill={`url(#${gradId}-glow2)`} />
          <rect width="360" height="120" fill={`url(#${patId}-lines)`} />
          <rect width="360" height="120" fill={`url(#${patId})`} />
          {/* Subtle architectural concentric arcs */}
          <g fill="none" stroke="#FFFFFF" strokeOpacity="0.11" strokeWidth="1">
            <circle cx="310" cy="22" r="44" />
            <circle cx="310" cy="22" r="76" strokeOpacity="0.07" />
            <circle cx="36" cy="112" r="52" strokeOpacity="0.08" />
          </g>
        </svg>
      </div>

      {/* Overlapping Circular Avatar */}
      <div className={styles.cardAvatar}>
        {photoURL ? (
          <img src={photoURL} alt={name} />
        ) : (
          <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="64" cy="64" fill="#E8DFF0" r="60" />
            <circle cx="64" cy="64" fill="#5F4A8B" opacity=".16" r="48" />
            <path
              d="m64 14a32 32 0 0 1 32 32v41a6 6 0 0 1 -6 6h-52a6 6 0 0 1 -6-6v-41a32 32 0 0 1 32-32z"
              fill="#49376F"
            />
            <circle cx="89" cy="65" fill="#F6C3AE" r="7" />
            <path
              d="m64 124a59.67 59.67 0 0 0 34.69-11.06l-3.32-9.3a10 10 0 0 0 -9.37-6.64h-43.95a10 10 0 0 0 -9.42 6.64l-3.32 9.3a59.67 59.67 0 0 0 34.69 11.06z"
              fill="#5F4A8B"
            />
            <path d="m57 123.68a58.54 58.54 0 0 0 14 0v-25.68h-14z" fill="#fff" />
            <path
              d="m64 88.75v9.75"
              fill="none"
              stroke="#F6C3AE"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="14"
            />
            <circle cx="39" cy="65" fill="#F6C3AE" r="7" />
            <path d="m64 91a25 25 0 0 1 -25-25v-16.48a25 25 0 1 1 50 0v16.48a25 25 0 0 1 -25 25z" fill="#FFDAC9" />
            <path
              d="m91.49 51.12v-4.72c0-14.95-11.71-27.61-26.66-28a27.51 27.51 0 0 0 -28.32 27.42v5.33a2 2 0 0 0 2 2h6.81a8 8 0 0 0 6.5-3.33l4.94-6.88a18.45 18.45 0 0 1 1.37 1.63 22.84 22.84 0 0 0 17.87 8.58h13.45a2 2 0 0 0 2.04-2.03z"
              fill="#28252D"
            />
            <circle cx="76" cy="62.28" fill="#28252D" r="3" />
            <circle cx="52" cy="62.28" fill="#28252D" r="3" />
            <path d="m64 84c5 0 7-3 7-3h-14s2 3 7 3z" fill="#5F4A8B" opacity=".45" />
          </svg>
        )}
      </div>

      {/* Centered Identity + Better Dual Action Buttons */}
      <div className={styles.cardBody}>
        <div className="flex items-center justify-center gap-1.5 max-w-full">
          <div className={styles.cardTitle}>{name}</div>
          {verified && (
            <span title="Verified account" className="inline-flex shrink-0">
              <CheckCircle2 className="w-4 h-4 text-[#287A55]" />
            </span>
          )}
        </div>

        <div className={styles.cardSubtitle}>{subtitle}</div>

        {(badgeText || typeof completionPercentage === "number") && (
          <div className="mt-2.5 flex flex-col items-center gap-2 w-full">
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {badgeText && (
                <span className="type-tech-label inline-flex items-center gap-1 rounded-full bg-[#EEE8FA] border border-[#D9CEE6] px-2.5 py-0.5 text-[10.5px] font-medium text-[#6D44B8]">
                  <Sparkles className="w-3 h-3" />
                  <span>{badgeText}</span>
                </span>
              )}
              {typeof completionPercentage === "number" && (
                <span className="type-tech-label inline-flex items-center rounded-full bg-[#FAF8FC] border border-[#E6E1EC] px-2.5 py-0.5 text-[10.5px] text-[#575163] tabular-nums">
                  {Math.round(completionPercentage)}% profile
                </span>
              )}
            </div>
            {typeof completionPercentage === "number" && (
              <div className="w-40 h-1.5 rounded-full bg-[#EEE8FA] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#6D44B8] to-[#8561C9] transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(0, Math.round(completionPercentage)))}%` }}
                />
              </div>
            )}
          </div>
        )}

        {(primaryAction || secondaryAction) && (
          <div className={styles.cardWrapper}>
            {secondaryAction &&
              (secondaryAction.href ? (
                <Link
                  href={secondaryAction.href}
                  onClick={secondaryAction.onClick}
                  className={styles.cardBtn}
                >
                  {secondaryAction.icon}
                  <span>{secondaryAction.label}</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={secondaryAction.onClick}
                  className={styles.cardBtn}
                >
                  {secondaryAction.icon}
                  <span>{secondaryAction.label}</span>
                </button>
              ))}

            {primaryAction &&
              (primaryAction.href ? (
                <Link
                  href={primaryAction.href}
                  onClick={primaryAction.onClick}
                  className={styles.cardBtnSolid}
                >
                  {primaryAction.icon}
                  <span>{primaryAction.label}</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={primaryAction.onClick}
                  className={styles.cardBtnSolid}
                >
                  {primaryAction.icon}
                  <span>{primaryAction.label}</span>
                </button>
              ))}
          </div>
        )}
      </div>

      {children ? <div className="w-full border-t border-[#E6E1EC]/80">{children}</div> : null}
      {footer ? <div className="w-full border-t border-[#E6E1EC] bg-[#FAF8FC]">{footer}</div> : null}
    </div>
  );
}

export default ProfileCard;
