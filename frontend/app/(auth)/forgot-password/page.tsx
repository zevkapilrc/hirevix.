"use client";

import React from "react";
import { AuthLayout } from "@/src/components/auth/AuthLayout";
import { UnifiedForgotPasswordForm } from "@/src/components/auth/UnifiedForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthLayout>
      <UnifiedForgotPasswordForm />
    </AuthLayout>
  );
}
