"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, Home, ShieldCheck } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("System error caught by boundary:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--bg)] px-6 text-center text-[var(--text)] selection:bg-[#5B3FD9]/20 selection:text-[#1B1535]">
      <div className="relative z-10 max-w-md w-full flex flex-col items-center gap-6 bg-[var(--surface)] border border-[var(--hairline)] p-8 sm:p-10 rounded-[28px] shadow-soft">
        
        {/* Status Icon - Semantic Error Red */}
        <div className="w-14 h-14 rounded-2xl bg-status-danger/10 border border-status-danger/20 text-status-danger flex items-center justify-center shadow-xs">
          <AlertCircle size={28} className="stroke-[1.5]" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-[var(--text)] tracking-tight m-0">
            System Notice
          </h2>
          <p className="text-sm text-[var(--text-2)] leading-relaxed m-0">
            A temporary interruption occurred while loading this view. Your profile data, active documents, and career progress remain safely preserved.
          </p>
        </div>

        {error.digest && (
          <div className="bg-[var(--bg-alt)] border border-[var(--hairline)] px-3.5 py-2 rounded-xl font-mono text-xs text-[var(--text-3)] w-full break-all">
            Reference ID: {error.digest}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 w-full pt-1">
          <Button
            variant="primary"
            size="md"
            onClick={reset}
            className="flex-1 min-w-[140px]"
            leftIcon={<RefreshCw size={14} className="stroke-[1.5]" />}
          >
            Reload workspace
          </Button>

          <Link href="/" className="flex-1 min-w-[140px] no-underline">
            <Button
              variant="secondary"
              size="md"
              className="w-full"
              leftIcon={<Home size={14} className="stroke-[1.5]" />}
            >
              Return home
            </Button>
          </Link>
        </div>

        <div className="text-xs text-[var(--text-3)] flex items-center gap-1.5 pt-4 border-t border-[var(--hairline)] w-full justify-center">
          <ShieldCheck size={14} className="text-status-success stroke-[1.5]" />
          <span>Candidate data and telemetry remain verified.</span>
        </div>

      </div>
    </div>
  );
}
