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
        <span className="text-[11px] font-semibold text-[#7E778B] uppercase tracking-wider">
          {certifications.length} {certifications.length === 1 ? "Credential" : "Credentials"} Logged
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#E8DFF0] hover:bg-[#392A59] text-[#5F4A8B] hover:text-white border border-[#5F4A8B]/25 text-xs font-semibold transition-all duration-150 cursor-pointer shadow-xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Credential</span>
        </button>
      </div>

      {certifications.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-[#E6E1EC] bg-[#FFFFFF] text-center space-y-2">
          <Award className="w-8 h-8 text-[#94A3B8] mx-auto" />
          <p className="text-xs font-semibold text-[#28252D]">No certifications added yet</p>
          <p className="text-[11px] text-[#7E778B]">
            Add industry credentials such as AWS, Google Cloud, PMP, Kubernetes, or CFA certifications.
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] transition-colors shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add First Certification</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {certifications.map((cert, index) => {
            const isExpanded = expandedId === cert.id;
            return (
              <div
                key={cert.id}
                className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] transition-all overflow-hidden shadow-xs"
              >
                {/* Header */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : cert.id)}
                  className="px-3 py-2 bg-[#FFFFFF] hover:bg-[#FFFFFF] flex items-center justify-between cursor-pointer transition-colors select-none"
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <div className="w-6 h-6 rounded-md bg-[#FFFFFF] flex items-center justify-center text-[#9A6700] shrink-0 font-bold text-xs">
                      {index + 1}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#28252D] truncate leading-tight">
                        {cert.name || "Untitled Certification"}
                      </p>
                      <p className="text-[11px] text-[#7E778B] truncate">
                        {cert.issuer || "Issuing authority"} {cert.date ? `• ${cert.date}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0 ml-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(cert.id);
                      }}
                      className="p-1 rounded-md text-[#7E778B] hover:text-[#B74747] hover:bg-[#FDF0F0] transition-colors"
                      title="Delete certification"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div className="p-0.5 text-[#94A3B8]">
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Collapsible Content */}
                {isExpanded && (
                  <div className="p-3.5 space-y-3 border-t border-[#E6E1EC] bg-[#FFFFFF]">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#575163] mb-1">
                        Certification Name <span className="text-[#5F4A8B] font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        value={cert.name}
                        onChange={(e) => handleUpdate(cert.id, { name: e.target.value })}
                        placeholder="e.g. AWS Certified Solutions Architect - Associate"
                        className="w-full h-9 px-3 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-1 focus:ring-[#5F4A8B]/20 font-medium placeholder:text-[#94A3B8]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#575163] mb-1">
                          Issuing Organization
                        </label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#94A3B8]" />
                          <input
                            type="text"
                            value={cert.issuer}
                            onChange={(e) => handleUpdate(cert.id, { issuer: e.target.value })}
                            placeholder="e.g. Amazon Web Services"
                            className="w-full h-9 pl-9 pr-3 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-1 focus:ring-[#5F4A8B]/20 font-medium placeholder:text-[#94A3B8]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#575163] mb-1">
                          Issue Date / Expiry
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#94A3B8]" />
                          <input
                            type="text"
                            value={cert.date}
                            onChange={(e) => handleUpdate(cert.id, { date: e.target.value })}
                            placeholder="e.g. Nov 2024 (Expires Nov 2027)"
                            className="w-full h-9 pl-9 pr-3 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-1 focus:ring-[#5F4A8B]/20 font-medium placeholder:text-[#94A3B8]"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#575163] mb-1">
                        Credential Verification URL / ID
                      </label>
                      <div className="relative">
                        <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#94A3B8]" />
                        <input
                          type="url"
                          value={cert.credentialUrl || ""}
                          onChange={(e) =>
                            handleUpdate(cert.id, { credentialUrl: e.target.value })
                          }
                          placeholder="https://credly.com/..."
                          className="w-full h-9 pl-9 pr-3 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-1 focus:ring-[#5F4A8B]/20 font-medium placeholder:text-[#94A3B8]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
