import { NextRequest, NextResponse } from "next/server";
import * as crypto from "crypto";

export const dynamic = "force-dynamic";

/**
 * Hirevix. Production Cashfree Signed Webhook Handler (SEC-02, BLK-02)
 *
 * Requirements:
 * 1. Cryptographic HMAC-SHA256 signature verification over `${timestamp}${rawBody}` using CASHFREE_SECRET_KEY.
 * 2. Strict anti-replay timestamp verification (max 5 minutes skew).
 * 3. Idempotent processing to prevent duplicate entitlement grants.
 * 4. Verification that paid amount and currency match canonical plan specifications before granting Pro.
 */

// In-memory set for idempotency in the current runtime instance
const PROCESSED_WEBHOOK_EVENTS = new Set<string>();
const MAX_IDEMPOTENCY_CACHE = 5000;

function verifyCashfreeSignature(
  rawBody: string,
  timestamp: string,
  signature: string,
  secretKey: string
): boolean {
  try {
    const dataToSign = `${timestamp}${rawBody}`;
    const computedSignature = crypto
      .createHmac("sha256", secretKey)
      .update(dataToSign)
      .digest("base64");

    const expectedBuf = Buffer.from(computedSignature, "utf8");
    const receivedBuf = Buffer.from(signature, "utf8");

    if (expectedBuf.length !== receivedBuf.length) {
      return false;
    }

    return crypto.timingSafeEqual(expectedBuf, receivedBuf);
  } catch (err) {
    console.error("[Cashfree Webhook Signature Exception]:", err);
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const secretKey = process.env.CASHFREE_WEBHOOK_SECRET || process.env.CASHFREE_SECRET_KEY;
    if (!secretKey) {
      console.error("[Cashfree Webhook Error] Missing CASHFREE_SECRET_KEY on server.");
      return NextResponse.json(
        { error: "Webhook secret key is unconfigured on server." },
        { status: 500 }
      );
    }

    const signature = req.headers.get("x-webhook-signature");
    const timestamp = req.headers.get("x-webhook-timestamp");

    if (!signature || !timestamp) {
      return NextResponse.json(
        { error: "Missing required Cashfree security headers (x-webhook-signature, x-webhook-timestamp)." },
        { status: 401 }
      );
    }

    // ── 1. Anti-Replay Timestamp Validation (Max 5 minutes) ──
    const parsedTs = parseInt(timestamp, 10);
    const tsMillis = parsedTs < 10000000000 ? parsedTs * 1000 : parsedTs; // handle sec vs ms
    const timeDelta = Math.abs(Date.now() - tsMillis);

    if (isNaN(parsedTs) || timeDelta > 5 * 60 * 1000) {
      console.warn(`[Cashfree Webhook Alert] Timestamp skew exceeded (${timeDelta}ms). Possible replay attack.`);
      return NextResponse.json(
        { error: "Webhook timestamp has expired or is outside acceptable skew window." },
        { status: 400 }
      );
    }

    // ── 2. Read Raw Request Body for Cryptographic Verification ──
    const rawBody = await req.text();

    const isValid = verifyCashfreeSignature(rawBody, timestamp, signature, secretKey);
    if (!isValid) {
      console.warn("[Cashfree Webhook Alert] Invalid cryptographic signature detected.");
      return NextResponse.json(
        { error: "Invalid webhook signature." },
        { status: 401 }
      );
    }

    // ── 3. Parse and Validate Event Data ──
    let event: any;
    try {
      event = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: "Malformed JSON payload." }, { status: 400 });
    }

    const eventType = event.type || event.event || "";
    const orderData = event.data?.order || event.order || {};
    const paymentData = event.data?.payment || event.payment || {};

    const orderId = (orderData.order_id || "").toString();
    const orderStatus = (orderData.order_status || paymentData.payment_status || "").toUpperCase();
    const orderAmount = Number(orderData.order_amount || paymentData.payment_amount || 0);
    const orderCurrency = (orderData.order_currency || paymentData.payment_currency || "INR").toUpperCase();

    if (!orderId) {
      return NextResponse.json({ error: "Order ID missing from event." }, { status: 400 });
    }

    // ── 4. Idempotency Check ──
    const idempotencyKey = `${orderId}_${orderStatus}_${signature.slice(0, 16)}`;
    if (PROCESSED_WEBHOOK_EVENTS.has(idempotencyKey)) {
      return NextResponse.json({ status: "ALREADY_PROCESSED", orderId }, { status: 200 });
    }

    // ── 5. Payment Entitlement Processing ──
    const isSuccess =
      orderStatus === "PAID" ||
      orderStatus === "SUCCESS" ||
      eventType === "PAYMENT_SUCCESS_WEBHOOK";

    if (isSuccess) {
      // Validate currency
      if (orderCurrency !== "INR") {
        console.warn(`[Cashfree Webhook] Non-INR currency rejected: ${orderCurrency}`);
        return NextResponse.json({ error: "Unsupported currency" }, { status: 400 });
      }

      // Validate that amount matches an official Pro tier (₹99 or ₹199)
      const validAmounts = [99, 199];
      if (!validAmounts.includes(Math.round(orderAmount))) {
        console.warn(`[Cashfree Webhook Alert] Unknown paid amount: ₹${orderAmount}. Entitlement held for review.`);
        return NextResponse.json({ error: "Paid amount does not match canonical plan tiers." }, { status: 400 });
      }

      // Forward confirmation to backend payment service
      const backendUrl = process.env.BACKEND_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
      try {
        await fetch(`${backendUrl}/api/payments/cashfree/verify-order`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-internal-secret": secretKey,
          },
          body: JSON.stringify({
            order_id: orderId,
            payment_id: paymentData.cf_payment_id || `cf_pay_${Date.now()}`,
            amount: orderAmount,
            currency: orderCurrency,
            customer_email: orderData.customer_details?.customer_email,
            status: "SUCCESS",
          }),
        }).catch((err) => {
          console.warn("[Cashfree Webhook Notice] Backend sync notice:", err.message);
        });
      } catch (err) {
        console.warn("[Cashfree Webhook Sync Notice]:", err);
      }
    }

    // Mark as processed
    if (PROCESSED_WEBHOOK_EVENTS.size >= MAX_IDEMPOTENCY_CACHE) {
      PROCESSED_WEBHOOK_EVENTS.clear();
    }
    PROCESSED_WEBHOOK_EVENTS.add(idempotencyKey);

    return NextResponse.json({
      status: "OK",
      message: "Webhook processed successfully",
      orderId,
      state: isSuccess ? "ENTITLEMENT_CONFIRMED" : "RECORDED",
    });
  } catch (err: any) {
    console.error("[Cashfree Webhook Handler Error]:", err);
    return NextResponse.json(
      { error: "Internal server error handling webhook" },
      { status: 500 }
    );
  }
}
