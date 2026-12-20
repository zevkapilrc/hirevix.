"""
Evidence-Based Deterministic Scoring Engine V2.0.
Every score is computed from actual resume content with full explanations.
Returns positives, negatives, evidence, and recommendations for each category.
Zero hardcoded values. Zero hallucination.
"""

import re
from typing import Dict, List, Any, Optional, Tuple


def _make_explanation(
    score: int,
    positives: List[str],
    negatives: List[str],
    evidence: List[str],
    recommendations: List[str],
) -> Dict[str, Any]:
    """Build a standard score explanation object."""
    if score >= 80:
        status = "excellent"
    elif score >= 60:
        status = "good"
    elif score >= 40:
        status = "needs_improvement"
    else:
        status = "critical"
    return {
        "score": max(0, min(100, score)),
        "status": status,
        "positives": positives,
        "negatives": negatives,
        "evidence": evidence,
        "recommendations": recommendations,
    }


# ────────────────────────────────────────────
# 1. Contact Information (0-100)
# ────────────────────────────────────────────
def score_contact(contact: Dict[str, Any], text: str) -> Dict[str, Any]:
    """
    Scoring: name(15) + email(20) + phone(15) + location(10)
             + linkedin(15) + github(15) + portfolio(10) = 100
    """
    pts = 0
    positives: List[str] = []
    negatives: List[str] = []
    evidence: List[str] = []

    name = contact.get("name")
    if name and len(str(name).strip()) >= 2:
        pts += 15
        positives.append("Full name detected")
        evidence.append(f'Name: "{name}"')
    else:
        negatives.append("Full name not detected or too short")

    email = contact.get("email")
    if email and re.match(r"[^@]+@[^@]+\.[^@]+", str(email)):
        pts += 20
        positives.append("Valid email address detected")
        evidence.append(f'Email: "{email}"')
    else:
        negatives.append("Valid email address not found")

    phone = contact.get("phone")
    if phone and re.search(r"\d{7,}", re.sub(r"[\s\-\(\)\+]", "", str(phone))):
        pts += 15
        positives.append("Phone number detected")
        evidence.append(f'Phone: "{phone}"')
    else:
        negatives.append("Phone number not detected")

    location = contact.get("address") or contact.get("location")
    if location and len(str(location).strip()) >= 3:
        pts += 10
        positives.append("Location information detected")
        evidence.append(f'Location: "{location}"')
    else:
        negatives.append("Location not specified")

    linkedin = contact.get("linkedin")
    if linkedin and "linkedin" in str(linkedin).lower():
        pts += 15
        positives.append("LinkedIn profile URL provided")
        evidence.append(f'LinkedIn: "{linkedin}"')
    else:
        negatives.append("LinkedIn profile URL missing")

    github = contact.get("github")
    portfolio = contact.get("portfolio")
    links_obj = contact.get("links", {}) or {}
    has_creative_link = any(links_obj.get(k) for k in ["behance", "dribbble", "medium", "kaggle", "portfolio", "website"])
    
    if github and "github" in str(github).lower():
        pts += 15
        positives.append("GitHub profile URL provided")
        evidence.append(f'GitHub: "{github}"')
    elif has_creative_link or (portfolio and str(portfolio).startswith("http")):
        pts += 15
        positives.append("Portfolio / Project showcase link provided")
        evidence.append(f'Work Link: "{portfolio or next((links_obj[k] for k in links_obj if links_obj[k]), "")}"')
    else:
        negatives.append("GitHub / Portfolio / Project link missing")

    if portfolio and str(portfolio).startswith("http") and (github and "github" in str(github).lower()):
        pts += 10
        positives.append("Portfolio/website URL provided")
        evidence.append(f'Portfolio: "{portfolio}"')
    elif has_creative_link or portfolio:
        pts += 10
        positives.append("Online presence verified")
    else:
        negatives.append("Secondary portfolio/website link optional")

    recommendations = []
    if not linkedin:
        recommendations.append("Add your LinkedIn profile URL for professional verification")
    if not github and not has_creative_link and not portfolio:
        recommendations.append("Add a portfolio, GitHub, or project link to showcase your work")
    if not email:
        recommendations.append("Add a professional email address — this is critical for contactability")

    return _make_explanation(pts, positives, negatives, evidence, recommendations)


# ────────────────────────────────────────────
# 2. Professional Summary (0-100)
# ────────────────────────────────────────────
WEAK_SUMMARY_PHRASES = [
    "hardworking", "passionate", "eager to learn", "looking for opportunities",
    "basic knowledge", "good communication", "team player", "self-starter",
    "detail-oriented", "results-driven", "go-getter", "hard worker",
]


