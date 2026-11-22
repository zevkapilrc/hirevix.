import React from "react";

export default function CareerLoading() {
  return (
    <div className="min-h-screen bg-[#FDFCFE] px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Header */}
      <div className="space-y-3">
        <div className="h-4 w-32 bg-[#E9E2FF] rounded-full" />
        <div className="h-9 w-72 bg-[#E7E3F5] rounded-xl" />
        <div className="h-4 w-96 max-w-full bg-[#F3EFFF] rounded-lg" />
      </div>

      {/* DNA & Readiness Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 h-80 bg-white border border-[#E7E3F5] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="h-6 w-48 bg-[#E7E3F5] rounded-md" />
          <div className="h-48 bg-[#FAF8FF] rounded-xl border border-dashed border-[#E7E3F5]" />
        </div>
        <div className="lg:col-span-4 h-80 bg-white border border-[#E7E3F5] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="h-6 w-36 bg-[#E7E3F5] rounded-md" />
          <div className="flex justify-center items-center h-48">
            <div className="w-32 h-32 rounded-full border-4 border-[#E9E2FF] bg-[#FAF8FF]" />
          </div>
        </div>
      </div>
    </div>
  );
}
