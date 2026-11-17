"use client";

import React, { useState, useEffect } from "react";
import {
  FileText,
  CheckCircle2,
  Layers,
  Check,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import type { Detection } from "../types";

interface ResumeScannerProps {
  detections: Detection[];
  activeDetectionId: string | null;
  isComplete: boolean;
  fileName?: string;
}

export function ResumeScanner({
  detections,
  activeDetectionId,
  isComplete,
  fileName = "Resume.pdf",
}: ResumeScannerProps) {
  const [scannerY, setScannerY] = useState<number>(0);

  // Smooth wine laser line sweep
  useEffect(() => {
    if (isComplete) return;

    let start = Date.now();
    const cycle = 3200; // 3.2s per vertical sweep

    let reqId: number;
    const frame = () => {
      const elapsed = (Date.now() - start) % cycle;
      const progress = (elapsed / cycle) * 100;
      setScannerY(progress);
      reqId = requestAnimationFrame(frame);
    };

    reqId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(reqId);
  }, [isComplete]);

  return (
    <div className="h-full flex flex-col justify-between p-4 sm:p-6 lg:p-8 select-none relative bg-white">
      
      {/* Top Telemetry Header */}
      <div className="flex items-center justify-between mb-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6941F5] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6941F5]" />
          </span>
          <span className="font-bold text-[#172B45] tracking-tight">Real-Time Section Detection</span>
          <span className="text-[10px] font-mono text-[#758196] hidden sm:inline">&bull; Vector Text OCR</span>
        </div>

        <div className="text-[11px] font-mono text-[#17143F] px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#CFD7E2] font-semibold">
          {isComplete ? "Audit Complete (100%)" : "Scanning Layer..."}
        </div>
      </div>

      {/* Document Sheet Canvas Container */}
      <div className="relative flex-1 min-h-[460px] max-h-[620px] w-full max-w-[480px] mx-auto rounded-[20px] bg-white border border-[#E5EAF1] shadow-lg overflow-hidden flex flex-col">
        
        {/* Document Top Inspection Bar */}
        <div className="h-8 border-b border-[#E5EAF1] px-3.5 bg-[#F4F6F9] flex items-center justify-between text-[11px] text-[#536174] select-none">
          <div className="flex items-center gap-2 font-mono text-[10.5px]">
            <span className="text-[#17143F] font-semibold">{fileName.split(".").pop()?.toUpperCase() || "PDF"}</span>
            <span className="text-[#CFD7E2]">/</span>
            <span className="text-[#172B45]">Single Column</span>
            <span className="text-[#CFD7E2]">/</span>
            <span className="text-[#18794E]">Clean Vector Glyphs</span>
          </div>
          <span className="text-[10px] font-mono text-[#536174] bg-white px-2 py-0.5 rounded-full border border-[#E5EAF1]">
            {isComplete ? "Parsed" : "Live Parsing"}
          </span>
        </div>

        {/* Paper Document Preview with Authentic Typography */}
        <div className="p-6 text-[#172B45] font-sans text-xs space-y-3.5 select-none relative z-10 flex-1 overflow-hidden bg-white">
          
          {/* Section: Contact & Identity */}
          <div className="border-b border-[#E5EAF1] pb-3 relative">
            <h1 className="text-sm font-bold text-[#172B45] tracking-tight">Priya Sharma</h1>
            <p className="text-[11px] text-[#536174] mt-0.5">
              Bengaluru, India &bull; priya.sharma@email.com &bull; +91 98765 43210
            </p>
            <p className="text-[10.5px] text-[#758196] font-mono mt-0.5">
              linkedin.com/in/priyasharma &bull; github.com/priyasharma
            </p>
          </div>

          {/* Section: Summary */}
          <div className="space-y-1 relative">
            <h2 className="text-[10.5px] font-bold text-[#17143F] uppercase tracking-wider">
              Professional Summary
            </h2>
            <p className="text-[11px] text-[#536174] leading-relaxed m-0">
              Full Stack Software Engineer with 2+ years experience building scalable web architectures, REST APIs, and responsive React interfaces in high-throughput environments.
            </p>
          </div>

          {/* Section: Experience */}
          <div className="space-y-1.5 relative">
            <h2 className="text-[10.5px] font-bold text-[#17143F] uppercase tracking-wider">
              Work Experience
            </h2>
            <div>
              <div className="flex justify-between items-baseline">
                <span className="font-semibold text-[#172B45] text-[11.5px]">Software Engineering Intern</span>
                <span className="text-[10px] font-mono text-[#758196]">Jun 2022 - Dec 2022</span>
              </div>
              <div className="text-[11px] text-[#536174]">Zoho Corporation &bull; Chennai, India</div>
              <ul className="list-disc list-inside mt-1 space-y-0.5 text-[10.5px] text-[#536174]">
                <li>Engineered 12 REST API endpoints handling 50K daily active requests.</li>
                <li>Optimized MongoDB schema indexes, reducing query latency by 85%.</li>
                <li>Resolved 45+ UI defect tickets across React component library.</li>
              </ul>
            </div>
          </div>

          {/* Section: Technical Skills */}
          <div className="space-y-1 relative">
            <h2 className="text-[10.5px] font-bold text-[#17143F] uppercase tracking-wider">
              Technical Skills
            </h2>
            <p className="text-[10.5px] text-[#536174] leading-relaxed m-0">
              <strong className="text-[#172B45]">Languages &amp; Core:</strong> TypeScript, JavaScript, Python, SQL, HTML/CSS<br />
              <strong className="text-[#172B45]">Frameworks &amp; Tools:</strong> React, Node.js, Express, Next.js, Git, Linux
            </p>
          </div>

          {/* Section: Education */}
          <div className="space-y-1 relative">
            <h2 className="text-[10.5px] font-bold text-[#17143F] uppercase tracking-wider">
              Education
            </h2>
            <div className="flex justify-between items-baseline text-[10.5px]">
              <span className="font-semibold text-[#172B45]">B.Tech in Computer Science &amp; Engineering</span>
              <span className="font-mono text-[#758196]">2019 - 2023</span>
            </div>
            <div className="text-[10px] text-[#536174]">Vellore Institute of Technology (VIT) &bull; CGPA 8.9 / 10</div>
          </div>

          {/* ── Dynamic Section Detection Outlines (Active & Verified) ── */}
          {detections.map((det) => {
            const isVerified = det.status === "verified";
            const isActive = activeDetectionId === det.id;

            return (
              <div
                key={det.id}
                className={`absolute transition-all duration-500 rounded-lg pointer-events-none ${
                  isVerified
                    ? "border border-[#6941F5]/40 bg-[#FAF8FF]/60"
                    : isActive
                    ? "border-2 border-[#6941F5] bg-[#FAF8FF] shadow-sm animate-pulse"
                    : "border border-transparent"
                }`}
                style={{
                  top: `${det.topPct}%`,
                  left: `${det.leftPct}%`,
                  width: `${det.widthPct}%`,
                  height: `${det.heightPct}%`,
                }}
              >
                {/* Section Detected Badge */}
                {(isVerified || isActive) && (
                  <div
                    className={`absolute -top-3 right-2 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold flex items-center gap-1 shadow-xs transition-opacity ${
                      isVerified
                        ? "bg-[#6941F5] text-white border border-[#1B1535]"
                        : "bg-[#1B1535] text-white animate-pulse"
                    }`}
                  >
                    {isVerified ? (
                      <>
                        <Check size={9} strokeWidth={3} />
                        <span>{det.section} Verified</span>
                      </>
                    ) : (
                      <span>Detecting {det.section}...</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* ── Horizontal Navy Laser Sweep Line ── */}
          {!isComplete && (
            <div
              className="absolute left-0 right-0 h-[2px] pointer-events-none z-30 transition-all"
              style={{
                top: `${scannerY}%`,
                background: "linear-gradient(90deg, transparent 0%, #102844 20%, #245FA8 50%, #102844 80%, transparent 100%)",
                boxShadow: "0 0 10px rgba(16,40,68,0.4)",
              }}
            >
              {/* Laser Glow Flare */}
              <div className="absolute left-1/2 -translate-x-1/2 -top-1 w-20 h-2.5 rounded-full bg-[#6941F5] blur-xs opacity-60" />
            </div>
          )}

        </div>

      </div>

      {/* Bottom Summary Bar */}
      <div className="mt-4 pt-3 border-t border-[#E5EAF1] flex items-center justify-between text-xs text-[#758196]">
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className="text-[#17143F]" />
          <span>Section taxonomy: 6 standard sections</span>
        </div>
        <span className="font-mono text-[11px] text-[#758196] tabular-nums">
          {detections.filter((d) => d.status === "verified").length} of {detections.length} regions mapped
        </span>
      </div>

    </div>
  );
}
