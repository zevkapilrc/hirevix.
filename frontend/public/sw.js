// ════════════════════════════════════════════════════════════════════════════════
// HIREVIX CAREER OS — PRODUCTION SERVICE WORKER & WEB PUSH RECEIVER
// ════════════════════════════════════════════════════════════════════════════════

const SW_VERSION = "hirevix-sw-v1.0.0";

self.addEventListener("install", (event) => {
  // Activate worker immediately without waiting
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// ── 1. PUSH EVENT LISTENER ──────────────────────────────────────────────────
self.addEventListener("push", (event) => {
  if (!event.data) {
    console.warn("[Hirevix SW] Push received without payload.");
    return;
  }

  let payload = {};
  try {
    payload = event.data.json();
  } catch (err) {
    try {
      payload = {
        title: "Hirevix Notification",
        body: event.data.text(),
        data: { actionUrl: "/dashboard" },
      };
    } catch {
      payload = { title: "Hirevix Notification", body: "New career intelligence ready." };
    }
  }

  const title = payload.title || "Hirevix Career Intelligence";
  const body = payload.body || payload.message || "New career opportunity matches your verified profile.";
  const actionUrl = payload.actionUrl || payload.data?.actionUrl || "/dashboard";
  const notificationId = payload.id || payload.notificationId || payload.data?.id || `push_${Date.now()}`;
  const icon = payload.icon || "/icons/icon-192x192.png";
  const badge = payload.badge || "/icons/badge-72x72.png";
  const tag = payload.tag || payload.data?.type || "hirevix-general";

  const options = {
    body,
    icon,
    badge,
    tag,
    data: {
      actionUrl,
      notificationId,
      timestamp: Date.now(),
      type: payload.type || "GENERAL",
    },
    vibrate: [100, 50, 100],
    requireInteraction: payload.priority === "HIGH" || payload.priority === "CRITICAL",
    actions: [
      {
        action: "view",
        title: payload.ctaLabel || "View Now →",
      },
      {
        action: "dismiss",
        title: "Dismiss",
      },
    ],
  };

  event.waitUntil(
    Promise.all([
      self.registration.showNotification(title, options),
      // Track delivery
      fetch("/api/notifications/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notificationId,
          event: "DELIVERED",
          timestamp: new Date().toISOString(),
        }),
      }).catch(() => {}),
    ])
  );
});

// ── 2. NOTIFICATION CLICK LISTENER ──────────────────────────────────────────
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  if (event.action === "dismiss") {
    // Dismiss action
    return;
  }

  const notificationData = event.notification.data || {};
  const rawActionUrl = notificationData.actionUrl || "/dashboard";
  const notificationId = notificationData.notificationId;

  // Append source tracking if not present
  const targetUrl = rawActionUrl.includes("?")
    ? `${rawActionUrl}&source=push_notification`
    : `${rawActionUrl}?source=push_notification`;

  const urlToOpen = new URL(targetUrl, self.location.origin).href;

  const promiseChain = self.clients
    .matchAll({ type: "window", includeUncontrolled: true })
    .then((windowClients) => {
      // Track notification click event in background
      if (notificationId) {
        fetch("/api/notifications/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            notificationId,
            event: "CLICKED",
            actionUrl: targetUrl,
            timestamp: new Date().toISOString(),
          }),
        }).catch(() => {});
      }

      // Check if there is already a window open with Hirevix
      for (const client of windowClients) {
        if (client.url.startsWith(self.location.origin) && "focus" in client) {
          client.navigate(urlToOpen);
          return client.focus();
        }
      }

      // If no window is open, open a new browser tab/window
      if (self.clients.openWindow) {
        return self.clients.openWindow(urlToOpen);
      }
    });

  event.waitUntil(promiseChain);
});

// ── 3. NOTIFICATION CLOSE / DISMISS LISTENER ────────────────────────────────
self.addEventListener("notificationclose", (event) => {
  const notificationData = event.notification.data || {};
  const notificationId = notificationData.notificationId;

  if (notificationId) {
    event.waitUntil(
      fetch("/api/notifications/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notificationId,
          event: "CLOSED",
          timestamp: new Date().toISOString(),
        }),
      }).catch(() => {})
    );
  }
});
