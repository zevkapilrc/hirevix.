"use client";

import React, { useState, useEffect } from "react";

export interface ScanFinding {
  id: string;
  lineText: string;
  tag: string;
  status: "warning" | "danger" | "success" | "info";
  fixSuggestion?: string;
}

export interface ScanDetectOverlayProps {
  findings: ScanFinding[];
  isSample?: boolean;
  className?: string;
  autoScan?: boolean;
}

export function ScanDetectOverlay({
  findings,
  isSample = false,
  className = "",
  autoScan = true,
}: ScanDetectOverlayProps) {
  const [activeScan, setActiveScan] = useState(autoScan);

  const getStatusColor = (status: ScanFinding["status"]) => {
    switch (status) {
      case "danger":
        return { border: "#E5484D", bg: "#FDEBEC", text: "#981B22" };
      case "warning":
        return { border: "#F5A524", bg: "#FFF4DB", text: "#8A5400" };
      case "success":
        return { border: "#10B981", bg: "#E6F7F0", text: "#0C5A35" };
      case "info":
      default:
        return { border: "#5F4A8B", bg: "#EAF2FF", text: "#0F46A0" };
    }
  };

  return (
    <div className={`relative p-5 bg-[#FFFFFF] rounded-card border border-[#DDE4EE] shadow-card overflow-hidden ${className}`}>
      {/* ── Sample tag if demo ── */}
      {isSample && (
        <div className="absolute top-3 right-3 z-20">
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider bg-[#F4F7FB] border border-[#DDE4EE] text-[#575163]">
            Sample Scan Output
          </span>
        </div>
      )}

      {/* ── 2px Horizontal Scan Beam with trailing fade ── */}
      {activeScan && (
        <div
          className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#5F4A8B] to-transparent z-10 pointer-events-none motion-safe:animate-[scanBeam_4s_ease-in-out_infinite]"
          aria-hidden="true"
        />
      )}

      {/* ── Resume lines with corner-bracket bounding boxes ── */}
      <div className="space-y-4">
        {findings.map((finding) => {
          const colors = getStatusColor(finding.status);
          return (
            <div
              key={finding.id}
              className="relative p-3 rounded-sm transition-all hover:bg-[#F4F7FB]"
            >
              {/* Corner-bracket decorations (4 corners) */}
              <div
                className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2"
                style={{ borderColor: colors.border }}
                aria-hidden="true"
              />
              <div
                className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2"
                style={{ borderColor: colors.border }}
                aria-hidden="true"
              />
              <div
                className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2"
                style={{ borderColor: colors.border }}
                aria-hidden="true"
              />
              <div
                className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2"
                style={{ borderColor: colors.border }}
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-4">
                <p className="text-xs sm:text-sm font-sans text-[#0E1B2C] leading-relaxed">
                  {finding.lineText}
                </p>

                {/* Mono-font tag */}
                <span
                  className="shrink-0 px-2 py-0.5 rounded text-[11px] font-mono font-bold tracking-tight"
                  style={{
                    backgroundColor: colors.bg,
                    color: colors.text,
                    border: `1px solid ${colors.border}40`,
                  }}
                >
                  {finding.tag}
                </span>
              </div>

              {finding.fixSuggestion && (
                <div className="mt-2 text-[11px] font-sans text-[#575163] flex items-center gap-1.5 pl-2 border-l-2 border-[#5F4A8B]">
                  <span className="font-semibold text-[#5F4A8B]">Suggested Fix:</span>
                  <span>{finding.fixSuggestion}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

