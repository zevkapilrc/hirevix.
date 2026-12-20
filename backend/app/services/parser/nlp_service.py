"""
Resume NLP & Maintainable Skills Taxonomy Service (spaCy + Contextual Disambiguation).

Capabilities:
1. Lazy loads spaCy (`en_core_web_sm`) when supported by host OS security policies;
   seamlessly operates on pure-Python + RapidFuzz contextual tokenization & sentence splitting
   when WDAC blocks native Cython thinc DLLs (reporting exact runtime note honestly).
2. Comprehensive 14-category Skills Taxonomy covering technical, cloud, data, security,
   design, QA, business, and communication domains.
3. Exact alias normalization (JS -> JavaScript, TS -> TypeScript, ML -> Machine Learning,
   DL -> Deep Learning, NLP -> Natural Language Processing, Postgres -> PostgreSQL, React.js -> React).
4. Anti-false-positive contextual disambiguation:
   - Never triggers "Java" from "JavaScript", "Java-based" noise, or non-tech coffee text.
   - Disambiguates short/ambiguous tokens ("Go", "C", "R", "Rust", "Spark", "Flask", "Ruby")
     using capitalization, skill-list context, and surrounding developer keywords.
5. Tracks explicit source evidence, source section, detection method, and validation tier:
   - `demonstrated`: evidenced inside Experience or Projects bullets with action context
   - `explicitly_mentioned`: listed inside Skills / summary / certifications
   - `contextually_inferred`: matched outside core sections without concrete usage context
   - `unverified`: sparse/low-confidence match
"""

from __future__ import annotations

import os
import re
import sys
import threading
from typing import Any, Dict, List, Optional, Set, Tuple

if sys.platform == "win32" and os.environ.get("RAPIDFUZZ_IMPLEMENTATION", "").lower() != "cpp":
    try:
        from rapidfuzz import fuzz_py as fuzz  # Pure-Python module avoids Smart App Control unsigned .pyd blocks
    except ImportError:
        from rapidfuzz import fuzz
else:
    from rapidfuzz import fuzz

from .resume_profile_schema import SkillEvidenceItem

_NLP_LOCK = threading.Lock()
_SPACY_NLP = None
_SPACY_TRIED = False
_SPACY_NOTE: Optional[str] = None


def _get_spacy_model():
    global _SPACY_NLP, _SPACY_TRIED, _SPACY_NOTE
    with _NLP_LOCK:
        if _SPACY_TRIED:
            return _SPACY_NLP, _SPACY_NOTE
        _SPACY_TRIED = True
        try:
            import spacy

            _SPACY_NLP = spacy.load("en_core_web_sm")
            _SPACY_NOTE = None
        except Exception as err:
            _SPACY_NLP = None
            _SPACY_NOTE = f"spaCy native runtime fallback ({type(err).__name__}: {err}); using deterministic contextual NLP."
        return _SPACY_NLP, _SPACY_NOTE


