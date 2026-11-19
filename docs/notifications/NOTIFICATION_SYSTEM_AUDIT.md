# HIREVIX — NOTIFICATION SYSTEM AUDIT & BASELINE INVENTORY
**Project:** Hirevix — AI Career Operating System  
**Audit Scope:** Complete Full-Stack Notification Infrastructure, Components, Services, & Delivery  
**Audit Date:** 2026-11-19  
**Status:** Comprehensive Baseline Audit Completed

---

## 1. EXECUTIVE SUMMARY

An exhaustive audit of the entire Hirevix repository was conducted to assess existing notification capabilities across the Next.js frontend, FastAPI backend, database models, Web Push infrastructure, and third-party delivery channels.

The repository contains valuable foundation pieces—including a production Service Worker (`frontend/public/sw.js`), VAPID Web Push client integrations, and Zustand state management (`useNotificationStore.ts`). However, critical architectural gaps exist:
1. **Frontend Disconnection**: The notification bell in `MarketingNavbar.tsx` dispatches a custom event (`hirevix-open-notifications`) that is unhandled by any listener, preventing the notification dropdown from opening on user click.
2. **Backend Decoupling**: The FastAPI backend (`backend/app/routes/notifications.py` and `backend/app/services/notifications.py`) consists of placeholder stubs. Notification persistence currently relies on Next.js local JSON files (`.data/notifications.json`) rather than the core SQLAlchemy database.
3. **Missing Lifecycle Tracking**: Notifications are not tracked across channel-specific states (`CREATED`, `QUEUED`, `PROCESSING`, `DELIVERED`, `READ`, `FAILED`, `DISMISSED`).
4. **Cross-Module Event Hooks**: Events in Career, Resume, Interview, Jobs, and Learning operate in isolation without triggering real domain notifications into the pipeline.

This audit details what exists, evaluates its viability, and provides the exact remediation blueprint for a unified, production-ready notification intelligence system.

---

## 2. COMPONENT & UI AUDIT

| Component | Path | Current State | Audit Findings & Required Action |
| :--- | :--- | :--- | :--- |
| **Notification Bell** | `frontend/src/navigation/components/MarketingNavbar.tsx` | Partial | Displays unread badge pill (`unreadCount > 0`). Clicking triggers an orphan custom event without opening UI. **Action**: Mount `NotificationDropdown` on desktop and mobile bottom drawer. |
| **Notification Dropdown** | `frontend/src/navigation/components/NotificationDropdown.tsx` | Orphaned | Well-structured popover with category filters, unread toggle, and deep-link cards. Unmounted. **Action**: Wire directly into `MarketingNavbar` bell anchor. |
| **Notification Center Drawer** | `frontend/src/components/notifications/NotificationCenterDrawer.tsx` | Orphaned | Slide-out mobile-adapted drawer with category filters. Unmounted. **Action**: Wire into mobile bell trigger and bottom nav "More" sheet. |
| **Notification Center Page** | `frontend/app/(app)/notifications/page.tsx` | Functional | Renders `NotificationsWorkspace.tsx` inside `HirevixAppShell`. Accessible via `/notifications`. |
| **Notifications Workspace** | `frontend/src/components/account/NotificationsWorkspace.tsx` | Functional | Full account management view with tabs (`All`, `Unread`), category filters, device management, and preference controls. |
| **Permission Modal** | `frontend/src/components/notifications/NotificationPermissionModal.tsx` | Orphaned | Contextual Web Push explanation modal. Unmounted. **Action**: Mount in `RootLayout` / `HirevixAppShell` triggered contextually upon milestone events. |
| **Mobile Bottom Nav More** | `frontend/src/components/layout/MobileBottomNav.tsx` | Functional | Features "Notifications" button with live unread counter navigating to `/notifications`. |

---

## 3. BACKEND SERVICES & API ENDPOINTS AUDIT

### 3.1 FastAPI Backend (`backend/app/routes/notifications.py`)
- **Current State**:
  ```python
  @router.websocket("/ws/notifications")
  async def notifications_ws(websocket: WebSocket): ...
  @router.get("/test")
  def notifications_test(): ...
  ```
- **Findings**: Only stubs exist. No REST CRUD endpoints exist for notifications, preferences, or push subscriptions in FastAPI.
- **Remediation**: Implement a full FastAPI notification router with REST endpoints:
  - `GET /api/v1/notifications` (List notifications with pagination, filters, and unread counts)
  - `PATCH /api/v1/notifications/{id}/read` (Mark single notification as read)
  - `POST /api/v1/notifications/mark-all-read` (Mark all as read)
  - `DELETE /api/v1/notifications/{id}` (Dismiss/delete notification)
  - `GET /api/v1/notifications/preferences` & `PUT /api/v1/notifications/preferences` (Persist user preferences)
  - `POST /api/v1/notifications/subscriptions` (Register Web Push device subscription)
  - `DELETE /api/v1/notifications/subscriptions` (Revoke device subscription)
  - `POST /api/v1/notifications/dispatch` (Internal service dispatcher for cross-module events)

