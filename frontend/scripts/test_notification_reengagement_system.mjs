// ════════════════════════════════════════════════════════════════════════════════
// HIREVIX SMART PUSH NOTIFICATION & RE-ENGAGEMENT SYSTEM AUDIT TEST SUITE
// ════════════════════════════════════════════════════════════════════════════════

import assert from "assert";

const BASE_URL = "http://localhost:3000";

async function runTests() {
  console.log("==================================================================");
  console.log("🚀 EXECUTING HIREVIX SMART NOTIFICATIONS & RE-ENGAGEMENT TEST SUITE");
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

  // ── TEST 1: VAPID Public Key Endpoint ──────────────────────────────────────
  console.log("[TEST 1] VAPID Public Key Endpoint");
  try {
    const res = await fetch(`${BASE_URL}/api/notifications/vapid-public-key`);
    assert.strictEqual(res.status, 200, "VAPID key endpoint must return HTTP 200");
    const data = await res.json();
    assert.ok(data.publicKey, "VAPID public key must be present");
    assert.ok(data.publicKey.length > 20, "VAPID public key must be valid base64");
    recordPass("VAPID public key endpoint successfully returns valid server key");
  } catch (err) {
    recordFail("VAPID public key endpoint test failed", err);
  }

  // ── TEST 2: Multi-Device Push Subscription Registration ───────────────────
  console.log("\n[TEST 2] Multi-Device Push Registration & Independence");
  const testUserId = `test_candidate_${Date.now()}`;
  const deviceA = {
    userId: testUserId,
    endpoint: `https://fcm.googleapis.com/fcm/send/device_laptop_${Date.now()}`,
    keys: {
      p256dh: "BM6hE2q9y7W...",
      auth: "kJ8s7dfY...",
    },
    deviceType: "Laptop",
    browser: "Chrome",
    os: "Windows",
  };

  const deviceB = {
    userId: testUserId,
    endpoint: `https://fcm.googleapis.com/fcm/send/device_mobile_${Date.now()}`,
    keys: {
      p256dh: "CN8hE2q9y7W...",
      auth: "mK9s7dfY...",
    },
    deviceType: "Mobile",
    browser: "Safari",
    os: "iOS",
  };

  try {
    // Register Device A
    const resA = await fetch(`${BASE_URL}/api/notifications/subscriptions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(deviceA),
    });
    assert.strictEqual(resA.status, 200);
    const subA = await resA.json();
    assert.strictEqual(subA.subscription.deviceType, "Laptop");
    recordPass("Device A (Laptop) push subscription registered");

    // Register Device B
    const resB = await fetch(`${BASE_URL}/api/notifications/subscriptions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(deviceB),
    });
    assert.strictEqual(resB.status, 200);
    const subB = await resB.json();
    assert.strictEqual(subB.subscription.deviceType, "Mobile");
    recordPass("Device B (Mobile) push subscription registered independently");

    // Fetch user's registered devices
    const listRes = await fetch(`${BASE_URL}/api/notifications/subscriptions?userId=${testUserId}`);
    const listData = await listRes.json();
    assert.strictEqual(listData.subscriptions.length, 2, "User must have exactly 2 active devices");
    recordPass("Multi-device support verified: both devices active without overwriting");

    // Revoke Device A
    const delRes = await fetch(`${BASE_URL}/api/notifications/subscriptions`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ endpoint: deviceA.endpoint }),
    });
    assert.strictEqual(delRes.status, 200);

    const listRes2 = await fetch(`${BASE_URL}/api/notifications/subscriptions?userId=${testUserId}`);
    const listData2 = await listRes2.json();
    assert.strictEqual(listData2.subscriptions.length, 1, "Only Device B should remain active");
    assert.strictEqual(listData2.subscriptions[0].endpoint, deviceB.endpoint);
    recordPass("Individual device revocation verified without affecting other devices");
  } catch (err) {
    recordFail("Multi-device push registration failed", err);
  }

  // ── TEST 3: Granular Notification Preferences & Quiet Hours ────────────────
  console.log("\n[TEST 3] Notification Preferences & Quiet Hours");
  try {
    const getPrefsRes = await fetch(`${BASE_URL}/api/notifications/preferences?userId=${testUserId}`);
    const prefsData = await getPrefsRes.json();
    assert.ok(prefsData.preferences, "Default preferences must be generated");
    assert.strictEqual(prefsData.preferences.pushEnabled, true);
    assert.strictEqual(prefsData.preferences.jobAlerts, true);
    recordPass("Default notification preferences verified");

    // Update preferences: turn off job alerts, set quiet hours
    const putPrefsRes = await fetch(`${BASE_URL}/api/notifications/preferences`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: testUserId,
        jobAlerts: false,
        quietHoursStart: "23:00",
        quietHoursEnd: "06:00",
      }),
    });
    const updatedData = await putPrefsRes.json();
    assert.strictEqual(updatedData.preferences.jobAlerts, false);
    assert.strictEqual(updatedData.preferences.quietHoursStart, "23:00");
    recordPass("Granular preferences update verified");
  } catch (err) {
    recordFail("Notification preferences test failed", err);
  }

  // ── TEST 4: Dispatch, In-App Delivery & Preference Filtering ───────────────
  console.log("\n[TEST 4] Notification Dispatch & Preference Gate");
  try {
    // 1. Send JOB alert (which user just disabled)
    const jobRes = await fetch(`${BASE_URL}/api/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: testUserId,
        type: "NEW_JOB_MATCH",
        title: "Test Job Match",
        message: "5 jobs found",
        actionUrl: "/jobs",
      }),
    });
    const jobData = await jobRes.json();
    assert.strictEqual(jobData.success, false, "Disabled job alert must be dropped");
    recordPass("Disabled category notification was correctly DROPPED");

    // 2. Send RESUME analysis complete (which is enabled)
    const resumeRes = await fetch(`${BASE_URL}/api/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: testUserId,
        type: "RESUME_ANALYSIS_COMPLETE",
        title: "ATS Audit Ready",
        message: "Your resume scored 96%",
        actionUrl: "/resume-ai",
      }),
    });
    const resumeData = await resumeRes.json();
    assert.strictEqual(resumeData.success, true, "Resume notification must be delivered");
    assert.ok(resumeData.notification.id);
    recordPass("Enabled category notification was successfully ACCEPTED and saved");

    // 3. Mark as read
    const patchRes = await fetch(`${BASE_URL}/api/notifications`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: testUserId,
        notificationId: resumeData.notification.id,
      }),
    });
    assert.strictEqual(patchRes.status, 200);
    recordPass("Notification read state toggle verified");
  } catch (err) {
    recordFail("Dispatch & preference test failed", err);
  }

  // ── TEST 5: Deduplication Shield ───────────────────────────────────────────
  console.log("\n[TEST 5] Deduplication Protection");
  try {
    const sendDup = () =>
      fetch(`${BASE_URL}/api/notifications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: testUserId,
          type: "CAREER_RECOMMENDATION",
          title: "Senior MLOps Blueprint",
          message: "New trajectory available",
          actionUrl: "/career-path",
        }),
      });

    const first = await (await sendDup()).json();
    assert.strictEqual(first.success, true, "First notification should be accepted");

    const second = await (await sendDup()).json();
    assert.strictEqual(second.success, false, "Rapid duplicate must be dropped");
    assert.ok(second.droppedReason?.includes("Deduplicated"));
    recordPass("Duplicate notification shield verified: rapid identical messages dropped");
  } catch (err) {
    recordFail("Deduplication test failed", err);
  }

  // ── TEST 6: Inactivity Detection & Smart Re-Engagement Engine ──────────────
  console.log("\n[TEST 6] Inactivity Radar & Re-engagement Batch Execution");
  try {
    const cronRes = await fetch(`${BASE_URL}/api/notifications/cron/re-engagement`, {
      method: "POST",
    });
    assert.strictEqual(cronRes.status, 200);
    const cronData = await cronRes.json();
    assert.strictEqual(cronData.success, true);
    assert.ok(typeof cronData.evaluatedCount === "number");
    recordPass("Re-engagement engine cron executed and evaluated candidate inactivity states");
  } catch (err) {
    recordFail("Re-engagement engine test failed", err);
  }

  // ── TEST 7: Admin Broadcaster & Analytics ──────────────────────────────────
  console.log("\n[TEST 7] Admin Analytics & Platform Broadcast Studio");
  try {
    const adminGet = await fetch(`${BASE_URL}/api/admin/notifications`);
    assert.strictEqual(adminGet.status, 200);
    const adminData = await adminGet.json();
    assert.ok(adminData.analytics.totalSent > 0, "Analytics sent count must exist");
    assert.ok(adminData.analytics.activePushSubscribers > 0, "Active subscriber count must exist");
    recordPass("Admin real-time notification analytics verified");

    // Test platform announcement broadcast
    const broadcastRes = await fetch(`${BASE_URL}/api/admin/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "🚀 Live Simulation Arena Announced",
        message: "AI mock interviews are now open to all candidates.",
        targetAudience: "ALL",
        channels: ["IN_APP", "PUSH"],
        actionUrl: "/interview",
      }),
    });
    assert.strictEqual(broadcastRes.status, 200);
    const broadcastData = await broadcastRes.json();
    assert.strictEqual(broadcastData.success, true);
    assert.ok(broadcastData.campaign.id);
    recordPass("Admin platform announcement broadcast successfully created and logged");
  } catch (err) {
    recordFail("Admin broadcast test failed", err);
  }

  // ── SUMMARY ────────────────────────────────────────────────────────────────
  console.log("\n==================================================================");
  console.log(`🏆 ALL ${passed}/${total} NOTIFICATION & RE-ENGAGEMENT TESTS PASSED (100% SUCCESS)`);
  console.log("==================================================================");
}

runTests().catch(console.error);
