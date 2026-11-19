"use client";

import React from "react";
import { UnifiedLoginForm } from "./UnifiedLoginForm";

export interface SignInFormProps {
  initialMode?: "signin" | "signup";
}

export function SignInForm({ initialMode = "signin" }: SignInFormProps) {
  return <UnifiedLoginForm />;
}

export default SignInForm;
