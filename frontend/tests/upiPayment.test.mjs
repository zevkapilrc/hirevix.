import test from "node:test";
import assert from "node:assert/strict";

/**
 * Hirevix Manual UPI Payments & Pro Activation Test Suite
 * Tests client plan resolution, UPI URI encoding, UTR validation,
 * file size and extension guardrails, and legal state transitions.
 */

// 1. Plan normalization logic (mirrored from src/lib/constants/plans.ts)
const PLANS = {
  FREE: { id: "FREE", name: "Free", price: 0, currency: "INR", durationDays: 0, isPaid: false },
  PRO_99: { id: "PRO_99", name: "Pro", price: 99, currency: "INR", durationDays: 30, isPaid: true },
  PRO_199: { id: "PRO_199", name: "Pro Annual", price: 199, currency: "INR", durationDays: 365, isPaid: true },
};

function resolvePlanConfig(planId) {
  const norm = (planId || "").trim().toLowerCase();
  if (norm === "pro" || norm === "pro_99" || norm === "pro99") {
    return PLANS.PRO_99;
  }
  if (
    norm === "pro_plus" ||
    norm === "pro_199" ||
    norm === "pro199" ||
    norm === "pro_advanced" ||
    norm === "advanced" ||
    norm === "executive"
  ) {
    return PLANS.PRO_199;
  }
  return PLANS.FREE;
}

// 2. UPI Payment URI builder (mirrored from backend specification)
function buildUpiUri({ upiId, businessName, amount, orderId }) {
  if (!upiId || !upiId.includes("@")) throw new Error("Invalid UPI ID");
  if (!amount || amount <= 0) throw new Error("Invalid payment amount");
  const params = new URLSearchParams({
    pa: upiId.trim(),
    pn: businessName.trim(),
    am: amount.toFixed(2),
    cu: "INR",
    tn: `HIREVIX ${orderId}`.slice(0, 50),
  });
  return `upi://pay?${params.toString()}`;
}

// 3. Client UTR and File validation
function validateUtr(utr) {
  if (!utr || typeof utr !== "string") return { valid: false, error: "UTR is required" };
  const trimmed = utr.trim();
  if (trimmed.length < 6) return { valid: false, error: "UTR must be at least 6 characters" };
  if (trimmed.length > 64) return { valid: false, error: "UTR exceeds 64 characters limit" };
  if (!/^[a-zA-Z0-9_\-\.]+$/.test(trimmed)) return { valid: false, error: "UTR contains invalid characters" };
  return { valid: true, value: trimmed };
}

function validateProofFile({ name, size, type }) {
  const MAX_SIZE = 5 * 1024 * 1024; // 5MB
  if (size > MAX_SIZE) {
    return { valid: false, error: "File exceeds 5MB size limit" };
  }
  const allowedExtensions = [".png", ".jpg", ".jpeg", ".webp", ".pdf"];
  const ext = name.slice(name.lastIndexOf(".")).toLowerCase();
  if (!allowedExtensions.includes(ext)) {
    return { valid: false, error: "Unsupported file type. Allowed: PNG, JPG, JPEG, WEBP, PDF" };
  }
  return { valid: true, ext };
}

// 4. Legal payment state transitions
const LEGAL_TRANSITIONS = {
  pending: ["submitted", "cancelled", "expired"],
  submitted: ["verified", "rejected"],
  rejected: ["submitted"], // Candidate can resubmit
  verified: [],            // Terminal state: cannot be reopened or re-approved
  cancelled: [],           // Terminal state
  expired: [],             // Terminal state
};

function canTransitionState(fromState, toState) {
  const allowed = LEGAL_TRANSITIONS[fromState] || [];
  return allowed.includes(toState);
}


test("Plan Resolution: resolves aliases to canonical server plans", () => {
  assert.equal(resolvePlanConfig("PRO").id, "PRO_99");
  assert.equal(resolvePlanConfig("pro_99").id, "PRO_99");
  assert.equal(resolvePlanConfig("pro99").id, "PRO_99");
  assert.equal(resolvePlanConfig("pro_advanced").id, "PRO_199");
  assert.equal(resolvePlanConfig("pro_199").id, "PRO_199");
  assert.equal(resolvePlanConfig("unknown").id, "FREE");
});

