"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { FileText, Download, Share2, History, Check, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

const mockReports = [
  { id: "res", type: "Resume Report", name: "Executive Resume Scorecard", date: "Jul 12, 2026", size: "2.4 MB", status: "Ready" },
  { id: "ats", type: "ATS Report", name: "Keyword Match Optimization Index", date: "Jul 12, 2026", size: "1.8 MB", status: "Ready" },
  { id: "car", type: "Career Report", name: "10-Year Career Forecast & Timeline", date: "Jul 11, 2026", size: "4.1 MB", status: "Ready" },
  { id: "lea", type: "Learning Report", name: "Skill Gap Resolution Curricula", date: "Jul 10, 2026", size: "3.2 MB", status: "Ready" },
  { id: "int", type: "Interview Report", name: "AI Recruiter Interaction Audit", date: "Jul 08, 2026", size: "5.7 MB", status: "Ready" },
];

const mockVersions = [
  { ver: "v2.1", date: "Jul 12, 2026", user: "Alex Rivera", change: "Updated formatting parameters & project keywords" },
  { ver: "v2.0", date: "Jul 10, 2026", user: "Alex Rivera", change: "Added GCP Data Engineering certification details" },
  { ver: "v1.0", date: "Jul 05, 2026", user: "System", change: "Initial parse & baseline analysis" },
];

export default function ReportsPage() {
  const { isAnalyzed } = useResume();
  const [downloading, setDownloading] = useState<string | null>(null);
  const [shared, setShared] = useState<string | null>(null);

  if (!isAnalyzed) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
          <FileText size={28} style={{ color: "var(--burgundy-light)" }} />
        </div>
        <h2 className="font-heading text-2xl font-black text-white mb-3">Upload your resume first</h2>
        <p className="text-sm mb-6" style={{ color: "var(--text-muted)", maxWidth: "400px" }}>Career reports are automatically compiled as soon as analysis is complete.</p>
        <Link href="/features/resume-intelligence" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold animate-pulse" style={{ background: "var(--burgundy)", color: "#fff", textDecoration: "none", boxShadow: "0 0 20px rgba(107,18,56,0.4)" }}>
          <Zap size={14} /> Go to Resume Intelligence
        </Link>
      </div>
    );
  }

  const handleDownload = (id: string) => {
    setDownloading(id);
    setTimeout(() => {
      setDownloading(null);
    }, 1500);
  };

  const handleShare = (id: string) => {
    setShared(id);
    setTimeout(() => {
      setShared(null);
    }, 2000);
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Title */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
          <FileText size={12} style={{ color: "var(--burgundy-light)" }} />
          <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>Automated Reports</span>
        </div>
        <h1 className="font-heading font-black text-4xl leading-none mb-3">
          Workspace <span className="text-gradient">Compilation Reports</span>
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>
          Fully prepared dossier packages covering your qualifications, gaps, trajectories, and interview summaries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Reports List */}
        <div className="lg:col-span-2 space-y-4">
          {mockReports.map((report) => (
            <div key={report.id} className="p-5 rounded-2xl flex items-center justify-between transition-all duration-200" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
                  <FileText size={18} style={{ color: "var(--burgundy-light)" }} />
                </div>
                <div>
                  <div className="text-[9px] font-black uppercase tracking-widest" style={{ color: "var(--text-faint)" }}>{report.type}</div>
                  <div className="text-sm font-bold text-white mt-0.5">{report.name}</div>
                  <div className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>
                    {report.date} · {report.size}
                  </div>
                </div>
              </div>

              {/* Action Tools */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload(report.id)}
                  className="p-2 rounded-xl transition-all duration-200 cursor-pointer"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", color: "var(--text-secondary)" }}
                  title="Download PDF"
                >
                  {downloading === report.id ? <Check size={14} style={{ color: "#22c55e" }} /> : <Download size={14} />}
                </button>
                <button
                  onClick={() => handleShare(report.id)}
                  className="p-2 rounded-xl transition-all duration-200 cursor-pointer"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", color: "var(--text-secondary)" }}
                  title="Share link"
                >
                  {shared === report.id ? <span className="text-[9px] font-bold text-[#22c55e]">Copied</span> : <Share2 size={14} />}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Panel: History / Verification */}
        <div className="space-y-6">
          
          {/* Certificate Verify */}
          <div className="p-5 rounded-2xl" style={{ background: "rgba(107,18,56,0.08)", border: "1px solid rgba(107,18,56,0.15)" }}>
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck size={16} style={{ color: "var(--burgundy-light)" }} />
              <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>Secure Verification</span>
            </div>
            <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>
              All dossiers are cryptographically signed by Hirevix AI to guarantee authenticity for recruiters and verified target companies.
            </p>
            <div className="text-[9px] font-mono text-text-faint truncate">
              HASH: e79a81bc26c04f9d9ee78ba1925a91ee
            </div>
          </div>

          {/* Version History */}
          <div className="p-5 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-2 mb-4">
              <History size={14} style={{ color: "var(--burgundy-light)" }} />
              <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Version History</span>
            </div>
            <div className="space-y-4">
              {mockVersions.map((v, i) => (
                <div key={i} className="text-xs">
                  <div className="flex justify-between font-bold mb-0.5">
                    <span style={{ color: "var(--burgundy-light)" }}>{v.ver}</span>
                    <span style={{ color: "var(--text-faint)" }}>{v.date}</span>
                  </div>
                  <p style={{ color: "var(--text-secondary)" }}>{v.change}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
