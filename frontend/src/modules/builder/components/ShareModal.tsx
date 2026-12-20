"use client";

import React, { useState, useRef } from "react";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
import {
  Share2,
  Copy,
  Check,
  X,
  Lock,
  Link2,
  ShieldCheck,
} from "lucide-react";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentTitle: string;
}

export function ShareModal({
  isOpen,
  onClose,
  documentTitle,
}: ShareModalProps) {
  const [privacy, setPrivacy] = useState<"private" | "link" | "public">("link");
  const [copied, setCopied] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  if (!isOpen) return null;

  const shareUrl = typeof window !== "undefined"
    ? `${window.location.origin}/resume/view/preview-token-7x9q`
    : "https://hirevix.ai/resume/view/preview-token-7x9q";

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 bg-navy-950/40  z-[70] flex items-center justify-center p-4 animate-in fade-in duration-150 select-none overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FFFFFF] rounded-2xl max-w-md w-full border border-[#E6E1EC] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6E1EC] bg-[#FFFFFF]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#E8DFF0] flex items-center justify-center text-[#5F4A8B] shadow-2xs">
              <Share2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#28252D]">Share Resume</h3>
              <p className="text-xs text-[#575163]">{documentTitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#FFFFFF] transition-colors cursor-pointer border-none bg-transparent"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-[#575163] uppercase tracking-wider mb-2">
              Access Permissions
            </label>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setPrivacy("link")}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  privacy === "link"
                    ? "border-[#5F4A8B] bg-[#E8DFF0]/30 ring-1 ring-[#5F4A8B]"
                    : "border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#5F4A8B]/40"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center">
                    <Link2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#28252D]">
                      Anyone with the link
                    </p>
                    <p className="text-[11px] text-[#575163]">
                      View high-fidelity candidate preview
                    </p>
                  </div>
                </div>
                {privacy === "link" && (
                  <Check className="w-4 h-4 text-[#5F4A8B]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setPrivacy("private")}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  privacy === "private"
                    ? "border-[#5F4A8B] bg-[#E8DFF0]/30 ring-1 ring-[#5F4A8B]"
                    : "border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#5F4A8B]/40"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#FFFFFF] text-[#575163] flex items-center justify-center">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#28252D]">
                      Private (Only you)
                    </p>
                    <p className="text-[11px] text-[#575163]">
                      Requires account authentication
                    </p>
                  </div>
                </div>
                {privacy === "private" && (
                  <Check className="w-4 h-4 text-[#5F4A8B]" />
                )}
              </button>
            </div>
          </div>

          {privacy === "link" && (
            <div className="space-y-1.5 pt-1 animate-in fade-in duration-150">
              <label className="block text-[10px] font-bold text-[#575163] uppercase tracking-wider">
                Public Share Link
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3.5 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition-colors shadow-2xs flex items-center gap-1.5 shrink-0 cursor-pointer border-none"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          <div className="p-3 rounded-xl bg-[#F5FAF7] border border-[#A8E1CD] flex items-center gap-2 text-[11px] text-[#10B981]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span className="font-medium">
              Your resume data is served securely through encrypted end-to-end delivery.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
