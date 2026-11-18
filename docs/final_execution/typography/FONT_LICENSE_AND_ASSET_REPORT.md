# HIREVIX TYPOGRAPHY ARCHITECTURE
## DOCUMENT 2: FONT LICENSE AND ASSET REPORT

**Product:** Hirevix — Your AI Career Operating System  
**System Version:** 3.0 Production  
**Execution Phase:** Phase 16 — Master Typography System Migration  
**Approved Identity:** Satoshi + General Sans + Geist Mono

---

## 1. Asset Inventory & Integrity Verification

All typeface assets are self-hosted within the local repository under `frontend/public/fonts/`. No external runtime network dependencies (such as Google Fonts or Fontshare CDN) are utilized, ensuring complete privacy, air-gapped security, zero third-party telemetry, and resilience against CDN outages.

Each font file has been verified for magic header bytes (`wOF2`), file size, and cryptographic SHA256 integrity.

| Typeface | Subdirectory & Filename | Format | Weight Axis | Style | File Size (Bytes) | Cryptographic SHA-256 Checksum |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Satoshi** | `fonts/satoshi/Satoshi-Variable.woff2` | WOFF2 Variable | `300`–`900` | Normal | 42,588 | `E739AFF9B4D02C264341D6D4872EDCDA28E79373AEDA936F659566A1CD3EB47F` |
| **Satoshi** | `fonts/satoshi/Satoshi-VariableItalic.woff2` | WOFF2 Variable | `300`–`900` | Italic | 43,844 | `E7B4E0EC5FBB156DF444371D62C3506FE6256DB6FFB55C4982DDDBB44E2DE351` |
| **General Sans** | `fonts/general-sans/GeneralSans-Variable.woff2` | WOFF2 Variable | `200`–`700` | Normal | 38,132 | `49D3FBD2F1BCC9850D8D939CABF107D6ADE508CE08419FCA466B06879E4A0A8E` |
| **General Sans** | `fonts/general-sans/GeneralSans-VariableItalic.woff2` | WOFF2 Variable | `200`–`700` | Italic | 40,720 | `7153724587E2D6F0EA77128262B4B563E3F4D8CA088F0A6CC34EB14B12C07190` |
| **Geist Mono** | `fonts/geist-mono/GeistMono-Variable.woff2` | WOFF2 Variable | `100`–`900` | Normal | 58,048 | `5BC6413E82BE410DC057FECCEE55160495B999D0FE212B7B6C6499B29B8B1E4A` |

---

## 2. Licensing Compliance & Self-Hosting Permissions

### 2.1 Satoshi Licensing
- **Licensor:** Indian Type Foundry (ITF) via Fontshare.
- **License Type:** Fontshare Free Font License (FFFL).
- **License File Path:** `frontend/public/fonts/satoshi/LICENSE.txt` (SHA256: `688943561B8B54E3B61EC59BD4270F83EBC7CC678097C39E5F42727AC23FBDFC`).
- **Permissions:**
  - Commercial production use permitted.
  - Self-hosting and bundling in digital applications permitted.
  - Webfont embedding permitted.
  - Redistribution in compiled software permitted under license attribution.
- **Restrictions:** Cannot be sold independently as standalone font files.

### 2.2 General Sans Licensing
- **Licensor:** Indian Type Foundry (ITF) via Fontshare.
- **License Type:** Fontshare Free Font License (FFFL).
- **License File Path:** `frontend/public/fonts/general-sans/LICENSE.txt` (SHA256: `4706717F5143E3DF87E8255C311BCB6B62FCDBA3DB0328E426846D5C040C102E`).
- **Permissions:**
  - Commercial production use permitted.
  - Self-hosting and bundling in digital applications permitted.
  - Webfont embedding permitted.
  - Redistribution in compiled software permitted under license attribution.
- **Restrictions:** Cannot be sold independently as standalone font files.

### 2.3 Geist Mono Licensing
- **Licensor:** Vercel Inc. & Basement Studio.
- **License Type:** SIL Open Font License 1.1 (OFL-1.1).
- **License File Path:** `frontend/public/fonts/geist-mono/LICENSE.txt` (SHA256: `2A115CCACC2FF170D342D303C38B7A130C07D2D549E39AA2144061ED28940C06`).
- **Permissions:**
  - Free for commercial and non-commercial software.
  - Embedding, bundling, modifying, and self-hosting permitted.
- **Restrictions:** Fonts cannot be sold by themselves.

---

## 3. Network Isolation and Privacy Compliance

1. **Zero External Font Requests:**
   - Previous versions made runtime connections to `fonts.googleapis.com` and `fonts.gstatic.com` for Inter, Space Grotesk, Plus Jakarta Sans, DM Sans, and JetBrains Mono.
   - All 7 legacy font connections were purged from `frontend/app/layout.tsx`.
   - Native font preloading is performed using Next.js `next/font/local` configured in `frontend/src/styles/fonts.ts`.
2. **Subresource Integrity & Immutable Caching:**
   - Next.js automatically packages local fonts into immutable static asset chunks (`/_next/static/media/*.woff2`) served with `Cache-Control: public, max-age=31536000, immutable`.
   - Browser rendering engines load the fonts directly from origin memory cache upon initial page paint.
3. **GDPR / Privacy Compliance:**
   - Eliminating runtime third-party font calls protects user IP addresses from being transmitted to third-party ad networks or external analytics platforms, satisfying stringent EU GDPR and CCPA privacy standards.
