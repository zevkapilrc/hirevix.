"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Save } from "lucide-react";
import enterpriseService from "@/src/lib/services/enterpriseService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleLoadingState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function EnterpriseSettingsPage() {
  const [activeTab, setActiveTab] = useState<
    "profile" | "sso" | "rbac" | "ai"
  >("profile");

  const [loading, setLoading] = useState(true);
  const [orgName, setOrgName] = useState("");
  const [orgDomain, setOrgDomain] = useState("");
  const [brandingColor, setBrandingColor] = useState("#6941F5");
  const [ssoEnforce, setSsoEnforce] = useState(true);
  const [ssoProvider, setSsoProvider] = useState("SAML 2.0 / OIDC");
  const [aiAutonomousEnabled, setAiAutonomousEnabled] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    const loadSettings = async () => {
      setLoading(true);
      try {
        const [settingsRes, overviewRes] = await Promise.allSettled([
          enterpriseService.getSettings(),
          enterpriseService.getOverview(),
        ]);

        if (!active) return;

        const org =
          overviewRes.status === "fulfilled"
            ? overviewRes.value?.organization
            : enterpriseService.getActiveOrg();

        const s =
          settingsRes.status === "fulfilled" ? settingsRes.value : null;

        setOrgName(s?.name || org?.name || "Enterprise Organization");
        setOrgDomain(s?.domain || org?.domain || "");
        setBrandingColor(s?.branding_color || org?.branding_color || "#6941F5");
        setSsoEnforce(
          typeof s?.sso_enabled === "boolean"
            ? s.sso_enabled
            : Boolean(org?.sso_enabled)
        );
        if (s?.sso_provider || org?.sso_provider) {
          setSsoProvider(s?.sso_provider || org?.sso_provider);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadSettings();
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await enterpriseService.updateSettings({
        name: orgName,
        domain: orgDomain,
        branding_color: brandingColor,
        sso_enabled: ssoEnforce,
      });
      toast.success("Organization settings saved.");
    } catch (err: any) {
      toast.error(err?.message || "Failed to save organization settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <ConsoleLoadingState label="Loading organization settings..." />;
  }

  return (
    <div className="max-w-4xl space-y-6">
      <ConsolePageHeader
        eyebrow="Organization Governance"
        title="Organization Settings &amp; Security Policy"
        description="Manage workspace identity, single sign-on federation, RBAC role definitions, and data protection controls."
      />

      {/* Tabs */}
      <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#E9E2FF] bg-white p-1.5">
        {[
          { id: "profile", label: "Organization Profile" },
          { id: "sso", label: "Single Sign-On (SSO)" },
          { id: "rbac", label: "Roles & Permissions" },
          { id: "ai", label: "Data Governance & Privacy" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id as any)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              activeTab === t.id
                ? "bg-[#6941F5] text-white shadow-xs"
                : "bg-transparent text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Card */}
      <div className="space-y-6 rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm">
        {activeTab === "profile" && (
          <form onSubmit={handleSave} className="space-y-4">
            <h2 className="m-0 border-b border-[#E9E2FF] pb-2.5 text-sm font-bold text-[#17143F]">
              Organization Profile &amp; Branding
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#17143F]">
                  Organization Name
                </label>
                <input
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2.5 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#17143F]">
                  Primary Corporate Domain
                </label>
                <input
                  type="text"
                  value={orgDomain}
                  onChange={(e) => setOrgDomain(e.target.value)}
                  placeholder="company.com"
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2.5 font-mono text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#17143F]">
                Primary Brand Hex Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={brandingColor}
                  onChange={(e) => setBrandingColor(e.target.value)}
                  className="h-10 w-10 cursor-pointer rounded-xl border border-[#E9E2FF] p-0.5"
                />
                <span className="font-mono text-xs text-[#51607A]">
                  {brandingColor}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6941F5] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#5427D9] cursor-pointer disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save Profile Settings"}
            </button>
          </form>
        )}

        {activeTab === "sso" && (
          <div className="space-y-4">
            <h2 className="m-0 border-b border-[#E9E2FF] pb-2.5 text-sm font-bold text-[#17143F]">
              SAML 2.0 / OIDC Single Sign-On
            </h2>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span className="font-bold">
                  Identity Federation: {ssoProvider}
                </span>
              </div>
              <ConsoleStatusBadge
                label={ssoEnforce ? "Enforced" : "Optional"}
                tone={ssoEnforce ? "emerald" : "amber"}
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 text-xs">
              <div>
                <p className="m-0 font-bold text-[#17143F]">
                  Enforce Mandatory SSO Login
                </p>
                <p className="m-0 text-[11px] text-[#51607A]">
                  Require all members under{" "}
                  {orgDomain ? `@${orgDomain}` : "your organization domain"} to
                  authenticate via your identity provider.
                </p>
              </div>
              <input
                type="checkbox"
                checked={ssoEnforce}
                onChange={(e) => setSsoEnforce(e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-[#6941F5]"
              />
            </div>
          </div>
        )}

        {activeTab === "rbac" && (
          <div className="space-y-4">
            <h2 className="m-0 border-b border-[#E9E2FF] pb-2.5 text-sm font-bold text-[#17143F]">
              Organization Role-Based Access Control
            </h2>

            <div className="space-y-2 text-xs">
              {[
                {
                  role: "ENTERPRISE_OWNER",
                  desc: "Full organization control, billing, seat licenses, and security policies",
                },
                {
                  role: "ENTERPRISE_ADMIN",
                  desc: "Workspace administration, SSO federation, teams, and data governance",
                },
                {
                  role: "HR_ADMIN",
                  desc: "Workforce directory, talent intelligence, and development path assignment",
                },
                {
                  role: "MANAGER",
                  desc: "Team-level benchmarking, development alignment, and internal mobility",
                },
                {
                  role: "MEMBER",
                  desc: "Personal Career OS workspace, resume tools, and interview practice",
                },
              ].map((r) => (
                <div
                  key={r.role}
                  className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3.5"
                >
                  <div className="font-mono text-xs font-bold text-[#5427D9]">
                    {r.role}
                  </div>
                  <p className="m-0 mt-0.5 text-[11px] text-[#51607A]">
                    {r.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "ai" && (
          <div className="space-y-4">
            <h2 className="m-0 border-b border-[#E9E2FF] pb-2.5 text-sm font-bold text-[#17143F]">
              Enterprise Data Governance &amp; Privacy
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4">
                <div>
                  <p className="m-0 font-bold text-[#17143F]">
                    Zero Customer Data Model Training Policy
                  </p>
                  <p className="m-0 text-[11px] text-[#51607A]">
                    Employee resumes, notes, and internal mobility records are
                    never used to train external models.
                  </p>
                </div>
                <ConsoleStatusBadge label="Enforced" tone="emerald" />
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4">
                <div>
                  <p className="m-0 font-bold text-[#17143F]">
                    Scheduled Skill Gap Digest Alerts
                  </p>
                  <p className="m-0 text-[11px] text-[#51607A]">
                    Notify team leads when critical role skill gaps change
                    across their divisions.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={aiAutonomousEnabled}
                  onChange={(e) => setAiAutonomousEnabled(e.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-[#6941F5]"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
