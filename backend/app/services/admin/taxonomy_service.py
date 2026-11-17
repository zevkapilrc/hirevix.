"""
Hirevix Universal Career Taxonomy Service
Provides dynamic, admin-manageable career taxonomy:
Domain -> Discipline -> Specialization -> Industry -> Role -> Skills
Allows administrators to add, edit, and deactivate taxonomy nodes without redeploying code.
"""

import os
import json
from typing import Dict, List, Any, Optional
from datetime import datetime


TAXONOMY_FILE_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "uploads", "taxonomy.json")


DEFAULT_DOMAINS = [
    {"id": "engineering", "name": "Engineering & Technology", "active": True},
    {"id": "science", "name": "Science & Analytics", "active": True},
    {"id": "commerce", "name": "Commerce & Finance", "active": True},
    {"id": "management", "name": "Management & Business", "active": True},
    {"id": "healthcare", "name": "Medicine, Nursing & Allied Healthcare", "active": True},
    {"id": "law", "name": "Law & Legal Studies", "active": True},
    {"id": "arts_humanities", "name": "Arts & Humanities", "active": True},
    {"id": "design_architecture", "name": "Design & Architecture", "active": True},
    {"id": "agriculture", "name": "Agriculture & Allied Sciences", "active": True},
    {"id": "media", "name": "Media & Communication", "active": True},
    {"id": "hospitality", "name": "Hospitality & Tourism", "active": True},
    {"id": "education", "name": "Education & Teaching", "active": True},
    {"id": "polytechnic_diploma", "name": "Diploma & Polytechnic", "active": True},
    {"id": "iti", "name": "ITI & Vocational Trades", "active": True},
    {"id": "research", "name": "Pure Research & Academia", "active": True},
]

# Engineering disciplines required in specification
ENGINEERING_DISCIPLINES = [
    {"id": "cse", "name": "Computer Science & Engineering (CSE)", "domain_id": "engineering", "active": True},
    {"id": "it", "name": "Information Technology (IT)", "domain_id": "engineering", "active": True},
    {"id": "ai_ds", "name": "Artificial Intelligence & Data Science (AI & DS)", "domain_id": "engineering", "active": True},
    {"id": "ai_ml", "name": "Artificial Intelligence & Machine Learning (AI & ML)", "domain_id": "engineering", "active": True},
    {"id": "cyber_security", "name": "Cyber Security", "domain_id": "engineering", "active": True},
    {"id": "software_eng", "name": "Software Engineering", "domain_id": "engineering", "active": True},
    {"id": "info_science", "name": "Information Science", "domain_id": "engineering", "active": True},
    {"id": "ece", "name": "Electronics & Communication Engineering (ECE)", "domain_id": "engineering", "active": True},
    {"id": "eie", "name": "Electronics & Instrumentation (EIE)", "domain_id": "engineering", "active": True},
    {"id": "electronics", "name": "Electronics Engineering", "domain_id": "engineering", "active": True},
    {"id": "vlsi", "name": "VLSI Design", "domain_id": "engineering", "active": True},
    {"id": "embedded_systems", "name": "Embedded Systems", "domain_id": "engineering", "active": True},
    {"id": "eee", "name": "Electrical & Electronics Engineering (EEE)", "domain_id": "engineering", "active": True},
    {"id": "power_eng", "name": "Power Engineering", "domain_id": "engineering", "active": True},
    {"id": "renewable_energy", "name": "Renewable Energy Engineering", "domain_id": "engineering", "active": True},
    {"id": "mechanical", "name": "Mechanical Engineering", "domain_id": "engineering", "active": True},
    {"id": "automobile", "name": "Automobile Engineering", "domain_id": "engineering", "active": True},
    {"id": "manufacturing", "name": "Manufacturing Engineering", "domain_id": "engineering", "active": True},
    {"id": "production", "name": "Production Engineering", "domain_id": "engineering", "active": True},
    {"id": "mechatronics", "name": "Mechatronics", "domain_id": "engineering", "active": True},
    {"id": "robotics", "name": "Robotics Engineering", "domain_id": "engineering", "active": True},
    {"id": "industrial_eng", "name": "Industrial Engineering", "domain_id": "engineering", "active": True},
    {"id": "aerospace", "name": "Aerospace Engineering", "domain_id": "engineering", "active": True},
    {"id": "marine", "name": "Marine Engineering", "domain_id": "engineering", "active": True},
    {"id": "civil", "name": "Civil Engineering", "domain_id": "engineering", "active": True},
    {"id": "structural", "name": "Structural Engineering", "domain_id": "engineering", "active": True},
    {"id": "construction", "name": "Construction Technology", "domain_id": "engineering", "active": True},
    {"id": "environmental", "name": "Environmental Engineering", "domain_id": "engineering", "active": True},
    {"id": "transportation", "name": "Transportation Engineering", "domain_id": "engineering", "active": True},
    {"id": "chemical", "name": "Chemical Engineering", "domain_id": "engineering", "active": True},
    {"id": "biotechnology", "name": "Biotechnology Engineering", "domain_id": "engineering", "active": True},
    {"id": "biomedical", "name": "Biomedical Engineering", "domain_id": "engineering", "active": True},
    {"id": "food_tech", "name": "Food Technology", "domain_id": "engineering", "active": True},
    {"id": "pharma_eng", "name": "Pharmaceutical Engineering", "domain_id": "engineering", "active": True},
]

