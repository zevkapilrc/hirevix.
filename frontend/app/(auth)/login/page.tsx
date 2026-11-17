"use client";

import React from "react";
import { AuthLayout } from "@/src/components/auth/AuthLayout";
import { ProgressiveAuthGateway } from "@/src/components/auth/ProgressiveAuthGateway";

export default function LoginPage() {
  return (
    <AuthLayout>
      <ProgressiveAuthGateway />
    </AuthLayout>
  );
}