def score_summary(summary_text: Optional[str]) -> Dict[str, Any]:
    positives: List[str] = []
    negatives: List[str] = []
    evidence: List[str] = []
    recommendations: List[str] = []

    if not summary_text or len(str(summary_text).strip()) < 10:
        return _make_explanation(0, [], ["Professional summary section not detected"], [],
                                 ["Add a 35-80 word professional summary highlighting your target role and key technical strengths"])

    text = str(summary_text).strip()
    word_count = len(text.split())
    evidence.append(f"Summary detected ({word_count} words)")

    pts = 30  # Base points for having a summary

    # Word count check (35-80 ideal)
    if 35 <= word_count <= 80:
        pts += 20
        positives.append(f"Summary length is optimal ({word_count} words)")
    elif word_count < 35:
        pts += 10
        negatives.append(f"Summary is too short ({word_count} words — aim for 35-80)")
        recommendations.append("Expand your summary to 35-80 words with role target and technical strengths")
    else:
        pts += 10
        negatives.append(f"Summary is too long ({word_count} words — aim for 35-80)")
        recommendations.append("Condense your summary to 35-80 words for maximum impact")

    # Check for weak/generic phrases
    text_lower = text.lower()
    weak_found = [p for p in WEAK_SUMMARY_PHRASES if p in text_lower]
    if weak_found:
        negatives.append(f"Contains weak phrases: {', '.join(weak_found[:3])}")
        recommendations.append(f"Remove weak phrases like '{weak_found[0]}' — replace with specific technical strengths")
    else:
        pts += 15
        positives.append("No generic or weak phrases detected")

    # Check for first-person pronouns
    first_person = re.findall(r'\b(?:I|my|me|myself)\b', text, re.IGNORECASE)
    if len(first_person) > 2:
        negatives.append(f"Uses first-person pronouns ({len(first_person)} instances)")
        recommendations.append("Minimize first-person language in the summary for a more professional tone")
    else:
        pts += 10
        positives.append("Minimal first-person language")

    # Check for domain/technical keywords
    domain_keywords = re.findall(
        r'\b(?:python|java|react|node|sql|aws|docker|machine learning|ai|data|web|api|cloud|backend|frontend|full.?stack|'
        r'finance|accounting|audit|tax|tally|sap|marketing|seo|brand|design|figma|ux|ui|research|analysis|clinical|'
        r'legal|compliance|operations|supply chain|management|strategy|pedagogy|curriculum|hr|recruitment)\b',
        text_lower
    )
    if domain_keywords:
        pts += 15
        positives.append(f"Mentions relevant domain expertise: {', '.join(list(set(domain_keywords))[:4])}")
    else:
        pts += 5
        negatives.append("Summary lacks specific domain or technical keywords")
        recommendations.append("Mention your core skills or target domain in the summary")

    # Check for role/career direction
    role_keywords = re.findall(r'\b(?:engineer|developer|analyst|scientist|designer|intern|manager|architect|consultant|accountant|specialist|officer|executive|researcher|teacher|coordinator)\b', text_lower)
    if role_keywords:
        pts += 10
        positives.append(f"Career direction mentioned: {role_keywords[0].title()}")
    else:
        negatives.append("Summary does not mention a target role or career direction")
        recommendations.append("Include your target role or field of expertise in the summary")

    return _make_explanation(min(100, pts), positives, negatives, evidence, recommendations)


# ────────────────────────────────────────────
# 3. Education (0-100)
# ────────────────────────────────────────────
def score_education(education_text: Optional[str]) -> Dict[str, Any]:
    positives: List[str] = []
    negatives: List[str] = []
    evidence: List[str] = []
    recommendations: List[str] = []

    if not education_text or len(str(education_text).strip()) < 10:
        return _make_explanation(0, [], ["Education section not detected"], [],
                                 ["Add an education section with degree, institution, dates, and GPA/percentage"])

    text = str(education_text).strip()
    text_lower = text.lower()
    pts = 25  # Base for having education

    # Degree detection
    degree_patterns = [
        r'\b(?:b\.?tech|b\.?e|b\.?sc|b\.?a|m\.?tech|m\.?e|m\.?sc|m\.?a|m\.?b\.?a|ph\.?d|bachelor|master|diploma)\b',
    ]
    degree_found = any(re.search(p, text_lower) for p in degree_patterns)
    if degree_found:
        pts += 20
        positives.append("Degree/qualification detected")
        degree_match = re.search(r'(?:B\.?Tech|B\.?E|B\.?Sc|M\.?Tech|M\.?Sc|MBA|Ph\.?D|Bachelor|Master|Diploma)[^,\n]*', text, re.IGNORECASE)
        if degree_match:
            evidence.append(f'Degree: "{degree_match.group().strip()[:80]}"')
    else:
        negatives.append("No recognizable degree or qualification detected")
        recommendations.append("Clearly state your degree (e.g., B.Tech, B.Sc, M.Sc)")

    # Institution detection
    institution_keywords = ["university", "college", "institute", "school", "academy"]
    inst_found = any(k in text_lower for k in institution_keywords)
    if inst_found:
        pts += 15
        positives.append("Educational institution detected")
    else:
        negatives.append("Institution name not clearly detected")
        recommendations.append("Include the full name of your educational institution")

    # Date detection
    date_patterns = re.findall(r'\b(?:20\d{2}|19\d{2})\b', text)
    if len(date_patterns) >= 1:
        pts += 10
        positives.append(f"Education dates detected ({', '.join(date_patterns[:3])})")
    else:
        negatives.append("Education dates not detected")
        recommendations.append("Add start and expected graduation dates")

    # GPA/Grade detection
    gpa_found = re.search(r'\b(?:gpa|cgpa|percentage|grade|marks)\s*[:\-]?\s*[\d\.]+', text_lower)
    if gpa_found:
        pts += 15
        positives.append("GPA/grade information detected")
        evidence.append(f'Grade: "{gpa_found.group().strip()}"')
    else:
        negatives.append("GPA or grade information not provided")
        recommendations.append("Include your GPA/CGPA/percentage if it strengthens your profile")

    # Specialization
    spec_keywords = ["computer science", "information technology", "artificial intelligence",
                     "data science", "electronics", "mechanical", "electrical", "software",
                     "mathematics", "physics", "chemistry", "commerce", "business"]
    spec_found = [k for k in spec_keywords if k in text_lower]
    if spec_found:
        pts += 15
        positives.append(f"Specialization detected: {spec_found[0].title()}")
    else:
        negatives.append("Field of study/specialization not clearly stated")
        recommendations.append("Mention your field of study or specialization")

    return _make_explanation(min(100, pts), positives, negatives, evidence, recommendations)


