"use client";

import React, { useState, useEffect, useMemo } from "react";
import { HelpCircle, MessageSquare, RefreshCw, X } from "lucide-react";
import { adminService } from "@/src/lib/services/adminService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleSearchBar,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedTicket, setSelectedTicket] = useState<any | null>(null);
  const [replyText, setReplyText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await adminService.getSupportTickets();
      setTickets(res);
    } catch (err: any) {
      const msg = err?.message || "Failed to load support tickets";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedTicket) return;
    try {
      setSubmitting(true);
      await adminService.replySupportTicket(
        selectedTicket.id,
        replyText.trim(),
        "RESOLVED"
      );
      toast.success("Reply dispatched and ticket marked RESOLVED.");
      setReplyText("");
      setSelectedTicket(null);
      fetchTickets();
    } catch (err: any) {
      toast.error(err?.message || "Failed to reply to ticket");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredTickets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter((t) => {
      if (
        statusFilter !== "ALL" &&
        (t.status || "").toUpperCase() !== statusFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        (t.subject || "").toLowerCase().includes(q) ||
        (t.user_name || "").toLowerCase().includes(q) ||
        (t.user_email || "").toLowerCase().includes(q) ||
        (t.id || "").toLowerCase().includes(q)
      );
    });
  }, [tickets, search, statusFilter]);

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Operations & Finance"
        title="Candidate Support & Help Desk"
        description="Resolve candidate inquiries, account recovery issues, and billing support requests."
        actions={
          <button
            type="button"
            onClick={fetchTickets}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Queue
          </button>
        }
      />

      <ConsoleSearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search tickets by ID, subject, candidate name, or email..."
      >
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter ticket status"
          className="h-10 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 text-xs font-semibold text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
        >
          <option value="ALL">All Statuses</option>
          <option value="OPEN">Open</option>
          <option value="RESOLVED">Resolved</option>
        </select>
      </ConsoleSearchBar>

      {loading && tickets.length === 0 ? (
        <ConsoleLoadingState label="Loading support desk tickets..." />
      ) : error && tickets.length === 0 ? (
        <ConsoleErrorState
          title="Unable to load support desk"
          message={error}
          onRetry={fetchTickets}
        />
      ) : filteredTickets.length === 0 ? (
        <ConsoleEmptyState
          icon={HelpCircle}
          title="No support tickets matched"
          description="There are currently no candidate tickets matching your active filter."
        />
      ) : (
        <div className="space-y-3">
          {filteredTickets.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl border border-[#E9E2FF] bg-white p-5 shadow-xs space-y-2.5 transition-colors hover:border-[#6941F5]/30"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#5427D9]">
                    {t.id}
                  </span>
                  <ConsoleStatusBadge
                    label={t.status || "OPEN"}
                    tone={resolveStatusTone(t.status || "OPEN")}
                    dot
                  />
                </div>
                <span className="text-xs text-[#51607A]">
                  {t.created_at
                    ? new Date(t.created_at).toLocaleDateString("en-IN")
                    : "Recent"}
                </span>
              </div>

              <h3 className="m-0 text-sm font-bold text-[#17143F]">
                {t.subject}
              </h3>
              <p className="m-0 text-xs leading-relaxed text-[#51607A]">
                {t.message}
              </p>
              <div className="text-xs text-[#51607A]">
                From:{" "}
                <span className="font-semibold text-[#17143F]">
                  {t.user_name}
                </span>{" "}
                ({t.user_email})
              </div>

              <div className="flex justify-end border-t border-[#E9E2FF] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTicket(t);
                    setReplyText("");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#6941F5] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#5427D9] cursor-pointer"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Reply & Resolve
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedTicket && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17143F]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleReplySubmit}
            className="w-full max-w-lg rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
              <h3 className="m-0 text-base font-bold text-[#17143F]">
                Reply to {selectedTicket.user_name}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                className="rounded-lg p-1.5 text-[#51607A] hover:bg-[#FAF8FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3 text-xs text-[#51607A]">
              <strong className="text-[#17143F]">Ticket:</strong>{" "}
              {selectedTicket.subject}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#17143F]">
                Administrator Resolution Response *
              </label>
              <textarea
                required
                rows={4}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type clear, helpful guidance for the candidate..."
                className="w-full rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3 text-xs text-[#17143F] focus:border-[#6941F5] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                className="rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#51607A] hover:bg-[#FAF8FF]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-[#6941F5] px-5 py-2 text-xs font-semibold text-white hover:bg-[#5427D9] disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Dispatch Reply"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
