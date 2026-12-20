import { PushSubscriptionRecord } from "@/src/types/notifications";

/**
 * Utility to convert VAPID public key from URL-safe base64 string to Uint8Array
 */
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/\-/g, "+").replace(/_/g, "/");

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

/**
 * Detect client OS, browser, and device form factor
 */
export function detectDeviceInfo(): {
  deviceType: "Desktop" | "Laptop" | "Mobile" | "Tablet" | "Unknown";
  browser: string;
  os: string;
} {
  if (typeof window === "undefined") {
    return { deviceType: "Desktop", browser: "Server", os: "Unknown" };
  }

  const ua = navigator.userAgent;
  let os = "Unknown OS";
  let browser = "Unknown Browser";
  let deviceType: "Desktop" | "Laptop" | "Mobile" | "Tablet" | "Unknown" = "Desktop";

  // OS Detection
  if (/Windows/i.test(ua)) os = "Windows";
  else if (/Macintosh|Mac OS X/i.test(ua)) os = "macOS";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  // Browser Detection
  if (/Edg/i.test(ua)) browser = "Edge";
  else if (/Chrome/i.test(ua) && !/Chromium|Edg/i.test(ua)) browser = "Chrome";
  else if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) browser = "Safari";
  else if (/Firefox/i.test(ua)) browser = "Firefox";
  else if (/Opera|OPR/i.test(ua)) browser = "Opera";

  // Device Form Factor
  if (/Mobi|Android.*Mobile|iPhone/i.test(ua)) {
    deviceType = "Mobile";
  } else if (/Tablet|iPad/i.test(ua) || (os === "Android" && !/Mobile/i.test(ua))) {
    deviceType = "Tablet";
  } else {
    // Screen size heuristic for Laptop vs Desktop
    deviceType = window.screen.width <= 1536 ? "Laptop" : "Desktop";
  }

  return { deviceType, browser, os };
}

/**
 * Check if Web Push & Service Workers are supported in the current browser
 */
export function isPushSupported(): boolean {
  if (typeof window === "undefined") return false;
  return (
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

/**
 * Get current browser notification permission state
 */
export function getNotificationPermission(): "granted" | "denied" | "default" | "unsupported" {
  if (!isPushSupported()) return "unsupported";
  return Notification.permission;
}

/**
 * Register Service Worker
 */
export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!isPushSupported()) return null;

  try {
    const registration = await navigator.serviceWorker.register("/sw.js", {
      scope: "/",
    });
    await navigator.serviceWorker.ready;
    return registration;
  } catch (error) {
    console.error("[Hirevix. Push] Service Worker registration failed:", error);
    return null;
  }
}

/**
 * Request notification permission and subscribe device to Web Push
 */
export async function subscribeUserToPush(userId: string): Promise<{
  success: boolean;
  subscription?: PushSubscriptionRecord;
  error?: string;
}> {
  if (!isPushSupported()) {
    return { success: false, error: "Web Push notifications are not supported by this browser." };
  }

  try {
    // 1. Request user permission
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      return {
        success: false,
        error: permission === "denied"
          ? "Notification permission was blocked in your browser settings."
          : "Notification permission was not granted.",
      };
    }

    // 2. Ensure Service Worker is registered and active
    const registration = await registerServiceWorker();
    if (!registration) {
      return { success: false, error: "Unable to activate background Service Worker." };
    }

    // 3. Fetch VAPID Public Key from backend
    const keyRes = await fetch("/api/notifications/vapid-public-key");
    if (!keyRes.ok) {
      throw new Error("Failed to retrieve public VAPID encryption key from server.");
    }
    const { publicKey } = await keyRes.json();
    if (!publicKey) {
      throw new Error("Invalid VAPID public key returned from server.");
    }

    const applicationServerKey = urlBase64ToUint8Array(publicKey);

    // 4. Subscribe via PushManager
    let pushSubscription = await registration.pushManager.getSubscription();
    if (!pushSubscription) {
      pushSubscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey,
      });
    }

    // Extract keys
    const p256dhKey = pushSubscription.getKey("p256dh");
    const authKey = pushSubscription.getKey("auth");

    const p256dh = p256dhKey
      ? btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(p256dhKey))))
      : "";
    const auth = authKey
      ? btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(authKey))))
      : "";

    const deviceInfo = detectDeviceInfo();

    // 5. Send subscription to Hirevix. backend
    const subRes = await fetch("/api/notifications/subscriptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        endpoint: pushSubscription.endpoint,
        keys: { p256dh, auth },
        deviceType: deviceInfo.deviceType,
        browser: deviceInfo.browser,
        os: deviceInfo.os,
      }),
    });

    if (!subRes.ok) {
      throw new Error("Failed to register push device with Hirevix. server.");
    }

    const savedData = await subRes.json();

    return {
      success: true,
      subscription: savedData.subscription,
    };
  } catch (error: any) {
    console.error("[Hirevix. Push] Push subscription error:", error);
    return {
      success: false,
      error: error?.message || "An unexpected error occurred during push registration.",
    };
  }
}

/**
 * Unsubscribe current browser from Web Push
 */
export async function unsubscribeUserFromPush(userId: string): Promise<boolean> {
  if (!isPushSupported()) return false;

  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();

    if (subscription) {
      const endpoint = subscription.endpoint;
      await subscription.unsubscribe();

      // Deactivate in backend
      await fetch("/api/notifications/subscriptions", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, endpoint }),
      }).catch(() => {});
    }

    return true;
  } catch (err) {
    console.error("[Hirevix. Push] Unsubscribe failed:", err);
    return false;
  }
}
