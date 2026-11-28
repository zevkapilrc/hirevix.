"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  CreditCard,
  CheckCircle2,
  XCircle,
  Clock,
  RefreshCw,
  ShieldCheck,
  X,
  Info,
  AlertCircle,
  ArrowRight,
  Check,
  Activity,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  paymentService,
  PaymentRecord,
  SubscriptionStatusResult,
} from "@/src/lib/services/paymentService";
import { CANONICAL_PLANS, resolvePlanConfig } from "@/src/lib/constants/plans";
import QRPaymentModal from "@/src/components/payment/QRPaymentModal";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "./AccountHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";

export function BillingWorkspace() {
  const { user, loading: authLoading } = useFirebaseAuth();

  const [subscriptionInfo, setSubscriptionInfo] =
    useState<SubscriptionStatusResult | null>(null);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedPayment, setSelectedPayment] = useState<PaymentRecord | null>(
    null
  );
  const [showUpgradeModal, setShowUpgradeModal] = useState<boolean>(false);
  const [upgradePlanId, setUpgradePlanId] = useState<string>("PRO_99");

  // Resubmission state for rejected payments
  const [isResubmitting, setIsResubmitting] = useState<boolean>(false);
  const [newUtr, setNewUtr] = useState<string>("");
  const [newProofFile, setNewProofFile] = useState<File | null>(null);
  const [submittingResubmit, setSubmittingResubmit] = useState<boolean>(false);

  const fetchBillingData = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError(null);
      const [subRes, payRes] = await Promise.all([
        paymentService.getSubscriptionStatus(),
        paymentService.getMyPayments(),
      ]);
      setSubscriptionInfo(subRes);
      setPayments(payRes);
    } catch (err: any) {
      setLoadError(
        err?.message || "Unable to retrieve billing and subscription records."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading) {
      if (user) {
        fetchBillingData();
      } else {
        setLoading(false);
        setLoadError("Please sign in to inspect your subscription and payment records.");
      }
    }
  }, [user, authLoading, fetchBillingData]);

  const handleOpenUpgrade = (planId: string) => {
    setUpgradePlanId(planId);
    setShowUpgradeModal(true);
  };

  const handleCloseDetail = () => {
    setSelectedPayment(null);
    setIsResubmitting(false);
    setNewUtr("");
    setNewProofFile(null);
  };

  const handleResubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPayment) return;
    const cleanUtr = newUtr.trim();
    if (!cleanUtr || cleanUtr.length < 6) {
      toast.error(
        "Please enter a valid Transaction / UTR reference (at least 6 characters)."
      );
      return;
    }
    try {
      setSubmittingResubmit(true);
      await paymentService.submitPaymentProof(
        selectedPayment.payment_id,
        cleanUtr,
        newProofFile
      );
      toast.success("Payment proof resubmitted and queued for verification.");
      handleCloseDetail();
      await fetchBillingData();
    } catch (err: any) {
      toast.error(err?.message || "Failed to resubmit payment proof");
    } finally {
      setSubmittingResubmit(false);
    }
  };

  const getPaymentStatusBadge = (
    statusStr: string,
    verificationStatus?: string
  ) => {
    const s = (statusStr || "").toLowerCase();
    const v = (verificationStatus || "").toLowerCase();

    if (s === "action_required" || v === "action_required") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-300">
          <AlertCircle className="w-3 h-3 text-amber-600" />
          <span>Action Required</span>
        </span>
      );
    }

    if (s === "verified" || v === "approved") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAF8FF] text-[#10B981] border border-[#10B981]/20">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
          <span>Verified</span>
        </span>
      );
    }

    if (s === "rejected" || v === "rejected") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/20">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
          <span>Rejected</span>
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAF8FF] text-[#B45309] border border-[#F59E0B]/30">
        <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
        <span>Under Review</span>
      </span>
    );
  };

  const activePlan = subscriptionInfo?.plan_id
    ? resolvePlanConfig(subscriptionInfo.plan_id)
    : CANONICAL_PLANS[0];

  const subState = subscriptionInfo?.state || "FREE";
  const subDetails = subscriptionInfo?.subscription || {};

  const actionRequiredPayment = payments.find(
    (p) =>
      p.payment_status === "action_required" ||
      p.verification_status === "action_required" ||
      (p as any).status === "ACTION_REQUIRED"
  );

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-20 text-left">
        <AccountHubNav
          activeTab="billing"
          subscriptionState={subscriptionInfo?.state ?? null}
        />

        <div className="space-y-8">
          {/* Header */}
          <section className="relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E9E2FF] p-6 sm:p-8 shadow-2xs">
            <HomeHeroBackdrop />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#17143F] tracking-tight m-0">
                  Subscription, Billing &amp; Payments
                </h1>
                <p className="text-xs sm:text-sm text-[#51607A] mt-1 m-0 max-w-2xl">
                  Server-verified plan status, UPI payment submissions, transaction references (UTR), and renewal details.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={fetchBillingData}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#17143F] cursor-pointer"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${
                      loading ? "animate-spin text-[#6941F5]" : "text-[#51607A]"
                    }`}
                  />
                  <span>Refresh</span>
                </button>

                <Link
                  href="/usage"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-semibold text-[#6941F5] no-underline"
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Usage &amp; Quotas</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Action Required Alert Banner */}
          {actionRequiredPayment && (
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3 text-amber-900">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-sm font-bold block text-amber-950">
                    Clarification Required on Payment ({actionRequiredPayment.order_id || actionRequiredPayment.payment_id})
                  </strong>
                  <p className="text-xs text-amber-900 mt-0.5 m-0 font-medium">
                    &ldquo;{actionRequiredPayment.action_required_note || "Our finance team requested clarification or updated payment proof."}&rdquo;
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPayment(actionRequiredPayment);
                  setUpgradePlanId(actionRequiredPayment.plan_id || "PRO_99");
                  setShowUpgradeModal(true);
                }}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 border-none cursor-pointer shadow-xs transition"
              >
                Upload Clarification
              </button>
            </div>
          )}

          {/* Error / Unauthenticated State */}
          {loadError && (
            <div className="p-5 rounded-[20px] bg-[#FEF2F2] border border-[#DC2626]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div className="flex items-start gap-2.5 text-[#DC2626]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <strong className="block">Billing status unavailable</strong>
                  <span>{loadError}</span>
                </div>
              </div>
              {user ? (
                <button
                  type="button"
                  onClick={fetchBillingData}
                  className="px-4 py-2 rounded-full bg-white border border-[#DC2626]/30 text-[#DC2626] font-semibold cursor-pointer shrink-0"
                >
                  Retry Connection
                </button>
              ) : (
                <Link
                  href="/login?redirect=/billing"
                  className="px-4 py-2 rounded-full bg-[#6941F5] text-white font-semibold no-underline shrink-0"
                >
                  Sign In
                </Link>
              )}
            </div>
          )}

          {/* ── 1. Current Plan & Authoritative Subscription Card ── */}
          {!loadError && (
            <section className="p-6 sm:p-8 rounded-[24px] bg-white border border-[#E9E2FF] shadow-2xs space-y-6">
              {loading ? (
                <div className="space-y-3 animate-pulse">
                  <div className="h-5 bg-[#FAF8FF] rounded w-1/4" />
                  <div className="h-8 bg-[#FAF8FF] rounded w-1/3" />
                  <div className="h-12 bg-[#FAF8FF] rounded-xl" />
                </div>
              ) : (
                <>
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                        Current Authoritative Plan
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-2xl font-bold text-[#17143F] m-0">
                          {activePlan.displayName}
                        </h2>
                        {subState === "PRO_ACTIVE" && (
                          <span className="px-3 py-0.5 rounded-full bg-[#FAF8FF] text-[#10B981] border border-[#10B981]/25 text-xs font-bold">
                            Active Subscription
                          </span>
                        )}
                        {subState === "PAYMENT_PENDING" && (
                          <span className="px-3 py-0.5 rounded-full bg-[#FAF8FF] text-[#B45309] border border-[#F59E0B]/30 text-xs font-bold">
                            Awaiting Admin Verification
                          </span>
                        )}
                        {subState === "PAYMENT_FAILED" && (
                          <span className="px-3 py-0.5 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/25 text-xs font-bold">
                            Verification Rejected
                          </span>
                        )}
                        {subState === "PRO_EXPIRED" && (
                          <span className="px-3 py-0.5 rounded-full bg-[#FAF8FF] text-[#51607A] border border-[#E9E2FF] text-xs font-bold">
                            Expired
                          </span>
                        )}
                        {subState === "FREE" && (
                          <span className="px-3 py-0.5 rounded-full bg-[#FAF8FF] text-[#6941F5] border border-[#E9E2FF] text-xs font-bold">
                            Community Tier
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#51607A] m-0">
                        {subDetails.message || "Standard account access."}
                      </p>
                    </div>

                    {subState !== "PRO_ACTIVE" && (
                      <button
                        type="button"
                        onClick={() => handleOpenUpgrade("PRO_99")}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-xs cursor-pointer border-none shrink-0"
                      >
                        <span>
                          {subState === "PRO_EXPIRED"
                            ? "Renew Pro Access"
                            : "Upgrade via UPI"}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Authoritative Metadata Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs">
                    <div>
                      <span className="text-[11px] text-[#51607A] block">
                        Plan Rate
                      </span>
                      <strong className="text-sm text-[#17143F] font-mono">
                        ₹{activePlan.price}{" "}
                        {activePlan.billingInterval === "forever"
                          ? "Forever"
                          : `/ ${activePlan.billingInterval}`}
                      </strong>
                    </div>

                    <div>
                      <span className="text-[11px] text-[#51607A] block">
                        {subState === "PRO_ACTIVE"
                          ? "Subscription Expires"
                          : subState === "PAYMENT_PENDING"
                          ? "Order Reference"
                          : "Verification Engine"}
                      </span>
                      <strong className="text-xs text-[#17143F] font-mono">
                        {subState === "PRO_ACTIVE" && subDetails.expires_at
                          ? new Date(subDetails.expires_at).toLocaleDateString(
                              "en-IN",
                              { day: "numeric", month: "short", year: "numeric" }
                            )
                          : subState === "PAYMENT_PENDING" && subDetails.order_id
                          ? subDetails.order_id
                          : "Direct Bank / UPI Verification"}
                      </strong>
                    </div>

                    <div>
                      <span className="text-[11px] text-[#51607A] block">
                        Subscription Reference
                      </span>
                      <strong className="text-xs text-[#17143F] font-mono">
                        {subDetails.sub_id || subDetails.payment_id || "FREE_TIER"}
                      </strong>
                    </div>
                  </div>

                  {/* State-specific Callouts (Never simulates success client-side) */}
                  {subState === "PAYMENT_PENDING" && (
                    <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#F59E0B]/30 text-xs text-[#B45309] flex items-start gap-2.5">
                      <Clock className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block">
                          Payment submitted and awaiting administrator review
                        </strong>
                        <span>
                          Order {subDetails.order_id} (₹{subDetails.amount}) is in the verification queue. Pro entitlements activate immediately once the bank UTR is matched.
                        </span>
                      </div>
                    </div>
                  )}

                  {subState === "PAYMENT_FAILED" && (
                    <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 text-xs text-[#DC2626] flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block">
                          Recent payment proof could not be verified
                        </strong>
                        <span>
                          {subDetails.reason ||
                            "Please inspect the rejected entry below to resubmit your corrected UTR."}
                        </span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </section>
          )}

          {/* ── 2. Canonical Plans Comparison (Backend-Synced Tiers) ── */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-[#17143F] m-0">
                Available Plans
              </h2>
              <p className="text-xs text-[#51607A] m-0 mt-0.5">
                Transparent candidate pricing enforced on the server. Direct UPI payment with zero recurring lock-in.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {CANONICAL_PLANS.map((plan) => {
                const isCurrent =
                  activePlan.id === plan.id &&
                  (subState === "PRO_ACTIVE" ||
                    (subState === "FREE" && plan.id === "FREE"));

                return (
                  <div
                    key={plan.id}
                    className={`p-6 rounded-[20px] bg-white border flex flex-col justify-between space-y-5 transition-all ${
                      isCurrent
                        ? "border-[#6941F5] ring-2 ring-[#6941F5]/10 shadow-sm"
                        : "border-[#E9E2FF] shadow-2xs"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#17143F]">
                          {plan.name}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            isCurrent
                              ? "bg-[#6941F5] text-white"
                              : "bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]"
                          }`}
                        >
                          {isCurrent ? "Current Plan" : plan.badge}
                        </span>
                      </div>

                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-[#17143F] font-mono">
                          ₹{plan.price}
                        </span>
                        <span className="text-xs text-[#51607A]">
                          / {plan.billingInterval}
                        </span>
                      </div>

                      <ul className="space-y-2 pt-2 border-t border-[#F0ECFF] list-none p-0 m-0">
                        {plan.features.map((feat, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[#51607A]"
                          >
                            <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {plan.isPaid ? (
                      <button
                        type="button"
                        disabled={!user || isCurrent}
                        onClick={() => handleOpenUpgrade(plan.id)}
                        className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold transition-all cursor-pointer border-none ${
                          isCurrent
                            ? "bg-[#FAF8FF] text-[#51607A] cursor-default"
                            : "bg-[#6941F5] hover:bg-[#5427D9] text-white shadow-xs"
                        }`}
                      >
                        {isCurrent
                          ? "Active"
                          : `Choose ${plan.name} (₹${plan.price})`}
                      </button>
                    ) : (
                      <div className="w-full py-2.5 px-4 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-center text-xs font-semibold text-[#51607A]">
                        {isCurrent ? "Active Base Tier" : "Included Free"}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* ── 3. Payment & Transaction History Table ── */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-[#17143F] m-0">
                  Payment Submissions &amp; Receipts
                </h2>
                <p className="text-xs text-[#51607A] m-0 mt-0.5">
                  Click any transaction to view its verification note, proof image, or resubmit a rejected UTR.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#51607A]">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                <span>Duplicate UTR protection enabled</span>
              </div>
            </div>

            <div className="bg-white rounded-[20px] border border-[#E9E2FF] shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A]">
                      <th className="py-3.5 px-5 font-semibold">Plan &amp; ID</th>
                      <th className="py-3.5 px-5 font-semibold">Amount</th>
                      <th className="py-3.5 px-5 font-semibold">Method</th>
                      <th className="py-3.5 px-5 font-semibold">UTR / Reference</th>
                      <th className="py-3.5 px-5 font-semibold">Date</th>
                      <th className="py-3.5 px-5 font-semibold">Status</th>
                      <th className="py-3.5 px-5 font-semibold text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0ECFF]">
                    {loading ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-10 text-center text-[#51607A]"
                        >
                          <RefreshCw className="w-4 h-4 animate-spin text-[#6941F5] mx-auto mb-2" />
                          <span>Loading payment records...</span>
                        </td>
                      </tr>
                    ) : payments.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-12 text-center text-[#51607A] space-y-2"
                        >
                          <CreditCard className="w-7 h-7 mx-auto text-[#E7E3F5]" />
                          <div className="text-sm font-bold text-[#17143F]">
                            No payment transactions recorded
                          </div>
                          <p className="text-xs text-[#51607A] max-w-sm mx-auto m-0">
                            Once you submit a UPI payment for Pro access, your order ID and UTR status appear here.
                          </p>
                        </td>
                      </tr>
                    ) : (
                      payments.map((p) => (
                        <tr
                          key={p.payment_id || p.id}
                          onClick={() => setSelectedPayment(p)}
                          className="hover:bg-[#FAF8FF] transition-colors cursor-pointer"
                        >
                          <td className="py-3.5 px-5">
                            <span className="font-bold text-[#17143F] block">
                              {p.selected_plan || p.plan}
                              {p.seats && p.seats > 1 ? ` (${p.seats} seats)` : ""}
                            </span>
                            <span className="text-[10px] font-mono text-[#51607A]">
                              {p.payment_id}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 font-bold font-mono text-[#17143F]">
                            ₹{p.amount}
                          </td>
                          <td className="py-3.5 px-5">
                            <span className="px-2 py-0.5 rounded-full bg-[#FAF8FF] text-[#17143F] font-semibold text-[10px] border border-[#E9E2FF]">
                              {p.payment_method || "UPI"}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 font-mono text-[#17143F]">
                            {p.transaction_reference || p.utr || "—"}
                          </td>
                          <td className="py-3.5 px-5 text-[#51607A]">
                            {p.created_at
                              ? new Date(p.created_at).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  }
                                )
                              : "—"}
                          </td>
                          <td className="py-3.5 px-5">
                            {getPaymentStatusBadge(
                              p.payment_status || p.status,
                              p.verification_status
                            )}
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedPayment(p);
                              }}
                              className="px-3 py-1 rounded-full bg-white hover:bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-semibold text-[#6941F5] cursor-pointer"
                            >
                              Inspect
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>

        {/* ── PAYMENT DETAIL & RESUBMISSION MODAL ── */}
        {selectedPayment && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-[24px] border border-[#E9E2FF] max-w-lg w-full p-6 space-y-5 shadow-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[#F0ECFF] pb-3">
                <div className="flex items-center gap-2">
                  <CreditCard size={18} className="text-[#6941F5]" />
                  <h3 className="text-base font-bold text-[#17143F] m-0">
                    Transaction Details
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCloseDetail}
                  className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] border-none bg-transparent cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex justify-center">
                {getPaymentStatusBadge(
                  selectedPayment.payment_status || selectedPayment.status,
                  selectedPayment.verification_status
                )}
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#E9E2FF]">
                  <span className="text-[#51607A]">Payment ID:</span>
                  <strong className="font-mono text-[#17143F]">
                    {selectedPayment.payment_id}
                  </strong>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E9E2FF]">
                  <span className="text-[#51607A]">Order ID:</span>
                  <strong className="font-mono text-[#17143F]">
                    {selectedPayment.order_id}
                  </strong>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E9E2FF]">
                  <span className="text-[#51607A]">Selected Plan:</span>
                  <strong className="text-[#6941F5]">
                    {selectedPayment.selected_plan || selectedPayment.plan}
                  </strong>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E9E2FF]">
                  <span className="text-[#51607A]">Amount:</span>
                  <strong className="text-sm font-bold font-mono text-[#17143F]">
                    ₹{selectedPayment.amount}
                  </strong>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E9E2FF]">
                  <span className="text-[#51607A]">Transaction / UTR:</span>
                  <strong className="font-mono text-[#17143F]">
                    {selectedPayment.transaction_reference ||
                      selectedPayment.utr ||
                      "Not submitted"}
                  </strong>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#51607A]">Submitted At:</span>
                  <span className="text-[#17143F]">
                    {selectedPayment.created_at
                      ? new Date(selectedPayment.created_at).toLocaleString(
                          "en-IN"
                        )
                      : "—"}
                  </span>
                </div>
              </div>

              {selectedPayment.admin_note && (
                <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#F59E0B]/30 text-xs space-y-1">
                  <div className="font-bold text-[#B45309] flex items-center gap-1.5">
                    <Info size={14} />
                    <span>Reviewer Note</span>
                  </div>
                  <p className="text-[#D97706] m-0 leading-relaxed">
                    {selectedPayment.admin_note}
                  </p>
                </div>
              )}

              {selectedPayment.screenshot_url && (
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#51607A] block">
                    Submitted Proof Screenshot:
                  </span>
                  <div className="rounded-xl overflow-hidden border border-[#E9E2FF] bg-white flex items-center justify-center max-h-48">
                    <img
                      src={paymentService.getProofUrl(selectedPayment.payment_id)}
                      alt="Payment proof screenshot"
                      className="max-h-48 object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Preserved UTR Resubmission for Rejected Payments */}
              {(selectedPayment.payment_status === "rejected" ||
                selectedPayment.status === "REJECTED") && (
                <div className="pt-2 border-t border-[#E9E2FF] space-y-3">
                  {!isResubmitting ? (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 bg-[#FEF2F2] border border-[#DC2626]/25 rounded-xl">
                      <div className="text-xs text-[#DC2626]">
                        <strong className="block">Transaction Rejected</strong>
                        <span className="text-[11px]">
                          Resubmit a corrected UTR reference for this order.
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsResubmitting(true)}
                        className="px-4 py-2 rounded-full bg-[#DC2626] hover:bg-rose-700 text-white text-xs font-semibold border-none cursor-pointer shrink-0"
                      >
                        Resubmit UTR
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleResubmit}
                      className="p-4 bg-[#FAF8FF] rounded-xl border border-[#E9E2FF] space-y-3 text-xs"
                    >
                      <div className="font-bold text-[#17143F]">
                        Resubmit Verification Proof
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-[#51607A] block">
                          Corrected UTR / Transaction Reference *
                        </label>
                        <input
                          type="text"
                          required
                          value={newUtr}
                          onChange={(e) => setNewUtr(e.target.value)}
                          placeholder="e.g. 424109876543"
                          className="w-full px-3 py-2 rounded-xl border border-[#E9E2FF] bg-white font-mono text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-[#51607A] block">
                          Updated Screenshot (Optional)
                        </label>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/jpg,image/webp,application/pdf"
                          onChange={(e) =>
                            setNewProofFile(e.target.files?.[0] || null)
                          }
                          className="w-full text-xs text-[#51607A] file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border file:border-[#E9E2FF] file:text-xs file:font-semibold file:bg-white file:text-[#17143F] file:cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setIsResubmitting(false)}
                          className="px-3.5 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#51607A] font-semibold cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={submittingResubmit}
                          className="px-4 py-1.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold cursor-pointer border-none disabled:opacity-50"
                        >
                          {submittingResubmit
                            ? "Submitting..."
                            : "Submit Proof"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleCloseDetail}
                  className="px-4 py-2 rounded-full bg-white border border-[#E9E2FF] text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Preserved Authoritative UPI QR Payment Modal */}
        <QRPaymentModal
          isOpen={showUpgradeModal}
          onClose={() => {
            setShowUpgradeModal(false);
            setSelectedPayment(null);
          }}
          defaultPlanId={upgradePlanId}
          existingPayment={selectedPayment}
          onSuccess={() => {
            setShowUpgradeModal(false);
            setSelectedPayment(null);
            fetchBillingData();
          }}
        />
      </div>
    </HirevixAppShell>
  );
}

export default BillingWorkspace;

