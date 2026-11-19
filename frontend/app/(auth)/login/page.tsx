"use client";

import React from "react";
import { AuthLayout } from "@/src/components/auth/AuthLayout";
import { UnifiedLoginForm } from "@/src/components/auth/UnifiedLoginForm";

export default function LoginPage() {
  return (
    <AuthLayout>
      <UnifiedLoginForm />
    </AuthLayout>
  );
}