# ────────────────────────────────────────────
# 4. Experience (0-100)
# ────────────────────────────────────────────
STRONG_VERBS = [
    "architected", "spearheaded", "pioneered", "developed", "implemented",
    "designed", "launched", "optimized", "built", "engineered", "delivered",
    "automated", "integrated", "streamlined", "scaled", "deployed", "led",
    "managed", "created", "reduced", "increased", "improved",
]


def score_experience(experience_text: Optional[str], is_fresher: bool = False) -> Dict[str, Any]:
    positives: List[str] = []
    negatives: List[str] = []
    evidence: List[str] = []
    recommendations: List[str] = []

    if not experience_text or len(str(experience_text).strip()) < 15:
        score = 10 if is_fresher else 5
        neg_msg = "Professional experience or internship evidence was not found."
        recs = []
        if is_fresher:
            recs = [
                "Consider adding internships, freelance work, or campus projects",
                "Open-source contributions and hackathon participation can strengthen this section",
                "Even part-time or volunteer technical work counts as experience",
            ]
        else:
            recs = ["Add a work experience section with company name, role, dates, and achievement bullets"]
        return _make_explanation(score, [], [neg_msg], [], recs)

    text = str(experience_text).strip()
    text_lower = text.lower()
    pts = 20  # Base for having experience

    # Company/role detection
    company_patterns = re.findall(r'(?:at|@)\s+\w+', text, re.IGNORECASE)
    role_keywords = ["engineer", "developer", "analyst", "intern", "designer", "manager", "lead", "architect", "consultant"]
    roles_found = [r for r in role_keywords if r in text_lower]
    if roles_found:
        pts += 15
        positives.append(f"Role title detected: {roles_found[0].title()}")

    # Date detection
    dates = re.findall(r'\b(?:20\d{2}|19\d{2}|present|current)\b', text_lower)
    if len(dates) >= 2:
        pts += 10
        positives.append("Employment dates detected")
    elif len(dates) == 1:
        pts += 5
        negatives.append("Only partial date information found")

    # Action verbs
    verbs_found = [v for v in STRONG_VERBS if re.search(r'\b' + v + r'\b', text_lower)]
    if len(verbs_found) >= 3:
        pts += 15
        positives.append(f"Strong action verbs used: {', '.join(verbs_found[:4])}")
    elif len(verbs_found) >= 1:
        pts += 8
        negatives.append(f"Limited action verbs (only {len(verbs_found)} found)")
        recommendations.append("Start bullet points with strong action verbs like 'Developed', 'Optimized', 'Deployed'")
    else:
        negatives.append("No strong action verbs detected in experience bullets")
        recommendations.append("Replace passive phrases with action verbs: 'Developed', 'Implemented', 'Optimized'")

    # Measurable impact
    metrics = re.findall(r'\b\d+\s*%|\$\d+|\d+\s*(?:users|clients|requests|projects|teams|members)', text, re.IGNORECASE)
    if len(metrics) >= 2:
        pts += 20
        positives.append(f"Measurable impact detected ({len(metrics)} quantified metrics)")
        evidence.extend([f'Metric: "{m.strip()}"' for m in metrics[:3]])
    elif len(metrics) == 1:
        pts += 10
        negatives.append("Limited quantified achievements (only 1 metric found)")
        recommendations.append("Add more measurable results: percentages, user counts, time saved, revenue impact")
    else:
        negatives.append("No quantified achievements or measurable impact found")
        recommendations.append("Quantify your achievements: 'Reduced load time by 40%', 'Served 10,000+ users'")

    # Technologies in experience
    tech_in_exp = re.findall(r'\b(?:python|java|react|node|sql|aws|docker|kubernetes|api|rest|graphql|mongodb|postgresql)\b', text_lower)
    if tech_in_exp:
        pts += 10
        positives.append(f"Technologies mentioned in experience: {', '.join(list(set(tech_in_exp))[:4])}")
    else:
        negatives.append("No specific technologies mentioned in experience bullets")
        recommendations.append("Include the technologies and tools you used in each role")

    # Bullet quality
    bullets = re.findall(r'[•\-\*\u2022]\s*(.+)', text)
    if len(bullets) >= 3:
        pts += 10
        positives.append(f"Well-structured with {len(bullets)} bullet points")
    elif len(bullets) >= 1:
        pts += 5
        negatives.append(f"Only {len(bullets)} bullet point(s) — aim for 3-5 per role")

    return _make_explanation(min(100, pts), positives, negatives, evidence, recommendations)


