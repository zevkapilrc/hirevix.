"use client";

import React, { useRef, useEffect, useState } from "react";
import { Terminal, Copy, Check, X } from "lucide-react";
import type { TechLogEntry } from "../types";

interface TechLogPanelProps {
  logs: TechLogEntry[];
  isOpen: boolean;
  onClose: () => void;
}

export function TechLogPanel({ logs, isOpen, onClose }: TechLogPanelProps) {
  const [copied, setCopied] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs, isOpen]);

  if (!isOpen) return null;

  const handleCopyLogs = () => {
    const text = logs
      .map((l) => `[${l.timestamp}] [${l.stage.toUpperCase()}] [${l.level.toUpperCase()}]: ${l.message}`)
      .join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getLevelBadge = (level: TechLogEntry["level"]) => {
    switch (level) {
      case "success":
        return <span className="text-[#287A55] font-semibold">[OK]</span>;
      case "warn":
        return <span className="text-[#B77928] font-semibold">[WARN]</span>;
      case "error":
        return <span className="text-[#B74747] font-semibold">[FAIL]</span>;
      default:
        return <span className="text-[#526C96] font-semibold">[INFO]</span>;
    }
  };

  return (
    <div className="border-t border-[#E6E1EC] bg-[#F7F5F2] p-4 max-h-56 overflow-y-auto font-mono text-[11px] text-[#28252D] select-text relative z-20 animate-in slide-in-from-bottom-2 duration-200">
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E6E1EC] sticky top-0 bg-[#F7F5F2] z-10">
        <div className="flex items-center gap-2 text-[#575163]">
          <Terminal className="w-3.5 h-3.5 text-[#5F4A8B]" />
          <span className="font-bold text-[#28252D]">Analysis Telemetry Console</span>
          <span className="text-[#7E778B]">&bull;</span>
          <span className="text-[#575163]">{logs.length} stream events recorded</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyLogs}
            className="px-2.5 py-1 rounded-md bg-white hover:bg-[#E8DFF0] border border-[#E6E1EC] text-[10px] text-[#28252D] transition-colors flex items-center gap-1 cursor-pointer"
          >
            {copied ? <Check className="w-3 h-3 text-[#287A55]" /> : <Copy className="w-3 h-3 text-[#575163]" />}
            <span>{copied ? "Copied" : "Copy Log"}</span>
          </button>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-[#EEE7E9] text-[#575163] hover:text-[#28252D] transition-colors cursor-pointer bg-transparent border-none"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-1">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2.5 leading-relaxed hover:bg-white p-1 rounded transition-colors">
            <span className="text-[#7E778B] shrink-0 font-mono">{log.timestamp}</span>
            <span className="text-[#5F4A8B] uppercase shrink-0 font-semibold text-[10px] px-1.5 py-0.2 bg-[#E8DFF0] border border-[#E6E1EC] rounded">
              {log.stage}
            </span>
            <span className="shrink-0">{getLevelBadge(log.level)}</span>
            <span className="text-[#28252D]">{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
