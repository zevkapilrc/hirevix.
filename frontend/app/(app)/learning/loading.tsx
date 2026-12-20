import React from "react";

export default function LearningLoading() {
  return (
    <div className="min-h-screen bg-[#FDFCFE] px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Hero Header */}
      <div className="space-y-3">
        <div className="h-4 w-28 bg-[#E8DFF0] rounded-full" />
        <div className="h-9 w-64 bg-[#E8DFF0] rounded-xl" />
        <div className="h-4 w-80 bg-[#F3EFFF] rounded-lg" />
      </div>

      {/* Taxonomy Pills */}
      <div className="flex gap-2 overflow-x-auto py-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-9 w-32 shrink-0 bg-[#FFFFFF] border border-[#E6E1EC] rounded-full" />
        ))}
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-80 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl overflow-hidden shadow-xs flex flex-col">
            <div className="h-40 bg-[#FFFFFF] border-b border-[#E6E1EC]" />
            <div className="p-5 space-y-3 flex-1">
              <div className="h-4 w-20 bg-[#E8DFF0] rounded-md" />
              <div className="h-5 w-full bg-[#E8DFF0] rounded-md" />
              <div className="h-4 w-2/3 bg-[#F3EFFF] rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
