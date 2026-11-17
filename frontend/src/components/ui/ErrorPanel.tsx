"use client";

import React, { useState } from "react";
import { AlertCircle, RefreshCw, ChevronDown, Copy, Check } from "lucide-react";
import { Button } from "./Button";

export interface ErrorPanelProps {
  title?: string;
  message: string;
  technicalDetails?: string | Error;
  onRetry?: () => void;
  actionLabel?: string;
  secondaryAction?: React.ReactNode;
  className?: string;
}

/**
 * HIREVIX ErrorPanel Component (Spec §8.10)
 * Actionable recovery path, semantic danger styling, and collapsible technical details.
 */
export const ErrorPanel: React.FC<ErrorPanelProps> = ({
  title = "Something went wrong",
  message,
  technicalDetails,
  onRetry,
  actionLabel = "Try again",
  secondaryAction,
  className = "",
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  const errorString =
    typeof technicalDetails === "string"
      ? technicalDetails
      : technicalDetails?.stack || technicalDetails?.message || "";

  const handleCopy = () => {
    if (errorString) {
      navigator.clipboard.writeText(errorString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className={`w-full bg-[var(--surface)] border border-status-danger/20 rounded-[24px] p-6 sm:p-8 shadow-soft text-left select-none ${className}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-start gap-4">
        {/* Semantic Danger Icon */}
        <div className="w-10 h-10 rounded-xl bg-status-danger/10 border border-status-danger/20 flex items-center justify-center text-status-danger shrink-0">
          <AlertCircle className="w-5 h-5 stroke-[1.5]" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-[var(--text)] tracking-tight mb-1">
            {title}
          </h3>
          <p className="text-sm text-[var(--text-2)] leading-relaxed mb-5">
            {message}
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3">
            {onRetry && (
              <Button
                variant="primary"
                size="sm"
                onClick={onRetry}
                leftIcon={<RefreshCw className="w-3.5 h-3.5 stroke-[1.5]" />}
              >
                {actionLabel}
              </Button>
            )}

            {secondaryAction}

            {errorString && (
              <button
                type="button"
                onClick={() => setShowDetails(!showDetails)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--bg-alt)] rounded-full border border-[var(--hairline)] transition-colors cursor-pointer"
              >
                <span>{showDetails ? "Hide technical details" : "View technical details"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 stroke-[1.5] transition-transform duration-150 ${
                    showDetails ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}
          </div>

          {/* Collapsible Technical Details */}
          {showDetails && errorString && (
            <div className="mt-4 pt-4 border-t border-[var(--hairline)]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-3)]">
                  Stack / Error Trace
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-navy-900 hover:underline cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-status-success stroke-[1.5]" />
                      <span className="text-status-success">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 stroke-[1.5]" />
                      <span>Copy trace</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="font-mono text-xs text-[var(--text)] bg-[var(--bg-alt)] p-4 rounded-xl overflow-x-auto max-h-48 border border-[var(--hairline)] leading-relaxed select-text">
                {errorString}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorPanel;
