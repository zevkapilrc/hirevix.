import { create } from "zustand";
import { auth } from "@/src/lib/firebase";
import {
  AppNotification,
  NotificationPreferences,
  PushSubscriptionRecord,
} from "@/src/types/notifications";

async function getNotifAuthHeaders(): Promise<Record<string, string> | null> {
  if (typeof window === "undefined") return null;
  try {
    if (auth) {
      if (typeof (auth as any).authStateReady === "function") {
        await (auth as any).authStateReady();
      }
      if (auth.currentUser) {
        const token = await auth.currentUser.getIdToken();
        if (token) {
          return {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          };
        }
      }
    }
  } catch {
    // ignore
  }
  return null;
}
import {
  getNotificationPermission,
  isPushSupported,
  subscribeUserToPush,
  unsubscribeUserFromPush,
} from "@/src/lib/notifications/pushManager";

interface NotificationStoreState {
  notifications: AppNotification[];
  unreadCount: number;
  preferences: NotificationPreferences | null;
  registeredDevices: PushSubscriptionRecord[];
  permissionState: "granted" | "denied" | "default" | "unsupported";
  showPermissionPrompt: boolean;
  promptDismissed: boolean;
  loading: boolean;
  error: string | null;

  fetchNotifications: (userId?: string) => Promise<void>;
  markAsRead: (notificationId: string, userId?: string) => Promise<void>;
  markAllAsRead: (userId?: string) => Promise<void>;
  deleteNotification: (notificationId: string, userId?: string) => Promise<void>;
  fetchPreferences: (userId?: string) => Promise<void>;
  updatePreferences: (userId: string, updates: Partial<NotificationPreferences>) => Promise<void>;
  fetchRegisteredDevices: (userId?: string) => Promise<void>;
  enablePushNotifications: (userId?: string) => Promise<{ success: boolean; error?: string }>;
  disablePushNotifications: (userId?: string) => Promise<void>;
  revokeDevice: (endpoint: string, userId?: string) => Promise<void>;
  checkPermissionAndPrompt: (userId?: string) => void;
  dismissPermissionPrompt: () => void;
  addNotificationLocally: (notification: AppNotification) => void;
  clearNotifications: () => void;
}

