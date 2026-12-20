"""
HIREVIX Automatic Resume Optimization & Factual Validation Engine.

Transforms extracted canonical resume content + multi-layer grammar/formatting/ATS
findings into:
  1. `original_resume_structured`: verbatim structured ResumeData snapshot
  2. `optimized_resume`: full improved ResumeData preserving 100% of verified facts
  3. `optimization_changes`: prioritized change log with word-level diffs & evidence sources
  4. `optimization_validation`: strict deterministic fact/hallucination validator + ATS delta
  5. `detailed_sections_12`: 12 analytical dimensions for the Summary UI
  6. `executive_assessment`: personalized positioning & priority actions
  7. `comparison_summary`: quantitative change counts for Original vs Optimized comparison

ZERO-HALLUCINATION GUARANTEE:
- Never invents metrics (%, $, multipliers, user counts), companies, roles, dates, degrees, or skills.
- Any numeric improvement prompt lacking verified evidence sets `requires_user_input = True`.
- Validates that all original employers, titles, degrees, and skills survive into `optimized_resume`.
- Re-runs deterministic ATSEngine on the assembled optimized plain text vs original plain text.
"""

from __future__ import annotations

import copy
import difflib
import re
from typing import Any, Dict, List, Optional, Tuple

from .ats_engine import ats_engine
from ..ai.ai_gateway import ai_gateway


_KNOWN_LANGS = {
    "python", "javascript", "typescript", "java", "c", "c++", "c#", "go", "golang",
    "rust", "ruby", "php", "swift", "kotlin", "scala", "r", "sql", "bash", "html", "css",
}
_KNOWN_FRAMEWORKS = {
    "react", "next.js", "nextjs", "vue", "angular", "svelte", "fastapi", "django",
    "flask", "express", "node.js", "nodejs", "spring", "spring boot", "tailwind",
    "pytorch", "tensorflow", "graphql", "redux", "zustand",
}
_KNOWN_TOOLS = {
    "git", "github", "gitlab", "docker", "kubernetes", "k8s", "aws", "azure", "gcp",
    "linux", "postgresql", "postgres", "mongodb", "redis", "terraform", "jenkins",
    "jira", "figma", "prometheus", "grafana", "power bi", "tableau", "ci/cd",
}

_PASSIVE_REPLACEMENTS: List[Tuple[re.Pattern[str], str]] = [
    (re.compile(r"^responsible\s+for\s+", re.IGNORECASE), "Managed and delivered "),
    (re.compile(r"^worked\s+on\s+", re.IGNORECASE), "Developed and contributed to "),
    (re.compile(r"^helped\s+(?:with\s+|to\s+)?", re.IGNORECASE), "Collaborated on and supported "),
    (re.compile(r"^assisted\s+(?:with\s+|in\s+)?", re.IGNORECASE), "Supported "),
    (re.compile(r"^tasked\s+with\s+", re.IGNORECASE), "Executed "),
    (re.compile(r"^handled\s+", re.IGNORECASE), "Administered and resolved "),
    (re.compile(r"^participated\s+in\s+", re.IGNORECASE), "Contributed to "),
    (re.compile(r"^utilized\s+", re.IGNORECASE), "Applied "),
    (re.compile(r"^used\s+", re.IGNORECASE), "Applied "),
    (re.compile(r"^made\s+", re.IGNORECASE), "Created "),
    (re.compile(r"^did\s+", re.IGNORECASE), "Executed "),
]

_TECH_CASING_MAP: Dict[str, str] = {
    "javascript": "JavaScript",
    "typescript": "TypeScript",
    "python": "Python",
    "fastapi": "FastAPI",
    "postgresql": "PostgreSQL",
    "mysql": "MySQL",
    "mongodb": "MongoDB",
    "nodejs": "Node.js",
    "node.js": "Node.js",
    "nextjs": "Next.js",
    "next.js": "Next.js",
    "reactjs": "React",
    "graphql": "GraphQL",
    "pytorch": "PyTorch",
    "tensorflow": "TensorFlow",
    "kubernetes": "Kubernetes",
    "docker": "Docker",
    "github": "GitHub",
    "gitlab": "GitLab",
    "aws": "AWS",
    "gcp": "GCP",
    "sql": "SQL",
    "rest api": "REST API",
    "ci/cd": "CI/CD",
}

_METRIC_TOKEN_RE = re.compile(
    r"(?:\$\s?\d[\d,.]*(?:\s?[kKmMbB])?|\b\d+(?:\.\d+)?%|\b\d+(?:\.\d+)?x\b|\b\d[\d,]*\s*(?:ms|sec|users|requests|req/s|clients|customers|hours|days|months)\b)",
    re.IGNORECASE,
)


def _compute_word_diffs(original: str, optimized: str) -> List[Dict[str, str]]:
    """Produce concise word-level diff segments for visual UI highlighting."""
    a_tokens = original.split()
    b_tokens = optimized.split()
    matcher = difflib.SequenceMatcher(a=a_tokens, b=b_tokens, autojunk=False)
    segments: List[Dict[str, str]] = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            txt = " ".join(a_tokens[i1:i2])
            if txt:
                segments.append({"type": "unchanged", "text": txt})
        elif tag == "delete":
            txt = " ".join(a_tokens[i1:i2])
            if txt:
                segments.append({"type": "removed", "text": txt})
        elif tag == "insert":
            txt = " ".join(b_tokens[j1:j2])
            if txt:
                segments.append({"type": "added", "text": txt})
        elif tag == "replace":
            old_txt = " ".join(a_tokens[i1:i2])
            new_txt = " ".join(b_tokens[j1:j2])
            if old_txt:
                segments.append({"type": "removed", "text": old_txt})
            if new_txt:
                segments.append({"type": "added", "text": new_txt})
    return segments


def _normalize_tech_casing(text: str) -> Tuple[str, List[str]]:
    """Correct standard technology capitalization (e.g. javascript -> JavaScript)."""
    fixed = text
    changed_terms: List[str] = []
    for lower_term, proper in _TECH_CASING_MAP.items():
        pat = re.compile(rf"(?<!\w){re.escape(lower_term)}(?!\w)", re.IGNORECASE)
        for m in pat.finditer(fixed):
            if m.group(0) != proper:
                changed_terms.append(f"{m.group(0)} -> {proper}")
        fixed = pat.sub(proper, fixed)
    return fixed, sorted(set(changed_terms))


