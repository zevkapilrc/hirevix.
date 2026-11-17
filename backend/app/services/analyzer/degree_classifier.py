"""
Degree Classifier Engine — Intelligent degree family detection and domain mapping V6.0.
Classifies education into degree families and generates ranked potential career domains.
100% evidence-based — supports ALL disciplines without assuming engineering.
"""

import re
from typing import Dict, List, Any, Optional, Tuple


# Comprehensive Degree family patterns with their keywords
DEGREE_FAMILY_PATTERNS = {
    "Agriculture": {
        "degree_keywords": [
            r"\bb\.?\s*sc\b.*?\b(?:agri|agriculture|horticulture|agronomy|forestry|sericulture)\b",
            r"\bm\.?\s*sc\b.*?\b(?:agri|agriculture|horticulture|agronomy|soil)\b",
            r"\bbachelor of science in agriculture\b", r"\bbachelor of agriculture\b",
            r"\bbachelor of science\s*\(\s*agri.*?\)", r"\bb\.?\s*tech\b.*?\bagricultur\w*",
            r"\bagriculture\b", r"\bhorticulture\b", r"\bagronomy\b", r"\bsoil science\b",
            r"\bfood technology\b", r"\bdairy science\b", r"\banimal husbandry\b",
        ],
        "potential_domains": [
            {"domain": "Agriculture & Allied Sciences", "relevance": 95},
            {"domain": "Agronomy & Crop Management", "relevance": 92},
            {"domain": "Precision Agriculture & GIS", "relevance": 88},
            {"domain": "Agri-Business & Rural Banking", "relevance": 85},
            {"domain": "Soil Science & Testing", "relevance": 82},
            {"domain": "Food Technology & Processing", "relevance": 80},
            {"domain": "Research & Plant Pathology", "relevance": 78},
        ],
    },
    "Healthcare & Nursing": {
        "degree_keywords": [
            r"\bmbbs\b", r"\bb\.?\s*sc\b.*?\bnursing\b", r"\bm\.?\s*sc\b.*?\bnursing\b",
            r"\bgnm\b", r"\banm\b", r"\bnursing\b", r"\bbachelor of nursing\b",
            r"\bbpt\b", r"\bmpt\b", r"\bphysiotherapy\b",
            r"\bb\.?\s*pharm\b", r"\bm\.?\s*pharm\b", r"\bpharm\.?\s*d\b", r"\bpharmacy\b",
            r"\bbmlt\b", r"\bdmlt\b", r"\bmedical lab\w*\b", r"\bradiology\b",
            r"\bbds\b", r"\bmha\b", r"\bmph\b", r"\bpublic health\b",
            r"\bparamedical\b", r"\ballied health\b",
        ],
        "potential_domains": [
            {"domain": "Clinical Nursing & Patient Care", "relevance": 95},
            {"domain": "Healthcare Administration", "relevance": 90},
            {"domain": "Clinical Research & Trials", "relevance": 88},
            {"domain": "Hospital Operations & Quality", "relevance": 85},
            {"domain": "Public Health & Epidemiology", "relevance": 82},
            {"domain": "Pharmaceutical & Diagnostics", "relevance": 80},
            {"domain": "Critical Care / Emergency Services", "relevance": 78},
        ],
    },
    "Law": {
        "degree_keywords": [
            r"\bllb\b", r"\bll\.?\s*b\b", r"\bllm\b", r"\bll\.?\s*m\b",
            r"\bb\.?\s*a\.?\s*ll\.?\s*b\b", r"\bbba\s*llb\b", r"\bb\.?\s*com\s*llb\b",
            r"\blaw\b", r"\bjuris\b", r"\badvocate\b", r"\blegal studies\b",
        ],
        "potential_domains": [
            {"domain": "Corporate Law & Advisory", "relevance": 95},
            {"domain": "Litigation & Legal Practice", "relevance": 92},
            {"domain": "Regulatory Compliance & Governance", "relevance": 90},
            {"domain": "Legal Research & Analysis", "relevance": 88},
            {"domain": "Intellectual Property (IPR)", "relevance": 85},
            {"domain": "Contract Management", "relevance": 82},
            {"domain": "Arbitration & Mediation", "relevance": 78},
        ],
    },
    "Commerce": {
        "degree_keywords": [
            r"\bb\.?\s*com\b", r"\bm\.?\s*com\b", r"\bbachelor of commerce\b",
            r"\bmaster of commerce\b", r"\bcommerce\b", r"\bchartered accountant\b",
            r"\bca inter\b", r"\bca final\b", r"\bcma\b", r"\bcompany secretary\b", r"\bcs inter\b",
        ],
        "potential_domains": [
            {"domain": "Finance & Accounting", "relevance": 95},
            {"domain": "Taxation & Statutory Audit", "relevance": 90},
            {"domain": "Banking & Financial Services", "relevance": 88},
            {"domain": "Financial Planning & Analysis (FP&A)", "relevance": 85},
            {"domain": "Business Analytics", "relevance": 82},
            {"domain": "Operations & Cost Accounting", "relevance": 75},
            {"domain": "Treasury & Risk Management", "relevance": 70},
        ],
    },
    "Engineering": {
        "degree_keywords": [
            r"\bb\.?\s*tech\b", r"\bb\.?\s*e\b\.?", r"\bm\.?\s*tech\b", r"\bm\.?\s*e\b\.?",
            r"\bengineering\b", r"\bbachelor of engineering\b", r"\bmaster of engineering\b",
            r"\bb\.?\s*eng\b", r"\bm\.?\s*eng\b",
        ],
        "potential_domains": [
            {"domain": "Software & Technology", "relevance": 90},
            {"domain": "Engineering & Manufacturing", "relevance": 88},
            {"domain": "Data & Analytics", "relevance": 82},
            {"domain": "AI & Machine Learning", "relevance": 80},
            {"domain": "Product Management", "relevance": 75},
            {"domain": "Automation & Robotics", "relevance": 70},
        ],
    },
    "Management": {
        "degree_keywords": [
            r"\bmba\b", r"\bbba\b", r"\bpgdm\b", r"\bbms\b",
            r"\bmaster of business\b", r"\bbachelor of business\b",
            r"\bmanagement\b",
        ],
        "potential_domains": [
            {"domain": "Marketing & Brand Management", "relevance": 92},
            {"domain": "Human Resources & Talent", "relevance": 90},
            {"domain": "Operations & Supply Chain", "relevance": 88},
            {"domain": "Business Development & Sales", "relevance": 85},
            {"domain": "Strategic Consulting", "relevance": 80},
            {"domain": "Product Management", "relevance": 78},
        ],
    },
    "Science": {
        "degree_keywords": [
            r"\bb\.?\s*sc\b", r"\bm\.?\s*sc\b", r"\bbachelor of science\b",
            r"\bmaster of science\b", r"\bbs\b", r"\bms\b",
        ],
        "potential_domains": [
            {"domain": "Research & Development", "relevance": 92},
            {"domain": "Quality Control & Assurance", "relevance": 88},
            {"domain": "Laboratory & Testing", "relevance": 85},
            {"domain": "Biotechnology & Life Sciences", "relevance": 82},
            {"domain": "Pharmaceutical & Chemical", "relevance": 80},
            {"domain": "Environmental & Material Science", "relevance": 75},
        ],
    },
    "Arts & Social Sciences": {
        "degree_keywords": [
            r"\bb\.?\s*a\b\.?", r"\bm\.?\s*a\b\.?", r"\bbachelor of arts\b",
            r"\bmaster of arts\b", r"\barts\b", r"\bbsw\b", r"\bmsw\b",
            r"\bpsychology\b", r"\bsociology\b", r"\beconomics\b",
        ],
        "potential_domains": [
            {"domain": "Human Resources & People Ops", "relevance": 90},
            {"domain": "Content Strategy & Communications", "relevance": 88},
            {"domain": "Social Work & Counseling", "relevance": 85},
            {"domain": "Behavioral Research & Analysis", "relevance": 82},
            {"domain": "Public Policy & Administration", "relevance": 80},
            {"domain": "Media & Public Relations", "relevance": 78},
        ],
    },
    "Computer Applications": {
        "degree_keywords": [
            r"\bbca\b", r"\bmca\b", r"\bbachelor of computer applications\b",
            r"\bmaster of computer applications\b", r"\bcomputer applications\b",
        ],
        "potential_domains": [
            {"domain": "Software Development", "relevance": 92},
            {"domain": "Web Development", "relevance": 90},
            {"domain": "Data & Analytics", "relevance": 85},
            {"domain": "IT Support & Cloud Services", "relevance": 80},
            {"domain": "QA & Automation Testing", "relevance": 78},
        ],
    },
    "Design & Creative": {
        "degree_keywords": [
            r"\bb\.?\s*des\b", r"\bm\.?\s*des\b", r"\bbachelor of design\b",
            r"\bmaster of design\b", r"\bdesign\b", r"\bb\.?\s*arch\b",
            r"\barchitecture\b", r"\bfine arts\b", r"\bbfa\b", r"\bmfa\b",
        ],
        "potential_domains": [
            {"domain": "UI/UX & Product Design", "relevance": 95},
            {"domain": "Graphic & Visual Design", "relevance": 90},
            {"domain": "Brand & Motion Graphics", "relevance": 85},
            {"domain": "Architecture & Spatial Design", "relevance": 82},
            {"domain": "Creative Direction", "relevance": 78},
        ],
    },
    "Education": {
        "degree_keywords": [
            r"\bb\.?\s*ed\b", r"\bm\.?\s*ed\b", r"\bbachelor of education\b",
            r"\bmaster of education\b", r"\bd\.?\s*el\.?\s*ed\b",
        ],
        "potential_domains": [
            {"domain": "Teaching & Pedagogy", "relevance": 95},
            {"domain": "Curriculum & Instructional Design", "relevance": 90},
            {"domain": "EdTech & E-Learning", "relevance": 85},
            {"domain": "Educational Administration", "relevance": 82},
            {"domain": "Training & Development", "relevance": 78},
        ],
    },
    "Media & Communication": {
        "degree_keywords": [
            r"\bbjmc\b", r"\bmjmc\b", r"\bbmm\b", r"\bmmm\b", r"\bb\.?\s*j\b",
            r"\bjournalism\b", r"\bmass communication\b", r"\bmedia\b",
        ],
        "potential_domains": [
            {"domain": "Journalism & Reporting", "relevance": 92},
            {"domain": "Digital Media & Social Strategy", "relevance": 90},
            {"domain": "Public Relations & Brand Comms", "relevance": 88},
            {"domain": "Content Production & Editing", "relevance": 85},
            {"domain": "Broadcasting & Video Production", "relevance": 78},
        ],
    },
    "Hospitality": {
        "degree_keywords": [
            r"\bbhm\b", r"\bhotel management\b", r"\bhospitality\b",
            r"\btourism\b", r"\btravel\b", r"\bculinary\b",
        ],
        "potential_domains": [
            {"domain": "Hotel & Hospitality Operations", "relevance": 92},
            {"domain": "Food & Beverage Management", "relevance": 88},
            {"domain": "Travel & Tourism Advisory", "relevance": 85},
            {"domain": "Event & Convention Planning", "relevance": 82},
            {"domain": "Guest Relations & Services", "relevance": 78},
        ],
    },
    "Diploma / Vocational": {
        "degree_keywords": [
            r"\bdiploma\b", r"\bvocational\b", r"\bpolytechnic\b",
            r"\biti\b", r"\bindustrial training\b", r"\bcertificate course\b",
        ],
        "potential_domains": [
            {"domain": "Technical & Skilled Trades", "relevance": 90},
            {"domain": "Manufacturing & Operations", "relevance": 85},
            {"domain": "Quality & Inspection", "relevance": 78},
            {"domain": "Field Support & Maintenance", "relevance": 75},
        ],
    },
}