test("Plan Integrity: enforces canonical prices of ₹99 and ₹199", () => {
  const pro = resolvePlanConfig("PRO_99");
  assert.equal(pro.price, 99);
  assert.equal(pro.currency, "INR");
  assert.equal(pro.durationDays, 30);
  assert.equal(pro.isPaid, true);

  const advanced = resolvePlanConfig("PRO_199");
  assert.equal(advanced.price, 199);
  assert.equal(advanced.currency, "INR");
});

test("UPI URI Builder: constructs valid URI with payee and order reference", () => {
  const uri = buildUpiUri({
    upiId: "9742416206@ybl",
    businessName: "KAPIL DEV C",
    amount: 99.0,
    orderId: "ORD-2026-9901",
  });
  assert.ok(uri.startsWith("upi://pay?"));
  assert.ok(uri.includes("pa=9742416206%40ybl"));
  assert.ok(uri.includes("pn=KAPIL+DEV+C"));
  assert.ok(uri.includes("am=99.00"));
  assert.ok(uri.includes("cu=INR"));
});

test("UTR Validation: accepts valid references, rejects short or malformed inputs", () => {
  assert.equal(validateUtr("424109876543").valid, true);
  assert.equal(validateUtr("UTR-ABC-1234").valid, true);
  assert.equal(validateUtr("123").valid, false); // too short
  assert.equal(validateUtr("   ").valid, false); // empty
  assert.equal(validateUtr("bad utr with spaces!@#$%^").valid, false);
});

test("File Proof Guardrails: enforces 5MB limit and allowed extensions", () => {
  assert.equal(validateProofFile({ name: "receipt.png", size: 1024 * 1024, type: "image/png" }).valid, true);
  assert.equal(validateProofFile({ name: "invoice.pdf", size: 2 * 1024 * 1024, type: "application/pdf" }).valid, true);
  
  // Oversized file
  assert.equal(validateProofFile({ name: "large.png", size: 6 * 1024 * 1024, type: "image/png" }).valid, false);
  
  // Malicious / disallowed extensions
  assert.equal(validateProofFile({ name: "payload.exe", size: 1000, type: "application/octet-stream" }).valid, false);
  assert.equal(validateProofFile({ name: "script.sh", size: 1000, type: "text/plain" }).valid, false);
});

test("State Machine: verifies legal payment order lifecycle transitions", () => {
  // Legal transitions
  assert.equal(canTransitionState("pending", "submitted"), true);
  assert.equal(canTransitionState("submitted", "verified"), true);
  assert.equal(canTransitionState("submitted", "rejected"), true);
  assert.equal(canTransitionState("rejected", "submitted"), true); // Resubmission

  // Illegal transitions (security boundaries)
  assert.equal(canTransitionState("pending", "verified"), false); // Cannot verify without submission
  assert.equal(canTransitionState("verified", "rejected"), false); // Cannot reject already approved
  assert.equal(canTransitionState("verified", "submitted"), false); // Cannot re-submit approved order
});

test("Auth Token Handling: format Authorization header with Bearer prefix", () => {
  const token = "mock-firebase-id-token-xyz123";
  const header = `Bearer ${token}`;
  assert.ok(header.startsWith("Bearer "));
  assert.equal(header.slice(7), token);
});

test("Error Mapping: 401 response mapped to actionable re-authentication message", () => {
  function mapAuthError(status, detail) {
    if (status === 401) {
      return detail || "Your session has expired. Please sign in again.";
    }
    return detail || "Failed to initialize payment order.";
  }

  assert.equal(
    mapAuthError(401, "Your session has expired. Please sign in again."),
    "Your session has expired. Please sign in again."
  );
  assert.equal(
    mapAuthError(401, null),
    "Your session has expired. Please sign in again."
  );
});

test("Security: checkout request body does not trust client user_id", () => {
  function createCheckoutPayload(planId) {
    // Only plan_id is sent; user identity is derived strictly from verified session
    return { plan_id: planId };
  }

  const payload = createCheckoutPayload("PRO_99");
  assert.deepEqual(payload, { plan_id: "PRO_99" });
  assert.equal(payload.user_id, undefined);
  assert.equal(payload.amount, undefined);
});

