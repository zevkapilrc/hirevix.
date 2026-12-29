"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import QRCode from "qrcode";
import {
  X,
  Copy,
  Check,
  Upload,
  AlertTriangle,
  Clock,
  ShieldCheck,
  Smartphone,
  ChevronRight,
  RefreshCw,
  Download,
  Lock,
  Crown,
} from "lucide-react";
import toast from "react-hot-toast";
import { paymentService, PaymentOrderResponse, SubscriptionStatusResult } from "@/src/lib/services/paymentService";
import { resolvePlanConfig } from "@/src/lib/constants/plans";
import { useModalScrollLock } from "@/src/modules/builder/hooks/useModalScrollLock";

interface QRPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlanId?: string;
  defaultSeats?: number;
  existingPayment?: any | null;
  onSuccess?: () => void;
}

const DEFAULT_MERCHANT_UPI =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_UPI_ID) || "zevkapil@axl";
const DEFAULT_MERCHANT_NAME =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_PAYMENT_BUSINESS_NAME) ||
  "KAPIL DEV C";

/**
 * Standard UPI deep-link URI builder without third-party wallet branding.
 */
function buildStandardUpiUri(
  upiId: string,
  businessName: string,
  amount: number,
  note: string
): string {
  const cleanName = encodeURIComponent(businessName.replace(/[^a-zA-Z0-9 ]/g, "").trim() || "Hirevix");
  const formattedAmount = amount.toFixed(2).replace(/\.00$/, "");
  const cleanNote = encodeURIComponent(note);
  return `upi://pay?pa=${upiId}&pn=${cleanName}&mc=0000&mode=02&purpose=00&am=${formattedAmount}&cu=INR&tn=${cleanNote}&tr=${cleanNote}`;
}

/**
 * Pure unobstructed black-on-white scannable QR code generator (no wallet logos).
 */
async function generateCleanUpiQr(uri: string): Promise<string> {
  try {
    const fn = (QRCode as any)?.toDataURL || (QRCode as any)?.default?.toDataURL;
    if (typeof fn === "function") {
      return await fn(uri, {
        width: 360,
        margin: 2,
        errorCorrectionLevel: "H",
        color: {
          dark: "#111827",
          light: "#FFFFFF",
        },
      });
    }
  } catch (err) {
    console.warn("[QRPaymentModal] Local QR generation error:", err);
  }
  return "";
}

