"""
Unit & Integration Test Suite for Hirevix Career DNA and Intelligence Graph.
Validates:
1. 10-facet Career DNA synthesis
2. Continuous event mutation (project_completed, interview_practiced, skill_completed, target_role_changed)
3. Domain adaptation (ECE -> Embedded Systems)
4. Seamless career transition (ECE -> Software Engineering) without wiping context
5. Hirevix Intelligence Graph structure (User Profile -> Entities -> Engine -> Modules -> Next Best Action)
"""

from app.services.ai.career_dna_engine import career_dna_engine


def test_synthesize_10_facet_career_dna():
    raw_profile = {
        "candidate": {"name": "Kapil Varma", "targetRole": "AI Engineer"},
        "education": {
            "degree": "B.Tech",
            "specialization": "Artificial Intelligence & Data Science",
            "institution": "IIT Madras",
            "graduationYear": "2026",
        },
        "domain": {
            "stream": "ai_ds",
            "primaryDomain": "Artificial Intelligence & Data Science",
        },
        "skills": {
            "technical": ["Python", "PyTorch", "FastAPI", "SQL", "Scikit-Learn", "Deep Learning"],
        },
        "projects": [
            {"title": "Career Intelligence OS", "description": "FastAPI + PyTorch NLP model"},
            {"title": "Sentiment Pipeline", "description": "Distributed data pipeline with Docker"},
        ],
        "profileConfirmation": {
            "academicDomain": "Artificial Intelligence & Data Science",
            "careerIntent": "AI Engineer",
            "profileConfidence": 94,
            "possibleCareerDirections": ["AI Engineer", "ML Engineer", "Data Scientist", "Data Analyst"],
        },
        "multiDimensionalScores": {
            "overallHealth": 78,
            "atsCompatibility": 84,
            "contentQuality": 76,
            "projectStrength": 81,
            "domainRelevance": 89,
            "recruiterReadability": 88,
        },
    }

    dna = career_dna_engine.synthesize_career_dna(raw_profile)

    # Validate 10 facets
    assert "academicIdentity" in dna
    assert dna["academicIdentity"]["stream"] == "ai_ds"
    assert dna["academicIdentity"]["specialization"] == "Artificial Intelligence & Data Science"

    assert "professionalIdentity" in dna
    assert dna["professionalIdentity"]["name"] == "Kapil Varma"

    assert "skillIdentity" in dna
    assert "Python" in dna["skillIdentity"]["strong"]

    assert "projectIdentity" in dna
    assert dna["projectIdentity"]["totalProjects"] == 2

    assert "careerIntent" in dna
    assert dna["careerIntent"]["intentRole"] == "AI Engineer"

    assert "careerReadiness" in dna
    assert dna["careerReadiness"]["compositeScore"] == 78

    assert "targetRoles" in dna
    assert len(dna["targetRoles"]) >= 3
    assert dna["targetRoles"][0]["role"] == "AI Engineer"

    assert "skillGaps" in dna
    assert len(dna["skillGaps"]["roadmapOrder"]) >= 3

    assert "careerTrajectory" in dna
    assert "AI Engineer" in dna["careerTrajectory"]["jobReadyTarget"]

    assert "evidenceConfidence" in dna
    assert dna["evidenceConfidence"]["confidencePct"] == 94
    assert dna["evidenceConfidence"]["zeroHallucinationGuaranteed"] is True

    assert "nextBestAction" in dna
    assert "ctaText" in dna["nextBestAction"]
    print("[PASS] 10-facet Career DNA synthesis verified successfully.")


