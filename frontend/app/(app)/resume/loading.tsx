import React from "react";

export default function ResumeLoading() {
  return (
    <div className="min-h-screen bg-[#FDFCFE] px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Hero Header Skeleton */}
      <div className="space-y-3">
        <div className="h-4 w-32 bg-[#E9E2FF] rounded-full" />
        <div className="h-9 w-72 bg-[#E7E3F5] rounded-xl" />
        <div className="h-4 w-96 max-w-full bg-[#F3EFFF] rounded-lg" />
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-28 bg-white border border-[#E7E3F5] rounded-2xl p-4 space-y-3 shadow-xs">
            <div className="h-4 w-24 bg-[#F3EFFF] rounded-md" />
            <div className="h-7 w-16 bg-[#E9E2FF] rounded-lg" />
          </div>
        ))}
      </div>

      {/* Main Studio Workspace Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 h-[520px] bg-white border border-[#E7E3F5] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="h-6 w-40 bg-[#E7E3F5] rounded-md" />
          <div className="h-10 w-full bg-[#FAF8FF] rounded-xl" />
          <div className="space-y-2 pt-4">
            <div className="h-4 w-full bg-[#F3EFFF] rounded" />
            <div className="h-4 w-5/6 bg-[#F3EFFF] rounded" />
            <div className="h-4 w-4/6 bg-[#F3EFFF] rounded" />
          </div>
        </div>
        <div className="lg:col-span-7 h-[520px] bg-white border border-[#E7E3F5] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="h-6 w-48 bg-[#E7E3F5] rounded-md" />
          <div className="h-full max-h-[420px] bg-[#FAF8FF] rounded-xl border border-dashed border-[#E7E3F5]" />
        </div>
      </div>
    </div>
  );
}
