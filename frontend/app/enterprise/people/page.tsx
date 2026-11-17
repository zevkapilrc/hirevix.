"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Users,
  MapPin,
  GitFork,
  X,
  RefreshCw,
} from "lucide-react";
import enterpriseService, {
  EnterpriseEmployee,
} from "@/src/lib/services/enterpriseService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleSearchBar,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  ConsolePagination,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function EnterprisePeoplePage() {
  const [employees, setEmployees] = useState<EnterpriseEmployee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const pageSize = 15;

  const [selectedEmployee, setSelectedEmployee] =
    useState<EnterpriseEmployee | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [targetRole, setTargetRole] = useState("");
  const [recommendedSkills, setRecommendedSkills] = useState("");
  const [notes, setNotes] = useState("");
  const [submittingPlan, setSubmittingPlan] = useState(false);

  const fetchPeople = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await enterpriseService.getPeople({
        department:
          departmentFilter !== "ALL" ? departmentFilter : undefined,
        search: search || undefined,
      });
      setEmployees(data);
      setPage(1);
    } catch (err: any) {
      const msg = err?.message || "Failed to load people directory";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPeople();
  }, [departmentFilter]);

  const handleOpenAssignModal = (emp: EnterpriseEmployee) => {
    setSelectedEmployee(emp);
    setTargetRole(emp.target_role || "Senior Specialist");
    setRecommendedSkills("Architecture, Cross-Team Delivery, Cloud Systems");
    setNotes("");
    setShowAssignModal(true);
  };

  const handleAssignPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmployee || !targetRole.trim()) return;
    setSubmittingPlan(true);
    try {
      await enterpriseService.assignDevelopmentPlan({
        employee_id: selectedEmployee.id,
        target_role: targetRole.trim(),
        recommended_skills: recommendedSkills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        notes,
      });
      toast.success(
        `Career development plan assigned to ${selectedEmployee.name}.`
      );
      setShowAssignModal(false);
      fetchPeople();
    } catch (err: any) {
      toast.error(err?.message || "Failed to assign development plan");
    } finally {
      setSubmittingPlan(false);
    }
  };

  const filteredEmployees = useMemo(() => {
    const q = search.trim().toLowerCase();
    return employees.filter((emp) => {
      if (!q) return true;
      return (
        emp.name.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.id.toLowerCase().includes(q) ||
        emp.role.toLowerCase().includes(q)
      );
    });
  }, [employees, search]);

  const paginatedEmployees = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredEmployees.slice(start, start + pageSize);
  }, [filteredEmployees, page]);

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Workforce Directory"
        title="People &amp; Talent Directory"
        description="Review workforce skill competencies, track learning completion, and assign career growth tracks."
        actions={
          <button
            type="button"
            onClick={fetchPeople}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Directory
          </button>
        }
      />

      <ConsoleSearchBar
        value={search}
        onChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="Search employee name, email, role, or ID..."
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {["ALL", "Engineering", "Marketing", "Sales", "Finance"].map(
            (dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setDepartmentFilter(dept)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  departmentFilter === dept
                    ? "border-[#6941F5] bg-[#6941F5] text-white"
                    : "border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A] hover:text-[#17143F]"
                }`}
              >
                {dept}
              </button>
            )
          )}
        </div>
      </ConsoleSearchBar>

      {loading && employees.length === 0 ? (
        <ConsoleLoadingState label="Loading workforce directory..." />
      ) : error && employees.length === 0 ? (
        <ConsoleErrorState
          title="Unable to load directory"
          message={error}
          onRetry={fetchPeople}
        />
      ) : filteredEmployees.length === 0 ? (
        <ConsoleEmptyState
          icon={Users}
          title="No team members match your filter"
          description="Clear the search input or select ALL departments to view everyone in your organization."
        />
      ) : (
        <div className="w-full max-w-full overflow-hidden rounded-2xl border border-[#E9E2FF] bg-white shadow-sm">
          <div className="w-full max-w-full overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A]">
                  <th className="py-3.5 px-5 font-semibold">Employee</th>
                  <th className="py-3.5 px-4 font-semibold">Department</th>
                  <th className="py-3.5 px-4 font-semibold">Role &amp; Level</th>
                  <th className="py-3.5 px-4 font-semibold">Location</th>
                  <th className="py-3.5 px-4 font-semibold">Career Score</th>
                  <th className="py-3.5 px-4 font-semibold">Skill Score</th>
                  <th className="py-3.5 px-4 font-semibold">Learning</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-5 font-semibold text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF8FF]">
                {paginatedEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="transition-colors hover:bg-[#FAF8FF]"
                  >
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E9E2FF] bg-[#F0ECFF] text-xs font-bold text-[#5427D9]">
                          {emp.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="m-0 font-bold text-[#17143F]">
                            {emp.name}
                          </p>
                          <p className="m-0 font-mono text-[11px] text-[#51607A]">
                            {emp.id} · {emp.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium text-[#17143F]">
                      {emp.department}
                    </td>
                    <td className="py-4 px-4">
                      <p className="m-0 font-bold text-[#17143F]">{emp.role}</p>
                      <span className="rounded bg-[#FAF8FF] px-1.5 py-0.5 font-mono text-[10px] text-[#51607A]">
                        {emp.level}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-[#51607A]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {emp.location}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-[#17143F]">
                      {emp.career_score}
                      <span className="text-[10px] font-normal text-[#51607A]">
                        /100
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-[#5427D9]">
                      {emp.skill_score}
                      <span className="text-[10px] font-normal text-[#51607A]">
                        /100
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="w-20 space-y-1">
                        <span className="font-mono text-[10px] text-[#51607A]">
                          {emp.learning_progress}%
                        </span>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0ECFF]">
                          <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{ width: `${emp.learning_progress}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <ConsoleStatusBadge
                        label={emp.profile_status}
                        tone={resolveStatusTone(
                          emp.profile_status === "COMPLETE" ? "ACTIVE" : "PENDING"
                        )}
                        dot
                      />
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => handleOpenAssignModal(emp)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-1.5 text-xs font-semibold text-[#5427D9] transition hover:bg-[#F0ECFF] cursor-pointer"
                      >
                        <GitFork className="h-3.5 w-3.5" />
                        Assign Path
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ConsolePagination
            page={page}
            pageSize={pageSize}
            totalItems={filteredEmployees.length}
            onPageChange={setPage}
          />
        </div>
      )}

      {/* Assign Career Development Plan Modal */}
      {showAssignModal && selectedEmployee && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17143F]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
              <div>
                <h3 className="m-0 text-base font-bold text-[#17143F]">
                  Assign Career Development Plan
                </h3>
                <p className="mt-0.5 m-0 text-xs text-[#51607A]">
                  Employee:{" "}
                  <span className="font-semibold text-[#17143F]">
                    {selectedEmployee.name}
                  </span>{" "}
                  ({selectedEmployee.role})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAssignModal(false)}
                className="rounded-lg p-1.5 text-[#51607A] hover:bg-[#FAF8FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAssignPlan} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-[#17143F]">
                  Target Next Career Role *
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#17143F]">
                  Recommended Focus Skills (comma separated) *
                </label>
                <input
                  type="text"
                  value={recommendedSkills}
                  onChange={(e) => setRecommendedSkills(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2 font-mono text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#17143F]">
                  Manager Alignment Notes
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Quarterly growth milestones, promotion readiness expectations..."
                  rows={3}
                  className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3.5 py-2 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3 text-[11px] text-[#5427D9]">
                Assigning this plan updates the employee&apos;s workspace goals
                and aligns relevant courses and practice sessions.
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAssignModal(false)}
                  className="rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#51607A] hover:bg-[#FAF8FF]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingPlan}
                  className="rounded-xl bg-[#6941F5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5427D9] disabled:opacity-50"
                >
                  {submittingPlan ? "Assigning..." : "Confirm & Assign"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
