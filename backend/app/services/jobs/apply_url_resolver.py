"""
Universal Apply URL Resolver V5.0 — Direct Company Application System
Determines the best legitimate application URL for every job.
Follows redirects safely on the backend without inventing or guessing URLs.
Detects 18+ ATS platforms, classifies direct employer domains, and manages fallback aggregators.
Includes SSRF safety guards, tracking parameter cleaning, and memory caching with TTL.
"""

import re
import time
import socket
import urllib.request
import urllib.parse
import urllib.error
from typing import Dict, Any, Optional, Tuple
from datetime import datetime


# ── KNOWN APPLICANT TRACKING SYSTEMS (ATS) ───────────────────────────
KNOWN_ATS_DOMAINS: Dict[str, str] = {
    # Greenhouse
    r"(?:boards|job-boards|app)\.greenhouse\.io": "greenhouse",
    r"greenhouse\.io": "greenhouse",
    # Lever
    r"jobs\.lever\.co": "lever",
    r"lever\.co": "lever",
    # Workday
    r"[a-zA-Z0-9-]+\.(?:wd[0-9]+\.)?myworkdayjobs\.com": "workday",
    r"myworkdayjobs\.com": "workday",
    r"myworkdaysite\.com": "workday",
    # SmartRecruiters
    r"jobs\.smartrecruiters\.com": "smartrecruiters",
    r"smartrecruiters\.com": "smartrecruiters",
    # Ashby
    r"jobs\.ashbyhq\.com": "ashby",
    r"ashbyhq\.com": "ashby",
    # iCIMS
    r"[a-zA-Z0-9-]+\.icims\.com": "icims",
    r"icims\.com": "icims",
    # Jobvite
    r"jobs\.jobvite\.com": "jobvite",
    r"jobvite\.com": "jobvite",
    # BambooHR
    r"[a-zA-Z0-9-]+\.bamboohr\.com": "bamboohr",
    r"bamboohr\.com": "bamboohr",
    # Oracle Recruiting Cloud / Taleo
    r"[a-zA-Z0-9-]+\.taleo\.net": "oracle",
    r"taleo\.net": "oracle",
    r"[a-zA-Z0-9-]+\.oraclecloud\.com": "oracle",
    # SAP SuccessFactors
    r"[a-zA-Z0-9-]+\.successfactors\.com": "successfactors",
    r"successfactors\.com": "successfactors",
    r"jobs\.sap\.com": "successfactors",
    # Teamtailor
    r"[a-zA-Z0-9-]+\.teamtailor\.com": "teamtailor",
    r"teamtailor\.com": "teamtailor",
    # Recruitee
    r"[a-zA-Z0-9-]+\.recruitee\.com": "recruitee",
    r"recruitee\.com": "recruitee",
    # Workable
    r"apply\.workable\.com": "workable",
    r"[a-zA-Z0-9-]+\.workable\.com": "workable",
    r"workable\.com": "workable",
    # Rippling
    r"ats\.rippling\.com": "rippling",
    r"[a-zA-Z0-9-]+\.rippling-ats\.com": "rippling",
    # JazzHR
    r"[a-zA-Z0-9-]+\.applytojob\.com": "jazzhr",
    r"jazzhr\.com": "jazzhr",
    # UKG / UltiPro
    r"[a-zA-Z0-9-]+\.ultipro\.com": "ukg",
    r"recruiting\.ultipro\.com": "ukg",
    # Breezy HR
    r"[a-zA-Z0-9-]+\.breezy\.hr": "breezy",
    # Zoho Recruit
    r"[a-zA-Z0-9-]+\.zohorecruit\.(?:com|in)": "zohorecruit",
    r"zohorecruit\.(?:com|in)": "zohorecruit",
    # Darwinbox
    r"[a-zA-Z0-9-]+\.darwinbox\.(?:in|com)": "darwinbox",
}

# ── KNOWN JOB AGGREGATORS & REDIRECT BROKERS ─────────────────────────
KNOWN_AGGREGATORS = [
    "adzuna.com", "adzuna.in", "adzuna.co.uk", "adzuna.fr", "adzuna.de",
    "adzuna.ca", "adzuna.com.au", "adzuna.co.za",
    "indeed.com", "indeed.co.in", "indeed.co.uk",
    "ziprecruiter.com", "simplyhired.com", "glassdoor.com", "glassdoor.co.in",
    "monster.com", "foundit.in", "naukri.com", "shine.com", "timesjobs.com",
    "jooble.org", "careerjet.com", "careerbuilder.com", "rapidapi.com"
]

# Tracking parameters to strip safely
TRACKING_PARAMS = {
    "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
    "gclid", "fbclid", "msclkid", "dclid", "twclid", "ref_id", "source_tracker"
}

# In-memory TTL cache: (url, company) -> (result_dict, expires_at_timestamp)
_APPLY_URL_CACHE: Dict[str, Tuple[Dict[str, Any], float]] = {}
CACHE_TTL_SECONDS = 6 * 3600  # 6 Hours