# Sample mapping of roles and skills per discipline
SEED_TAXONOMY_TREE = {
    "domains": DEFAULT_DOMAINS,
    "disciplines": ENGINEERING_DISCIPLINES + [
        {"id": "data_science_pure", "name": "Data Science & Statistics", "domain_id": "science", "active": True},
        {"id": "accounting_finance", "name": "Accounting & Corporate Finance", "domain_id": "commerce", "active": True},
        {"id": "mba_general", "name": "Strategic Management & MBA", "domain_id": "management", "active": True},
        {"id": "nursing_clinical", "name": "Clinical Nursing", "domain_id": "healthcare", "active": True},
        {"id": "pharmacy_bpharm", "name": "Pharmacy (B.Pharm / M.Pharm)", "domain_id": "healthcare", "active": True},
        {"id": "corporate_law", "name": "Corporate & Commercial Law", "domain_id": "law", "active": True},
        {"id": "ui_ux_design", "name": "UI/UX & Product Design", "domain_id": "design_architecture", "active": True},
        {"id": "agronomy_allied", "name": "Agronomy & Smart Farming", "domain_id": "agriculture", "active": True},
    ],
    "specializations": [
        {"id": "spec_cloud_devops", "discipline_id": "cse", "name": "Cloud Native & DevOps", "active": True},
        {"id": "spec_fullstack", "discipline_id": "cse", "name": "Full Stack Web Engineering", "active": True},
        {"id": "spec_genai", "discipline_id": "ai_ds", "name": "Generative AI & LLM Systems", "active": True},
        {"id": "spec_vlsi_frontend", "discipline_id": "vlsi", "name": "RTL Design & Verification", "active": True},
        {"id": "spec_embedded_iot", "discipline_id": "embedded_systems", "name": "RTOS & IoT Firmware", "active": True},
        {"id": "spec_ev_powertrain", "discipline_id": "automobile", "name": "EV Battery & Powertrain", "active": True},
        {"id": "spec_robotics_ros", "discipline_id": "robotics", "name": "ROS & Autonomous Navigation", "active": True},
        {"id": "spec_bim_structural", "discipline_id": "civil", "name": "BIM & Structural Modeling", "active": True},
    ],
    "roles": [
        {"id": "role_swe", "discipline_id": "cse", "name": "Software Engineer", "market_demand": "Very High", "active": True},
        {"id": "role_ai_eng", "discipline_id": "ai_ds", "name": "AI / ML Engineer", "market_demand": "High", "active": True},
        {"id": "role_data_analyst", "discipline_id": "ai_ds", "name": "Data Analyst", "market_demand": "High", "active": True},
        {"id": "role_embedded_eng", "discipline_id": "embedded_systems", "name": "Embedded Systems Engineer", "market_demand": "High", "active": True},
        {"id": "role_vlsi_eng", "discipline_id": "vlsi", "name": "VLSI Design Engineer", "market_demand": "High", "active": True},
        {"id": "role_mech_designer", "discipline_id": "mechanical", "name": "Mechanical Design Engineer", "market_demand": "Moderate", "active": True},
        {"id": "role_structural_eng", "discipline_id": "civil", "name": "Structural Design Engineer", "market_demand": "Moderate", "active": True},
    ],
    "skills": [
        {"id": "sk_python", "name": "Python", "category": "Programming", "domain": "technology", "active": True},
        {"id": "sk_sql", "name": "SQL", "category": "Data", "domain": "technology", "active": True},
        {"id": "sk_fastapi", "name": "FastAPI", "category": "Framework", "domain": "technology", "active": True},
        {"id": "sk_docker", "name": "Docker", "category": "DevOps", "domain": "technology", "active": True},
        {"id": "sk_autocad", "name": "AutoCAD", "category": "Design", "domain": "engineering_core", "active": True},
        {"id": "sk_solidworks", "name": "SolidWorks", "category": "CAD/CAM", "domain": "engineering_core", "active": True},
        {"id": "sk_verilog", "name": "Verilog HDL", "category": "Hardware", "domain": "engineering_core", "active": True},
        {"id": "sk_matlab", "name": "MATLAB & Simulink", "category": "Simulation", "domain": "engineering_core", "active": True},
        {"id": "sk_revit", "name": "Autodesk Revit / BIM", "category": "BIM", "domain": "engineering_core", "active": True},
    ]
}


