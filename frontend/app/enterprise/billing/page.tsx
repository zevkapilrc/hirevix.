"use client";

import React, { useState, useEffect } from "react";
import { CreditCard, Users, Download, RefreshCw } from "lucide-react";
import enterpriseService, {
  EnterpriseBilling,
} from "@/src/lib/services/enterpriseService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function EnterpriseBillingPage() {
  const [billing, setBilling] = useState<EnterpriseBilling | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBilling = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await enterpriseService.getBilling();
      setBilling(data);
    } catch (err: any) {
      const msg = err?.message || "Failed to load billing details";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBilling();
  }, []);

  if (loading && !billing) {
    return <ConsoleLoadingState label="Loading subscription & seat billing..." />;
  }

  if (error && !billing) {
    return (
      <ConsoleErrorState
        title="Unable to load billing information"
        message={error}
        onRetry={fetchBilling}
      />
    );
  }

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Billing & Licenses"
        title="Enterprise Billing &amp; Seat Management"
        description="Review active seat allocations, contract renewal schedule, and organization tax invoices."
        actions={
          <>
            <button
              type="button"
              onClick={fetchBilling}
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
              onClick={() =>
                toast.success("Seat expansion request queued for account review.")
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#6941F5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5427D9] cursor-pointer"
            >
              <Users className="h-3.5 w-3.5" />
              Request Seat Expansion
            </button>
          </>
        }
      />

      {/* Plan & Seat KPIs */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Subscription Plan"
          value={billing?.plan || "—"}
          icon={CreditCard}
          tone="purple"
          subtext={billing?.tier || "Enterprise Contract"}
        />
        <ConsoleStatCard
          label="Total Licensed Seats"
          value={
            billing?.total_seats != null
              ? billing.total_seats.toLocaleString()
              : "—"
          }
          icon={Users}
          tone="purple"
          subtext={
            billing?.available_seats != null
              ? `${billing.available_seats.toLocaleString()} seats available`
              : "Available seat telemetry"
          }
        />
        <ConsoleStatCard
          label="Assigned Seats"
          value={
            billing?.assigned_seats != null
              ? billing.assigned_seats.toLocaleString()
              : "—"
          }
          icon={Users}
          tone="emerald"
          subtext={
            billing?.seat_utilization_pct != null
              ? `${billing.seat_utilization_pct}% utilization`
              : "Seat utilization"
          }
        />
        <ConsoleStatCard
          label="Next Renewal"
          value={billing?.next_renewal || "—"}
          tone="emerald"
          subtext="Billing cycle milestone"
        />
      </div>

      {/* Invoices Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E9E2FF] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9E2FF] px-6 py-4">
          <h2 className="m-0 text-base font-bold text-[#17143F]">
            Verified Billing Invoices
          </h2>
          <span className="font-mono text-xs text-[#51607A]">
            Contract Billing History
          </span>
        </div>

        {!billing?.invoices?.length ? (
          <div className="p-8">
            <ConsoleEmptyState
              icon={CreditCard}
              title="No Invoices Recorded"
              description="Organization invoices will display here as billing periods close."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A]">
                  <th className="py-3.5 px-6 font-semibold">Invoice ID</th>
                  <th className="py-3.5 px-4 font-semibold">Billing Date</th>
                  <th className="py-3.5 px-4 font-semibold">Amount</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-6 font-semibold text-right">
                    Download
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF8FF]">
                {billing.invoices.map((inv) => (
                  <tr
                    key={inv.id}
                    className="transition-colors hover:bg-[#FAF8FF]"
                  >
                    <td className="py-3.5 px-6 font-mono font-bold text-[#17143F]">
                      {inv.id}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[#51607A]">
                      {inv.date}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#17143F]">
                      {inv.amount}
                    </td>
                    <td className="py-3.5 px-4">
                      <ConsoleStatusBadge
                        label={inv.status}
                        tone={resolveStatusTone(inv.status)}
                        dot
                      />
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          toast.success(`Preparing invoice ${inv.id} PDF`)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9E2FF] bg-white px-3 py-1.5 text-xs font-semibold text-[#6941F5] hover:bg-[#F0ECFF] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