### 3.2 Next.js API Route Handlers (`frontend/app/api/notifications/*`)
- **Current State**:
  - `frontend/app/api/notifications/route.ts` (GET, POST, PATCH, DELETE reading/writing `.data/notifications.json`)
  - `frontend/app/api/notifications/preferences/route.ts` (GET, PUT reading/writing `.data/notification_preferences.json`)
  - `frontend/app/api/notifications/subscriptions/route.ts` (GET, POST, DELETE reading/writing `.data/push_subscriptions.json`)
  - `frontend/app/api/notifications/vapid-public-key/route.ts` (Dispatches public VAPID key)
  - `frontend/app/api/notifications/track/route.ts` (Tracks DELIVERED, OPENED, CLICKED events)
- **Findings**: Functioning JSON-based bridge. Highly useful as an edge gateway and development fallback. Will be standardized to synchronize seamlessly with backend persistence.

---

## 4. DATABASE & DATA MODEL AUDIT

- **SQLAlchemy Models (`backend/app/models/`)**:
  - Currently, zero notification models are registered on `Base` in `backend/app/database.py`.
- **Identified Schema Requirements**:
  1. `Notification`: Core entity storing user ID, category, type, title, message, action URL, priority, and read/dismissed timestamps.
  2. `NotificationDelivery`: Tracks delivery lifecycle per channel (`IN_APP`, `PUSH`, `EMAIL`) with status (`CREATED`, `QUEUED`, `PROCESSING`, `DELIVERED`, `FAILED`).
  3. `NotificationPreference`: Stores user preferences for push, email, in-app, category opt-outs, quiet hours, and frequency.
  4. `PushSubscription`: Stores endpoint, auth keys (p256dh, auth), device type, browser, OS, and active state.

---

## 5. WEB PUSH & SERVICE WORKER INFRASTRUCTURE

### 5.1 Service Worker (`frontend/public/sw.js`)
- **Version**: `hirevix-sw-v1.0.0`
- **Capabilities**:
  - `push` event listener parsing JSON/text payload, setting custom title/body/icon/badge, and tracking delivery via `/api/notifications/track`.
  - `notificationclick` listener closing notification, handling "dismiss" vs "view" actions, and opening/focusing window clients.
- **Status**: **Fully Production-Grade**. Minor enhancement needed for PWA caching and dynamic origin handling.

### 5.2 VAPID Credentials (`frontend/src/lib/notifications/vapidKeys.ts`)
- **Public Key**: `BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8U`
- **Private Key**: `UUxIqRz36M8dD9qR_G8EFrQv_9kR45gLzO26k7mP1v4`
- **Subject**: `mailto:notifications@hirevix.ai`
- **Status**: Valid keypair. Backend and frontend will share this secure configuration via environment variables.

---

## 6. EMAIL INFRASTRUCTURE AUDIT

- **Existing Service**: `backend/app/services/otp_service.py` implements asynchronous SMTP sending via `aiosmtplib` with settings (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`).
- **Development Fallback**: When SMTP credentials are unconfigured in development, messages log cleanly to the console.
- **Action**: Build `backend/app/services/email_notification_service.py` to reuse this established SMTP infrastructure for transactional notification digests and critical security alerts.

---

## 7. PWA & DEVICE COMPATIBILITY AUDIT

- **Findings**: `frontend/public/` possesses high-resolution icons (`icon.svg`, `icon.png`, `apple-touch-icon.png`, `logo-192.png`, `logo-512.png`), but lacks `manifest.json`.
- **Action**: Create `frontend/public/manifest.json` with official branding, theme color (`#5B3FD9`), standalone display mode, and icon links to enable Home Screen installation on Android Chrome and iOS Safari.

---

## 8. CROSS-MODULE EVENT INTEGRATION AUDIT

Currently, domain events across Hirevix modules do not systematically emit notifications:
- **Career Intelligence**: Milestone completions in `CareerWorkspaceHub` update local state but do not generate notifications.
- **Resume Intelligence**: 28-point ATS report completion finishes without dispatching a notification.
- **Interview Intelligence**: Mock interview evaluation completion in `MockInterviewWorkspace` persists locally without notification alert.
- **Job Intelligence**: Application status transitions in `ApplicationTrackerWorkspace` do not notify candidates.
- **Learning Intelligence**: Course and module completions operate silently.

**Remediation Plan**: Introduce a lightweight, unified domain event dispatcher (`NotificationEventDispatcher`) that triggers real, verified notifications when candidates achieve milestones or advance their pipeline.