class TaxonomyService:
    """Manages dynamic taxonomy with administrative override persistence."""

    def __init__(self):
        self.data: Dict[str, List[Dict[str, Any]]] = self._load_data()

    def _load_data(self) -> Dict[str, List[Dict[str, Any]]]:
        if os.path.exists(TAXONOMY_FILE_PATH):
            try:
                with open(TAXONOMY_FILE_PATH, "r", encoding="utf-8") as f:
                    return json.load(f)
            except Exception as e:
                print(f"[TaxonomyService] Warning: Failed to read {TAXONOMY_FILE_PATH}: {e}")
        # Save default seed
        self._save_data(SEED_TAXONOMY_TREE)
        return json.loads(json.dumps(SEED_TAXONOMY_TREE))

    def _save_data(self, data: Dict[str, Any]) -> None:
        try:
            os.makedirs(os.path.dirname(TAXONOMY_FILE_PATH), exist_ok=True)
            with open(TAXONOMY_FILE_PATH, "w", encoding="utf-8") as f:
                json.dump(data, f, indent=2)
        except Exception as e:
            print(f"[TaxonomyService] Warning: Failed to save taxonomy to disk: {e}")

    def get_full_taxonomy(self, active_only: bool = False) -> Dict[str, List[Dict[str, Any]]]:
        """Returns all domains, disciplines, specializations, roles, and skills."""
        if not active_only:
            return self.data
        return {
            category: [item for item in items if item.get("active", True)]
            for category, items in self.data.items()
        }

    def get_disciplines_by_domain(self, domain_id: str, active_only: bool = True) -> List[Dict[str, Any]]:
        disciplines = self.data.get("disciplines", [])
        return [
            d for d in disciplines
            if d.get("domain_id") == domain_id and (not active_only or d.get("active", True))
        ]

    def add_item(self, category: str, item_data: Dict[str, Any]) -> Dict[str, Any]:
        """Add a domain, discipline, specialization, role, or skill."""
        if category not in self.data:
            self.data[category] = []
        
        if not item_data.get("id"):
            item_data["id"] = f"{category}_{len(self.data[category]) + 1}_{int(datetime.utcnow().timestamp())}"
        
        item_data.setdefault("active", True)
        item_data["created_at"] = datetime.utcnow().isoformat()
        self.data[category].append(item_data)
        self._save_data(self.data)
        return item_data

    def update_item(self, category: str, item_id: str, updates: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update properties of an existing taxonomy node."""
        if category not in self.data:
            return None
        for item in self.data[category]:
            if item.get("id") == item_id:
                item.update(updates)
                item["updated_at"] = datetime.utcnow().isoformat()
                self._save_data(self.data)
                return item
        return None

    def toggle_status(self, category: str, item_id: str, active: bool) -> bool:
        """Activate or deactivate a taxonomy node without deleting history."""
        if category not in self.data:
            return False
        for item in self.data[category]:
            if item.get("id") == item_id:
                item["active"] = active
                item["updated_at"] = datetime.utcnow().isoformat()
                self._save_data(self.data)
                return True
        return False


taxonomy_service = TaxonomyService()
