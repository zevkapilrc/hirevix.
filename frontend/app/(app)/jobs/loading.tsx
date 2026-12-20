import React from "react";

export default function JobsLoading() {
  return (
    <div className="min-h-screen bg-[#FDFCFE] px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto space-y-6 animate-pulse">
      {/* Header & Search Bar Skeleton */}
      <div className="space-y-4">
        <div className="h-8 w-64 bg-[#E8DFF0] rounded-xl" />
        <div className="h-14 w-full bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl shadow-xs" />
      </div>

      {/* Category Pills Skeleton */}
      <div className="flex gap-2 overflow-x-auto py-2">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-9 w-28 shrink-0 bg-[#FFFFFF] border border-[#E6E1EC] rounded-full" />
        ))}
      </div>

      {/* 2-Column Layout (Filters + Job Cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        <div className="hidden lg:block lg:col-span-3 h-[480px] bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-5 space-y-4 shadow-xs">
          <div className="h-5 w-20 bg-[#E8DFF0] rounded-md" />
          <div className="space-y-3 pt-2">
            {[1, 2, 3, 4].map((j) => (
              <div key={j} className="h-8 w-full bg-[#FFFFFF] rounded-lg" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-9 space-y-4">
          {[1, 2, 3, 4].map((k) => (
            <div key={k} className="h-32 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-5 space-y-3 shadow-xs">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="h-5 w-48 bg-[#E8DFF0] rounded-md" />
                  <div className="h-4 w-32 bg-[#F3EFFF] rounded" />
                </div>
                <div className="h-7 w-20 bg-[#E8DFF0] rounded-full" />
              </div>
              <div className="flex gap-2 pt-2">
                <div className="h-5 w-16 bg-[#FFFFFF] rounded-md" />
                <div className="h-5 w-24 bg-[#FFFFFF] rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
