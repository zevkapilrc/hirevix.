"use client";

import React from "react";
import { AuthLayout } from "@/src/components/auth/AuthLayout";
import { UnifiedSignUpForm } from "@/src/components/auth/UnifiedSignUpForm";

export default function SignUpPage() {
  return (
    <AuthLayout>
      <UnifiedSignUpForm />
    </AuthLayout>
  );
}
