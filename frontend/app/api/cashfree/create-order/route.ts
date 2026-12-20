import { NextRequest, NextResponse } from "next/server";
import * as crypto from "crypto";

/**
 * Hirevix. Production Cashfree Order Creation API (SEC-01, SEC-02, BLK-01, BLK-02)
 *
 * Strict Server-Side Payment Verification:
 * 1. NEVER trusts client-submitted order amounts; price is strictly resolved from canonical plan configuration.
 * 2. Requires explicit environment credentials (no hardcoded test keys).
 * 3. Never returns mock payment success redirects on failure.
 * 4. Generates unique, tamper-proof order IDs.
 */

const CANONICAL_PLAN_PRICES: Record<string, { amount: number; name: string }> = {
  PRO_99: { amount: 99, name: "Pro Monthly" },
  pro_monthly: { amount: 99, name: "Pro Monthly" },
  PRO_199: { amount: 199, name: "Pro Annual" },
  pro_annual: { amount: 199, name: "Pro Annual" },
  pro_yearly: { amount: 199, name: "Pro Annual" },
};

export async function POST(req: NextRequest) {
  try {
    const appId = process.env.CASHFREE_APP_ID;
    const secretKey = process.env.CASHFREE_SECRET_KEY;

    if (!appId || !secretKey) {
      console.error("[Cashfree Security Error] CASHFREE_APP_ID or CASHFREE_SECRET_KEY is not configured.");
      return NextResponse.json(
        { error: "Payment gateway credentials are not configured on the server." },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { planId, customerEmail, customerName, customerPhone, orderAmount } = body;

    // ── 1. Canonical Plan & Price Enforcement (BLK-02) ──
    const normalizedPlanId = (planId || "PRO_99").toString();
    const planConfig = CANONICAL_PLAN_PRICES[normalizedPlanId];

    if (!planConfig) {
      return NextResponse.json(
        { error: `Invalid plan identifier '${normalizedPlanId}'. Valid plans: PRO_99, PRO_199.` },
        { status: 400 }
      );
    }

    const authoritativeAmount = planConfig.amount;

    // If client attempted to pass an amount that doesn't match canonical price, reject immediately
    if (orderAmount !== undefined && Number(orderAmount) !== authoritativeAmount) {
      console.warn(
        `[Security Alert] Payment amount tampering detected for plan ${normalizedPlanId}. ` +
          `Client sent: ${orderAmount}, Expected: ${authoritativeAmount}`
      );
      return NextResponse.json(
        { error: "Payment amount does not match authoritative plan pricing." },
        { status: 400 }
      );
    }

    // ── 2. Server-Generated Unique Order ID ──
    const uniqueSuffix = crypto.randomUUID().slice(0, 8).toUpperCase();
    const orderId = `HVX_CF_${Date.now()}_${uniqueSuffix}`;

    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "hirevix.com";
    const protocol = req.headers.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
    const baseUrl = `${protocol}://${host}`;

    const payload = {
      order_id: orderId,
      order_amount: authoritativeAmount,
      order_currency: "INR",
      customer_details: {
        customer_id: `HVX_USR_${crypto.createHash("sha256").update(customerEmail || orderId).digest("hex").slice(0, 16)}`,
        customer_name: (customerName || "Hirevix. Candidate").trim(),
        customer_email: (customerEmail || "candidate@hirevix.com").trim(),
        customer_phone: (customerPhone || "9999999999").trim(),
      },
      order_meta: {
        return_url: `${baseUrl}/pricing?order_id={order_id}&status={order_status}`,
        notify_url: `${baseUrl}/api/cashfree/webhook`,
      },
      order_note: `Hirevix. AI Career OS — ${planConfig.name}`,
    };

    // ── 3. Select API Endpoint Based on Environment ──
    const isProd =
      process.env.NODE_ENV === "production" ||
      process.env.CASHFREE_ENV?.toUpperCase() === "PRODUCTION";
    const cashfreeEndpoint = isProd
      ? "https://api.cashfree.com/pg/orders"
      : "https://sandbox.cashfree.com/pg/orders";

    const cfRes = await fetch(cashfreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-version": "2023-08-01",
        "x-client-id": appId,
        "x-client-secret": secretKey,
      },
      body: JSON.stringify(payload),
    });

    if (!cfRes.ok) {
      const errText = await cfRes.text();
      console.error(`[Cashfree API Failure] Status ${cfRes.status}: ${errText}`);
      // Strictly NO mock redirect fallback (BLK-01 / SEC-01)
      return NextResponse.json(
        { error: "Unable to initiate payment with gateway. Please try direct UPI payment or retry in a moment." },
        { status: 502 }
      );
    }

    const cfData = await cfRes.json();

    return NextResponse.json({
      orderId: cfData.order_id || orderId,
      paymentSessionId: cfData.payment_session_id,
      orderStatus: cfData.order_status || "ACTIVE",
      planId: normalizedPlanId,
      amount: authoritativeAmount,
      currency: "INR",
      checkoutUrl: cfData.payment_session_id
        ? (isProd
            ? `https://payments.cashfree.com/order/#${cfData.payment_session_id}`
            : `https://payments-test.cashfree.com/order/#${cfData.payment_session_id}`)
        : null,
    });
  } catch (error: any) {
    console.error("[Cashfree Create Order Error]:", error);
    return NextResponse.json(
      { error: "Internal server error creating payment order." },
      { status: 500 }
    );
  }
}
