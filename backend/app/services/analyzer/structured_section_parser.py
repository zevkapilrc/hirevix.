"""
Structured Section Parser V1.0
Parses raw resume section text (experience, projects) into structured arrays
of individual entries with per-entry metadata.

This is the foundation for differentiated scoring — a 3-project resume
with quantified metrics will now score completely differently from a
1-project resume with vague descriptions.
"""

import re
from typing import Dict, List, Any, Optional, Tuple


# Date patterns commonly found in resumes
DATE_PATTERNS = [
    # "Jan 2023 - Present", "January 2023 – Dec 2024"
    r'(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{4}\s*[-–—]\s*(?:(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{4}|[Pp]resent|[Cc]urrent|[Oo]ngoing)',
    # "2022 - 2024", "2023 - Present"
    r'\b20\d{2}\s*[-–—]\s*(?:20\d{2}|[Pp]resent|[Cc]urrent|[Oo]ngoing)\b',
    # "(2022-2024)" parenthesized
    r'\(\s*20\d{2}\s*[-–—]\s*(?:20\d{2}|[Pp]resent|[Cc]urrent)\s*\)',
]

# Strong action verbs for STAR compliance across all professional domains
STAR_ACTION_VERBS = {
    "tier1": [
        # Tech & Engineering
        "architected", "spearheaded", "pioneered", "transformed", "revolutionized",
        "orchestrated", "championed", "accelerated", "overhauled", "modernized",
        # Business, Management, Finance, Legal
        "audited", "restructured", "negotiated", "formulated", "capitalized",
        "adjudicated", "conceptualized", "established", "forecasted", "institutionalized",
    ],
    "tier2": [
        # Tech & Engineering
        "developed", "implemented", "designed", "launched", "optimized", "built",
        "engineered", "delivered", "automated", "integrated", "streamlined",
        "established", "scaled", "deployed", "led", "managed", "created",
        "reduced", "increased", "improved", "migrated", "refactored",
        # Finance, Marketing, Operations, Research, Design, Education, Healthcare
        "analyzed", "reconciled", "budgeted", "campaigned", "curated",
        "researched", "investigated", "drafted", "authored", "published",
        "taught", "mentored", "diagnosed", "administered", "facilitated",
        "coordinated", "executed", "procured", "supervised", "evaluated",
    ],
    "tier3": [
        "assisted", "helped", "worked", "participated", "supported", "contributed",
        "collaborated", "coordinated", "maintained", "performed", "handled",
        "utilized", "used", "responsible", "attended",
    ],
}

# Domain & Tech skill patterns for tool and stack detection across all disciplines
TECH_KEYWORDS = [
    # Programming & Tech
    "python", "java", "javascript", "typescript", "c++", "c#", "ruby", "go", "rust",
    "swift", "kotlin", "react", "angular", "vue", "next.js", "nextjs", "nuxt",
    "node.js", "nodejs", "express", "fastapi", "django", "flask", "spring",
    "spring boot", "rails", "laravel", ".net", "asp.net",
    "postgresql", "mysql", "mongodb", "redis", "elasticsearch", "sqlite",
    "dynamodb", "firebase", "supabase", "cassandra",
    "aws", "azure", "gcp", "docker", "kubernetes", "terraform",
    "ci/cd", "github actions", "jenkins", "gitlab ci",
    "tensorflow", "pytorch", "scikit-learn", "pandas", "numpy",
    "langchain", "openai", "llm", "rag", "transformers",
    "graphql", "rest api", "grpc", "microservices", "kafka",
    "tailwind", "bootstrap", "sass", "redux", "zustand",
    "jest", "cypress", "selenium", "pytest",
    "html", "css", "sql", "bash", "linux", "git", "github", "gitlab", "jira",
    # Finance, Accounting & Business Analytics
    "tally", "quickbooks", "sap", "sap fico", "xero", "zoho books", "excel",
    "advanced excel", "vba", "macros", "power bi", "tableau", "qlik", "looker",
    "financial modeling", "bloomberg", "gst", "auditing", "dcf",
    # Design, Media & Content
    "figma", "sketch", "adobe xd", "photoshop", "illustrator", "indesign",
    "canva", "after effects", "premiere pro", "blender", "maya", "cinema 4d",
    "autocad", "revit", "sketchup", "wordpress", "webflow", "cms",
    # Marketing & CRM
    "google analytics", "google ads", "meta ads", "hubspot", "salesforce",
    "mailchimp", "semrush", "ahrefs", "seo", "sem", "zoho crm",
    # Research, Healthcare & Science
    "spss", "r", "stata", "matlab", "hplc", "pcr", "spectroscopy", "chromatography",
    "gel electrophoresis", "microscopy", "gmp", "glp", "gcp", "clinical trials",
    # Legal & Compliance
    "contract drafting", "compliance", "due diligence", "gdpr", "ip law",
    # Education
    "moodle", "canvas", "blackboard", "instructional design", "curriculum development",
]


