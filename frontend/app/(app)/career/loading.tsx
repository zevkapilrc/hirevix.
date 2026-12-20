import React from "react";

export default function CareerLoading() {
  return (
    <div className="min-h-screen bg-[#FDFCFE] px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Header */}
      <div className="space-y-3">
        <div className="h-4 w-32 bg-[#E8DFF0] rounded-full" />
        <div className="h-9 w-72 bg-[#E8DFF0] rounded-xl" />
        <div className="h-4 w-96 max-w-full bg-[#F3EFFF] rounded-lg" />
      </div>

      {/* DNA & Readiness Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 h-80 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="h-6 w-48 bg-[#E8DFF0] rounded-md" />
          <div className="h-48 bg-[#FFFFFF] rounded-xl border border-dashed border-[#E6E1EC]" />
        </div>
        <div className="lg:col-span-4 h-80 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="h-6 w-36 bg-[#E8DFF0] rounded-md" />
          <div className="flex justify-center items-center h-48">
            <div className="w-32 h-32 rounded-full border-4 border-[#E6E1EC] bg-[#FFFFFF]" />
          </div>
        </div>
      </div>
    </div>
  );
}
