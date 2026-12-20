import React from "react";

export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-[#FDFCFE] px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Welcome Banner */}
      <div className="h-40 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-6 space-y-3 shadow-xs">
        <div className="h-4 w-28 bg-[#E8DFF0] rounded-full" />
        <div className="h-8 w-60 bg-[#E8DFF0] rounded-xl" />
        <div className="h-4 w-80 bg-[#F3EFFF] rounded" />
      </div>

      {/* Key Metric Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-5 space-y-2 shadow-xs">
            <div className="h-3 w-20 bg-[#F3EFFF] rounded" />
            <div className="h-7 w-16 bg-[#E8DFF0] rounded-lg" />
          </div>
        ))}
      </div>

      {/* Main Content Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 h-96 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="h-6 w-48 bg-[#E8DFF0] rounded-md" />
          <div className="h-64 bg-[#FFFFFF] rounded-xl border border-dashed border-[#E6E1EC]" />
        </div>
        <div className="lg:col-span-4 h-96 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="h-6 w-36 bg-[#E8DFF0] rounded-md" />
          <div className="space-y-3 pt-2">
            {[1, 2, 3, 4].map((j) => (
              <div key={j} className="h-10 bg-[#FFFFFF] rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
