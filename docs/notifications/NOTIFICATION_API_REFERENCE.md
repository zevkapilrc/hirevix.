# HIREVIX NOTIFICATION API REFERENCE
## Comprehensive REST & WebSocket API Specification

**Base Endpoints:**  
- Next.js Edge & App Router: `/api/notifications`  
- FastAPI Backend Service: `/api/v1/notifications`  
- WebSocket Stream: `/api/v1/notifications/ws?user_id={id}`  

---

## 1. Notification Endpoints

### 1.1 List User Notifications
- **Method:** `GET /api/notifications`
- **Query Parameters:**
  - `userId` (string, required): Candidate unique identifier.
  - `category` (string, optional): Filter by category (`CAREER`, `RESUME`, `JOBS`, `INTERVIEW`, `LEARNING`, `BILLING`, `SYSTEM`).
  - `isRead` (boolean, optional): Filter by read status.
  - `limit` (integer, optional, default: 20): Max records returned.
- **Response (200 OK):**
```json
{
  "success": true,
  "notifications": [
    {
      "id": "notif_1795089983226_ovw6",
      "userId": "default_user",
      "type": "RESUME_ANALYSIS_COMPLETE",
      "title": "Verified 28-Point ATS Diagnostic Ready",
      "message": "Your resume audit completed with a 95% compliance score.",
      "actionUrl": "/resume",
      "priority": "HIGH",
      "channels": ["IN_APP", "PUSH"],
      "isRead": false,
      "createdAt": "2026-11-19T12:06:23.226Z"
    }
  ],
  "unreadCount": 1
}
```

### 1.2 Dispatch Notification Event
- **Method:** `POST /api/notifications`
- **Payload:**
```json
{
  "userId": "default_user",
  "type": "NEW_JOB_MATCH",
  "title": "Application Pipeline Updated",
  "message": "Senior Engineer at Stripe advanced to Interview round.",
  "actionUrl": "/jobs/tracker",
  "priority": "NORMAL",
  "channels": ["IN_APP", "PUSH"],
  "metadata": { "jobId": "job-101", "stage": "Interview" }
}
```
- **Response (200 OK):**
```json
{
  "success": true,
  "notification": {
    "id": "notif_1795090123456_abc1",
    "status": "DELIVERED"
  }
}
```

### 1.3 Mark Notification Read
- **Method:** `PATCH /api/notifications`
- **Payload:**
```json
{
  "userId": "default_user",
  "notificationId": "notif_1795089983226_ovw6"
}
```
- **Mark All Read Payload:**
```json
{
  "userId": "default_user",
  "markAll": true
}
```

### 1.4 Delete / Dismiss Notification
- **Method:** `DELETE /api/notifications?userId=default_user&notificationId=notif_1795089983226_ovw6`
- **Response (200 OK):**
```json
{
  "success": true
}
```

---

## 2. Push & Device Subscriptions

### 2.1 Get VAPID Public Key
- **Method:** `GET /api/notifications/vapid-public-key`
- **Response (200 OK):**
```json
{
  "publicKey": "BNmX8qQW7xN5_pT4..."
}
```

### 2.2 Register Device Push Subscription
- **Method:** `POST /api/notifications/subscriptions`
- **Payload:**
```json
{
  "userId": "default_user",
  "subscription": {
    "endpoint": "https://fcm.googleapis.com/fcm/send/...",
    "keys": {
      "p256dh": "BKoQ...",
      "auth": "A8q..."
    }
  },
  "deviceInfo": {
    "deviceType": "Laptop",
    "browser": "Edge",
    "os": "Windows"
  }
}
```

### 2.3 Revoke Device Subscription
- **Method:** `DELETE /api/notifications/subscriptions`
- **Payload:**
```json
{
  "endpoint": "https://fcm.googleapis.com/fcm/send/..."
}
```

---

## 3. Preferences API

### 3.1 Get Preferences
- **Method:** `GET /api/notifications/preferences?userId=default_user`
- **Response (200 OK):**
```json
{
  "success": true,
  "preferences": {
    "pushEnabled": true,
    "emailEnabled": true,
    "jobAlerts": true,
    "resumeUpdates": true,
    "interviewReminders": true,
    "subscriptionUpdates": true,
    "quietHoursStart": "22:00",
    "quietHoursEnd": "07:00",
    "timezone": "Asia/Kolkata",
    "jobDigestFrequency": "Daily",
    "privacyMode": "STANDARD"
  }
}
```

### 3.2 Update Preferences
- **Method:** `PUT /api/notifications/preferences`
- **Payload:**
```json
{
  "userId": "default_user",
  "quietHoursStart": "23:00",
  "quietHoursEnd": "08:00",
  "privacyMode": "MASKED"
}
```