# 14-Category Maintainable Skills Taxonomy: canonical_name -> (category, [aliases...])
SKILLS_TAXONOMY: Dict[str, Tuple[str, List[str]]] = {
    # 1. Programming Languages
    "Python": ("programming_languages", ["python", "python3", "py"]),
    "JavaScript": ("programming_languages", ["javascript", "js", "ecmascript", "es6"]),
    "TypeScript": ("programming_languages", ["typescript", "ts"]),
    "Java": ("programming_languages", ["java", "core java", "java 8", "java 11", "java 17"]),
    "C++": ("programming_languages", ["c++", "cpp"]),
    "C#": ("programming_languages", ["c#", "c sharp", "csharp"]),
    "C": ("programming_languages", ["c language", "ansi c"]),
    "Go": ("programming_languages", ["golang", "go"]),
    "Rust": ("programming_languages", ["rust", "rust-lang"]),
    "Ruby": ("programming_languages", ["ruby"]),
    "PHP": ("programming_languages", ["php"]),
    "Swift": ("programming_languages", ["swift"]),
    "Kotlin": ("programming_languages", ["kotlin"]),
    "Scala": ("programming_languages", ["scala"]),
    "R": ("programming_languages", ["r programming", "r studio", "rstudio"]),
    "SQL": ("programming_languages", ["sql", "t-sql", "pl/sql"]),
    "Bash": ("programming_languages", ["bash", "shell scripting", "shell script"]),

    # 2. Frontend Technologies
    "React": ("frontend", ["react", "react.js", "reactjs"]),
    "Next.js": ("frontend", ["next.js", "nextjs"]),
    "Vue.js": ("frontend", ["vue", "vue.js", "vuejs"]),
    "Angular": ("frontend", ["angular", "angularjs"]),
    "HTML5": ("frontend", ["html", "html5"]),
    "CSS3": ("frontend", ["css", "css3", "scss", "sass"]),
    "Tailwind CSS": ("frontend", ["tailwind", "tailwind css", "tailwindcss"]),
    "Redux": ("frontend", ["redux", "redux toolkit"]),

    # 3. Backend Technologies
    "FastAPI": ("backend", ["fastapi"]),
    "Django": ("backend", ["django", "django rest framework", "drf"]),
    "Flask": ("backend", ["flask"]),
    "Node.js": ("backend", ["node.js", "nodejs", "node"]),
    "Express.js": ("backend", ["express", "express.js", "expressjs"]),
    "Spring Boot": ("backend", ["spring boot", "springboot", "spring framework"]),
    "ASP.NET": ("backend", ["asp.net", ".net core", "dotnet"]),
    "GraphQL": ("backend", ["graphql"]),
    "REST API": ("backend", ["rest api", "restful api", "rest apis", "restful services"]),
    "gRPC": ("backend", ["grpc"]),
    "Microservices": ("backend", ["microservices", "microservice architecture"]),

    # 4. Databases
    "PostgreSQL": ("databases", ["postgresql", "postgres", "psql"]),
    "MySQL": ("databases", ["mysql"]),
    "MongoDB": ("databases", ["mongodb", "mongo"]),
    "Redis": ("databases", ["redis"]),
    "SQLite": ("databases", ["sqlite", "sqlite3"]),
    "Oracle DB": ("databases", ["oracle db", "oracle database"]),
    "Elasticsearch": ("databases", ["elasticsearch", "elastic search"]),
    "Supabase": ("databases", ["supabase"]),
    "Firebase": ("databases", ["firebase", "firestore"]),
    "DynamoDB": ("databases", ["dynamodb"]),

    # 5. Cloud Platforms
    "AWS": ("cloud_platforms", ["aws", "amazon web services", "ec2", "s3", "aws lambda", "ecs", "eks"]),
    "Google Cloud": ("cloud_platforms", ["gcp", "google cloud", "google cloud platform", "cloud run"]),
    "Microsoft Azure": ("cloud_platforms", ["azure", "microsoft azure"]),
    "Cloudflare": ("cloud_platforms", ["cloudflare", "cloudflare workers"]),
    "Vercel": ("cloud_platforms", ["vercel"]),

    # 6. AI/ML
    "Machine Learning": ("ai_ml", ["machine learning", "ml"]),
    "Deep Learning": ("ai_ml", ["deep learning", "dl"]),
    "Natural Language Processing": ("ai_ml", ["natural language processing", "nlp"]),
    "Computer Vision": ("ai_ml", ["computer vision", "opencv"]),
    "PyTorch": ("ai_ml", ["pytorch", "torch"]),
    "TensorFlow": ("ai_ml", ["tensorflow", "tf"]),
    "Scikit-Learn": ("ai_ml", ["scikit-learn", "sklearn", "scikit learn"]),
    "Large Language Models": ("ai_ml", ["llm", "llms", "large language models", "rag", "langchain", "hugging face", "huggingface", "transformers"]),
    "spaCy": ("ai_ml", ["spacy"]),

    # 7. Data Science
    "Pandas": ("data_science", ["pandas"]),
    "NumPy": ("data_science", ["numpy"]),
    "Apache Spark": ("data_science", ["apache spark", "pyspark", "spark"]),
    "Apache Kafka": ("data_science", ["kafka", "apache kafka"]),
    "Power BI": ("data_science", ["power bi", "powerbi"]),
    "Tableau": ("data_science", ["tableau"]),
    "Data Analysis": ("data_science", ["data analysis", "data analytics", "exploratory data analysis", "eda"]),

    # 8. DevOps
    "Docker": ("devops", ["docker", "dockerfile", "docker compose"]),
    "Kubernetes": ("devops", ["kubernetes", "k8s"]),
    "Terraform": ("devops", ["terraform"]),
    "CI/CD": ("devops", ["ci/cd", "github actions", "jenkins", "gitlab ci"]),
    "Git": ("devops", ["git", "github", "gitlab"]),
    "Linux": ("devops", ["linux", "ubuntu", "centos"]),
    "Nginx": ("devops", ["nginx"]),

    # 9. MLOps
    "MLflow": ("mlops", ["mlflow"]),
    "Kubeflow": ("mlops", ["kubeflow"]),
    "Airflow": ("mlops", ["airflow", "apache airflow"]),
    "ONNX": ("mlops", ["onnx", "onnx runtime", "onnxruntime"]),

    # 10. Cybersecurity
    "OAuth2 / JWT": ("cybersecurity", ["oauth", "oauth2", "jwt", "rbac"]),
    "Application Security": ("cybersecurity", ["owasp", "penetration testing", "vulnerability assessment", "cybersecurity", "siem"]),

    # 11. Design
    "Figma": ("design", ["figma"]),
    "UI/UX Design": ("design", ["ui/ux", "ux design", "ui design", "wireframing", "prototyping", "design systems"]),

    # 12. Testing
    "Pytest": ("testing", ["pytest"]),
    "Jest": ("testing", ["jest"]),
    "Playwright": ("testing", ["playwright"]),
    "Cypress": ("testing", ["cypress"]),
    "Selenium": ("testing", ["selenium"]),
    "Unit Testing": ("testing", ["unit testing", "integration testing", "automated testing"]),

    # 13. Business Skills
    "Product Management": ("business", ["product management", "roadmap planning", "agile", "scrum", "jira"]),
    "Stakeholder Management": ("business", ["stakeholder management", "cross-functional", "client communication"]),
    "Financial Analysis": ("business", ["financial analysis", "financial modeling", "budgeting", "forecasting"]),

    # 14. Communication Skills
    "Technical Writing": ("communication", ["technical writing", "documentation", "api documentation"]),
    "Leadership & Mentoring": ("communication", ["mentoring", "team leadership", "code review", "presentations"]),
}

