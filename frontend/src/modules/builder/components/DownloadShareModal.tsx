"use client";

import React, { useState, useRef } from "react";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  useStudioEntitlement,
  computeEffectiveShowWatermark,
} from "../hooks/useStudioEntitlement";
import Link from "next/link";
import {
  Download,
  Share2,
  Copy,
  Check,
  X,
  FileText,
  FileCode,
  ShieldCheck,
  Sparkles,
  Printer,
  Globe,
  Lock,
  ArrowRight,
  Briefcase,
  Bot,
} from "lucide-react";

interface DownloadShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentTitle: string;
  onDownloadPDF: () => void;
  onDownloadDOCX: () => void;
  onExportTXT: () => void;
}

export function DownloadShareModal({
  isOpen,
  onClose,
  documentTitle,
  onDownloadPDF,
  onDownloadDOCX,
  onExportTXT,
}: DownloadShareModalProps) {
  const [activeTab, setActiveTab] = useState<"download" | "share">("download");
  const [selectedFormat, setSelectedFormat] = useState<"pdf" | "docx" | "txt">("pdf");
  const [fileName, setFileName] = useState(() =>
    documentTitle.replace(/[^a-zA-Z0-9_-]/g, "_") || "Hirevix_Resume"
  );
  const { showWatermark, setShowWatermark } = useTemplateEngineStore();
  const { isPro } = useStudioEntitlement();
  const includeWatermark = computeEffectiveShowWatermark(isPro, showWatermark);
  const [isPublicLink, setIsPublicLink] = useState(true);
  const [expiryOption, setExpiryOption] = useState<"7d" | "30d" | "never">("30d");
  const [copied, setCopied] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  if (!isOpen) return null;

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/resume/builder?shared=${encodeURIComponent(fileName.toLowerCase())}`
      : `https://hirevix.ai/resume/builder?shared=${encodeURIComponent(fileName.toLowerCase())}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const triggerDownloadAction = () => {
    setShowConfetti(true);
    setDownloadSuccess(true);

    if (selectedFormat === "pdf") {
      onDownloadPDF();
    } else if (selectedFormat === "docx") {
      onDownloadDOCX();
    } else {
      onExportTXT();
    }

    setTimeout(() => {
      setShowConfetti(false);
    }, 3500);
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 bg-[#000000]/45 z-[70] flex items-center justify-center p-4 animate-in fade-in duration-150 overscroll-none"
    >
      {/* ── CSS CONFETTI ANIMATION OVERLAY ── */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-60 overflow-hidden">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2.5 h-2.5 rounded-xs animate-bounce"
              style={{
                top: `${Math.random() * 20}%`,
                left: `${Math.random() * 100}%`,
                backgroundColor: ["#5F4A8B", "#16A34A", "#000000", "#D97706", "#5F4A8B"][i % 5],
                transform: `rotate(${Math.random() * 360}deg)`,
                animationDuration: `${1 + Math.random() * 2}s`,
                animationIterationCount: 2,
              }}
            />
          ))}
        </div>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FFFFFF] rounded-2xl max-w-lg w-full border border-[#E6E1EC] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header with Tabs */}
        <div className="border-b border-[#E6E1EC] bg-[#FFFFFF] p-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("download")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === "download"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#626262] hover:text-[#171717]"
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("share")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === "share"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#626262] hover:text-[#171717]"
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Share Link
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8A8A8A] hover:text-[#171717] hover:bg-black/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {activeTab === "download" ? (
            <>
              {/* Format Choice: PDF, DOCX, TXT */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#626262] uppercase tracking-wider">
                  Select Format
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedFormat("pdf")}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedFormat === "pdf"
                        ? "border-[#5F4A8B] bg-[#F7F5F2]/60 text-[#5F4A8B] font-bold shadow-xs"
                        : "border-[#E6E1EC] bg-[#FFFFFF] text-[#626262] hover:bg-[#FFFFFF]"
                    }`}
                  >
                    <div className="text-sm font-bold">PDF</div>
                    <div className="text-[10px] opacity-75 mt-0.5">ATS Recommended</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedFormat("docx")}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedFormat === "docx"
                        ? "border-[#5F4A8B] bg-[#F7F5F2]/60 text-[#5F4A8B] font-bold shadow-xs"
                        : "border-[#E6E1EC] bg-[#FFFFFF] text-[#626262] hover:bg-[#FFFFFF]"
                    }`}
                  >
                    <div className="text-sm font-bold">DOCX</div>
                    <div className="text-[10px] opacity-75 mt-0.5">Editable Word</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedFormat("txt")}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedFormat === "txt"
                        ? "border-[#5F4A8B] bg-[#F7F5F2]/60 text-[#5F4A8B] font-bold shadow-xs"
                        : "border-[#E6E1EC] bg-[#FFFFFF] text-[#626262] hover:bg-[#FFFFFF]"
                    }`}
                  >
                    <div className="text-sm font-bold">TXT</div>
                    <div className="text-[10px] opacity-75 mt-0.5">Plain Text</div>
                  </button>
                </div>
              </div>

              {/* File Name Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#626262]">File Name</label>
                <div className="flex rounded-xl border border-[#E6E1EC] overflow-hidden focus-within:border-[#5F4A8B] focus-within:ring-2 focus-within:ring-[#5F4A8B]/15">
                  <input
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    className="flex-1 p-2.5 text-xs bg-[#FFFFFF] outline-none text-[#171717]"
                  />
                  <span className="p-2.5 text-xs text-[#8A8A8A] bg-[#F5F2F0] font-mono border-l border-[#E6E1EC]">
                    .{selectedFormat}
                  </span>
                </div>
              </div>

              {/* Hirevix Studio Watermark Control */}
              <div className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-[#171717]">Hirevix Studio Watermark</span>
                    {!isPro && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#F1ECEE] text-[#716A6D] text-[9px] font-bold">
                        <Lock className="w-2.5 h-2.5" /> Free Plan
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-[#626262]">
                    {includeWatermark
                      ? isPro
                        ? "Discreet 'Hirevix Studio' footer included (Pro can toggle off)"
                        : "Free plan: Discreet 'Hirevix Studio' footer always included"
                      : "Pro tier: Clean export without 'Hirevix Studio' branding"}
                  </div>
                </div>

                <label className={`relative inline-flex items-center ${isPro ? "cursor-pointer" : "cursor-not-allowed opacity-65"}`}>
                  <input
                    type="checkbox"
                    checked={includeWatermark}
                    disabled={!isPro}
                    onChange={(e) => {
                      if (!isPro) return;
                      setShowWatermark(e.target.checked);
                    }}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-[#E8DFF0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#FFFFFF] after:border-[#E6E1EC] after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#5F4A8B]" />
                </label>
              </div>

              {/* Primary Download Button */}
              <button
                type="button"
                onClick={triggerDownloadAction}
                className="w-full py-3 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download {selectedFormat.toUpperCase()}</span>
              </button>
            </>
          ) : (
            <>
              {/* Share Public Link Section */}
              <div className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#16A34A]" />
                  <div>
                    <div className="text-xs font-semibold text-[#171717]">Public Share Link</div>
                    <div className="text-[11px] text-[#626262]">Anyone with this link can view your resume</div>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublicLink}
                    onChange={(e) => setIsPublicLink(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-[#E8DFF0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#FFFFFF] after:border-[#E6E1EC] after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#16A34A]" />
                </label>
              </div>

              {/* Link Box */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#626262]">Share URL</label>
                <div className="flex rounded-xl border border-[#E6E1EC] overflow-hidden">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    className="flex-1 p-2.5 text-xs bg-[#F5F2F0] text-[#626262] outline-none font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="px-4 bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              {/* Expiry & Share Status */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF]">
                  <span className="text-[#7E778B] block text-[10px] font-bold uppercase">Link Expiry</span>
                  <select
                    value={expiryOption}
                    onChange={(e) => setExpiryOption(e.target.value as any)}
                    className="mt-1 bg-transparent font-semibold text-[#28252D] outline-none w-full cursor-pointer"
                  >
                    <option value="7d">7 Days</option>
                    <option value="30d">30 Days</option>
                    <option value="never">Never (Permanent)</option>
                  </select>
                </div>

                <div className="p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF]">
                  <span className="text-[#7E778B] block text-[10px] font-bold uppercase">Access Status</span>
                  <span className="mt-1 font-semibold text-[#28252D] block">
                    {isPublicLink ? "Public Preview Enabled" : "Private Only"}
                  </span>
                </div>
              </div>
            </>
          )}

          {/* Success Banner & Next Steps */}
          {downloadSuccess && (
            <div className="p-4 rounded-xl bg-[#EAF3EE] border border-[#16A34A]/20 space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 text-xs font-bold text-[#166534]">
                <Sparkles className="w-4 h-4 text-[#16A34A]" />
                <span>Resume successfully ready! Next steps for your career:</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <Link
                  href="/interview"
                  className="flex-1 py-2 px-3 rounded-lg bg-[#FFFFFF] border border-[#16A34A]/30 text-xs font-semibold text-[#166534] hover:bg-[#166534] hover:text-white transition-all flex items-center justify-center gap-1.5 shadow-2xs"
                >
                  <Bot className="w-3.5 h-3.5" />
                  Practice AI Interview
                </Link>

                <Link
                  href="/jobs"
                  className="flex-1 py-2 px-3 rounded-lg bg-[#FFFFFF] border border-[#16A34A]/30 text-xs font-semibold text-[#166534] hover:bg-[#166534] hover:text-white transition-all flex items-center justify-center gap-1.5 shadow-2xs"
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  Find Matching Jobs
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
