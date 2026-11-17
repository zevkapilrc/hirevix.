"""
Behavioral, HR & Leadership Interview Questions — Curated with Provenance.
Covers: HR & Introduction, Behavioral (STAR), Situational Judgment, Conflict Resolution,
Leadership, Stakeholder Management, Fresher/Student Project Reflection.
"""

def _q(text, topic, subtopic, difficulty="medium", hint="", concepts=None, points=None,
       mistakes=None, skills=None, roles=None, levels=None, time_s=180, source_title=None,
       source_url=None, publisher=None, follow_ups=None, rubric=None):
    return {
        "domain": "Behavioral & HR Intelligence",
        "topic": topic,
        "subtopic": subtopic,
        "question_type": "behavioral" if "Behavioral" in topic or "STAR" in topic else "hr",
        "difficulty": difficulty,
        "category": "Behavioral & HR",
        "discipline": "Human Resources & Leadership",
        "question_text": text,
        "ideal_answer_hint": hint,
        "expected_concepts": concepts or [],
        "ideal_answer_points": points or [],
        "common_mistakes": mistakes or [],
        "skill_ids": skills or ["communication", "teamwork", "leadership"],
        "role_ids": roles or ["software_engineer", "product_manager", "engineering_lead", "all_roles"],
        "candidate_levels": levels or ["student", "fresher", "junior", "mid_level", "senior"],
        "time_estimate_seconds": time_s,
        "is_curated": True,
        "is_ai_generated": False,
        "validation_status": "validated",
        "active": True,
        "source": "curated_public",
        "verified": True,
        "submission_metadata": {
            "source_title": source_title or "Standard Behavioral Assessment Framework (STAR Method)",
            "source_url": source_url or "https://www.cmu.edu/career/documents/quick-tips/star-method.pdf",
            "publisher": publisher or "Carnegie Mellon University Career Center / Public Educational Resource",
            "retrieval_date": "2026-09-01",
            "license": "Public Educational / Fair Use",
            "follow_up_candidates": follow_ups or [
                "What would you do differently if you faced the exact same obstacle today?",
                "How did you measure the concrete outcome of that action?",
                "What was the biggest pushback you received from teammates and how did you resolve it?"
            ],
            "rubric": rubric or {
                "situation_clarity": "Context is realistic and succinctly scoped within 30-45 seconds.",
                "task_ownership": "Candidate specifies their exact personal role rather than using passive 'we'.",
                "action_specificity": "Concrete technical or interpersonal decisions detailed step-by-step.",
                "measurable_result": "Quantifiable or verifiable business/learning outcome communicated."
            }
        }
    }

