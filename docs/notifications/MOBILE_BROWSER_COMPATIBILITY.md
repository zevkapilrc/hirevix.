# HIREVIX MOBILE & BROWSER COMPATIBILITY MATRIX
## Web Push, Service Worker & PWA Execution Across Modern Devices

**Tested Breakpoints:** 320px to 1920px  
**Tested Browsers:** Chrome, Safari, Edge, Firefox, Samsung Internet  
**PWA Specification:** W3C Web App Manifest (`/manifest.json`)  

---

## 1. Browser & OS Support Matrix

| Platform / Operating System | Browser Engine | Service Worker Support | Web Push Support | PWA Standalone Mode | Minimum OS Version |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Android** | Google Chrome | Supported | Supported | Supported (Add to Home) | Android 8.0+ |
| **Android** | Samsung Internet | Supported | Supported | Supported | Android 9.0+ |
| **Android** | Firefox Mobile | Supported | Supported | Supported | Android 8.0+ |
| **iOS / iPadOS** | Apple Safari | Supported | Supported* | Supported (Requires PWA install)* | iOS 16.4+ |
| **iOS / iPadOS** | Chrome / Edge (WebKit) | Supported | Supported* | Supported | iOS 16.4+ |
| **macOS** | Apple Safari | Supported | Supported | Supported | macOS 13.0+ |
| **Windows 10 / 11** | Microsoft Edge | Supported | Supported | Supported | Windows 10 (1903+) |
| **Windows 10 / 11** | Google Chrome | Supported | Supported | Supported | Windows 10+ |
| **Linux / Ubuntu** | Chromium / Firefox | Supported | Supported | Supported | Modern Distributions |

*\*Note on iOS/iPadOS:* Apple requires candidates to add the website to their home screen as a Web Clip/PWA before Web Push permissions can be prompted (introduced in iOS 16.4). The Hirevix contextual permission modal explicitly guides iOS candidates through this step.

---

## 2. Progressive Web App (PWA) Manifest Configuration

The application serves a compliant manifest at `/manifest.json`:
- **Display Mode:** `standalone` (eliminates browser URL chrome for an app-like experience).
- **Theme Color:** `#5B3FD9` (Hirevix signature violet).
- **Background Color:** `#FFFFFF`.
- **Icons:**
  - 192x192 PNG: `/logo-192.png` (any / maskable)
  - 512x512 PNG: `/logo-512.png` (any / maskable)
  - Apple Touch Icon: `/apple-touch-icon.png` (180x180)

---

## 3. Graceful Fallbacks for Unsupported Environments
In environments where Web Push is blocked or unsupported (e.g. Incognito/Private Browsing or older iOS devices):
1. The permission prompt is gracefully suppressed (`getNotificationPermission() === "unsupported"`).
2. The user is provided real-time alerts via the in-app notification center drawer and dropdown.
3. High-importance alerts fall back to email digests based on user preferences.
