"use client";

import React, { useState } from "react";
import {
  Award,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Calendar,
  Building2,
} from "lucide-react";
import { CertificationItem } from "@/src/modules/templates/types/template-types";

interface CertificationsEditorProps {
  certifications: CertificationItem[];
  onChange: (certifications: CertificationItem[]) => void;
}

export function CertificationsEditor({
  certifications,
  onChange,
}: CertificationsEditorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    certifications[0]?.id || null
  );

  const handleAdd = () => {
    const newCert: CertificationItem = {
      id: "cert-" + Date.now().toString(36),
      name: "",
      issuer: "",
      date: "",
      credentialUrl: "",
    };
    onChange([...certifications, newCert]);
    setExpandedId(newCert.id);
  };

  const handleUpdate = (id: string, updates: Partial<CertificationItem>) => {
    onChange(
      certifications.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const handleDelete = (id: string) => {
    onChange(certifications.filter((c) => c.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  return (
    <div className="space-y-3">
      {/* ── Top Header Bar ── */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-semibold text-[#51607A]">
          {certifications.length} {certifications.length === 1 ? "Credential" : "Credentials"} Logged
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-bold transition-all duration-150 cursor-pointer shadow-2xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Credential</span>
        </button>
      </div>

      {certifications.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-[#E9E2FF] bg-[#FAF8FF] text-center space-y-2">
          <Award className="w-8 h-8 text-[#51607A]/40 mx-auto" />
          <p className="text-xs font-semibold text-[#17143F]">No certifications added yet</p>
          <p className="text-[11px] text-[#51607A]">
            Add industry credentials such as AWS, Google Cloud, PMP, Kubernetes, or CFA certifications.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add First Certification</span>
          </button>
        </div>
      ) : (
        certifications.map((cert, index) => {
          const isExpanded = expandedId === cert.id;
          return (
            <div
              key={cert.id}
              className="rounded-xl border border-[#E9E2FF] bg-white transition-all overflow-hidden shadow-2xs"
            >
              {/* Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : cert.id)}
                className="flex items-center justify-between p-3 cursor-pointer select-none hover:bg-[#FAF8FF] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#FAF8FF] flex items-center justify-center text-[#9A6700] shrink-0 font-bold text-xs">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17143F] truncate">
                      {cert.name || "Untitled Certification"}
                    </p>
                    <p className="text-[11px] text-[#51607A] truncate">
                      {cert.issuer || "Issuing authority"} {cert.date ? `• ${cert.date}` : ""}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 ml-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(cert.id);
                    }}
                    className="p-1.5 rounded-lg text-[#51607A] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete certification"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <div className="p-1 text-[#51607A]">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </div>
              </div>

              {/* Collapsible Content */}
              {isExpanded && (
                <div className="p-3.5 pt-0 border-t border-[#E9E2FF] mt-1 space-y-3 bg-white">
                  <div className="pt-2">
                    <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                      Certification Name <span className="text-[#6941F5] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      value={cert.name}
                      onChange={(e) => handleUpdate(cert.id, { name: e.target.value })}
                      placeholder="e.g. AWS Certified Solutions Architect - Associate"
                      className="w-full h-11 px-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                        Issuing Organization
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#51607A]/70" />
                        <input
                          type="text"
                          value={cert.issuer}
                          onChange={(e) => handleUpdate(cert.id, { issuer: e.target.value })}
                          placeholder="e.g. Amazon Web Services"
                          className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                        Issue Date / Expiry
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#51607A]/70" />
                        <input
                          type="text"
                          value={cert.date}
                          onChange={(e) => handleUpdate(cert.id, { date: e.target.value })}
                          placeholder="e.g. Nov 2024 (Expires Nov 2027)"
                          className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                      Credential Verification URL / ID
                    </label>
                    <div className="relative">
                      <ExternalLink className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#51607A]/70" />
                      <input
                        type="url"
                        value={cert.credentialUrl || ""}
                        onChange={(e) =>
                          handleUpdate(cert.id, { credentialUrl: e.target.value })
                        }
                        placeholder="https://credly.com/..."
                        className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
