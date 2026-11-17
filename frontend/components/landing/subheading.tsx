import { cn } from "@/lib/utils";
import React from "react";

export default function SubHeading({
  children,
  as = "p",
  variant = "medium",
  className,
}: {
  children: React.ReactNode;
  as?: "p" | "h3" | "h2";
  variant?: "small" | "medium" | "big";
  className?: string;
}) {
  const variants = {
    big: "text-base md:text-lg lg:text-xl",
    medium: "text-sm md:text-base",
    small: "text-xs md:text-sm",
  };
  const Tag = as;

  return (
    <Tag
      className={cn(
        "text-white/60 font-mono tracking-wide",
        variants[variant],
        className
      )}
    >
      {children}
    </Tag>
  );
}