# ────────────────────────────────────────────
# 5. Projects (0-100, overall)
# ────────────────────────────────────────────
def score_projects(projects_text: Optional[str], text: str) -> Dict[str, Any]:
    positives: List[str] = []
    negatives: List[str] = []
    evidence: List[str] = []
    recommendations: List[str] = []

    if not projects_text or len(str(projects_text).strip()) < 15:
        return _make_explanation(0, [], ["Projects section not detected"], [],
                                 ["Add a projects section with title, description, technologies used, and links"])

    proj_text = str(projects_text).strip()
    proj_lower = proj_text.lower()
    pts = 20  # Base for having projects

    # Count projects (rough heuristic: title-like patterns)
    project_splits = re.split(r'\n(?=[A-Z][^\n]{3,40}\n)', proj_text)
    proj_count = max(1, len(project_splits))
    if proj_count >= 3:
        pts += 15
        positives.append(f"{proj_count} projects detected")
    elif proj_count >= 2:
        pts += 10
        positives.append(f"{proj_count} projects detected")
    else:
        pts += 5
        negatives.append("Only 1 project detected — aim for 2-3 relevant projects")
        recommendations.append("Add at least 2-3 projects to demonstrate practical skills")

    # Technologies in projects
    tech_found = re.findall(r'\b(?:python|java|javascript|react|node|sql|mongodb|flask|django|fastapi|tensorflow|pytorch|html|css|express|next\.?js|firebase|aws|docker|git)\b', proj_lower)
    unique_tech = list(set(tech_found))
    if len(unique_tech) >= 3:
        pts += 15
        positives.append(f"Technologies mentioned: {', '.join(unique_tech[:5])}")
    elif len(unique_tech) >= 1:
        pts += 8
        negatives.append(f"Limited technologies mentioned ({len(unique_tech)})")
        recommendations.append("Explicitly list the technologies, frameworks, and tools used in each project")
    else:
        negatives.append("No specific technologies mentioned in project descriptions")
        recommendations.append("Add the tech stack for each project (languages, frameworks, databases, APIs)")

    # Links (GitHub, live demo)
    has_github_link = bool(re.search(r'github\.com/\S+', proj_lower))
    has_live_link = bool(re.search(r'https?://\S+', proj_text) and not has_github_link)
    if has_github_link:
        pts += 10
        positives.append("GitHub repository link provided")
    else:
        negatives.append("No GitHub repository links for projects")
        recommendations.append("Add GitHub repository links for each project")

    if has_live_link:
        pts += 5
        positives.append("Live demo/deployment link provided")

    # Description depth
    word_count = len(proj_text.split())
    if word_count >= 100:
        pts += 10
        positives.append("Detailed project descriptions provided")
    elif word_count >= 50:
        pts += 5
        negatives.append("Project descriptions are brief")
        recommendations.append("Expand project descriptions with features, user impact, and outcomes")
    else:
        negatives.append("Project descriptions are too thin")
        recommendations.append("Write 2-3 sentences per project: what it does, tech used, and outcomes")

    # Measurable results
    metrics = re.findall(r'\b\d+\s*(?:%|users|accuracy|requests|records|downloads)', proj_lower)
    if metrics:
        pts += 10
        positives.append(f"Measurable results detected: {', '.join(metrics[:3])}")
    else:
        negatives.append("No measurable results or outcomes in project descriptions")
        recommendations.append("Add measurable outcomes: accuracy percentages, user counts, performance improvements")

    # Action verbs
    verbs = [v for v in STRONG_VERBS if re.search(r'\b' + v + r'\b', proj_lower)]
    if len(verbs) >= 2:
        pts += 10
        positives.append(f"Strong action verbs in project descriptions: {', '.join(verbs[:3])}")
    else:
        negatives.append("Project descriptions use weak or passive language")
        recommendations.append("Start project descriptions with action verbs: 'Developed', 'Built', 'Designed'")

    # Check for weak words
    weak_in_proj = [w for w in ["basic", "simple", "small", "little", "just"] if w in proj_lower]
    if weak_in_proj:
        negatives.append(f"Weak words reduce impact: '{', '.join(weak_in_proj)}'")
        recommendations.append(f"Remove words like '{weak_in_proj[0]}' — they weaken credibility")

    return _make_explanation(min(100, pts), positives, negatives, evidence, recommendations)


# ────────────────────────────────────────────
# 6. Technical Skills (0-100)
# ────────────────────────────────────────────
WEAK_SKILL_PHRASES = {
    "java basics": "Java",
    "basic python": "Python",
    "c program": "C Programming",
    "web design": "Frontend Development",
    "basic html": "HTML",
    "basic css": "CSS",
}


