import React from "react";

export default function PricingLoading() {
  return (
    <div className="min-h-screen bg-[#FDFCFE] px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto space-y-10 animate-pulse">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="h-4 w-28 bg-[#E8DFF0] rounded-full mx-auto" />
        <div className="h-9 w-72 bg-[#E8DFF0] rounded-xl mx-auto" />
        <div className="h-4 w-96 max-w-full bg-[#F3EFFF] rounded-lg mx-auto" />
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-[480px] bg-[#FFFFFF] border border-[#E6E1EC] rounded-3xl p-8 space-y-6 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="h-5 w-24 bg-[#E8DFF0] rounded-md" />
              <div className="h-9 w-32 bg-[#E8DFF0] rounded-lg" />
              <div className="space-y-2 pt-4">
                {[1, 2, 3, 4, 5].map((j) => (
                  <div key={j} className="h-4 w-full bg-[#FFFFFF] rounded" />
                ))}
              </div>
            </div>
            <div className="h-12 w-full bg-[#E8DFF0] rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
