"use client";

import React, { useState, useEffect } from "react";
import { Webhook, RefreshCw } from "lucide-react";
import enterpriseService from "@/src/lib/services/enterpriseService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function EnterpriseIntegrationsPage() {
  const [integrations, setIntegrations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchIntegrations = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await enterpriseService.getIntegrations();
      setIntegrations(data || []);
    } catch (err: any) {
      const msg = err?.message || "Failed to load integrations";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIntegrations();
  }, []);

  if (loading && integrations.length === 0) {
    return (
      <ConsoleLoadingState label="Loading enterprise connectors..." />
    );
  }

  if (error && integrations.length === 0) {
    return (
      <ConsoleErrorState
        title="Unable to load integrations"
        message={error}
        onRetry={fetchIntegrations}
      />
    );
  }

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Enterprise Connectors"
        title="Integrations &amp; Single Sign-On"
        description="Connect identity providers, synchronize HRIS member rosters, and configure workplace notifications."
        actions={
          <button
            type="button"
            onClick={fetchIntegrations}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Connectors
          </button>
        }
      />

      {integrations.length === 0 ? (
        <ConsoleEmptyState
          icon={Webhook}
          title="No Integrations Available"
          description="Configured HRIS and identity connectors will appear here."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map((item) => {
            const isConnected = item.status === "CONNECTED";
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between space-y-4 rounded-2xl border border-[#E9E2FF] bg-white p-5 shadow-xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#51607A]">
                      {item.category}
                    </span>
                    <ConsoleStatusBadge
                      label={item.status}
                      tone={resolveStatusTone(item.status)}
                      dot
                    />
                  </div>

                  <h3 className="m-0 text-sm font-bold text-[#17143F]">
                    {item.name}
                  </h3>

                  <p className="m-0 text-xs leading-relaxed text-[#51607A]">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[#E9E2FF] pt-3 text-xs">
                  <span className="font-mono text-[11px] text-[#51607A]">
                    {isConnected ? "Syncing active" : "Ready to configure"}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      toast.success(
                        isConnected
                          ? `Opened configuration for ${item.name}`
                          : `Started setup flow for ${item.name}`
                      )
                    }
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      isConnected
                        ? "border border-[#E9E2FF] bg-[#FAF8FF] text-[#17143F] hover:bg-[#F0ECFF]"
                        : "bg-[#6941F5] text-white hover:bg-[#5427D9]"
                    }`}
                  >
                    {isConnected ? "Manage" : "Connect"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
