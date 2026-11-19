# HIREVIX WEB PUSH IMPLEMENTATION
## VAPID Key Generation, Service Worker Lifecycle & Payload Delivery

**Standards:** RFC 8291 (Message Encryption for Web Push), RFC 8292 (VAPID)  
**Service Worker:** `frontend/public/sw.js`  
**Client Push Manager:** `frontend/src/lib/notifications/pushManager.ts`  
**Backend Encryption:** `pywebpush` (FastAPI) & `web-push` (Node.js)  

---

## 1. Web Push Flow Diagram

```mermaid
sequenceDiagram
    autonumber
    actor User as Candidate Browser
    participant SW as Service Worker (sw.js)
    participant Client as Frontend (pushManager.ts)
    participant NextAPI as Next.js API (/api/notifications)
    participant Backend as FastAPI Backend
    participant PushService as Browser Push Gateway (FCM/Mozilla/Apple)

    User->>Client: Clicks "Enable Push" or Contextual Action
    Client->>NextAPI: GET /api/notifications/vapid-public-key
    NextAPI-->>Client: Returns applicationServerKey (VAPID)
    Client->>SW: navigator.serviceWorker.ready
    Client->>PushService: pushManager.subscribe({ userVisibleOnly: true, applicationServerKey })
    PushService-->>Client: Returns PushSubscription (endpoint, p256dh, auth)
    Client->>NextAPI: POST /api/notifications/subscriptions
    NextAPI->>Backend: Store PushSubscription & Device Info

    Note over Backend,PushService: Asynchronous Event Occurs (e.g. ATS Audit Ready)
    Backend->>Backend: Encrypt payload with p256dh & auth keys
    Backend->>PushService: POST endpoint with VAPID Authorization header
    PushService->>SW: push event received
    SW->>SW: self.registration.showNotification(title, options)
    User->>SW: Clicks notification action
    SW->>Client: Focus existing window or open window with actionUrl
    SW->>NextAPI: POST /api/notifications/track (CLICKED)
```

---

## 2. Service Worker (`public/sw.js`) Capabilities

1. **Immediate Activation**:
   ```javascript
   self.addEventListener("install", () => self.skipWaiting());
   self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
   ```
2. **Push Event Decryption & Action Buttons**:
   - Action 1: `view` ("View Now →")
   - Action 2: `dismiss` ("Dismiss")
   - Priority-based vibration patterns: `[100, 50, 100]`.
   - Priority-based `requireInteraction`: true for HIGH and CRITICAL alerts.
3. **Smart Window Navigation**:
   - Searches active open tabs matching origin.
   - If an existing tab is open, navigates it and calls `client.focus()`.
   - If no tab is open, opens a new window using `clients.openWindow(urlToOpen)`.
4. **Telemetry Logging**:
   - Automatically posts `DELIVERED`, `CLICKED`, and `CLOSED` events back to `/api/notifications/track`.

---

## 3. Subscription Security & Invalidation Handling
- If a push service returns HTTP 410 (Gone) or HTTP 404 (Not Found), the backend immediately marks the subscription `is_active = False` to prevent unnecessary outbound traffic.
- PII (resumes, candidate personal emails, phone numbers) are stripped from public push payloads.
