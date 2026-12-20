import React from "react";

export default function TemplatesLoading() {
  return (
    <div className="min-h-screen bg-[#F7F5F2] px-4 sm:px-6 lg:px-8 pt-28 pb-10 max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="h-4 w-32 bg-[#DCE6E2] rounded-full mx-auto" />
        <div className="h-9 w-72 bg-[#DCE6E2] rounded-xl mx-auto" />
        <div className="h-4 w-96 max-w-full bg-[#DCE6E2] rounded-lg mx-auto" />
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 overflow-x-auto py-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-9 w-28 bg-[#FFFFFF] border border-[#E6E1EC] rounded-full shrink-0" />
        ))}
      </div>

      {/* Template Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-96 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl overflow-hidden shadow-xs flex flex-col p-4 space-y-4">
            <div className="h-72 bg-[#FFFFFF] rounded-xl border border-dashed border-[#E6E1EC]" />
            <div className="h-5 w-36 bg-[#E8DFF0] rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}