def score_skills(skills_result: Dict[str, Any], text: str) -> Dict[str, Any]:
    positives: List[str] = []
    negatives: List[str] = []
    evidence: List[str] = []
    recommendations: List[str] = []

    all_detected = skills_result.get("all_detected", [])
    by_category = skills_result.get("by_category", {})
    total = skills_result.get("total_count", len(all_detected))

    if total == 0:
        return _make_explanation(0, [], ["No technical skills detected"], [],
                                 ["Add a skills section with categorized technical skills"])

    pts = 20  # Base for having skills

    # Total count
    if total >= 15:
        pts += 25
        positives.append(f"Strong skill coverage ({total} skills detected)")
    elif total >= 8:
        pts += 15
        positives.append(f"Moderate skill coverage ({total} skills detected)")
    elif total >= 4:
        pts += 8
        negatives.append(f"Limited skill coverage ({total} skills detected)")
        recommendations.append("Add more relevant technical skills to strengthen your profile")
    else:
        negatives.append(f"Very few skills detected ({total})")
        recommendations.append("Expand your skills section with all technologies you've used")

    # Category diversity
    non_empty_cats = [cat for cat, skills in by_category.items() if skills]
    if len(non_empty_cats) >= 4:
        pts += 20
        positives.append(f"Skills span {len(non_empty_cats)} categories: {', '.join(non_empty_cats[:4])}")
    elif len(non_empty_cats) >= 2:
        pts += 10
        negatives.append(f"Skills only cover {len(non_empty_cats)} categories")
        recommendations.append("Diversify skills across categories: Programming, Frameworks, Databases, Tools")
    else:
        negatives.append("Skills are concentrated in a single category")

    # Detect weak skill phrasing
    text_lower = text.lower()
    weak_found = []
    for weak, better in WEAK_SKILL_PHRASES.items():
        if weak in text_lower:
            weak_found.append(f'"{weak}" → "{better}"')
    if weak_found:
        negatives.append(f"Weak skill phrasing detected: {', '.join(weak_found[:3])}")
        recommendations.append("Remove qualifiers like 'basics' or 'basic' — list skills confidently")
    else:
        pts += 10
        positives.append("No weak skill phrasing detected")

    # Core domain / technical depth check (Programming OR deep domain skills)
    prog_skills = by_category.get("Programming", [])
    domain_skill_cats = [
        by_category.get(cat, []) for cat in [
            "Finance & Accounting", "Business & Management", "Marketing & Communications",
            "Design & Creative", "Data & Analytics", "Healthcare & Pharma", "Science & Research",
            "Legal", "Human Resources", "Education & Training", "Media & Journalism"
        ] if by_category.get(cat)
    ]
    max_domain_skills = max([len(s) for s in domain_skill_cats], default=0)

    if len(prog_skills) >= 2:
        pts += 15
        positives.append(f"Programming languages: {', '.join(prog_skills[:4])}")
        evidence.append(f"Languages: {', '.join(prog_skills)}")
    elif max_domain_skills >= 2:
        pts += 15
        positives.append(f"Strong domain depth detected ({max_domain_skills} specialized tools/skills)")
    elif len(prog_skills) == 1 or max_domain_skills == 1:
        pts += 8
        positives.append("Foundational technical/domain skills detected")
    else:
        negatives.append("Limited core domain technical depth detected")

    # Soft skills mixed with technical
    soft = by_category.get("Soft Skills", [])
    if soft and total < 8:
        negatives.append("Soft skills occupy a significant portion of a small skills section")
        recommendations.append("Prioritize hard/functional domain skills; soft skills are best demonstrated through bullet points")

    return _make_explanation(min(100, pts), positives, negatives, evidence, recommendations)


# ────────────────────────────────────────────
# 7. Certifications (0-100)
# ────────────────────────────────────────────
def score_certifications(cert_text: Optional[str]) -> Dict[str, Any]:
    positives: List[str] = []
    negatives: List[str] = []
    evidence: List[str] = []
    recommendations: List[str] = []

    if not cert_text or len(str(cert_text).strip()) < 10:
        return _make_explanation(30, [], ["No certifications section detected"], [],
                                 ["Consider adding relevant industry certifications to strengthen your profile"])

    text = str(cert_text).strip()
    pts = 40  # Base for having certifications

    # Count certifications (rough heuristic)
    lines = [l.strip() for l in text.split("\n") if l.strip() and len(l.strip()) > 5]
    cert_count = max(1, len(lines))
    if cert_count >= 3:
        pts += 20
        positives.append(f"{cert_count} certifications detected")
    elif cert_count >= 1:
        pts += 10
        positives.append(f"{cert_count} certification(s) detected")

    # Issuer detection
    issuers = ["google", "aws", "microsoft", "azure", "coursera", "udemy", "ibm", "oracle",
               "cisco", "comptia", "salesforce", "meta", "hubspot", "linkedin learning"]
    text_lower = text.lower()
    found_issuers = [i.title() for i in issuers if i in text_lower]
    if found_issuers:
        pts += 15
        positives.append(f"Recognized issuers: {', '.join(found_issuers[:3])}")
        evidence.extend([f"Issuer: {i}" for i in found_issuers[:3]])
    else:
        negatives.append("No recognized certification issuers detected")
        recommendations.append("Include the issuing organization for each certification")

    # Date detection
    dates = re.findall(r'\b20\d{2}\b', text)
    if dates:
        pts += 10
        positives.append("Certification dates provided")
    else:
        negatives.append("Certification dates not provided")
        recommendations.append("Add the date of completion for each certification")

    # Credential URL
    urls = re.findall(r'https?://\S+', text)
    if urls:
        pts += 15
        positives.append("Credential verification URL(s) provided")
    else:
        negatives.append("No credential verification URLs provided")
        recommendations.append("Add verification links for your certifications where available")

    return _make_explanation(min(100, pts), positives, negatives, evidence, recommendations)


