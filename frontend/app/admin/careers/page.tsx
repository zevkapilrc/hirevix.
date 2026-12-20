"use client";

import React, { useState, useEffect } from "react";
import {
  Compass,
  CheckCircle2,
  Plus,
  BookOpen,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleSearchBar,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
} from "@/src/components/console/ConsolePrimitives";

export default function AdminCareersPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [streams, setStreams] = useState<Record<string, any>>({});
  const [universalDomains, setUniversalDomains] = useState<Record<string, any>>(
    {}
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"engineering" | "universal">(
    "engineering"
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStreamKey, setFormStreamKey] = useState("");
  const [formDisplayName, setFormDisplayName] = useState("");
  const [formDiscipline, setFormDiscipline] = useState("Engineering");
  const [formKeywords, setFormKeywords] = useState("");
  const [formCoreSkills, setFormCoreSkills] = useState("");
  const [formTargetRoles, setFormTargetRoles] = useState("");

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminService.getTaxonomyStreams();
      if (res && res.success) {
        setStreams(res.engineering_streams || {});
        setUniversalDomains(res.universal_domains || {});
      } else {
        const hierRes = await adminService.getTaxonomyHierarchy();
        if (hierRes && hierRes.success && hierRes.data?.domains) {
          const eng = hierRes.data.domains.find(
            (d: any) => d.id === "engineering"
          );
          const univ = hierRes.data.domains.find(
            (d: any) => d.id === "universal"
          );
          if (eng) {
            const mapped: Record<string, any> = {};
            eng.disciplines.forEach((d: any) => {
              mapped[d.key] = {
                display_name: d.name,
                recommended_target_roles: d.roles,
                core_technical_focus: d.core_skills,
              };
            });
            setStreams(mapped);
          }
          if (univ) {
            const mappedUniv: Record<string, any> = {};
            univ.disciplines.forEach((d: any) => {
              mappedUniv[d.key] = {
                target_roles: d.roles,
                indicators: d.indicators,
              };
            });
            setUniversalDomains(mappedUniv);
          }
        }
      }
    } catch (err: any) {
      console.error("Failed to load taxonomy streams:", err);
      setError(err?.message || "Failed to load career taxonomy from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRegisterStream = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formStreamKey.trim() || !formDisplayName.trim()) {
      toast.error("Please provide both stream key and display name.");
      return;
    }

    setIsSubmitting(true);
    try {
      await adminService.registerTaxonomyStream({
        stream_key: formStreamKey.trim().toLowerCase().replace(/\s+/g, "_"),
        display_name: formDisplayName.trim(),
        discipline: formDiscipline.trim(),
        keywords: formKeywords
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        core_technical_focus: formCoreSkills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        recommended_target_roles: formTargetRoles
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });

      toast.success(
        `Taxonomy stream "${formDisplayName}" registered successfully.`
      );
      setIsModalOpen(false);
      setFormStreamKey("");
      setFormDisplayName("");
      setFormKeywords("");
      setFormCoreSkills("");
      setFormTargetRoles("");
      loadData();
    } catch (err: any) {
      toast.error(err?.message || "Failed to register stream.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredEngineering = Object.entries(streams).filter(([key, val]) => {
    const term = searchQuery.toLowerCase();
    const nameMatch = (val.display_name || key).toLowerCase().includes(term);
    const roleMatch = val.recommended_target_roles?.some((r: string) =>
      r.toLowerCase().includes(term)
    );
    const skillMatch = val.core_technical_focus?.some((s: string) =>
      s.toLowerCase().includes(term)
    );
    return nameMatch || roleMatch || skillMatch;
  });

  const filteredUniversal = Object.entries(universalDomains).filter(
    ([key, val]) => {
      const term = searchQuery.toLowerCase();
      const keyMatch = key.toLowerCase().includes(term);
      const roleMatch = val.target_roles?.some((r: string) =>
        r.toLowerCase().includes(term)
      );
      const indMatch = val.indicators?.some((i: string) =>
        i.toLowerCase().includes(term)
      );
      return keyMatch || roleMatch || indMatch;
    }
  );

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Platform Management"
        title="Career & Skill Taxonomy Catalog"
        description="Configure academic domain families, core technical skill clusters, and standard target career roles."
        badge={
          <ConsoleStatusBadge label="Live Production Engine" tone="emerald" dot />
        }
        actions={
          <>
            <button
              type="button"
              onClick={loadData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#5F4A8B] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              Refresh Catalog
            </button>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#49376F] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Career Stream
            </button>
          </>
        }
      />

      {/* Tabs + Search Bar */}
      <ConsoleSearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search streams, target roles, or skill focus..."
      >
        <div className="flex items-center gap-1 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-1">
          <button
            type="button"
            onClick={() => setActiveTab("engineering")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              activeTab === "engineering"
                ? "bg-[#5F4A8B] text-white shadow-xs"
                : "text-[#575163] hover:text-[#28252D]"
            }`}
          >
            Engineering & Tech ({Object.keys(streams).length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("universal")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              activeTab === "universal"
                ? "bg-[#5F4A8B] text-white shadow-xs"
                : "text-[#575163] hover:text-[#28252D]"
            }`}
          >
            Universal Disciplines ({Object.keys(universalDomains).length})
          </button>
        </div>
      </ConsoleSearchBar>

      {loading ? (
        <ConsoleLoadingState label="Loading production career taxonomy..." />
      ) : error ? (
        <ConsoleErrorState
          title="Failed to sync taxonomy streams"
          message={error}
          onRetry={loadData}
        />
      ) : activeTab === "engineering" ? (
        filteredEngineering.length === 0 ? (
          <ConsoleEmptyState
            icon={BookOpen}
            title="No matching career streams found"
            description="Adjust your search filter or register a new career stream."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredEngineering.map(([key, item]) => (
              <div
                key={key}
                className="flex flex-col justify-between rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs transition-all hover:border-[#5F4A8B]/40 hover:shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#575163]">
                      {key}
                    </span>
                    <ConsoleStatusBadge label="Active" tone="emerald" dot />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#28252D] m-0">
                      {item.display_name || key}
                    </h3>
                    {item.discipline && (
                      <p className="mt-0.5 text-xs text-[#575163] m-0">
                        {item.discipline}
                      </p>
                    )}
                  </div>

                  {item.core_technical_focus?.length > 0 && (
                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#575163]">
                        Core Competencies
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {item.core_technical_focus
                          .slice(0, 5)
                          .map((skill: string, idx: number) => (
                            <span
                              key={idx}
                              className="rounded-md border border-[#E6E1EC] bg-[#FFFFFF] px-2 py-0.5 text-[10px] font-medium text-[#28252D]"
                            >
                              {skill}
                            </span>
                          ))}
                        {item.core_technical_focus.length > 5 && (
                          <span className="px-1 text-[10px] font-medium text-[#575163]">
                            +{item.core_technical_focus.length - 5}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {item.recommended_target_roles?.length > 0 && (
                    <div>
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#575163]">
                        Target Roles
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {item.recommended_target_roles
                          .slice(0, 4)
                          .map((role: string, idx: number) => (
                            <span
                              key={idx}
                              className="rounded-md border border-[#E6E1EC] bg-[#E8DFF0] px-2 py-0.5 text-[10px] font-medium text-[#28252D]"
                            >
                              {role}
                            </span>
                          ))}
                        {item.recommended_target_roles.length > 4 && (
                          <span className="px-1 text-[10px] font-medium text-[#575163]">
                            +{item.recommended_target_roles.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E6E1EC] pt-3 text-xs font-semibold text-[#28252D]">
                  <span className="inline-flex items-center gap-1">
                    <Compass className="h-3.5 w-3.5" />
                    Match Rules
                  </span>
                  <span className="font-mono text-[10px] text-[#575163]">
                    {item.keywords
                      ? `${item.keywords.length} keywords`
                      : "Configured"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )
      ) : filteredUniversal.length === 0 ? (
        <ConsoleEmptyState
          icon={BookOpen}
          title="No matching universal disciplines found"
          description="Try a different keyword or review Engineering streams."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredUniversal.map(([key, item]) => (
            <div
              key={key}
              className="flex flex-col justify-between rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs transition-all hover:border-[#5F4A8B]/40 hover:shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#575163]">
                    {key}
                  </span>
                  <ConsoleStatusBadge label="Universal" tone="purple" />
                </div>

                <h3 className="text-sm font-bold text-[#28252D] m-0">
                  {key.replace(/_/g, " ").toUpperCase()}
                </h3>

                {item.target_roles?.length > 0 && (
                  <div>
                    <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#575163]">
                      Standard Target Roles
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {item.target_roles
                        .slice(0, 4)
                        .map((role: string, idx: number) => (
                          <span
                            key={idx}
                            className="rounded-md border border-[#E6E1EC] bg-[#E8DFF0] px-2 py-0.5 text-[10px] font-medium text-[#28252D]"
                          >
                            {role}
                          </span>
                        ))}
                    </div>
                  </div>
                )}

                {item.indicators?.length > 0 && (
                  <div>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#575163]">
                      Domain Identifiers
                    </p>
                    <p className="line-clamp-2 text-xs text-[#575163] m-0">
                      {item.indicators.slice(0, 6).join(", ")}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#E6E1EC] pt-3 text-xs font-semibold text-[#575163]">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#5F4A8B]" />
                  Standard Model
                </span>
                <span className="font-mono text-[10px]">Production</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Register Stream Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
              <div>
                <h3 className="text-base font-bold text-[#28252D] m-0">
                  Register New Career Stream
                </h3>
                <p className="mt-0.5 text-xs text-[#575163] m-0">
                  Add a new domain taxonomy definition to the platform engine.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1.5 text-[#575163] hover:bg-[#F7F5F2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleRegisterStream} className="space-y-4 pt-4 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-[#28252D]">
                  Stream Key (slug) *
                </label>
                <input
                  type="text"
                  required
                  value={formStreamKey}
                  onChange={(e) => setFormStreamKey(e.target.value)}
                  placeholder="e.g. quantum_computing"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 font-mono text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#28252D]">
                  Display Name *
                </label>
                <input
                  type="text"
                  required
                  value={formDisplayName}
                  onChange={(e) => setFormDisplayName(e.target.value)}
                  placeholder="e.g. Quantum Computing & Information Systems"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#28252D]">
                  Broad Discipline
                </label>
                <select
                  value={formDiscipline}
                  onChange={(e) => setFormDiscipline(e.target.value)}
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                >
                  <option value="Engineering">Engineering & Technology</option>
                  <option value="Sciences">Physical & Life Sciences</option>
                  <option value="Management">Business & Management</option>
                  <option value="Design">Design & Creative Media</option>
                  <option value="Healthcare">Healthcare & Medicine</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#28252D]">
                  Keywords (comma separated)
                </label>
                <input
                  type="text"
                  value={formKeywords}
                  onChange={(e) => setFormKeywords(e.target.value)}
                  placeholder="qiskit, qubits, quantum algorithms"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#28252D]">
                  Core Skills (comma separated)
                </label>
                <input
                  type="text"
                  value={formCoreSkills}
                  onChange={(e) => setFormCoreSkills(e.target.value)}
                  placeholder="Linear Algebra, Python, Cryptography"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#28252D]">
                  Recommended Target Roles (comma separated)
                </label>
                <input
                  type="text"
                  value={formTargetRoles}
                  onChange={(e) => setFormTargetRoles(e.target.value)}
                  placeholder="Quantum Algorithm Engineer, Research Scientist"
                  className="w-full rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3 py-2 text-xs text-[#28252D] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#E6E1EC] pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#575163] hover:bg-[#F7F5F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5F4A8B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#49376F] disabled:opacity-50"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isSubmitting ? "Registering..." : "Save Stream"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
