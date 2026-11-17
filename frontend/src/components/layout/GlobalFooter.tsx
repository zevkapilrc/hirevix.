"use client";

import React from "react";
import { HirevixFooter } from "./HirevixFooter";
import { HirevixMark } from "@/components/ui/HirevixLogo";

export const BrandMark = HirevixMark;
export const NAVIGATION_SECTIONS = [];
export const TRUST_ELEMENTS = [
  { label: "Candidate-isolated privacy", icon: "lock" },
  { label: "Deterministic ATS engine", icon: "cpu" },
  { label: "Encrypted at rest & in transit", icon: "shield" },
];

export interface GlobalFooterProps {
  showPreFooter?: boolean;
}

export default function GlobalFooter({ showPreFooter }: GlobalFooterProps = {}) {
  return <HirevixFooter />;
}

export { HirevixFooter };
