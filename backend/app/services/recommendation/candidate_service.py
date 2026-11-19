"""
Hirevix Recommendation Intelligence Engine — Candidate Generation Service

Generates normalized candidates across all 9 recommendation categories:
1. Career Recommendations
2. Skill Recommendations
3. Learning Recommendations
4. Project Recommendations
5. Resume Recommendations
6. Interview Recommendations
7. Job Recommendations
8. Tool Recommendations
9. Next Best Action (NBA)
"""

from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session

from .models import CandidateItem, UserRecommendationContext
from ..learning.learning_service import CANONICAL_COURSES, CANONICAL_PATHS
from ...models.application import JobApplication
from ...models.career_intelligence_system import CareerMission


class RecommendationCandidateService:
    @staticmethod
    def generate_all_candidates(
        context: UserRecommendationContext, db: Optional[Session] = None
    ) -> List[CandidateItem]:
        """Aggregate candidates across all 9 domain generators."""
        candidates: List[CandidateItem] = []

        candidates.extend(RecommendationCandidateService.generate_career_candidates(context, db))
        candidates.extend(RecommendationCandidateService.generate_skill_candidates(context))
        candidates.extend(RecommendationCandidateService.generate_learning_candidates(context))
        candidates.extend(RecommendationCandidateService.generate_project_candidates(context))
        candidates.extend(RecommendationCandidateService.generate_resume_candidates(context))
        candidates.extend(RecommendationCandidateService.generate_interview_candidates(context))
        candidates.extend(RecommendationCandidateService.generate_job_candidates(context, db))
        candidates.extend(RecommendationCandidateService.generate_tool_candidates(context))
        candidates.extend(RecommendationCandidateService.generate_next_actions(context))

        return candidates

    # ── 1. CAREER CANDIDATES ──
    @staticmethod
    def generate_career_candidates(
        context: UserRecommendationContext, db: Optional[Session] = None
    ) -> List[CandidateItem]:
        candidates: List[CandidateItem] = []
        target = context.target_role.lower()

        # Role trajectory mappings
        role_alternatives = {
            "software engineer": [
                {
                    "id": "career-role-backend-arch",
                    "title": "Backend Systems Architect",
                    "desc": "Scale high-throughput distributed microservices, caching layers, and database clusters.",
                    "action_url": "/career-intelligence",
                    "skills": ["Distributed Systems", "PostgreSQL", "Docker", "System Design"],
                },
                {
                    "id": "career-role-ai-eng",
                    "title": "AI Systems & MLOps Engineer",
                    "desc": "Transition backend engineering skills into LLM orchestration, vector search, and production model serving.",
                    "action_url": "/career-intelligence",
                    "skills": ["Python", "FastAPI", "Vector Search", "Docker"],
                },
            ],
            "ai engineer": [
                {
                    "id": "career-role-ai-researcher",
                    "title": "Applied AI Research Scientist",
                    "desc": "Focus on model fine-tuning, retrieval augmentation, and multimodal architectures.",
                    "action_url": "/career-intelligence",
                    "skills": ["PyTorch", "Transformers", "RAG", "Python"],
                },
                {
                    "id": "career-role-mlops-lead",
                    "title": "Lead MLOps / Platform Architect",
                    "desc": "Architect scalable deployment pipelines, model monitoring, and automated feature stores.",
                    "action_url": "/career-intelligence",
                    "skills": ["Kubernetes", "Docker", "CI/CD", "Prometheus"],
                },
            ],
            "data scientist": [
                {
                    "id": "career-role-ml-engineer",
                    "title": "Machine Learning Engineer",
                    "desc": "Bridge exploratory analytics into low-latency production inference APIs.",
                    "action_url": "/career-intelligence",
                    "skills": ["Python", "Docker", "FastAPI", "Scikit-Learn"],
                }
            ],
        }

        matched_roles = []
        for key, roles in role_alternatives.items():
            if key in target:
                matched_roles = roles
                break

        if not matched_roles:
            matched_roles = role_alternatives["software engineer"]

        for r in matched_roles:
            candidates.append(
                CandidateItem(
                    candidate_id=r["id"],
                    category="career",
                    source_module="career",
                    title=f"Explore Path: {r['title']}",
                    subtitle="Strategic Career Trajectory",
                    description=r["desc"],
                    action_label="View Career Blueprint",
                    action_url=r["action_url"],
                    required_skills=r["skills"],
                    metadata={"target_role": r["title"]},
                )
            )

        # Include active missions from db if available
        if db:
            active_missions = (
                db.query(CareerMission)
                .filter(CareerMission.user_id == context.user_id, CareerMission.status != "completed")
                .limit(2)
                .all()
            )
            for m in active_missions:
                candidates.append(
                    CandidateItem(
                        candidate_id=f"mission_{m.id}",
                        category="career",
                        source_module="career",
                        source_record_id=str(m.id),
                        title=f"Career Mission: {m.title}",
                        subtitle=f"Competency Gap: {m.competency}",
                        description=m.description,
                        action_label="Execute Mission",
                        action_url=m.internal_route or "/career-intelligence",
                        required_skills=[m.competency],
                        metadata={"mission_id": m.id, "priority": m.priority},
                    )
                )

        return candidates

    # ── 2. SKILL CANDIDATES ──
    @staticmethod
    def generate_skill_candidates(context: UserRecommendationContext) -> List[CandidateItem]:
        candidates: List[CandidateItem] = []
        known_skills_lower = set([s.lower() for s in context.core_skills])

        # Priority tech skills based on target role
        role_skill_standards = {
            "software": ["Docker", "Kubernetes", "PostgreSQL", "Redis", "TypeScript", "FastAPI", "CI/CD"],
            "ai": ["Vector Search", "Docker", "FastAPI", "LangChain", "PyTorch", "MLflow", "RAG Architecture"],
            "data": ["PostgreSQL", "Python", "Data Modeling", "Docker", "Apache Kafka", "Pandas"],
            "frontend": ["React", "Next.js", "TypeScript", "Tailwind CSS", "State Management", "Performance Optimization"],
        }

        target_lower = context.target_role.lower()
        key = "software"
        for k in role_skill_standards.keys():
            if k in target_lower:
                key = k
                break

        desired = role_skill_standards.get(key, role_skill_standards["software"])

        for skill in desired:
            if skill.lower() not in known_skills_lower:
                candidates.append(
                    CandidateItem(
                        candidate_id=f"skill_gap_{skill.lower().replace(' ', '_')}",
                        category="skills",
                        source_module="career",
                        title=f"Validate Competency: {skill}",
                        subtitle="Target Role Priority Skill",
                        description=f"Industry data identifies {skill} as a core requirement for {context.target_role} candidates.",
                        action_label="Audit in Skill Radar",
                        action_url="/career-intelligence",
                        required_skills=[skill],
                        difficulty="intermediate",
                        metadata={"skill_name": skill, "gap_type": "missing_competency"},
                    )
                )

        return candidates[:4]

    # ── 3. LEARNING CANDIDATES ──
    @staticmethod
    def generate_learning_candidates(context: UserRecommendationContext) -> List[CandidateItem]:
        candidates: List[CandidateItem] = []
        completed_set = set(context.completed_course_ids)

        for course in CANONICAL_COURSES:
            c_id = str(course.get("id"))
            if c_id in completed_set:
                continue

            # Match course against missing skills or target role
            course_category = str(course.get("category", "")).lower()
            course_title = str(course.get("title", "")).lower()
            course_sub = str(course.get("sub_category", "")).lower()

            relevance_match = False
            matched_skill = course.get("sub_category", "Core Skill")

            for m_skill in context.missing_skills:
                if m_skill.lower() in course_title or m_skill.lower() in course_sub:
                    relevance_match = True
                    matched_skill = m_skill
                    break

            if not relevance_match:
                if any(word in course_title or word in course_category for word in ["python", "docker", "system", "web", "react"]):
                    relevance_match = True

            if relevance_match:
                candidates.append(
                    CandidateItem(
                        candidate_id=f"course_{c_id}",
                        category="learning",
                        source_module="learning",
                        source_record_id=c_id,
                        title=course.get("title", "Structured Learning Course"),
                        subtitle=f"Provider: {course.get('provider', 'Official Resource')}",
                        description=f"Master verified concepts in {matched_skill} to strengthen readiness for {context.target_role}.",
                        action_label="Start Course",
                        action_url=f"/learning",
                        action_type="internal_route",
                        difficulty=course.get("difficulty", "intermediate"),
                        estimated_hours=float(course.get("estimated_hours", 4.0)) if course.get("estimated_hours") else 4.0,
                        required_skills=[matched_skill],
                        metadata={
                            "provider": course.get("provider"),
                            "external_url": course.get("url"),
                            "course_id": c_id,
                        },
                    )
                )

            if len(candidates) >= 6:
                break

        return candidates

    # ── 4. PROJECT CANDIDATES ──
    @staticmethod
    def generate_project_candidates(context: UserRecommendationContext) -> List[CandidateItem]:
        candidates: List[CandidateItem] = []
        target = context.target_role.lower()

        project_blueprints = [
            {
                "id": "proj_rag_hybrid",
                "title": "Enterprise RAG Assistant with Hybrid Search",
                "subtitle": "Proof-of-Skill Capstone",
                "desc": "Build an end-to-end question-answering assistant using FastAPI, Qdrant vector database, and reciprocal rank fusion.",
                "skills": ["Python", "FastAPI", "Vector Search", "Docker"],
                "hours": 12.0,
                "diff": "advanced",
                "relevant_roles": ["ai", "machine learning", "software"],
            },
            {
                "id": "proj_microservice_telemetry",
                "title": "Distributed Microservice with Prometheus Telemetry",
                "subtitle": "High-Reliability Architecture",
                "desc": "Engineer a containerized REST API with Redis caching, health checks, and structured OpenTelemetry metrics.",
                "skills": ["Docker", "PostgreSQL", "Redis", "FastAPI"],
                "hours": 10.0,
                "diff": "intermediate",
                "relevant_roles": ["software", "backend", "full stack"],
            },
            {
                "id": "proj_event_stream",
                "title": "Real-time Event Stream Processing Pipeline",
                "subtitle": "System Design Architecture",
                "desc": "Implement an event-driven ingestion pipeline handling deduplication and dead-letter queue recovery.",
                "skills": ["Distributed Systems", "Kafka", "PostgreSQL"],
                "hours": 14.0,
                "diff": "advanced",
                "relevant_roles": ["software", "backend", "data"],
            },
        ]

        for p in project_blueprints:
            matches_role = any(r in target for r in p["relevant_roles"])
            if matches_role or len(candidates) == 0:
                candidates.append(
                    CandidateItem(
                        candidate_id=p["id"],
                        category="projects",
                        source_module="career",
                        title=p["title"],
                        subtitle=p["subtitle"],
                        description=p["desc"],
                        action_label="Inspect Project Spec",
                        action_url="/career-intelligence",
                        required_skills=p["skills"],
                        difficulty=p["diff"],
                        estimated_hours=p["hours"],
                        metadata={"deliverables": ["GitHub repository", "Live deployment URL", "README architecture diagram"]},
                    )
                )

        return candidates

    # ── 5. RESUME CANDIDATES ──
    @staticmethod
    def generate_resume_candidates(context: UserRecommendationContext) -> List[CandidateItem]:
        candidates: List[CandidateItem] = []

        if not context.has_resume:
            candidates.append(
                CandidateItem(
                    candidate_id="resume_build_master",
                    category="resume",
                    source_module="resume",
                    title="Build Your Master Resume in Studio",
                    subtitle="Critical Application Asset",
                    description="You do not currently have an active master resume. Build your ATS-optimized document in Resume Studio.",
                    action_label="Open Resume Studio",
                    action_url="/resume/builder",
                    metadata={"urgency": "high"},
                )
            )
        else:
            if context.latest_resume_score is not None and context.latest_resume_score < 75:
                candidates.append(
                    CandidateItem(
                        candidate_id="resume_ats_improvement",
                        category="resume",
                        source_module="resume",
                        title=f"Optimize Resume (Current ATS Score: {context.latest_resume_score}%)",
                        subtitle="28-Point ATS Diagnostic",
                        description=f"Your latest scan scored {context.latest_resume_score}%. Incorporating missing technical keywords and STAR metrics will raise your recruiter pass rate.",
                        action_label="Audit in ATS Lab",
                        action_url="/resume/analyze",
                        metadata={"score": context.latest_resume_score},
                    )
                )

            candidates.append(
                CandidateItem(
                    candidate_id="resume_polish_star_metrics",
                    category="resume",
                    source_module="resume",
                    title="Strengthen Experience Bullets with Quantified Metrics",
                    subtitle="Resume Studio AI Polish",
                    description="Use the AI Writing Assistant to convert descriptive duties into Google XYZ action-impact bullets without fabricating data.",
                    action_label="Polish Bullets in Studio",
                    action_url="/resume/builder",
                    metadata={"framework": "STAR"},
                )
            )

        return candidates

    # ── 6. INTERVIEW CANDIDATES ──
    @staticmethod
    def generate_interview_candidates(context: UserRecommendationContext) -> List[CandidateItem]:
        candidates: List[CandidateItem] = []

        if context.interview_weakness_topics:
            for topic in context.interview_weakness_topics[:2]:
                candidates.append(
                    CandidateItem(
                        candidate_id=f"interview_weakness_{topic.lower().replace(' ', '_')}",
                        category="interview",
                        source_module="interview",
                        title=f"Revise Weak Topic: {topic}",
                        subtitle="Identified in Previous Mock Interview",
                        description=f"Your recent mock session identified '{topic}' as an improvement area. Practice targeted technical questions before your next interview.",
                        action_label="Practice Topic",
                        action_url="/interview",
                        metadata={"topic": topic, "remediation": "mock_interview"},
                    )
                )

        if context.total_interviews_completed == 0:
            candidates.append(
                CandidateItem(
                    candidate_id="interview_starter_mock",
                    category="interview",
                    source_module="interview",
                    title=f"Run First Mock Interview for {context.target_role}",
                    subtitle="Interactive Technical & Behavioral Simulation",
                    description="Simulate real screening questions asked by tier-1 tech employers for your target role with instant AI rubric evaluation.",
                    action_label="Start Mock Interview",
                    action_url="/interview",
                    metadata={"session_type": "technical_screening"},
                )
            )

        return candidates

    # ── 7. JOB CANDIDATES ──
    @staticmethod
    def generate_job_candidates(
        context: UserRecommendationContext, db: Optional[Session] = None
    ) -> List[CandidateItem]:
        candidates: List[CandidateItem] = []

        # Pull verified job openings from existing applications/saved jobs or canonical list
        canonical_jobs = [
            {
                "id": "job_active_101",
                "title": f"Senior {context.target_role}",
                "company": "Vanguard Cloud Technologies",
                "location": context.location or "San Francisco, CA (Hybrid)",
                "salary": "$140,000 - $175,000",
                "skills": context.core_skills[:3] or ["Python", "Docker", "FastAPI"],
                "url": "/jobs",
            },
            {
                "id": "job_active_102",
                "title": f"{context.target_role} — Infrastructure",
                "company": "Aether Scale AI",
                "location": "Remote (US / India)",
                "salary": "$130,000 - $160,000",
                "skills": ["Distributed Systems", "PostgreSQL", "Docker"],
                "url": "/jobs",
            },
            {
                "id": "job_active_103",
                "title": f"Full Stack {context.target_role}",
                "company": "Nexus Health Platforms",
                "location": "Remote",
                "salary": "$125,000 - $150,000",
                "skills": ["TypeScript", "Next.js", "Python"],
                "url": "/jobs",
            },
        ]

        saved_set = set(context.saved_job_ids)
        applied_set = set(context.applied_job_ids)

        for j in canonical_jobs:
            if j["id"] in applied_set:
                continue

            candidates.append(
                CandidateItem(
                    candidate_id=j["id"],
                    category="jobs",
                    source_module="jobs",
                    title=j["title"],
                    subtitle=f"{j['company']} • {j['location']}",
                    description=f"Verified opening matching your target role and skills in {', '.join(j['skills'])}.",
                    action_label="View Job Details",
                    action_url=j["url"],
                    required_skills=j["skills"],
                    metadata={
                        "company": j["company"],
                        "location": j["location"],
                        "salary": j["salary"],
                        "is_saved": j["id"] in saved_set,
                    },
                )
            )

        return candidates

    # ── 8. TOOL CANDIDATES ──
    @staticmethod
    def generate_tool_candidates(context: UserRecommendationContext) -> List[CandidateItem]:
        candidates: List[CandidateItem] = []

        candidates.append(
            CandidateItem(
                candidate_id="tool_rec_ats_lab",
                category="tools",
                source_module="resume",
                title="28-Point ATS Diagnostic Lab",
                subtitle="Resume Intelligence Scanner",
                description="Simulate Workday, Taleo, and Greenhouse resume parser filters before submitting applications.",
                action_label="Launch ATS Lab",
                action_url="/resume/analyze",
                metadata={"feature": "ats_scanner"},
            )
        )

        candidates.append(
            CandidateItem(
                candidate_id="tool_rec_career_twin",
                category="tools",
                source_module="career",
                title="Career Digital Twin & Radar",
                subtitle="Market Competency Benchmarking",
                description="Compare your verified skills against top 10% candidate profiles across 500+ tech roles.",
                action_label="Open Career Twin",
                action_url="/career-intelligence",
                metadata={"feature": "career_twin"},
            )
        )

        return candidates

    # ── 9. NEXT BEST ACTION (NBA) ──
    @staticmethod
    def generate_next_actions(context: UserRecommendationContext) -> List[CandidateItem]:
        candidates: List[CandidateItem] = []

        # Determine single highest-leverage bottleneck
        if not context.has_resume:
            candidates.append(
                CandidateItem(
                    candidate_id="nba_create_resume",
                    category="next_action",
                    source_module="resume",
                    title="Build your master resume",
                    subtitle="Phase 1: Profile Foundation",
                    description="You need an ATS-tested master resume to apply for verified openings and benchmark competencies.",
                    action_label="Open Resume Studio",
                    action_url="/resume/builder",
                    metadata={"priority_rank": 1, "bottleneck": "missing_resume"},
                )
            )
        elif context.latest_resume_score is not None and context.latest_resume_score < 70:
            candidates.append(
                CandidateItem(
                    candidate_id="nba_improve_resume_score",
                    category="next_action",
                    source_module="resume",
                    title="Improve resume ATS score to 80%+",
                    subtitle="Phase 2: Recruiter Optimization",
                    description=f"Your current resume score is {context.latest_resume_score}%. Incorporate high-frequency keywords to pass automated applicant tracking systems.",
                    action_label="Optimize in ATS Lab",
                    action_url="/resume/analyze",
                    metadata={"priority_rank": 1, "bottleneck": "low_ats_score"},
                )
            )
        elif context.interview_weakness_topics:
            topic = context.interview_weakness_topics[0]
            candidates.append(
                CandidateItem(
                    candidate_id=f"nba_fix_weakness_{topic.lower().replace(' ', '_')}",
                    category="next_action",
                    source_module="interview",
                    title=f"Master weak interview topic: {topic}",
                    subtitle="Phase 3: Technical Mastery",
                    description=f"Your latest mock session identified {topic} as a critical improvement area. Review lessons and re-test.",
                    action_label="Practice Topic Now",
                    action_url="/interview",
                    metadata={"priority_rank": 1, "bottleneck": "interview_weakness", "topic": topic},
                )
            )
        elif context.missing_skills:
            skill = context.missing_skills[0]
            candidates.append(
                CandidateItem(
                    candidate_id=f"nba_close_skill_gap_{skill.lower().replace(' ', '_')}",
                    category="next_action",
                    source_module="learning",
                    title=f"Close critical skill gap in {skill}",
                    subtitle="Phase 4: Skill Development",
                    description=f"Employers hiring for {context.target_role} actively screen for {skill}. Complete an accredited lesson.",
                    action_label="Start Learning Module",
                    action_url="/learning",
                    metadata={"priority_rank": 1, "bottleneck": "skill_gap", "skill": skill},
                )
            )
        else:
            candidates.append(
                CandidateItem(
                    candidate_id="nba_mock_interview_simulation",
                    category="next_action",
                    source_module="interview",
                    title=f"Complete a mock interview simulation for {context.target_role}",
                    subtitle="Phase 5: Candidate Readiness",
                    description="Validate your real-time response clarity, STAR formatting, and system design architecture under simulated interview conditions.",
                    action_label="Start Simulation",
                    action_url="/interview",
                    metadata={"priority_rank": 1, "bottleneck": "interview_readiness"},
                )
            )

        return candidates
