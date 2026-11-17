import { cn } from "@/lib/utils";
import React from "react";

export default function Heading({
  className,
  children,
  as = "h2",
  variant = "medium",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  variant?: "big" | "medium" | "small";
}) {
  const Tag = as;
  const variants = {
    big: "text-4xl md:text-6xl lg:text-[80px] tracking-tight font-bold",
    medium: "text-xl md:text-2xl lg:text-3xl tracking-tight font-bold",
    small: "text-lg md:text-xl font-semibold",
    none: "",
  };
  return (
    <Tag
      className={cn(
        "font-sans tracking-tight",
        variants[variant],
        className
      )}
    >
      {children}
    </Tag>
  );
}
