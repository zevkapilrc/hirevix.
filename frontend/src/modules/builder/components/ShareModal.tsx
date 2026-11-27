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
    : "https://hyrevix.ai/resume/view/preview-token-7x9q";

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
      className="fixed inset-0 bg-navy-950/40 backdrop-blur-xs z-[70] flex items-center justify-center p-4 animate-in fade-in duration-150 select-none overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-md w-full border border-[#E9E2FF] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E9E2FF] bg-[#FFFFFF]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F0ECFF] flex items-center justify-center text-[#6941F5] shadow-2xs">
              <Share2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#17143F]">Share Resume</h3>
              <p className="text-xs text-[#51607A]">{documentTitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] transition-colors cursor-pointer border-none bg-transparent"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-[#51607A] uppercase tracking-wider mb-2">
              Access Permissions
            </label>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setPrivacy("link")}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  privacy === "link"
                    ? "border-[#6941F5] bg-[#F0ECFF]/30 ring-1 ring-[#6941F5]"
                    : "border-[#E9E2FF] bg-white hover:border-[#6941F5]/40"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center">
                    <Link2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#17143F]">
                      Anyone with the link
                    </p>
                    <p className="text-[11px] text-[#51607A]">
                      View high-fidelity candidate preview
                    </p>
                  </div>
                </div>
                {privacy === "link" && (
                  <Check className="w-4 h-4 text-[#6941F5]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setPrivacy("private")}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  privacy === "private"
                    ? "border-[#6941F5] bg-[#F0ECFF]/30 ring-1 ring-[#6941F5]"
                    : "border-[#E9E2FF] bg-white hover:border-[#6941F5]/40"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-[#51607A] flex items-center justify-center">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#17143F]">
                      Private (Only you)
                    </p>
                    <p className="text-[11px] text-[#51607A]">
                      Requires account authentication
                    </p>
                  </div>
                </div>
                {privacy === "private" && (
                  <Check className="w-4 h-4 text-[#6941F5]" />
                )}
              </button>
            </div>
          </div>

          {privacy === "link" && (
            <div className="space-y-1.5 pt-1 animate-in fade-in duration-150">
              <label className="block text-[10px] font-bold text-[#51607A] uppercase tracking-wider">
                Public Share Link
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-[#17143F] focus:outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3.5 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9] transition-colors shadow-2xs flex items-center gap-1.5 shrink-0 cursor-pointer border-none"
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
