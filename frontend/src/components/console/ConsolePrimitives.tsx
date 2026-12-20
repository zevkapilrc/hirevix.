'use client';

import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Info,
  Loader2,
  Search,
  X,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*  Page Header                                                               */
/* -------------------------------------------------------------------------- */

interface ConsolePageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
  badge?: React.ReactNode;
}

export function ConsolePageHeader({
  eyebrow,
  title,
  description,
  actions,
  badge,
}: ConsolePageHeaderProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#C7DBD3] bg-white px-5 py-5 sm:px-7 sm:py-6 shadow-[0_12px_34px_-16px_rgba(23,76,60,0.14)] flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#5F4A8B] via-[#1F6A53] to-[#C69750]"
      />
      <div className="min-w-0 space-y-1.5 pl-1">
        {eyebrow && (
          <span className="type-tech-label inline-flex items-center gap-2 rounded-full bg-[#F6F3EC] border border-[#DFD8CA] px-2.5 py-0.5 text-[10.5px] font-mono font-normal uppercase tracking-[0.14em] text-[#7D5422]">
            {eyebrow}
          </span>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <h1
            data-typography-role="page-heading"
            className="type-page-heading text-2xl font-heading font-bold tracking-tight text-[#28252D] sm:text-[28px]"
          >
            {title}
          </h1>
          {badge}
        </div>
        {description && (
          <p className="max-w-3xl text-sm leading-relaxed text-[#575163] m-0">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Stat / KPI Card                                                           */
/* -------------------------------------------------------------------------- */

type StatTone = 'purple' | 'emerald' | 'amber' | 'rose' | 'neutral';

const STAT_TONE_STYLES: Record<StatTone, { iconBg: string; iconText: string; badge: string }> = {
  purple: {
    iconBg: 'bg-[#E8DFF0] border-[#E6E1EC]',
    iconText: 'text-[#5F4A8B]',
    badge: 'bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]',
  },
  emerald: {
    iconBg: 'bg-[#ECF4EF] border-[#C9DFD2]',
    iconText: 'text-[#287A55]',
    badge: 'bg-[#ECF4EF] text-[#287A55] border-[#C9DFD2]',
  },
  amber: {
    iconBg: 'bg-[#F3EEF8] border-[#CFC7DC]',
    iconText: 'text-[#5F4A8B]',
    badge: 'bg-[#F3EEF8] text-[#5F4A8B] border-[#CFC7DC]',
  },
  rose: {
    iconBg: 'bg-[#F9ECEC] border-[#EBCACA]',
    iconText: 'text-[#A93F3F]',
    badge: 'bg-[#F9ECEC] text-[#A93F3F] border-[#EBCACA]',
  },
  neutral: {
    iconBg: 'bg-[#F7F5F2] border-[#E6E1EC]',
    iconText: 'text-[#575163]',
    badge: 'bg-[#F7F5F2] text-[#575163] border-[#E6E1EC]',
  },
};

interface ConsoleStatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: React.ComponentType<{ className?: string }>;
  tone?: StatTone;
  badgeText?: string;
  onClick?: () => void;
}

export function ConsoleStatCard({
  label,
  value,
  subtext,
  icon: Icon,
  tone = 'purple',
  badgeText,
  onClick,
}: ConsoleStatCardProps) {
  const styles = STAT_TONE_STYLES[tone];
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`group flex flex-col justify-between rounded-2xl spatial-card-elevated p-5 text-left ${
        onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#575163]">
          {label}
        </span>
        {Icon && (
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${styles.iconBg}`}
          >
            <Icon className={`h-4 w-4 ${styles.iconText}`} />
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
        <span
          data-numeric="true"
          data-typography-role="dashboard-number"
          className="type-dashboard-number font-sans text-2xl font-semibold tracking-tight text-[#28252D] tabular-nums sm:text-[26px]"
        >
          {value}
        </span>
        {badgeText && (
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${styles.badge}`}
          >
            {badgeText}
          </span>
        )}
      </div>

      {subtext && (
        <p className="mt-2 text-xs leading-relaxed text-[#575163]">{subtext}</p>
      )}
    </Wrapper>
  );
}

/* -------------------------------------------------------------------------- */
/*  Status Badge                                                              */
/* -------------------------------------------------------------------------- */

export type BadgeTone =
  | 'purple'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'slate'
  | 'blue';

const BADGE_STYLES: Record<BadgeTone, string> = {
  purple: 'bg-[#E8DFF0] text-[#28252D] border-[#E6E1EC]',
  emerald: 'bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]',
  amber: 'bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]/35',
  rose: 'bg-[#FDF0F0] text-[#B74747] border-[#F2D2D2]/50',
  slate: 'bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]',
  blue: 'bg-[#E8DFF0] text-sky-700 border-[#E6E1EC]',
};

interface ConsoleStatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}

export function ConsoleStatusBadge({
  label,
  tone = 'slate',
  dot = false,
  className = '',
}: ConsoleStatusBadgeProps) {
  const dotColors: Record<BadgeTone, string> = {
    purple: 'bg-[#5F4A8B]',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
    slate: 'bg-[#28252D]',
    blue: 'bg-sky-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-none ${BADGE_STYLES[tone]} ${className}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotColors[tone]}`} />}
      {label}
    </span>
  );
}

export function resolveStatusTone(status?: string | null): BadgeTone {
  const norm = (status || '').toUpperCase();
  if (
    ['ACTIVE', 'VERIFIED', 'APPROVED', 'HEALTHY', 'UP', 'CONNECTED', 'COMPLETED', 'RESOLVED', 'PRO_PLUS', 'ENTERPRISE'].includes(
      norm
    )
  ) {
    return 'emerald';
  }
  if (
    ['PENDING', 'WARNING', 'DEGRADED', 'EXPIRING_SOON', 'IN_REVIEW', 'OPEN', 'PRO'].includes(norm)
  ) {
    return 'amber';
  }
  if (
    ['SUSPENDED', 'REJECTED', 'FAILED', 'ERROR', 'DOWN', 'CANCELLED', 'DISABLED', 'CRITICAL', 'EXPIRED'].includes(
      norm
    )
  ) {
    return 'rose';
  }
  if (['ADMIN', 'SUPER_ADMIN', 'PRIMARY'].includes(norm)) {
    return 'purple';
  }
  return 'slate';
}

/* -------------------------------------------------------------------------- */
/*  Search Bar & Toolbar                                                      */
/* -------------------------------------------------------------------------- */

interface ConsoleSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  children?: React.ReactNode;
}

export function ConsoleSearchBar({
  value,
  onChange,
  placeholder = 'Search records...',
  children,
}: ConsoleSearchBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#575163]" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-10 w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] pl-10 pr-9 text-sm text-[#28252D] placeholder-[#28252D]/70 transition-colors focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#575163] hover:bg-[#E8DFF0] hover:text-[#28252D]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Loading / Empty / Error States                                            */
/* -------------------------------------------------------------------------- */

export function ConsoleLoadingState({ label = 'Loading console data...' }: { label?: string }) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6E1EC] bg-[#FFFFFF]">
        <Loader2 className="h-5 w-5 animate-spin text-[#5F4A8B]" />
      </div>
      <p className="mt-4 text-sm font-semibold text-[#28252D]">{label}</p>
      <p className="mt-1 text-xs text-[#575163]">Retrieving verified records from the backend.</p>
    </div>
  );
}

