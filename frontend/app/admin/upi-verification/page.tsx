"use client";

import React, { Suspense } from "react";
import AdminPaymentsPage from "../payments/page";

export default function AdminUpiVerificationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">Loading UPI Verification Console...</div>}>
      <AdminPaymentsPage />
    </Suspense>
  );
}

