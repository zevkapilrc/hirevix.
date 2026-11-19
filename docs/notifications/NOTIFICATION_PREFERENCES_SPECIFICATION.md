# HIREVIX NOTIFICATION PREFERENCES SPECIFICATION
## Granular Channel Control, Quiet Hours & Frequency Settings

**Configuration Surface:** `/notifications` (Preferences & Devices Tab) & `/preferences`  
**State Store:** `frontend/src/store/useNotificationStore.ts`  
**Backend Model:** `NotificationPreference`  

---

## 1. Preference Dimensions

```mermaid
mindmap
  root((Hirevix Preferences))
    Channels
      In-App Notification Center
      Browser Web Push
      Transactional Email
    Categories
      Matched Job Radar
      Daily Opportunity Digest
      Resume Forge & ATS Scans
      Career Radar & Milestones
      Interview Mock Sessions
      Learning Module Completions
      Billing & Confirmations
      System Announcements
    Quiet Hours & Scheduling
      Start Time (e.g., 22:00)
      End Time (e.g., 07:00)
      Timezone (e.g., Asia/Kolkata)
      Digest Frequency (Instant / Daily / Weekly / Off)
    Privacy & Security
      Standard (Detailed Title & Excerpt)
      Masked (Private Lock Screen Teaser)
```

---

## 2. Quiet Hours Algorithm & Overnight Boundary Handling

Quiet hours are evaluated against candidate local time using the standard modulo formula:
```python
def is_in_quiet_hours(start_str: str, end_str: str, user_tz: str) -> bool:
    tz = zoneinfo.ZoneInfo(user_tz)
    now_time = datetime.now(tz).time()
    start_time = datetime.strptime(start_str, "%H:%M").time()
    end_time = datetime.strptime(end_str, "%H:%M").time()

    if start_time <= end_time:
        # Same day window (e.g. 13:00 to 17:00)
        return start_time <= now_time <= end_time
    else:
        # Overnight window (e.g. 22:00 to 07:00)
        return now_time >= start_time or now_time <= end_time
```

When `is_in_quiet_hours` returns true:
- Urgent security/payment notifications are delivered with low priority chime.
- Standard job, learning, and resume notifications are saved to database with `status: QUEUED` and held until morning digest time (`07:30` local time).
- In-app notification center is updated immediately with zero sound/vibration.

---

## 3. Frequency Options
- **Instant**: Real-time push dispatched within seconds of event occurrence.
- **Daily**: Single morning digest delivered at candidate's preferred hour (`preferredTime: "08:30"`).
- **Weekly**: Sunday evening career progression roundup.
- **Off**: Push alerts disabled; candidate checks workspace notifications at their own cadence.
