import React from "react";

export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-[#FDFCFE] px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Welcome Banner */}
      <div className="h-40 bg-white border border-[#E7E3F5] rounded-2xl p-6 space-y-3 shadow-xs">
        <div className="h-4 w-28 bg-[#E9E2FF] rounded-full" />
        <div className="h-8 w-60 bg-[#E7E3F5] rounded-xl" />
        <div className="h-4 w-80 bg-[#F3EFFF] rounded" />
      </div>

      {/* Key Metric Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 bg-white border border-[#E7E3F5] rounded-2xl p-5 space-y-2 shadow-xs">
            <div className="h-3 w-20 bg-[#F3EFFF] rounded" />
            <div className="h-7 w-16 bg-[#E9E2FF] rounded-lg" />
          </div>
        ))}
      </div>

      {/* Main Content Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 h-96 bg-white border border-[#E7E3F5] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="h-6 w-48 bg-[#E7E3F5] rounded-md" />
          <div className="h-64 bg-[#FAF8FF] rounded-xl border border-dashed border-[#E7E3F5]" />
        </div>
        <div className="lg:col-span-4 h-96 bg-white border border-[#E7E3F5] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="h-6 w-36 bg-[#E7E3F5] rounded-md" />
          <div className="space-y-3 pt-2">
            {[1, 2, 3, 4].map((j) => (
              <div key={j} className="h-10 bg-[#FAF8FF] rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
