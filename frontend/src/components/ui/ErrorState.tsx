"use client";

import React from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { cn } from "@/src/lib/utils";

export interface ErrorStateProps {
  title?: string;
  message?: string;
  remedy?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  message = "We couldn't connect to the service or complete your request.",
  remedy = "Please check your network connection and click retry, or try uploading again.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "w-full flex flex-col items-center justify-center p-8 text-center rounded-2xl border border-[#DC2626]/20 bg-[#FEF2F2]/60",
        className
      )}
    >
      <div className="w-12 h-12 rounded-full bg-[#FEF2F2] border border-[#DC2626]/25 text-[#DC2626] flex items-center justify-center mb-3">
        <AlertCircle className="w-6 h-6 stroke-[1.75]" />
      </div>
      <h3 className="font-display font-semibold text-lg text-[#1B1535]">{title}</h3>
      <p className="text-sm text-[#3B3558] max-w-md mt-1.5 leading-relaxed">{message}</p>
      {remedy && (
        <p className="text-xs text-[#6B6585] max-w-sm mt-1 mb-5">{remedy}</p>
      )}
      {onRetry && (
        <Button
          variant="outline"
          size="md"
          onClick={onRetry}
          leftIcon={<RotateCcw className="w-4 h-4" />}
        >
          Try again
        </Button>
      )}
    </div>
  );
}

export default ErrorState;
