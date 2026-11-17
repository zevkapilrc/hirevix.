"use client";

import React from "react";

export const SkillGapSkeletonLoader: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header skeleton */}
      <div className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] p-8 space-y-4">
        <div className="h-4 w-32 bg-[#E5DED3] rounded-full" />
        <div className="h-8 w-64 bg-[#E5DED3] rounded-xl" />
        <div className="h-4 w-96 max-w-full bg-[#EEE9E0] rounded-md" />
        <div className="flex gap-2 pt-2">
          <div className="h-6 w-24 bg-[#EEE9E0] rounded-md" />
          <div className="h-6 w-24 bg-[#EEE9E0] rounded-md" />
          <div className="h-6 w-24 bg-[#EEE9E0] rounded-md" />
        </div>
      </div>

      {/* Summary bar skeleton */}
      <div className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] p-8 space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-6 w-48 bg-[#E5DED3] rounded-lg" />
          <div className="h-6 w-36 bg-[#EEE9E0] rounded-lg" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-28 bg-[#EEE9E0] rounded-2xl" />
            ))}
          </div>
          <div className="lg:col-span-5 h-28 bg-[#EEE9E0] rounded-2xl" />
        </div>
      </div>

      {/* Priority gaps skeleton */}
      <div className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] p-8 space-y-4">
        <div className="h-6 w-52 bg-[#E5DED3] rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-44 bg-[#EEE9E0] rounded-2xl" />
          <div className="h-44 bg-[#EEE9E0] rounded-2xl" />
        </div>
      </div>

      {/* Matrix table skeleton */}
      <div className="bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] p-6 space-y-4">
        <div className="h-10 w-full bg-[#EEE9E0] rounded-xl" />
        <div className="space-y-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-14 bg-[#EEE9E0]/60 rounded-xl border border-[#E7E3F5]" />
          ))}
        </div>
      </div>
    </div>
  );
};