def test_event_driven_mutations():
    base_profile = {
        "candidate": {"name": "Alex Vance", "targetRole": "Embedded Engineer"},
        "education": {"degree": "B.Tech", "specialization": "Electronics & Communication Engineering"},
        "domain": {"stream": "ece", "primaryDomain": "Electronics & Communication Engineering"},
        "skills": {"technical": ["C", "C++", "Microcontrollers", "RTOS", "UART", "SPI"]},
        "multiDimensionalScores": {"overallHealth": 75, "projectStrength": 78},
    }

    dna = career_dna_engine.synthesize_career_dna(base_profile)
    initial_score = dna["careerReadiness"]["compositeScore"]

    # Event 1: project_completed
    dna = career_dna_engine.mutate_career_dna(
        current_dna=dna,
        event_type="project_completed",
        payload={"title": "CAN Bus Telemetry Unit", "techStack": ["C", "FreeRTOS", "STM32"]},
    )
    assert dna["careerReadiness"]["compositeScore"] > initial_score
    assert dna["projectIdentity"]["totalProjects"] >= 3

    # Event 2: interview_practiced
    score_after_proj = dna["careerReadiness"]["compositeScore"]
    dna = career_dna_engine.mutate_career_dna(
        current_dna=dna,
        event_type="interview_practiced",
        payload={"category": "Embedded Systems Mock", "score": 88},
    )
    assert dna["careerReadiness"]["compositeScore"] >= score_after_proj

    # Event 3: skill_completed
    dna = career_dna_engine.mutate_career_dna(
        current_dna=dna,
        event_type="skill_completed",
        payload={"skill": "FreeRTOS"},
    )
    assert "FreeRTOS" in dna["skillIdentity"]["strong"]
    assert len(dna["eventHistory"]) >= 4
    print("[PASS] Continuous event-driven mutations verified successfully.")


def test_ece_to_software_engineering_transition():
    # ECE student targeting embedded systems
    base_profile = {
        "candidate": {"name": "Dev Sharma", "targetRole": "Embedded Systems Engineer"},
        "education": {"degree": "B.Tech", "specialization": "Electronics & Communication Engineering"},
        "domain": {"stream": "ece", "primaryDomain": "Electronics & Communication Engineering"},
        "skills": {"technical": ["C", "Embedded Systems", "Verilog", "MATLAB", "Microcontrollers"]},
        "multiDimensionalScores": {"overallHealth": 80},
    }

    dna = career_dna_engine.synthesize_career_dna(base_profile)
    assert dna["careerIntent"]["intentRole"] == "Embedded Systems Engineer"
    assert dna["careerIntent"]["isTransition"] is False

    # Later: student switches intent to "Software Engineer"
    # Hirevix must NOT reset them. It creates an ECE -> Software Engineering transition
    transition_dna = career_dna_engine.mutate_career_dna(
        current_dna=dna,
        event_type="target_role_changed",
        payload={"targetRole": "Software Engineer"},
    )

    intent = transition_dna["careerIntent"]
    assert intent["intentRole"] == "Software Engineer"
    assert intent["isTransition"] is True
    assert intent["transitionFrom"] == "Electronics & Communication Engineering"
    assert len(intent["transferableStrengths"]) > 0
    assert any("low-level" in s.lower() or "logic" in s.lower() for s in intent["transferableStrengths"])
    assert "bridgeSkills" in intent
    assert any("dsa" in b.lower() or "api" in b.lower() for b in intent["bridgeSkills"])
    print("[PASS] ECE -> Software Engineering transition preservation verified successfully.")


def test_intelligence_graph_generation():
    base_profile = {
        "candidate": {"name": "Pooja Reddy", "targetRole": "AI Engineer"},
        "domain": {"stream": "ai_ds", "primaryDomain": "AI & Data Science"},
        "skills": {"technical": ["Python", "SQL", "ML", "FastAPI"]},
        "multiDimensionalScores": {"overallHealth": 82},
    }
    dna = career_dna_engine.synthesize_career_dna(base_profile)
    graph = career_dna_engine.generate_intelligence_graph(dna)

    assert "nodes" in graph
    assert "edges" in graph
    node_ids = {n["id"] for n in graph["nodes"]}

    # Verify all components of user's architectural diagram
    assert "user_profile" in node_ids
    assert "entity_education" in node_ids
    assert "entity_skills" in node_ids
    assert "entity_projects" in node_ids
    assert "entity_experience" in node_ids
    assert "entity_goals" in node_ids
    assert "intelligence_engine" in node_ids
    assert "module_resume_forge" in node_ids
    assert "module_career_path" in node_ids
    assert "module_jobs" in node_ids
    assert "module_interview" in node_ids
    assert "module_career_radar" in node_ids
    assert "next_best_action" in node_ids

    # Verify edges connect all entities to engine, engine to modules, modules to action
    assert len(graph["edges"]) == 20
    assert graph["activeTargetRole"] == "AI Engineer"
    assert graph["careerReadiness"] == 82
    print("[PASS] Hirevix Intelligence Graph nodes & edges verified successfully.")


if __name__ == "__main__":
    test_synthesize_10_facet_career_dna()
    test_event_driven_mutations()
    test_ece_to_software_engineering_transition()
    test_intelligence_graph_generation()
    print("\nAll 4/4 Career DNA & Intelligence Graph tests passed flawlessly!")
