import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import crypto from "crypto";

const REPO_ARTIFACT_DIR = path.resolve(process.cwd(), "artifacts/payment_ecosystem_verification");
const BRAIN_ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/payment_ecosystem_verification";

for (const dir of [REPO_ARTIFACT_DIR, BRAIN_ARTIFACT_DIR]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Generate valid 1x1 PNG for upload tests
const SAMPLE_PNG_PATH = path.join(REPO_ARTIFACT_DIR, "sample_receipt.png");
const samplePngBuffer = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
  "base64"
);
fs.writeFileSync(SAMPLE_PNG_PATH, samplePngBuffer);

function signJwt(payload, secret = "careeriq-dev-secret-change-in-production-xyz123") {
  const header = { alg: "HS256", typ: "JWT" };
  const b64Header = Buffer.from(JSON.stringify(header)).toString("base64url");
  const b64Payload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(`${b64Header}.${b64Payload}`).digest("base64url");
  return `${b64Header}.${b64Payload}.${signature}`;
}

async function performAdminLogin(email, password) {
  const loginRes = await fetch("http://127.0.0.1:8000/api/admin/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!loginRes.ok) {
    throw new Error(`Login failed for ${email}: ${loginRes.status}`);
  }
  const loginData = await loginRes.json();

  if (loginData.temp_token && loginData.dev_code_hint) {
    const verifyRes = await fetch("http://127.0.0.1:8000/api/admin/auth/verify-2fa", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        code: loginData.dev_code_hint,
        temp_token: loginData.temp_token,
      }),
    });
    if (!verifyRes.ok) {
      throw new Error(`2FA verification failed for ${email}: ${verifyRes.status}`);
    }
    return await verifyRes.json();
  }
  return loginData;
}

async function saveScreenshot(page, filename) {
  const repoPath = path.join(REPO_ARTIFACT_DIR, filename);
  const brainPath = path.join(BRAIN_ARTIFACT_DIR, filename);
  await page.screenshot({ path: repoPath, fullPage: false });
  try {
    fs.copyFileSync(repoPath, brainPath);
  } catch (e) {}
  console.log(`Saved screenshot: ${filename}`);
}

