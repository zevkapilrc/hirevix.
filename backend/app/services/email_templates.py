"""
Hirevix Branded Email Design System & Reusable Template Engine.
Implements responsive, table-based HTML + plain-text emails following Hirevix brand tokens
(Deep Emerald #174C3C, White #FFFFFF, Warm Ivory #FAF8F5, Manrope + Inter typography).
All user-supplied values are strictly HTML-escaped to prevent injection.
"""

from dataclasses import dataclass
from html import escape
from typing import Dict, Any, List, Optional, Tuple


@dataclass(frozen=True)
class RenderedEmail:
    subject: str
    html: str
    text: str
    preheader: str = ""


def _esc(val: Any, default: str = "") -> str:
    if val is None or val == "":
        return escape(default)
    return escape(str(val), quote=True)


def _safe_url(url: Optional[str], fallback: str = "http://localhost:3000") -> str:
    raw = (url or "").strip()
    if not raw:
        return fallback
    lower = raw.lower()
    if lower.startswith("https://") or lower.startswith("http://"):
        return escape(raw, quote=True)
    if raw.startswith("/"):
        base = fallback.rstrip("/")
        return escape(f"{base}{raw}", quote=True)
    return fallback


def _render_layout(
    *,
    badge_text: str,
    badge_tone: str = "emerald",  # emerald | warning | danger | info
    heading: str,
    preheader: str,
    body_paragraphs: List[str],
    summary_rows: Optional[List[Tuple[str, str]]] = None,
    quote_block: Optional[Tuple[str, str]] = None,
    cta_label: Optional[str] = None,
    cta_url: Optional[str] = None,
    secondary_note: Optional[str] = None,
    unsubscribe_url: Optional[str] = None,
    app_url: str = "http://localhost:3000",
    support_email: str = "support@hirevix.ai",
) -> Tuple[str, str]:
    tone_styles = {
        "emerald": ("#174C3C", "#EAF4F0"),
        "warning": ("#925B14", "#FEF6E6"),
        "danger": ("#B74747", "#FDF2F2"),
        "info": ("#2C5282", "#EDF2F7"),
    }
    accent_fg, accent_bg = tone_styles.get(badge_tone, tone_styles["emerald"])

    rows_html = ""
    rows_text = ""
    if summary_rows:
        inner_rows = ""
        for k, v in summary_rows:
            inner_rows += (
                f'<tr>'
                f'<td style="padding:7px 0;font-size:13px;color:#5C575B;width:38%;vertical-align:top;">{_esc(k)}</td>'
                f'<td style="padding:7px 0;font-size:13px;font-weight:600;color:#252124;vertical-align:top;">{_esc(v)}</td>'
                f'</tr>'
            )
            rows_text += f"- {k}: {v}\n"
        rows_html = (
            '<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" '
            'style="margin:20px 0;background-color:#FAF8F5;border:1px solid #EAE5E7;border-radius:10px;">'
            '<tr><td style="padding:16px 20px;">'
            '<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">'
            f"{inner_rows}"
            "</table></td></tr></table>"
        )

    quote_html = ""
    quote_text = ""
    if quote_block:
        q_title, q_body = quote_block
        quote_html = (
            '<div style="margin:20px 0;padding:16px 18px;background-color:#FAF8F5;'
            'border-left:3px solid #174C3C;border-radius:6px;">'
            f'<div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#174C3C;margin-bottom:6px;">{_esc(q_title)}</div>'
            f'<div style="font-size:14px;line-height:1.6;color:#252124;white-space:pre-wrap;">{_esc(q_body)}</div>'
            "</div>"
        )
        quote_text = f"\n[{q_title}]\n{q_body}\n"

    cta_html = ""
    cta_text = ""
    if cta_label and cta_url:
        safe_cta = _safe_url(cta_url, app_url)
        cta_html = (
            '<table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin:24px 0 20px 0;">'
            "<tr>"
            '<td align="center" style="border-radius:10px;background-color:#174C3C;">'
            f'<a href="{safe_cta}" target="_blank" style="display:inline-block;padding:13px 28px;'
            "font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;"
            'font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:10px;background-color:#174C3C;">'
            f"{_esc(cta_label)}</a>"
            "</td></tr></table>"
        )
        cta_text = f"\n{cta_label}: {cta_url}\n"

    paras_html = "".join(
        f'<p style="margin:0 0 14px 0;font-size:15px;line-height:1.65;color:#3D373B;">{_esc(p)}</p>'
        for p in body_paragraphs
        if p
    )
    paras_text = "\n\n".join(p for p in body_paragraphs if p)

    secondary_html = (
        f'<p style="margin:14px 0 0 0;font-size:13px;line-height:1.55;color:#716A6D;">{_esc(secondary_note)}</p>'
        if secondary_note
        else ""
    )
    secondary_text = f"\n{secondary_note}\n" if secondary_note else ""

    unsub_html = ""
    unsub_text = ""
    if unsubscribe_url:
        safe_unsub = _safe_url(unsubscribe_url, app_url)
        unsub_html = (
            f' &bull; <a href="{safe_unsub}" style="color:#969094;text-decoration:underline;">Unsubscribe from optional updates</a>'
        )
        unsub_text = f"\nUnsubscribe: {unsubscribe_url}"

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light dark" />
  <meta name="supported-color-schemes" content="light dark" />
  <title>{_esc(heading)}</title>
  <style>
    @media screen and (max-width: 620px) {{
      .hv-container {{ width: 100% !important; }}
      .hv-pad {{ padding: 22px 20px !important; }}
    }}
  </style>