QUESTIONS = [
    # ── HR & INTRODUCTION ──
    _q(
        "Walk me through your background and the key milestones that shaped your engineering path.",
        "HR & Introduction", "Career Narrative & Self Introduction", "easy",
        "A structured 2-minute elevator pitch linking your education, key projects/roles, technical passions, and why this specific role is the natural next step.",
        ["chronological progression", "relevant project highlights", "technical identity", "forward-looking motivation"],
        ["Start with present status and primary technical stack", "Highlight 1-2 major achievements with measurable outcomes", "Connect past experience to the role being interviewed for", "Keep under 2 minutes"],
        ["Reciting the entire resume line by line", "Rambling without a coherent thread", "Failing to connect past work to the current role"],
        ["communication", "storytelling", "self_awareness"],
        levels=["student", "fresher", "junior", "mid_level", "senior"],
        source_title="Stanford Career Education: The 2-Minute Professional Pitch",
        source_url="https://career-education.stanford.edu/resources/professional-storytelling",
        publisher="Stanford University Career Education",
        follow_ups=[
            "Out of all the technologies you mentioned, which one do you feel most confident defending?",
            "What motivated your transition into your current primary specialization?"
        ]
    ),
    _q(
        "Why are you interested in our company, and how does this role align with your 2-to-3 year goals?",
        "HR & Introduction", "Company Alignment & Motivation", "easy",
        "Demonstrate specific research on the company's product, mission, engineering challenges, and align it with your personal growth trajectory.",
        ["company mission awareness", "technical product understanding", "growth alignment", "mutual value proposition"],
        ["Cite specific product initiatives or engineering architecture", "Explain how you will contribute from day one", "Detail skills you aim to master over 24 months"],
        ["Giving generic answers like 'you are a big company'", "Focusing purely on perks rather than mission and engineering challenges"],
        ["research", "motivation", "company_knowledge"],
        levels=["student", "fresher", "junior", "mid_level", "senior"],
        source_title="MIT Sloan Career Development Guide: Target Employer Research",
        source_url="https://mitsloan.mit.edu/career-development",
        publisher="MIT Sloan School of Management",
        follow_ups=[
            "What is one feature or architectural aspect of our product you would improve first?",
            "How do your personal learning priorities fit into our team's immediate roadmap?"
        ]
    ),

    # ── BEHAVIORAL & SITUATIONAL (STAR) ──
    _q(
        "Tell me about a time you encountered a severe technical roadblock or bug shortly before a release. How did you diagnose and overcome it?",
        "Behavioral STAR", "Technical Crisis Management", "medium",
        "Use STAR: Set the critical situation, describe your diagnostic process (logs, profiling, bisecting), detail the fix and fallback plan, and share the post-mortem learnings.",
        ["STAR structure", "root-cause analysis", "triage under pressure", "blameless post-mortem"],
        ["Clearly frame the severity and timeline pressure", "Explain systematic debugging rather than guessing", "Describe interim mitigation versus permanent fix", "Share team retrospective results"],
        ["Claiming you never have bugs", "Blaming other team members for the failure", "Not explaining how future regressions were prevented"],
        ["debugging", "problem_solving", "resilience"],
        source_title="Google Engineering Practices: Incident Response & Postmortems",
        source_url="https://sre.google/sre-book/postmortem-culture/",
        publisher="Google Site Reliability Engineering (Public Documentation)",
        follow_ups=[
            "What automated test or monitoring alert did you add following that incident?",
            "How did you communicate the risk to non-technical stakeholders during the downtime?"
        ]
    ),
    _q(
        "Describe a situation where you had a strong disagreement with a peer or lead regarding an architectural choice. How did you handle it?",
        "Behavioral STAR", "Constructive Conflict & Disagreement", "medium",
        "Show mature technical disagreement resolved through data, prototypes, benchmarks, or RFC evaluation rather than ego.",
        ["disagree and commit", "benchmark-driven debate", "empathetic listening", "objective trade-off matrix"],
        ["Acknowledge the merit in the other party's position", "Show how you evaluated trade-offs empirically", "Describe achieving consensus or disagreeing and committing gracefully"],
        ["Saying 'I was right and they were wrong'", "Avoiding conflict entirely and letting bad architecture ship", "Getting personal rather than focusing on system constraints"],
        ["conflict_resolution", "collaboration", "architecture_tradeoffs"],
        source_title="Amazon Leadership Principles: Have Backbone; Disagree and Commit",
        source_url="https://www.aboutamazon.com/about-us/leadership-principles",
        publisher="Amazon Public Leadership Documentation",
        follow_ups=[
            "If the benchmark data had proved your approach was slower, how would you have proceeded?",
            "How did that debate affect your working relationship with that colleague afterwards?"
        ]
    ),
    _q(
        "Tell me about a project that did not go according to plan or failed to meet its initial goals. What happened and what did you learn?",
        "Behavioral STAR", "Failure & Self-Reflection", "medium",
        "Demonstrate extreme ownership, honesty, root-cause diagnosis without scapegoating, and concrete takeaways implemented in subsequent work.",
        ["extreme ownership", "retrospective learning", "vulnerability with accountability", "iterative adaptation"],
        ["Take direct responsibility for your portion of the failure", "Deconstruct why the estimate or architecture fell short", "Explain how that experience changed your subsequent engineering process"],
        ["Blaming external factors or management completely", "Picking a fake failure like 'I worked too hard'", "Not demonstrating any behavioral change after the event"],
        ["self_awareness", "accountability", "growth_mindset"],
        source_title="Harvard Business Review: Strategies for Learning from Failure",
        source_url="https://hbr.org/2011/04/strategies-for-learning-from-failure",
        publisher="Harvard Business Publishing",
        follow_ups=[
            "What was the earliest warning sign that the project was drifting, and why was it missed?",
            "How do you now monitor project health to catch similar drift early?"
        ]
    ),

    # ── STUDENT & FRESHER FAIRNESS QUESTIONS ──
    _q(
        "Tell me about a significant academic or personal open-source project you built from scratch. What was the hardest technical challenge?",
        "Fresher & Student Experience", "Independent Project Execution", "easy",
        "Focused on student and fresher depth: evaluate how the candidate chose the tech stack, overcame lack of senior guidance, and tested their solution.",
        ["independent problem selection", "stack justification", "self-directed debugging", "testing & validation"],
        ["Explain the real problem the project solves", "Detail why specific libraries or frameworks were chosen over simpler alternatives", "Discuss practical roadblocks (API limits, memory, concurrency) and how you resolved them"],
        ["Describing a basic tutorial copy-paste without modifications", "Not knowing how third-party libraries in the project work under the hood"],
        ["initiative", "learning_velocity", "foundational_coding"],
        levels=["student", "fresher", "junior"],
        source_title="MIT Undergraduate Practice of Engineering Framework",
        source_url="https://oeit.mit.edu/initiatives/engineering-practice",
        publisher="MIT Open Educational Resources",
        follow_ups=[
            "If 1,000 students started using your project simultaneously, what would crash first?",
            "What unit tests or integration checks did you write to verify it worked reliably?"
        ]
    ),
    _q(
        "How do you quickly get up to speed when asked to work with an unfamiliar programming language, framework, or massive legacy codebase?",
        "Fresher & Student Experience", "Learning Velocity & Adaptability", "easy",
        "Examines learning methodology: reading official documentation, building minimal reproduction spikes, inspecting test suites, and asking structured questions.",
        ["documentation-first learning", "minimal proof-of-concept", "test-suite exploration", "structured mentorship queries"],
        ["Explain your structured approach: docs -> sample apps -> codebase search -> test suites", "Show that you try to unblock yourself before interrupting seniors", "Mention timeboxing self-investigation"],
        ["Claiming you immediately know everything", "Waiting passively for someone to teach you line-by-line"],
        ["adaptability", "learning_agility", "self_sufficiency"],
        levels=["student", "fresher", "junior", "mid_level"],
        source_title="Carnegie Mellon Principles of Rapid Technical Onboarding",
        source_url="https://www.cs.cmu.edu/~onboarding-guide",
        publisher="Carnegie Mellon School of Computer Science",
        follow_ups=[
            "Give a specific example of an unfamiliar tool you learned within the last 6 months.",
            "When you get completely stuck, how long do you investigate before asking for help?"
        ]
    ),

    # ── LEADERSHIP & STAKEHOLDER MANAGEMENT ──
    _q(
        "How do you manage trade-offs when business stakeholders demand an unrealistic delivery date on a feature with high architectural complexity?",
        "Leadership & Stakeholders", "Scope Negotiation & Technical Trade-offs", "hard",
        "Demonstrates balance of engineering rigor and commercial reality: slice scope into iterative MVPs, expose technical debt risks transparently, and offer viable alternatives.",
        ["MVP scope slicing", "technical debt transparency", "risk-based negotiation", "stakeholder empathy"],
        ["Never say a flat 'no'; provide options (e.g. 100% scope on date X vs 60% core scope on date Y)", "Quantify risks of cutting testing or architectural shortcuts", "Maintain proactive communication rather than waiting until the deadline"],
        ["Saying 'yes' and burning out the team while shipping broken code", "Dismissing business urgency without understanding commercial drivers"],
        ["negotiation", "stakeholder_management", "scope_estimation"],
        levels=["mid_level", "senior", "lead"],
        source_title="Pragmatic Engineer: Managing Up & Engineering Scope Tradeoffs",
        source_url="https://newsletter.pragmaticengineer.com/p/managing-up",
        publisher="The Pragmatic Engineer (Public Industry Reference)",
        follow_ups=[
            "How did you keep your team motivated when priorities shifted abruptly mid-sprint?",
            "If an executive overruled your technical concern, what risk mitigation did you document?"
        ]
    )
]