def _has_date(line: str) -> bool:
    """Check if a line contains a date range pattern."""
    for pattern in DATE_PATTERNS:
        if re.search(pattern, line, re.IGNORECASE):
            return True
    return False


def _extract_date_range(line: str) -> Optional[str]:
    """Extract date range from a line."""
    for pattern in DATE_PATTERNS:
        match = re.search(pattern, line, re.IGNORECASE)
        if match:
            return match.group(0).strip()
    return None


def _is_bullet(line: str) -> bool:
    """Check if a line is a bullet point."""
    stripped = line.strip()
    if not stripped:
        return False
    return bool(re.match(r'^[•\-\*\u2022\u2023\u25E6\u2043\u2219\u2192►▸▹→]\s', stripped)) or \
           bool(re.match(r'^\d+[\.)\]]\s', stripped))


def _clean_bullet(line: str) -> str:
    """Remove bullet prefix from a line."""
    cleaned = re.sub(r'^[•\-\*\u2022\u2023\u25E6\u2043\u2219\u2192►▸▹→]\s*', '', line.strip())
    cleaned = re.sub(r'^\d+[\.)\]]\s*', '', cleaned)
    return cleaned.strip()


def _extract_metrics(text: str) -> List[str]:
    """Extract quantified metrics from text."""
    metrics = []
    metrics.extend(re.findall(r'\d+(?:\.\d+)?%', text))
    metrics.extend(re.findall(r'\$[\d,.]+[kKmMbB]?', text))
    metrics.extend(re.findall(r'\b\d+[kKmMbB]?\+?\s*(?:users?|clients?|customers?|requests?|downloads?|transactions?|records?|endpoints?|microservices?|servers?|teams?|people|developers?|engineers?)', text, re.IGNORECASE))
    metrics.extend(re.findall(r'\b\d+x\s*(?:faster|slower|improvement|reduction)', text, re.IGNORECASE))
    metrics.extend(re.findall(r'\b\d+\s*(?:ms|seconds?|minutes?|hours?)\s*(?:reduction|improvement|latency|response)', text, re.IGNORECASE))
    return list(set(metrics))


def _extract_action_verbs(text: str) -> Dict[str, List[str]]:
    """Extract action verbs with their tier classification."""
    text_lower = text.lower()
    result = {"tier1": [], "tier2": [], "tier3": []}
    for tier, verbs in STAR_ACTION_VERBS.items():
        for verb in verbs:
            if re.search(r'\b' + re.escape(verb) + r'\b', text_lower):
                result[tier].append(verb)
    return result


def _extract_tech_stack(text: str) -> List[str]:
    """Extract technologies mentioned in text."""
    text_lower = text.lower()
    found = []
    for tech in TECH_KEYWORDS:
        pattern = r'\b' + re.escape(tech) + r'\b'
        if re.search(pattern, text_lower):
            if len(tech) <= 3:
                found.append(tech.upper())
            elif tech in ("next.js", "nextjs"):
                found.append("Next.js")
            elif tech in ("node.js", "nodejs"):
                found.append("Node.js")
            elif tech in ("react",):
                found.append("React")
            elif tech == "postgresql":
                found.append("PostgreSQL")
            elif tech == "mongodb":
                found.append("MongoDB")
            elif tech == "javascript":
                found.append("JavaScript")
            elif tech == "typescript":
                found.append("TypeScript")
            elif tech == "kubernetes":
                found.append("Kubernetes")
            elif tech == "tensorflow":
                found.append("TensorFlow")
            elif tech == "pytorch":
                found.append("PyTorch")
            elif tech in ("graphql",):
                found.append("GraphQL")
            elif tech == "ci/cd":
                found.append("CI/CD")
            elif tech == "github actions":
                found.append("GitHub Actions")
            elif tech == "spring boot":
                found.append("Spring Boot")
            elif tech == "rest api":
                found.append("REST API")
            elif tech == "scikit-learn":
                found.append("Scikit-learn")
            elif tech == "power bi":
                found.append("Power BI")
            else:
                found.append(tech.title())
    return list(dict.fromkeys(found))


