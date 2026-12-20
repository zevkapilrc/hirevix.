"use client";

import React from "react";

export interface EnterpriseCardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  bordered?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export const EnterpriseCard: React.FC<EnterpriseCardProps> = ({
  children,
  elevated = false,
  bordered = true,
  padding = "md",
  className = "",
  ...props
}) => {
  const paddingStyles = {
    none: "p-0",
    sm: "p-3 sm:p-4",
    md: "p-5 sm:p-6",
    lg: "p-6 sm:p-8",
  };

  return (
    <div
      className={`bg-[#FFFFFF] rounded-2xl transition-all ${
        bordered ? "border border-[#E5D5D8]" : ""
      } ${
        elevated ? "shadow-md hover:shadow-lg" : "shadow-2xs"
      } ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default EnterpriseCard;
