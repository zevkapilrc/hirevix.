"use client";

import React, { useState, useEffect } from "react";
import { FileBarChart, Download } from "lucide-react";
import enterpriseService from "@/src/lib/services/enterpriseService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function EnterpriseReportsPage() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);

  const fetchReports = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await enterpriseService.getReports();
      setReports(data || []);
    } catch (err: any) {
      const msg = err?.message || "Failed to load reports catalog";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleExportCSV = async (reportTitle: string) => {
    setExporting(true);
    try {
      const [overviewRes, teamsRes] = await Promise.allSettled([
        enterpriseService.getOverview(),
        enterpriseService.getTeams(),
      ]);

      const rows: string[] = [
        "Section,Metric / Unit,Value,Detail",
      ];

      if (overviewRes.status === "fulfilled" && overviewRes.value?.kpis) {
        const k = overviewRes.value.kpis;
        const orgName = overviewRes.value.organization?.name || "Organization";
        rows.push(`Overview,Total Workforce,${k.total_employees},${orgName}`);
        rows.push(`Overview,Active Members,${k.active_users},${orgName}`);
        rows.push(`Overview,Profile Completion,${k.profile_completion_pct}%,${orgName}`);
        rows.push(`Overview,Average Career Readiness,${k.average_career_score},${orgName}`);
        rows.push(`Overview,Skill Coverage,${k.skill_coverage_pct}%,${orgName}`);
        rows.push(`Overview,Learning Progress,${k.learning_progress_pct}%,${orgName}`);
        rows.push(`Overview,Internal Mobility,${k.internal_mobility_pct}%,${orgName}`);
        rows.push(`Overview,Open Opportunities,${k.open_opportunities},${orgName}`);
      }

      if (teamsRes.status === "fulfilled" && Array.isArray(teamsRes.value)) {
        for (const t of teamsRes.value) {
          rows.push(
            `Team,"${t.name.replace(/"/g, '""')}",${t.headcount},"Readiness: ${t.average_career_score} | Coverage: ${t.skill_coverage_pct}%"`
          );
        }
      }

      const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${reportTitle.replace(/\s+/g, "_")}_Export.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success(`Exported ${reportTitle} CSV.`);
    } catch {
      toast.error("Unable to export report dataset.");
    } finally {
      setExporting(false);
    }
  };

  if (loading && reports.length === 0) {
    return <ConsoleLoadingState label="Loading enterprise reports catalog..." />;
  }

  if (error && reports.length === 0) {
    return (
      <ConsoleErrorState
        title="Unable to load reports"
        message={error}
        onRetry={fetchReports}
      />
    );
  }

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Executive Reporting"
        title="Workforce &amp; Talent Reports"
        description="Download verified organizational CSV exports covering workforce readiness, team coverage, and internal mobility."
        actions={
          <button
            type="button"
            disabled={exporting}
            onClick={() => handleExportCSV("Organization_Workforce_Dataset")}
            className="inline-flex items-center gap-2 rounded-xl bg-[#6941F5] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5427D9] cursor-pointer disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            {exporting ? "Exporting..." : "Export Organization Dataset (CSV)"}
          </button>
        }
      />

      {reports.length === 0 ? (
        <ConsoleEmptyState
          icon={FileBarChart}
          title="No Reports Configured"
          description="Available audit and executive reporting modules will appear here."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => (
            <div
              key={report.id}
              className="flex flex-col justify-between space-y-4 rounded-2xl border border-[#E9E2FF] bg-white p-5 shadow-xs"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <ConsoleStatusBadge label={report.category} tone="purple" />
                  <span className="font-mono text-[10px] text-[#51607A]">
                    {report.frequency}
                  </span>
                </div>

                <h3 className="m-0 text-sm font-bold text-[#17143F]">
                  {report.title}
                </h3>

                <p className="m-0 text-xs leading-relaxed text-[#51607A]">
                  {report.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#E9E2FF] pt-3 text-xs">
                <span className="font-mono text-[11px] text-[#51607A]">
                  Format: CSV
                </span>

                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExportCSV(report.title)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-1.5 text-xs font-semibold text-[#5427D9] hover:bg-[#F0ECFF] cursor-pointer disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
