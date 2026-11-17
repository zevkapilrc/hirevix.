"use client";

import React, { useState } from "react";
import { ThumbsUp, ThumbsDown, Check, ShieldCheck, Send } from "lucide-react";

export function FeedbackStrip() {
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [detail, setDetail] = useState("");
  const [showInput, setShowInput] = useState(false);

  const handleThumbClick = (type: "up" | "down") => {
    setFeedback(type);
    if (type === "down") {
      setShowInput(true);
    } else {
      setShowInput(false);
      setSubmitted(true);
    }
  };

  const handleDetailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setShowInput(false);
  };

  return (
    <div className="border-t border-[var(--hx-border)] bg-[var(--hx-surface)]/60 backdrop-blur-sm py-4">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Confidence & Accuracy Metric */}
        <div className="flex items-center gap-2.5 text-xs text-[var(--hx-text-muted)]">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Audit Accuracy: High Confidence</span>
          </div>
          <span>&bull;</span>
          <span>Deterministic parsing &bull; Exact document attribution</span>
        </div>

        {/* Feedback buttons */}
        <div className="flex items-center gap-3">
          {submitted ? (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
              <Check className="w-4 h-4" />
              <span>Thank you for your feedback! It helps improve our parsing accuracy.</span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-xs text-[var(--hx-text-muted)]">Was this analysis accurate?</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleThumbClick("up")}
                  className={`p-1.5 rounded-lg border transition-all ${
                    feedback === "up"
                      ? "bg-emerald-500/15 border-emerald-500 text-emerald-500"
                      : "border-[var(--hx-border)] bg-[var(--hx-bg)] text-[var(--hx-text-muted)] hover:text-emerald-500 hover:border-emerald-500/50"
                  }`}
                  aria-label="Thumbs up"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleThumbClick("down")}
                  className={`p-1.5 rounded-lg border transition-all ${
                    feedback === "down"
                      ? "bg-red-500/15 border-red-500 text-red-500"
                      : "border-[var(--hx-border)] bg-[var(--hx-bg)] text-[var(--hx-text-muted)] hover:text-red-400 hover:border-red-500/50"
                  }`}
                  aria-label="Thumbs down"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Downvote detail input */}
      {showInput && !submitted && (
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mt-3">
          <form
            onSubmit={handleDetailSubmit}
            className="flex items-center gap-2 max-w-xl ml-auto"
          >
            <input
              type="text"
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="What was off? (e.g. misread a company, marked a skill missing)"
              className="flex-1 text-xs rounded-xl px-3 py-2 bg-[var(--hx-bg)] border border-[var(--hx-border)] text-[var(--hx-text)] placeholder-[var(--hx-text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--hx-primary)]"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--hx-primary)] text-white hover:opacity-90 transition-opacity flex items-center gap-1.5"
            >
              <Send className="w-3 h-3" />
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
