"use client";

import React, { Suspense } from "react";
import AdminPaymentsPage from "../payments/page";

export default function AdminUpiVerificationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">Loading UPI Verification Console...</div>}>
      <AdminPaymentsPage />
    </Suspense>
  );
}