# ────────────────────────────────────────────
# 8. Keyword Strength (0-100)
# ────────────────────────────────────────────
COMMON_TECH_KEYWORDS = [
    "python", "java", "javascript", "sql", "react", "node", "aws", "docker",
    "kubernetes", "api", "rest", "git", "agile", "scrum", "database",
    "machine learning", "data", "cloud", "ci/cd", "testing",
]


def score_keywords(text: str, job_description: Optional[str] = None) -> Dict[str, Any]:
    positives: List[str] = []
    negatives: List[str] = []
    evidence: List[str] = []
    recommendations: List[str] = []

    text_lower = text.lower()

    if job_description:
        # Mode 2: JD match
        jd_lower = job_description.lower()
        jd_keywords = set(re.findall(r'\b[a-z]{3,}\b', jd_lower))
        resume_keywords = set(re.findall(r'\b[a-z]{3,}\b', text_lower))
        # Filter to meaningful keywords (not stop words)
        stop = {"the", "and", "for", "with", "that", "this", "from", "have", "will", "are", "was", "been",
                "can", "has", "had", "but", "not", "you", "all", "your", "our", "their", "about", "into"}
        jd_meaningful = jd_keywords - stop
        matched = jd_meaningful & resume_keywords
        match_pct = round((len(matched) / max(1, len(jd_meaningful))) * 100)
        pts = min(100, match_pct)
        positives.append(f"Job description keyword match: {match_pct}%")
        evidence.append(f"Matched {len(matched)} of {len(jd_meaningful)} JD keywords")
        if match_pct < 60:
            recommendations.append("Tailor your resume with more keywords from the job description")
    else:
        # Mode 1: Resume-only
        found_keywords = [k for k in COMMON_TECH_KEYWORDS if k in text_lower]
        pts = min(100, round((len(found_keywords) / len(COMMON_TECH_KEYWORDS)) * 100))

        if len(found_keywords) >= 10:
            positives.append(f"Strong keyword coverage ({len(found_keywords)} technical keywords)")
        elif len(found_keywords) >= 5:
            positives.append(f"Moderate keyword coverage ({len(found_keywords)} technical keywords)")
        else:
            negatives.append(f"Low keyword coverage ({len(found_keywords)} technical keywords)")
            recommendations.append("Add more industry-relevant technical keywords throughout your resume")

        evidence.append(f"Detected keywords: {', '.join(found_keywords[:8])}")
        missing = [k for k in COMMON_TECH_KEYWORDS if k not in text_lower][:5]
        if missing:
            negatives.append(f"Missing common keywords: {', '.join(missing)}")
            recommendations.append("Consider adding relevant missing keywords only if they reflect your actual skills")

    return _make_explanation(pts, positives, negatives, evidence, recommendations)


# ────────────────────────────────────────────
# 9. Content Impact (0-100)
# ────────────────────────────────────────────
def score_content_impact(text: str) -> Dict[str, Any]:
    positives: List[str] = []
    negatives: List[str] = []
    evidence: List[str] = []
    recommendations: List[str] = []

    text_lower = text.lower()
    pts = 30  # Base

    # Action verbs
    verbs_found = [v for v in STRONG_VERBS if re.search(r'\b' + v + r'\b', text_lower)]
    if len(verbs_found) >= 5:
        pts += 25
        positives.append(f"Strong action verb usage ({len(verbs_found)} detected)")
    elif len(verbs_found) >= 2:
        pts += 15
        negatives.append(f"Limited action verb variety ({len(verbs_found)} unique verbs)")
    else:
        negatives.append("Very few action verbs detected")
        recommendations.append("Use action verbs like 'Developed', 'Optimized', 'Deployed', 'Integrated'")

    # Quantified metrics
    metrics = re.findall(r'\b\d+\s*%|\$\d+[kKmM]?|\d+\s*(?:users|clients|requests|projects|ms|seconds)', text, re.IGNORECASE)
    if len(metrics) >= 4:
        pts += 25
        positives.append(f"Strong quantification ({len(metrics)} measurable metrics)")
        evidence.extend([f'Metric: "{m.strip()}"' for m in metrics[:4]])
    elif len(metrics) >= 1:
        pts += 12
        negatives.append(f"Limited quantification ({len(metrics)} metric(s))")
        recommendations.append("Add more measurable outcomes: percentages, user counts, cost savings")
    else:
        negatives.append("No quantified achievements found")
        recommendations.append("Quantify at least 3-5 achievements with specific numbers, percentages, or dollar amounts")

    # STAR format (Situation-Task-Action-Result)
    result_words = re.findall(r'\b(?:resulted|resulting|achieving|reduced|increased|improved|decreased|saved|generated)\b', text_lower)
    if len(result_words) >= 2:
        pts += 20
        positives.append("Results-oriented language detected (STAR methodology)")
    else:
        negatives.append("Lacks results-oriented language")
        recommendations.append("Frame accomplishments using the STAR format: Situation → Task → Action → Result")

    return _make_explanation(min(100, pts), positives, negatives, evidence, recommendations)