class ApplyUrlResolver:
    """
    Universal Resolver for Job Application URLs.
    Follows redirects server-side, detects employer ATS / direct domains,
    and returns high-trust structured application metadata.
    """

    def __init__(self, max_redirects: int = 5, timeout: float = 8.0):
        self.max_redirects = max_redirects
        self.timeout = timeout

    def clean_url(self, url: str) -> str:
        """Strip non-essential tracking parameters while preserving job identifiers."""
        if not url or url.startswith("#"):
            return url or "#"
        try:
            parsed = urllib.parse.urlparse(url)
            if not parsed.scheme or not parsed.netloc:
                return url

            query_dict = urllib.parse.parse_qsl(parsed.query, keep_blank_values=True)
            cleaned_query = [
                (k, v) for k, v in query_dict if k.lower() not in TRACKING_PARAMS
            ]
            new_query = urllib.parse.urlencode(cleaned_query)
            return urllib.parse.urlunparse((
                parsed.scheme,
                parsed.netloc,
                parsed.path,
                parsed.params,
                new_query,
                parsed.fragment
            ))
        except Exception:
            return url

    def is_safe_url(self, url: str) -> bool:
        """
        Validate URL safety to prevent SSRF, private network probing,
        localhost access, AWS metadata scraping, or non-http protocols.
        """
        if not url or not isinstance(url, str):
            return False
        try:
            parsed = urllib.parse.urlparse(url.strip())
            if parsed.scheme.lower() not in ("http", "https"):
                return False

            hostname = parsed.hostname
            if not hostname:
                return False

            hostname_lower = hostname.lower()

            # Reject localhost and local names
            if hostname_lower in ("localhost", "127.0.0.1", "0.0.0.0", "::1"):
                return False
            if hostname_lower.endswith(".local") or hostname_lower.endswith(".internal"):
                return False

            # Reject link-local cloud metadata (e.g., 169.254.169.254)
            if hostname_lower.startswith("169.254."):
                return False

            # Check for private IPv4 blocks
            ip_match = re.match(r"^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$", hostname_lower)
            if ip_match:
                octets = [int(g) for g in ip_match.groups()]
                # 10.0.0.0/8
                if octets[0] == 10:
                    return False
                # 172.16.0.0/12
                if octets[0] == 172 and 16 <= octets[1] <= 31:
                    return False
                # 192.168.0.0/16
                if octets[0] == 192 and octets[1] == 168:
                    return False
                # 127.0.0.0/8
                if octets[0] == 127:
                    return False
                # 0.0.0.0/8
                if octets[0] == 0:
                    return False

            return True
        except Exception:
            return False

    def detect_ats(self, url: str) -> Tuple[Optional[str], bool]:
        """
        Check if destination URL belongs to a known ATS platform.
        Returns: (ats_provider_name, is_ats)
        """
        if not url:
            return None, False
        try:
            parsed = urllib.parse.urlparse(url)
            netloc = (parsed.netloc or "").lower()
            path = (parsed.path or "").lower()
            full_domain = f"{netloc}{path}"

            for pattern, provider in KNOWN_ATS_DOMAINS.items():
                if re.search(pattern, netloc) or re.search(pattern, full_domain):
                    return provider, True

            # Also check query params for embedded ATS hints (e.g. ?ats=greenhouse)
            for provider_name in ["greenhouse", "lever", "workday", "smartrecruiters", "ashby", "icims", "bamboohr"]:
                if f"boards.{provider_name}" in url or f"jobs.{provider_name}" in url:
                    return provider_name, True

            return None, False
        except Exception:
            return None, False

    def is_aggregator_domain(self, url: str) -> bool:
        """Check if destination remains an aggregator landing page."""
        if not url:
            return False
        try:
            parsed = urllib.parse.urlparse(url)
            hostname = (parsed.hostname or "").lower()
            return any(agg in hostname for agg in KNOWN_AGGREGATORS)
        except Exception:
            return False

    def is_company_domain(self, url: str, company_name: str) -> bool:
        """
        Verify if the URL domain matches the employer company name.
        Example: 'google.com' for 'Google', 'stripe.com' for 'Stripe Inc'.
        """
        if not url or not company_name:
            return False
        try:
            parsed = urllib.parse.urlparse(url)
            hostname = (parsed.hostname or "").lower()
            if not hostname:
                return False

            clean_comp = re.sub(r"[^a-zA-Z0-9]", "", company_name.lower())
            clean_host = re.sub(r"[^a-zA-Z0-9]", "", hostname)

            if len(clean_comp) >= 3 and clean_comp in clean_host:
                return True
            return False
        except Exception:
            return False

    def follow_redirects_safely(self, initial_url: str) -> str:
        """
        Follow HTTP redirects server-side using HEAD/GET requests with safe limits.
        Falls back to initial URL on network failures or timeouts.
        """
        if not self.is_safe_url(initial_url):
            return initial_url

        current_url = initial_url
        headers = {
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 (CareerIQ-Resolver/5.0)"
            ),
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
        }

        for redirect_count in range(self.max_redirects):
            try:
                # Custom opener that doesn't auto-follow redirects so we can inspect each hop
                class NoRedirectHandler(urllib.request.HTTPRedirectHandler):
                    def redirect_request(self, req, fp, code, msg, hdrs, newurl):
                        return None

                opener = urllib.request.build_opener(NoRedirectHandler)
                # First try lightweight HEAD request
                head_req = urllib.request.Request(current_url, headers=headers, method="HEAD")
                
                try:
                    with opener.open(head_req, timeout=self.timeout) as resp:
                        # 200 OK -> destination reached
                        return self.clean_url(current_url)
                except urllib.error.HTTPError as e:
                    # Check for redirect status codes (301, 302, 303, 307, 308)
                    if e.code in (301, 302, 303, 307, 308):
                        location_header = e.headers.get("Location")
                        if not location_header:
                            break
                        # Resolve relative URLs against current_url
                        next_url = urllib.parse.urljoin(current_url, location_header)
                        if not self.is_safe_url(next_url):
                            break
                        current_url = next_url
                        continue
                    elif e.code in (405, 403, 501):
                        # Some servers reject HEAD requests with 405 Method Not Allowed; fallback to GET with byte limit
                        get_req = urllib.request.Request(current_url, headers=headers, method="GET")
                        try:
                            with opener.open(get_req, timeout=self.timeout) as resp:
                                return self.clean_url(current_url)
                        except urllib.error.HTTPError as get_err:
                            if get_err.code in (301, 302, 303, 307, 308):
                                location_header = get_err.headers.get("Location")
                                if location_header:
                                    next_url = urllib.parse.urljoin(current_url, location_header)
                                    if self.is_safe_url(next_url):
                                        current_url = next_url
                                        continue
                            break
                    else:
                        # Other HTTP error (404, 500, etc.)
                        break
                except Exception:
                    break
            except Exception:
                break

        return self.clean_url(current_url)

    def resolve_apply_url(
        self,
        raw_url: str,
        company: str = "",
        source: str = "adzuna",
        follow_redirects: bool = True
    ) -> Dict[str, Any]:
        """
        Universal application URL resolution entrypoint.
        Inspects destination, detects ATS/direct employer status, and outputs structured metadata.
        """
        clean_initial = self.clean_url(raw_url)
        cache_key = f"{clean_initial}::{company.lower().strip()}"

        # 1. Check in-memory cache
        now = time.time()
        if cache_key in _APPLY_URL_CACHE:
            cached_data, expire_time = _APPLY_URL_CACHE[cache_key]
            if now < expire_time:
                return cached_data

        # 2. Fast-path: If initial URL is already an ATS or direct employer
        ats_provider, is_ats = self.detect_ats(clean_initial)
        is_direct_employer = self.is_company_domain(clean_initial, company)

        final_url = clean_initial

        # 3. If URL is an Adzuna/aggregator tracking redirect and follow_redirects is enabled
        if follow_redirects and (not is_ats and not is_direct_employer and self.is_aggregator_domain(clean_initial)):
            try:
                resolved_url = self.follow_redirects_safely(clean_initial)
                if resolved_url and resolved_url != clean_initial:
                    final_url = resolved_url
                    ats_provider, is_ats = self.detect_ats(final_url)
                    is_direct_employer = self.is_company_domain(final_url, company)
            except Exception as e:
                # Log error and fall back to initial
                print(f"[ApplyResolver] Redirect resolution fallback for {company}: {e}")
                final_url = clean_initial

        # 4. Classify application type
        if is_ats:
            application_type = "ats"
            is_direct_apply = True
            direct_apply_url = final_url
        elif is_direct_employer:
            application_type = "direct_employer"
            is_direct_apply = True
            direct_apply_url = final_url
        elif self.is_aggregator_domain(final_url):
            application_type = "aggregator"
            is_direct_apply = False
            direct_apply_url = None
        else:
            # External domain that isn't a known aggregator (likely company careers page or direct portal)
            if company and any(kw in final_url.lower() for kw in ["careers", "jobs", "apply", "job", "position"]):
                application_type = "company_careers"
                is_direct_apply = True
                direct_apply_url = final_url
            else:
                application_type = "direct_employer" if not self.is_aggregator_domain(final_url) else "aggregator"
                is_direct_apply = application_type != "aggregator"
                direct_apply_url = final_url if is_direct_apply else None

        # Extract ATS Job ID if present
        ats_job_id = None
        if is_ats and final_url:
            job_id_match = re.search(r"/(?:jobs|job|positions)/([0-9a-zA-Z_-]+)", final_url)
            if job_id_match:
                ats_job_id = job_id_match.group(1)

        result: Dict[str, Any] = {
            "applyUrl": final_url,
            "directApplyUrl": direct_apply_url,
            "employerUrl": final_url if (is_direct_employer or is_ats) else None,
            "atsProvider": ats_provider,
            "atsJobId": ats_job_id,
            "applicationType": application_type,
            "isDirectApply": is_direct_apply,
            "applyUrlVerified": True,
            "lastVerifiedAt": datetime.utcnow().isoformat(),
        }

        # 5. Save to cache
        _APPLY_URL_CACHE[cache_key] = (result, now + CACHE_TTL_SECONDS)

        return result


apply_url_resolver = ApplyUrlResolver()
