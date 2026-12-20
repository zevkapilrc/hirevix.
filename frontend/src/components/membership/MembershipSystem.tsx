"use client";

import React from "react";
import Link from "next/link";
import { Crown, Lock, CheckCircle2, Clock, ArrowRight, X } from "lucide-react";

export type MembershipTier = "free" | "pro" | "enterprise";

export interface MembershipBadgeProps {
  tier: MembershipTier;
  locked?: boolean;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Unified Hirevix. membership indicator.
 * - FREE: subtle neutral pill (no decorative icons)
 * - PRO: refined Deep Emerald (#174C3C) pill with compact lock/sparkle icon
 * - ENTERPRISE: clean outlined charcoal/emerald pill
 */
export function MembershipBadge({
  tier,
  locked = false,
  size = "sm",
  className = "",
}: MembershipBadgeProps) {
  const sizeCls =
    size === "md"
      ? "px-2.5 py-1 text-[11px] gap-1.5"
      : "px-2 py-0.5 text-[10px] gap-1";

  if (tier === "free") {
    return (
      <span
        className={`inline-flex items-center rounded-full bg-[#F4F3F1] border border-[#E5E2DC] text-[#575163] font-mono font-medium uppercase tracking-wider leading-none ${sizeCls} ${className}`}
      >
        FREE
      </span>
    );
  }

  if (tier === "enterprise") {
    return (
      <span
        className={`inline-flex items-center rounded-full bg-white border border-[#6D44B8]/40 text-[#6D44B8] font-mono font-semibold uppercase tracking-wider leading-none ${sizeCls} ${className}`}
      >
        {locked ? <Lock className="w-2.5 h-2.5 shrink-0" /> : null}
        ENTERPRISE
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full bg-gradient-to-r from-[#F9D45B] via-[#EAB308] to-[#D4A017] border border-[#CA8A04]/60 text-[#28252D] font-mono font-semibold uppercase tracking-wider leading-none shadow-[0_2px_10px_rgba(212,160,23,0.35)] ${sizeCls} ${className}`}
    >
      {locked ? (
        <Lock className="w-2.5 h-2.5 shrink-0 text-[#28252D]" />
      ) : (
        <Crown className="w-3 h-3 shrink-0 fill-[#28252D] text-[#28252D]" />
      )}
      PRO
    </span>
  );
}

export interface ProFeatureIndicatorProps {
  title: string;
  description: string;
  featureKey?: string;
  className?: string;
}

export function ProFeatureIndicator({
  title,
  description,
  featureKey,
  className = "",
}: ProFeatureIndicatorProps) {
  const href = featureKey
    ? `/pricing?plan=pro&feature=${encodeURIComponent(featureKey)}`
    : "/pricing?plan=pro";

  return (
    <div
      className={`rounded-2xl border border-[#DCE5E0] bg-[#FAF9F7] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left ${className}`}
    >
      <div className="space-y-1.5 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="text-sm font-semibold text-[#28252D] m-0">{title}</h4>
          <MembershipBadge tier="pro" locked />
        </div>
        <p className="text-xs text-[#575163] leading-relaxed m-0 max-w-xl">
          {description}
        </p>
      </div>
      <Link
        href={href}
        className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#D4A017] hover:from-[#F9D45B] hover:to-[#CA8A04] text-[#28252D] text-xs font-semibold no-underline transition-all shadow-xs shrink-0"
      >
        <Crown className="w-3.5 h-3.5 fill-[#28252D]" />
        <span>Explore Pro</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}

export interface FeatureLockProps {
  isLocked: boolean;
  title: string;
  description: string;
  featureKey?: string;
  children: React.ReactNode;
}

export function FeatureLock({
  isLocked,
  title,
  description,
  featureKey,
  children,
}: FeatureLockProps) {
  if (!isLocked) return <>{children}</>;
  return (
    <div className="space-y-3">
      <ProFeatureIndicator
        title={title}
        description={description}
        featureKey={featureKey}
      />
      <div className="opacity-60 pointer-events-none select-none" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

export interface UpgradePromptProps {
  heading?: string;
  body: string;
  featureKey?: string;
  ctaLabel?: string;
}

export function UpgradePrompt({
  heading = "Upgrade to Pro",
  body,
  featureKey,
  ctaLabel = "Explore Pro Plans",
}: UpgradePromptProps) {
  const href = featureKey
    ? `/pricing?plan=pro&feature=${encodeURIComponent(featureKey)}`
    : "/pricing?plan=pro";

  return (
    <div className="rounded-2xl border border-[#CBE3D6] bg-[#ECF5F0]/60 p-5 space-y-3 text-left">
      <div className="flex items-center gap-2">
        <MembershipBadge tier="pro" />
        <h4 className="text-sm font-semibold text-[#18221E] m-0">{heading}</h4>
      </div>
      <p className="text-xs text-[#3C4D45] leading-relaxed m-0">{body}</p>
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-[#174C3C] hover:bg-[#123D30] text-white text-xs font-semibold no-underline transition-colors"
      >
        <span>{ctaLabel}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}

export interface PlanStatusCardProps {
  tier: MembershipTier;
  paymentStatus?: "none" | "pending" | "approved" | "rejected";
  expiresAt?: string | null;
}

export function PlanStatusCard({
  tier,
  paymentStatus = "none",
  expiresAt,
}: PlanStatusCardProps) {
  return (
    <div className="rounded-2xl border border-[#E6E1EC] bg-white p-5 space-y-3 text-left shadow-2xs">
      <div className="flex items-center justify-between gap-2">
        <span className="type-tech-label text-[11px] uppercase tracking-wider text-[#575163]">
          Current Membership
        </span>
        <MembershipBadge tier={tier} size="md" />
      </div>

      {paymentStatus === "pending" && (
        <div className="flex items-start gap-2 rounded-xl border border-[#EDE3AE] bg-[#FFFBEB] p-3 text-xs text-[#785100]">
          <Clock className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Your payment is being verified. Your Pro access will be activated after successful verification.
          </span>
        </div>
      )}

      {paymentStatus === "approved" && tier === "pro" && (
        <div className="flex items-start gap-2 rounded-xl border border-[#CBE3D6] bg-[#ECF5F0] p-3 text-xs text-[#1E5E41]">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Your Pro membership is now active.
            {expiresAt ? ` Valid until ${expiresAt}.` : ""}
          </span>
        </div>
      )}

      {paymentStatus === "rejected" && (
        <div className="rounded-xl border border-[#F0CECE] bg-[#FDF0F0] p-3 text-xs text-[#9A3232]">
          Your recent payment verification could not be approved. Please check your transaction details or contact support.
        </div>
      )}

      {tier === "free" && paymentStatus === "none" && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs text-[#575163]">
            You are currently on the Free plan. All your saved content remains safely preserved.
          </span>
          <Link
            href="/pricing?plan=pro"
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#174C3C] hover:bg-[#123D30] text-white text-xs font-semibold no-underline transition-colors shrink-0"
          >
            <span>View Plans</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      )}
    </div>
  );
}

export interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  benefits?: string[];
  featureKey?: string;
}

export function UpgradeModal({
  open,
  onClose,
  title,
  description,
  benefits = [],
  featureKey,
}: UpgradeModalProps) {
  if (!open) return null;

  const href = featureKey
    ? `/pricing?plan=pro&feature=${encodeURIComponent(featureKey)}`
    : "/pricing?plan=pro";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-white border border-[#E6E1EC] p-6 shadow-2xl space-y-4 text-left"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <MembershipBadge tier="pro" locked size="md" />
            <h3 className="type-section-heading text-xl text-[#28252D] m-0">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg hover:bg-[#F3EEF8] text-[#575163] cursor-pointer bg-transparent border-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="type-body text-sm text-[#575163] leading-relaxed m-0">
          {description}
        </p>

        {benefits.length > 0 && (
          <ul className="space-y-2 m-0 p-0 list-none border-t border-[#E6E1EC] pt-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-2 text-xs text-[#28252D]">
                <CheckCircle2 className="w-4 h-4 text-[#174C3C] shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center gap-2.5 pt-2">
          <Link
            href={href}
            className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl bg-[#174C3C] hover:bg-[#123D30] text-white text-xs font-semibold no-underline transition-colors"
          >
            <span>Explore Pro Plans</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-4 rounded-xl border border-[#E6E1EC] bg-white hover:bg-[#F3EEF8] text-xs font-semibold text-[#28252D] cursor-pointer"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}
