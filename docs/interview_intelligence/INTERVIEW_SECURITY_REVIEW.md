# Hirevix Interview Intelligence Platform — Security & Privacy Review

## 1. Security Architecture

The Interview Intelligence Platform handles sensitive career development data, user audio/video streams, and evaluation rubrics. The system enforces strict security standards:

---

## 2. Authentication & Multi-Tenant Isolation

1. **Server-Side Identity Verification**:
   - Every protected API endpoint (`/sessions`, `/sessions/{id}`, `/analytics`, `/prep/plan`, `/bookmarks`) derives the user ID strictly from the verified JWT server token (`get_current_user_id` or `get_optional_user_id`).
   - The frontend is never trusted to supply `user_id`.
2. **Session Ownership Enforcement**:
   - Query filters explicitly include `user_id == current_user_id` on all session and question attempt queries.
   - Cross-user data leakage tests passed: `test_session_user_isolation` confirmed that User B cannot query, submit answers to, or inspect feedback for User A's sessions.

---

## 3. Media & Camera Privacy Safeguards

1. **Client-Side Media Isolation**:
   - In Video Mode, video streams captured via `navigator.mediaDevices.getUserMedia` are rendered strictly into a local HTML5 `<video>` element.
   - Video frames are **never streamed to the backend**, recorded to disk, or sent to third-party services without explicit, affirmative candidate opt-in.
2. **Microphone Permissions & Dictation**:
   - Speech-to-text operates via browser-native Web Speech API or server-side signed URLs.
   - Microphone streams are terminated immediately when the user pauses, finishes a round, or exits the simulation.
3. **ElevenLabs Signed URLs**:
   - Direct ElevenLabs API master tokens are never exposed to the client. The backend endpoint `/api/v1/interviews/sessions/{id}/elevenlabs-url` validates session ownership before requesting short-lived, signed session URLs.

---

## 4. Input Sanitization & Abuse Prevention

- Answers submitted to the evaluation engine are validated for length constraints (`min_length=1`, `max_length=50000`).
- Database inputs are parameterized via SQLAlchemy ORM, eliminating SQL injection vectors.
- Error messages avoid leaking stack traces or internal server file paths in production mode.
