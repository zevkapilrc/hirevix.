"""
Per-Project Analysis Engine.
Splits the projects section into individual projects and analyses each one separately.
Generates scores, strengths, weaknesses, missing details, and improved descriptions.
Never invents technologies, metrics, or links that are not in the resume.
"""

import re
from typing import Dict, List, Any, Optional


STRONG_VERBS = [
    "architected", "spearheaded", "developed", "implemented", "designed",
    "launched", "optimized", "built", "engineered", "automated", "integrated",
    "streamlined", "deployed", "created", "reduced", "increased", "improved",
]

WEAK_WORDS = ["basic", "simple", "small", "little", "just", "tried", "attempted"]


def _split_projects(projects_text: str) -> List[Dict[str, str]]:
    """
    Split a projects section into individual projects.
    Heuristic: lines that look like titles (short, capitalized, or followed by bullets).
    """
    if not projects_text or not projects_text.strip():
        return []

    lines = projects_text.strip().split("\n")
    projects: List[Dict[str, str]] = []
    current_title = ""
    current_body_lines: List[str] = []

    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue

        # Detect title-like lines: short, not starting with bullet, possibly capitalized
        is_bullet = bool(re.match(r'^[\u2022\-\*\u2192•]', stripped))
        is_short = len(stripped) < 80
        has_uppercase_start = stripped[0].isupper() if stripped else False

        # A new project title if: short non-bullet line after some content, or first line
        if is_short and not is_bullet and has_uppercase_start and len(stripped.split()) <= 12:
            if current_title:
                projects.append({
                    "title": current_title,
                    "body": "\n".join(current_body_lines).strip(),
                })
            current_title = stripped
            current_body_lines = []
        else:
            current_body_lines.append(stripped)

    # Add last project
    if current_title:
        projects.append({
            "title": current_title,
            "body": "\n".join(current_body_lines).strip(),
        })
    elif current_body_lines:
        # No title detected — treat entire text as one project
        projects.append({
            "title": "Untitled Project",
            "body": "\n".join(current_body_lines).strip(),
        })

    return projects


