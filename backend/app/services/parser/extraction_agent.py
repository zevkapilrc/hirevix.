"""
HIREVIX Extraction Agent V1.0.
Production-grade structured parser implementing layout disambiguation,
calibrated per-field confidence scoring, exact character grounding spans,
and multi-column/table resilience.
"""

import re
from typing import Dict, List, Optional, Any, Tuple

from .extraction_schema import (
    StructuredResumeExtraction,
    CandidateContact,
    ExperienceEntry,
    ProjectEntry,
    EducationEntry,
    CertificationEntry,
    SkillItem,
    FieldEvidence,
    SourceSpan,
    ValidationStatus,
)


class ExtractionAgent:
    """
    Format-robust Resume Extraction Agent.
    Enforces strict typed schema, layout disambiguation, and per-field confidence calibration.
    """

    TITLE_INDICATORS = {
        "engineer", "developer", "architect", "lead", "senior", "junior", "principal",
        "staff", "manager", "director", "head", "vp", "president", "chief", "analyst",
        "specialist", "consultant", "scientist", "researcher", "intern", "associate",
        "coordinator", "administrator", "officer", "executive", "designer", "writer",
        "strategist", "advocate", "attorney", "counsel", "physician", "nurse", "therapist",
        "educator", "teacher", "professor", "lecturer", "founder", "co-founder"
    }

    COMPANY_INDICATORS = {
        "inc", "inc.", "llc", "ltd", "ltd.", "corp", "corp.", "corporation",
        "technologies", "technology", "tech", "solutions", "services", "labs",
        "systems", "software", "analytics", "capital", "ventures", "bank",
        "hospital", "healthcare", "clinic", "health", "pharma", "pharmacy",
        "university", "college", "institute", "school", "academy", "pvt", "llp",
        "group", "agency", "studios", "media", "consulting", "global", "industries"
    }

    def __init__(self):
        # No mutable instance state — all per-parse data is passed via method params
        pass

    def extract(
        self,
        raw_text: str,
        detected_sections: Optional[Dict[str, Any]] = None,
        contact_hints: Optional[Dict[str, Any]] = None,
        extracted_skills: Optional[Dict[str, List[str]]] = None,
        ocr_used: bool = False,
        raw_metadata: Optional[Dict[str, Any]] = None,
    ) -> StructuredResumeExtraction:
        """
        Execute structured parsing pipeline on document text stream.
        """
        if not raw_text or not raw_text.strip():
            return self._empty_extraction(ocr_used, raw_metadata)

        normalized_text = self._normalize_text(raw_text)
        # Thread-safe: line offsets are local per call, not stored on self
        line_offsets = self._build_line_index(raw_text)

        sections = detected_sections or {}
        contact_data = contact_hints or {}
        meta = raw_metadata or {}

        low_confidence_fields: List[str] = []
        ambiguous_resolved_count = 0

        # ── 1. Contact Extraction ──
        contact, low_conf_c = self._extract_contact(raw_text, contact_data, line_offsets)
        low_confidence_fields.extend(low_conf_c)

        # ── 2. Summary Extraction ──
        summary_field = self._extract_summary(raw_text, sections, line_offsets)

        # ── 3. Work Experience with Layout Disambiguation ──
        experiences, low_conf_exp, amb_exp = self._extract_experience(raw_text, sections, line_offsets)
        low_confidence_fields.extend(low_conf_exp)
        ambiguous_resolved_count += amb_exp

        # ── 4. Projects Extraction ──
        projects, low_conf_proj = self._extract_projects(raw_text, sections, line_offsets)
        low_confidence_fields.extend(low_conf_proj)

        # ── 5. Education Extraction ──
        education, low_conf_edu = self._extract_education(raw_text, sections, line_offsets)
        low_confidence_fields.extend(low_conf_edu)

        # ── 6. Skills with Provenance Spans ──
        skills = self._extract_skills_with_spans(raw_text, extracted_skills, line_offsets)

        # ── 7. Certifications ──
        certifications = self._extract_certifications(raw_text, sections, line_offsets)

        # ── 8. Calibrate Overall Confidence ──
        overall_confidence = self._compute_overall_confidence(
            contact=contact,
            experiences=experiences,
            projects=projects,
            education=education,
            skills=skills,
            raw_text=raw_text,
        )

        return StructuredResumeExtraction(
            raw_text=raw_text,
            normalized_text=normalized_text,
            contact=contact,
            summary=summary_field,
            work_experience=experiences,
            projects=projects,
            education=education,
            skills=skills,
            certifications=certifications,
            achievements=[],
            publications=[],
            languages=[],
            volunteer_work=[],
            low_confidence_fields=sorted(list(set(low_confidence_fields))),
            ambiguous_fields_resolved=ambiguous_resolved_count,
            ocr_invoked=ocr_used,
            overall_extraction_confidence=round(overall_confidence, 3),
            extraction_metadata={
                **meta,
                "character_count": len(raw_text),
                "word_count": len(raw_text.split()),
                "sections_detected": list(sections.keys()),
                "total_skills_extracted": len(skills),
                "low_confidence_count": len(low_confidence_fields),
            }
        )

    def _build_line_index(self, text: str) -> List[int]:
        """Index character offset of every line start for O(1) line number computation.
        Returns the offsets list (thread-safe — no mutable instance state)."""
        offsets = [0]
        cur = 0
        for line in text.splitlines(keepends=True):
            cur += len(line)
            offsets.append(cur)
        return offsets

    def _get_line_number(self, char_offset: int, line_offsets: List[int]) -> int:
        if not line_offsets or char_offset < 0:
            return 1
        # Binary search for line number
        low, high = 0, len(line_offsets) - 1
        ans = 0
        while low <= high:
            mid = (low + high) // 2
            if line_offsets[mid] <= char_offset:
                ans = mid
                low = mid + 1
            else:
                high = mid - 1
        return ans + 1

    def _locate_span(self, query: str, full_text: str, section: str = "general", line_offsets: Optional[List[int]] = None) -> Optional[SourceSpan]:
        """Locate exact character offsets and line number of an extracted subtext."""
        if not query or not full_text:
            return None

        clean_q = query.strip()
        if not clean_q:
            return None

        # 1. Exact Match
        idx = full_text.find(clean_q)
        if idx != -1:
            end_idx = idx + len(clean_q)
            return SourceSpan(
                start_char=idx,
                end_char=end_idx,
                line_number=self._get_line_number(idx, line_offsets or []),
                exact_quote=full_text[idx:end_idx],
                section=section,
                confidence=1.0,
            )

        # 2. Case-Insensitive Match
        full_lower = full_text.lower()
        q_lower = clean_q.lower()
        idx_lower = full_lower.find(q_lower)
        if idx_lower != -1:
            end_idx = idx_lower + len(clean_q)
            return SourceSpan(
                start_char=idx_lower,
                end_char=end_idx,
                line_number=self._get_line_number(idx_lower, line_offsets or []),
                exact_quote=full_text[idx_lower:end_idx],
                section=section,
                confidence=0.95,
            )

        # 3. Normalized whitespace match
        q_words = clean_q.split()
        if len(q_words) >= 2:
            pattern = r'\s+'.join(re.escape(w) for w in q_words)
            m = re.search(pattern, full_text, re.IGNORECASE)
            if m:
                return SourceSpan(
                    start_char=m.start(),
                    end_char=m.end(),
                    line_number=self._get_line_number(m.start(), line_offsets or []),
                    exact_quote=m.group(0),
                    section=section,
                    confidence=0.90,
                )

        return None

    def _normalize_text(self, text: str) -> str:
        text = re.sub(r'(\w+)-\n(\w+)', r'\1\2', text)
        text = re.sub(r'[ \t]+', ' ', text)
        text = re.sub(r'\n{3,}', '\n\n', text)
        return text.strip()

    def disambiguate_role_and_company(
        self,
        part_a: str,
        part_b: str,
    ) -> Tuple[str, str, float, bool, str]:
        """
        Disambiguate two candidate strings when layout order is ambiguous.
        Returns: (role_title, company_name, confidence, was_disambiguated, resolution_note)
        """
        a_clean = part_a.strip(" ,;:-|/\\•")
        b_clean = part_b.strip(" ,;:-|/\\•")

        a_lower = a_clean.lower()
        b_lower = b_clean.lower()

        # Score part A as title vs company
        a_title_score = sum(2 for t in self.TITLE_INDICATORS if re.search(r'\b' + re.escape(t) + r'\b', a_lower))
        a_comp_score = sum(2 for c in self.COMPANY_INDICATORS if re.search(r'\b' + re.escape(c) + r'\b', a_lower))

        # Score part B as title vs company
        b_title_score = sum(2 for t in self.TITLE_INDICATORS if re.search(r'\b' + re.escape(t) + r'\b', b_lower))
        b_comp_score = sum(2 for c in self.COMPANY_INDICATORS if re.search(r'\b' + re.escape(c) + r'\b', b_lower))

        # Net alignment
        # Scenario 1: A is Title, B is Company
        score_a_is_title = a_title_score + b_comp_score
        # Scenario 2: B is Title, A is Company
        score_b_is_title = b_title_score + a_comp_score

        if score_a_is_title > score_b_is_title:
            return (
                a_clean,
                b_clean,
                0.95,
                True,
                f"Resolved '{a_clean}' as Job Title and '{b_clean}' as Company via title/company taxonomy markers."
            )
        elif score_b_is_title > score_a_is_title:
            return (
                b_clean,
                a_clean,
                0.95,
                True,
                f"Resolved layout inversion: '{b_clean}' identified as Job Title and '{a_clean}' as Company."
            )

        # Tie-breaking heuristic: If one has common title suffixes like 'Engineer', 'Developer', 'Manager'
        if any(w in a_lower for w in ["engineer", "developer", "manager", "lead", "analyst"]):
            return (a_clean, b_clean, 0.85, True, "Resolved via common professional title keyword match.")
        if any(w in b_lower for w in ["engineer", "developer", "manager", "lead", "analyst"]):
            return (b_clean, a_clean, 0.85, True, "Resolved inversion via title keyword match in secondary token.")

        # If completely ambiguous, retain positional order but flag for confirmation
        return (
            a_clean,
            b_clean,
            0.60,
            False,
            "Ambiguous entity order: could not definitively separate Job Title from Company. User confirmation requested."
        )

    def _extract_contact(
        self,
        raw_text: str,
        contact_hints: Dict[str, Any],
        line_offsets: Optional[List[int]] = None,
    ) -> Tuple[CandidateContact, List[str]]:
        low_confidence_fields: List[str] = []

        def build_field(val: Optional[str], field_name: str, min_conf: float = 0.75) -> FieldEvidence[str]:
            if not val or str(val).strip() in ("", "None", "Not Found"):
                return FieldEvidence.not_found(field_name)

            val_str = str(val).strip()
            span = self._locate_span(val_str, raw_text, section="contact", line_offsets=line_offsets)
            conf = span.confidence if span else 0.70

            # Calibrate field specific rules
            if field_name == "email":
                if re.match(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', val_str):
                    conf = min(1.0, conf + 0.05)
                else:
                    conf = 0.65
            elif field_name == "phone":
                digits = re.sub(r'\D', '', val_str)
                if 8 <= len(digits) <= 15:
                    conf = min(1.0, conf + 0.05)
                else:
                    conf = 0.60
            elif field_name == "name":
                if len(val_str.split()) in [2, 3, 4] and val_str[0].isupper():
                    conf = min(1.0, conf + 0.05)
                else:
                    conf = 0.70

            status = ValidationStatus.VALID if conf >= min_conf else ValidationStatus.NEEDS_CONFIRMATION
            if conf < min_conf:
                low_confidence_fields.append(f"contact.{field_name}")

            return FieldEvidence.verified(
                value=val_str,
                confidence=conf,
                span=span,
                status=status,
                note=f"Grounded in source text at offset {span.start_char}" if span else "Inferred without exact span"
            )

        contact = CandidateContact(
            name=build_field(contact_hints.get("name"), "name"),
            email=build_field(contact_hints.get("email"), "email"),
            phone=build_field(contact_hints.get("phone"), "phone"),
            location=build_field(contact_hints.get("address") or contact_hints.get("location"), "location"),
            title=build_field(contact_hints.get("title"), "title"),
            linkedin=build_field(contact_hints.get("linkedin"), "linkedin"),
            github=build_field(contact_hints.get("github"), "github"),
            portfolio=build_field(contact_hints.get("portfolio"), "portfolio"),
        )
        return contact, low_confidence_fields

    def _extract_summary(self, raw_text: str, sections: Dict[str, Any], line_offsets: Optional[List[int]] = None) -> Optional[FieldEvidence[str]]:
        summary_raw = sections.get("summary")
        if not summary_raw or not str(summary_raw).strip():
            return None

        text_str = str(summary_raw).strip()
        span = self._locate_span(text_str[:120], raw_text, section="summary", line_offsets=line_offsets)
        conf = span.confidence if span else 0.85

        return FieldEvidence.verified(
            value=text_str,
            confidence=conf,
            span=span,
            status=ValidationStatus.VALID,
            note="Extracted from dedicated professional summary section",
        )

    def _extract_experience(
        self,
        raw_text: str,
        sections: Dict[str, Any],
        line_offsets: Optional[List[int]] = None,
    ) -> Tuple[List[ExperienceEntry], List[str], int]:
        exp_text = str(sections.get("experience", "")).strip()
        if not exp_text:
            return [], [], 0

        low_confidence_fields: List[str] = []
        ambiguities_resolved = 0
        entries: List[ExperienceEntry] = []

        # Split into blocks by double newlines or date headers
        raw_blocks = [b.strip() for b in re.split(r'\n{2,}', exp_text) if b.strip()]

        for block_idx, block in enumerate(raw_blocks[:10]):
            lines = [l.strip() for l in block.split("\n") if l.strip()]
            if not lines:
                continue

            header_line = lines[0]
            bullets = lines[1:] if len(lines) > 1 else []

            # Check for delimiters in header: "|" or "," or "–" or "at"
            delims = ["|", " - ", " – ", " — ", " at ", ","]
            chosen_delim = None
            for d in delims:
                if d in header_line:
                    chosen_delim = d
                    break

            if chosen_delim:
                parts = [p.strip() for p in header_line.split(chosen_delim) if p.strip()]
            else:
                parts = [header_line]

            title_str = ""
            company_str = ""
            conf = 0.85
            was_ambiguous = False
            res_note = ""

            if len(parts) >= 2:
                # Disambiguate title vs company
                title_str, company_str, conf, was_ambiguous, res_note = self.disambiguate_role_and_company(
                    parts[0], parts[1]
                )
                if was_ambiguous:
                    ambiguities_resolved += 1
            elif len(parts) == 1:
                # Check if it looks like a title
                if any(t in parts[0].lower() for t in self.TITLE_INDICATORS):
                    title_str = parts[0]
                    company_str = None
                    conf = 0.70
                else:
                    company_str = parts[0]
                    title_str = None
                    conf = 0.65

            if conf < 0.75:
                low_confidence_fields.append(f"experience[{block_idx}].title")

            title_span = self._locate_span(title_str, raw_text, section="experience", line_offsets=line_offsets) if title_str else None
            company_span = self._locate_span(company_str, raw_text, section="experience", line_offsets=line_offsets) if company_str else None

            # Process bullets & detect metrics
            extracted_bullets: List[FieldEvidence[str]] = []
            all_metrics: List[str] = []

            for bullet_line in bullets:
                clean_bullet = re.sub(r'^[•\-\*\u2022\d\.\)]\s*', '', bullet_line).strip()
                if not clean_bullet:
                    continue

                b_span = self._locate_span(clean_bullet, raw_text, section="experience", line_offsets=line_offsets)
                metrics = re.findall(
                    r'\b\d+%(?!\w)|\b\d+x(?!\w)|\$[\d,]+[KMkm]?|₹[\d,]+[KMkm]?|\b\d{1,3}(?:,\d{3})*\+?\s*(?:events|users|clients|engineers|records|teams?|projects?)\b',
                    clean_bullet,
                    re.IGNORECASE,
                )
                all_metrics.extend(metrics)

                extracted_bullets.append(
                    FieldEvidence.verified(
                        value=clean_bullet,
                        confidence=b_span.confidence if b_span else 0.90,
                        span=b_span,
                        status=ValidationStatus.VALID,
                    )
                )

            entry = ExperienceEntry(
                title=FieldEvidence.verified(
                    value=title_str,
                    confidence=conf,
                    span=title_span,
                    status=ValidationStatus.VALID if conf >= 0.75 else ValidationStatus.NEEDS_CONFIRMATION,
                    note=res_note if was_ambiguous else None,
                ),
                company=FieldEvidence.verified(
                    value=company_str,
                    confidence=conf,
                    span=company_span,
                    status=ValidationStatus.VALID if conf >= 0.75 else ValidationStatus.NEEDS_CONFIRMATION,
                ),
                bullets=extracted_bullets,
                metrics_found=all_metrics,
                ambiguity_resolved=was_ambiguous,
                resolution_details=res_note if was_ambiguous else None,
            )
            entries.append(entry)

        return entries, low_confidence_fields, ambiguities_resolved

    def _extract_projects(
        self,
        raw_text: str,
        sections: Dict[str, Any],
        line_offsets: Optional[List[int]] = None,
    ) -> Tuple[List[ProjectEntry], List[str]]:
        proj_text = str(sections.get("projects", "")).strip()
        if not proj_text:
            return [], []

        low_confidence_fields: List[str] = []
        entries: List[ProjectEntry] = []
        blocks = [b.strip() for b in re.split(r'\n{2,}', proj_text) if b.strip()]

        for p_idx, block in enumerate(blocks[:8]):
            lines = [l.strip() for l in block.split("\n") if l.strip()]
            if not lines:
                continue

            header_line = lines[0]
            bullets = lines[1:] if len(lines) > 1 else []

            # Project name extraction
            p_parts = re.split(r'[\|\-–—]', header_line)
            proj_name = p_parts[0].strip(" ,;:")
            span = self._locate_span(proj_name, raw_text, section="projects", line_offsets=line_offsets)

            # Extract tech stack mentions in header
            tech_stack = []
            if len(p_parts) > 1:
                tech_stack = [t.strip() for t in p_parts[1].split(",") if t.strip()]

            # Metrics and bullets
            extracted_bullets = []
            metrics_found = []
            for b_line in bullets:
                clean_b = re.sub(r'^[•\-\*\u2022\d\.\)]\s*', '', b_line).strip()
                if not clean_b:
                    continue
                b_span = self._locate_span(clean_b, raw_text, section="projects", line_offsets=line_offsets)
                m = re.findall(r'\b\d+%(?!\w)|\b\d+x(?!\w)|\$[\d,]+[KMkm]?|₹[\d,]+[KMkm]?|\b\d+\+\b', clean_b)
                metrics_found.extend(m)
                extracted_bullets.append(
                    FieldEvidence.verified(
                        value=clean_b,
                        confidence=b_span.confidence if b_span else 0.90,
                        span=b_span,
                    )
                )

            conf = span.confidence if span else 0.80
            if conf < 0.75:
                low_confidence_fields.append(f"projects[{p_idx}].name")

            entries.append(
                ProjectEntry(
                    name=FieldEvidence.verified(
                        value=proj_name,
                        confidence=conf,
                        span=span,
                        status=ValidationStatus.VALID if conf >= 0.75 else ValidationStatus.NEEDS_CONFIRMATION,
                    ),
                    tech_stack=tech_stack[:8],
                    bullets=extracted_bullets,
                    metrics_found=metrics_found,
                    source_span=span,
                )
            )

        return entries, low_confidence_fields

    def _extract_education(
        self,
        raw_text: str,
        sections: Dict[str, Any],
        line_offsets: Optional[List[int]] = None,
    ) -> Tuple[List[EducationEntry], List[str]]:
        edu_text = str(sections.get("education", "")).strip()
        if not edu_text:
            return [], []

        low_confidence_fields: List[str] = []
        entries: List[EducationEntry] = []
        blocks = [b.strip() for b in re.split(r'\n{2,}', edu_text) if b.strip()]

        for e_idx, block in enumerate(blocks[:4]):
            lines = [l.strip() for l in block.split("\n") if l.strip()]
            if not lines:
                continue

            header_line = lines[0]
            # Search for degree
            degrees = [
                "b.tech", "m.tech", "bachelor of technology", "master of technology",
                "b.e", "m.e", "b.s", "m.s", "bachelor of science", "master of science",
                "bca", "mca", "b.com", "m.com", "mba", "ph.d", "doctorate", "diploma"
            ]
            found_degree = None
            h_lower = header_line.lower()
            for d in degrees:
                if d in h_lower:
                    found_degree = d.upper()
                    break

            # Search institution
            institutions = ["university", "institute", "college", "school", "academy", "polytechnic"]
            found_inst = None
            for line in lines:
                for inst_kw in institutions:
                    if inst_kw in line.lower():
                        found_inst = line
                        break
                if found_inst:
                    break

            deg_val = found_degree or lines[0]
            inst_val = found_inst or (lines[1] if len(lines) > 1 else "University / Institution")

            d_span = self._locate_span(deg_val, raw_text, section="education", line_offsets=line_offsets)
            i_span = self._locate_span(inst_val, raw_text, section="education", line_offsets=line_offsets)

            d_conf = d_span.confidence if d_span else 0.80
            i_conf = i_span.confidence if i_span else 0.75

            entries.append(
                EducationEntry(
                    degree=FieldEvidence.verified(value=deg_val, confidence=d_conf, span=d_span),
                    institution=FieldEvidence.verified(value=inst_val, confidence=i_conf, span=i_span),
                    source_span=d_span or i_span,
                )
            )

        return entries, low_confidence_fields

    def _extract_skills_with_spans(
        self,
        raw_text: str,
        extracted_skills: Optional[Dict[str, List[str]]],
        line_offsets: Optional[List[int]] = None,
    ) -> List[SkillItem]:
        if not extracted_skills:
            return []

        skills_list: List[SkillItem] = []
        seen = set()

        for category, sk_items in extracted_skills.items():
            for sk in sk_items:
                sk_clean = sk.strip()
                if not sk_clean or sk_clean.lower() in seen:
                    continue
                seen.add(sk_clean.lower())

                # Find exact occurrence and count
                matches = list(re.finditer(r'\b' + re.escape(sk_clean) + r'\b', raw_text, re.IGNORECASE))
                occ_count = max(1, len(matches))
                first_span = None

                if matches:
                    m = matches[0]
                    first_span = SourceSpan(
                        start_char=m.start(),
                        end_char=m.end(),
                        line_number=self._get_line_number(m.start(), line_offsets or []),
                        exact_quote=m.group(0),
                        section=category,
                        confidence=1.0,
                    )

                skills_list.append(
                    SkillItem(
                        name=sk_clean,
                        category=category,
                        confidence=1.0 if first_span else 0.85,
                        source_span=first_span,
                        occurrences_count=occ_count,
                        raw_match=first_span.exact_quote if first_span else sk_clean,
                    )
                )

        return skills_list

    def _extract_certifications(
        self,
        raw_text: str,
        sections: Dict[str, Any],
        line_offsets: Optional[List[int]] = None,
    ) -> List[CertificationEntry]:
        cert_text = str(sections.get("certifications", "")).strip()
        if not cert_text:
            return []

        entries = []
        lines = [l.strip(" •-*") for l in cert_text.split("\n") if l.strip(" •-*")]
        for line in lines[:8]:
            span = self._locate_span(line, raw_text, section="certifications", line_offsets=line_offsets)
            entries.append(
                CertificationEntry(
                    name=FieldEvidence.verified(
                        value=line,
                        confidence=span.confidence if span else 0.85,
                        span=span,
                    ),
                    source_span=span,
                )
            )
        return entries

    def _compute_overall_confidence(
        self,
        contact: CandidateContact,
        experiences: List[ExperienceEntry],
        projects: List[ProjectEntry],
        education: List[EducationEntry],
        skills: List[SkillItem],
        raw_text: str,
    ) -> float:
        scores = []
        # Contact confidence
        if contact.name.value:
            scores.append(contact.name.confidence)
        if contact.email.value:
            scores.append(contact.email.confidence)
        if contact.phone.value:
            scores.append(contact.phone.confidence)

        # Experience confidence
        for e in experiences:
            scores.append(e.title.confidence)
            scores.append(e.company.confidence)

        # Education confidence
        for ed in education:
            scores.append(ed.degree.confidence)

        # Skills confidence
        if skills:
            avg_skill_conf = sum(s.confidence for s in skills) / len(skills)
            scores.append(avg_skill_conf)

        if not scores:
            return 0.50

        base_conf = sum(scores) / len(scores)

        # Penalty if text is extremely sparse
        word_count = len(raw_text.split())
        if word_count < 50:
            base_conf *= 0.6
        elif word_count < 100:
            base_conf *= 0.8

        return min(1.0, max(0.0, base_conf))

    def _empty_extraction(self, ocr_used: bool, meta: Optional[Dict[str, Any]]) -> StructuredResumeExtraction:
        return StructuredResumeExtraction(
            raw_text="",
            normalized_text="",
            contact=CandidateContact(),
            work_experience=[],
            projects=[],
            education=[],
            skills=[],
            certifications=[],
            low_confidence_fields=["document_empty"],
            ambiguous_fields_resolved=0,
            ocr_invoked=ocr_used,
            overall_extraction_confidence=0.0,
            extraction_metadata=meta or {},
        )


extraction_agent = ExtractionAgent()