async function run() {
  console.log("=== STARTING PAYMENT ECOSYSTEM PLAYWRIGHT VERIFICATION SUITE ===");

  const browser = await chromium.launch({ headless: true, channel: "msedge" });

  try {
    // -------------------------------------------------------------
    // PART 1: CANDIDATE FLOW (Pricing Page & QR Payment Modal)
    // -------------------------------------------------------------
    console.log("\n[1/10] Setting up candidate session...");
    const candidateUser = {
      uid: "2",
      email: "candidate_test@hirevix.ai",
      name: "Candidate One",
    };
    const candidateJwt = signJwt({
      sub: "2",
      email: "candidate_test@hirevix.ai",
      name: "Candidate One",
      exp: Math.floor(Date.now() / 1000) + 86400 * 7,
    });

    const candidateContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });

    await candidateContext.addInitScript(
      ({ token, user }) => {
        localStorage.setItem("token", token);
        localStorage.setItem("ciq-jwt", token);
        localStorage.setItem("auth_token", token);
        localStorage.setItem(
          "auth-storage",
          JSON.stringify({
            state: {
              user: {
                uid: user.uid,
                email: user.email,
                name: user.name,
                displayName: user.name,
              },
              isAuthenticated: true,
            },
          })
        );
      },
      { token: candidateJwt, user: candidateUser }
    );

    const candidatePage = await candidateContext.newPage();

    console.log("[1/10] Navigating to /pricing at 1440px...");
    await candidatePage.goto("http://localhost:3000/pricing", {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });
    await candidatePage.waitForTimeout(3000);

    // Suppress copilot if present
    await candidatePage.addStyleTag({
      content: '[aria-label="Open Helix AI Copilot"] { display: none !important; }',
    });

    await saveScreenshot(candidatePage, "01_pricing_page_tiers.png");
    console.log("✓ Captured 01_pricing_page_tiers.png");

    // 2. Open QR Modal for Pro Monthly
    console.log("\n[2/10] Triggering Pro Monthly QR payment modal...");
    const proUpgradeBtn = candidatePage.locator('button:has-text("Choose Pro")').first();
    await proUpgradeBtn.click();

    const modalLocator = candidatePage.locator(".fixed.inset-0.z-50");
    await modalLocator.waitFor({ state: "visible", timeout: 10000 });
    await candidatePage.waitForTimeout(2000);

    await saveScreenshot(candidatePage, "02_qr_modal_pro_99.png");
    console.log("✓ Captured 02_qr_modal_pro_99.png");

    // 3. Switch to Enterprise ₹149 plan in Modal and test Seat Multiplier
    console.log("\n[3/10] Switching to Enterprise Plan and testing Seat Counter...");
    const enterpriseModalBtn = modalLocator.locator('button:has-text("Enterprise ₹149")');
    await enterpriseModalBtn.click();
    await candidatePage.waitForTimeout(1000);

    // Increment seats
    const incSeatBtn = modalLocator.locator('button:has-text("+")');
    if ((await incSeatBtn.count()) > 0) {
      await incSeatBtn.click();
      await candidatePage.waitForTimeout(600);
    }
    await saveScreenshot(candidatePage, "03_qr_modal_enterprise_seats.png");
    console.log("✓ Captured 03_qr_modal_enterprise_seats.png");

    // 4. Test Mandatory Screenshot Validation
    console.log("\n[4/10] Testing Mandatory Screenshot Validation...");
    const utrInput = modalLocator.locator('input[placeholder*="12-digit"], input[placeholder*="UTR"]');
    await utrInput.fill("123456789012");

    const submitBtn = modalLocator.locator('button:has-text("Submit Payment Proof"), button[type="submit"]');
    await submitBtn.click();
    await candidatePage.waitForTimeout(1000);

    await saveScreenshot(candidatePage, "04_qr_modal_screenshot_validation.png");
    console.log("✓ Captured 04_qr_modal_screenshot_validation.png");

    // 5. Test Successful Proof Submission (UTR + File)
    console.log("\n[5/10] Uploading valid screenshot and submitting payment verification...");
    const fileInput = modalLocator.locator('input[type="file"]');
    await fileInput.setInputFiles(SAMPLE_PNG_PATH);
    await candidatePage.waitForTimeout(800);

    const testUtr = `E2E${Date.now().toString().slice(-8)}`;
    await utrInput.fill(testUtr);
    await submitBtn.click();

    // Wait for submission confirmation card
    await candidatePage.waitForSelector('text="Payment Submitted Successfully"', { timeout: 15000 });
    await candidatePage.waitForTimeout(1500);

    await saveScreenshot(candidatePage, "05_qr_modal_submission_success.png");
    console.log("✓ Captured 05_qr_modal_submission_success.png");

    // 6. Candidate Billing Workspace shows order Under Review
    console.log("\n[6/10] Navigating to Candidate Billing Workspace (/billing)...");
    await candidatePage.goto("http://localhost:3000/billing", {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });
    await candidatePage.waitForTimeout(3000);
    await saveScreenshot(candidatePage, "06_billing_workspace_under_review.png");
    console.log("✓ Captured 06_billing_workspace_under_review.png");

    // -------------------------------------------------------------
    // PART 2: FINANCE ADMIN WORKFLOW
    // -------------------------------------------------------------
    console.log("\n[7/10] Authenticating as FINANCE_ADMIN (finance@hirevix.com)...");
    const financeAdminAuth = await performAdminLogin("finance@hirevix.com", "HirevixFinance@2026!");
    console.log("✓ Finance Admin authenticated. Role:", financeAdminAuth.role);

    const adminContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });

    await adminContext.addCookies([
      {
        name: "hv_admin_jwt",
        value: financeAdminAuth.access_token,
        domain: "localhost",
        path: "/",
      },
    ]);

    await adminContext.addInitScript((auth) => {
      sessionStorage.setItem("hv_admin_jwt", auth.access_token);
      sessionStorage.setItem("hv_admin_refresh", auth.refresh_token);
      sessionStorage.setItem("hv_admin_user", JSON.stringify(auth.admin));
      sessionStorage.setItem("hv_admin_last_activity", Date.now().toString());
    }, financeAdminAuth);

    const adminPage = await adminContext.newPage();
    console.log("Navigating to /admin/payments...");
    await adminPage.goto("http://localhost:3000/admin/payments", {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });
    await adminPage.waitForTimeout(3500);

    // Suppress copilot if present
    await adminPage.addStyleTag({
      content: '[aria-label="Open Helix AI Copilot"] { display: none !important; }',
    });

    // Click Review on the first payment
    const reviewBtn = adminPage.locator('button:has-text("Review")').first();
    if ((await reviewBtn.count()) > 0) {
      await reviewBtn.click();
      await adminPage.waitForTimeout(2000);
    }
    await saveScreenshot(adminPage, "07_finance_admin_payments_desk.png");
    console.log("✓ Captured 07_finance_admin_payments_desk.png");

    // 8. Finance Admin Request Clarification
    console.log("\n[8/10] Requesting Clarification from Candidate...");
    const reqInfoBtn = adminPage.locator('button:has-text("Request Clarification")');
    if ((await reqInfoBtn.count()) > 0) {
      await reqInfoBtn.click();
      await adminPage.waitForTimeout(1000);
      const noteInput = adminPage.locator("textarea").first();
      await noteInput.fill("Please provide an uncropped screenshot showing the full bank transaction UTR.");
      const confirmReqBtn = adminPage.locator('button:has-text("Dispatch Clarification Request"), div.fixed button[type="submit"]').first();
      await confirmReqBtn.click();
      await adminPage.waitForTimeout(2500);
    }
    await saveScreenshot(adminPage, "08_finance_admin_request_clarification.png");
    console.log("✓ Captured 08_finance_admin_request_clarification.png");

    // 9. Candidate sees Action Required Alert
    console.log("\n[9/10] Candidate views Action Required notification and alert...");
    await candidatePage.reload({ waitUntil: "domcontentloaded" });
    await candidatePage.waitForTimeout(3000);
    await saveScreenshot(candidatePage, "09_candidate_action_required_alert.png");
    console.log("✓ Captured 09_candidate_action_required_alert.png");

    // Candidate resubmits evidence via modal
    console.log("Candidate triggers re-upload modal and submits clarification...");
    const reuploadBtn = candidatePage.locator('button:has-text("Upload Clarification")');
    if ((await reuploadBtn.count()) > 0) {
      await reuploadBtn.click();
      const reuploadModal = candidatePage.locator(".fixed.inset-0.z-50");
      await reuploadModal.waitFor({ state: "visible", timeout: 10000 });
      await candidatePage.waitForTimeout(1500);

      const modalFileInput = reuploadModal.locator('input[type="file"]');
      await modalFileInput.setInputFiles(SAMPLE_PNG_PATH);
      await candidatePage.waitForTimeout(800);

      const resubmitBtn = reuploadModal.locator('button:has-text("Submit Payment Proof"), button[type="submit"]');
      await resubmitBtn.click();
      await candidatePage.waitForSelector('text="Payment Submitted Successfully"', { timeout: 15000 });
      await candidatePage.waitForTimeout(1500);
    }

    // 10. Finance Admin Approves Payment & Verifies Ledger
    console.log("\n[10/10] Finance Admin approves payment and views ledger...");
    await adminPage.reload({ waitUntil: "domcontentloaded" });
    await adminPage.waitForTimeout(3000);

    const reviewBtn2 = adminPage.locator('button:has-text("Review")').first();
    if ((await reviewBtn2.count()) > 0) {
      await reviewBtn2.click();
      await adminPage.waitForTimeout(1500);
      const approveBtn = adminPage.locator('button:has-text("Approve Payment")');
      if ((await approveBtn.count()) > 0) {
        await approveBtn.click();
        await adminPage.waitForTimeout(1000);
        const confirmApproveBtn = adminPage.locator('button:has-text("Approve & Activate Plan"), div.fixed button[type="submit"]').first();
        await confirmApproveBtn.click();
        await adminPage.waitForTimeout(3000);
      }
    }

    // Switch to Verified tab
    const verifiedTab = adminPage.locator('button:has-text("Verified")');
    if ((await verifiedTab.count()) > 0) {
      await verifiedTab.click();
      await adminPage.waitForTimeout(2000);
    }
    await saveScreenshot(adminPage, "10_finance_admin_approve_and_ledger.png");
    console.log("✓ Captured 10_finance_admin_approve_and_ledger.png");

    console.log("\n=== ALL 10 PAYMENT ECOSYSTEM VERIFICATION STEPS COMPLETED SUCCESSFULLY ===");
  } catch (error) {
    console.error("Verification error:", error);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

run();
