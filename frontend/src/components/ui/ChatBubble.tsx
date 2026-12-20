"use client";

import React from "react";
import { AvatarTile } from "./AvatarTile";
import { MonogramTile } from "./MonogramTile";
import { cn } from "@/lib/utils";

export interface ChatBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: string;
  senderName?: string;
  isStreaming?: boolean;
  className?: string;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * CHAT BUBBLE PRIMITIVE — Section 9 & 10.7 Mock & Tools
 * Hand-crafted speech containers for interview drills and copilot.
 * ═══════════════════════════════════════════════════════════════
 */
export function ChatBubble({
  role,
  content,
  timestamp,
  senderName,
  isStreaming = false,
  className,
  ...props
}: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex items-start gap-3 w-full my-2 select-text",
        isUser ? "flex-row-reverse" : "flex-row",
        className
      )}
      {...props}
    >
      {/* Avatar / Monogram */}
      {isUser ? (
        <AvatarTile name={senderName || "Candidate"} size="sm" />
      ) : (
        <MonogramTile name={senderName || "Hirevix. Copilot"} size="sm" variant="violet" />
      )}

      {/* Bubble Container */}
      <div
        className={cn(
          "max-w-[80%] sm:max-w-[70%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-xs text-left",
          isUser
            ? "bg-[#5F4A8B] text-white rounded-tr-xs"
            : "bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] rounded-tl-xs"
        )}
      >
        <div className="flex items-center justify-between gap-4 mb-1">
          <span
            className={cn(
              "text-[10px] font-bold font-mono uppercase tracking-wider",
              isUser ? "text-white/80" : "text-[#5F4A8B]"
            )}
          >
            {senderName || (isUser ? "You" : "Interviewer")}
          </span>
          {timestamp && (
            <span
              className={cn(
                "text-[9px] font-mono",
                isUser ? "text-white/70" : "text-[#7E778B]"
              )}
            >
              {timestamp}
            </span>
          )}
        </div>

        <p className="whitespace-pre-wrap">{content}</p>

        {isStreaming && (
          <span className="inline-block w-1.5 h-3.5 bg-[#5F4A8B] ml-1 animate-pulse align-middle" />
        )}
      </div>
    </div>
  );
}

export default ChatBubble;

