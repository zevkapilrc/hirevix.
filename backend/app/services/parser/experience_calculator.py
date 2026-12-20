"""
Accurate Experience & Date Calculation Service.

Capabilities:
- Normalizes month/year, numeric MM/YYYY, YYYY-MM, shortened apostrophe years (May '21),
  and open-ended current employment ("Present", "Current", "Till Date", "Now", "Ongoing").
- Detects invalid date spans (end_date < start_date).
- Merges overlapping professional employment intervals so parallel roles are NOT double-counted.
- Strictly separates professional experience from internships and academic/personal projects.
- Flags uncertain or missing dates cleanly without inventing timelines.
"""

from __future__ import annotations

import calendar
import datetime as dt
import re
from typing import Any, Dict, List, Optional, Tuple

from dateutil import parser as dateutil_parser

from .resume_profile_schema import ExperienceMetrics, NormalizedDateRange


MONTH_MAP = {
    "jan": 1, "january": 1,
    "feb": 2, "february": 2,
    "mar": 3, "march": 3,
    "apr": 4, "april": 4,
    "may": 5,
    "jun": 6, "june": 6,
    "jul": 7, "july": 7,
    "aug": 8, "august": 8,
    "sep": 9, "sept": 9, "september": 9,
    "oct": 10, "october": 10,
    "nov": 11, "november": 11,
    "dec": 12, "december": 12,
}

PRESENT_TOKENS = {
    "present", "current", "currently", "now", "ongoing", "till date", "to date", "today"
}

DATE_RANGE_REGEX = re.compile(
    r"(?P<start>(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*[\s.,'-]*\d{2,4})|(?:\d{1,2}[/-]\d{4})|(?:\d{4}[/-]\d{1,2})|(?:\b(?:19|20)\d{2}\b))"
    r"\s*(?:-|–|—|to|until|till)\s*"
    r"(?P<end>(?:present|current|currently|now|ongoing|till\s*date|to\s*date|today)|(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*[\s.,'-]*\d{2,4})|(?:\d{1,2}[/-]\d{4})|(?:\d{4}[/-]\d{1,2})|(?:\b(?:19|20)\d{2}\b))",
    re.IGNORECASE,
)


def _normalize_year(year_num: int) -> int:
    if year_num < 100:
        return 2000 + year_num if year_num <= 40 else 1900 + year_num
    return year_num


def parse_single_date(token: str, default_month: int = 1) -> Optional[Tuple[int, int]]:
    """Parse a single resume date string into (year, month) without guessing wildly."""
    if not token:
        return None
    cleaned = re.sub(r"\s+", " ", token.strip().replace("'", " ").replace("’", " ")).strip("., ")
    low = cleaned.lower()

    # 1. Pure 4-digit year
    m_year = re.fullmatch(r"(19|20)\d{2}", low)
    if m_year:
        return int(m_year.group(0)), default_month

    # 2. MM/YYYY or MM-YYYY
    m_my = re.fullmatch(r"(\d{1,2})[/-](\d{2,4})", low)
    if m_my:
        mon = int(m_my.group(1))
        yr = _normalize_year(int(m_my.group(2)))
        if 1 <= mon <= 12 and 1960 <= yr <= 2035:
            return yr, mon

    # 3. YYYY-MM or YYYY/MM
    m_ym = re.fullmatch(r"(\d{4})[/-](\d{1,2})", low)
    if m_ym:
        yr = int(m_ym.group(1))
        mon = int(m_ym.group(2))
        if 1 <= mon <= 12 and 1960 <= yr <= 2035:
            return yr, mon

    # 4. MonthName YYYY or MonthName YY
    m_mname = re.fullmatch(r"([a-z]+)\.?\s+(\d{2,4})", low)
    if m_mname and m_mname.group(1) in MONTH_MAP:
        mon = MONTH_MAP[m_mname.group(1)]
        yr = _normalize_year(int(m_mname.group(2)))
        if 1960 <= yr <= 2035:
            return yr, mon

    # 5. dateutil safe parse
    try:
        parsed = dateutil_parser.parse(cleaned, fuzzy=False)
        if 1960 <= parsed.year <= 2035:
            return parsed.year, parsed.month
    except Exception:
        pass

    return None


def _ym_to_month_index(ym: Tuple[int, int]) -> int:
    return ym[0] * 12 + (ym[1] - 1)


def _format_ym(ym: Tuple[int, int]) -> str:
    return f"{ym[0]:04d}-{ym[1]:02d}"


def extract_date_range(text: str, reference_date: Optional[dt.date] = None) -> NormalizedDateRange:
    """Extract and validate a date range from an experience/project header line."""
    ref = reference_date or dt.date.today()
    match = DATE_RANGE_REGEX.search(text or "")
    if not match:
        return NormalizedDateRange(
            raw_text=None,
            is_valid=True,
            uncertainty_flag="missing_date_range",
        )

    raw = match.group(0).strip()
    start_raw = match.group("start").strip()
    end_raw = match.group("end").strip()
    end_low = re.sub(r"\s+", " ", end_raw.lower())

    start_ym = parse_single_date(start_raw, default_month=1)
    is_current = end_low in PRESENT_TOKENS
    if is_current:
        end_ym = (ref.year, ref.month)
    else:
        # Year-only end assumes December if start was year-only, else June conservative midpoint
        default_end_month = 12 if re.fullmatch(r"(19|20)\d{2}", end_raw.strip()) else 1
        end_ym = parse_single_date(end_raw, default_month=default_end_month)

    if not start_ym or not end_ym:
        return NormalizedDateRange(
            raw_text=raw,
            start_date=_format_ym(start_ym) if start_ym else None,
            end_date=_format_ym(end_ym) if end_ym else None,
            is_current=is_current,
            is_valid=False,
            uncertainty_flag="unparseable_date",
        )

    start_idx = _ym_to_month_index(start_ym)
    end_idx = _ym_to_month_index(end_ym)

    if end_idx < start_idx:
        return NormalizedDateRange(
            raw_text=raw,
            start_date=_format_ym(start_ym),
            end_date=_format_ym(end_ym),
            is_current=is_current,
            duration_months=0,
            is_valid=False,
            uncertainty_flag="invalid_date_order_end_before_start",
        )

    # Inclusive month span (e.g., Jan 2022 - Dec 2022 -> 12 months, min 1 month for same-month role)
    duration_months = max(1, (end_idx - start_idx) + 1)
    uncertainty = None
    if re.fullmatch(r"(19|20)\d{2}", start_raw.strip()):
        uncertainty = "year_only_precision"

    return NormalizedDateRange(
        raw_text=raw,
        start_date=_format_ym(start_ym),
        end_date="Present" if is_current else _format_ym(end_ym),
        is_current=is_current,
        duration_months=duration_months,
        is_valid=True,
        uncertainty_flag=uncertainty,
    )


