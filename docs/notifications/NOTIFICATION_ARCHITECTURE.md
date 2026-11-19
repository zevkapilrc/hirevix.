# HIREVIX NOTIFICATION INTELLIGENCE ARCHITECTURE
## End-to-End Multi-Channel Architecture & Real-Time Delivery Engine

**Project:** Hirevix AI Career Operating System  
**Module:** Notification Intelligence  
**Specification Version:** 1.0.0 (Production)  
**Security Level:** Enterprise Grade / Zero-PII Over Push  

---

## 1. Executive Architecture Summary

The Hirevix Notification Intelligence Hub connects all five core product pillars (Career Intelligence, Resume Forge, Interview Arena, Job Radar, and Adaptive Learning) with financial and administrative governance. It provides deterministic, real-time alerting across desktop browsers, mobile devices, Progressive Web App (PWA) standalone mode, and email.

```mermaid
flowchart TD
    subgraph Core_Product_Modules["Core Product Modules (Domain Events)"]
        Career["Career Intelligence<br/>(Milestone / Radar)"]
        Resume["Resume Forge<br/>(ATS Audit / Heatmap)"]
        Interview["Interview Arena<br/>(Evaluation / Audio)"]
        Jobs["Job Radar<br/>(Pipeline / Matches)"]
        Learning["Adaptive Learning<br/>(Skill Module Complete)"]
        Billing["Billing & Cashfree<br/>(Plan Upgrades / Receipts)"]
    end

    subgraph Ingestion_Routing["Ingestion & Routing Engine"]
        API["FastAPI / Next.js REST Dispatch<br/>/api/notifications"]
        Dedup["30-Min Deduplication Window"]
        QuietHours["Timezone-Aware Quiet Hours Filter<br/>(e.g., 22:00 - 07:00 IST)"]
        PrefFilter["User Preferences Matrix<br/>(Channel & Topic Enablement)"]
        PrivacyEngine["Payload Privacy Filter<br/>(Standard vs Masked Lock Screen)"]
    end

    subgraph Multi_Channel_Delivery["Multi-Channel Delivery Providers"]
        InAppStream["In-App Notification Center<br/>(State Store & WebSocket)"]
        WebPush["Web Push VAPID Provider<br/>(pywebpush & PushManager API)"]
        EmailGateway["SMTP / Transactional Gateway<br/>(HTML Template Engine)"]
    end

    subgraph Client_Surfaces["Client Surfaces & Presentation"]
        DesktopDropdown["Desktop Dropdown Popover<br/>(NotificationDropdown.tsx)"]
        MobileDrawer["Mobile Slide-In Drawer<br/>(NotificationCenterDrawer.tsx)"]
        DedicatedCenter["Full Center & Devices Hub<br/>(/notifications Workspace)"]
        ServiceWorker["Service Worker (sw.js)<br/>(Push, Actions, Click Tracking)"]
    end

    Core_Product_Modules --> API
    API --> Dedup
    Dedup --> QuietHours
    QuietHours --> PrefFilter
    PrefFilter --> PrivacyEngine
    PrivacyEngine --> InAppStream
    PrivacyEngine --> WebPush
    PrivacyEngine --> EmailGateway

    InAppStream --> DesktopDropdown
    InAppStream --> MobileDrawer
    InAppStream --> DedicatedCenter
    WebPush --> ServiceWorker
```

---

## 2. Core Architectural Pillars

### 2.1 Multi-Channel Orchestration
1. **In-App Notification Center**: Instant UI delivery stored in indexed database tables and local client state.
2. **Web Push**: RFC 8291 / RFC 8292 standard Web Push using application server VAPID credentials, supported across Chrome, Edge, Firefox, Safari (macOS/iOS 16.4+), and mobile PWA.
3. **Transactional Email**: High-importance digests and receipts dispatched through SMTP gateways with cryptographically signed tracking links.

### 2.2 Timezone-Aware Quiet Hours & Anti-Spam
- Candidate notifications must never wake a user during night-time hours.
- The system evaluates candidate timezone (e.g. `Asia/Kolkata`) against configured windows (`quietHoursStart`, `quietHoursEnd`), handling overnight intervals (e.g., `22:00` to `07:00`).
- Notifications delivered during quiet hours are marked `QUEUED` for push and held until morning digest hours, while remaining available silently in the in-app notification center.

### 2.3 Strict Privacy Masking
- Lock screen push notifications can be configured to `MASKED` privacy mode.
- In `MASKED` mode, push payloads replace role specifics, company names, or resume scores with generic teasers: *"You have 1 new career intelligence alert waiting in your workspace."*

---

## 3. Component Interaction Flow

1. **Trigger**: An event occurs in a module (e.g., candidate completes a mock interview in `MockInterviewWorkspace.tsx`).
2. **Dispatch**: The client dispatches a structured payload to `/api/notifications`.
3. **Ingestion & Dedup**: Backend checks for identical notifications within the 30-minute deduplication window.
4. **Subscription Matching**: Active push endpoints for the user are fetched from `push_subscriptions`.
5. **Encryption & Transmission**: Payloads are encrypted with candidate's `p256dh` and `auth` keys using VAPID signing.
6. **Service Worker Receipt**: `public/sw.js` wakes up in the browser, displays `self.registration.showNotification()`, and logs telemetry to `/api/notifications/track`.
7. **Action**: Candidate clicks notification; Service Worker focuses active window or opens target route.