# Discipline extraction — common majors/specializations across ALL fields
DISCIPLINE_KEYWORDS = {
    # Agriculture
    "Agriculture": ["agriculture", "agri", "b.sc agriculture", "agronomy", "soil science", "crop science", "farming"],
    "Horticulture": ["horticulture", "pomology", "floricuture", "olericulture", "plantation"],
    "Food Science": ["food technology", "food science", "dairy technology", "food processing"],
    
    # Healthcare & Nursing
    "Nursing": ["nursing", "patient care", "gnm", "anm", "clinical nursing", "staff nurse"],
    "Pharmacy": ["pharmacy", "pharmaceutical", "b.pharm", "m.pharm", "pharmacology"],
    "Physiotherapy": ["physiotherapy", "physical therapy", "bpt", "rehabilitation"],
    "Medicine": ["medicine", "mbbs", "clinical", "surgery", "internal medicine"],
    "Medical Laboratory": ["medical laboratory", "dmlt", "bmlt", "pathology", "diagnostics", "lab technology"],
    
    # Law
    "Law": ["law", "llb", "ba llb", "legal", "advocate", "jurisprudence"],
    "Corporate Law": ["corporate law", "company law", "commercial law", "compliance", "m&a"],
    "Criminal Law": ["criminal law", "penal code", "criminology"],
    
    # Engineering specializations
    "Computer Science": ["computer science", "cse", "cs", "computer engineering"],
    "AI & Data Science": ["artificial intelligence", "data science", "ai", "aiml", "ai & ds", "ai and data science", "aids"],
    "Information Technology": ["information technology", "it"],
    "Electronics": ["electronics", "ece", "eee", "electrical", "vlsi", "telecommunication"],
    "Mechanical": ["mechanical", "manufacturing", "automobile", "automotive", "mechatronics"],
    "Civil": ["civil", "structural", "construction", "geotechnical"],
    "Chemical": ["chemical engineering", "petrochemical", "process engineering"],
    
    # Science specializations
    "Chemistry": ["chemistry", "organic chemistry", "analytical chemistry", "applied chemistry"],
    "Physics": ["physics", "applied physics", "astrophysics"],
    "Mathematics": ["mathematics", "applied mathematics", "maths"],
    "Statistics": ["statistics", "statistical", "biostatistics"],
    "Biology & Biotech": ["biology", "life sciences", "zoology", "botany", "microbiology", "biotechnology", "biochemistry", "genetics"],
    "Environmental Science": ["environmental", "ecology", "earth science", "sustainability"],
    
    # Commerce specializations
    "Accounting": ["accounting", "accounts", "chartered accountancy", "bookkeeping", "cost accounting"],
    "Finance": ["finance", "financial", "banking", "wealth management", "corporate finance"],
    "Taxation": ["taxation", "tax", "gst", "direct tax", "indirect tax"],
    "Auditing": ["audit", "auditing", "statutory audit", "internal audit"],
    
    # Arts / Humanities / Social Sciences
    "Psychology": ["psychology", "behavioral science", "clinical psychology", "counseling"],
    "Economics": ["economics", "economic", "econometrics"],
    "Sociology & Social Work": ["sociology", "social work", "bsw", "msw", "community development"],
    "English & Linguistics": ["english", "english literature", "linguistics"],
    "Political Science": ["political science", "politics", "international relations", "public policy"],
    
    # Management specializations
    "Marketing": ["marketing", "digital marketing", "brand management"],
    "Human Resources": ["human resources", "hr", "human resource management", "talent acquisition"],
    "Operations": ["operations", "supply chain", "logistics", "procurement"],
    "Business Analytics": ["business analytics", "analytics", "data analytics"],
    
    # Design & Creative
    "UI/UX Design": ["ui/ux", "ui design", "ux design", "product design", "interaction design"],
    "Graphic Design": ["graphic design", "visual communication", "visual design", "illustration"],
    "Animation": ["animation", "vfx", "motion graphics", "3d modeling"],
    
    # Education & Hospitality
    "Teaching": ["education", "teaching", "pedagogy", "curriculum", "b.ed", "m.ed"],
    "Hospitality": ["hotel management", "hospitality", "culinary", "tourism", "front office"],
}


