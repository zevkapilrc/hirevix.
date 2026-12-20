"use client";

import React from "react";

export function JobCardSkeleton() {
  return (
    <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs animate-pulse space-y-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className="w-11 h-11 rounded-xl bg-[#F7F5F2] shrink-0" />
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="h-4 bg-[#F7F5F2] rounded w-2/3" />
            <div className="h-3 bg-[#F7F5F2] rounded w-1/3" />
          </div>
        </div>
        <div className="w-20 h-6 bg-[#F7F5F2] rounded-full shrink-0" />
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-[#E6E1EC]/60">
        <div className="h-3 bg-[#F7F5F2] rounded w-24" />
        <div className="h-3 bg-[#F7F5F2] rounded w-16" />
        <div className="h-3 bg-[#F7F5F2] rounded w-20" />
      </div>

      <div className="flex items-center gap-1.5 pt-1">
        <div className="h-5 bg-[#F7F5F2] rounded-md w-16" />
        <div className="h-5 bg-[#F7F5F2] rounded-md w-14" />
        <div className="h-5 bg-[#F7F5F2] rounded-md w-20" />
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-[#E6E1EC]/60">
        <div className="h-3 bg-[#F7F5F2] rounded w-24" />
        <div className="h-4 bg-[#F7F5F2] rounded w-16" />
      </div>
    </div>
  );
}

export function JobDetailSkeleton() {
  return (
    <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs animate-pulse space-y-6">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-[#F7F5F2] shrink-0" />
        <div className="space-y-2 flex-1">
          <div className="h-5 bg-[#F7F5F2] rounded w-3/4" />
          <div className="h-4 bg-[#F7F5F2] rounded w-1/2" />
          <div className="h-3 bg-[#F7F5F2] rounded w-1/3" />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-[#E6E1EC]">
        <div className="h-10 bg-[#F7F5F2] rounded-xl flex-1" />
        <div className="h-10 bg-[#F7F5F2] rounded-xl w-24" />
      </div>

      <div className="space-y-3 pt-4 border-t border-[#E6E1EC]">
        <div className="h-4 bg-[#F7F5F2] rounded w-1/4" />
        <div className="h-3 bg-[#F7F5F2] rounded w-full" />
        <div className="h-3 bg-[#F7F5F2] rounded w-5/6" />
        <div className="h-3 bg-[#F7F5F2] rounded w-4/6" />
      </div>

      <div className="space-y-3 pt-4 border-t border-[#E6E1EC]">
        <div className="h-4 bg-[#F7F5F2] rounded w-1/3" />
        <div className="flex gap-2">
          <div className="h-6 bg-[#F7F5F2] rounded-md w-16" />
          <div className="h-6 bg-[#F7F5F2] rounded-md w-20" />
          <div className="h-6 bg-[#F7F5F2] rounded-md w-24" />
        </div>
      </div>
    </div>
  );
}

export function JobSkeletonLoader() {
  return (
    <div className="space-y-3">
      <JobCardSkeleton />
      <JobCardSkeleton />
      <JobCardSkeleton />
    </div>
  );
}

