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
  CreditCard,
  Info,
  ChevronRight,
  RefreshCw,
  Download,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";
import { paymentService, PaymentOrderResponse } from "@/src/lib/services/paymentService";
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

const DEFAULT_UPI_ID = "zevkapil@ybl";
const DEFAULT_BUSINESS_NAME = "KAPIL DEV C";

/**
 * Fast client-side standard UPI URI generator.
 * Produces exact standard URI matching backend specification.
 */
function buildOptimisticUpiUri(upiId: string, businessName: string, amount: number, note: string): string {
  const cleanName = encodeURIComponent(businessName.replace(/[^a-zA-Z0-9 ]/g, "").trim());
  const formattedAmount = amount.toFixed(2).replace(/\.00$/, "");
  const cleanNote = encodeURIComponent(note);
  return `upi://pay?pa=${upiId}&pn=${cleanName}&mc=0000&mode=02&purpose=00&am=${formattedAmount}&cu=INR&tn=${cleanNote}`;
}

/**
 * High-speed local QR generator using qrcode.
 * Generates high-resolution data URLs locally in < 5ms without network roundtrips.
 */
async function generateFastUpiQr(uri: string): Promise<string> {
  try {
    const fn = (QRCode as any)?.toDataURL || (QRCode as any)?.default?.toDataURL;
    if (typeof fn === "function") {
      return await fn(uri, {
        width: 320,
        margin: 1.5,
        errorCorrectionLevel: "H",
        color: {
          dark: "#17143F",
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
  defaultSeats = 5,
  existingPayment = null,
  onSuccess,
}: QRPaymentModalProps) {
  const router = useRouter();

  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    existingPayment?.plan_id || defaultPlanId
  );
  const [enterpriseSeats, setEnterpriseSeats] = useState<number>(
    existingPayment?.seats || defaultSeats || 5
  );
  const [order, setOrder] = useState<PaymentOrderResponse | null>(null);
  const [isSyncingBackend, setIsSyncingBackend] = useState<boolean>(false);
  const [orderError, setOrderError] = useState<string>("");
  const [retryCount, setRetryCount] = useState<number>(0);
  const pendingOrderPromiseRef = useRef<Promise<PaymentOrderResponse> | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  // Auto-Fill QR Code data URL & animation trigger key
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [animKey, setAnimKey] = useState<number>(0);

  // Form submission state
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

  // Success screen state
  const [submittedPayment, setSubmittedPayment] = useState<any | null>(null);

  const activePlan = resolvePlanConfig(selectedPlanId);

  // Sync selected plan with defaultPlanId or existingPayment prop when modal opens
  useEffect(() => {
    if (isOpen) {
      if (existingPayment) {
        if (existingPayment.plan_id) setSelectedPlanId(existingPayment.plan_id);
        if (existingPayment.seats) setEnterpriseSeats(existingPayment.seats);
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

  // Fast Instant Generation + Concurrently Sync Order with Backend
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

    const plan = resolvePlanConfig(selectedPlanId);
    let amount = 99;
    if (selectedPlanId === "ENTERPRISE_149") {
      amount = 149 * Math.max(1, enterpriseSeats);
    } else if (selectedPlanId === "PRO_199") {
      amount = 199;
    }

    const tempOrderId = `ORD-${Date.now().toString().slice(-6)}`;
    const instantUri = buildOptimisticUpiUri(
      DEFAULT_UPI_ID,
      DEFAULT_BUSINESS_NAME,
      amount,
      `HYREVIX ${selectedPlanId}`
    );

    // 1. Instant generation: set order state and generate QR data URL immediately (0ms wait!)
    const optimisticOrder: PaymentOrderResponse = {
      payment_id: existingPayment?.payment_id || "PENDING_INIT",
      order_id: existingPayment?.order_id || tempOrderId,
      plan_id: selectedPlanId,
      plan_name: plan.name,
      amount: amount,
      seats: selectedPlanId === "ENTERPRISE_149" ? enterpriseSeats : 1,
      currency: "INR",
      upi_id: DEFAULT_UPI_ID,
      business_name: DEFAULT_BUSINESS_NAME,
      upi_uri: instantUri,
      payment_status: existingPayment?.payment_status || "pending",
      verification_status: existingPayment?.verification_status || "pending",
      action_required_note: existingPayment?.action_required_note,
      created_at: new Date().toISOString(),
    };

    setOrder(optimisticOrder);
    setOrderError("");
    setIsSyncingBackend(true);
    setAnimKey((prev) => prev + 1);

    // Render QR locally in < 5ms
    generateFastUpiQr(instantUri).then((url) => {
      if (url) setQrDataUrl(url);
    });

    // 2. Concurrently fetch authoritative order from backend without blocking UI
    const seatsToPass = selectedPlanId === "ENTERPRISE_149" ? enterpriseSeats : 1;
    const orderPromise = paymentService.createPaymentOrder(selectedPlanId, seatsToPass);
    pendingOrderPromiseRef.current = orderPromise;

    orderPromise
      .then(async (res) => {
        setOrder(res);
        setIsSyncingBackend(false);
        if (res.upi_uri) {
          const freshUrl = await generateFastUpiQr(res.upi_uri);
          if (freshUrl) setQrDataUrl(freshUrl);
        }
      })
      .catch((err: any) => {
        setIsSyncingBackend(false);
        const msg = err.message || "Failed to initialize order.";
        if (
          msg.toLowerCase().includes("session") ||
          msg.toLowerCase().includes("authentication") ||
          msg.toLowerCase().includes("sign in")
        ) {
          setOrderError("Authentication Required: Sign in to link this payment to your account.");
        } else {
          setOrderError(msg);
        }
      });
  }, [isOpen, selectedPlanId, enterpriseSeats, retryCount]);

  // Clean up object URLs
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
    toast.success("UPI ID copied to clipboard!");
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleCopyAmount = () => {
    if (!order?.amount) return;
    navigator.clipboard.writeText(String(order.amount));
    setCopiedAmount(true);
    toast.success("Amount copied to clipboard!");
    setTimeout(() => setCopiedAmount(false), 2000);
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl) {
      toast.error("QR code is generating. Please try again.");
      return;
    }
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `hirevix_pro_qr_${order?.order_id || "payment"}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Auto-Fill QR saved! Open PhonePe, GPay, or Paytm and scan from gallery.");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type
    const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (!validTypes.includes(file.type)) {
      toast.error("Invalid file format. Please upload a PNG, JPG, or WEBP image.");
      return;
    }

    // Validate size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size exceeds 5MB limit.");
      return;
    }

    setScreenshotFile(file);
    const previewUrl = URL.createObjectURL(file);
    setScreenshotPreview(previewUrl);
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

    const cleanUtr = utrNumber.trim();
    if (!cleanUtr || cleanUtr.length < 6) {
      toast.error("Please enter a valid Transaction / UTR number (at least 6 characters).");
      return;
    }

    // Enforce mandatory screenshot requirement
    if (!screenshotFile && !screenshotPreview && !order?.screenshot_url && !existingPayment?.screenshot_url) {
      toast.error("Payment screenshot receipt is strictly required for manual UPI verification.");
      return;
    }

    try {
      setSubmitting(true);
      let targetPaymentId = existingPayment?.payment_id || order.payment_id;

      // If background order initialization is still in flight, await it
      if (targetPaymentId === "PENDING_INIT" && pendingOrderPromiseRef.current) {
        try {
          const freshOrder = await pendingOrderPromiseRef.current;
          if (freshOrder?.payment_id) {
            targetPaymentId = freshOrder.payment_id;
          }
        } catch (err: any) {
          toast.error(err.message || "Please sign in before submitting payment proof.");
          setSubmitting(false);
          return;
        }
      }

      if (targetPaymentId === "PENDING_INIT") {
        const fresh = await paymentService.createPaymentOrder(
          selectedPlanId,
          selectedPlanId === "ENTERPRISE_149" ? enterpriseSeats : 1
        );
        targetPaymentId = fresh.payment_id;
      }

      const res = await paymentService.submitPaymentProof(
        targetPaymentId,
        cleanUtr,
        screenshotFile
      );

      setSubmittedPayment(res.payment);
      toast.success("Payment submitted for verification!");
    } catch (err: any) {
      toast.error(err.message || "Failed to submit payment proof.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto overscroll-none animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-white rounded-3xl border border-[#E9E2FF] shadow-2xl overflow-hidden my-6"
      >
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E9E2FF] bg-[#FAF8FF]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center border border-[#E9E2FF]">
              <CreditCard size={18} />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#17143F] m-0 tracking-tight font-display">
                Upgrade to {activePlan.name}
              </h3>
              <p className="text-[11px] text-[#51607A] m-0 flex items-center gap-1.5">
                <span>Official UPI Instant Gateway</span>
                {isSyncingBackend && (
                  <span className="text-[10px] text-emerald-600 font-mono flex items-center gap-1">
                    <RefreshCw size={10} className="animate-spin" />
                    <span>Syncing session...</span>
                  </span>
                )}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#51607A] hover:text-[#17143F] hover:bg-[#F0ECFF] transition cursor-pointer border-none bg-transparent"
          >
            <X size={18} />
          </button>
        </div>

        {/* ── SUCCESS SCREEN AFTER SUBMISSION ── */}
        {submittedPayment ? (
          <div className="p-6 sm:p-8 space-y-6 text-center animate-in zoom-in-95 duration-150">
            <div className="w-16 h-16 rounded-3xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto shadow-xs">
              <Clock size={32} />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                Payment Verification Pending
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#17143F] m-0 font-display">
                Payment Submitted Successfully
              </h2>
              <p className="text-xs sm:text-sm text-[#51607A] max-w-md mx-auto leading-relaxed m-0">
                Your payment is under verification. Pro access will be activated immediately after admin verification.
              </p>
            </div>

            {/* Receipt Card */}
            <div className="bg-[#FAF8FF] rounded-2xl border border-[#E9E2FF] p-4 text-xs space-y-2.5 text-left max-w-md mx-auto">
              <div className="flex justify-between py-1 border-b border-[#E9E2FF]">
                <span className="text-[#51607A]">Payment Reference:</span>
                <strong className="font-mono text-[#17143F]">{submittedPayment.payment_id}</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E9E2FF]">
                <span className="text-[#51607A]">Order ID:</span>
                <strong className="font-mono text-[#17143F]">{submittedPayment.order_id}</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E9E2FF]">
                <span className="text-[#51607A]">Plan Tier:</span>
                <strong className="text-[#6941F5]">{submittedPayment.selected_plan}</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E9E2FF]">
                <span className="text-[#51607A]">Amount Paid:</span>
                <strong className="text-[#17143F] font-bold">₹{submittedPayment.amount}</strong>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#51607A]">UTR / Transaction:</span>
                <strong className="font-mono text-[#17143F]">{submittedPayment.transaction_reference}</strong>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  if (onSuccess) onSuccess();
                  onClose();
                  router.push("/dashboard/payments");
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs cursor-pointer border-none flex items-center justify-center gap-1.5"
              >
                <span>View Payment History</span>
                <ChevronRight size={14} />
              </button>

              <button
                onClick={() => {
                  if (onSuccess) onSuccess();
                  onClose();
                }}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white border border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF] text-xs font-bold transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          /* ── MAIN PAYMENT FLOW ── */
          <div className="p-5 sm:p-6 space-y-5 max-h-[82vh] overflow-y-auto">
            
            {/* Plan Switcher */}
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#FAF8FF] rounded-2xl border border-[#E9E2FF]">
              <button
                type="button"
                onClick={() => setSelectedPlanId("PRO_99")}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer border text-center ${
                  selectedPlanId === "PRO_99"
                    ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                    : "bg-transparent text-[#51607A] border-transparent hover:bg-white"
                }`}
              >
                <div className="font-bold text-xs sm:text-sm">Pro ₹99</div>
                <div className="text-[10px] opacity-85">Monthly</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPlanId("ENTERPRISE_149")}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer border text-center ${
                  selectedPlanId === "ENTERPRISE_149"
                    ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                    : "bg-transparent text-[#51607A] border-transparent hover:bg-white"
                }`}
              >
                <div className="font-bold text-xs sm:text-sm">Enterprise ₹149</div>
                <div className="text-[10px] opacity-85">Per Member</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPlanId("PRO_199")}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition cursor-pointer border text-center ${
                  selectedPlanId === "PRO_199"
                    ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                    : "bg-transparent text-[#51607A] border-transparent hover:bg-white"
                }`}
              >
                <div className="font-bold text-xs sm:text-sm">Annual ₹199</div>
                <div className="text-[10px] opacity-85">365 Days</div>
              </button>
            </div>

            {/* Enterprise Seat Selector */}
            {selectedPlanId === "ENTERPRISE_149" && (
              <div className="p-3 bg-[#FAF8FF] rounded-2xl border border-[#E9E2FF] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#17143F]">Team Member Seats</div>
                  <div className="text-[10px] text-[#51607A]">
                    ₹149/seat/mo • Subtotal: <strong className="text-[#6941F5]">₹{149 * enterpriseSeats}</strong>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEnterpriseSeats((s) => Math.max(1, s - 1))}
                    className="w-7 h-7 rounded-lg bg-white border border-[#E9E2FF] flex items-center justify-center text-xs font-bold text-[#17143F] hover:bg-[#F0ECFF] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold font-mono text-xs text-[#17143F]">
                    {enterpriseSeats}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEnterpriseSeats((s) => Math.min(100, s + 1))}
                    className="w-7 h-7 rounded-lg bg-white border border-[#E9E2FF] flex items-center justify-center text-xs font-bold text-[#17143F] hover:bg-[#F0ECFF] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Action Required Notice Banner if present */}
            {(order?.action_required_note || existingPayment?.action_required_note) && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-amber-800">
                  <AlertTriangle size={15} />
                  <span>Action Required by Finance Desk</span>
                </div>
                <p className="text-[11px] leading-relaxed text-amber-900 m-0 font-medium">
                  &ldquo;{order?.action_required_note || existingPayment?.action_required_note}&rdquo;
                </p>
                <p className="text-[10px] text-amber-700 m-0">
                  Please upload a clearer screenshot receipt or provide the corrected 12-digit UTR reference below.
                </p>
              </div>
            )}

            {/* Non-blocking Auth Warning if Guest */}
            {orderError && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={16} className="text-amber-600 shrink-0" />
                  <span>{orderError}</span>
                </div>
                {orderError.toLowerCase().includes("sign in") || orderError.toLowerCase().includes("authentication") ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      router.push(`/login?redirect=${encodeURIComponent("/pricing")}`);
                    }}
                    className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] shrink-0 border-none cursor-pointer shadow-2xs transition"
                  >
                    Sign In
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRetryCount((c) => c + 1)}
                    className="px-2.5 py-1 rounded-lg bg-[#6941F5] text-white font-bold text-[11px] shrink-0 border-none cursor-pointer"
                  >
                    Retry
                  </button>
                )}
              </div>
            )}

            {order && (
              <>
                {/* Auto-Fill UPI QR Display Card */}
                <div className="bg-[#FAF8FF] rounded-3xl border border-[#E9E2FF] p-5 text-center space-y-4">
                  <div className="flex items-center justify-between text-xs px-1">
                    <span className="font-bold text-[#51607A]">Selected Plan:</span>
                    <span className="font-bold text-[#17143F] flex items-center gap-1.5">
                      <span>{order.plan_name} (₹{order.amount})</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Instant QR
                      </span>
                    </span>
                  </div>

                  {/* ── Auto-Fill QR Code Card with Laser Scanner Animation ── */}
                  <div
                    key={`qr-card-${animKey}-${selectedPlanId}`}
                    className="relative inline-block p-4 bg-white rounded-3xl border border-[#E9E2FF] shadow-md max-w-xs mx-auto animate-in zoom-in-95 duration-200"
                  >
                    {qrDataUrl ? (
                      <div className="space-y-3">
                        {/* Luminous QR Scanner Frame */}
                        <div className="relative p-2.5 bg-white rounded-2xl border border-[#E9E2FF] shadow-inner overflow-hidden">
                          
                          {/* 4 Corner Targeting Reticle Brackets */}
                          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#6941F5] rounded-tl-sm pointer-events-none z-20 animate-qr-reticle" />
                          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#6941F5] rounded-tr-sm pointer-events-none z-20 animate-qr-reticle" />
                          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#6941F5] rounded-bl-sm pointer-events-none z-20 animate-qr-reticle" />
                          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#6941F5] rounded-br-sm pointer-events-none z-20 animate-qr-reticle" />

                          {/* Dynamic Laser Beam Scanner */}
                          <div
                            className="absolute inset-x-2 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_rgba(52,211,153,0.95)] animate-qr-laser pointer-events-none z-20"
                            style={{ filter: "drop-shadow(0 0 6px #10b981)" }}
                          />
                          <div className="absolute inset-x-2 h-12 bg-gradient-to-b from-emerald-500/20 to-transparent pointer-events-none z-10 animate-qr-laser-glow" />

                          {/* QR Code Graphic with Center Shield Badge */}
                          <div className="relative flex items-center justify-center">
                            <img
                              src={qrDataUrl}
                              alt={`Auto-Fill UPI QR Code - ₹${order.amount}`}
                              className="w-52 h-52 sm:w-56 sm:h-56 object-contain mx-auto rounded-xl select-none"
                            />
                            
                            {/* Center Shield Emblem */}
                            <div className="absolute w-8 h-8 rounded-xl bg-white border border-[#E9E2FF] shadow-md flex items-center justify-center pointer-events-none z-20">
                              <ShieldCheck className="w-5 h-5 text-[#6941F5]" />
                            </div>
                          </div>
                        </div>

                        {/* Payee & Live Scanning Status */}
                        <div className="space-y-1.5">
                          <div className="text-xs font-bold text-[#17143F] flex items-center justify-center gap-2">
                            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                            <span>Payee: {order.business_name || "KAPIL DEV C"}</span>
                          </div>

                          <div className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/80 rounded-lg px-2.5 py-1 inline-flex items-center gap-1.5 shadow-2xs">
                            <ShieldCheck size={12} className="text-emerald-600 shrink-0" />
                            <span>Auto-Fills ₹{order.amount} • {order.order_id}</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="w-52 h-52 sm:w-56 sm:h-56 bg-[#FAF8FF] rounded-2xl border border-[#E9E2FF] flex flex-col items-center justify-center text-xs text-[#51607A] gap-2">
                        <RefreshCw size={22} className="animate-spin text-[#6941F5]" />
                        <span className="font-medium">Generating instant QR...</span>
                      </div>
                    )}
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {/* Direct UPI App Intent (Mobile) */}
                    {order.upi_uri ? (
                      <a
                        href={order.upi_uri}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-2xs no-underline"
                      >
                        <Smartphone size={13} />
                        <span>Pay via UPI App</span>
                      </a>
                    ) : null}

                    {/* Save QR to Gallery / Device */}
                    <button
                      type="button"
                      onClick={handleDownloadQR}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E9E2FF] hover:bg-[#F0ECFF] text-xs font-bold text-[#5427D9] shadow-2xs transition cursor-pointer"
                    >
                      <Download size={13} className="text-[#6941F5]" />
                      <span>Save QR to Gallery</span>
                    </button>
                  </div>

                  {/* Supported UPI Apps */}
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold text-[#51607A] m-0">
                      Scan using PhonePe, Google Pay, Paytm, BHIM, CRED or Any UPI App
                    </p>
                    <div className="flex items-center justify-center gap-1.5 flex-wrap">
                      {["PhonePe", "Google Pay", "Paytm", "BHIM", "CRED"].map((app) => (
                        <span
                          key={app}
                          className="px-2 py-0.5 rounded-md bg-white border border-[#E9E2FF] text-[10px] font-bold text-[#51607A]"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* UPI Details & Copy */}
                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                    {/* UPI ID */}
                    <div className="p-3 bg-white rounded-xl border border-[#E9E2FF] flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-[#51607A] uppercase font-bold flex items-center gap-1">
                          <span>UPI ID</span>
                          <span className="text-[9px] text-emerald-600 font-semibold">(KAPIL DEV C)</span>
                        </div>
                        <div className="text-xs font-mono font-bold text-[#17143F] truncate max-w-[140px]">
                          {order.upi_id}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="p-1.5 rounded-lg bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#17143F] transition border border-[#E9E2FF] cursor-pointer"
                        title="Copy UPI ID"
                      >
                        {copiedUpi ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      </button>
                    </div>

                    {/* Amount */}
                    <div className="p-3 bg-white rounded-xl border border-[#E9E2FF] flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-[#51607A] uppercase font-bold">Amount to Pay</div>
                        <div className="text-sm font-bold text-[#6941F5] font-display">
                          ₹{order.amount}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyAmount}
                        className="p-1.5 rounded-lg bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#17143F] transition border border-[#E9E2FF] cursor-pointer"
                        title="Copy Amount"
                      >
                        {copiedAmount ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* ── SUBMISSION FORM ── */}
                <form onSubmit={handleSubmitProof} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#17143F] flex items-center justify-between">
                      <span>Transaction / UTR Number *</span>
                      <span className="text-[10px] font-normal text-[#51607A]">
                        Found in your UPI app receipt
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      value={utrNumber}
                      onChange={(e) => setUtrNumber(e.target.value)}
                      placeholder="e.g. 424109876543 or UTR12345678"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E2FF] bg-white text-xs font-mono text-[#17143F] placeholder:text-[#51607A]/60 focus:outline-none focus:ring-2 focus:ring-[#6941F5]/20 focus:border-[#6941F5]"
                    />
                  </div>

                  {/* Screenshot Upload (Mandatory) */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#17143F] flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <span>Payment Screenshot Receipt</span>
                        <span className="text-rose-500 font-bold">*</span>
                      </span>
                      <span className="text-[10px] font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded">
                        Mandatory
                      </span>
                    </label>

                    {screenshotPreview ? (
                      <div className="p-3 bg-[#FAF8FF] rounded-xl border border-[#E9E2FF] flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 truncate">
                          <img
                            src={screenshotPreview}
                            alt="Screenshot preview"
                            className="w-10 h-10 rounded-lg object-cover border border-[#E9E2FF] shrink-0"
                          />
                          <div className="truncate text-xs">
                            <div className="font-bold text-[#17143F] truncate">
                              {screenshotFile?.name}
                            </div>
                            <div className="text-[10px] text-[#51607A]">
                              {((screenshotFile?.size || 0) / (1024 * 1024)).toFixed(2)} MB
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveFile}
                          className="p-1.5 text-[#51607A] hover:text-rose-600 rounded-lg hover:bg-rose-50 border-none bg-transparent cursor-pointer shrink-0"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <label className="border border-dashed border-[#E9E2FF] rounded-2xl p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#FAF8FF] transition">
                        <Upload size={18} className="text-[#6941F5] mb-1" />
                        <span className="text-xs font-bold text-[#17143F]">
                          Click to upload payment proof screenshot
                        </span>
                        <span className="text-[10px] text-[#51607A] mt-0.5">
                          Drag and drop or browse from device
                        </span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/jpg,image/webp"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>

                  {/* Verification Notice */}
                  <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 text-[11px] leading-relaxed flex items-start gap-2">
                    <Info size={15} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <strong>Verification Policy:</strong> Payments enter{" "}
                      <span className="font-bold underline">Pending Admin Verification</span> upon
                      submission. Pro access will be activated immediately following confirmation of
                      your reference number.
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs cursor-pointer border-none disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <RefreshCw size={14} className="animate-spin" />
                        <span>Submitting Payment Proof...</span>
                      </>
                    ) : (
                      <>
                        <Check size={14} />
                        <span>Submit Payment Proof</span>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
