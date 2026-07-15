"use client";
import React, { useEffect } from "react";
import { Button } from "@/src/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("System crash detected:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface-0 px-6 text-center">
      {/* Tech grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none" 
        style={{
          backgroundImage: `linear-gradient(to right, var(--text) 1px, transparent 1px), linear-gradient(to bottom, var(--text) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }} 
      />

      <div className="relative z-10 max-w-md flex flex-col items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-error bg-opacity-10 text-error border border-error border-opacity-20 flex items-center justify-center text-2xl font-bold">
          ⚠️
        </div>
        
        <div>
          <h2 className="font-heading font-bold text-2xl text-text-primary mb-2">
            System Error Encountered
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            We encountered an unexpected workspace disruption. The core team has been notified.
          </p>
        </div>

        {error.digest && (
          <div className="bg-surface-2 border border-border-dark p-3 rounded-xl font-mono text-xs text-text-muted w-full break-all">
            Digest Code: {error.digest}
          </div>
        )}

        <div className="flex gap-4">
          <Button variant="primary" onClick={reset}>
            Restore Workspace
          </Button>
          <Button variant="outline" onClick={() => window.location.href = "/"}>
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
}
