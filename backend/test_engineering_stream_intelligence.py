"""
Hirevix Engineering Stream Intelligence & Career Intent Test Suite
Verifies:
1. Granular Engineering Stream Detection across branches (CSE, Mechanical, ECE, AI&DS, Civil, etc.)
2. Academic Domain vs. Career Intent Dual Classification
3. Career Switch Detection (e.g. Mechanical -> Data Analyst) with Transferable Strengths, Bridge Skills & 90-Day Roadmap
4. Branch-Specific Engineering Project Architectural Depth Audits
5. 4-Level Skill Intelligence & 'What Should I Learn Next?' Progressive Roadmap
6. 9-Dimensional Multi-Vector Resume Scoring Model
7. Extensible Stream Registry runtime addition
"""

import unittest
from app.services.ai.candidate_intelligence_engine import (
    candidate_intelligence_engine,
    register_engineering_stream,
    ENGINEERING_STREAMS
)


class TestEngineeringStreamIntelligence(unittest.TestCase):

    def test_cse_student_intelligence(self):
        """CSE student with web and systems projects."""
        input_data = {
            "education": [{"degree": "B.Tech", "field": "Computer Science & Engineering", "institution": "NIT Trichy"}],
            "skills": {"tech": ["Java", "Spring Boot", "Data Structures", "SQL", "Docker", "Git", "REST APIs"]},
            "projects": [
                {
                    "title": "E-Commerce Microservices Platform",
                    "description": "Engineered a distributed e-commerce backend in Java Spring Boot with PostgreSQL database, JWT authentication, and REST APIs. Containerized services using Docker."
                }
            ],
            "experience": [],
            "scores": {"ats": 88, "overall": 86}
        }
        intel = candidate_intelligence_engine.build_candidate_profile(input_data)
        
        self.assertEqual(intel["domain"]["stream"], "cse")
        self.assertIn("Computer Science", intel["domain"]["primaryDomain"])
        self.assertFalse(intel["careerTransition"]["isTransition"])
        
        # Verify Engineering Project Checks
        proj_intel = intel["engineeringProjectIntelligence"]
        self.assertTrue(len(proj_intel) > 0)
        self.assertIn("Backend", proj_intel[0]["expectedChecks"])
        self.assertIn("Database", proj_intel[0]["expectedChecks"])
        
        # Verify 4-level skill intelligence
        skills_intel = intel["skillIntelligence"]
        self.assertTrue(len(skills_intel) > 0)
        java_skill = next((s for s in skills_intel if s["name"].lower() == "java"), None)
        self.assertIsNotNone(java_skill)
        self.assertEqual(java_skill["careerRelevance"], "High")

    def test_mechanical_student_core_intent(self):
        """Mechanical student targeting core manufacturing & design."""
        input_data = {
            "education": [{"degree": "B.E.", "field": "Mechanical Engineering", "institution": "PSG College of Tech"}],
            "skills": {"core": ["AutoCAD", "SolidWorks", "ANSYS", "GD&T", "CNC Machining", "Thermodynamics"]},
            "projects": [
                {
                    "title": "Automated Robotic Arm Actuation",
                    "description": "Designed 4-axis robotic arm in SolidWorks, performed FEA stress simulation in ANSYS, and verified mechanical kinematics with DFM tolerance compliance."
                }
            ],
            "experience": [],
            "scores": {"ats": 82, "overall": 80}
        }
        intel = candidate_intelligence_engine.build_candidate_profile(input_data)
        
        self.assertEqual(intel["domain"]["stream"], "mech")
        self.assertIn("Mechanical", intel["domain"]["primaryDomain"])
        self.assertFalse(intel["careerTransition"]["isTransition"])
        
        # Project checks for mechanical
        proj_intel = intel["engineeringProjectIntelligence"]
        self.assertTrue(len(proj_intel) > 0)
        self.assertIn("Actuation & Kinematics", proj_intel[0]["expectedChecks"])
        
        # Roadmap for mechanical
        roadmap = intel["whatShouldILearnNext"]
        self.assertEqual(roadmap["targetRole"], "Mechanical Design Engineer")
        self.assertIn("SolidWorks", str(roadmap["stages"]))

    def test_career_switch_mechanical_to_data_analyst(self):
        """CRITICAL: Mechanical student pivoting to Data Analytics."""
        input_data = {
            "education": [{"degree": "B.E.", "field": "Mechanical Engineering", "institution": "Anna University"}],
            "skills": {"skills": ["Python", "SQL", "Pandas", "Power BI", "Tableau", "Statistical Modeling"]},
            "projects": [
                {
                    "title": "Customer Churn Prediction & Analytics",
                    "description": "Built interactive Power BI dashboard and analyzed customer retention data in Python Pandas with logistic regression models."
                }
            ],
            "experience": [],
            "scores": {"ats": 85, "overall": 83}
        }
        intel = candidate_intelligence_engine.build_candidate_profile(input_data)
        
        # Verify Academic Domain != Career Intent
        self.assertEqual(intel["domain"]["stream"], "mech")
        self.assertIn("Artificial Intelligence & Data Science", intel["domain"]["careerIntent"])
        
        # Verify Career Transition is detected
        trans = intel["careerTransition"]
        self.assertTrue(trans["isTransition"])
        self.assertIn("Mechanical", trans["academicDomain"])
        self.assertIn("Data", trans["careerIntent"])
        self.assertTrue(len(trans["transferableStrengths"]) >= 2)
        self.assertTrue(len(trans["bridgeSkills"]) >= 2)
        self.assertTrue(trans["readinessScore"] >= 50)
        self.assertIsNotNone(trans["roadmap90Day"])
        self.assertEqual(len(trans["roadmap90Day"]), 3)

    def test_ece_student_embedded_iot(self):
        """ECE student with embedded & IoT projects."""
        input_data = {
            "education": [{"degree": "B.Tech", "field": "Electronics & Communication Engineering", "institution": "Vellore Institute of Technology"}],
            "skills": {"tech": ["Embedded C", "STM32", "FreeRTOS", "UART", "SPI", "KiCad", "IoT", "Arduino"]},
            "projects": [
                {
                    "title": "Smart Home IoT Sensor Node",
                    "description": "Programmed STM32 microcontroller in Embedded C using FreeRTOS for environmental sensor telemetry over SPI and MQTT."
                }
            ],
            "experience": [],
            "scores": {"ats": 86, "overall": 84}
        }
        intel = candidate_intelligence_engine.build_candidate_profile(input_data)
        
        self.assertEqual(intel["domain"]["stream"], "ece")
        self.assertIn("Electronics", intel["domain"]["primaryDomain"])
        
        # ECE project checks
        proj_intel = intel["engineeringProjectIntelligence"]
        self.assertIn("Microcontroller Selection", proj_intel[0]["expectedChecks"])
        self.assertIn("Communication Protocol", proj_intel[0]["expectedChecks"])

    def test_ai_ds_student_intelligence(self):
        """AI & DS student with GenAI & ML projects."""
        input_data = {
            "education": [{"degree": "B.Tech", "field": "Artificial Intelligence & Data Science", "institution": "SRM University"}],
            "skills": {"tech": ["Python", "PyTorch", "FastAPI", "Docker", "NLP", "Gemini API", "Scikit-learn"]},
            "projects": [
                {
                    "title": "AI Career Assistant Chatbot",
                    "description": "Developed a Python-based career guidance assistant with Gemini API, implementing context-aware responses and vector embeddings."
                }
            ],
            "experience": [],
            "scores": {"ats": 90, "overall": 88}
        }
        intel = candidate_intelligence_engine.build_candidate_profile(input_data)
        
        self.assertEqual(intel["domain"]["stream"], "ai_ds")
        self.assertIn("Data Science", intel["domain"]["primaryDomain"])
        
        # Project checks for AI & DS
        proj_intel = intel["engineeringProjectIntelligence"]
        self.assertIn("Model Architecture", proj_intel[0]["expectedChecks"])
        self.assertIn("Evaluation Metrics", proj_intel[0]["expectedChecks"])
        
        # Verify truth question exists
        self.assertIn("Did you actually implement deployment", proj_intel[0]["howToStrengthen"]["truthVerificationQuestion"])

    def test_extensible_engineering_stream_registry(self):
        """Verifies runtime registration of new engineering stream by admin."""
        custom_stream = {
            "id": "quantum_eng",
            "name": "Quantum Information & Computing Engineering",
            "acronyms": ["quantum engineering", "b.tech quantum"],
            "keywords": ["qiskit", "quantum computing", "qubits", "quantum algorithms", "quantum circuits"],
            "project_checks": ["Qubit Mapping", "Quantum Circuit Synthesis", "Noise Mitigation", "Error Correction"],
            "default_roles": ["Quantum Software Engineer", "Quantum Systems Associate"],
            "skill_progression": {"qiskit": "Linear Algebra → Qiskit → Quantum Algorithms → VQE/QAOA"}
        }
        
        registered = register_engineering_stream("quantum_eng", custom_stream)
        self.assertTrue(registered)
        self.assertIn("quantum_eng", ENGINEERING_STREAMS)
        
        input_data = {
            "education": [{"degree": "B.Tech", "field": "Quantum Engineering", "institution": "IIT Madras"}],
            "skills": {"skills": ["Qiskit", "Python", "Quantum Circuits", "Linear Algebra"]},
            "projects": [{"title": "Quantum Shor Algorithm Simulation", "description": "Simulated Shor algorithm using Qiskit on IBM Quantum hardware."}],
            "experience": [],
            "scores": {"ats": 85, "overall": 85}
        }
        intel = candidate_intelligence_engine.build_candidate_profile(input_data)
        self.assertEqual(intel["domain"]["stream"], "quantum_eng")
        self.assertIn("Quantum", intel["domain"]["primaryDomain"])

    def test_multi_dimensional_scoring_vector(self):
        """Verifies 9-dimensional scoring vector is populated accurately."""
        input_data = {
            "education": [{"degree": "B.Tech", "field": "Civil Engineering", "institution": "CET"}],
            "skills": {"core": ["AutoCAD", "STAAD.Pro", "Revit", "BIM", "Surveying"]},
            "projects": [{"title": "Commercial Complex Structural Design", "description": "Modeled 8-story framed structure in STAAD.Pro with IS code seismic validation."}],
            "experience": [],
            "scores": {"ats": 83, "overall": 81}
        }
        intel = candidate_intelligence_engine.build_candidate_profile(input_data)
        
        scores = intel["multiDimensionalScores"]
        self.assertIn("atsCompatibility", scores)
        self.assertIn("contentQuality", scores)
        self.assertIn("technicalSkills", scores)
        self.assertIn("projectStrength", scores)
        self.assertIn("experienceEvidence", scores)
        self.assertIn("impactQuantification", scores)
        self.assertIn("domainRelevance", scores)
        self.assertIn("careerAlignment", scores)
        self.assertIn("recruiterReadability", scores)
        self.assertIn("biggestOpportunity", scores)
        self.assertIn("recommendedAction", scores)


if __name__ == "__main__":
    unittest.main()
