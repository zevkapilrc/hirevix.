import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_ROOT = path.resolve(__dirname, "..");

function loadTsModule(relPath, extraMocks = {}) {
  const absPath = path.join(FRONTEND_ROOT, relPath);
  const source = fs.readFileSync(absPath, "utf-8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });

  const mod = { exports: {} };
  const customRequire = (spec) => {
    if (spec === "./cookieRegistry") {
      return extraMocks["./cookieRegistry"];
    }
    return require(spec);
  };
  const wrapper = new Function("exports", "require", "module", outputText);
  wrapper(mod.exports, customRequire, mod);
  return mod.exports;
}

const registry = loadTsModule("src/lib/privacy/cookieRegistry.ts");
const consentLib = loadTsModule("src/lib/privacy/cookieConsent.ts", {
  "./cookieRegistry": registry,
});

test("Strict necessary invariant & schema validation enforce compliance", () => {
  const normalized = consentLib.normalizeCategories({
    necessary: false,
    functional: true,
    analytics: false,
    performance: true,
    marketing: false,
  });

  assert.equal(normalized.necessary, true);
  assert.equal(normalized.functional, true);
  assert.equal(normalized.analytics, false);
  assert.equal(normalized.performance, true);
  assert.equal(normalized.marketing, false);

  const now = Date.now();
  const record = consentLib.buildClientConsentRecord({
    categories: normalized,
    status: "custom",
    policyVersion: "2026.11.1",
    nowMs: now,
  });

  assert.ok(record.cid.startsWith("hvc_"));
  assert.equal(consentLib.isValidConsentRecord(record, now), true);

  // Corrupted consent rejected
  const corrupted = consentLib.parseRawConsentValue("{bad-json", now);
  assert.equal(corrupted.record, null);
  assert.equal(corrupted.corrupted, true);

  // Expired consent rejected
  const expiredRecord = { ...record, exp: now - 1000 };
  const parsedExpired = consentLib.parseRawConsentValue(
    JSON.stringify(expiredRecord),
    now
  );
  assert.equal(parsedExpired.record, null);
  assert.equal(parsedExpired.expired, true);
});

test("Policy version change invalidates stale optional consent safely", () => {
  const now = Date.now();
  const oldConsent = consentLib.buildClientConsentRecord({
    categories: consentLib.ACCEPTED_ALL_CATEGORIES,
    status: "accepted_all",
    policyVersion: "2025.01.0",
    nowMs: now,
  });

  const evalResult = consentLib.evaluateConsentStatus(oldConsent, "2026.11.1");
  assert.equal(evalResult.isValid, false);
  assert.equal(evalResult.needsRenewal, true);
  assert.equal(evalResult.reason, "policy_changed");
  // Privacy-by-default resets effective optional categories until user re-consents
  assert.deepEqual(evalResult.effectiveCategories, consentLib.REJECTED_CATEGORIES);
});

test("Consent storage keys survive sessionCleanup logout purge & banner copy matches spec", () => {
  const sessionCleanup = fs.readFileSync(
    path.join(FRONTEND_ROOT, "src/lib/auth/sessionCleanup.ts"),
    "utf-8"
  );
  assert.ok(
    sessionCleanup.includes('k !== "hirevix_consent_preferences_v1"'),
    "Logout purge must preserve hirevix_consent_preferences_v1"
  );
  assert.ok(!registry.CONSENT_STORAGE_KEY.startsWith("hv_"));
  assert.ok(!registry.CONSENT_COOKIE_NAME.startsWith("hirevix_analysis_"));

  const bannerSrc = fs.readFileSync(
    path.join(FRONTEND_ROOT, "src/components/privacy/CookieConsentBanner.tsx"),
    "utf-8"
  );
  assert.ok(bannerSrc.includes("Your Privacy Matters"));
  assert.ok(
    bannerSrc.includes(
      "HYREVIX uses cookies to keep your experience secure, improve platform performance, and understand how our services are used. You can customize your preferences at any time."
    )
  );
  assert.ok(bannerSrc.includes("Accept All"));
  assert.ok(bannerSrc.includes("Reject Optional"));
  assert.ok(bannerSrc.includes("Customize Preferences"));
  assert.ok(!bannerSrc.includes("backdrop-blur"), "Banner must not use glassmorphism");

  const footerSrc = fs.readFileSync(
    path.join(FRONTEND_ROOT, "src/components/layout/HirevixFooter.tsx"),
    "utf-8"
  );
  assert.ok(footerSrc.includes('href="/cookies"'));
  assert.ok(footerSrc.includes('href="/privacy"'));
  assert.ok(footerSrc.includes("Manage Cookie Preferences"));
});