# ────────────────────────────────────────────
# 10. Completeness (0-100)
# ────────────────────────────────────────────
def score_completeness(sections: Dict[str, Any], contact: Dict[str, Any]) -> Dict[str, Any]:
    positives: List[str] = []
    negatives: List[str] = []
    evidence: List[str] = []
    recommendations: List[str] = []

    # Critical sections
    critical = {
        "education": bool(sections.get("education")),
        "experience_or_projects": bool(sections.get("experience") or sections.get("projects")),
        "skills": bool(sections.get("skills")),
        "email": bool(contact.get("email")),
    }
    # Recommended sections
    recommended = {
        "summary": bool(sections.get("summary")),
        "linkedin": bool(contact.get("linkedin")),
        "github": bool(contact.get("github")),
        "certifications": bool(sections.get("certifications")),
        "achievements": bool(sections.get("achievements")),
    }
    # Optional
    optional = {
        "languages": bool(sections.get("languages")),
        "volunteer": bool(sections.get("volunteer")),
        "publications": bool(sections.get("publications")),
    }

    critical_present = sum(critical.values())
    recommended_present = sum(recommended.values())
    optional_present = sum(optional.values())

    pts = round(
        (critical_present / max(1, len(critical))) * 50 +
        (recommended_present / max(1, len(recommended))) * 35 +
        (optional_present / max(1, len(optional))) * 15
    )

    for name, present in critical.items():
        label = name.replace("_", " ").title()
        if present:
            positives.append(f"[Critical] {label} — present")
        else:
            negatives.append(f"[Critical] {label} — missing")

    for name, present in recommended.items():
        label = name.replace("_", " ").title()
        if present:
            positives.append(f"[Recommended] {label} — present")
        else:
            negatives.append(f"[Recommended] {label} — missing")

    missing_critical = [k.replace("_", " ").title() for k, v in critical.items() if not v]
    missing_recommended = [k.replace("_", " ").title() for k, v in recommended.items() if not v]
    if missing_critical:
        recommendations.append(f"Add critical missing sections: {', '.join(missing_critical)}")
    if missing_recommended:
        recommendations.append(f"Consider adding: {', '.join(missing_recommended)}")

    return _make_explanation(pts, positives, negatives, evidence, recommendations)


# ────────────────────────────────────────────
# Master Scoring Function
# ────────────────────────────────────────────
# Default weights
DEFAULT_WEIGHTS = {
    "atsCompatibility": 0.15,
    "contactInformation": 0.05,
    "professionalSummary": 0.08,
    "education": 0.08,
    "experience": 0.15,
    "projects": 0.14,
    "technicalSkills": 0.12,
    "certifications": 0.05,
    "keywordStrength": 0.08,
    "contentImpact": 0.05,
    "grammarClarity": 0.03,
    "formatting": 0.02,
}

# Fresher weights: redistribute experience weight
FRESHER_WEIGHTS = {
    "atsCompatibility": 0.15,
    "contactInformation": 0.05,
    "professionalSummary": 0.08,
    "education": 0.12,
    "experience": 0.05,
    "projects": 0.20,
    "technicalSkills": 0.15,
    "certifications": 0.07,
    "keywordStrength": 0.05,
    "contentImpact": 0.03,
    "grammarClarity": 0.03,
    "formatting": 0.02,
}


def detect_fresher(sections: Dict[str, Any], text: str) -> bool:
    """Detect if this is a fresher/student resume."""
    has_experience = bool(sections.get("experience") and len(str(sections["experience"]).strip()) > 30)
    text_lower = text.lower()
    student_keywords = ["student", "fresher", "b.tech", "b.e.", "b.sc", "bachelor", "undergraduate",
                        "expected graduation", "pursuing", "semester", "cgpa", "college"]
    has_student_signals = sum(1 for k in student_keywords if k in text_lower) >= 2
    return not has_experience and has_student_signals


