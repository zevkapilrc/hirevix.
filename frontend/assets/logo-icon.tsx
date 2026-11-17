import React from "react";

export default function LogoIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Hirevix Logo"
    >
      <rect width="40" height="40" rx="10" fill="currentColor" fillOpacity="0.12" />
      <path
        d="M12 10V30M28 10V30M12 20H28"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="3" fill="currentColor" />
      <path
        d="M20 12L22.5 16.5L20 15L17.5 16.5L20 12Z"
        fill="currentColor"
      />
    </svg>
  );
}
