import React from "react";

export default function ContactLoading() {
  return (
    <div className="min-h-screen bg-[#FDFCFE] px-4 sm:px-6 lg:px-8 py-12 max-w-5xl mx-auto space-y-8 animate-pulse">
      {/* Header */}
      <div className="space-y-3">
        <div className="h-4 w-28 bg-[#E8DFF0] rounded-full" />
        <div className="h-9 w-64 bg-[#E8DFF0] rounded-xl" />
        <div className="h-4 w-80 max-w-full bg-[#F3EFFF] rounded-lg" />
      </div>

      {/* Contact Form Card */}
      <div className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-3xl p-8 space-y-6 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="h-12 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl" />
          <div className="h-12 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl" />
        </div>
        <div className="h-12 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl" />
        <div className="h-32 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl" />
        <div className="h-12 w-40 bg-[#E8DFF0] rounded-xl" />
      </div>
    </div>
  );
}