def merge_intervals(intervals: List[Tuple[int, int]]) -> Tuple[int, List[Tuple[int, int]]]:
    """
    Merge inclusive month intervals [(start_idx, end_idx), ...] so overlapping roles
    are never double-counted. Returns (total_unique_months, overlapping_pairs_detected).
    """
    if not intervals:
        return 0, []

    ordered = sorted(intervals, key=lambda x: (x[0], x[1]))
    merged: List[List[int]] = [[ordered[0][0], ordered[0][1]]]
    overlaps: List[Tuple[int, int]] = []

    for s, e in ordered[1:]:
        prev_s, prev_e = merged[-1]
        if s <= prev_e:
            overlap_start = s
            overlap_end = min(prev_e, e)
            overlaps.append((overlap_start, overlap_end))
            merged[-1][1] = max(prev_e, e)
        else:
            merged.append([s, e])

    total_months = sum((e - s + 1) for s, e in merged)
    return total_months, overlaps


class ExperienceCalculator:
    """Computes validated non-overlapping work experience separate from projects & internships."""

    INTERNSHIP_KEYWORDS = re.compile(r"\b(intern|internship|trainee|apprentice|co-op|summer analyst)\b", re.IGNORECASE)

    def classify_entry_type(self, title: Optional[str], section_name: str, raw_block: str = "") -> str:
        if section_name == "internships":
            return "internship"
        combined = f"{title or ''} {raw_block}".strip()
        if self.INTERNSHIP_KEYWORDS.search(title or "") or (
            section_name != "experience" and self.INTERNSHIP_KEYWORDS.search(combined)
        ):
            return "internship"
        if section_name in {"projects", "education"}:
            return "unclear"
        return "professional"

    def compute_metrics(
        self,
        experience_entries: List[Dict[str, Any]],
        project_count: int = 0,
        reference_date: Optional[dt.date] = None,
    ) -> ExperienceMetrics:
        prof_intervals: List[Tuple[int, int]] = []
        intern_intervals: List[Tuple[int, int]] = []
        invalid_flags: List[str] = []
        uncertain_flags: List[str] = []

        for raw_entry in experience_entries:
            entry = raw_entry.model_dump() if hasattr(raw_entry, "model_dump") else dict(raw_entry)
            title = entry.get("job_title") or entry.get("title") or ""
            org = entry.get("organization") or entry.get("company") or ""
            section_name = entry.get("section", "experience")
            header_text = (
                entry.get("date_raw")
                or entry.get("raw_header")
                or entry.get("supporting_evidence")
                or f"{title} {org} {entry.get('start_date') or ''} - {entry.get('end_date') or ''}"
            )

            dr = extract_date_range(header_text, reference_date=reference_date)
            if not dr.is_valid:
                invalid_flags.append(f"{title or 'Role'}: {dr.uncertainty_flag} ({dr.raw_text})")
                continue

            if dr.uncertainty_flag:
                uncertain_flags.append(f"{title or 'Role'}: {dr.uncertainty_flag}")

            if dr.start_date and (dr.end_date or dr.is_current):
                s_ym = parse_single_date(dr.start_date)
                e_ym = (
                    (reference_date.year, reference_date.month)
                    if reference_date and dr.is_current
                    else (
                        (dt.date.today().year, dt.date.today().month)
                        if dr.is_current
                        else parse_single_date(dr.end_date or "")
                    )
                )
                if s_ym and e_ym:
                    interval = (_ym_to_month_index(s_ym), _ym_to_month_index(e_ym))
                    entry_type = entry.get("entry_type") or self.classify_entry_type(title, section_name, header_text)
                    if entry_type == "internship":
                        intern_intervals.append(interval)
                    elif entry_type == "professional":
                        prof_intervals.append(interval)

        total_prof_months, raw_overlaps = merge_intervals(prof_intervals)
        total_intern_months, _ = merge_intervals(intern_intervals)

        overlapping_periods = [
            {
                "overlap_months": (oe - os_idx + 1),
                "start": f"{os_idx // 12:04d}-{(os_idx % 12) + 1:02d}",
                "end": f"{oe // 12:04d}-{(oe % 12) + 1:02d}",
            }
            for os_idx, oe in raw_overlaps
        ]

        return ExperienceMetrics(
            total_professional_months=total_prof_months,
            total_professional_years=round(total_prof_months / 12.0, 2),
            internship_months=total_intern_months,
            project_count=project_count,
            overlapping_periods=overlapping_periods,
            invalid_date_flags=invalid_flags,
            uncertain_date_flags=uncertain_flags,
            calculated_from_entries=len(experience_entries),
        )


experience_calculator = ExperienceCalculator()