export function ConsoleEmptyState({
  icon: Icon = Info,
  title,
  description,
  action,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E6E1EC] bg-[#FFFFFF] p-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#5F4A8B]">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-3.5 text-sm font-bold text-[#28252D]">{title}</h3>
      {description && (
        <p className="mt-1 max-w-md text-xs leading-relaxed text-[#575163]">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ConsoleErrorState({
  title = 'Unable to load records',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#F2D2D2]/50 bg-rose-50/60 p-8 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F2D2D2]/50 bg-[#FFFFFF] text-[#B74747]">
        <AlertCircle className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-bold text-[#28252D]">{title}</h3>
      <p className="mt-1 max-w-md text-xs text-[#B74747]">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-xl bg-[#5F4A8B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#49376F]"
        >
          Retry Request
        </button>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Accessible Confirmation & Audit Reason Dialog                             */
/* -------------------------------------------------------------------------- */

interface ConsoleConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void> | void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'primary' | 'danger';
  requireReason?: boolean;
  showReasonInput?: boolean;
  reasonLabel?: string;
  reasonPlaceholder?: string;
  defaultReason?: string;
  extraField?: React.ReactNode;
}

export function ConsoleConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm Action',
  cancelLabel = 'Cancel',
  variant = 'primary',
  requireReason = false,
  showReasonInput = true,
  reasonLabel = 'Audit Reason / Note',
  reasonPlaceholder = 'Document why this operational change is being executed...',
  defaultReason = '',
  extraField,
}: ConsoleConfirmDialogProps) {
  const [reason, setReason] = useState(defaultReason);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setReason(defaultReason);
      setError('');
      setSubmitting(false);
    }
  }, [open, defaultReason]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = reason.trim();
    if (showReasonInput && requireReason && !trimmed) {
      setError('An audit reason is required before continuing.');
      return;
    }
    try {
      setSubmitting(true);
      setError('');
      await onConfirm(trimmed);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Action could not be completed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#28252D]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="console-dialog-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="console-dialog-title"
              className="text-lg font-bold text-[#28252D]"
            >
              {title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#575163]">
              {description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-[#575163] hover:bg-[#F7F5F2] hover:text-[#28252D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {extraField}

          {showReasonInput && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#28252D]">
                {reasonLabel}
                {requireReason ? (
                  <span className="ml-1 text-[#A93F3F]">*</span>
                ) : (
                  <span className="ml-1 font-normal text-[#575163]">(optional)</span>
                )}
              </label>
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={reasonPlaceholder}
                className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#28252D] placeholder-[#7E778B] focus:border-[#5F4A8B] focus:bg-[#F7F5F2]/40 focus:outline-none"
              />
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-[#EBCACA] bg-[#F9ECEC] px-3.5 py-2.5 text-xs font-medium text-[#A93F3F]">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#575163] transition-colors hover:bg-[#F7F5F2] hover:text-[#28252D] disabled:opacity-50"
            >
              {cancelLabel}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-50 ${
                variant === 'danger'
                  ? 'bg-[#A93F3F] hover:bg-[#8E3232]'
                  : 'bg-[#5F4A8B] hover:bg-[#49376F]'
              }`}
            >
              {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {confirmLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Inline Notification Banner (replaces alert())                             */
/* -------------------------------------------------------------------------- */

export function ConsoleBanner({
  tone = 'info',
  message,
  onDismiss,
}: {
  tone?: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onDismiss?: () => void;
}) {
  const styles = {
    success: 'border-[#C9DFD2] bg-[#ECF4EF] text-[#287A55]',
    error: 'border-[#EBCACA] bg-[#F9ECEC] text-[#A93F3F]',
    warning: 'border-[#CFC7DC] bg-[#F3EEF8] text-[#5F4A8B]',
    info: 'border-[#E6E1EC] bg-[#F7F5F2] text-[#28252D]',
  };

  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium ${styles[tone]}`}
    >
      <span>{message}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="rounded-md p-1 opacity-70 hover:opacity-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Pagination                                                                */
/* -------------------------------------------------------------------------- */

interface ConsolePaginationProps {
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

export function ConsolePagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
}: ConsolePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalItems <= pageSize) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(totalItems, page * pageSize);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E6E1EC] px-5 py-3.5 text-xs text-[#575163] sm:flex-row">
      <span>
        Showing <strong className="font-semibold text-[#28252D]">{start}</strong> to{' '}
        <strong className="font-semibold text-[#28252D]">{end}</strong> of{' '}
        <strong className="font-semibold text-[#28252D]">{totalItems}</strong> records
      </span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2.5 font-medium text-[#28252D] hover:bg-[#F7F5F2] disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Prev
        </button>
        <span className="px-2 font-medium text-[#28252D]">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2.5 font-medium text-[#28252D] hover:bg-[#F7F5F2] disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

