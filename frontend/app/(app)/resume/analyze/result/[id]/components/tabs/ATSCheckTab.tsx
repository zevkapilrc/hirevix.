"use client";

import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Wrench,
  FileText,
  ArrowRight,
} from "lucide-react";

interface ParsedFields {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  detectedSections: string[];
  parsedDates: string[];
}

interface ATSCheck {
  id: string;
  label: string;
  status: "pass" | "warning" | "fail";
  detail: string;
  fix?: string;
}

interface ATSCheckTabProps {
  parsedFields: ParsedFields;
  checks: ATSCheck[];
  sectionOrder: string[];
  missingSections: string[];
}

const STATUS_ICON = {
  pass: <CheckCircle2 size={16} className="text-emerald-600" />,
  warning: <AlertTriangle size={16} className="text-amber-600" />,
  fail: <XCircle size={16} className="text-red-600" />,
};

const STATUS_BG = {
  pass: "bg-emerald-50 border-emerald-200",
  warning: "bg-amber-50 border-amber-200",
  fail: "bg-red-50 border-red-200",
};

export function ATSCheckTab({ parsedFields, checks, sectionOrder, missingSections }: ATSCheckTabProps) {
  const passCount = checks.filter((c) => c.status === "pass").length;
  const warnCount = checks.filter((c) => c.status === "warning").length;
  const failCount = checks.filter((c) => c.status === "fail").length;

  return (
    <div className="space-y-6" role="tabpanel" id="tabpanel-ats-check">
      {/* Parse Simulation */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 m-0 mb-1 flex items-center gap-2">
          <FileText size={16} className="text-[var(--hx-primary)]" />
          How an ATS Reads Your Resume
        </h3>
        <p className="text-[11px] text-slate-500 m-0 mb-4">
          This is what an Applicant Tracking System extracts from your document.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Name" value={parsedFields.name} />
          <Field label="Email" value={parsedFields.email} />
          <Field label="Phone" value={parsedFields.phone} />
          <Field label="LinkedIn" value={parsedFields.linkedin} />
          <Field label="GitHub" value={parsedFields.github} />
          <Field label="Dates Found" value={parsedFields.parsedDates.join(", ")} />
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-700">Detected Sections:</span>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {parsedFields.detectedSections.map((s) => (
              <span key={s} className="px-2 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Checks Summary */}
      <div className="flex gap-3 text-xs">
        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
          <CheckCircle2 size={14} /> {passCount} Passed
        </span>
        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 font-bold">
          <AlertTriangle size={14} /> {warnCount} Warnings
        </span>
        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-700 font-bold">
          <XCircle size={14} /> {failCount} Failed
        </span>
      </div>

      {/* Checks List */}
      <div className="space-y-3">
        {checks.map((check) => (
          <div
            key={check.id}
            className={`p-4 rounded-xl border ${STATUS_BG[check.status]} transition-all`}
          >
            <div className="flex items-start gap-3">
              <span className="shrink-0 mt-0.5">{STATUS_ICON[check.status]}</span>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-900 m-0">{check.label}</h4>
                <p className="text-[11px] text-slate-600 mt-1 m-0 leading-relaxed">
                  {check.detail}
                </p>
                {check.fix && (
                  <div className="mt-2 flex items-start gap-2 p-2.5 rounded-lg bg-white/80 border border-slate-200/50">
                    <Wrench size={13} className="text-[var(--hx-primary)] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--hx-primary)]">
                        How to fix
                      </span>
                      <p className="text-xs text-slate-700 m-0 mt-0.5">{check.fix}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Section Order & Missing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider m-0 mb-3">
            Detected Section Order
          </h4>
          <div className="flex items-center gap-1.5 flex-wrap">
            {sectionOrder.map((s, i) => (
              <React.Fragment key={s}>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
                  {i + 1}. {s}
                </span>
                {i < sectionOrder.length - 1 && (
                  <ArrowRight size={12} className="text-slate-300" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider m-0 mb-3">
            Missing Standard Sections
          </h4>
          {missingSections.length === 0 ? (
            <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
              <CheckCircle2 size={16} />
              All standard sections present
            </div>
          ) : (
            <div className="space-y-2">
              {missingSections.map((s) => (
                <div key={s} className="flex items-center gap-2 p-2.5 rounded-lg bg-red-50 border border-red-200">
                  <XCircle size={14} className="text-red-600 shrink-0" />
                  <span className="text-sm font-semibold text-red-800">{s}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
      <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-0.5">
        {label}
      </span>
      <span className="text-sm font-semibold text-slate-800 font-mono">{value}</span>
    </div>
  );
}
