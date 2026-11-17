"use client";

import React, { Suspense } from "react";
import { AuthLayout } from "@/src/components/auth/AuthLayout";
import { UnifiedResetPasswordForm } from "@/src/components/auth/UnifiedResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <AuthLayout>
      <Suspense fallback={<div className="p-8 text-center text-small text-ink-700">Loading reset verification...</div>}>
        <UnifiedResetPasswordForm />
      </Suspense>
    </AuthLayout>
  );
}
