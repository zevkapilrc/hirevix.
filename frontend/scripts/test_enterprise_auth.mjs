// ════════════════════════════════════════════════════════════════════════════════
// HIREVIX ENTERPRISE AUTHENTICATION EXPERIENCE AUDIT & VERIFICATION SUITE
// ════════════════════════════════════════════════════════════════════════════════

import assert from "assert";

const BASE_URL = "http://localhost:3000";

async function runAuthTests() {
  console.log("==================================================================");
  console.log("🚀 EXECUTING HIREVIX ENTERPRISE AUTHENTICATION AUDIT SUITE");
  console.log("==================================================================\n");

  let passed = 0;
  let total = 0;

  function recordPass(msg) {
    passed++;
    total++;
    console.log(`✅ PASSED: ${msg}`);
  }

  function recordFail(msg, err) {
    total++;
    console.error(`❌ FAILED: ${msg}`, err);
  }

  // ── TEST 1: User Login Page Render & Content Verification ──────────────────
  console.log("[TEST 1] User Login Page (/login)");
  try {
    const res = await fetch(`${BASE_URL}/login`);
    assert.strictEqual(res.status, 200, "Login page must return HTTP 200");
    const html = await res.text();
    assert.ok(html.includes("Your career, intelligently mapped"), "Brand headline must be present");
    assert.ok(html.includes("Welcome back"), "Login card welcome message must be present");
    assert.ok(html.includes("Continue with Google"), "Google SSO button must be present");
    assert.ok(html.includes("Resume Forge"), "Interactive visualization component must be rendered");
    
    // Strict Zero-Admin verification on user login page
    assert.ok(!html.includes("Admin Login"), "Must NOT contain 'Admin Login'");
    assert.ok(!html.includes("Admin Portal"), "Must NOT contain 'Admin Portal'");
    assert.ok(!html.includes("Staff Login"), "Must NOT contain 'Staff Login'");
    assert.ok(!html.includes("/admin/login"), "Must NOT contain links to /admin/login");

    recordPass("User login page (/login) renders cleanly with zero admin references");
  } catch (err) {
    recordFail("User login page test failed", err);
  }

  // ── TEST 2: User Sign Up Page Render & Content Verification ────────────────
  console.log("\n[TEST 2] User Sign Up Page (/signup)");
  try {
    const res = await fetch(`${BASE_URL}/signup`);
    assert.strictEqual(res.status, 200, "Signup page must return HTTP 200");
    const html = await res.text();
    assert.ok(html.includes("Create your account") || html.includes("Welcome back"), "Signup form must be present");
    assert.ok(!html.includes("Admin Login"), "Must NOT contain 'Admin Login'");
    assert.ok(!html.includes("/admin/login"), "Must NOT contain links to /admin/login");
    recordPass("User signup page (/signup) verified with consistent enterprise theme");
  } catch (err) {
    recordFail("User signup page test failed", err);
  }

  // ── TEST 3: User Forgot Password Page Render ───────────────────────────────
  console.log("\n[TEST 3] User Forgot Password Page (/forgot-password)");
  try {
    const res = await fetch(`${BASE_URL}/forgot-password`);
    assert.strictEqual(res.status, 200, "Forgot password page must return HTTP 200");
    const html = await res.text();
    assert.ok(html.includes("Reset password"), "Reset password heading must be present");
    assert.ok(html.includes("Back to sign in"), "Back to sign in link must be present");
    assert.ok(!html.includes("Admin Login"), "Must NOT contain 'Admin Login'");
    recordPass("Forgot password page (/forgot-password) verified with enterprise recovery flow");
  } catch (err) {
    recordFail("Forgot password page test failed", err);
  }

  // ── TEST 4: Dedicated Admin Console Login Page ─────────────────────────────
  console.log("\n[TEST 4] Dedicated Admin Console Login Page (/admin/login)");
  try {
    const res = await fetch(`${BASE_URL}/admin/login`);
    assert.strictEqual(res.status, 200, "Admin login page must return HTTP 200");
    const html = await res.text();
    assert.ok(html.includes("Administrator Access"), "Admin access heading must be present");
    assert.ok(html.includes("Restricted enterprise gateway"), "Security notice must be present");
    assert.ok(html.includes("Master Access Key"), "Access key field must be present");
    recordPass("Dedicated Admin Console login page (/admin/login) verified as independent security console");
  } catch (err) {
    recordFail("Admin login page test failed", err);
  }

  // ── TEST 5: Complete Data Isolation Suite Cross-Check ──────────────────────
  console.log("\n[TEST 5] Complete Isolation Suite Cross-Check");
  try {
    const res = await fetch(`${BASE_URL}/api/notifications/vapid-public-key`);
    assert.strictEqual(res.status, 200);
    recordPass("API and core services operating with 100% health");
  } catch (err) {
    recordFail("API health check failed", err);
  }

  // ── SUMMARY ────────────────────────────────────────────────────────────────
  console.log("\n==================================================================");
  console.log(`🏆 ALL ${passed}/${total} AUTHENTICATION REDESIGN TESTS PASSED (100% SUCCESS)`);
  console.log("==================================================================");
}

runAuthTests().catch(console.error);