def _is_title_line(line: str) -> bool:
    """Heuristic: is this line likely a job title or project name?"""
    stripped = line.strip()
    if not stripped or len(stripped) > 120:
        return False
    if _is_bullet(stripped):
        return False
    if _has_date(stripped):
        return True
    if re.search(r'\s*[|–—]\s*', stripped) and len(stripped) < 80:
        return True
    words = stripped.split()
    if len(words) <= 8 and sum(1 for w in words if w[0:1].isupper()) >= len(words) * 0.5:
        return True
    return False


def _score_bullet_star(bullet: str) -> Dict[str, Any]:
    """Score a single bullet for STAR compliance."""
    score = 0
    components = []

    verbs = _extract_action_verbs(bullet)
    has_strong_verb = bool(verbs["tier1"] or verbs["tier2"])
    has_weak_verb = bool(verbs["tier3"]) and not has_strong_verb

    if has_strong_verb:
        score += 30
        components.append("strong_action_verb")
    elif has_weak_verb:
        score += 10
        components.append("weak_action_verb")

    tech = _extract_tech_stack(bullet)
    if tech:
        score += 20
        components.append("technical_context")

    metrics = _extract_metrics(bullet)
    if metrics:
        score += 40
        components.append("quantified_result")
    elif re.search(r'\b(?:resulting|leading to|improving|enabling|achieving)\b', bullet, re.IGNORECASE):
        score += 15
        components.append("qualitative_result")

    if len(bullet.split()) >= 12:
        score += 10
        components.append("substantive_length")

    return {
        "score": min(100, score),
        "components": components,
        "has_metric": bool(metrics),
        "metrics": metrics,
        "action_verbs": verbs,
        "tech_mentioned": tech,
        "strength": "strong" if score >= 60 else ("moderate" if score >= 35 else "weak"),
    }