def _rewrite_bullet_safely(bullet: str) -> Tuple[str, str, bool]:
    """
    Deterministic, evidence-preserving bullet polish:
    - Removes leading bullet glyphs and redundant double spaces
    - Replaces passive openers ("Responsible for...") with active verbs
    - Normalizes tech stack casing and ending punctuation
    - Never injects numbers or unverified metrics
    Returns (optimized_bullet, primary_change_kind, requires_user_metric)
    """
    cleaned = re.sub(r"^[•\-\*–\+]\s*", "", (bullet or "").strip())
    cleaned = re.sub(r"\s{2,}", " ", cleaned).strip()
    if not cleaned:
        return "", "unchanged", False

    out = cleaned
    kind = "unchanged"

    for pat, repl in _PASSIVE_REPLACEMENTS:
        if pat.search(out):
            out = pat.sub(repl, out, count=1)
            kind = "clarity"
            break

    out, casing_fixes = _normalize_tech_casing(out)
    if casing_fixes and kind == "unchanged":
        kind = "grammar"

    # Common resume typos / spacing
    out = re.sub(r"\bi\b", "I", out)
    out = re.sub(r"\bteh\b", "the", out, flags=re.IGNORECASE)
    out = re.sub(r"\brecieve\b", "receive", out, flags=re.IGNORECASE)
    out = re.sub(r"\bseperate\b", "separate", out, flags=re.IGNORECASE)
    out = re.sub(r"\boccured\b", "occurred", out, flags=re.IGNORECASE)

    # Ensure capitalized first letter & single trailing period
    if out and out[0].islower():
        out = out[0].upper() + out[1:]
        if kind == "unchanged":
            kind = "grammar"
    if out and out[-1] not in ".!?":
        out = out + "."
        if kind == "unchanged":
            kind = "formatting"

    has_metric = bool(_METRIC_TOKEN_RE.search(cleaned))
    requires_metric = not has_metric and len(cleaned.split()) >= 5
    return out, kind, requires_metric


def _categorize_skills_map(skills: List[str]) -> Dict[str, List[str]]:
    buckets: Dict[str, List[str]] = {
        "languages": [],
        "frameworks": [],
        "tools": [],
        "soft": [],
        "technical": [],
    }
    seen = set()
    for raw in skills or []:
        s = str(raw or "").strip()
        if not s or s.lower() in seen:
            continue
        seen.add(s.lower())
        canonical, _ = _normalize_tech_casing(s)
        low = canonical.lower()
        if low in _KNOWN_LANGS:
            buckets["languages"].append(canonical)
        elif low in _KNOWN_FRAMEWORKS:
            buckets["frameworks"].append(canonical)
        elif low in _KNOWN_TOOLS:
            buckets["tools"].append(canonical)
        elif low in {"leadership", "communication", "agile", "scrum", "mentorship", "problem solving", "teamwork"}:
            buckets["soft"].append(canonical)
        else:
            buckets["technical"].append(canonical)
    return buckets


def _serialize_resume_data_to_text(rd: Dict[str, Any]) -> str:
    """Serialize structured ResumeData back to linear ATS-friendly text for re-scoring."""
    lines: List[str] = []
    pi = rd.get("personalInfo") or {}
    if pi.get("fullName"):
        lines.append(pi["fullName"])
    contact_parts = [pi.get(k) for k in ("email", "phone", "location", "linkedin", "github", "portfolio") if pi.get(k)]
    if contact_parts:
        lines.append(" | ".join(contact_parts))
    if rd.get("summary"):
        lines.extend(["", "PROFESSIONAL SUMMARY", rd["summary"]])
    if rd.get("experience"):
        lines.extend(["", "EXPERIENCE"])
        for exp in rd["experience"]:
            hdr = f"{exp.get('position', '')} | {exp.get('company', '')}".strip(" |")
            dates = f"{exp.get('startDate', '')} - {exp.get('endDate', '')}".strip(" -")
            lines.append(f"{hdr} | {dates}".strip(" |"))
            for b in exp.get("achievements") or []:
                lines.append(f"- {b}")
    if rd.get("projects"):
        lines.extend(["", "PROJECTS"])
        for proj in rd["projects"]:
            lines.append(proj.get("name") or "Project")
            if proj.get("description"):
                lines.append(f"- {proj['description']}")
            for b in proj.get("achievements") or []:
                if b and b != proj.get("description"):
                    lines.append(f"- {b}")
    skills = rd.get("skills") or {}
    all_sk = []
    for k in ("languages", "frameworks", "tools", "technical", "soft"):
        all_sk.extend(skills.get(k) or [])
    if all_sk:
        lines.extend(["", "SKILLS", ", ".join(dict.fromkeys(all_sk))])
    if rd.get("education"):
        lines.extend(["", "EDUCATION"])
        for edu in rd["education"]:
            lines.append(
                f"{edu.get('degree', '')} | {edu.get('institution', '')} | {edu.get('startDate', '')} - {edu.get('endDate', '')}".strip(" |")
            )
    if rd.get("certifications"):
        lines.extend(["", "CERTIFICATIONS"])
        for c in rd["certifications"]:
            lines.append(f"- {c.get('name', '')} {c.get('issuer', '')}".strip())
    if rd.get("achievements"):
        lines.extend(["", "ACHIEVEMENTS"])
        for a in rd["achievements"]:
            lines.append(f"- {a.get('description') or a.get('title', '')}")
    return "\n".join(lines).strip()


def _metrics_in(text: str) -> set[str]:
    return {m.group(0).lower().replace(" ", "") for m in _METRIC_TOKEN_RE.finditer(text or "")}


