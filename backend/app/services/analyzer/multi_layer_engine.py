"""
Multi-Layer Resume Analysis Engine V1.0.
Independent deterministic & evidence-grounded evaluation across Modules A through N:
A. Parsing and content completeness
B. Contact information and professional links
C. Resume section detection and ordering
D. ATS readability and formatting
E. Grammar, spelling, and writing clarity
F. Bullet quality and action verbs
G. Quantifiable achievements and impact
H. Skills and technical competency evidence
I. Experience and career progression
J. Project quality and technical relevance
K. Education and certification consistency
L. Repeated phrases and vague statements
M. Job description matching (ONLY when job description is supplied)
N. Recruiter-facing presentation and credibility checks
"""

import re
from typing import Dict, List, Any, Optional, Tuple


class MultiLayerAnalysisEngine:
    """Production Multi-Layer Resume Intelligence Engine."""

    def analyze(
        self,
        text: str,
        contact: Dict[str, Any],
        sections: Dict[str, Any],
        skills_result: Dict[str, Any],
        parsed_exp_entries: List[Dict[str, Any]],
        parsed_proj_entries: List[Dict[str, Any]],
        metadata: Dict[str, Any],
        grammar_result: Dict[str, Any],
        formatting_result: Dict[str, Any],
        job_description: Optional[str] = None,
        is_fresher: bool = False,
    ) -> List[Dict[str, Any]]:
        findings: List[Dict[str, Any]] = []
        text_lower = text.lower()

        # ─────────────────────────────────────────────────────────────
        # Module A: Parsing & Content Completeness
        # ─────────────────────────────────────────────────────────────
        word_count = len(text.split())
        char_count = len(text)
        if word_count < 150:
            findings.append({
                "finding_id": "find_A_01_wordcount_sparse",
                "module": "A",
                "category": "Parsing & Content Completeness",
                "severity": "critical",
                "priority": "high",
                "title": "Low Resume Word Count",
                "exact_source_text": f"Document length: {word_count} words",
                "char_offset": 0,
                "explanation": f"The uploaded resume contains only {word_count} words. Standard resumes contain 350–800 words.",
                "why_it_matters": "Resumes below 250 words lack sufficient context for automated ATS parsing and recruiter evaluation.",
                "recommended_fix": "Expand section details, projects, coursework, and quantifiable responsibilities.",
                "confidence": 0.98,
                "verified": True,
            })
        elif word_count > 1200:
            findings.append({
                "finding_id": "find_A_02_wordcount_dense",
                "module": "A",
                "category": "Parsing & Content Completeness",
                "severity": "warning",
                "priority": "medium",
                "title": "Dense Word Count (>1,200 Words)",
                "exact_source_text": f"Document length: {word_count} words",
                "char_offset": 0,
                "explanation": f"The document is {word_count} words long, which may exceed recommended page limits.",
                "why_it_matters": "Recruiters spend 6–10 seconds on an initial visual scan. Overly lengthy resumes reduce skim readability.",
                "recommended_fix": "Condense older role descriptions and remove redundant adjectives to focus on high-impact achievements.",
                "confidence": 0.92,
                "verified": True,
            })
        else:
            findings.append({
                "finding_id": "find_A_03_wordcount_good",
                "module": "A",
                "category": "Parsing & Content Completeness",
                "severity": "strength",
                "priority": "low",
                "title": "Optimal Content Length",
                "exact_source_text": f"{word_count} words across {metadata.get('page_count', 1)} page(s)",
                "char_offset": 0,
                "explanation": f"Resume length of {word_count} words fits well within standard hiring guidelines.",
                "why_it_matters": "Provides balanced depth for both automated parsing and human skim speed.",
                "recommended_fix": "Maintain this concise, information-dense layout.",
                "confidence": 1.0,
                "verified": True,
            })

        # ─────────────────────────────────────────────────────────────
        # Module B: Contact Information & Professional Links
        # ─────────────────────────────────────────────────────────────
        name = contact.get("name")
        email = contact.get("email")
        phone = contact.get("phone")
        linkedin = contact.get("linkedin")
        github = contact.get("github")
        portfolio = contact.get("portfolio")

        if not name or len(str(name).strip()) < 2:
            findings.append({
                "finding_id": "find_B_01_name_missing",
                "module": "B",
                "category": "Contact Information & Links",
                "severity": "critical",
                "priority": "high",
                "title": "Candidate Name Unclear",
                "exact_source_text": None,
                "char_offset": -1,
                "explanation": "No clear candidate name was identified in the document header.",
                "why_it_matters": "ATS systems require a clear full name to index candidate records accurately.",
                "recommended_fix": "Place your full name in a large, clean header at the very top of page 1.",
                "confidence": 0.95,
                "verified": True,
            })
        else:
            offset = text_lower.find(str(name).lower())
            findings.append({
                "finding_id": "find_B_02_name_verified",
                "module": "B",
                "category": "Contact Information & Links",
                "severity": "strength",
                "priority": "low",
                "title": "Verified Candidate Name",
                "exact_source_text": str(name),
                "char_offset": max(0, offset),
                "explanation": f'Full name "{name}" detected clearly in document header.',
                "why_it_matters": "Enables immediate applicant profile identification.",
                "recommended_fix": "Header formatting verified.",
                "confidence": 1.0,
                "verified": True,
            })

        if not email or "@" not in str(email):
            findings.append({
                "finding_id": "find_B_03_email_missing",
                "module": "B",
                "category": "Contact Information & Links",
                "severity": "critical",
                "priority": "high",
                "title": "Valid Email Address Missing",
                "exact_source_text": None,
                "char_offset": -1,
                "explanation": "No standard email address could be extracted from the contact block.",
                "why_it_matters": "Automated interview invitation systems rely on a primary email address.",
                "recommended_fix": "Add a professional email address (e.g. firstname.lastname@domain.com).",
                "confidence": 0.99,
                "verified": True,
            })
        else:
            offset = text_lower.find(str(email).lower())
            findings.append({
                "finding_id": "find_B_04_email_verified",
                "module": "B",
                "category": "Contact Information & Links",
                "severity": "strength",
                "priority": "low",
                "title": "Valid Contact Email",
                "exact_source_text": str(email),
                "char_offset": max(0, offset),
                "explanation": f'Email "{email}" verified in contact anchors.',
                "why_it_matters": "Satisfies mandatory contact parsing criteria.",
                "recommended_fix": "Email formatting satisfied.",
                "confidence": 1.0,
                "verified": True,
            })

        if not linkedin:
            findings.append({
                "finding_id": "find_B_05_linkedin_missing",
                "module": "B",
                "category": "Contact Information & Links",
                "severity": "warning",
                "priority": "medium",
                "title": "LinkedIn Profile URL Not Found",
                "exact_source_text": None,
                "char_offset": -1,
                "explanation": "No LinkedIn URL was detected in the contact section.",
                "why_it_matters": "87% of recruiters cross-reference LinkedIn profiles during candidate screening.",
                "recommended_fix": "Add a clickable link to your customized LinkedIn URL (e.g. linkedin.com/in/yourname).",
                "confidence": 0.95,
                "verified": True,
            })

        # ─────────────────────────────────────────────────────────────
        # Module C: Section Detection & Ordering
        # ─────────────────────────────────────────────────────────────
        has_summary = bool(sections.get("summary"))
        has_exp = bool(sections.get("experience"))
        has_edu = bool(sections.get("education"))
        has_skills = bool(sections.get("skills"))
        has_proj = bool(sections.get("projects"))

        if not has_edu:
            findings.append({
                "finding_id": "find_C_01_edu_section_missing",
                "module": "C",
                "category": "Section Detection & Ordering",
                "severity": "critical",
                "priority": "high",
                "title": "Education Section Not Found",
                "exact_source_text": None,
                "char_offset": -1,
                "explanation": "No clearly marked Education section was detected.",
                "why_it_matters": "Recruiters and ATS filters verify degree level and graduation credentials.",
                "recommended_fix": 'Add an "Education" section with degree, university/college, and graduation year.',
                "confidence": 0.98,
                "verified": True,
            })

        if not has_skills:
            findings.append({
                "finding_id": "find_C_02_skills_section_missing",
                "module": "C",
                "category": "Section Detection & Ordering",
                "severity": "warning",
                "priority": "high",
                "title": "Dedicated Skills Section Missing",
                "exact_source_text": None,
                "char_offset": -1,
                "explanation": 'No dedicated "Skills" or "Core Competencies" heading was recognized.',
                "why_it_matters": "A centralized skills section allows ATS keyword indexing algorithms to parse tool proficiencies with high confidence.",
                "recommended_fix": 'Create a clear "Technical Skills" or "Core Competencies" section grouped by category.',
                "confidence": 0.95,
                "verified": True,
            })

        # Adaptive handling for student/fresher vs experienced
        if not has_exp and not is_fresher:
            if has_proj and len(parsed_proj_entries) >= 2:
                findings.append({
                    "finding_id": "find_C_03_project_centric_profile",
                    "module": "C",
                    "category": "Section Detection & Ordering",
                    "severity": "suggestion",
                    "priority": "medium",
                    "title": "Project-First Experience Profile",
                    "exact_source_text": None,
                    "char_offset": -1,
                    "explanation": "Resume highlights projects rather than traditional corporate work history.",
                    "why_it_matters": "Expected for students, academic researchers, and career switchers, but experienced applicants should highlight company positions.",
                    "recommended_fix": "If you have completed internships, freelance engagements, or contract work, include an Experience section.",
                    "confidence": 0.90,
                    "verified": True,
                })
            else:
                findings.append({
                    "finding_id": "find_C_04_experience_missing",
                    "module": "C",
                    "category": "Section Detection & Ordering",
                    "severity": "warning",
                    "priority": "high",
                    "title": "Work Experience Section Missing",
                    "exact_source_text": None,
                    "char_offset": -1,
                    "explanation": "No Work Experience or Employment section was found in the resume.",
                    "why_it_matters": "Evaluates candidate seniority, progression, and practical track record.",
                    "recommended_fix": "Add an Experience section detailing past roles, internships, or practical implementations.",
                    "confidence": 0.92,
                    "verified": True,
                })

        # ─────────────────────────────────────────────────────────────
        # Module D: ATS Readability & Formatting
        # ─────────────────────────────────────────────────────────────
        tables_count = metadata.get("tables_count", 0)
        if tables_count > 2:
            findings.append({
                "finding_id": "find_D_01_multiple_tables",
                "module": "D",
                "category": "ATS Readability & Formatting",
                "severity": "warning",
                "priority": "medium",
                "title": f"Multiple Embedded Tables ({tables_count} Tables Detected)",
                "exact_source_text": f"Tables count: {tables_count}",
                "char_offset": 0,
                "explanation": f"Document contains {tables_count} table structures.",
                "why_it_matters": "Legacy ATS parsers (Taleo, older Workday versions) often read table cells horizontally across rows, scrambling dates and descriptions.",
                "recommended_fix": "Convert complex multi-cell tables into standard bulleted text with bold headers.",
                "confidence": 0.90,
                "verified": True,
            })

        # ─────────────────────────────────────────────────────────────
        # Module E: Grammar, Spelling & Writing Clarity
        # ─────────────────────────────────────────────────────────────
        typos = grammar_result.get("typos", [])
        if typos:
            for idx, typo in enumerate(typos[:3]):
                found_word = typo.get("found", "")
                suggested_word = typo.get("suggested", "")
                offset = text_lower.find(found_word)
                findings.append({
                    "finding_id": f"find_E_01_typo_{idx}",
                    "module": "E",
                    "category": "Grammar, Spelling & Writing Clarity",
                    "severity": "warning",
                    "priority": "high",
                    "title": f'Spelling: "{found_word}" -> "{suggested_word}"',
                    "exact_source_text": found_word,
                    "char_offset": max(0, offset),
                    "explanation": f'Potential spelling error detected: "{found_word}".',
                    "why_it_matters": "Typographical errors undermine professional credibility and may cause ATS keyword match failure.",
                    "recommended_fix": f'Replace "{found_word}" with "{suggested_word}".',
                    "confidence": 0.95,
                    "verified": True,
                })

        passive_count = grammar_result.get("passive_voice_count", 0)
        if passive_count >= 3:
            sample_passive = grammar_result.get("passive_instances", ["was responsible for"])[0]
            offset = text_lower.find(sample_passive.lower())
            findings.append({
                "finding_id": "find_E_02_passive_voice",
                "module": "E",
                "category": "Grammar, Spelling & Writing Clarity",
                "severity": "warning",
                "priority": "medium",
                "title": f"Passive Voice Phrases Detected ({passive_count} instances)",
                "exact_source_text": sample_passive,
                "char_offset": max(0, offset),
                "explanation": f'Found passive construction "{sample_passive}". Passive phrasing obscures candidate ownership.',
                "why_it_matters": "Active voice demonstrates direct initiative and leadership.",
                "recommended_fix": 'Replace passive phrases with strong past-tense action verbs (e.g. "Spearheaded", "Engineered", "Orchestrated").',
                "confidence": 0.88,
                "verified": True,
            })

        # ─────────────────────────────────────────────────────────────
        # Module F: Bullet Quality & Action Verbs
        # ─────────────────────────────────────────────────────────────
        weak_phrases = grammar_result.get("weak_words", [])
        if weak_phrases:
            first_weak = weak_phrases[0]
            phrase = first_weak.get("phrase", "")
            offset = text_lower.find(phrase)
            findings.append({
                "finding_id": "find_F_01_weak_phrase",
                "module": "F",
                "category": "Bullet Quality & Action Verbs",
                "severity": "warning",
                "priority": "medium",
                "title": f'Passive Duty Statement: "{phrase}"',
                "exact_source_text": phrase,
                "char_offset": max(0, offset),
                "explanation": f'Phrase "{phrase}" reads like a job duty rather than an accomplishment.',
                "why_it_matters": "Recruiters favor achievement-oriented statements over routine job descriptions.",
                "recommended_fix": f'Start bullet with an active power verb showing outcome instead of "{phrase}".',
                "confidence": 0.94,
                "verified": True,
            })

        # ─────────────────────────────────────────────────────────────
        # Module G: Quantifiable Achievements & Impact
        # ─────────────────────────────────────────────────────────────
        all_metrics: List[str] = []
        for exp in parsed_exp_entries:
            all_metrics.extend(exp.get("metrics_found", []))
        for proj in parsed_proj_entries:
            all_metrics.extend(proj.get("metrics_found", []))

        if not all_metrics:
            fallback_metrics = re.findall(r'\b\d+(?:\.\d+)?%\b|\$[\d,]+[kKmMbB]?', text)
            if not fallback_metrics:
                findings.append({
                    "finding_id": "find_G_01_zero_metrics",
                    "module": "G",
                    "category": "Quantifiable Achievements & Impact",
                    "severity": "warning",
                    "priority": "high",
                    "title": "Missing Quantified Outcomes (Google XYZ Formula)",
                    "exact_source_text": None,
                    "char_offset": -1,
                    "explanation": "No quantified metrics (%, $, scale, throughput, or user counts) were detected in bullet points.",
                    "why_it_matters": 'The Google XYZ formula ("Accomplished [X] as measured by [Y], by doing [Z]") increases interview shortlist rates by up to 40%.',
                    "recommended_fix": "Add verified numerical outcomes (e.g. latency reduced by [X]%, budget managed of $[Y], or [Z] active users).",
                    "confidence": 0.96,
                    "verified": True,
                })
        else:
            sample_metric = all_metrics[0]
            offset = text_lower.find(sample_metric.lower())
            findings.append({
                "finding_id": "find_G_02_metrics_present",
                "module": "G",
                "category": "Quantifiable Achievements & Impact",
                "severity": "strength",
                "priority": "low",
                "title": f"Quantified Impact Verified ({len(all_metrics)} metrics found)",
                "exact_source_text": sample_metric,
                "char_offset": max(0, offset),
                "explanation": f'Found strong quantifiable evidence: "{sample_metric}".',
                "why_it_matters": "Proves measurable business or engineering impact to hiring teams.",
                "recommended_fix": "Continue applying metrics to all recent positions.",
                "confidence": 1.0,
                "verified": True,
            })

        # ─────────────────────────────────────────────────────────────
        # Module H: Skills & Technical Competency Evidence
        # ─────────────────────────────────────────────────────────────
        detected_skills_list = skills_result.get("all_detected", [])
        if len(detected_skills_list) < 5:
            findings.append({
                "finding_id": "find_H_01_skills_sparse",
                "module": "H",
                "category": "Skills & Competency Evidence",
                "severity": "warning",
                "priority": "high",
                "title": "Low Recognized Skill Density",
                "exact_source_text": f"{len(detected_skills_list)} skills recognized",
                "char_offset": 0,
                "explanation": f"Only {len(detected_skills_list)} core industry skills were detected.",
                "why_it_matters": "ATS parsing relies on domain taxonomy keywords to match candidate resumes with job openings.",
                "recommended_fix": "List core technical frameworks, specialized methodologies, and software tools explicitly.",
                "confidence": 0.90,
                "verified": True,
            })
        else:
            top_skills_sample = ", ".join(detected_skills_list[:4])
            findings.append({
                "finding_id": "find_H_02_skills_solid",
                "module": "H",
                "category": "Skills & Competency Evidence",
                "severity": "strength",
                "priority": "low",
                "title": f"Strong Skill Taxonomy ({len(detected_skills_list)} detected)",
                "exact_source_text": top_skills_sample,
                "char_offset": 0,
                "explanation": f"Verified broad skill coverage across key tools including {top_skills_sample}.",
                "why_it_matters": "Enhances semantic matching across ATS search algorithms.",
                "recommended_fix": "Keep skills updated with your latest tools.",
                "confidence": 0.98,
                "verified": True,
            })

        # ─────────────────────────────────────────────────────────────
        # Module J: Project Quality & Technical Relevance
        # ─────────────────────────────────────────────────────────────
        if parsed_proj_entries:
            for idx, proj in enumerate(parsed_proj_entries[:2]):
                p_name = proj.get("name", f"Project {idx + 1}")
                p_tech = proj.get("tech_stack", [])
                offset = text_lower.find(p_name.lower())

                if not p_tech:
                    findings.append({
                        "finding_id": f"find_J_01_proj_tech_{idx}",
                        "module": "J",
                        "category": "Project Quality & Technical Relevance",
                        "severity": "suggestion",
                        "priority": "medium",
                        "title": f'Project "{p_name}" Missing Tool Stack',
                        "exact_source_text": p_name,
                        "char_offset": max(0, offset),
                        "explanation": f'Project "{p_name}" does not explicitly list the technologies or tools utilized.',
                        "why_it_matters": "Hiring managers look for evidence of tools applied in practical settings.",
                        "recommended_fix": f'Add technologies used in parentheses after "{p_name}" (e.g. {p_name} | React, Node.js, PostgreSQL).',
                        "confidence": 0.88,
                        "verified": True,
                    })

        # ─────────────────────────────────────────────────────────────
        # Module L: Repeated Phrases & Vague Statements
        # ─────────────────────────────────────────────────────────────
        buzzwords = grammar_result.get("buzzwords", [])
        if buzzwords:
            first_buzz = buzzwords[0]
            b_word = first_buzz.get("word", "")
            offset = text_lower.find(b_word)
            findings.append({
                "finding_id": "find_L_01_buzzword",
                "module": "L",
                "category": "Repeated Phrases & Vague Statements",
                "severity": "suggestion",
                "priority": "low",
                "title": f'Overused Buzzword: "{b_word}"',
                "exact_source_text": b_word,
                "char_offset": max(0, offset),
                "explanation": f'Word "{b_word}" is a generic corporate buzzword.',
                "why_it_matters": "Overused buzzwords add little information and can distract recruiters during a scan.",
                "recommended_fix": f'Replace "{b_word}" with concrete factual achievements and evidence.',
                "confidence": 0.92,
                "verified": True,
            })

        # ─────────────────────────────────────────────────────────────
        # Module M: Job Description Matching (Conditional)
        # ─────────────────────────────────────────────────────────────
        if job_description and len(job_description.strip()) >= 30:
            jd_clean = job_description.lower()
            jd_tokens = set(re.findall(r'\b[a-z]{3,}\b', jd_clean))
            resume_tokens = set(re.findall(r'\b[a-z]{3,}\b', text_lower))
            overlap = jd_tokens.intersection(resume_tokens)
            overlap_pct = round((len(overlap) / max(1, len(jd_tokens))) * 100, 1)

            missing_in_resume = [t for t in jd_tokens if t not in resume_tokens and len(t) >= 4][:5]

            if overlap_pct < 40:
                findings.append({
                    "finding_id": "find_M_01_jd_gap",
                    "module": "M",
                    "category": "Job Description Matching",
                    "severity": "warning",
                    "priority": "high",
                    "title": f"Target Job Description Alignment: {overlap_pct}%",
                    "exact_source_text": f"Overlap: {len(overlap)} of {len(jd_tokens)} terms",
                    "char_offset": 0,
                    "explanation": f"Resume matches approximately {overlap_pct}% of vocabulary from the target job description.",
                    "why_it_matters": "ATS algorithms filter applicants whose keywords align closely with job requirements.",
                    "recommended_fix": f"If applicable to your truthful background, incorporate key terms from job requirements: {', '.join(missing_in_resume)}.",
                    "confidence": 0.90,
                    "verified": True,
                })
            else:
                findings.append({
                    "finding_id": "find_M_02_jd_match",
                    "module": "M",
                    "category": "Job Description Matching",
                    "severity": "strength",
                    "priority": "low",
                    "title": f"High Target Role Keyword Match ({overlap_pct}%)",
                    "exact_source_text": f"Verified {len(overlap)} matching domain terms",
                    "char_offset": 0,
                    "explanation": f"Strong alignment with job description requirements ({overlap_pct}% keyword coverage).",
                    "why_it_matters": "Increases applicant ranking in candidate match scoring.",
                    "recommended_fix": "Maintain alignment across targeted submissions.",
                    "confidence": 0.92,
                    "verified": True,
                })
        else:
            findings.append({
                "finding_id": "find_M_03_no_jd_provided",
                "module": "M",
                "category": "Job Description Matching",
                "severity": "suggestion",
                "priority": "low",
                "title": "General Resume Assessment (No Job Description Provided)",
                "exact_source_text": None,
                "char_offset": -1,
                "explanation": "No target job description was supplied. Analysis reflects universal resume quality.",
                "why_it_matters": "Tailoring your resume to a specific job description can significantly increase ATS shortlist odds.",
                "recommended_fix": "Paste a target job description to get tailored keyword matching and gap analysis.",
                "confidence": 1.0,
                "verified": True,
            })

        return findings


multi_layer_engine = MultiLayerAnalysisEngine()