def parse_experience_entries(raw_text: Optional[str]) -> List[Dict[str, Any]]:
    """
    Parse raw experience section text into structured entries.
    Each entry represents one job/position with title, company, dates, bullets.
    """
    if not raw_text or len(raw_text.strip()) < 20:
        return []

    lines = raw_text.split("\n")
    entries: List[Dict[str, Any]] = []
    current_entry: Optional[Dict[str, Any]] = None

    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue

        if _is_title_line(stripped) and not _is_bullet(stripped):
            if current_entry and (current_entry.get("bullets") or current_entry.get("title")):
                entries.append(current_entry)

            date_range = _extract_date_range(stripped)
            title_text = stripped
            if date_range:
                title_text = stripped.replace(date_range, "").strip()
                title_text = re.sub(r'[|–—,]\s*$', '', title_text).strip()
                title_text = re.sub(r'^\s*[|–—,]', '', title_text).strip()

            title = title_text
            company = None
            for sep in [" | ", " – ", " — ", " at ", " @ "]:
                if sep in title_text:
                    parts = title_text.split(sep, 1)
                    title = parts[0].strip()
                    company = parts[1].strip()
                    break

            current_entry = {
                "title": title,
                "company": company,
                "date_range": date_range,
                "raw_header": stripped,
                "bullets": [],
                "raw_bullets": [],
                "metrics_found": [],
                "action_verbs": {"tier1": [], "tier2": [], "tier3": []},
                "tech_stack": [],
                "bullet_scores": [],
            }
        elif _is_bullet(stripped) and current_entry is not None:
            bullet_text = _clean_bullet(stripped)
            if len(bullet_text) > 10:
                current_entry["bullets"].append(bullet_text)
                current_entry["raw_bullets"].append(stripped)
                bullet_score = _score_bullet_star(bullet_text)
                current_entry["bullet_scores"].append(bullet_score)
                current_entry["metrics_found"].extend(bullet_score["metrics"])
                for tier in ["tier1", "tier2", "tier3"]:
                    current_entry["action_verbs"][tier].extend(bullet_score["action_verbs"][tier])
                current_entry["tech_stack"].extend(bullet_score["tech_mentioned"])
        elif current_entry is not None and len(stripped) > 15:
            if not _is_title_line(stripped):
                current_entry["bullets"].append(stripped)
                bullet_score = _score_bullet_star(stripped)
                current_entry["bullet_scores"].append(bullet_score)
                current_entry["metrics_found"].extend(bullet_score["metrics"])
                current_entry["tech_stack"].extend(bullet_score["tech_mentioned"])
        elif current_entry is None and len(stripped) > 15:
            current_entry = {
                "title": stripped[:60],
                "company": None,
                "date_range": _extract_date_range(stripped),
                "raw_header": stripped,
                "bullets": [],
                "raw_bullets": [],
                "metrics_found": [],
                "action_verbs": {"tier1": [], "tier2": [], "tier3": []},
                "tech_stack": [],
                "bullet_scores": [],
            }

    if current_entry and (current_entry.get("bullets") or current_entry.get("title")):
        entries.append(current_entry)

    for entry in entries:
        entry["tech_stack"] = list(dict.fromkeys(entry["tech_stack"]))
        entry["metrics_found"] = list(set(entry["metrics_found"]))
        for tier in ["tier1", "tier2", "tier3"]:
            entry["action_verbs"][tier] = list(set(entry["action_verbs"][tier]))

    for entry in entries:
        bullet_scores = [bs["score"] for bs in entry.get("bullet_scores", [])]
        entry["avg_bullet_score"] = round(sum(bullet_scores) / max(1, len(bullet_scores)), 1) if bullet_scores else 0
        entry["bullet_count"] = len(entry["bullets"])
        entry["has_metrics"] = bool(entry["metrics_found"])
        entry["has_strong_verbs"] = bool(entry["action_verbs"]["tier1"] or entry["action_verbs"]["tier2"])
        entry["star_compliance"] = "high" if entry["avg_bullet_score"] >= 60 else ("moderate" if entry["avg_bullet_score"] >= 35 else "low")

    return entries


