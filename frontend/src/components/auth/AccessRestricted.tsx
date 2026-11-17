"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowLeft, LogOut, KeyRound } from "lucide-react";

interface AccessRestrictedProps {
  currentRole?: string;
  requiredRole?: string;
  workspaceName?: string;
  onLogout?: () => void;
}

export const AccessRestricted: React.FC<AccessRestrictedProps> = ({
  currentRole = "USER",
  requiredRole = "ADMIN",
  workspaceName = "Administrative & Operations Portal",
  onLogout,
}) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 select-none font-sans">
      {/* Ambient background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-950/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-slate-800/20 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-md w-full border border-slate-800/80 bg-slate-900/90 backdrop-blur-xl rounded-2xl p-8 shadow-2xl shadow-black/60 text-center">
        {/* Security badge icon */}
        <div className="mx-auto w-14 h-14 rounded-2xl bg-red-950/60 border border-red-800/40 flex items-center justify-center mb-6 shadow-inner text-red-400">
          <ShieldAlert className="w-7 h-7" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono font-medium mb-3 tracking-wide">
          <KeyRound className="w-3.5 h-3.5" /> 403 · FORBIDDEN ACCESS
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-white mb-2">
          Access Restricted
        </h1>

        <p className="text-sm text-slate-400 mb-6 leading-relaxed">
          You don&apos;t have permission to access this workspace. This environment requires{" "}
          <span className="text-slate-200 font-semibold">{requiredRole}</span> privileges.
        </p>

        {/* Identity Context */}
        <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 mb-6 text-left space-y-2 text-xs">
          <div className="flex justify-between items-center text-slate-400">
            <span>Requested Workspace</span>
            <span className="text-slate-200 font-medium">{workspaceName}</span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Your Current Role</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono font-medium uppercase">
              {currentRole}
            </span>
          </div>
          <div className="flex justify-between items-center text-slate-400">
            <span>Security Policy</span>
            <span className="text-emerald-400 font-medium">Strict Zero-Trust RBAC</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link
            href="/home"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-950 text-sm font-semibold transition shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to HIREVIX
          </Link>

          <Link
            href="/login"
            onClick={onLogout}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-800/60 text-slate-400 hover:text-slate-200 text-xs font-medium transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Switch Workspace Account
          </Link>
        </div>

        <p className="mt-6 text-[11px] text-slate-500 font-mono">
          Protected by HIREVIX Autonomous Security &middot; Logged to Audit Trail
        </p>
      </div>
    </div>
  );
};

export default AccessRestricted;
