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
        return <span className="text-emerald-400 font-semibold">[OK]</span>;
      case "warn":
        return <span className="text-amber-400 font-semibold">[WARN]</span>;
      case "error":
        return <span className="text-rose-400 font-semibold">[FAIL]</span>;
      default:
        return <span className="text-zinc-400 font-semibold">[INFO]</span>;
    }
  };

  return (
    <div className="border-t border-white/[0.1] bg-[#120D2B]/98 backdrop-blur-xl p-4 max-h-56 overflow-y-auto font-mono text-[11px] text-zinc-300 select-text relative z-20 animate-in slide-in-from-bottom-2 duration-200">
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.08] sticky top-0 bg-[#120D2B] z-10">
        <div className="flex items-center gap-2 text-zinc-400">
          <Terminal className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-bold text-zinc-200">Neural Telemetry Console</span>
          <span className="text-zinc-600">&bull;</span>
          <span className="text-zinc-400">{logs.length} stream events recorded</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyLogs}
            className="px-2.5 py-1 rounded-md bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-[10px] text-zinc-300 transition-colors flex items-center gap-1 cursor-pointer"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-zinc-400" />}
            <span>{copied ? "Copied" : "Copy Log"}</span>
          </button>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-1">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2.5 leading-relaxed hover:bg-white/[0.03] p-1 rounded transition-colors">
            <span className="text-zinc-500 shrink-0 font-mono">{log.timestamp}</span>
            <span className="text-zinc-300 uppercase shrink-0 font-semibold text-[10px] px-1.5 py-0.2 bg-zinc-900 border border-zinc-800 rounded">
              {log.stage}
            </span>
            <span className="shrink-0">{getLevelBadge(log.level)}</span>
            <span className="text-zinc-300">{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
