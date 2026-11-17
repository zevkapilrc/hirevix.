import { cn } from "@/lib/utils";
import React from "react";

interface Props {
  imageUrl: string;
  className?: string;
  alt?: string;
}

export default function BgFrame({ imageUrl, className, alt = "Image frame" }: Props) {
  return (
    <div
      className={cn(
        "relative bg-neutral-950 border border-white/10 overflow-hidden p-1.5 rounded-lg",
        className
      )}
    >
      <img
        src={imageUrl}
        alt={alt}
        className="w-full h-auto object-cover rounded"
        loading="lazy"
      />
    </div>
  );
}
