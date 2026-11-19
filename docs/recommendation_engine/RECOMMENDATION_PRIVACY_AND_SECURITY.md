# Recommendation Privacy, Security & Tenant Isolation

## 1. Zero-Leakage Tenant Isolation

The recommendation system adheres to strict multi-tenant boundary controls:
1. **Authenticated Scope**: All queries to `RecommendationItem`, `RecommendationFeedback`, and `RecommendationPreferences` filter explicitly by `user_id == current_user.id`.
2. **Context Resolution**: The context service resolves user state solely from the authenticated JWT session.
3. **No Cross-User Feature Bleed**: Cold-start or collaborative signals never expose candidate identities, specific resume texts, or interview recordings between users.
4. **Isolated Feedback**: Feedback and preferences are keyed exclusively to the user's primary key.

---

## 2. Zero-Hallucination AI Architecture

A core design principle of Hirevix is anti-slop, verifiable data:
- **No Fabricated Jobs**: All job recommendations originate from active database records in `JobPosting` or verified aggregated jobs with genuine URLs.
- **No Fabricated Courses**: Every learning recommendation links to canonical curricula (`CANONICAL_COURSES`, Harvard CS50, Python Software Foundation, Docker Docs).
- **No Fabricated Scores**: ATS metrics reflect real parser checks from `ATSResult`, not randomized numbers.
- **Auditable Explanations**: Explanations cite grounded signals (e.g. `missing_skills: ["Docker"]`) rather than generic generative text.

---

## 3. Data Retention & Right-to-be-Forgotten
- **Cascade Deletion**: If a user account is deleted, foreign key constraints (`ondelete="CASCADE"`) automatically purge all associated `recommendation_items`, `recommendation_feedback`, and `recommendation_preferences`.
- **Cache Eviction**: Session tokens and context hashes are invalidated upon logout or profile wipe.
