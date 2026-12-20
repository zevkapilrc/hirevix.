import React from "react";

export default function InterviewLoading() {
  return (
    <div className="min-h-screen bg-[#FDFCFE] px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Header */}
      <div className="space-y-3">
        <div className="h-4 w-32 bg-[#E8DFF0] rounded-full" />
        <div className="h-9 w-64 bg-[#E8DFF0] rounded-xl" />
        <div className="h-4 w-96 max-w-full bg-[#F3EFFF] rounded-lg" />
      </div>

      {/* Mode Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-44 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]" />
            <div className="h-5 w-32 bg-[#E8DFF0] rounded-md" />
            <div className="h-4 w-full bg-[#F3EFFF] rounded" />
          </div>
        ))}
      </div>

      {/* Question Bank Stream Skeleton */}
      <div className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-6 space-y-4 shadow-xs">
        <div className="h-6 w-44 bg-[#E8DFF0] rounded-md" />
        <div className="space-y-3 pt-2">
          {[1, 2, 3].map((j) => (
            <div key={j} className="h-20 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl p-4 flex justify-between items-center">
              <div className="space-y-2 w-2/3">
                <div className="h-4 w-full bg-[#E8DFF0] rounded" />
                <div className="h-3 w-1/2 bg-[#F3EFFF] rounded" />
              </div>
              <div className="h-8 w-20 bg-[#E8DFF0] rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
