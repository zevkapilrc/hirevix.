"use client";

import React from "react";
import { ProgressiveAuthGateway } from "./ProgressiveAuthGateway";

export interface SignInFormProps {
  initialMode?: "signin" | "signup";
}

export function SignInForm({ initialMode = "signin" }: SignInFormProps) {
  return <ProgressiveAuthGateway />;
}

export default SignInForm;