class DegreeClassifier:
    """Classifies education into degree families and generates ranked career domains for ALL fields."""

    def classify(self, education_text: str, full_text: str = "") -> Dict[str, Any]:
        """
        Classify education from resume text.
        Returns degree family, discipline, and ranked potential domains.
        """
        if not education_text and not full_text:
            return self._empty_result()

        text_lower = (education_text or "").lower()
        full_lower = (full_text or education_text or "").lower()

        # 1. Detect degree family
        detected_family = None
        highest_confidence = 0

        # Check education section first, then full text
        for family, config in DEGREE_FAMILY_PATTERNS.items():
            for pattern in config["degree_keywords"]:
                if re.search(pattern, text_lower, re.IGNORECASE):
                    confidence = 92
                    if detected_family is None or confidence > highest_confidence:
                        detected_family = family
                        highest_confidence = confidence
                    break
                elif re.search(pattern, full_lower, re.IGNORECASE):
                    confidence = 85
                    if detected_family is None or confidence > highest_confidence:
                        detected_family = family
                        highest_confidence = confidence
                    break

        # 2. Detect discipline/major
        detected_discipline = None
        for discipline, keywords in DISCIPLINE_KEYWORDS.items():
            for kw in keywords:
                if kw in text_lower:
                    detected_discipline = discipline
                    break
            if detected_discipline:
                break

        if not detected_discipline:
            for discipline, keywords in DISCIPLINE_KEYWORDS.items():
                for kw in keywords:
                    if kw in full_lower:
                        detected_discipline = discipline
                        break
                if detected_discipline:
                    break

        # 3. Get potential domains
        if detected_family and detected_family in DEGREE_FAMILY_PATTERNS:
            potential_domains = [d.copy() for d in DEGREE_FAMILY_PATTERNS[detected_family]["potential_domains"]]
        else:
            # If no family detected, infer from full resume text
            potential_domains = self._infer_domains_from_text(full_lower)
            detected_family = "Not Classified"

        # 4. Adjust domain relevance based on discipline
        potential_domains = self._adjust_for_discipline(
            potential_domains, detected_discipline, full_lower
        )

        # 5. Extract degree name
        degree_name = self._extract_degree_name(text_lower if text_lower else full_lower)

        return {
            "degree": degree_name,
            "degree_family": detected_family,
            "discipline": detected_discipline or "General",
            "confidence": highest_confidence if highest_confidence > 0 else 60,
            "potential_domains": sorted(potential_domains, key=lambda x: x["relevance"], reverse=True)[:8],
        }

    def _extract_degree_name(self, text: str) -> str:
        """Try to extract the actual degree name from text across all disciplines."""
        degree_patterns = [
            r"(b\.?\s*sc\b.*?(?:agriculture|agri|horticulture|agronomy|forestry)[^,\n]*)",
            r"(b\.?\s*sc\b.*?(?:nursing|nursing science)[^,\n]*)",
            r"(b\.?\s*pharm[^,\n]*)",
            r"(m\.?\s*pharm[^,\n]*)",
            r"(mbbs[^,\n]*)",
            r"(bpt[^,\n]*)",
            r"(bmlt[^,\n]*)",
            r"(ba\s*llb[^,\n]*)",
            r"(bba\s*llb[^,\n]*)",
            r"(llb[^,\n]*)",
            r"(llm[^,\n]*)",
            r"(b\.?\s*com[^,\n]*)",
            r"(m\.?\s*com[^,\n]*)",
            r"(b\.?\s*tech[^,\n]*)",
            r"(m\.?\s*tech[^,\n]*)",
            r"(b\.?\s*e\.?\s+[^,\n]*)",
            r"(b\.?\s*sc[^,\n]*)",
            r"(m\.?\s*sc[^,\n]*)",
            r"(b\.?\s*a\.?\s+[^,\n]*)",
            r"(m\.?\s*a\.?\s+[^,\n]*)",
            r"(bsw[^,\n]*)",
            r"(msw[^,\n]*)",
            r"(mba[^,\n]*)",
            r"(bba[^,\n]*)",
            r"(bca[^,\n]*)",
            r"(mca[^,\n]*)",
            r"(b\.?\s*des[^,\n]*)",
            r"(m\.?\s*des[^,\n]*)",
            r"(b\.?\s*arch[^,\n]*)",
            r"(bfa[^,\n]*)",
            r"(b\.?\s*ed[^,\n]*)",
            r"(m\.?\s*ed[^,\n]*)",
            r"(bhm[^,\n]*)",
            r"(diploma[^,\n]*)",
            r"(ph\.?\s*d[^,\n]*)",
        ]
        for pattern in degree_patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return match.group(1).strip().title()[:80]
        return "Not Detected"

    def _adjust_for_discipline(
        self, domains: List[Dict], discipline: Optional[str], text: str
    ) -> List[Dict]:
        """Boost domain relevance based on discipline context."""
        if not discipline:
            return domains

        discipline_boosts = {
            "Agriculture": ["Agriculture & Allied Sciences", "Agronomy & Crop Management", "Precision Agriculture & GIS"],
            "Horticulture": ["Agriculture & Allied Sciences", "Agronomy & Crop Management"],
            "Food Science": ["Food Technology & Processing", "Agriculture & Allied Sciences"],
            "Nursing": ["Clinical Nursing & Patient Care", "Critical Care / Emergency Services", "Healthcare Administration"],
            "Pharmacy": ["Pharmaceutical & Diagnostics", "Clinical Research & Trials"],
            "Physiotherapy": ["Clinical Nursing & Patient Care", "Healthcare Administration"],
            "Medicine": ["Healthcare Administration", "Clinical Research & Trials"],
            "Law": ["Corporate Law & Advisory", "Litigation & Legal Practice", "Regulatory Compliance & Governance"],
            "Corporate Law": ["Corporate Law & Advisory", "Regulatory Compliance & Governance", "Contract Management"],
            "AI & Data Science": ["Data & Analytics", "AI & Machine Learning", "Software & Technology"],
            "Computer Science": ["Software & Technology", "Data & Analytics", "AI & Machine Learning"],
            "Chemistry": ["Pharmaceutical & Chemical", "Quality Control & Assurance", "Laboratory & Testing"],
            "Physics": ["Research & Development", "Data & Analytics", "Education & Academia"],
            "Mathematics": ["Data & Analytics", "Research & Development", "Finance & Accounting"],
            "Statistics": ["Data & Analytics", "Research & Development", "Business Analytics"],
            "Biology & Biotech": ["Biotechnology & Life Sciences", "Research & Development", "Laboratory & Testing"],
            "Accounting": ["Finance & Accounting", "Taxation & Statutory Audit", "Banking & Financial Services"],
            "Finance": ["Finance & Accounting", "Financial Planning & Analysis (FP&A)", "Banking & Financial Services"],
            "English & Linguistics": ["Content Strategy & Communications", "Media & Public Relations"],
            "Psychology": ["Human Resources & People Ops", "Social Work & Counseling", "Behavioral Research & Analysis"],
            "Marketing": ["Marketing & Brand Management", "Digital Media & Social Strategy", "Business Development & Sales"],
            "Human Resources": ["Human Resources & Talent", "Human Resources & People Ops", "Training & Development"],
            "UI/UX Design": ["UI/UX & Product Design", "Graphic & Visual Design"],
            "Graphic Design": ["Graphic & Visual Design", "Brand & Motion Graphics"],
            "Teaching": ["Teaching & Pedagogy", "Curriculum & Instructional Design", "EdTech & E-Learning"],
            "Hospitality": ["Hotel & Hospitality Operations", "Food & Beverage Management", "Event & Convention Planning"],
        }

        boost_domains = discipline_boosts.get(discipline, [])
        for domain_entry in domains:
            if domain_entry["domain"] in boost_domains:
                domain_entry["relevance"] = min(99, domain_entry["relevance"] + 5)

        return domains

    def _infer_domains_from_text(self, text: str) -> List[Dict]:
        """When no degree is detected, infer domains from resume content."""
        domain_signals = {
            "Agriculture & Allied Sciences": ["agriculture", "crop", "agronomy", "soil", "farming", "horticulture", "fertilizer", "pest"],
            "Healthcare & Nursing": ["nursing", "patient", "clinical", "hospital", "vital signs", "medication", "healthcare", "nurse"],
            "Law & Legal Affairs": ["law", "legal", "compliance", "litigation", "contract", "advocate", "court", "moot"],
            "Finance & Accounting": ["accounting", "finance", "taxation", "audit", "tally", "bookkeeping", "gst", "balance sheet"],
            "Software & Technology": ["python", "javascript", "react", "developer", "software", "programming", "coding", "git"],
            "Data & Analytics": ["data analysis", "excel", "sql", "tableau", "power bi", "analytics", "statistics"],
            "Marketing & Communications": ["marketing", "social media", "seo", "content", "branding", "campaign", "ad"],
            "Design & Creative": ["design", "figma", "photoshop", "illustrator", "ui/ux", "graphic", "animation"],
            "Education & Teaching": ["teaching", "teacher", "curriculum", "education", "pedagogy", "lesson"],
            "Operations & Management": ["operations", "management", "supply chain", "logistics", "project management"],
        }

        domains = []
        for domain, keywords in domain_signals.items():
            signal_count = sum(1 for kw in keywords if kw in text)
            if signal_count > 0:
                relevance = min(95, 50 + signal_count * 10)
                domains.append({"domain": domain, "relevance": relevance})

        if not domains:
            domains = [
                {"domain": "General Professional", "relevance": 60},
                {"domain": "Administrative & Operations", "relevance": 55},
            ]

        return domains

    def _empty_result(self) -> Dict[str, Any]:
        return {
            "degree": "Not Detected",
            "degree_family": "Not Classified",
            "discipline": "Unknown",
            "confidence": 0,
            "potential_domains": [],
        }


degree_classifier = DegreeClassifier()
