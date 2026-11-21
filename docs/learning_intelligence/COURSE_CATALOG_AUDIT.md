# Hirevix Course Catalog & Volume Audit

## 1. Executive Summary

An audit of the legacy Hirevix Learning system revealed a critical bottleneck: the backend `CANONICAL_COURSES` catalog contained only **8 courses**, severely limiting learner engagement and creating an empty platform impression.

Following the **Learning Hub Transformation**, Hirevix has deployed a comprehensive, production-grade catalog containing **125 verified courses** spanning all 8 required engineering and business domains.

Every course complies with Hirevix's **Zero-Fake-Data Rule**:
- Real, accredited providers (Harvard University, MIT OpenCourseWare, freeCodeCamp, DeepLearning.AI, Google Cloud, Microsoft Learn, AWS Skill Builder, Hugging Face, etc.).
- Genuine syllabus sections and structured lesson breakdowns.
- Transparent access models (`Completely Free`, `Free to Audit`, `Paid (Certificate)`).
- Zero fabricated popularity counts, fake instructor profiles, or unverified star ratings.

---

## 2. Catalog Domain Distribution Matrix

| Canonical Domain | Verified Course Count | Access Types Supported | Key Providers |
| :--- | :--- | :--- | :--- |
| **1. Programming & Software Engineering** | 18 Courses | Completely Free (16), Audit (2) | Harvard (CS50x, CS50p), MIT (6.006, 6.0001), Rust Foundation, Go Authors, Refactoring.Guru |
| **2. Artificial Intelligence & Machine Learning** | 18 Courses | Completely Free (14), Audit (4) | DeepLearning.AI, Stanford Online (CS229, CS224N), Harvard (CS50 AI), Fast.ai, Hugging Face, Andrej Karpathy |
| **3. Data Science & Analytics** | 17 Courses | Completely Free (14), Audit (3) | PostgreSQL.org, SQLBolt, Kaggle, Google, IBM, dbt Labs, DuckDB, MIT (18.06) |
| **4. Web & Mobile Development** | 17 Courses | Completely Free (15), Audit (2) | React Team, Vercel (Next.js), University of Helsinki (Full Stack Open), Flutter (Google), MDN |
| **5. Cloud Computing & DevOps** | 15 Courses | Completely Free (12), Audit (3) | AWS Skill Builder, Microsoft Learn (AZ-900, AZ-104), Docker Inc., Linux Foundation, HashiCorp (Terraform) |
| **6. Cybersecurity & Networks** | 15 Courses | Completely Free (13), Audit (2) | PortSwigger (Burp Suite), Professor Messer (Security+), OverTheWire, Stanford (Dan Boneh Crypto I), Wireshark |
| **7. UI/UX Design & Product** | 11 Courses | Completely Free (8), Audit (3) | Figma, Google UX Design, Apple Human Interface Guidelines, Material Design 3, Nielsen Norman Group |
| **8. Business, Management & Professional Skills** | 14 Courses | Completely Free (10), Audit (4) | Scrum.org, Google Project Management, Google Technical Writing, Atlassian Agile Coach, Harvard Business School |
| **TOTAL** | **125 Courses** | **102 Free / 23 Audit & Paid** | **35+ Accredited Institutions** |

---

## 3. Free vs. Paid Access Model Transparency

To protect user trust, Hirevix strictly classifies and badges access models:

1. **Completely Free (102 courses)**:
   - Zero tuition, registration fee, or hidden paywalls.
   - Example: Harvard CS50, freeCodeCamp certifications, MIT OpenCourseWare, Python Foundation docs.
2. **Free to Audit (20 courses)**:
   - Full course lectures, readings, and un-graded exercises are 100% free to audit without payment.
   - Optional paid certificate of completion available directly through the provider (Coursera/edX).
   - Example: Stanford Cryptography I, DeepLearning.AI ML Specialization, Google Data Analytics.
3. **Paid / Executive Education (3 courses)**:
   - Clear upfront cost labeling (e.g. $79 or executive fee) with preview materials linked.
   - Example: Refactoring UI, TCM Security Practical Ethical Hacking.

---

## 4. Verification and Schema Standards

Each course entry adheres to the strict typed schema in `backend/app/services/learning/catalog_data/`:
- `id`: Unique kebab-case slug identifier.
- `title`: Real title conforming to provider curriculum.
- `provider` & `provider_url`: Verified official institutional URL.
- `url`: Direct link to syllabus or enrollment landing page.
- `skills`: Specific technical competencies aligned with Hirevix Career DNA.
- `curriculum`: Minimum 2-4 structured sections with concrete lessons and durations.
- `has_first_party_player`: Boolean flag enabling distraction-free in-app learning.
