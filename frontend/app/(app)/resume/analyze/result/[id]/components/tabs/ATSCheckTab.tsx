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
  fail: <XCircle size={16} className="text-[#B74747]" />,
};

const STATUS_BG = {
  pass: "bg-[#ECF5F0] border-[#CBE3D6]",
  warning: "bg-[#FEF8D4] border-[#E6E1EC]/35",
  fail: "bg-[#FDF0F0] border-[#F2D2D2]/50",
};

export function ATSCheckTab({ parsedFields, checks, sectionOrder, missingSections }: ATSCheckTabProps) {
  const passCount = checks.filter((c) => c.status === "pass").length;
  const warnCount = checks.filter((c) => c.status === "warning").length;
  const failCount = checks.filter((c) => c.status === "fail").length;

  return (
    <div className="space-y-6" role="tabpanel" id="tabpanel-ats-check">
      {/* Parse Simulation */}
      <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
        <h3 className="text-sm font-bold text-[#28252D] m-0 mb-1 flex items-center gap-2">
          <FileText size={16} className="text-[var(--hx-primary)]" />
          How an ATS Reads Your Resume
        </h3>
        <p className="text-[11px] text-[#7E778B] m-0 mb-4">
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

        <div className="mt-4 pt-3 border-t border-[#E6E1EC]">
          <span className="text-xs font-bold text-[#575163]">Detected Sections:</span>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {parsedFields.detectedSections.map((s) => (
              <span key={s} className="px-2 py-1 rounded-md bg-[#FFFFFF] text-[#575163] text-[11px] font-semibold border border-[#E6E1EC]">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Checks Summary */}
      <div className="flex gap-3 text-xs">
        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55] font-bold">
          <CheckCircle2 size={14} /> {passCount} Passed
        </span>
        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FEF8D4] border border-[#E6E1EC]/35 text-[#5F4A8B] font-bold">
          <AlertTriangle size={14} /> {warnCount} Warnings
        </span>
        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#B74747] font-bold">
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
                <h4 className="text-sm font-bold text-[#28252D] m-0">{check.label}</h4>
                <p className="text-[11px] text-[#7E778B] mt-1 m-0 leading-relaxed">
                  {check.detail}
                </p>
                {check.fix && (
                  <div className="mt-2 flex items-start gap-2 p-2.5 rounded-lg bg-[#FFFFFF]/80 border border-slate-200/50">
                    <Wrench size={13} className="text-[var(--hx-primary)] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--hx-primary)]">
                        How to fix
                      </span>
                      <p className="text-xs text-[#575163] m-0 mt-0.5">{check.fix}</p>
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
        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
          <h4 className="text-xs font-bold text-[#7E778B] uppercase tracking-wider m-0 mb-3">
            Detected Section Order
          </h4>
          <div className="flex items-center gap-1.5 flex-wrap">
            {sectionOrder.map((s, i) => (
              <React.Fragment key={s}>
                <span className="px-2.5 py-1 rounded-md bg-[#FFFFFF] text-[#575163] text-xs font-semibold border border-[#E6E1EC]">
                  {i + 1}. {s}
                </span>
                {i < sectionOrder.length - 1 && (
                  <ArrowRight size={12} className="text-[#575163]" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
          <h4 className="text-xs font-bold text-[#7E778B] uppercase tracking-wider m-0 mb-3">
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
                <div key={s} className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FDF0F0] border border-[#F2D2D2]/50">
                  <XCircle size={14} className="text-[#B74747] shrink-0" />
                  <span className="text-sm font-semibold text-[#B74747]">{s}</span>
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
    <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
      <span className="text-[10px] uppercase tracking-wider font-bold text-[#7E778B] block mb-0.5">
        {label}
      </span>
      <span className="text-sm font-semibold text-[#575163] font-mono">{value}</span>
    </div>
  );
}