export default function QRPaymentModal({
  isOpen,
  onClose,
  defaultPlanId = "PRO_99",
  existingPayment = null,
  onSuccess,
}: QRPaymentModalProps) {
  const router = useRouter();

  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    existingPayment?.plan_id || defaultPlanId
  );
  const [order, setOrder] = useState<PaymentOrderResponse | null>(null);
  const [alreadyProInfo, setAlreadyProInfo] = useState<SubscriptionStatusResult | null>(null);
  const [isSyncingBackend, setIsSyncingBackend] = useState<boolean>(false);
  const [orderError, setOrderError] = useState<string>("");
  const [retryCount, setRetryCount] = useState<number>(0);
  const pendingOrderPromiseRef = useRef<Promise<PaymentOrderResponse> | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [utrNumber, setUtrNumber] = useState<string>(
    existingPayment?.transaction_reference || existingPayment?.utr || ""
  );
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string>(
    existingPayment?.screenshot_url || ""
  );
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);
  const [copiedAmount, setCopiedAmount] = useState<boolean>(false);
  const [copiedOrderId, setCopiedOrderId] = useState<boolean>(false);
  const [submittedPayment, setSubmittedPayment] = useState<any | null>(null);
  const utrSectionRef = useRef<HTMLDivElement | null>(null);
  const ACTIVE_ORDER_KEY = "hirevix_active_payment_order";

  const persistActiveOrder = (orderId: string, planId: string, utrVal?: string, step?: string) => {
    if (typeof window === "undefined" || !orderId) return;
    try {
      const payload = {
        order_id: orderId,
        plan_id: planId,
        utr: utrVal ?? utrNumber ?? "",
        step: step || "qr",
        saved_at: Date.now(),
      };
      localStorage.setItem(ACTIVE_ORDER_KEY, JSON.stringify(payload));
      sessionStorage.setItem(ACTIVE_ORDER_KEY, JSON.stringify(payload));
      const u = new URL(window.location.href);
      if (u.searchParams.get("order_id") !== orderId) {
        u.searchParams.set("order_id", orderId);
        window.history.replaceState({}, "", u.toString());
      }
    } catch {
      // ignore storage errors
    }
  };

  const clearActiveOrder = () => {
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem(ACTIVE_ORDER_KEY);
      sessionStorage.removeItem(ACTIVE_ORDER_KEY);
      const u = new URL(window.location.href);
      if (u.searchParams.has("order_id")) {
        u.searchParams.delete("order_id");
        window.history.replaceState({}, "", u.toString());
      }
    } catch {
      // ignore
    }
  };

  const scrollToProofStep = () => {
    setTimeout(() => {
      utrSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 180);
  };

  const activePlan = resolvePlanConfig(selectedPlanId);

  useEffect(() => {
    if (isOpen) {
      if (existingPayment) {
        if (existingPayment.plan_id) setSelectedPlanId(existingPayment.plan_id);
        if (existingPayment.transaction_reference || existingPayment.utr) {
          setUtrNumber(existingPayment.transaction_reference || existingPayment.utr);
        }
        if (existingPayment.screenshot_url) {
          setScreenshotPreview(existingPayment.screenshot_url);
        }
      } else if (defaultPlanId) {
        setSelectedPlanId(defaultPlanId);
      }
    }
  }, [isOpen, defaultPlanId, existingPayment]);

  useEffect(() => {
    if (!isOpen) {
      setOrder(null);
      setQrDataUrl("");
      setUtrNumber("");
      setScreenshotFile(null);
      setScreenshotPreview("");
      setSubmittedPayment(null);
      setOrderError("");
      setIsSyncingBackend(false);
      pendingOrderPromiseRef.current = null;
      return;
    }

    let cancelled = false;
    const plan = resolvePlanConfig(selectedPlanId);
    const amount = plan.price > 0 ? plan.price : 99;
    setOrderError("");
    setIsSyncingBackend(true);

    // Restore persisted UTR & order_id for this user from URL or localStorage (survives reload & app switch)
    let savedSession: { order_id?: string; plan_id?: string; utr?: string; step?: string } | null = null;
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem(ACTIVE_ORDER_KEY) || sessionStorage.getItem(ACTIVE_ORDER_KEY);
        if (raw) savedSession = JSON.parse(raw);
      } catch {
        // ignore storage error
      }
    }

    const urlOrderId =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("order_id") || ""
        : "";
    const restoreId = (existingPayment?.payment_id || urlOrderId || savedSession?.order_id || "").trim();

    if (savedSession?.utr && !utrNumber && (!restoreId || savedSession.order_id === restoreId)) {
      setUtrNumber(savedSession.utr);
    }

    const hydrateOrderFromServer = async (resolved: PaymentOrderResponse) => {
      if (cancelled) return;
      const canonicalId = resolved.payment_id;
      const normalized: PaymentOrderResponse = { ...resolved, order_id: canonicalId };
      setOrder(normalized);
      setIsSyncingBackend(false);
      persistActiveOrder(canonicalId, normalized.plan_id, utrNumber || savedSession?.utr || "", savedSession?.step);
      const liveUri =
        normalized.upi_uri && normalized.upi_uri.includes(`tr=${canonicalId}`)
          ? normalized.upi_uri
          : buildStandardUpiUri(
              normalized.upi_id || DEFAULT_MERCHANT_UPI,
              normalized.business_name || DEFAULT_MERCHANT_NAME,
              normalized.amount || amount,
              canonicalId
            );
      const freshUrl = await generateCleanUpiQr(liveUri);
      if (!cancelled) {
        if (freshUrl) {
          setQrDataUrl(freshUrl);
        } else {
          setOrderError("Could not render QR image locally. Use the Copy UPI ID button or click Retry.");
        }
      }
      if (savedSession?.step === "proof") {
        scrollToProofStep();
      }
    };

    const initOrder = async () => {
      // 0. If user is already an active Pro member (and not viewing an existing historical payment), never open QR or create a duplicate order
      if (!existingPayment) {
        try {
          const subStatus = await paymentService.getSubscriptionStatus();
          if (!cancelled && subStatus?.is_pro) {
            setAlreadyProInfo(subStatus);
            setIsSyncingBackend(false);
            clearActiveOrder();
            return;
          }
        } catch {
          // Continue to normal order check if status check fails transiently
        }
      }
      if (!cancelled) setAlreadyProInfo(null);

      // 1. If resubmitting an existingPayment or restoring a server order_id for the same plan, fetch it instead of creating a new one
      if (restoreId && restoreId.startsWith("HVX-")) {
        try {
          const fetched = await paymentService.getPaymentDetails(restoreId);
          if (
            fetched &&
            fetched.payment_id &&
            (!fetched.plan_id || fetched.plan_id === plan.id || Boolean(existingPayment))
          ) {
            if (
              fetched.payment_status === "submitted" ||
              fetched.payment_status === "verified" ||
              (fetched.payment_status as string) === "approved"
            ) {
              setSubmittedPayment(fetched);
              setIsSyncingBackend(false);
              return;
            }
            const cfg = await paymentService.getPaymentConfig().catch(() => null);
            const upiId = (fetched.upi_id || cfg?.upi_id || DEFAULT_MERCHANT_UPI).trim();
            const bizName = (cfg?.payee_name || DEFAULT_MERCHANT_NAME).trim();
            await hydrateOrderFromServer({
              payment_id: fetched.payment_id,
              order_id: fetched.payment_id,
              plan_id: fetched.plan_id || plan.id,
              plan_name: fetched.selected_plan || plan.name,
              amount: Number(fetched.amount || amount),
              seats: fetched.seats || 1,
              currency: fetched.currency || "INR",
              upi_id: upiId,
              business_name: bizName,
              upi_uri: buildStandardUpiUri(upiId, bizName, Number(fetched.amount || amount), fetched.payment_id),
              payment_status: fetched.payment_status,
              verification_status: fetched.verification_status,
              action_required_note: fetched.action_required_note,
              screenshot_url: fetched.screenshot_url,
              created_at: fetched.created_at || new Date().toISOString(),
            });
            return;
          }
        } catch {
          // Fall through to create/reuse server order
        }
      }

      // 2. Ask server to reuse pending order for this plan or create one authoritative HVX-... order
      const orderPromise = paymentService.createPaymentOrder(plan.id, 1);
      pendingOrderPromiseRef.current = orderPromise;
      try {
        const res = await orderPromise;
        await hydrateOrderFromServer(res);
      } catch (err: any) {
        if (cancelled) return;
        setIsSyncingBackend(false);
        const msg = err?.message || "Failed to initialize order.";
        if (
          msg.toLowerCase().includes("session") ||
          msg.toLowerCase().includes("authentication") ||
          msg.toLowerCase().includes("sign in")
        ) {
          setOrderError("Sign in to link this UPI payment to your account.");
        } else {
          setOrderError(msg);
        }
      }
    };

    void initOrder();

    return () => {
      cancelled = true;
    };
  }, [isOpen, selectedPlanId, retryCount, existingPayment]);

  // Persist typed UTR in localStorage + sessionStorage and re-fetch server status on visibilitychange / pageshow / focus
  useEffect(() => {
    if (!isOpen || !order?.payment_id || typeof window === "undefined") return;
    persistActiveOrder(order.payment_id, order.plan_id, utrNumber);
  }, [isOpen, order?.payment_id, order?.plan_id, utrNumber]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!isOpen || !order?.payment_id || typeof document === "undefined") return;
    const refreshOnReturn = () => {
      if (document.visibilityState === "hidden") return;
      // Do NOT mark successful on return; only re-fetch authoritative server status
      paymentService
        .getPaymentDetails(order.payment_id)
        .then((latest) => {
          if (!latest) return;
          if (
            latest.payment_status === "submitted" ||
            latest.payment_status === "verified" ||
            (latest.payment_status as string) === "approved"
          ) {
            setSubmittedPayment(latest);
          } else {
            setOrder((prev) =>
              prev
                ? {
                    ...prev,
                    payment_status: latest.payment_status,
                    verification_status: latest.verification_status,
                    action_required_note: latest.action_required_note,
                  }
                : prev
            );
            scrollToProofStep();
          }
        })
        .catch(() => {});
    };
    document.addEventListener("visibilitychange", refreshOnReturn);
    window.addEventListener("pageshow", refreshOnReturn);
    window.addEventListener("focus", refreshOnReturn);
    return () => {
      document.removeEventListener("visibilitychange", refreshOnReturn);
      window.removeEventListener("pageshow", refreshOnReturn);
      window.removeEventListener("focus", refreshOnReturn);
    };
  }, [isOpen, order?.payment_id]);

  useEffect(() => {
    return () => {
      if (screenshotPreview && screenshotPreview.startsWith("blob:")) {
        URL.revokeObjectURL(screenshotPreview);
      }
    };
  }, [screenshotPreview]);

  if (!isOpen) return null;

  const handleCopyUpi = () => {
    if (!order?.upi_id) return;
    navigator.clipboard.writeText(order.upi_id);
    setCopiedUpi(true);
    toast.success("UPI ID copied!");
    setTimeout(() => setCopiedUpi(false), 1800);
  };

  const handleCopyAmount = () => {
    if (!order?.amount) return;
    navigator.clipboard.writeText(String(order.amount));
    setCopiedAmount(true);
    toast.success("Amount copied!");
    setTimeout(() => setCopiedAmount(false), 1800);
  };

  const handleCopyOrderId = () => {
    if (!order?.payment_id) return;
    navigator.clipboard.writeText(order.payment_id);
    setCopiedOrderId(true);
    toast.success("Order ID copied!");
    setTimeout(() => setCopiedOrderId(false), 1800);
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl || !order?.payment_id) {
      toast.error("QR code is preparing. Please retry in a moment.");
      return;
    }
    persistActiveOrder(order.payment_id, order.plan_id, utrNumber, "proof");
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `hirevix_upi_qr_${order.payment_id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Clean UPI QR saved. Scan from any UPI app gallery.");
    scrollToProofStep();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (!validTypes.includes(file.type)) {
      toast.error("Invalid format. Upload a PNG, JPG, or WEBP screenshot.");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      toast.error("Screenshot exceeds the 4 MB limit.");
      return;
    }

    setScreenshotFile(file);
    setScreenshotPreview(URL.createObjectURL(file));
  };

  const handleRemoveFile = () => {
    if (screenshotPreview && screenshotPreview.startsWith("blob:")) {
      URL.revokeObjectURL(screenshotPreview);
    }
    setScreenshotFile(null);
    setScreenshotPreview("");
  };

  const handleSubmitProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order) return;

    const cleanUtr = utrNumber.replace(/\s+/g, "");
    if (!/^\d{12}$/.test(cleanUtr)) {
      toast.error("Enter a valid 12-digit numeric UPI Transaction / UTR number.");
      return;
    }

    if (
      !screenshotFile &&
      !screenshotPreview &&
      !order?.screenshot_url &&
      !existingPayment?.screenshot_url
    ) {
      toast.error("Please attach your payment confirmation screenshot.");
      return;
    }

    try {
      setSubmitting(true);
      const targetPaymentId = (existingPayment?.payment_id || order.payment_id || "").trim();
      if (!targetPaymentId) {
        toast.error("Order is still initializing from the server. Please wait a moment and retry.");
        setSubmitting(false);
        return;
      }

      const res = await paymentService.submitPaymentProof(
        targetPaymentId,
        cleanUtr,
        screenshotFile
      );

      setSubmittedPayment(res.payment);
      clearActiveOrder();
      toast.success("Payment proof submitted for verification!");
    } catch (err: any) {
      toast.error(err?.message || "Failed to submit payment proof.");
    } finally {
      setSubmitting(false);
    }
  };

  const isAnnualSelected = activePlan.id === "PRO_950" || activePlan.id === "PRO_199";
  const hasOrder = Boolean(order?.payment_id && !orderError);

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Hirevix UPI Checkout"
      data-testid="qr-payment-modal"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-[#0B090A]/65 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto md:overflow-hidden"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[880px] bg-[#FFFFFF] rounded-t-[24px] sm:rounded-[24px] border border-[#E6E1EC] shadow-[0_28px_72px_-16px_rgba(20,18,24,0.38)] overflow-hidden max-h-[92dvh] md:max-h-none flex flex-col overscroll-contain"
      >
        {/* ── COMPACT UNIFIED HEADER ── */}
        <div className="px-4 sm:px-5 py-3 border-b border-[#E6E1EC] bg-[#FAF8FC] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#6D44B8] text-white flex items-center justify-center shrink-0 shadow-xs">
              <ShieldCheck size={16} />
            </div>
            <div className="min-w-0 text-left">
              <div className="flex items-center gap-2">
                <h3 className="type-section-heading text-sm sm:text-[15px] font-semibold text-[#28252D] m-0 truncate">
                  Hirevix Pro · UPI Checkout
                </h3>
                {isSyncingBackend && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#6D44B8]">
                    <RefreshCw size={10} className="animate-spin" />
                    <span className="hidden sm:inline">Syncing</span>
                  </span>
                )}
              </div>
              <p className="type-body text-[11px] text-[#7E778B] m-0 truncate">
                Instant QR · Zero Auto-Debit · Manual UTR Verification
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {!submittedPayment && (
              <div className="inline-flex items-center p-0.5 rounded-xl bg-white border border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setSelectedPlanId("PRO_99")}
                  className={`type-button px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer border-none whitespace-nowrap ${
                    !isAnnualSelected
                      ? "bg-[#6D44B8] text-white shadow-2xs"
                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  Monthly · ₹99
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPlanId("PRO_950")}
                  className={`type-button px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer border-none whitespace-nowrap flex items-center gap-1 ${
                    isAnnualSelected
                      ? "bg-[#6D44B8] text-white shadow-2xs"
                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  <span>Annual · ₹950</span>
                  <span className="text-[9.5px] px-1.5 py-0.2 rounded-full bg-[#FEF8D4] text-[#49376F] font-bold">
                    -20%
                  </span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close payment modal"
              className="w-8 h-8 rounded-xl text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] flex items-center justify-center transition-colors cursor-pointer border border-transparent hover:border-[#E6E1EC] bg-transparent shrink-0"
            >
              <X size={17} />
            </button>
          </div>
        </div>

        {/* ── ALREADY A PRO MEMBER VIEW (NO QR, NO DUPLICATE ORDER) ── */}
        {alreadyProInfo?.is_pro ? (
          <div data-testid="already-pro-card" className="p-6 sm:p-8 text-center space-y-5 bg-[#FFFFFF]">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F9D45B] via-[#D4A017] to-[#A16207] text-[#1E1136] flex items-center justify-center mx-auto shadow-[0_8px_24px_rgba(212,160,23,0.35)]">
              <Crown size={28} className="fill-current" />
            </div>
            <div className="space-y-1.5">
              <span className="type-tech-label inline-block px-3 py-0.5 rounded-full text-[10.5px] uppercase tracking-wider bg-[#FEF8D4] text-[#92621A] border border-[#EDE3AE] font-semibold">
                Pro Active
              </span>
              <h2 className="type-section-heading text-lg sm:text-xl font-semibold text-[#28252D] m-0">
                You&apos;re already a Pro Member!
              </h2>
              <p className="type-body text-xs text-[#575163] max-w-md mx-auto m-0">
                Your <strong>{alreadyProInfo.plan_id || "Hirevix Pro"}</strong> membership is active and all Pro features are unlocked. No additional payment or QR scan is needed.
              </p>
              {alreadyProInfo.subscription?.expires_at && (
                <p className="text-[11px] font-mono text-[#7E778B] m-0">
                  Valid until: {new Date(alreadyProInfo.subscription.expires_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  router.push("/billing");
                }}
                className="type-button px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition cursor-pointer border-none"
              >
                Manage Subscription
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  router.push("/dashboard");
                }}
                className="type-button px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] text-xs font-semibold transition cursor-pointer"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        ) : submittedPayment ? (
          <div className="p-6 sm:p-8 text-center space-y-5 bg-[#FFFFFF]">
            <div className="w-12 h-12 rounded-2xl bg-[#FEF8D4] text-[#49376F] border border-[#EDE3AE] flex items-center justify-center mx-auto">
              <Clock size={24} />
            </div>

            <div className="space-y-1.5">
              <span className="type-tech-label inline-block px-2.5 py-0.5 rounded-full text-[10.5px] uppercase tracking-wider bg-[#E8DFF0] text-[#49376F]">
                Pending Finance Verification
              </span>
              <h2 className="type-section-heading text-lg sm:text-xl font-semibold text-[#28252D] m-0">
                Payment Proof Submitted
              </h2>
              <p className="type-body text-xs text-[#575163] max-w-md mx-auto m-0">
                Your Pro access activates as soon as our finance desk confirms your UTR reference.
              </p>
            </div>

            <div className="bg-[#FAF8FC] rounded-2xl border border-[#E6E1EC] p-4 text-xs grid grid-cols-2 gap-x-4 gap-y-2 text-left max-w-lg mx-auto">
              <div>
                <div className="text-[10px] text-[#7E778B] uppercase">Reference</div>
                <div className="font-mono font-semibold text-[#28252D] truncate">
                  {submittedPayment.payment_id}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#7E778B] uppercase">Order ID</div>
                <div className="font-mono font-semibold text-[#28252D] truncate">
                  {submittedPayment.order_id}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#7E778B] uppercase">Plan & Amount</div>
                <div className="font-semibold text-[#5F4A8B]">
                  {submittedPayment.selected_plan} · ₹{submittedPayment.amount}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#7E778B] uppercase">UTR Reference</div>
                <div className="font-mono font-semibold text-[#28252D] truncate">
                  {submittedPayment.transaction_reference}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (onSuccess) onSuccess();
                  onClose();
                  router.push("/dashboard/payments");
                }}
                className="type-button px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition cursor-pointer border-none inline-flex items-center gap-1.5"
              >
                <span>View Payment History</span>
                <ChevronRight size={14} />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onSuccess) onSuccess();
                  onClose();
                }}
                className="type-button px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] text-xs font-semibold transition cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* ── SINGLE-BOX NO-SCROLL TWO-COLUMN CHECKOUT ── */
          <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto overscroll-contain md:overflow-visible">
            {/* LEFT PANEL: Clean Pure Logo-Free QR + Payee Summary */}
            <div className="md:col-span-5 bg-[#FAF8FC] border-b md:border-b-0 md:border-r border-[#E6E1EC] p-3.5 sm:p-5 flex flex-col justify-between items-center text-center gap-2.5 sm:gap-3">
              {/* Amount & Order Summary Strip */}
              <div className="w-full flex items-center justify-between gap-2 px-1">
                <div className="text-left min-w-0">
                  <div className="type-tech-label text-[10px] font-mono uppercase tracking-wider text-[#5F4A8B]">
                    {activePlan.name} · {activePlan.durationDays}d
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="type-dashboard-number text-2xl font-semibold text-[#28252D] tabular-nums">
                      ₹{order?.amount ?? activePlan.price}
                    </span>
                    <button
                      type="button"
                      disabled={!hasOrder}
                      onClick={handleCopyAmount}
                      aria-label="Copy exact amount"
                      title={hasOrder ? "Copy amount" : "Waiting for server order"}
                      className="p-1 rounded-md text-[#7E778B] hover:text-[#5F4A8B] hover:bg-[#E8DFF0]/60 transition cursor-pointer border-none bg-transparent disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {copiedAmount ? (
                        <Check size={12} className="text-[#287A55]" />
                      ) : (
                        <Copy size={12} />
                      )}
                    </button>
                  </div>
                </div>

                {order?.payment_id ? (
                  <button
                    type="button"
                    onClick={handleCopyOrderId}
                    data-testid="payment-order-id-copy"
                    title="Copy Order ID"
                    className="type-tech-label inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[10.5px] font-mono text-[#28252D] shrink-0 cursor-pointer"
                  >
                    <span>{order.payment_id}</span>
                    {copiedOrderId ? (
                      <Check size={11} className="text-[#287A55]" />
                    ) : (
                      <Copy size={11} className="text-[#7E778B]" />
                    )}
                  </button>
                ) : (
                  <span className="type-tech-label px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[10.5px] font-mono text-[#7E778B] shrink-0">
                    {orderError ? "Order unavailable" : "Loading ID…"}
                  </span>
                )}
              </div>

              {/* Unobstructed Clean QR Box (Never blank: loading, error+Retry, or real QR) */}
              <div className="relative p-3 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-xs">
                <div className="relative p-1.5 rounded-xl bg-[#FFFFFF]">
                  <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-[#5F4A8B] rounded-tl pointer-events-none" />
                  <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-[#5F4A8B] rounded-tr pointer-events-none" />
                  <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-[#5F4A8B] rounded-bl pointer-events-none" />
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-[#5F4A8B] rounded-br pointer-events-none" />

                  {orderError && !qrDataUrl ? (
                    <div
                      data-testid="qr-error-box"
                      className="w-40 h-40 sm:w-44 sm:h-44 flex flex-col items-center justify-center text-center px-2 gap-2"
                    >
                      <AlertTriangle size={22} className="text-[#92621A]" />
                      <span className="text-[11px] text-[#49376F] leading-snug line-clamp-3">
                        {orderError}
                      </span>
                      {orderError.toLowerCase().includes("sign in") ||
                      orderError.toLowerCase().includes("authentication") ? (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            router.push(`/login?redirect=${encodeURIComponent(window.location.pathname + window.location.search)}`);
                          }}
                          className="type-button px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-[11px] font-semibold cursor-pointer border-none"
                        >
                          Sign In
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setOrderError("");
                            setRetryCount((c) => c + 1);
                          }}
                          className="type-button px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-[11px] font-semibold cursor-pointer border-none"
                        >
                          Retry QR
                        </button>
                      )}
                    </div>
                  ) : qrDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      data-testid="qr-code-image"
                      src={qrDataUrl}
                      alt={`Clean UPI QR for ₹${order?.amount ?? activePlan.price} (Order ${order?.payment_id || ""})`}
                      className="w-40 h-40 sm:w-44 sm:h-44 object-contain block select-none rounded-lg"
                    />
                  ) : (
                    <div
                      data-testid="qr-loading-box"
                      className="w-40 h-40 sm:w-44 sm:h-44 flex flex-col items-center justify-center text-xs text-[#7E778B] gap-1.5"
                    >
                      <RefreshCw size={18} className="animate-spin text-[#5F4A8B]" />
                      <span>Loading order &amp; QR…</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Payee & Copyable UPI ID + Actions */}
              <div className="w-full space-y-2">
                <div className="px-3 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-2 text-left">
                  <div className="min-w-0">
                    <div className="text-[10px] text-[#7E778B] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#287A55]" />
                      <span className="truncate font-medium">
                        {order?.business_name || DEFAULT_MERCHANT_NAME}
                      </span>
                    </div>
                    <div className="type-tech-label text-xs font-mono text-[#28252D] truncate">
                      {order?.upi_id || DEFAULT_MERCHANT_UPI}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!hasOrder}
                    onClick={handleCopyUpi}
                    aria-label="Copy UPI ID"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F7F5F2] hover:bg-[#E8DFF0] text-[#28252D] text-[11px] font-semibold transition border border-[#E6E1EC] cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {copiedUpi ? (
                      <>
                        <Check size={12} className="text-[#287A55]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} className="text-[#5F4A8B]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 w-full">
                  <a
                    aria-disabled={!hasOrder || !qrDataUrl}
                    tabIndex={hasOrder && qrDataUrl ? 0 : -1}
                    href={
                      hasOrder && order?.payment_id
                        ? order.upi_uri && order.upi_uri.includes(`tr=${order.payment_id}`)
                          ? order.upi_uri
                          : buildStandardUpiUri(
                              order.upi_id || DEFAULT_MERCHANT_UPI,
                              order.business_name || DEFAULT_MERCHANT_NAME,
                              order.amount ?? activePlan.price,
                              order.payment_id
                            )
                        : "#"
                    }
                    onClick={(e) => {
                      if (!hasOrder || !order?.payment_id) {
                        e.preventDefault();
                        toast.error("Please wait for your order ID to load before opening your UPI app.");
                        return;
                      }
                      // Save order ID in URL + localStorage FIRST before launching UPI app
                      persistActiveOrder(order.payment_id, order.plan_id, utrNumber, "proof");
                      const uri =
                        order.upi_uri && order.upi_uri.includes(`tr=${order.payment_id}`)
                          ? order.upi_uri
                          : buildStandardUpiUri(
                              order.upi_id || DEFAULT_MERCHANT_UPI,
                              order.business_name || DEFAULT_MERCHANT_NAME,
                              order.amount ?? activePlan.price,
                              order.payment_id
                            );
                      window.location.href = uri;
                      e.preventDefault();
                    }}
                    className={`type-button h-9 px-3 rounded-xl bg-[#5F4A8B] text-white text-[11.5px] font-semibold flex items-center justify-center gap-1.5 transition no-underline whitespace-nowrap ${
                      hasOrder && qrDataUrl
                        ? "hover:bg-[#49376F] cursor-pointer"
                        : "opacity-45 cursor-not-allowed pointer-events-none"
                    }`}
                  >
                    <Smartphone size={13} />
                    <span>Open UPI App</span>
                  </a>
                  <button
                    type="button"
                    disabled={!hasOrder || !qrDataUrl}
                    onClick={handleDownloadQR}
                    className="type-button h-9 px-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/45 hover:bg-[#FAF8FC] text-[#28252D] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    <Download size={13} className="text-[#5F4A8B]" />
                    <span>Save QR</span>
                  </button>
                </div>

                <p className="text-[10.5px] text-[#7E778B] m-0 leading-snug">
                  Some UPI apps decline deep links to personal IDs. Use <strong>Scan QR</strong> or <strong>Copy UPI ID</strong> above as a reliable fallback.
                </p>
              </div>
            </div>

            {/* RIGHT PANEL: UTR Reference + Receipt Upload + Verification */}
            <div className="md:col-span-7 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col justify-between gap-3 text-left">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="type-section-heading text-sm sm:text-[15px] font-semibold text-[#28252D] m-0">
                      Confirm Payment Details
                    </h4>
                    <p className="type-body text-[11.5px] text-[#575163] m-0">
                      Scan &amp; pay ₹{order?.amount ?? activePlan.price}, then enter your UTR and attach receipt.
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#287A55] text-[10px] font-semibold border border-[#C9DFD2] shrink-0">
                    <Lock size={10} />
                    <span>Verified Desk</span>
                  </span>
                </div>

                {(order?.action_required_note || existingPayment?.action_required_note) && (
                  <div className="px-3 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#49376F] text-[11px] flex items-start gap-2">
                    <AlertTriangle size={14} className="text-[#92621A] shrink-0 mt-0.5" />
                    <span className="leading-snug">
                      <strong>Action Required:</strong>{" "}
                      {order?.action_required_note || existingPayment?.action_required_note}
                    </span>
                  </div>
                )}

                {orderError && (
                  <div className="px-3 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#49376F] text-[11px] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <AlertTriangle size={14} className="text-[#92621A] shrink-0" />
                      <span className="truncate">{orderError}</span>
                    </div>
                    {orderError.toLowerCase().includes("sign in") ||
                    orderError.toLowerCase().includes("authentication") ? (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          router.push(`/login?redirect=${encodeURIComponent("/pricing")}`);
                        }}
                        className="type-button px-2.5 py-1 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-[10.5px] font-semibold shrink-0 border-none cursor-pointer"
                      >
                        Sign In
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRetryCount((c) => c + 1)}
                        className="type-button px-2.5 py-1 rounded-lg bg-[#5F4A8B] text-white text-[10.5px] font-semibold shrink-0 border-none cursor-pointer"
                      >
                        Retry
                      </button>
                    )}
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmitProof} className="space-y-3">
                <div ref={utrSectionRef} id="payment-proof-step" className="space-y-3">
                {/* 1. UTR Number */}
                <div className="space-y-1">
                  <label
                    htmlFor="upi-utr-input"
                    className="text-xs font-semibold text-[#28252D] flex items-center justify-between"
                  >
                    <span>
                      Transaction / UTR Number <span className="text-[#B74747]">*</span>
                    </span>
                    <span className="text-[10.5px] font-normal text-[#7E778B]">
                      12-digit UPI Ref No.
                    </span>
                  </label>
                  <input
                    id="upi-utr-input"
                    type="text"
                    required
                    value={utrNumber}
                    onChange={(e) => setUtrNumber(e.target.value.replace(/[^\d]/g, "").slice(0, 12))}
                    inputMode="numeric"
                    maxLength={12}
                    placeholder="e.g. 424109876543 (12 digits)"
                    className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1EC] bg-[#FAF8FC] focus:bg-[#FFFFFF] text-xs font-mono text-[#28252D] placeholder:text-[#7E778B] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20 focus:border-[#5F4A8B]"
                  />
                </div>

                {/* 2. Payment Screenshot (Compact Row) */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#28252D] flex items-center justify-between">
                    <span>
                      Payment Screenshot Receipt <span className="text-[#B74747]">*</span>
                    </span>
                    <span className="text-[10px] font-semibold text-[#7E778B]">
                      PNG, JPG or WEBP · Max 4 MB
                    </span>
                  </label>

                  {screenshotPreview ? (
                    <div className="h-[74px] px-3 bg-[#FAF8FC] rounded-xl border border-[#E6E1EC] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={screenshotPreview}
                          alt="Payment screenshot preview"
                          className="w-11 h-11 rounded-lg object-cover border border-[#E6E1EC] shrink-0"
                        />
                        <div className="min-w-0 text-xs">
                          <div className="font-semibold text-[#28252D] truncate">
                            {screenshotFile?.name || "Uploaded Receipt"}
                          </div>
                          <div className="text-[10.5px] text-[#7E778B]">
                            {screenshotFile
                              ? `${(screenshotFile.size / (1024 * 1024)).toFixed(2)} MB`
                              : "Ready for verification"}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveFile}
                        aria-label="Remove screenshot"
                        className="p-1.5 text-[#575163] hover:text-[#B74747] rounded-lg hover:bg-[#FDF0F0] border-none bg-transparent cursor-pointer shrink-0"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <label className="h-[74px] border border-dashed border-[#D9CEE6] hover:border-[#5F4A8B] rounded-xl px-4 bg-[#FAF8FC]/70 hover:bg-[#F3EEF8]/50 flex items-center justify-center gap-3 cursor-pointer transition">
                      <div className="w-9 h-9 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                        <Upload size={16} />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-semibold text-[#28252D]">
                          Upload payment screenshot receipt
                        </div>
                        <div className="text-[10.5px] text-[#7E778B]">
                          Click to browse from this device
                        </div>
                      </div>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/jpg,image/webp"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                </div>
                {/* 3. Verification Note & Primary Submit */}
                <div className="pt-1 space-y-2.5">
                  <div className="px-3 py-2 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[11px] text-[#575163] flex items-center gap-2">
                    <ShieldCheck size={14} className="text-[#5F4A8B] shrink-0" />
                    <span>
                      Activates <strong>{activePlan.name}</strong> immediately once Finance Desk confirms your UTR.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || !hasOrder}
                    className="type-button w-full h-11 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs sm:text-sm font-semibold transition shadow-xs cursor-pointer border-none disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <RefreshCw size={14} className="animate-spin" />
                        <span>Submitting Payment Proof...</span>
                      </>
                    ) : (
                      <>
                        <Check size={15} />
                        <span>Submit Payment Proof</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