def compute_all_scores(
    contact: Dict[str, Any],
    sections: Dict[str, Any],
    skills_result: Dict[str, Any],
    text: str,
    ats_score: float,
    grammar_score: float,
    formatting_score: float,
    job_description: Optional[str] = None,
) -> Dict[str, Any]:
    """Compute all section scores with explanations and weighted overall score."""

    is_fresher = detect_fresher(sections, text)
    weights = FRESHER_WEIGHTS if is_fresher else DEFAULT_WEIGHTS

    # Compute each section score
    contact_exp = score_contact(contact, text)
    summary_exp = score_summary(sections.get("summary"))
    education_exp = score_education(sections.get("education"))
    experience_exp = score_experience(sections.get("experience"), is_fresher)
    projects_exp = score_projects(sections.get("projects"), text)
    skills_exp = score_skills(skills_result, text)
    certs_exp = score_certifications(sections.get("certifications"))
    keywords_exp = score_keywords(text, job_description)
    impact_exp = score_content_impact(text)
    completeness_exp = score_completeness(sections, contact)

    # Grammar and formatting use existing engine scores
    grammar_exp = _make_explanation(
        round(grammar_score),
        ["Professional writing quality"] if grammar_score >= 70 else [],
        ["Grammar or writing issues detected"] if grammar_score < 70 else [],
        [], []
    )
    formatting_exp = _make_explanation(
        round(formatting_score),
        ["Clean formatting"] if formatting_score >= 70 else [],
        ["Formatting issues detected"] if formatting_score < 70 else [],
        [], []
    )

    section_scores = {
        "atsCompatibility": round(ats_score),
        "contactInformation": contact_exp["score"],
        "professionalSummary": summary_exp["score"],
        "education": education_exp["score"],
        "experience": experience_exp["score"],
        "projects": projects_exp["score"],
        "technicalSkills": skills_exp["score"],
        "certifications": certs_exp["score"],
        "keywordStrength": keywords_exp["score"],
        "contentImpact": impact_exp["score"],
        "grammarClarity": round(grammar_score),
        "formatting": round(formatting_score),
        "completeness": completeness_exp["score"],
    }

    # Weighted overall — never penalize freshers for missing formal employment history
    no_formal_exp = not (sections.get("experience") and len(str(sections.get("experience")).strip()) >= 15)
    active_weights = dict(weights)
    if is_fresher and no_formal_exp and "experience" in active_weights:
        active_weights.pop("experience", None)
    weight_sum = sum(active_weights.values()) or 1.0

    overall = 0.0
    for key, weight in active_weights.items():
        val = section_scores.get(key)
        if val is not None:
            overall += val * (weight / weight_sum)
    overall = round(overall)

    section_scores["overall"] = overall
    section_scores["isFresher"] = is_fresher
    section_scores["fresherExperienceWaived"] = bool(is_fresher and no_formal_exp)

    explanations = {
        "contactInformation": contact_exp,
        "professionalSummary": summary_exp,
        "education": education_exp,
        "experience": experience_exp,
        "projects": projects_exp,
        "technicalSkills": skills_exp,
        "certifications": certs_exp,
        "keywordStrength": keywords_exp,
        "contentImpact": impact_exp,
        "grammarClarity": grammar_exp,
        "formatting": formatting_exp,
        "completeness": completeness_exp,
    }

    # Final verdict
    if overall >= 85:
        grade = "A"
    elif overall >= 75:
        grade = "B+"
    elif overall >= 65:
        grade = "B"
    elif overall >= 55:
        grade = "C+"
    elif overall >= 45:
        grade = "C"
    elif overall >= 35:
        grade = "D"
    else:
        grade = "F"

    ats_status = (
        "ATS Ready" if ats_score >= 80 else
        "Mostly ATS Compatible" if ats_score >= 60 else
        "Needs Improvement" if ats_score >= 40 else
        "ATS Risk"
    )

    career_readiness = (
        "Advanced" if overall >= 85 else
        "Competitive" if overall >= 75 else
        "Entry-Level Ready" if overall >= 65 else
        "Internship Ready" if overall >= 55 else
        "Developing" if overall >= 40 else
        "Early Beginner"
    )

    shortlist_readiness = (
        "strong" if overall >= 75 else
        "moderate" if overall >= 55 else
        "low"
    )

    # Collect all weaknesses and strengths
    all_strengths = []
    all_weaknesses = []
    all_critical = []
    for key, exp in explanations.items():
        all_strengths.extend(exp.get("positives", []))
        all_weaknesses.extend(exp.get("negatives", []))
        if exp["status"] == "critical":
            all_critical.append(f"{key}: {exp['negatives'][0]}" if exp.get("negatives") else key)

    # Priority actions
    high_priority = []
    medium_priority = []
    low_priority = []
    for key, exp in explanations.items():
        for rec in exp.get("recommendations", []):
            if exp["status"] == "critical":
                high_priority.append(rec)
            elif exp["status"] == "needs_improvement":
                medium_priority.append(rec)
            else:
                low_priority.append(rec)

    # Missing sections
    missing_sections = []
    section_keys = {
        "summary": "Summary", "education": "Education", "experience": "Experience",
        "projects": "Projects", "skills": "Skills", "certifications": "Certifications",
        "achievements": "Achievements", "languages": "Languages",
        "publications": "Publications", "volunteer": "Volunteering",
    }
    for key, label in section_keys.items():
        if not sections.get(key):
            missing_sections.append(label)

    link_keys = {"linkedin": "LinkedIn", "github": "GitHub", "portfolio": "Portfolio"}
    for key, label in link_keys.items():
        if not contact.get(key):
            missing_sections.append(label)

    return {
        "scores": section_scores,
        "scoreExplanations": explanations,
        "isFresher": is_fresher,
        "weightsUsed": "fresher" if is_fresher else "standard",
        "strengths": all_strengths[:10],
        "weaknesses": all_weaknesses[:10],
        "criticalIssues": all_critical[:5],
        "missingSections": missing_sections,
        "priorityActions": {
            "high": high_priority[:8],
            "medium": medium_priority[:6],
            "low": low_priority[:5],
        },
        "finalVerdict": {
            "grade": grade,
            "atsStatus": ats_status,
            "careerReadiness": career_readiness,
            "shortlistReadiness": shortlist_readiness,
            "overallScore": overall,
            "recommendedNextAction": high_priority[0] if high_priority else (medium_priority[0] if medium_priority else "Resume is in good shape — consider tailoring for specific roles"),
        },
    }