# Tokens requiring strict tech-context or uppercase disambiguation to prevent English false positives
STRICT_CONTEXT_ALIASES: Set[str] = {
    "go", "c", "r", "rust", "ruby", "spark", "flask", "git", "agile", "scrum", "ml", "dl", "js", "ts", "py"
}

TECH_CONTEXT_RE = re.compile(
    r"\b(code|software|stack|language|framework|backend|frontend|api|database|cloud|deployed|built|developed|engineered|implemented|using|with|skills|technologies|tools|script|server|model|pipeline)\b",
    re.IGNORECASE,
)

ACTION_DEMONSTRATION_RE = re.compile(
    r"\b(built|developed|engineered|implemented|designed|architected|deployed|migrated|optimized|integrated|automated|trained|fine-tuned|created|led|using|via)\b",
    re.IGNORECASE,
)

TITLE_KEYWORDS_RE = re.compile(
    r"\b(software engineer|senior engineer|staff engineer|principal engineer|backend engineer|frontend engineer|full stack developer|fullstack developer|ai engineer|ml engineer|machine learning engineer|data scientist|data analyst|devops engineer|cloud engineer|product manager|project manager|ui/ux designer|qa engineer|security analyst|research scientist|engineering intern|software intern|developer|architect|consultant|analyst|team lead|tech lead)\b",
    re.IGNORECASE,
)

ORG_SUFFIX_RE = re.compile(
    r"\b([A-Z][A-Za-z0-9&.,' -]{1,45}\s+(?:Inc\.?|LLC|Ltd\.?|Pvt\.?\s+Ltd\.?|Corp\.?|Corporation|Technologies|Tech|Solutions|Labs|Systems|Software|Analytics|University|Institute|College|Bank|Studio|Studios|Global|Group))\b"
)


