"use client";

import React, { useState, useEffect } from "react";
import {
  Building2,
  Users,
  Plus,
  RefreshCw,
  Shield,
  X,
} from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleSearchBar,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  ConsoleConfirmDialog,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

interface OrgItem {
  id: number;
  name: string;
  slug: string;
  domain: string;
  type: string;
  subscription_tier: string;
  members_count: number;
  active_members: number;
  status: "ACTIVE" | "SUSPENDED";
  renewal_date: string;
  monthly_token_quota: number;
  tokens_used_this_month: number;
  usage_pct: number;
  created_at: string;
}

export default function AdminOrganizationsPage() {
  const [organizations, setOrganizations] = useState<OrgItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState("ALL");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [newOrgName, setNewOrgName] = useState("");
  const [newOrgSlug, setNewOrgSlug] = useState("");
  const [newOrgDomain, setNewOrgDomain] = useState("");
  const [newOrgTier, setNewOrgTier] = useState("ENTERPRISE");
  const [submitting, setSubmitting] = useState(false);

  const [statusTarget, setStatusTarget] = useState<OrgItem | null>(null);

  const fetchOrganizations = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminService.getOrganizations();
      setOrganizations(data);
    } catch (err: any) {
      const msg = err?.message || "Failed to load organizations";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, []);

  const handleConfirmToggleStatus = async (reason: string) => {
    if (!statusTarget) return;
    const nextStatus = statusTarget.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
    await adminService.updateOrganizationStatus(
      statusTarget.id,
      nextStatus,
      reason || "Manual Admin Override"
    );
    toast.success(`Organization ${statusTarget.name} set to ${nextStatus}.`);
    await fetchOrganizations();
  };

  const handleCreateOrg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrgName.trim() || !newOrgSlug.trim()) {
      toast.error("Name and slug are required");
      return;
    }
    setSubmitting(true);
    try {
      await adminService.createOrganization({
        name: newOrgName.trim(),
        slug: newOrgSlug.trim(),
        domain: newOrgDomain.trim() || undefined,
        subscription_tier: newOrgTier,
      });
      toast.success(`Organization "${newOrgName}" created.`);
      setShowCreateModal(false);
      setNewOrgName("");
      setNewOrgSlug("");
      setNewOrgDomain("");
      fetchOrganizations();
    } catch (err: any) {
      toast.error(err?.message || "Failed to create organization");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredOrgs = organizations.filter((org) => {
    const matchesSearch =
      org.name.toLowerCase().includes(search.toLowerCase()) ||
      org.slug.toLowerCase().includes(search.toLowerCase()) ||
      (org.domain && org.domain.toLowerCase().includes(search.toLowerCase()));
    const matchesTier =
      tierFilter === "ALL" || org.subscription_tier === tierFilter;
    return matchesSearch && matchesTier;
  });

  const activeMembers = organizations.reduce(
    (acc, o) => acc + (o.active_members || 0),
    0
  );
  const totalSeats = organizations.reduce(
    (acc, o) => acc + (o.members_count || 0),
    0
  );
  const enterpriseCount = organizations.filter(
    (o) => o.subscription_tier === "ENTERPRISE"
  ).length;

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Platform Management"
        title="Enterprise Organizations"
        description="Provision and govern B2B organization tenants, university placement cohorts, and workspace seat quotas."
        actions={
          <>
            <button
              type="button"
              onClick={fetchOrganizations}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#6941F5] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#6941F5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5427D9] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Create Organization
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Total Organizations"
          value={organizations.length.toLocaleString()}
          icon={Building2}
          tone="purple"
          subtext="Provisioned enterprise tenants"
        />
        <ConsoleStatCard
          label="Active Members"
          value={activeMembers.toLocaleString()}
          icon={Users}
          tone="emerald"
          subtext="Across active tenant cohorts"
        />
        <ConsoleStatCard
          label="Enrolled Seats"
          value={totalSeats.toLocaleString()}
          icon={Shield}
          tone="purple"
          subtext="Total licensed organization seats"
        />
        <ConsoleStatCard
          label="Enterprise Contracts"
          value={enterpriseCount.toLocaleString()}
          icon={Building2}
          tone="purple"
          subtext="Dedicated B2B deployments"
        />
      </div>

      <ConsoleSearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search by organization name, slug, or domain..."
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {["ALL", "ENTERPRISE", "INSTITUTION", "FREE"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTierFilter(t)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tierFilter === t
                  ? "border-[#6941F5] bg-[#6941F5] text-white"
                  : "border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A] hover:text-[#17143F]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </ConsoleSearchBar>

      {loading && organizations.length === 0 ? (
        <ConsoleLoadingState label="Loading enterprise tenant registry..." />
      ) : error && organizations.length === 0 ? (
        <ConsoleErrorState
          title="Unable to load organizations"
          message={error}
          onRetry={fetchOrganizations}
        />
      ) : filteredOrgs.length === 0 ? (
        <ConsoleEmptyState
          icon={Building2}
          title="No organizations matched your filters"
          description="Adjust your search query or create a new enterprise workspace tenant."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#E9E2FF] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A]">
                  <th className="py-3.5 px-5 font-semibold">Organization</th>
                  <th className="py-3.5 px-4 font-semibold">Plan Tier</th>
                  <th className="py-3.5 px-4 font-semibold">Members</th>
                  <th className="py-3.5 px-4 font-semibold">Usage Quota</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold">Renewal</th>
                  <th className="py-3.5 px-5 font-semibold text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF8FF]">
                {filteredOrgs.map((org) => (
                  <tr
                    key={org.id}
                    className="transition-colors hover:bg-[#FAF8FF]"
                  >
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E9E2FF] bg-[#F0ECFF] font-bold text-[#5427D9]">
                          {org.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="m-0 font-bold text-[#17143F]">
                            {org.name}
                          </p>
                          <p className="m-0 font-mono text-[11px] text-[#51607A]">
                            {org.domain || org.slug} · ID: {org.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <ConsoleStatusBadge
                        label={org.subscription_tier}
                        tone="purple"
                      />
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-[#17143F]">
                        {(org.active_members || 0).toLocaleString()}
                      </span>
                      <span className="text-[11px] text-[#51607A]">
                        {" "}
                        / {(org.members_count || 0).toLocaleString()} active
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="w-28 space-y-1">
                        <div className="flex justify-between font-mono text-[10px] text-[#51607A]">
                          <span>{org.usage_pct || 0}%</span>
                          <span>
                            {((org.tokens_used_this_month || 0) / 1000000).toFixed(
                              1
                            )}
                            M
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0ECFF]">
                          <div
                            className="h-full rounded-full bg-[#6941F5]"
                            style={{
                              width: `${Math.min(100, org.usage_pct || 0)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <ConsoleStatusBadge
                        label={org.status}
                        tone={resolveStatusTone(org.status)}
                        dot
                      />
                    </td>
                    <td className="py-4 px-4 font-mono text-[11px] text-[#51607A]">
                      {org.renewal_date
                        ? new Date(org.renewal_date).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => setStatusTarget(org)}
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                          org.status === "ACTIVE"
                            ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        }`}
                      >
                        {org.status === "ACTIVE" ? "Suspend" : "Reactivate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create Organization Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17143F]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
              <div>
                <h3 className="m-0 text-base font-bold text-[#17143F]">
                  Create Enterprise Tenant
                </h3>
                <p className="m-0 text-xs text-[#51607A]">
                  Provision a dedicated organization workspace.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-1.5 text-[#51607A] hover:bg-[#FAF8FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateOrg} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-[#17143F]">
                  Organization Name *
                </label>
                <input
                  type="text"
                  value={newOrgName}
                  onChange={(e) => {
                    setNewOrgName(e.target.value);
                    if (!newOrgSlug) {
                      setNewOrgSlug(
                        e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9]/g, "-")
                          .replace(/-+/g, "-")
                      );
                    }
                  }}
                  placeholder="e.g. Acme Engineering"
                  required
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-2 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#17143F]">
                  Tenant Slug *
                </label>
                <input
                  type="text"
                  value={newOrgSlug}
                  onChange={(e) => setNewOrgSlug(e.target.value)}
                  placeholder="acme-engineering"
                  required
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-2 font-mono text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#17143F]">
                  Corporate Domain
                </label>
                <input
                  type="text"
                  value={newOrgDomain}
                  onChange={(e) => setNewOrgDomain(e.target.value)}
                  placeholder="acme.com"
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-2 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#17143F]">
                  Subscription Tier
                </label>
                <select
                  value={newOrgTier}
                  onChange={(e) => setNewOrgTier(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-2 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                >
                  <option value="ENTERPRISE">ENTERPRISE</option>
                  <option value="INSTITUTION">INSTITUTION</option>
                  <option value="PRO">PRO</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E9E2FF]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#51607A] hover:bg-[#FAF8FF]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-[#6941F5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5427D9] disabled:opacity-50"
                >
                  {submitting ? "Creating..." : "Create Tenant"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConsoleConfirmDialog
        open={Boolean(statusTarget)}
        onClose={() => setStatusTarget(null)}
        onConfirm={handleConfirmToggleStatus}
        variant={statusTarget?.status === "ACTIVE" ? "danger" : "primary"}
        title={
          statusTarget?.status === "ACTIVE"
            ? "Suspend Organization Workspace"
            : "Reactivate Organization Workspace"
        }
        description={
          statusTarget
            ? `Change status of "${statusTarget.name}" to ${
                statusTarget.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE"
              }.`
            : ""
        }
        confirmLabel={
          statusTarget?.status === "ACTIVE"
            ? "Suspend Organization"
            : "Reactivate Organization"
        }
        defaultReason="Administrative status override"
      />
    </div>
  );
}
