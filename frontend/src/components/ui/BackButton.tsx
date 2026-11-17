"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export interface BackButtonProps {
  href?: string;
  onClick?: () => void;
  text?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "burgundy" | "dark" | "light" | "outline";
  direction?: "back" | "forward";
}

/**
 * Uiverse.io "Learn More" / "Back Button" by cssbuttons-io
 * Features an animated circle that expands to full width on hover,
 * with directional arrow transformation and smooth color transition.
 */
export function BackButton({
  href,
  onClick,
  text = "Go Back",
  className = "",
  size = "md",
  variant = "burgundy",
  direction = "back",
}: BackButtonProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick();
    } else if (!href) {
      e.preventDefault();
      if (typeof window !== "undefined" && window.history.length > 1) {
        router.back();
      } else {
        router.push("/");
      }
    }
  };

  const sizeClass = size === "sm" ? "size-sm" : size === "lg" ? "size-lg" : "";
  const variantClass =
    variant === "dark"
      ? "variant-dark"
      : variant === "burgundy"
      ? "variant-burgundy"
      : variant === "outline"
      ? "variant-outline"
      : "";

  const buttonContent = (
    <button
      onClick={handleClick}
      type="button"
      className={`learn-more uiverse-learn-more ${variantClass} ${sizeClass} ${className}`}
    >
      <span className="circle" aria-hidden="true">
        <span
          className={`icon arrow ${
            direction === "forward" ? "arrow-forward" : "arrow-back"
          }`}
        ></span>
      </span>
      <span className="button-text">{text}</span>
    </button>
  );

  if (href) {
    return (
      <Link href={href} className="no-underline inline-block">
        {buttonContent}
      </Link>
    );
  }

  return buttonContent;
}

export default BackButton;