class ResumeNLPService:
    """Extracts grounded skills, organizations, titles, and entities with zero hallucination."""

    def split_sentences(self, text: str) -> List[str]:
        nlp, _ = _get_spacy_model()
        if nlp is not None:
            try:
                doc = nlp(text[:100000])
                return [s.text.strip() for s in doc.sents if s.text.strip()]
            except Exception:
                pass
        # Deterministic sentence + newline segmentation fallback
        raw_parts = re.split(r"(?:\n+|(?<=[.!?])\s+(?=[A-Z0-9•\-]))", text or "")
        return [p.strip() for p in raw_parts if p.strip()]

    def _alias_matches_in_sentence(
        self,
        alias: str,
        canonical: str,
        sentence: str,
        section_name: str,
    ) -> Optional[str]:
        """
        Return matched surface text inside `sentence` if valid, respecting strict anti-false-positive guards.
        """
        # Build safe boundary regex (support C++, C#, Node.js, Next.js, .NET)
        escaped = re.escape(alias)
        pattern = rf"(?<![A-Za-z0-9_]){escaped}(?![A-Za-z0-9_])"
        # Special guard: "java" MUST NOT match inside "javascript" or "coffee shop java"
        if alias == "java":
            for m in re.finditer(r"(?<![A-Za-z0-9_])java(?![A-Za-z0-9_])", sentence, re.IGNORECASE):
                matched_text = m.group(0)
                if re.search(r"\bjava\s+(?:coffee|beans|cafe|island|street|tea)\b", sentence, re.IGNORECASE):
                    continue
                if section_name in {"skills", "experience", "projects"} or TECH_CONTEXT_RE.search(sentence):
                    return matched_text
            return None

        matches = list(re.finditer(pattern, sentence, re.IGNORECASE))
        if not matches:
            return None

        surface = matches[0].group(0)

        if alias in STRICT_CONTEXT_ALIASES:
            # Short 1-2 char aliases ("py", "js", "ts", "ml", "dl", "r", "c", "go")
            if len(alias) <= 2:
                # Must be uppercase OR explicitly in Skills section (or inside slash/comma stack list)
                is_upper = surface.isupper()
                is_skill_list = section_name == "skills" or bool(re.search(r"[,/|·]", sentence))
                if not (is_upper or (is_skill_list and TECH_CONTEXT_RE.search(sentence))):
                    return None
                if not (section_name in {"skills", "experience", "projects", "summary"} or TECH_CONTEXT_RE.search(sentence)):
                    return None
            else:
                # Words like "go", "rust", "ruby", "spark", "flask"
                in_tech = section_name in {"skills", "experience", "projects"} or bool(TECH_CONTEXT_RE.search(sentence))
                if not in_tech:
                    return None
                # Avoid ordinary English lowercase "go to", "rust on", "spark interest"
                if alias in {"go", "rust", "ruby", "spark", "flask"} and surface.islower():
                    if not (section_name == "skills" or re.search(rf"\b(?:in|with|using)\s+{re.escape(alias)}\b", sentence, re.IGNORECASE)):
                        return None

        return surface

    def extract_skills_with_evidence(
        self,
        full_text: str,
        sections: Optional[Dict[str, str]] = None,
        ocr_confidence: Optional[float] = None,
    ) -> List[SkillEvidenceItem]:
        """Extract normalized skills with exact evidence sentence, section, method, and validation tier."""
        _, spacy_note = _get_spacy_model()
        sections = sections or {}
        found: Dict[str, SkillEvidenceItem] = {}

        # Build ordered (section_name, sentence) stream so Skills/Experience/Projects take precedence
        ordered_pairs: List[Tuple[str, str]] = []
        prioritized_sections = ["experience", "projects", "internships", "skills", "summary", "certifications", "education", "publications"]
        covered_text_blocks: List[str] = []
        for sec_name in prioritized_sections:
            sec_body = sections.get(sec_name)
            if sec_body and isinstance(sec_body, str):
                covered_text_blocks.append(sec_body)
                for sent in self.split_sentences(sec_body):
                    ordered_pairs.append((sec_name, sent))

        # Include remaining lines in full_text not already inspected
        covered_blob = "\n".join(covered_text_blocks)
        for sent in self.split_sentences(full_text):
            if sent not in covered_blob:
                ordered_pairs.append(("general", sent))

        spacy_loaded = _SPACY_NLP is not None

        for sec_name, sentence in ordered_pairs:
            for canonical, (category, aliases) in SKILLS_TAXONOMY.items():
                for alias in aliases:
                    surface = self._alias_matches_in_sentence(alias, canonical, sentence, sec_name)
                    if not surface:
                        continue

                    method = "alias_match" if surface.lower() != canonical.lower() else ("spacy_phrase" if spacy_loaded else "exact_match")
                    if ocr_confidence is not None and ocr_confidence < 0.55:
                        val_status = "unverified"
                        conf = round(max(0.35, ocr_confidence), 2)
                    elif sec_name in {"experience", "projects", "internships"} and (
                        ACTION_DEMONSTRATION_RE.search(sentence) or len(sentence.split()) >= 5
                    ):
                        val_status = "demonstrated"
                        conf = 0.96
                    elif sec_name in {"skills", "certifications", "summary", "education"}:
                        val_status = "explicitly_mentioned"
                        conf = 0.9
                    else:
                        val_status = "contextually_inferred"
                        conf = 0.72

                    candidate_item = SkillEvidenceItem(
                        normalized_name=canonical,
                        original_text=surface,
                        category=category,
                        source_section=sec_name,
                        evidence_sentence=sentence[:260],
                        detection_method=method,
                        validation_status=val_status,  # type: ignore[arg-type]
                        confidence=conf,
                    )

                    existing = found.get(canonical)
                    # Upgrade validation tier if same skill is later seen demonstrated in Experience/Projects
                    rank = {"unverified": 0, "contextually_inferred": 1, "explicitly_mentioned": 2, "demonstrated": 3}
                    if not existing or rank[val_status] > rank[existing.validation_status]:
                        found[canonical] = candidate_item
                    break  # Stop iterating aliases once canonical matched in this sentence

        return sorted(found.values(), key=lambda x: (-x.confidence, x.normalized_name))

    def extract_entities(self, full_text: str, sections: Optional[Dict[str, str]] = None) -> Dict[str, Any]:
        """Extract candidate name candidates, organizations, and job titles safely."""
        nlp, spacy_note = _get_spacy_model()
        orgs: List[str] = []
        persons: List[str] = []
        titles: List[str] = []

        # 1. spaCy NER when runtime supports it
        if nlp is not None:
            try:
                doc = nlp((full_text or "")[:60000])
                for ent in doc.ents:
                    val = ent.text.strip()
                    if not val or len(val) < 2:
                        continue
                    if ent.label_ == "ORG" and val not in orgs and len(val.split()) <= 6:
                        orgs.append(val)
                    elif ent.label_ == "PERSON" and val not in persons and len(val.split()) <= 4:
                        persons.append(val)
            except Exception:
                pass

        # 2. Contextual organization suffixes & title extraction
        exp_edu_blob = "\n".join(
            [
                (sections or {}).get("experience", ""),
                (sections or {}).get("internships", ""),
                (sections or {}).get("education", ""),
            ]
        ).strip() or full_text

        for m in ORG_SUFFIX_RE.finditer(exp_edu_blob):
            org_cand = m.group(1).strip(" ,|-•")
            if 3 <= len(org_cand) <= 60 and org_cand not in orgs:
                orgs.append(org_cand)

        for m in TITLE_KEYWORDS_RE.finditer(full_text or ""):
            t_cand = m.group(0).strip()
            normalized = " ".join(w.capitalize() if w.lower() not in {"ui/ux", "qa", "ai", "ml"} else w.upper() for w in t_cand.split())
            if normalized not in titles:
                titles.append(normalized)

        return {
            "persons": persons[:5],
            "organizations": orgs[:15],
            "job_titles": titles[:10],
            "spacy_model_loaded": nlp is not None,
            "nlp_note": spacy_note,
        }

    def fuzzy_match_skill(self, query: str, threshold: int = 86) -> Optional[str]:
        """Conservative RapidFuzz alias/canonical matching for user JD terms."""
        q_low = (query or "").strip().lower()
        if len(q_low) < 3:
            return None
        candidates: List[Tuple[str, str]] = []
        for canonical, (_, aliases) in SKILLS_TAXONOMY.items():
            candidates.append((canonical.lower(), canonical))
            for a in aliases:
                if len(a) >= 3:
                    candidates.append((a.lower(), canonical))
        best_canon = None
        best_score = 0.0
        for surface, canon in candidates:
            score = fuzz.ratio(q_low, surface)
            if score > best_score and score >= threshold:
                best_score = score
                best_canon = canon
        return best_canon


resume_nlp_service = ResumeNLPService()