</head>
<body style="margin:0;padding:0;background-color:#FAF8F5;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#252124;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">{_esc(preheader)}</div>
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#FAF8F5;">
    <tr>
      <td align="center" style="padding:32px 12px;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="600" class="hv-container" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #EAE5E7;border-radius:16px;overflow:hidden;">
          <tr>
            <td height="4" style="background-color:#174C3C;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td class="hv-pad" style="padding:24px 32px;border-bottom:1px solid #F1ECEE;background-color:#FFFFFF;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <span style="font-family:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:20px;font-weight:700;letter-spacing:-0.02em;color:#174C3C;">hirevix.</span>
                  </td>
                  <td align="right">
                    <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:{accent_bg};color:{accent_fg};font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">{_esc(badge_text)}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="hv-pad" style="padding:32px 32px 28px 32px;background-color:#FFFFFF;">
              <h1 style="margin:0 0 16px 0;font-family:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:24px;font-weight:700;line-height:1.25;letter-spacing:-0.02em;color:#252124;">{_esc(heading)}</h1>
              {paras_html}
              {rows_html}
              {quote_html}
              {cta_html}
              {secondary_html}
            </td>
          </tr>
          <tr>
            <td class="hv-pad" style="padding:20px 32px;background-color:#FAF8F5;border-top:1px solid #EAE5E7;">
              <p style="margin:0 0 6px 0;font-size:12px;color:#716A6D;line-height:1.5;">
                Hirevix AI Career Operating System &bull; Need help? Contact <a href="mailto:{_esc(support_email)}" style="color:#174C3C;text-decoration:underline;">{_esc(support_email)}</a>
              </p>
              <p style="margin:0;font-size:11px;color:#969094;line-height:1.5;">
                Sent to your registered Hirevix account{unsub_html}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""

    text = (
        f"HIREVIX — {badge_text}\n"
        f"{heading}\n\n"
        f"{paras_text}\n"
        f"{rows_text}"
        f"{quote_text}"
        f"{cta_text}"
        f"{secondary_text}\n"
        f"---\n"
        f"Hirevix Support: {support_email} | {app_url}"
        f"{unsub_text}\n"
    )
    return html, text


