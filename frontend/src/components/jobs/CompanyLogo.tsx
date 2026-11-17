"use client";

import React from "react";
import { MonogramTile } from "@/src/components/ui/MonogramTile";

export interface CompanyLogoProps {
  companyName: string;
  logoUrl?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

/**
 * CompanyLogo primitive: Strictly adheres to Section 3 No-Image Mode.
 * Renders verified initials and tinted monograms in code.
 */
export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  companyName,
  size = "md",
  className = "",
}) => {
  const monogramSize = size === "xl" || size === "lg" ? "lg" : size === "sm" ? "sm" : "md";

  return (
    <MonogramTile
      name={companyName || "Organization"}
      size={monogramSize}
      className={className}
    />
  );
};