export const useNotificationStore = create<NotificationStoreState>((set, get) => ({
  notifications: [],
  unreadCount: 0,
  preferences: null,
  registeredDevices: [],
  permissionState: typeof window !== "undefined" ? getNotificationPermission() : "default",
  showPermissionPrompt: false,
  promptDismissed: false,
  loading: false,
  error: null,

  clearNotifications: () =>
    set({
      notifications: [],
      unreadCount: 0,
      preferences: null,
      registeredDevices: [],
    }),

  fetchNotifications: async () => {
    const headers = await getNotifAuthHeaders();
    if (!headers) {
      set({ notifications: [], unreadCount: 0, loading: false, error: null });
      return;
    }
    try {
      set({ loading: true, error: null });
      const res = await fetch("/api/notifications", { headers });
      if (res.status === 401) {
        set({ notifications: [], unreadCount: 0, error: "Please sign in to view notifications." });
        return;
      }
      if (res.ok) {
        const data = await res.json();
        set({
          notifications: data.notifications || [],
          unreadCount: data.unreadCount || 0,
          error: null,
        });
      } else {
        set({ error: `Failed to load notifications (${res.status})` });
      }
    } catch (err) {
      console.error("[Hirevix. Store] Failed to fetch notifications:", err);
      set({ error: "Could not reach notifications service." });
    } finally {
      set({ loading: false });
    }
  },

  markAsRead: async (notificationId: string, userId = "default_user") => {
    // Optimistic update
    set((state) => {
      const updated = state.notifications.map((n) =>
        n.id === notificationId ? { ...n, isRead: true } : n
      );
      const unread = updated.filter((n) => !n.isRead).length;
      return { notifications: updated, unreadCount: unread };
    });

    try {
      const headers = await getNotifAuthHeaders();
      if (!headers) return;
      await fetch("/api/notifications", {
        method: "PATCH",
        headers,
        body: JSON.stringify({ notificationId }),
      });
    } catch (err) {
      console.error("[Hirevix. Store] Failed to mark as read:", err);
    }
  },

  markAllAsRead: async () => {
    // Optimistic update
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
    }));

    try {
      const headers = await getNotifAuthHeaders();
      if (!headers) return;
      await fetch("/api/notifications", {
        method: "PATCH",
        headers,
        body: JSON.stringify({ markAll: true }),
      });
    } catch (err) {
      console.error("[Hirevix. Store] Failed to mark all as read:", err);
    }
  },

  deleteNotification: async (notificationId: string) => {
    set((state) => {
      const updated = state.notifications.filter((n) => n.id !== notificationId);
      const unread = updated.filter((n) => !n.isRead).length;
      return { notifications: updated, unreadCount: unread };
    });

    try {
      const headers = await getNotifAuthHeaders();
      if (!headers) return;
      await fetch(`/api/notifications?notificationId=${encodeURIComponent(notificationId)}`, {
        method: "DELETE",
        headers,
      });
    } catch (err) {
      console.error("[Hirevix. Store] Failed to delete notification:", err);
    }
  },

  fetchPreferences: async () => {
    try {
      const headers = await getNotifAuthHeaders();
      if (!headers) return;
      const res = await fetch("/api/notifications/preferences", { headers });
      if (res.ok) {
        const data = await res.json();
        set({ preferences: data.preferences });
      }
    } catch (err) {
      console.error("[Hirevix. Store] Failed to fetch preferences:", err);
    }
  },

  updatePreferences: async (_userId = "", updates: Partial<NotificationPreferences>) => {
    set((state) => ({
      preferences: state.preferences ? { ...state.preferences, ...updates } : null,
    }));

    try {
      const headers = await getNotifAuthHeaders();
      if (!headers) return;
      const res = await fetch("/api/notifications/preferences", {
        method: "PUT",
        headers,
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        const data = await res.json();
        set({ preferences: data.preferences || data });
      }
    } catch (err) {
      console.error("[Hirevix. Store] Failed to update preferences:", err);
    }
  },

  fetchRegisteredDevices: async () => {
    try {
      const headers = await getNotifAuthHeaders();
      if (!headers) return;
      const res = await fetch("/api/notifications/subscriptions", { headers });
      if (res.ok) {
        const data = await res.json();
        set({ registeredDevices: data.devices || data.subscriptions || [] });
      }
    } catch (err) {
      console.error("[Hirevix. Store] Failed to fetch devices:", err);
    }
  },

  enablePushNotifications: async (userId = "default_user") => {
    const res = await subscribeUserToPush(userId);
    const perm = getNotificationPermission();
    set({ permissionState: perm, showPermissionPrompt: false });

    if (res.success) {
      await get().updatePreferences(userId, { pushEnabled: true });
      await get().fetchRegisteredDevices(userId);
      return { success: true };
    }
    return { success: false, error: res.error };
  },

  disablePushNotifications: async (userId = "default_user") => {
    await unsubscribeUserFromPush(userId);
    await get().updatePreferences(userId, { pushEnabled: false });
    await get().fetchRegisteredDevices(userId);
  },

  revokeDevice: async (endpoint: string, userId = "default_user") => {
    set((state) => ({
      registeredDevices: state.registeredDevices.filter((d) => d.endpoint !== endpoint),
    }));

    try {
      await fetch("/api/notifications/subscriptions", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint }),
      });
      await get().fetchRegisteredDevices(userId);
    } catch (err) {
      console.error("[Hirevix. Store] Failed to revoke device:", err);
    }
  },

  checkPermissionAndPrompt: (userId = "default_user") => {
    if (!isPushSupported()) return;
    const perm = getNotificationPermission();
    set({ permissionState: perm });

    const dismissed = typeof window !== "undefined" && localStorage.getItem("hirevix_notif_prompt_dismissed");
    if (perm === "default" && !dismissed) {
      set({ showPermissionPrompt: true });
    }
  },

  dismissPermissionPrompt: () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_notif_prompt_dismissed", "true");
    }
    set({ showPermissionPrompt: false, promptDismissed: true });
  },

  addNotificationLocally: (notification: AppNotification) => {
    set((state) => ({
      notifications: [notification, ...state.notifications],
      unreadCount: state.unreadCount + 1,
    }));
  },
}));