def render_email_template(
    template_name: str,
    context: Optional[Dict[str, Any]] = None,
    *,
    app_url: str = "http://localhost:3000",
    support_email: str = "support@hirevix.ai",
) -> RenderedEmail:
    ctx = context or {}
    t = (template_name or "").strip().lower()
    name = str(ctx.get("name") or ctx.get("user_name") or "there").strip()
    unsub = ctx.get("unsubscribe_url")

    if t == "welcome":
        subject = "Welcome to Hirevix — Your Career OS is Ready"
        heading = f"Welcome to Hirevix, {name}"
        pre = "Build ATS-calibrated resumes, explore roles, and track verified skills in one place."
        html, text = _render_layout(
            badge_text="Welcome",
            heading=heading,
            preheader=pre,
            body_paragraphs=[
                f"Hi {name}, your Hirevix Career Operating System account is now active.",
                "You can build structured A4 resumes, run 28-point ATS diagnostics, discover jobs across India, and organize your career roadmap from one Master Profile.",
            ],
            cta_label="Open Your Workspace",
            cta_url=ctx.get("cta_url") or f"{app_url}/dashboard",
            secondary_note="No unverified credentials are ever added to your profile. Everything stays under your control.",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t in ("verification", "otp", "login_otp"):
        import os as _os
        code = str(ctx.get("code") or "").strip()
        expires_mins = int(ctx.get("expires_in_minutes") or 5)
        logo_url = str(ctx.get("logo_url") or _os.getenv("HIREVIX_LOGO_URL") or "").strip()
        subject = "Your Hirevix Login Verification Code"
        pre = "Use your 6-digit Hirevix verification code to complete your login."

        # Render official logo image when HTTPS URL is configured; crisp brand wordmark fallback
        brand_logo_html = (
            f'<img src="{_safe_url(logo_url, app_url)}" alt="Hirevix" width="120" '
            f'style="display:block;max-height:32px;width:auto;border:0;" />'
            if logo_url.startswith("https://")
            else '<span style="font-family:\'Manrope\',-apple-system,BlinkMacSystemFont,\'Segoe UI\',sans-serif;font-size:22px;font-weight:700;letter-spacing:-0.02em;color:#174C3C;">hirevix.</span>'
        )
        spaced_digits = " &nbsp; ".join(list(code)) if code else "— — — — — —"

        html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <title>Verify your email address</title>
</head>
<body style="margin:0;padding:0;background-color:#FAF8F5;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#252124;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">{_esc(pre)}</div>
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#FAF8F5;">
    <tr>
      <td align="center" style="padding:36px 12px;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="560" style="max-width:560px;width:100%;background-color:#FFFFFF;border:1px solid #EAE5E7;border-radius:16px;overflow:hidden;">
          <tr>
            <td height="4" style="background-color:#174C3C;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:26px 32px;border-bottom:1px solid #F1ECEE;background-color:#FFFFFF;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>{brand_logo_html}</td>
                  <td align="right">
                    <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#EAF4F0;color:#174C3C;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">Security Code</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:34px 32px 28px 32px;background-color:#FFFFFF;">
              <h1 style="margin:0 0 14px 0;font-family:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:24px;font-weight:700;line-height:1.25;letter-spacing:-0.02em;color:#252124;">Verify your email address</h1>
              <p style="margin:0 0 24px 0;font-size:15px;line-height:1.65;color:#3D373B;">
                We received a sign-in request for your Hirevix account. Use the verification code below to securely complete your login.
              </p>
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin:0 0 24px 0;">
                <tr>
                  <td align="center" style="background-color:#FAF8F5;border:1.5px solid #174C3C;border-radius:12px;padding:22px 16px;">
                    <div style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:32px;font-weight:700;letter-spacing:0.18em;color:#174C3C;line-height:1.2;">{spaced_digits}</div>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 12px 0;font-size:13px;line-height:1.6;color:#5C575B;">
                This code expires in {expires_mins} minutes. For your security, do not share this code with anyone.
              </p>
              <p style="margin:0 0 24px 0;font-size:13px;line-height:1.6;color:#716A6D;">
                If you did not attempt to sign in, you can safely ignore this email.
              </p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#252124;">
                Thanks,<br /><br />
                <strong>Hirevix Team</strong>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;background-color:#FAF8F5;border-top:1px solid #EAE5E7;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="padding-bottom:8px;">{brand_logo_html}</td>
                </tr>
              </table>
              <p style="margin:0 0 4px 0;font-size:12px;color:#716A6D;line-height:1.5;">
                Hirevix &bull; Need help? Contact <a href="mailto:{_esc(support_email)}" style="color:#174C3C;text-decoration:underline;">{_esc(support_email)}</a>
              </p>
              <p style="margin:0;font-size:11px;color:#969094;line-height:1.5;">
                &copy; 2026 Hirevix. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""

        text = (
            "HIREVIX\n\n"
            "Verify your email address\n\n"
            "We received a sign-in request for your Hirevix account. Use the verification code below to securely complete your login.\n\n"
            f"  [ {' '.join(list(code))} ]\n\n"
            f"This code expires in {expires_mins} minutes. For your security, do not share this code with anyone.\n\n"
            "If you did not attempt to sign in, you can safely ignore this email.\n\n"
            "Thanks,\n\n"
            "Hirevix Team\n\n"
            f"---\nHirevix Support: {support_email}\n"
        )
        return RenderedEmail(subject, html, text, pre)

    if t == "password_reset":
        reset_url = ctx.get("reset_url") or f"{app_url}/login"
        subject = "Reset your Hirevix password"
        pre = "Instructions to reset your Hirevix account password."
        html, text = _render_layout(
            badge_text="Security",
            badge_tone="info",
            heading="Password reset requested",
            preheader=pre,
            body_paragraphs=[
                f"Hi {name}, we received a request to reset your Hirevix password.",
                "Use the secure single-use link below to choose a new password. The link expires automatically for your security.",
            ],
            cta_label="Reset Password",
            cta_url=reset_url,
            secondary_note="If you did not initiate this reset, no changes have been made to your account.",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t in ("password_reset_confirmed", "security_alert"):
        event_title = str(ctx.get("event_title") or "Account security update")
        event_detail = str(ctx.get("event_detail") or "Your account security credentials were updated successfully.")
        subject = f"Hirevix Security Notice: {event_title}"
        html, text = _render_layout(
            badge_text="Security Alert",
            badge_tone="info",
            heading=event_title,
            preheader=event_detail,
            body_paragraphs=[f"Hi {name},", event_detail],
            summary_rows=[
                ("Account", str(ctx.get("email") or "")),
                ("Timestamp", str(ctx.get("timestamp") or "Just now")),
            ],
            cta_label="Review Account Settings",
            cta_url=f"{app_url}/profile",
            secondary_note="If you do not recognize this activity, reset your password immediately or contact support.",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, event_detail)

    if t == "payment_received":
        order_id = str(ctx.get("order_id") or "")
        utr = str(ctx.get("utr") or "")
        plan = str(ctx.get("plan") or "Hirevix Pro")
        amount = str(ctx.get("amount") or "")
        subject = f"Payment Submission Received — {order_id}"
        pre = "Your UTR submission has been received and is pending Finance Admin verification."
        html, text = _render_layout(
            badge_text="Pending Verification",
            badge_tone="warning",
            heading="Payment submission received",
            preheader=pre,
            body_paragraphs=[
                f"Hi {name}, we have received your payment reference for {plan}. Your submission is currently queued for Finance Admin verification.",
                "Important: Submitting a transaction reference does not activate Pro immediately. Access is activated automatically after verification is completed.",
            ],
            summary_rows=[
                ("Order ID", order_id),
                ("Selected Plan", plan),
                ("Amount", f"₹{amount}" if amount and not str(amount).startswith("₹") else amount),
                ("UTR / Reference", utr),
                ("Status", "PENDING_VERIFICATION"),
            ],
            cta_label="View Payment Status",
            cta_url=f"{app_url}/pricing",
            secondary_note="Verification usually completes promptly during finance review hours.",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t in ("payment_approved", "subscription_activated"):
        order_id = str(ctx.get("order_id") or "")
        plan = str(ctx.get("plan") or "Hirevix Pro")
        amount = str(ctx.get("amount") or "")
        expires_at = str(ctx.get("expires_at") or "")
        utr = str(ctx.get("utr") or "")
        subject = f"Pro Activated: Your {plan} subscription is live"
        pre = f"Your payment ({order_id}) has been verified and {plan} is now active."
        rows = [("Plan", plan), ("Status", "ACTIVE")]
        if order_id:
            rows.append(("Order ID", order_id))
        if amount:
            rows.append(("Verified Amount", f"₹{amount}" if not str(amount).startswith("₹") else amount))
        if utr:
            rows.append(("UTR / Reference", utr))
        if expires_at:
            rows.append(("Valid Until", expires_at))
        html, text = _render_layout(
            badge_text="Pro Activated",
            heading=f"Welcome to {plan}",
            preheader=pre,
            body_paragraphs=[
                f"Hi {name}, our Finance team has verified your payment and activated your {plan} subscription.",
                "Unlimited Pro templates, full ATS diagnostics, and watermark-free PDF exports are now unlocked on your account.",
            ],
            summary_rows=rows,
            cta_label="Open Dashboard",
            cta_url=f"{app_url}/dashboard",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t == "payment_rejected":
        order_id = str(ctx.get("order_id") or "")
        plan = str(ctx.get("plan") or "Hirevix Pro")
        reason = str(ctx.get("reason") or "Transaction reference could not be verified against settlement records.")
        utr = str(ctx.get("utr") or "")
        subject = f"Payment Verification Update — {order_id}"
        pre = "Your payment submission could not be verified."
        html, text = _render_layout(
            badge_text="Verification Rejected",
            badge_tone="danger",
            heading="Payment could not be verified",
            preheader=pre,
            body_paragraphs=[
                f"Hi {name}, we reviewed your payment submission for {plan}, but could not verify it against bank/UPI settlement records.",
                "Your existing account plan remains unchanged. You may submit a corrected UTR reference or screenshot receipt at any time.",
            ],
            summary_rows=[
                ("Order ID", order_id),
                ("Plan", plan),
                ("Submitted UTR", utr),
                ("Status", "REJECTED"),
            ],
            quote_block=("Rejection Reason", reason),
            cta_label="Review Payment Details",
            cta_url=f"{app_url}/pricing",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t == "payment_action_required":
        order_id = str(ctx.get("order_id") or "")
        note = str(ctx.get("note") or "Please provide a clearer payment screenshot or UTR reference.")
        subject = f"Action Required on Payment Order {order_id}"
        pre = "Additional transaction details requested by Finance Admin."
        html, text = _render_layout(
            badge_text="Clarification Needed",
            badge_tone="warning",
            heading="Additional payment proof needed",
            preheader=pre,
            body_paragraphs=[f"Hi {name}, our finance review team needs a quick clarification to complete verification of order {order_id}."],
            quote_block=("Note from Finance Admin", note),
            cta_label="Update Payment Proof",
            cta_url=f"{app_url}/pricing",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t == "subscription_expiry_reminder":
        plan = str(ctx.get("plan") or "Hirevix Pro")
        expires_at = str(ctx.get("expires_at") or "soon")
        subject = f"Reminder: Your {plan} access expires on {expires_at}"
        pre = f"Renew before {expires_at} to retain uninterrupted Pro access."
        html, text = _render_layout(
            badge_text="Renewal Reminder",
            badge_tone="warning",
            heading="Your Pro subscription is expiring soon",
            preheader=pre,
            body_paragraphs=[
                f"Hi {name}, your {plan} access is scheduled to expire on {expires_at}.",
                "Extend anytime to preserve your remaining active days automatically — renewal extends from your current expiration date.",
            ],
            cta_label="Extend Subscription",
            cta_url=f"{app_url}/pricing",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t == "resume_delivery":
        doc_type = str(ctx.get("document_type") or "Resume")
        doc_title = str(ctx.get("document_title") or "Hirevix Document")
        download_url = ctx.get("download_url") or f"{app_url}/resume/builder"
        attached = bool(ctx.get("has_attachment"))
        subject = f"Your Hirevix {doc_type}: {doc_title}"
        pre = f"Your {doc_type.lower()} is ready."
        html, text = _render_layout(
            badge_text=doc_type,
            heading=f"Your {doc_type} is ready",
            preheader=pre,
            body_paragraphs=[
                f"Hi {name}, your {doc_type.lower()} ({doc_title}) has been prepared via Hirevix.",
                "Your generated PDF is attached to this email." if attached else "Open your document securely inside your authenticated Hirevix workspace using the link below.",
            ],
            summary_rows=[
                ("Document Type", doc_type),
                ("Title", doc_title),
            ],
            cta_label="Open Document in Hirevix",
            cta_url=download_url,
            secondary_note="Shared strictly with your registered account email. Never forwarded publicly.",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t == "support_confirmation":
        ref_id = str(ctx.get("reference_id") or "")
        subj_text = str(ctx.get("subject_line") or "Support Inquiry")
        category = str(ctx.get("category") or "GENERAL")
        subject = f"Inquiry Received: {subj_text} [{ref_id}]"
        pre = f"We received your message (Ref: {ref_id})."
        html, text = _render_layout(
            badge_text="Support Received",
            heading="We have received your request",
            preheader=pre,
            body_paragraphs=[
                f"Hello {name}, thank you for contacting Hirevix. Our support team has logged your inquiry and will respond to this email address.",
            ],
            summary_rows=[
                ("Reference ID", ref_id),
                ("Category", category),
                ("Subject", subj_text),
                ("Status", "Received — Queued for Review"),
            ],
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t == "admin_pending_payment":
        user_email = str(ctx.get("user_email") or "")
        plan = str(ctx.get("plan") or "")
        amount = str(ctx.get("amount") or "")
        utr = str(ctx.get("utr") or "")
        order_id = str(ctx.get("order_id") or "")
        ts = str(ctx.get("timestamp") or "")
        subject = "New Hirevix Payment Verification Request"
        pre = f"Pending UTR {utr} for {user_email} (₹{amount})."
        html, text = _render_layout(
            badge_text="Finance Action Required",
            badge_tone="warning",
            heading="New Payment Verification Request",
            preheader=pre,
            body_paragraphs=[
                "A candidate has submitted a manual UPI payment proof requiring Finance Admin verification before Pro activation.",
            ],
            summary_rows=[
                ("Candidate", str(ctx.get("user_name") or user_email)),
                ("Email", user_email),
                ("Order ID", order_id),
                ("Plan", plan),
                ("Amount", f"₹{amount}" if amount and not str(amount).startswith("₹") else amount),
                ("UTR Reference", utr),
                ("Submitted At", ts),
            ],
            cta_label="Review in Finance Admin Panel",
            cta_url=f"{app_url}/admin/upi-verification",
            secondary_note="Restricted to authorized Finance Admin & Super Admin operators.",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t == "admin_support_alert":
        ref_id = str(ctx.get("reference_id") or "")
        cat = str(ctx.get("category") or "GENERAL")
        subj_text = str(ctx.get("subject_line") or "")
        sender_name = str(ctx.get("full_name") or "")
        sender_email = str(ctx.get("sender_email") or "")
        message = str(ctx.get("message") or "")
        subject = f"[{cat}] {subj_text} ({ref_id})"
        pre = f"New support inquiry from {sender_name}"
        html, text = _render_layout(
            badge_text=f"Support · {cat}",
            badge_tone="info",
            heading="New Hirevix Contact Inquiry",
            preheader=pre,
            body_paragraphs=["A new inquiry was submitted via the Hirevix support desk."],
            summary_rows=[
                ("Reference ID", ref_id),
                ("Category", cat),
                ("From", f"{sender_name} <{sender_email}>"),
                ("Subject", subj_text),
            ],
            quote_block=("Message Content", message),
            cta_label="Open Admin Support Console",
            cta_url=f"{app_url}/admin/support",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, pre)

    if t == "admin_system_alert":
        title = str(ctx.get("title") or "Platform Alert")
        details = str(ctx.get("details") or "")
        subject = f"[Hirevix Admin Alert] {title}"
        html, text = _render_layout(
            badge_text="System Alert",
            badge_tone="danger",
            heading=title,
            preheader=details[:140],
            body_paragraphs=["Automated operational notice from Hirevix backend monitoring."],
            quote_block=("Diagnostic Summary", details),
            cta_label="Inspect System Health",
            cta_url=f"{app_url}/admin/system-health",
            app_url=app_url,
            support_email=support_email,
        )
        return RenderedEmail(subject, html, text, details[:140])

    # Default / Career & Notification updates (respects unsubscribe preference)
    title = str(ctx.get("title") or "Hirevix Workspace Update")
    message = str(ctx.get("message") or "There is a new update in your Hirevix Career Operating System.")
    action_url = ctx.get("action_url") or "/dashboard"
    subject = f"Hirevix — {title}"
    html, text = _render_layout(
        badge_text=str(ctx.get("category") or "Career OS"),
        heading=title,
        preheader=message[:140],
        body_paragraphs=[f"Hi {name},", message],
        cta_label=str(ctx.get("cta_label") or "Open Workspace"),
        cta_url=_safe_url(str(action_url), app_url),
        unsubscribe_url=unsub,
        app_url=app_url,
        support_email=support_email,
    )
    return RenderedEmail(subject, html, text, message[:140])
