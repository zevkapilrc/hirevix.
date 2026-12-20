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
    "instahyre.com", "internshala.com", "wellfound.com", "angel.co",
    "cutshort.io", "hirist.tech", "iimjobs.com", "naukri.com", "foundit.in",
    "shine.com", "timesjobs.com", "jobicy.com", "arbeitnow.com",
    "arbeitnow.co.uk", "arbeitnow.fr", "remotive.com",
    "indeed.com", "indeed.co.in", "indeed.co.uk",
    "ziprecruiter.com", "simplyhired.com", "glassdoor.com", "glassdoor.co.in",
    "monster.com", "jooble.org", "careerjet.com", "careerbuilder.com",
    "rapidapi.com", "linkedin.com"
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
        localhost access, cloud metadata scraping, or non-http protocols.
        Includes DNS resolution check against all private/loopback/reserved IP ranges.
        """
        import ipaddress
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
            if hostname_lower in ("localhost", "127.0.0.1", "0.0.0.0", "::1"):
                return False
            if hostname_lower.endswith(".local") or hostname_lower.endswith(".internal"):
                return False

            # Direct IP literal check (IPv4 & IPv6)
            try:
                ip_obj = ipaddress.ip_address(hostname_lower)
                if (
                    ip_obj.is_private
                    or ip_obj.is_loopback
                    or ip_obj.is_link_local
                    or ip_obj.is_multicast
                    or ip_obj.is_reserved
                    or ip_obj.is_unspecified
                ):
                    return False
                return True
            except ValueError:
                pass

            # DNS resolution check (reject hostnames resolving to private/internal IPs)
            try:
                infos = socket.getaddrinfo(hostname_lower, None, proto=socket.IPPROTO_TCP)
                for info in infos:
                    ip_str = info[4][0]
                    ip_obj = ipaddress.ip_address(ip_str)
                    if (
                        ip_obj.is_private
                        or ip_obj.is_loopback
                        or ip_obj.is_link_local
                        or ip_obj.is_multicast
                        or ip_obj.is_reserved
                        or ip_obj.is_unspecified
                    ):
                        return False
            except socket.gaierror:
                # Unresolvable host is not safely fetchable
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
        """Check if destination remains an aggregator landing page using exact/suffix match."""
        if not url:
            return False
        try:
            parsed = urllib.parse.urlparse(url)
            hostname = (parsed.hostname or "").lower().strip(".")
            if not hostname:
                return False
            return any(
                hostname == agg.lower() or hostname.endswith("." + agg.lower())
                for agg in KNOWN_AGGREGATORS
            )
        except Exception:
            return False

    def is_company_domain(self, url: str, company_name: str) -> bool:
        """
        Verify if the URL registered domain label matches the employer company name.
        Example: 'google.com' for 'Google', 'careers.stripe.com' for 'Stripe Inc'.
        """
        if not url or not company_name:
            return False
        try:
            parsed = urllib.parse.urlparse(url)
            hostname = (parsed.hostname or "").lower().strip(".")
            if not hostname or self.is_aggregator_domain(url):
                return False

            parts = hostname.split(".")
            # Check primary registered domain label (and second-level label for co.uk / co.in)
            labels = set()
            if len(parts) >= 2:
                labels.add(re.sub(r"[^a-z0-9]", "", parts[-2]))
            if len(parts) >= 3 and parts[-2] in ("co", "com", "org", "net", "gov", "ac"):
                labels.add(re.sub(r"[^a-z0-9]", "", parts[-3]))

            clean_comp = re.sub(r"[^a-z0-9]", "", company_name.lower())
            # Strip common legal suffixes
            clean_comp = re.sub(r"(inc|llc|ltd|limited|corp|corporation|pvt|private|plc|technologies|technology|tech|solutions|systems|services)$", "", clean_comp)
            if len(clean_comp) >= 3 and any(label == clean_comp or (len(label) >= 4 and clean_comp.startswith(label)) for label in labels):
                return True
            return False
        except Exception:
            return False

    def _extract_direct_link_from_html(self, current_url: str, html_chunk: str) -> Optional[str]:
        """Extract meta-refresh or external ATS/careers link from an aggregator HTML snippet."""
        meta_match = re.search(
            r'<meta[^>]+http-equiv=["\']?refresh["\']?[^>]+content=["\'][^"\']*url=([^"\'>\s]+)',
            html_chunk,
            re.IGNORECASE,
        )
        if meta_match:
            candidate = urllib.parse.urljoin(current_url, meta_match.group(1).strip())
            if self.is_safe_url(candidate) and not self.is_aggregator_domain(candidate):
                return self.clean_url(candidate)
        for href_match in re.finditer(r'href=["\'](https?://[^"\']+)["\']', html_chunk, re.IGNORECASE):
            cand = href_match.group(1).strip()
            if self.is_safe_url(cand) and not self.is_aggregator_domain(cand):
                _, is_ats_cand = self.detect_ats(cand)
                if is_ats_cand or any(k in cand.lower() for k in ("apply", "careers", "jobs.", "job/")):
                    return self.clean_url(cand)
        return None

    def follow_redirects_safely(self, initial_url: str) -> str:
        """
        Follow HTTP redirects server-side using HEAD/GET requests with safe limits.
        Returns empty string if initial URL is unsafe.
        """
        if not self.is_safe_url(initial_url):
            return ""

        current_url = initial_url
        headers = {
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 (Hirevix-Resolver/5.0)"
            ),
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
        }

        for _ in range(self.max_redirects):
            try:
                class NoRedirectHandler(urllib.request.HTTPRedirectHandler):
                    def redirect_request(self, req, fp, code, msg, hdrs, newurl):
                        return None

                opener = urllib.request.build_opener(NoRedirectHandler)
                head_req = urllib.request.Request(current_url, headers=headers, method="HEAD")

                try:
                    with opener.open(head_req, timeout=self.timeout) as resp:
                        if self.is_aggregator_domain(current_url):
                            try:
                                get_req = urllib.request.Request(current_url, headers=headers, method="GET")
                                with opener.open(get_req, timeout=self.timeout) as get_resp:
                                    html_chunk = get_resp.read(65536).decode("utf-8", errors="ignore")
                                    extracted = self._extract_direct_link_from_html(current_url, html_chunk)
                                    if extracted:
                                        return extracted
                            except Exception:
                                pass
                        return self.clean_url(current_url)
                except urllib.error.HTTPError as e:
                    if e.code in (301, 302, 303, 307, 308):
                        location_header = e.headers.get("Location")
                        if not location_header:
                            break
                        next_url = urllib.parse.urljoin(current_url, location_header)
                        if not self.is_safe_url(next_url):
                            break
                        current_url = next_url
                        continue
                    elif e.code in (405, 403, 501):
                        get_req = urllib.request.Request(current_url, headers=headers, method="GET")
                        try:
                            with opener.open(get_req, timeout=self.timeout) as resp:
                                if self.is_aggregator_domain(current_url):
                                    html_chunk = resp.read(65536).decode("utf-8", errors="ignore")
                                    extracted = self._extract_direct_link_from_html(current_url, html_chunk)
                                    if extracted:
                                        return extracted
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
        initial_safe = self.is_safe_url(clean_initial)

        # Reject invalid or unsafe schemes immediately (never fabricate or echo javascript:/data:)
        if not initial_safe or clean_initial in ("", "#"):
            return {
                "applyUrl": "",
                "directApplyUrl": None,
                "employerUrl": None,
                "atsProvider": None,
                "atsJobId": None,
                "applicationType": "unknown",
                "isDirectApply": False,
                "applyUrlVerified": False,
                "lastVerifiedAt": datetime.utcnow().isoformat(),
            }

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
        redirect_followed = False

        # 3. If URL is an Adzuna/aggregator tracking redirect and follow_redirects is enabled
        if follow_redirects and (not is_ats and not is_direct_employer and self.is_aggregator_domain(clean_initial)):
            try:
                resolved_url = self.follow_redirects_safely(clean_initial)
                if resolved_url and resolved_url != clean_initial and self.is_safe_url(resolved_url):
                    final_url = resolved_url
                    redirect_followed = True
                    ats_provider, is_ats = self.detect_ats(final_url)
                    is_direct_employer = self.is_company_domain(final_url, company)
            except Exception as e:
                print(f"[ApplyResolver] Redirect resolution fallback for {company}: {e}")
                final_url = clean_initial

        # 4. Classify application type honestly (never falsely claim direct_employer on unknown URLs)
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
            if company and any(kw in final_url.lower() for kw in ("/careers", "/jobs", "/apply", "/job/", "/position")):
                application_type = "company_careers"
                is_direct_apply = True
                direct_apply_url = final_url
            else:
                application_type = "external_listing"
                is_direct_apply = False
                direct_apply_url = None

        ats_job_id = None
        if is_ats and final_url:
            job_id_match = re.search(r"/(?:jobs|job|positions)/([0-9a-zA-Z_-]+)", final_url)
            if job_id_match:
                ats_job_id = job_id_match.group(1)

        url_verified = bool(
            self.is_safe_url(final_url)
            and (is_ats or is_direct_employer or redirect_followed)
        )

        result: Dict[str, Any] = {
            "applyUrl": final_url,
            "directApplyUrl": direct_apply_url,
            "employerUrl": final_url if (is_direct_employer or is_ats) else None,
            "atsProvider": ats_provider,
            "atsJobId": ats_job_id,
            "applicationType": application_type,
            "isDirectApply": is_direct_apply,
            "applyUrlVerified": url_verified,
            "lastVerifiedAt": datetime.utcnow().isoformat(),
        }

        # 5. Save to bounded cache (evict oldest entries when full)
        if len(_APPLY_URL_CACHE) >= 2048:
            expired_keys = [k for k, (_, exp) in _APPLY_URL_CACHE.items() if now >= exp]
            for k in expired_keys:
                _APPLY_URL_CACHE.pop(k, None)
            if len(_APPLY_URL_CACHE) >= 2048:
                for k in list(_APPLY_URL_CACHE.keys())[:256]:
                    _APPLY_URL_CACHE.pop(k, None)
        _APPLY_URL_CACHE[cache_key] = (result, now + CACHE_TTL_SECONDS)

        return result


apply_url_resolver = ApplyUrlResolver()