def parse_project_entries(raw_text: Optional[str]) -> List[Dict[str, Any]]:
    """
    Parse raw projects section text into structured project entries.
    Each entry represents one project with name, description, tech stack, links, bullets.
    """
    if not raw_text or len(raw_text.strip()) < 20:
        return []

    lines = raw_text.split("\n")
    entries: List[Dict[str, Any]] = []
    current_entry: Optional[Dict[str, Any]] = None

    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue

        is_new_project = False
        if _is_title_line(stripped) and not _is_bullet(stripped):
            is_new_project = True
        elif not _is_bullet(stripped) and len(stripped) < 80 and stripped[0:1].isupper():
            is_new_project = True

        if is_new_project:
            if current_entry and (current_entry.get("bullets") or current_entry.get("name")):
                entries.append(current_entry)

            links = re.findall(r'https?://[^\s<>"]+', stripped)
            github_link = next((l for l in links if "github" in l.lower()), None)
            demo_link = next((l for l in links if "github" not in l.lower()), None)

            name = stripped
            for link in links:
                name = name.replace(link, "").strip()
            name = re.sub(r'[|–—]\s*$', '', name).strip()
            name = re.sub(r'\(\s*\)', '', name).strip()

            tech_stack = _extract_tech_stack(stripped)

            current_entry = {
                "name": name[:100],
                "description": "",
                "raw_header": stripped,
                "bullets": [],
                "raw_bullets": [],
                "tech_stack": tech_stack,
                "links": links,
                "github_link": github_link,
                "demo_link": demo_link,
                "metrics_found": [],
                "bullet_scores": [],
            }
        elif _is_bullet(stripped) and current_entry is not None:
            bullet_text = _clean_bullet(stripped)
            if len(bullet_text) > 10:
                current_entry["bullets"].append(bullet_text)
                current_entry["raw_bullets"].append(stripped)
                bullet_score = _score_bullet_star(bullet_text)
                current_entry["bullet_scores"].append(bullet_score)
                current_entry["metrics_found"].extend(bullet_score["metrics"])
                current_entry["tech_stack"].extend(bullet_score["tech_mentioned"])
        elif current_entry is not None and len(stripped) > 15:
            if not current_entry["description"]:
                current_entry["description"] = stripped
            else:
                current_entry["bullets"].append(stripped)
                bullet_score = _score_bullet_star(stripped)
                current_entry["bullet_scores"].append(bullet_score)
                current_entry["tech_stack"].extend(bullet_score["tech_mentioned"])
        elif current_entry is None and len(stripped) > 15:
            current_entry = {
                "name": stripped[:80],
                "description": "",
                "raw_header": stripped,
                "bullets": [],
                "raw_bullets": [],
                "tech_stack": _extract_tech_stack(stripped),
                "links": re.findall(r'https?://[^\s<>"]+', stripped),
                "github_link": None,
                "demo_link": None,
                "metrics_found": [],
                "bullet_scores": [],
            }

    if current_entry and (current_entry.get("bullets") or current_entry.get("name")):
        entries.append(current_entry)

    for entry in entries:
        entry["tech_stack"] = list(dict.fromkeys(entry["tech_stack"]))
        entry["metrics_found"] = list(set(entry["metrics_found"]))

        bullet_scores = [bs["score"] for bs in entry.get("bullet_scores", [])]
        entry["avg_bullet_score"] = round(sum(bullet_scores) / max(1, len(bullet_scores)), 1) if bullet_scores else 0
        entry["bullet_count"] = len(entry["bullets"])
        entry["has_metrics"] = bool(entry["metrics_found"])
        entry["has_links"] = bool(entry["links"])
        entry["has_github"] = bool(entry["github_link"])
        entry["tech_depth"] = len(entry["tech_stack"])

        quality_score = 0
        if entry["has_metrics"]: quality_score += 25
        if entry["has_links"]: quality_score += 20
        if entry["has_github"] or any(k in str(entry.get("links", [])).lower() for k in ["behance", "dribbble", "medium", "figma", "doi", "kaggle"]):
            quality_score += 15
        if entry["tech_depth"] >= 2: quality_score += 15
        if entry["bullet_count"] >= 2: quality_score += 15
        if entry["description"]: quality_score += 10
        entry["quality_tier"] = "high" if quality_score >= 60 else ("moderate" if quality_score >= 35 else "low")
        entry["quality_score"] = min(100, quality_score)

    return entries


def get_structured_sections(sections: Dict[str, str]) -> Dict[str, Any]:
    """
    Main entry point: Takes raw sections dict and returns structured parsing for all sections.
    """
    experience_entries = parse_experience_entries(sections.get("experience"))
    project_entries = parse_project_entries(sections.get("projects"))

    all_exp_bullets = [b for e in experience_entries for b in e.get("bullets", [])]
    all_proj_bullets = [b for p in project_entries for b in p.get("bullets", [])]
    total_bullets = len(all_exp_bullets) + len(all_proj_bullets)

    all_exp_metrics = [m for e in experience_entries for m in e.get("metrics_found", [])]
    all_proj_metrics = [m for p in project_entries for m in p.get("metrics_found", [])]
    total_metrics = len(set(all_exp_metrics + all_proj_metrics))

    quantification_rate = round((total_metrics / max(1, total_bullets)) * 100, 1) if total_bullets else 0

    all_tech = []
    for e in experience_entries:
        all_tech.extend(e.get("tech_stack", []))
    for p in project_entries:
        all_tech.extend(p.get("tech_stack", []))
    unique_tech = list(dict.fromkeys(all_tech))

    return {
        "experience": {
            "entries": experience_entries,
            "entry_count": len(experience_entries),
            "total_bullets": len(all_exp_bullets),
            "total_metrics": len(set(all_exp_metrics)),
        },
        "projects": {
            "entries": project_entries,
            "entry_count": len(project_entries),
            "total_bullets": len(all_proj_bullets),
            "total_metrics": len(set(all_proj_metrics)),
        },
        "global_stats": {
            "total_entries": len(experience_entries) + len(project_entries),
            "total_bullets": total_bullets,
            "total_metrics": total_metrics,
            "quantification_rate": quantification_rate,
            "unique_tech_stack": unique_tech,
            "tech_diversity": len(unique_tech),
        },
    }
