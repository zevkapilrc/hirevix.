import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const REPO_ARTIFACT_DIR = "c:/Users/zevka/OneDrive/Desktop/CareerIQ-v3/artifacts/admin_rbac_verification";
const BRAIN_ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/admin_rbac_verification";

for (const dir of [REPO_ARTIFACT_DIR, BRAIN_ARTIFACT_DIR]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function performApiLogin(email, password) {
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
  fs.copyFileSync(repoPath, brainPath);
  console.log(`Saved screenshot: ${filename} to both repo and brain directories.`);
}

async function run() {
  console.log("=== Starting Visual E2E Verification for Admin RBAC ===");
  const browser = await chromium.launch({ headless: true, channel: "msedge" });

  try {
    // -----------------------------------------------------------------
    // 1. SUPER ADMIN FLOW
    // -----------------------------------------------------------------
    console.log("\nLogging in as SUPER_ADMIN (admin@hirevix.com)...");
    const superAdminAuth = await performApiLogin("admin@hirevix.com", "HirevixAdmin@2026!");
    console.log("SUPER_ADMIN authenticated. Role:", superAdminAuth.role);

    const superContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });

    // Add cookie
    await superContext.addCookies([
      {
        name: "hv_admin_jwt",
        value: superAdminAuth.access_token,
        domain: "localhost",
        path: "/",
      },
    ]);

    // Add sessionStorage init script
    await superContext.addInitScript((auth) => {
      sessionStorage.setItem("hv_admin_jwt", auth.access_token);
      sessionStorage.setItem("hv_admin_refresh", auth.refresh_token);
      sessionStorage.setItem("hv_admin_user", JSON.stringify(auth.admin));
      sessionStorage.setItem("hv_admin_last_activity", Date.now().toString());
    }, superAdminAuth);

    const superPage = await superContext.newPage();

    // 1.1 Super Admin Overview
    console.log("Navigating to /admin/overview...");
    await superPage.goto("http://localhost:3000/admin/overview", { waitUntil: "domcontentloaded" });
    await superPage.waitForTimeout(4000);
    await saveScreenshot(superPage, "01-super-admin-overview-1440px.png");

    // 1.2 Super Admin Admins Governance
    console.log("Navigating to /admin/admins...");
    await superPage.goto("http://localhost:3000/admin/admins", { waitUntil: "domcontentloaded" });
    await superPage.waitForTimeout(4000);
    await saveScreenshot(superPage, "02-super-admin-admins-management-1440px.png");

    await superContext.close();

    // -----------------------------------------------------------------
    // 2. FINANCE ADMIN FLOW
    // -----------------------------------------------------------------
    console.log("\nLogging in as FINANCE_ADMIN (finance@hirevix.com)...");
    const financeAdminAuth = await performApiLogin("finance@hirevix.com", "HirevixFinance@2026!");
    console.log("FINANCE_ADMIN authenticated. Role:", financeAdminAuth.role);

    const finContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });

    await finContext.addCookies([
      {
        name: "hv_admin_jwt",
        value: financeAdminAuth.access_token,
        domain: "localhost",
        path: "/",
      },
    ]);

    await finContext.addInitScript((auth) => {
      sessionStorage.setItem("hv_admin_jwt", auth.access_token);
      sessionStorage.setItem("hv_admin_refresh", auth.refresh_token);
      sessionStorage.setItem("hv_admin_user", JSON.stringify(auth.admin));
      sessionStorage.setItem("hv_admin_last_activity", Date.now().toString());
    }, financeAdminAuth);

    const finPage = await finContext.newPage();

    // 2.1 Finance Overview
    console.log("Navigating to /admin/finance/overview...");
    await finPage.goto("http://localhost:3000/admin/finance/overview", { waitUntil: "domcontentloaded" });
    await finPage.waitForTimeout(4000);
    await saveScreenshot(finPage, "03-finance-admin-overview-1440px.png");

    // 2.2 Finance Payments Ledger
    console.log("Navigating to /admin/finance/payments...");
    await finPage.goto("http://localhost:3000/admin/finance/payments", { waitUntil: "domcontentloaded" });
    await finPage.waitForTimeout(4000);
    await saveScreenshot(finPage, "04-finance-admin-payments-ledger-1440px.png");

    // 2.3 Finance Reconciliation
    console.log("Navigating to /admin/finance/reconciliation...");
    await finPage.goto("http://localhost:3000/admin/finance/reconciliation", { waitUntil: "domcontentloaded" });
    await finPage.waitForTimeout(4000);
    await saveScreenshot(finPage, "05-finance-admin-reconciliation-1440px.png");

    // 2.4 Access Restricted on Forbidden User Management
    console.log("Navigating to forbidden route /admin/users as FINANCE_ADMIN...");
    await finPage.goto("http://localhost:3000/admin/users", { waitUntil: "domcontentloaded" });
    await finPage.waitForTimeout(4000);
    await saveScreenshot(finPage, "06-finance-admin-access-restricted-users-1440px.png");

    await finContext.close();

    // -----------------------------------------------------------------
    // 3. FINANCE ADMIN MOBILE VIEW
    // -----------------------------------------------------------------
    console.log("\nTesting mobile view for Finance Admin (390px)...");
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });

    await mobileContext.addCookies([
      {
        name: "hv_admin_jwt",
        value: financeAdminAuth.access_token,
        domain: "localhost",
        path: "/",
      },
    ]);

    await mobileContext.addInitScript((auth) => {
      sessionStorage.setItem("hv_admin_jwt", auth.access_token);
      sessionStorage.setItem("hv_admin_refresh", auth.refresh_token);
      sessionStorage.setItem("hv_admin_user", JSON.stringify(auth.admin));
      sessionStorage.setItem("hv_admin_last_activity", Date.now().toString());
    }, financeAdminAuth);

    const mobilePage = await mobileContext.newPage();
    console.log("Navigating to /admin/finance/overview on mobile...");
    await mobilePage.goto("http://localhost:3000/admin/finance/overview", { waitUntil: "domcontentloaded" });
    await mobilePage.waitForTimeout(4000);
    await saveScreenshot(mobilePage, "07-finance-admin-overview-mobile-390px.png");

    await mobileContext.close();

    console.log("\n=== All Visual E2E Verification Screenshots Successfully Captured! ===");
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