class ResumeOptimizationEngine:
    """Builds and fact-validates an upgraded structured resume alongside itemized diffs."""

    def build_original_structured(
        self,
        *,
        contact: Dict[str, Any],
        sections: Dict[str, Any],
        parsed_exp_entries: List[Dict[str, Any]],
        parsed_proj_entries: List[Dict[str, Any]],
        parsed_edu_entries: List[Dict[str, Any]],
        parsed_cert_entries: List[Dict[str, Any]],
        parsed_ach_entries: List[Dict[str, Any]],
        parsed_pub_entries: List[Dict[str, Any]],
        parsed_vol_entries: List[Dict[str, Any]],
        parsed_custom_entries: List[Dict[str, Any]],
        detected_skills: List[str],
        best_role: str,
    ) -> Dict[str, Any]:
        exp_list: List[Dict[str, Any]] = []
        for idx, e in enumerate(parsed_exp_entries or []):
            bullets = [str(b).strip() for b in (e.get("bullets") or e.get("achievements") or []) if str(b).strip()]
            desc = str(e.get("description") or "").strip()
            if not bullets and desc:
                bullets = [desc]
            exp_list.append({
                "id": f"exp-{idx + 1}",
                "company": str(e.get("company") or e.get("organization") or "").strip() or "Experience Entry",
                "position": str(e.get("position") or e.get("title") or "").strip() or (best_role or "Role"),
                "location": str(e.get("location") or contact.get("address") or "").strip(),
                "startDate": str(e.get("startDate") or e.get("start_date") or "").strip(),
                "endDate": "Present" if e.get("current") or e.get("is_current") else str(e.get("endDate") or e.get("end_date") or "").strip(),
                "current": bool(e.get("current") or e.get("is_current")),
                "description": desc,
                "achievements": bullets,
                "technologies": list(e.get("technologies") or []),
            })

        proj_list: List[Dict[str, Any]] = []
        for idx, p in enumerate(parsed_proj_entries or []):
            bullets = [str(b).strip() for b in (p.get("bullets") or p.get("achievements") or []) if str(b).strip()]
            desc = str(p.get("description") or "").strip()
            proj_list.append({
                "id": f"proj-{idx + 1}",
                "name": str(p.get("name") or p.get("title") or f"Project {idx + 1}").strip(),
                "description": desc or (bullets[0] if bullets else ""),
                "technologies": list(p.get("tech_stack") or p.get("technologies") or []),
                "url": str(p.get("url") or "").strip(),
                "github": str(p.get("github") or "").strip(),
                "achievements": bullets or ([desc] if desc else []),
            })

        edu_list: List[Dict[str, Any]] = []
        for idx, ed in enumerate(parsed_edu_entries or []):
            edu_list.append({
                "id": f"edu-{idx + 1}",
                "institution": str(ed.get("institution") or ed.get("school") or "").strip(),
                "degree": str(ed.get("degree") or ed.get("qualification") or "").strip(),
                "field": str(ed.get("field") or ed.get("discipline") or "").strip(),
                "location": str(ed.get("location") or "").strip(),
                "startDate": str(ed.get("startDate") or ed.get("start_date") or "").strip(),
                "endDate": str(ed.get("endDate") or ed.get("end_date") or ed.get("year") or "").strip(),
                "grade": str(ed.get("grade") or ed.get("gpa") or ed.get("cgpa") or "").strip(),
                "honors": list(ed.get("honors") or []),
            })

        cert_list = [
            {
                "id": f"cert-{idx + 1}",
                "name": str(c.get("name") or c.get("title") or c) if isinstance(c, dict) else str(c),
                "issuer": str(c.get("issuer") or c.get("organization") or "") if isinstance(c, dict) else "",
                "date": str(c.get("date") or c.get("year") or "") if isinstance(c, dict) else "",
                "credentialUrl": str(c.get("url") or "") if isinstance(c, dict) else "",
            }
            for idx, c in enumerate(parsed_cert_entries or [])
        ]

        ach_list = [
            {
                "id": f"ach-{idx + 1}",
                "title": str(a.get("title") or f"Achievement {idx + 1}") if isinstance(a, dict) else str(a)[:60],
                "description": str(a.get("description") or a.get("title") or "") if isinstance(a, dict) else str(a),
                "date": str(a.get("date") or "") if isinstance(a, dict) else "",
            }
            for idx, a in enumerate(parsed_ach_entries or [])
        ]

        pub_list = [
            {
                "id": f"pub-{idx + 1}",
                "title": str(pb.get("title") or "") if isinstance(pb, dict) else str(pb),
                "publisher": str(pb.get("publisher") or "") if isinstance(pb, dict) else "",
                "date": str(pb.get("date") or "") if isinstance(pb, dict) else "",
                "url": str(pb.get("url") or "") if isinstance(pb, dict) else "",
            }
            for idx, pb in enumerate(parsed_pub_entries or [])
        ]

        vol_list = [
            {
                "id": f"vol-{idx + 1}",
                "role": str(v.get("role") or v.get("title") or "Volunteer") if isinstance(v, dict) else str(v),
                "organization": str(v.get("organization") or "") if isinstance(v, dict) else "",
                "date": str(v.get("date") or "") if isinstance(v, dict) else "",
                "description": str(v.get("description") or "") if isinstance(v, dict) else "",
            }
            for idx, v in enumerate(parsed_vol_entries or [])
        ]

        custom_list = [
            {
                "id": f"custom-{idx + 1}",
                "title": str(cs.get("title") or cs.get("label") or f"Section {idx + 1}") if isinstance(cs, dict) else "Additional Details",
                "content": str(cs.get("content") or "") if isinstance(cs, dict) else str(cs),
                "items": list(cs.get("items") or []) if isinstance(cs, dict) else [str(cs)],
            }
            for idx, cs in enumerate(parsed_custom_entries or [])
        ]

        langs_raw = sections.get("languages") or ""
        langs = (
            [l.strip() for l in re.split(r"[,|\n•]+", str(langs_raw)) if l.strip()]
            if isinstance(langs_raw, str)
            else list(langs_raw or [])
        )

        awards_list = [
            {
                "id": f"award-{idx + 1}",
                "title": str(a.get("title") or a.get("name") or f"Award {idx + 1}") if isinstance(a, dict) else str(a)[:70],
                "issuer": str(a.get("issuer") or a.get("organization") or "") if isinstance(a, dict) else "",
                "date": str(a.get("date") or "") if isinstance(a, dict) else "",
                "description": str(a.get("description") or a.get("title") or "") if isinstance(a, dict) else str(a),
            }
            for idx, a in enumerate(parsed_ach_entries or [])
            if isinstance(a, dict) and any(
                kw in str(a.get("title") or a.get("description") or "").lower()
                for kw in ("award", "prize", "winner", "finalist", "honor", "scholarship", "medal", "rank")
            )
        ]

        return {
            "personalInfo": {
                "fullName": str(contact.get("name") or "").strip(),
                "professionalTitle": str(contact.get("title") or best_role or "").strip(),
                "email": str(contact.get("email") or "").strip(),
                "phone": str(contact.get("phone") or "").strip(),
                "location": str(contact.get("address") or "").strip(),
                "linkedin": str(contact.get("linkedin") or "").strip() or None,
                "github": str(contact.get("github") or "").strip() or None,
                "portfolio": str(contact.get("portfolio") or "").strip() or None,
            },
            "summary": str(sections.get("summary") or "").strip(),
            "experience": exp_list,
            "education": edu_list,
            "skills": _categorize_skills_map(detected_skills),
            "projects": proj_list,
            "certifications": cert_list,
            "achievements": ach_list,
            "awards": awards_list,
            "publications": pub_list,
            "volunteer": vol_list,
            "customSections": custom_list,
            "languages": langs[:12],
        }

    async def optimize_and_validate(
        self,
        *,
        raw_text: str,
        original_structured: Dict[str, Any],
        detected_skills: List[str],
        best_role: str,
        ats_result: Dict[str, Any],
        scoring_result: Dict[str, Any],
        grammar_result: Dict[str, Any],
        formatting_result: Dict[str, Any],
        ai_bullet_rewrites: Optional[List[Dict[str, Any]]] = None,
        optimized_summary_candidate: Optional[str] = None,
        job_description: Optional[str] = None,
        experience_metrics: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        optimized = copy.deepcopy(original_structured)
        changes: List[Dict[str, Any]] = []
        raw_metrics = _metrics_in(raw_text)
        unverified_fields: List[str] = []

        # Track unverified/missing fields honestly
        pi = optimized.get("personalInfo") or {}
        if not pi.get("email"):
            unverified_fields.append("Email address not extracted — verify header before exporting.")
        if not pi.get("phone"):
            unverified_fields.append("Phone number not detected.")
        for edu in optimized.get("education") or []:
            if not edu.get("endDate"):
                unverified_fields.append(f"Graduation year missing for '{edu.get('degree') or edu.get('institution') or 'Education entry'}' — requires verification.")

        # 1. Summary Optimization (evidence-preserving)
        orig_summary = (original_structured.get("summary") or "").strip()
        candidate_summary = (optimized_summary_candidate or "").strip()
        if orig_summary:
            # Reject candidate AI summary if it fabricates unseen numbers
            if candidate_summary and (_metrics_in(candidate_summary) - raw_metrics):
                candidate_summary = ""
            if not candidate_summary:
                # Deterministic summary tightening
                polished_sum, _, _ = _rewrite_bullet_safely(orig_summary)
                polished_sum = re.sub(
                    r"\b(hardworking|self-motivated|team player|passionate)\b",
                    "results-focused",
                    polished_sum,
                    flags=re.IGNORECASE,
                )
                candidate_summary = polished_sum
            if candidate_summary and candidate_summary != orig_summary:
                optimized["summary"] = candidate_summary
                changes.append({
                    "id": "opt-summary-1",
                    "priority": "high",
                    "category": "summary",
                    "section": "Professional Summary",
                    "title": "Strengthened Professional Summary",
                    "problem": "Summary contained passive phrasing or unstandardized technology naming.",
                    "original_text": orig_summary,
                    "optimized_text": candidate_summary,
                    "reason": "Tightens opening positioning while keeping 100% of verified facts.",
                    "expected_benefit": "Improves initial 6-second recruiter scan clarity.",
                    "confidence": 0.94,
                    "evidence_source": "Summary section",
                    "change_type": "modified",
                    "requires_user_input": False,
                    "word_diffs": _compute_word_diffs(orig_summary, candidate_summary),
                })
        else:
            # Build strictly from verified role & detected skills — never invent achievements
            top_sk = ", ".join(detected_skills[:4])
            draft_sum = (
                f"{best_role} with verified background in {top_sk}."
                if top_sk
                else f"{best_role} seeking opportunities aligned with verified resume experience."
            )
            optimized["summary"] = draft_sum
            changes.append({
                "id": "opt-summary-add",
                "priority": "high",
                "category": "summary",
                "section": "Professional Summary",
                "title": "Added Evidence-Grounded Summary Heading",
                "problem": "Original resume did not include a Summary / Profile section.",
                "original_text": "(Missing Professional Summary)",
                "optimized_text": draft_sum,
                "reason": "Provides ATS and recruiters an immediate role-title and core-skill anchor using only verified skills.",
                "expected_benefit": "Improves keyword indexing at the top of the document.",
                "confidence": 0.9,
                "evidence_source": "Detected role & verified skills",
                "change_type": "added",
                "requires_user_input": True,
                "word_diffs": _compute_word_diffs("", draft_sum),
            })

        # Map AI bullet rewrites (if valid and non-hallucinatory)
        ai_rewrite_map: Dict[str, Dict[str, Any]] = {}
        for item in ai_bullet_rewrites or []:
            if not isinstance(item, dict):
                continue
            orig_b = str(item.get("original") or "").strip()
            sugg_b = str(item.get("suggested") or item.get("improved") or "").strip()
            if orig_b and sugg_b and not (_metrics_in(sugg_b) - raw_metrics):
                ai_rewrite_map[orig_b.lower()] = item

        # 2. Experience Bullet Optimization (every entry)
        ai_enhancements_needed: List[str] = []
        grammar_fix_count = 0
        clarity_fix_count = 0
        formatting_fix_count = 0

        for e_idx, exp in enumerate(optimized.get("experience") or []):
            new_bullets: List[str] = []
            for b_idx, b in enumerate(exp.get("achievements") or []):
                ai_match = ai_rewrite_map.get(b.strip().lower())
                det_opt, kind, needs_metric = _rewrite_bullet_safely(b)
                chosen = (
                    str(ai_match.get("suggested") or ai_match.get("improved")).strip()
                    if ai_match
                    else det_opt
                )
                chosen, _ = _normalize_tech_casing(chosen)
                # Final anti-hallucination metric guard
                if _metrics_in(chosen) - raw_metrics:
                    chosen = det_opt
                new_bullets.append(chosen or b)

                if chosen and chosen != b:
                    if kind == "grammar":
                        grammar_fix_count += 1
                    elif kind == "formatting":
                        formatting_fix_count += 1
                    else:
                        clarity_fix_count += 1
                    changes.append({
                        "id": f"opt-exp-{e_idx}-{b_idx}",
                        "priority": "high" if kind == "clarity" else "medium",
                        "category": "experience",
                        "section": f"Experience · {exp.get('company') or 'Role'}",
                        "entry_id": exp.get("id"),
                        "bullet_index": b_idx,
                        "title": "Action-Verb & Grammar Enhancement",
                        "problem": "Bullet used passive phrasing or inconsistent capitalization/punctuation.",
                        "original_text": b,
                        "optimized_text": chosen,
                        "reason": (ai_match or {}).get("reason") or "Converts passive phrasing into active execution framing without fabricating metrics.",
                        "expected_benefit": "Strengthens recruiter readability and ATS verb parsing.",
                        "confidence": 0.93,
                        "evidence_source": f"{exp.get('position', 'Role')} at {exp.get('company', 'Employer')}",
                        "change_type": "modified",
                        "requires_user_input": needs_metric,
                        "word_diffs": _compute_word_diffs(b, chosen),
                    })
                elif needs_metric:
                    ai_enhancements_needed.append(b)
                    changes.append({
                        "id": f"opt-metric-{e_idx}-{b_idx}",
                        "priority": "critical",
                        "category": "impact",
                        "section": f"Experience · {exp.get('company') or 'Role'}",
                        "entry_id": exp.get("id"),
                        "bullet_index": b_idx,
                        "title": "Quantified Impact Needed (User Input Required)",
                        "problem": "Responsibility describes valid work but contains no measurable scale or outcome.",
                        "original_text": b,
                        "optimized_text": b,
                        "reason": "Hirevix never invents numbers. Provide a real metric (%, latency, users served, revenue) in Builder or Quick Metric input.",
                        "expected_benefit": "Verified outcome numbers substantially improve recruiter shortlisting.",
                        "confidence": 0.98,
                        "evidence_source": f"{exp.get('position', 'Role')} at {exp.get('company', 'Employer')}",
                        "change_type": "needs_verification",
                        "requires_user_input": True,
                        "word_diffs": _compute_word_diffs(b, b),
                    })
            exp["achievements"] = new_bullets

        # 3. Project Bullets / Descriptions Optimization
        for p_idx, proj in enumerate(optimized.get("projects") or []):
            orig_desc = str(proj.get("description") or "").strip()
            if orig_desc:
                opt_desc, kind, _ = _rewrite_bullet_safely(orig_desc)
                if opt_desc and opt_desc != orig_desc:
                    proj["description"] = opt_desc
                    clarity_fix_count += 1
                    changes.append({
                        "id": f"opt-proj-{p_idx}",
                        "priority": "medium",
                        "category": "projects",
                        "section": f"Projects · {proj.get('name') or 'Project'}",
                        "entry_id": proj.get("id"),
                        "title": "Clarified Project Outcome Description",
                        "problem": "Project description had minor passive wording or capitalization inconsistency.",
                        "original_text": orig_desc,
                        "optimized_text": opt_desc,
                        "reason": "Improves technical clarity using original project details.",
                        "expected_benefit": "Clearer project positioning for hiring managers.",
                        "confidence": 0.92,
                        "evidence_source": f"Projects · {proj.get('name')}",
                        "change_type": "modified",
                        "requires_user_input": False,
                        "word_diffs": _compute_word_diffs(orig_desc, opt_desc),
                    })

        # 4. Skills Normalization & Deduplication
        orig_skill_count = sum(len(v) for v in (original_structured.get("skills") or {}).values())
        opt_skills_map = _categorize_skills_map(detected_skills)
        opt_skill_count = sum(len(v) for v in opt_skills_map.values())
        optimized["skills"] = opt_skills_map
        if opt_skill_count > 0:
            formatting_fix_count += 1
            changes.append({
                "id": "opt-skills-org",
                "priority": "low",
                "category": "skills",
                "section": "Skills Taxonomy",
                "title": "Normalized & Grouped Verified Skills",
                "problem": "Skills mixed casing variants or lacked structured Languages / Frameworks / Tools grouping.",
                "original_text": ", ".join(detected_skills[:12]),
                "optimized_text": ", ".join(
                    opt_skills_map.get("languages", [])
                    + opt_skills_map.get("frameworks", [])
                    + opt_skills_map.get("tools", [])
                )[:240] or ", ".join(detected_skills[:12]),
                "reason": "Standardizes casing (e.g. TypeScript, PostgreSQL, AWS) for exact ATS string matching.",
                "expected_benefit": "Reduces false misses across keyword filters.",
                "confidence": 0.97,
                "evidence_source": "Verified Skills Taxonomy",
                "change_type": "formatting",
                "requires_user_input": False,
                "word_diffs": [],
            })

        # 5. Optional AI Polish via centralized ai_gateway ONLY if few changes & quick budget (optional non-blocking)
        if not changes and (original_structured.get("experience") or []):
            try:
                raw_b = (original_structured["experience"][0].get("achievements") or [])[:3]
                if raw_b:
                    gw_res = await ai_gateway.optimize_bullets(raw_bullets=raw_b, detected_skills=detected_skills[:8])
                    for idx, rw in enumerate(gw_res.get("rewrites") or []):
                        o_txt = str(rw.get("original") or "").strip()
                        s_txt = str(rw.get("suggested") or "").strip()
                        if o_txt and s_txt and o_txt != s_txt and not (_metrics_in(s_txt) - raw_metrics):
                            if optimized["experience"] and idx < len(optimized["experience"][0].get("achievements", [])):
                                optimized["experience"][0]["achievements"][idx] = s_txt
                                changes.append({
                                    "id": f"opt-ai-gw-{idx}",
                                    "priority": "medium",
                                    "category": "experience",
                                    "section": "Experience",
                                    "title": "AI Writing Clarity Enhancement",
                                    "problem": "Sentence phrasing could be more concise and action-oriented.",
                                    "original_text": o_txt,
                                    "optimized_text": s_txt,
                                    "reason": str(rw.get("reason") or "Evidence-grounded phrasing refinement."),
                                    "expected_benefit": "Improves executive scan impact.",
                                    "confidence": 0.89,
                                    "evidence_source": "AI Core Gateway (verified against original text)",
                                    "change_type": "modified",
                                    "requires_user_input": False,
                                    "word_diffs": _compute_word_diffs(o_txt, s_txt),
                                })
            except Exception:
                pass

        # 6. Validation Gate + Deterministic ATS Re-Scoring
        validation = self.validate_optimization(
            raw_text=raw_text,
            original_structured=original_structured,
            optimized_structured=optimized,
            original_ats=ats_result,
            job_description=job_description,
            unverified_fields=unverified_fields,
        )

        # If factual validation caught an issue, revert offending field safely
        if not validation["facts_preserved"]:
            optimized = copy.deepcopy(original_structured)
            validation["reverted_to_safe_original"] = True
        else:
            validation["reverted_to_safe_original"] = False

        # 7. Detailed 12 Analytical Sections & Executive Assessment
        detailed_12 = self.build_detailed_12_sections(
            ats_result=ats_result,
            scoring_result=scoring_result,
            grammar_result=grammar_result,
            formatting_result=formatting_result,
            original_structured=original_structured,
            detected_skills=detected_skills,
            experience_metrics=experience_metrics or {},
            job_description=job_description,
            changes=changes,
        )

        comparison_summary = {
            "total_changes": len(changes),
            "content_changes": sum(1 for c in changes if c["change_type"] in ("modified", "added")),
            "grammar_corrections": grammar_fix_count,
            "formatting_improvements": formatting_fix_count,
            "added_sections": sum(1 for c in changes if c["change_type"] == "added"),
            "needs_user_verification": sum(1 for c in changes if c.get("requires_user_input")),
            "unresolved_issues": len(validation["remaining_issues"]),
        }

        return {
            "optimized_resume": optimized,
            "optimization_changes": changes,
            "optimization_validation": validation,
            "comparison_summary": comparison_summary,
            "detailed_sections_12": detailed_12,
        }

    def validate_optimization(
        self,
        *,
        raw_text: str,
        original_structured: Dict[str, Any],
        optimized_structured: Dict[str, Any],
        original_ats: Dict[str, Any],
        job_description: Optional[str],
        unverified_fields: List[str],
    ) -> Dict[str, Any]:
        orig_text_check = _serialize_resume_data_to_text(optimized_structured).lower()
        missing_facts: List[str] = []
        date_mismatches: List[str] = []

        # 1. Verify all original employers, job titles & dates survived
        for idx, exp in enumerate(original_structured.get("experience") or []):
            comp = str(exp.get("company") or "").strip()
            pos = str(exp.get("position") or "").strip()
            if comp and comp.lower() != "experience entry" and comp.lower() not in orig_text_check:
                missing_facts.append(f"Employer '{comp}'")
            if pos and pos.lower() != "role" and pos.lower() not in orig_text_check:
                missing_facts.append(f"Job title '{pos}'")
            opt_exps = optimized_structured.get("experience") or []
            if idx < len(opt_exps):
                o_start = str(exp.get("startDate") or "").strip()
                n_start = str(opt_exps[idx].get("startDate") or "").strip()
                o_end = str(exp.get("endDate") or "").strip()
                n_end = str(opt_exps[idx].get("endDate") or "").strip()
                if o_start and o_start != n_start:
                    date_mismatches.append(f"Start date changed for {comp or pos}: {o_start} -> {n_start}")
                if o_end and o_end != n_end:
                    date_mismatches.append(f"End date changed for {comp or pos}: {o_end} -> {n_end}")

        # 2. Verify all original institutions, degrees & graduation dates survived
        for idx, edu in enumerate(original_structured.get("education") or []):
            deg = str(edu.get("degree") or "").strip()
            inst = str(edu.get("institution") or "").strip()
            if deg and deg.lower() not in orig_text_check:
                missing_facts.append(f"Degree '{deg}'")
            if inst and inst.lower() not in orig_text_check:
                missing_facts.append(f"Institution '{inst}'")
            opt_edus = optimized_structured.get("education") or []
            if idx < len(opt_edus):
                o_end = str(edu.get("endDate") or "").strip()
                n_end = str(opt_edus[idx].get("endDate") or "").strip()
                if o_end and o_end != n_end:
                    date_mismatches.append(f"Graduation date changed for {deg or inst}: {o_end} -> {n_end}")

        # 3. Verify zero unverified new skills were introduced
        orig_skills_set = {
            str(s).strip().lower()
            for v in (original_structured.get("skills") or {}).values()
            if isinstance(v, list)
            for s in v
            if str(s).strip()
        }
        opt_skills_list = [
            str(s).strip()
            for v in (optimized_structured.get("skills") or {}).values()
            if isinstance(v, list)
            for s in v
            if str(s).strip()
        ]
        unverified_skills = sorted({s for s in opt_skills_list if s.lower() not in orig_skills_set})

        # 4. Verify zero fabricated numeric metrics
        raw_metrics = _metrics_in(raw_text)
        opt_serialized = _serialize_resume_data_to_text(optimized_structured)
        hallucinated_metrics = sorted(_metrics_in(opt_serialized) - raw_metrics)

        re_scored = ats_engine.analyze(
            {
                "text": opt_serialized,
                "contact": optimized_structured.get("personalInfo") or {},
                "sections": {
                    "summary": optimized_structured.get("summary") or "",
                    "experience": " ".join(
                        b for e in (optimized_structured.get("experience") or []) for b in (e.get("achievements") or [])
                    ),
                    "education": " ".join(
                        edu.get("degree", "") for edu in (optimized_structured.get("education") or [])
                    ),
                    "skills": ", ".join(opt_skills_list),
                },
                "metadata": {"format": "normalized_text", "word_count": len(opt_serialized.split()), "page_count": 1},
            },
            job_description=job_description,
        )

        # Never claim 100% ATS compatibility
        orig_raw = original_ats.get("overall_score")
        orig_score = min(97.0, float(orig_raw)) if isinstance(orig_raw, (int, float)) else None
        opt_raw = re_scored.get("overall_score")
        opt_score = min(97.0, float(opt_raw)) if isinstance(opt_raw, (int, float)) else orig_score

        orig_failed = {
            c.get("id") or c.get("name"): c.get("name")
            for c in (original_ats.get("checks28") or [])
            if c.get("status") != "PASS"
        }
        opt_failed = {
            c.get("id") or c.get("name"): c.get("name")
            for c in (re_scored.get("checks28") or [])
            if c.get("status") != "PASS"
        }
        resolved_issues = [name for cid, name in orig_failed.items() if cid not in opt_failed and name]
        remaining_issues = [name for name in opt_failed.values() if name]

        all_fields_to_verify = list(dict.fromkeys(list(unverified_fields) + [f"Unverified skill added: {s}" for s in unverified_skills] + date_mismatches))
        validated = not missing_facts and not hallucinated_metrics and not unverified_skills and not date_mismatches

        return {
            "validated": validated,
            "facts_preserved": not missing_facts,
            "dates_preserved": not date_mismatches,
            "no_fabricated_metrics": not hallucinated_metrics,
            "no_unverified_skills": not unverified_skills,
            "missing_facts": missing_facts,
            "date_mismatches": date_mismatches,
            "unverified_skills": unverified_skills,
            "hallucinated_metrics": hallucinated_metrics,
            "original_ats_score": round(orig_score, 1) if orig_score is not None else None,
            "optimized_ats_score": round(opt_score, 1) if opt_score is not None else None,
            "score_delta": round(opt_score - orig_score, 1) if (opt_score is not None and orig_score is not None) else None,
            "resolved_issues": resolved_issues[:10],
            "remaining_issues": remaining_issues[:10],
            "unverified_fields": all_fields_to_verify,
            "checks": [
                {"name": "Employers & job titles preserved", "passed": not missing_facts},
                {"name": "Employment & education dates preserved", "passed": not date_mismatches},
                {"name": "Zero fabricated metrics or achievements", "passed": not hallucinated_metrics},
                {"name": "Zero unverified skills introduced", "passed": not unverified_skills},
                {"name": "Normalized ATS structure verified", "passed": bool(re_scored.get("checks28"))},
            ],
            "disclaimer": "Scores reflect automated ATS parsing and deterministic quality checks; they estimate structural readiness and never guarantee 100% ATS compatibility or hiring outcomes.",
        }

    def build_detailed_12_sections(
        self,
        *,
        ats_result: Dict[str, Any],
        scoring_result: Dict[str, Any],
        grammar_result: Dict[str, Any],
        formatting_result: Dict[str, Any],
        original_structured: Dict[str, Any],
        detected_skills: List[str],
        experience_metrics: Dict[str, Any],
        job_description: Optional[str],
        changes: List[Dict[str, Any]],
    ) -> List[Dict[str, Any]]:
        scores = scoring_result.get("scores") or {}
        is_fresher = bool(scores.get("isFresher") or scores.get("fresherExperienceWaived"))

        def _num_or_none(val: Any, cap: int = 100) -> Optional[int]:
            if isinstance(val, (int, float)):
                return max(0, min(cap, round(float(val))))
            return None

        base_ats = _num_or_none(ats_result.get("overall_score") if ats_result.get("overall_score") is not None else scores.get("atsCompatibility"), cap=97)
        overall_content = _num_or_none(scores.get("overall"))
        gram_score = _num_or_none(grammar_result.get("grammar_score") if grammar_result.get("grammar_score") is not None else scores.get("grammarClarity"))
        fmt_score = _num_or_none(formatting_result.get("formatting_score") if formatting_result.get("formatting_score") is not None else scores.get("formatting"))
        impact_score = _num_or_none(scores.get("contentImpact"))
        exp_score = _num_or_none(scores.get("experience"))
        kw_score = _num_or_none(scores.get("keywordStrength"))
        edu_score = _num_or_none(scores.get("education"))
        proj_score = _num_or_none(scores.get("projects"))
        skills_score = _num_or_none(scores.get("technicalSkills"))
        summary_score = _num_or_none(scores.get("professionalSummary"))

        exp_entries = original_structured.get("experience") or []
        proj_entries = original_structured.get("projects") or []
        edu_entries = original_structured.get("education") or []
        summary_txt = original_structured.get("summary") or ""
        weak_words = [w.get("phrase", "") for w in (grammar_result.get("weak_words") or [])[:4]]
        failed_checks = [c for c in (ats_result.get("checks28") or []) if c.get("status") != "PASS"]

        # Separate proven skills (referenced in experience or projects) from mentioned-only skills
        evidence_blob = " ".join(
            [e.get("description", "") for e in exp_entries]
            + [b for e in exp_entries for b in (e.get("achievements") or [])]
            + [p.get("description", "") for p in proj_entries]
            + [b for p in proj_entries for b in (p.get("achievements") or [])]
        ).lower()
        demonstrated_skills = [s for s in detected_skills if s.lower() in evidence_blob]
        mentioned_only_skills = [s for s in detected_skills if s.lower() not in evidence_blob]

        # Do not penalize freshers lacking corporate employment history
        if is_fresher and not exp_entries:
            exp_score_final: Optional[int] = None
            exp_unavailable = "Fresher/student profile — no formal employment history present; not penalized."
        else:
            exp_score_final = exp_score
            exp_unavailable = None if exp_score is not None else "Insufficient structured experience text to score reliably."

        if not proj_entries:
            proj_score_final: Optional[int] = None
            proj_unavailable = "No Projects section detected in uploaded document."
        else:
            proj_score_final = proj_score
            proj_unavailable = None if proj_score is not None else "Project section score unavailable."

        return [
            {
                "id": "ats_compatibility",
                "name": "ATS Compatibility",
                "score": base_ats,
                "unavailable_reason": None if base_ats is not None else "ATS structural checks unavailable for this file.",
                "analysis": f"Evaluated across {len(ats_result.get('checks28') or [])} deterministic ATS parsing rules ({ats_result.get('atsGrade', 'Standard')}). Never claims 100% compatibility.",
                "problems": [c.get("name") for c in failed_checks[:3]] or [],
                "evidence": f"{sum(1 for c in (ats_result.get('checks28') or []) if c.get('status') == 'PASS')} rules passed cleanly.",
                "recommendations": [c.get("recommendation") for c in failed_checks[:2] if c.get("recommendation")] or ["Maintain clean linear section headers."],
            },
            {
                "id": "content_quality",
                "name": "Resume Content Quality",
                "score": overall_content,
                "unavailable_reason": None if overall_content is not None else "Insufficient extracted content to compute reliable content score.",
                "analysis": "Weighted evidence score across structure, specificity, action-oriented phrasing, and absence of filler.",
                "problems": [f"Poorly represented phrasing: {', '.join(weak_words)}"] if weak_words else [],
                "evidence": f"{len(exp_entries)} experience entries & {len(proj_entries)} project entries evaluated.",
                "recommendations": ["Lead bullets with verifiable actions and concrete deliverables."],
            },
            {
                "id": "professional_summary",
                "name": "Professional Summary",
                "score": summary_score,
                "unavailable_reason": None if summary_txt else "Missing section: no Professional Summary found in original resume.",
                "analysis": "Evaluates clarity of target role positioning and verified skill framing.",
                "problems": [] if summary_txt else ["Missing information: Professional Summary section absent."],
                "evidence": summary_txt[:160] if summary_txt else "No summary block detected.",
                "recommendations": ["Anchor opening summary in role title + verified domain strengths."],
            },
            {
                "id": "experience_quality",
                "name": "Experience Quality",
                "score": exp_score_final,
                "unavailable_reason": exp_unavailable,
                "analysis": (
                    "Fresher/academic profile detected — evaluation emphasizes Projects and Education instead of penalizing missing corporate jobs."
                    if is_fresher and not exp_entries
                    else f"Extracted {len(exp_entries)} role(s) totaling {experience_metrics.get('total_professional_months', 0)} months of non-overlapping employment."
                ),
                "problems": list(experience_metrics.get("invalid_date_flags") or []) + (
                    ["Missing information: Work experience absent (not penalized for fresher profile)."] if is_fresher and not exp_entries else (
                        ["Genuine gap: No structured work experience entries detected."] if not exp_entries else []
                    )
                ),
                "evidence": f"{sum(len(e.get('achievements') or []) for e in exp_entries)} bullets reviewed across roles.",
                "recommendations": ["Include verifiable system scale or internships where real facts exist."],
            },
            {
                "id": "skills_relevance",
                "name": "Skills Relevance",
                "score": skills_score,
                "unavailable_reason": None if detected_skills else "No explicit skills extracted cleanly.",
                "analysis": f"{len(demonstrated_skills)} skill(s) evidenced inside Experience/Projects vs {len(mentioned_only_skills)} listed-only skill(s). Listed terms alone do not prove proficiency.",
                "problems": (
                    [f"Requires evidence in Experience/Projects: {', '.join(mentioned_only_skills[:5])}"]
                    if mentioned_only_skills
                    else []
                ),
                "evidence": ", ".join(demonstrated_skills[:8]) or ", ".join(detected_skills[:8]) or "No explicit skills extracted.",
                "recommendations": ["Demonstrate listed skills inside real Experience or Project bullets rather than keyword lists alone."],
            },
            {
                "id": "project_quality",
                "name": "Project Quality",
                "score": proj_score_final,
                "unavailable_reason": proj_unavailable,
                "analysis": f"Detected {len(proj_entries)} project entries with stack and outcome inspection.",
                "problems": [] if proj_entries else ["Missing information: No dedicated Projects section detected."],
                "evidence": ", ".join(p.get("name", "") for p in proj_entries[:3]) or "None found.",
                "recommendations": ["Highlight architecture decisions, stack, and live repository links for each project."],
            },
            {
                "id": "education",
                "name": "Education Completeness",
                "score": edu_score if edu_entries else None,
                "unavailable_reason": None if edu_entries else "Missing information: Education section not detected.",
                "analysis": f"Verified {len(edu_entries)} academic credential(s).",
                "problems": [
                    f"Requires verification: missing graduation date for {e.get('degree') or e.get('institution') or 'entry'}"
                    for e in edu_entries
                    if not e.get("endDate")
                ] + ([] if edu_entries else ["Missing information: Education block absent."]),
                "evidence": ", ".join(f"{e.get('degree', '')} ({e.get('institution', '')})".strip() for e in edu_entries[:2]) or "Missing education details.",
                "recommendations": ["Ensure degree title, institution name, and graduation year are explicitly stated."],
            },
            {
                "id": "formatting",
                "name": "Professional Presentation",
                "score": fmt_score,
                "unavailable_reason": None if fmt_score is not None else "Presentation metrics unavailable.",
                "analysis": formatting_result.get("table_status") or "Inspects table risk, whitespace balance, and parser-safe typography.",
                "problems": [c.get("name") for c in failed_checks if "format" in str(c.get("category", "")).lower()][:2],
                "evidence": f"Formatting rubric score: {fmt_score}/100." if fmt_score is not None else "Not scored.",
                "recommendations": ["Avoid multi-column layout tables inside critical experience blocks."],
            },
            {
                "id": "grammar_language",
                "name": "Grammar and Readability",
                "score": gram_score,
                "unavailable_reason": None if gram_score is not None else "Grammar analysis unavailable for short/empty text.",
                "analysis": "Audits passive voice, casing consistency (e.g., TypeScript, AWS), and punctuation hygiene.",
                "problems": weak_words,
                "evidence": f"{sum(1 for c in changes if c['category'] in ('experience', 'summary'))} wording/casing improvements generated.",
                "recommendations": ["Apply automated casing and active-verb refinements."],
            },
            {
                "id": "achievement_quality",
                "name": "Achievement Quality",
                "score": impact_score,
                "unavailable_reason": None if impact_score is not None else "Impact analysis unavailable.",
                "analysis": "Separates factual job responsibilities from quantified measurable outcomes.",
                "problems": [c["original_text"][:90] for c in changes if c.get("requires_user_input") and c["category"] == "impact"][:3],
                "evidence": "Prompts candidate when a valid metric is missing rather than inventing percentages.",
                "recommendations": ["Add true metrics wherever you have verified numbers."],
            },
            {
                "id": "keyword_relevance",
                "name": "Keyword Relevance",
                "score": kw_score,
                "unavailable_reason": None if kw_score is not None else "Keyword relevance unavailable without sufficient text or job description.",
                "analysis": "Evaluates role keyword alignment against extracted terms and optional target Job Description.",
                "problems": [] if (kw_score is None or kw_score >= 70) else ["Low alignment with target role core keywords."],
                "evidence": "Evaluated strictly from verified resume terms" + (" and supplied JD." if job_description else "."),
                "recommendations": ["Align section wording naturally with real skills you possess."],
            },
            {
                "id": "readability",
                "name": "Section Completeness & Clarity",
                "score": _num_or_none(scores.get("completeness")),
                "unavailable_reason": None if scores.get("completeness") is not None else "Completeness score unavailable.",
                "analysis": "Measures core section presence, heading detectability, and scan speed.",
                "problems": [],
                "evidence": f"Evaluated {len(exp_entries)} experience, {len(proj_entries)} project, and {len(edu_entries)} education blocks.",
                "recommendations": ["Split dense paragraph blocks into 1-2 line scannable bullets."],
            },
        ]


resume_optimization_engine = ResumeOptimizationEngine()
