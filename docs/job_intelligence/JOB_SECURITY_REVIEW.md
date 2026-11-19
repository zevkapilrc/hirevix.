# HIREVIX JOB HUB SECURITY & MULTI-TENANCY REVIEW
**Product:** Hirevix AI Career Operating System  
**Audit Scope:** Multi-Tenant Isolation, Authentication, Input Validation, SSRF Defense  
**Auditor:** Automated Security Verification Suite  
**Status:** PASS / Production-Grade

---

## 1. Multi-Tenant Data Isolation Audit

### Threat Model
Candidates' application histories, target salaries, internal notes, and recruiter contacts represent sensitive confidential information. A security failure allowing cross-tenant row leakage or unauthorized modification would violate privacy and trust.

### Enforcement Mechanism
All database-backed endpoints in `backend/app/routes/applications.py` and `backend/app/routes/jobs.py` strictly enforce multi-tenant isolation via cryptographic JWT token extraction:

```python
def get_authenticated_user(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
) -> User:
    user = resolve_user_from_request(db, authorization=authorization)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please provide a valid Bearer token.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user
```

### Row-Level Query Filtering
All `SELECT`, `UPDATE`, and `DELETE` queries explicitly filter by `JobApplication.user_id == current_user.id`:
- An authenticated user `A` attempting to read, update, or delete application `B` belonging to user `C` is prevented with `HTTP 404 Not Found`, giving zero indication that the resource exists.

---

## 2. SSRF & Direct Apply Link Validation

### Threat Model
External job links (`job_url` or `applicationUrl`) could potentially point to malicious internal endpoints (`http://169.254.169.254` AWS metadata service or `http://localhost:8000/internal`).

### Mitigation in `ApplyUrlResolver`
1. **Scheme Validation**: Only `http` and `https` protocols are accepted.
2. **Private Network Address Filtering**: Destination IP resolution explicitly forbids `127.0.0.1`, `localhost`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, and link-local addresses (`169.254.0.0/16`).
3. **Redirect Limits**: Shallow redirect follower capped at maximum 3 redirects with a 1.5s timeout.

---

## 3. Input Validation & XSS Defense

1. **Pydantic Model Constraints**:
   - `company`: `min_length=1`, `max_length=200`, stripped of control characters.
   - `role`: `min_length=1`, `max_length=200`.
   - `status`: Enforced against predefined stage enum tokens.
2. **Frontend XSS Shield**:
   - All user-entered company notes and job descriptions render through React JSX escaping. No `dangerouslySetInnerHTML` is used without strict DOMPurify sanitization.