def _analyze_single_project(title: str, body: str, full_text: str) -> Dict[str, Any]:
    """Analyze a single project and return structured analysis."""
    combined = f"{title} {body}".strip()
    combined_lower = combined.lower()

    score = 15  # Base for existing
    strengths: List[str] = []
    weaknesses: List[str] = []
    missing_details: List[str] = []
    detected_evidence: List[str] = []

    # 1. Title quality
    if title and title != "Untitled Project":
        score += 10
        strengths.append(f"Project title detected: \"{title}\"")
        detected_evidence.append(f"Title: \"{title}\"")
    else:
        weaknesses.append("Project title not clearly identified")
        missing_details.append("Clear project title")

    # 2. Description depth
    word_count = len(combined.split())
    if word_count >= 40:
        score += 10
        strengths.append(f"Detailed description ({word_count} words)")
    elif word_count >= 20:
        score += 5
        weaknesses.append(f"Description is brief ({word_count} words)")
    else:
        weaknesses.append(f"Description is too thin ({word_count} words)")
        missing_details.append("Expanded description with features and outcomes")

    # 3. Technologies
    tech_pattern = r'\b(?:python|java|javascript|typescript|react|next\.?js|node\.?js|express|flask|django|fastapi|spring|mongodb|mysql|postgresql|sqlite|firebase|aws|docker|git|html|css|tailwind|tensorflow|pytorch|scikit|pandas|numpy|opencv|streamlit|flutter|kotlin|swift)\b'
    techs = list(set(re.findall(tech_pattern, combined_lower)))
    if len(techs) >= 3:
        score += 15
        strengths.append(f"Technologies mentioned: {', '.join(techs[:5])}")
        detected_evidence.append(f"Tech stack: {', '.join(techs)}")
    elif len(techs) >= 1:
        score += 8
        weaknesses.append(f"Limited technologies mentioned ({len(techs)})")
        missing_details.append("Complete technology stack used")
    else:
        weaknesses.append("No specific technologies mentioned")
        missing_details.append("Technologies, frameworks, and tools used")

    # 4. GitHub link
    github_match = re.search(r'github\.com/\S+', combined_lower)
    if github_match:
        score += 10
        strengths.append("GitHub repository link provided")
        detected_evidence.append(f"GitHub: {github_match.group()}")
    else:
        missing_details.append("GitHub repository link")

    # 5. Live/demo link
    live_match = re.search(r'https?://(?!github)\S+', combined)
    if live_match:
        score += 5
        strengths.append("Live demo/deployment link provided")
    else:
        missing_details.append("Live demo or deployment URL")

    # 6. Measurable results
    metrics = re.findall(r'\b\d+\s*(?:%|accuracy|users|requests|records|downloads|fps|ms)', combined_lower)
    if metrics:
        score += 10
        strengths.append(f"Measurable results: {', '.join(metrics[:3])}")
        detected_evidence.extend([f"Metric: {m}" for m in metrics[:3]])
    else:
        missing_details.append("Measurable outcomes (accuracy %, user count, performance gains)")

    # 7. Action verbs
    verbs = [v for v in STRONG_VERBS if re.search(r'\b' + v + r'\b', combined_lower)]
    if len(verbs) >= 2:
        score += 10
        strengths.append(f"Strong action verbs: {', '.join(verbs[:3])}")
    elif len(verbs) == 1:
        score += 5
    else:
        weaknesses.append("Lacks strong action verbs")

    # 8. Weak words check
    weak_found = [w for w in WEAK_WORDS if w in combined_lower]
    if weak_found:
        score = max(0, score - 5)
        weaknesses.append(f"Weak words reduce credibility: \"{', '.join(weak_found)}\"")

    # 9. Problem statement / purpose
    purpose_indicators = ["to ", "that ", "which ", "for ", "enabling", "allowing", "helps", "provides"]
    has_purpose = any(p in combined_lower for p in purpose_indicators)
    if has_purpose:
        score += 5
        strengths.append("Project purpose or problem statement detected")
    else:
        missing_details.append("Clear problem statement or purpose")

    # Generate improved description (only using detected information)
    improved = _generate_improved_description(title, body, techs, metrics, verbs, weak_found)

    return {
        "projectName": title,
        "score": min(100, score),
        "detectedEvidence": detected_evidence,
        "strengths": strengths,
        "weaknesses": weaknesses,
        "missingDetails": missing_details,
        "originalDescription": body[:300] if body else "",
        "improvedDescription": improved,
    }


def _generate_improved_description(
    title: str, body: str, techs: List[str], metrics: List[str],
    verbs: List[str], weak_words: List[str]
) -> str:
    """
    Generate an improved version of the project description.
    Uses ONLY information from the original text — never invents technologies or metrics.
    """
    if not body:
        return ""

    improved = body

    # Remove weak words
    for w in weak_words:
        improved = re.sub(r'\b' + w + r'\b', '', improved, flags=re.IGNORECASE)

    # Clean up double spaces
    improved = re.sub(r'\s{2,}', ' ', improved).strip()

    # If no action verb at start, try to restructure
    first_word = improved.split()[0].lower() if improved.split() else ""
    if first_word not in [v.lower() for v in STRONG_VERBS]:
        # Try to prepend "Developed" only if it makes sense
        if not improved[0].isupper():
            improved = improved[0].upper() + improved[1:]

    return improved


def analyze_projects(projects_text: Optional[str], full_text: str) -> Dict[str, Any]:
    """
    Main entry: split projects section and analyze each individually.
    Returns list of per-project analyses and an overall projects score.
    """
    if not projects_text or len(str(projects_text).strip()) < 15:
        return {
            "projectAnalysis": [],
            "overallProjectsScore": 0,
            "projectCount": 0,
            "summary": "No projects section detected in the resume.",
        }

    raw_projects = _split_projects(str(projects_text))
    analyses = []
    total_score = 0

    for proj in raw_projects:
        analysis = _analyze_single_project(proj["title"], proj["body"], full_text)
        analyses.append(analysis)
        total_score += analysis["score"]

    avg_score = round(total_score / max(1, len(analyses)))

    return {
        "projectAnalysis": analyses,
        "overallProjectsScore": avg_score,
        "projectCount": len(analyses),
        "summary": f"{len(analyses)} project(s) analyzed with an average score of {avg_score}/100.",
    }
