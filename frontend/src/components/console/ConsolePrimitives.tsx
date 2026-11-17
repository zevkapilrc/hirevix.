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
    <div className="flex flex-col gap-4 border-b border-[#E9E2FF] pb-6 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0 space-y-1.5">
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6941F5]">
            {eyebrow}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-[#17143F] sm:text-[28px]">
            {title}
          </h1>
          {badge}
        </div>
        {description && (
          <p className="max-w-3xl text-sm leading-relaxed text-[#51607A]">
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
    iconBg: 'bg-[#F0ECFF] border-[#E9E2FF]',
    iconText: 'text-[#6941F5]',
    badge: 'bg-[#F0ECFF] text-[#5427D9] border-[#E9E2FF]',
  },
  emerald: {
    iconBg: 'bg-emerald-50 border-emerald-200',
    iconText: 'text-emerald-600',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  amber: {
    iconBg: 'bg-amber-50 border-amber-200',
    iconText: 'text-amber-600',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  rose: {
    iconBg: 'bg-rose-50 border-rose-200',
    iconText: 'text-rose-600',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  neutral: {
    iconBg: 'bg-[#FAF8FF] border-[#E9E2FF]',
    iconText: 'text-[#51607A]',
    badge: 'bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF]',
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
      className={`group flex flex-col justify-between rounded-2xl border border-[#E9E2FF] bg-white p-5 text-left shadow-sm transition-all ${
        onClick ? 'cursor-pointer hover:border-[#6941F5]/40 hover:shadow-md' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#51607A]">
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
        <span className="text-2xl font-bold tracking-tight text-[#17143F] sm:text-[26px]">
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
        <p className="mt-2 text-xs leading-relaxed text-[#51607A]">{subtext}</p>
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
  purple: 'bg-[#F0ECFF] text-[#5427D9] border-[#E9E2FF]',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
  slate: 'bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF]',
  blue: 'bg-sky-50 text-sky-700 border-sky-200',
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
    purple: 'bg-[#6941F5]',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
    slate: 'bg-[#51607A]',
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
    <div className="flex flex-col gap-3 rounded-2xl border border-[#E9E2FF] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#51607A]" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-10 w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] pl-10 pr-9 text-sm text-[#17143F] placeholder-[#51607A]/70 transition-colors focus:border-[#6941F5] focus:bg-white focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#51607A] hover:bg-[#F0ECFF] hover:text-[#17143F]"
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
    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-[#E9E2FF] bg-white p-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9E2FF] bg-[#FAF8FF]">
        <Loader2 className="h-5 w-5 animate-spin text-[#6941F5]" />
      </div>
      <p className="mt-4 text-sm font-semibold text-[#17143F]">{label}</p>
      <p className="mt-1 text-xs text-[#51607A]">Retrieving verified records from the backend.</p>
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
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E9E2FF] bg-[#FAF8FF] p-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9E2FF] bg-white text-[#6941F5]">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-3.5 text-sm font-semibold text-[#17143F]">{title}</h3>
      {description && (
        <p className="mt-1 max-w-md text-xs leading-relaxed text-[#51607A]">{description}</p>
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
    <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50/60 p-8 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-200 bg-white text-rose-600">
        <AlertCircle className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-[#17143F]">{title}</h3>
      <p className="mt-1 max-w-md text-xs text-rose-700">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-xl bg-[#6941F5] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5427D9]"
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17143F]/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="console-dialog-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="console-dialog-title"
              className="text-lg font-bold text-[#17143F]"
            >
              {title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#51607A]">
              {description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {extraField}

          {showReasonInput && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#17143F]">
                {reasonLabel}
                {requireReason ? (
                  <span className="ml-1 text-rose-600">*</span>
                ) : (
                  <span className="ml-1 font-normal text-[#51607A]">(optional)</span>
                )}
              </label>
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={reasonPlaceholder}
                className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-[#17143F] placeholder-[#51607A]/70 focus:border-[#6941F5] focus:bg-white focus:outline-none"
              />
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#51607A] transition-colors hover:bg-[#FAF8FF] hover:text-[#17143F] disabled:opacity-50"
            >
              {cancelLabel}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-50 ${
                variant === 'danger'
                  ? 'bg-rose-600 hover:bg-rose-700'
                  : 'bg-[#6941F5] hover:bg-[#5427D9]'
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
    success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    error: 'border-rose-200 bg-rose-50 text-rose-800',
    warning: 'border-amber-200 bg-amber-50 text-amber-800',
    info: 'border-[#E9E2FF] bg-[#FAF8FF] text-[#17143F]',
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
    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E9E2FF] px-5 py-3.5 text-xs text-[#51607A] sm:flex-row">
      <span>
        Showing <strong className="font-semibold text-[#17143F]">{start}</strong> to{' '}
        <strong className="font-semibold text-[#17143F]">{end}</strong> of{' '}
        <strong className="font-semibold text-[#17143F]">{totalItems}</strong> records
      </span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E9E2FF] bg-white px-2.5 font-medium text-[#17143F] hover:bg-[#FAF8FF] disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Prev
        </button>
        <span className="px-2 font-medium text-[#17143F]">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E9E2FF] bg-white px-2.5 font-medium text-[#17143F] hover:bg-[#FAF8FF] disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

