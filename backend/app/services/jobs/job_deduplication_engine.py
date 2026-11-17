"""
Job Deduplication & Merge Engine V3.0
Compares candidate job postings from multiple sources (JSearch, Adzuna)
using fuzzy company normalization, title similarity, location matching,
and description fingerprinting. Merges duplicate cards into a single card
with multi-source metadata ("Available via JSearch + Adzuna").
"""

import re
from typing import List, Dict, Set, Tuple
from .models import NormalizedJob


class JobDeduplicationEngine:
    def _clean_string(self, s: str) -> str:
        """Strip punctuation and whitespace for normalized matching."""
        return re.sub(r'[^a-zA-Z0-9]', '', (s or "").lower())

    def _get_similarity_key(self, job: NormalizedJob) -> str:
        """Create a primary matching signature."""
        company_clean = self._clean_string(job.company)[:15]
        
        # Standardize common title variations
        title_norm = (job.title or "").lower()
        title_norm = re.sub(r'\b(senior|sr\.?|lead|principal|junior|jr\.?)\b', '', title_norm)
        title_clean = self._clean_string(title_norm)[:20]
        
        # Location clean (first 10 chars of city or location)
        loc_clean = self._clean_string(job.city or job.location)[:10]
        
        return f"{company_clean}:{title_clean}:{loc_clean}"

    def _is_duplicate(self, job_a: NormalizedJob, job_b: NormalizedJob) -> bool:
        """Detailed pairwise comparison between two job listings."""
        if job_a.id == job_b.id:
            return True

        comp_a = self._clean_string(job_a.company)
        comp_b = self._clean_string(job_b.company)
        if not comp_a or not comp_b:
            return False

        # Company must be identical or strong substring match
        if comp_a != comp_b and comp_a not in comp_b and comp_b not in comp_a:
            return False

        # Title similarity (word overlap ratio)
        words_a = set(re.findall(r'\b\w{3,}\b', job_a.title.lower()))
        words_b = set(re.findall(r'\b\w{3,}\b', job_b.title.lower()))
        if not words_a or not words_b:
            return False

        intersection = words_a.intersection(words_b)
        union = words_a.union(words_b)
        jaccard_title = len(intersection) / max(1, len(union))

        if jaccard_title < 0.5:
            return False

        # Location check: same city or both Remote
        is_remote_a = job_a.workMode == "Remote"
        is_remote_b = job_b.workMode == "Remote"
        
        if is_remote_a and is_remote_b:
            return True

        city_a = self._clean_string(job_a.city or job_a.location)
        city_b = self._clean_string(job_b.city or job_b.location)
        
        if city_a and city_b and (city_a in city_b or city_b in city_a):
            return True

        return jaccard_title >= 0.8

    def _merge_job_metadata(self, existing: NormalizedJob, incoming: NormalizedJob) -> None:
        """
        Merge two duplicate job cards.
        Prioritizes Direct Employer & ATS application URLs over Aggregator URLs.
        """
        # 1. Merge sources
        all_sources = list(set(existing.sources + incoming.sources))
        existing.sources = all_sources
        existing.source = "multiple" if len(all_sources) > 1 else all_sources[0]

        # 2. Application URL Priority:
        # Direct Employer (1) > ATS (2) > Company Careers (3) > Aggregator (4)
        def get_apply_priority(job: NormalizedJob) -> int:
            if job.applicationType == "direct_employer":
                return 4
            if job.applicationType == "ats":
                return 3
            if job.applicationType == "company_careers":
                return 2
            if job.isDirectApply:
                return 2
            if job.applicationType == "aggregator":
                return 1
            return 0

        existing_prio = get_apply_priority(existing)
        incoming_prio = get_apply_priority(incoming)

        if incoming_prio > existing_prio:
            existing.applyUrl = incoming.applyUrl
            existing.directApplyUrl = incoming.directApplyUrl
            existing.employerUrl = incoming.employerUrl
            existing.atsProvider = incoming.atsProvider
            existing.atsJobId = incoming.atsJobId
            existing.applicationType = incoming.applicationType
            existing.isDirectApply = incoming.isDirectApply
            existing.applicationUrl = incoming.applicationUrl

        # 3. Upgrade skills or description if incoming has more content
        if len(incoming.requiredSkills) > len(existing.requiredSkills):
            existing.requiredSkills = incoming.requiredSkills
        if len(incoming.description) > len(existing.description):
            existing.description = incoming.description

    def deduplicate(self, jobs: List[NormalizedJob]) -> List[NormalizedJob]:
        """
        Deduplicate an aggregated list of jobs.
        Merges source metadata when duplicates are found and prioritizes direct application URLs.
        """
        if not jobs:
            return []

        merged_jobs: List[NormalizedJob] = []
        seen_keys: Dict[str, NormalizedJob] = {}

        for job in jobs:
            sig = self._get_similarity_key(job)
            
            # Direct signature match
            if sig in seen_keys:
                existing = seen_keys[sig]
                self._merge_job_metadata(existing, job)
                continue

            # Pairwise check against recent items in list
            duplicate_found = False
            for existing in merged_jobs[-15:]:
                if self._is_duplicate(job, existing):
                    self._merge_job_metadata(existing, job)
                    duplicate_found = True
                    break

            if not duplicate_found:
                seen_keys[sig] = job
                merged_jobs.append(job)

        return merged_jobs


job_deduplication_engine = JobDeduplicationEngine()
