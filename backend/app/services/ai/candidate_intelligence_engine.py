"""
Candidate Intelligence & Engineering Stream Intelligence Engine V7.0
Extracts a normalized, evidence-grounded CandidateIntelligence profile from any resume
across ALL disciplines with deep specialization for Engineering Streams (CSE, IT, AI&DS,
AI&ML, ECE, EEE, EIE, Mech, Civil, Chem, Biotech, Biomed, Aero, Auto, Robotics, Mechatronics, Marine).

Features:
1. Dynamic, Extensible Engineering Streams Registry (Admin expandable).
2. Dual Academic Domain vs. Career Intent Classification (Career Switch Detection).
3. 9-Dimensional Multi-Vector Resume Scoring Model.
4. Branch-Specific Engineering Project Architectural Depth Audits.
5. 4-Level Skill Intelligence with Evidence Grounding.
6. 'What Should I Learn Next?' 5-Stage Progressive Roadmap.
7. Connected Hub: Career Path, Jobs, Interview Blueprint, Career Radar, Resume Builder.
"""

import re
from typing import Dict, List, Any, Optional, Tuple


# ── EXTENSIBLE ENGINEERING STREAMS REGISTRY ──────────────────────────
ENGINEERING_STREAMS: Dict[str, Dict[str, Any]] = {
    "cse": {
        "id": "cse",
        "name": "Computer Science & Engineering",
        "acronyms": ["cse", "cs", "computer science", "computer engineering"],
        "keywords": [
            "computer science", "dsa", "data structures", "algorithms", "software development",
            "dbms", "database", "operating systems", "os", "computer networks", "cn", "git",
            "api", "apis", "rest", "system design", "oop", "object oriented", "compiler",
            "java", "c++", "javascript", "typescript", "c#", "golang", "backend", "frontend",
            "spring boot", "react", "node.js"
        ],
        "project_checks": ["Frontend", "Backend", "Database", "Authentication", "APIs", "Deployment", "Git", "Testing", "Scalability", "Architecture"],
        "default_roles": ["Software Development Engineer", "Backend Engineer", "Full Stack Developer", "Systems Engineer", "Cloud Architect"],
        "skill_progression": {
            "python": "Python → SQL → Data Structures → FastAPI → Docker → System Design",
            "java": "Java → Spring Boot → Microservices → Hibernate → Docker → Kubernetes",
            "javascript": "JavaScript → TypeScript → React/Next.js → Node.js → PostgreSQL → AWS"
        }
    },
    "it": {
        "id": "it",
        "name": "Information Technology",
        "acronyms": ["it", "information technology", "b.tech it", "b.sc it"],
        "keywords": [
            "information technology", "cloud computing", "web technologies", "enterprise it", "networking",
            "databases", "sql", "linux", "system administration", "cybersecurity", "information systems", "devops"
        ],
        "project_checks": ["Web Architecture", "Database Modeling", "Cloud Infrastructure", "Security Protocols", "API Integration", "Deployment", "Monitoring"],
        "default_roles": ["IT Systems Engineer", "Cloud Solutions Associate", "Full Stack Developer", "DevOps Engineer", "Database Administrator"],
        "skill_progression": {
            "cloud": "Linux → Networking → AWS/Azure Basics → Terraform → Docker → Kubernetes",
            "web": "HTML/CSS/JS → React → Node.js → PostgreSQL → Cloud Hosting"
        }
    },
    "ai_ds": {
        "id": "ai_ds",
        "name": "Artificial Intelligence & Data Science",
        "acronyms": ["ai & ds", "ai and ds", "aids", "data science", "ai ds"],
        "keywords": [
            "artificial intelligence", "data science", "machine learning", "deep learning", "statistics",
            "data analysis", "pandas", "numpy", "scikit-learn", "generative ai", "genai", "mlops",
            "nlp", "computer vision", "llm", "data visualization", "predictive modeling", "feature engineering",
            "gemini api", "fastapi", "pytorch", "tensorflow", "chatbot", "embeddings", "vector",
            "power bi", "tableau", "data analytics", "data analyst", "analytics", "statistical modeling"
        ],
        "project_checks": ["Dataset Selection & EDA", "Feature Engineering", "Model Architecture", "Training & Optimization", "Evaluation Metrics", "Inference Latency", "API / Deployment", "User Interface"],
        "default_roles": ["AI Engineer", "Machine Learning Engineer", "Data Scientist", "Data Analyst", "GenAI Engineer", "MLOps Engineer"],
        "skill_progression": {
            "python": "Python → SQL → Pandas/NumPy → Scikit-learn → PyTorch/TensorFlow → FastAPI → Docker → MLOps",
            "data_analysis": "Excel → SQL → Power BI/Tableau → Python/Pandas → Statistical Modeling → Business Intelligence"
        }
    },
    "ai_ml": {
        "id": "ai_ml",
        "name": "Artificial Intelligence & Machine Learning",
        "acronyms": ["ai & ml", "ai and ml", "aiml", "machine learning"],
        "keywords": [
            "machine learning", "deep learning", "neural networks", "nlp", "computer vision", "cv",
            "pytorch", "tensorflow", "transformer", "hugging face", "model fine-tuning", "model deployment",
            "onnx", "tensorrt", "rag", "langchain", "prompt engineering"
        ],
        "project_checks": ["Problem Formulation", "Dataset Validation", "Neural Architecture", "Hyperparameter Tuning", "Ablation Studies", "Deployment / Export (ONNX)", "Safety & Guardrails"],
        "default_roles": ["Machine Learning Engineer", "Deep Learning Specialist", "Computer Vision Engineer", "NLP Scientist", "AI Research Associate"],
        "skill_progression": {
            "ml": "Python → Math/Linear Algebra → Scikit-learn → PyTorch → Transformers → TensorRT/Triton → Model Serving"
        }
    },
    "ece": {
        "id": "ece",
        "name": "Electronics & Communication Engineering",
        "acronyms": ["ece", "electronics and communication", "electronics & communication"],
        "keywords": [
            "embedded", "embedded systems", "vlsi", "iot", "pcb", "communication systems", "matlab",
            "verilog", "vhdl", "microcontroller", "arduino", "stm32", "arm cortex", "fpga", "rtos",
            "signal processing", "wireless", "rf", "uart", "i2c", "spi"
        ],
        "project_checks": ["Microcontroller Selection", "Sensors & Actuators", "Communication Protocol", "Embedded Firmware (C/C++)", "IoT Architecture", "PCB Schematic", "Power Management", "Cloud Connectivity"],
        "default_roles": ["Embedded Systems Engineer", "IoT Solutions Engineer", "VLSI Design Associate", "Firmware Engineer", "Hardware Test Engineer"],
        "skill_progression": {
            "embedded": "Embedded C → STM32/ARM → FreeRTOS → UART/SPI/I2C Protocols → Embedded Linux → Hardware Debugging",
            "vlsi": "Digital Electronics → Verilog → ModelSim → FPGA Prototyping → Synthesis → Static Timing Analysis"
        }
    },
    "eee": {
        "id": "eee",
        "name": "Electrical & Electronics Engineering",
        "acronyms": ["eee", "electrical and electronics", "electrical engineering"],
        "keywords": [
            "power systems", "electrical machines", "plc", "scada", "automation", "matlab", "simulink",
            "ev", "electric vehicles", "power electronics", "inverters", "substation", "renewable energy",
            "solar", "motor drives", "smart grid", "switchgear"
        ],
        "project_checks": ["Electrical Schematic", "Power Sizing & Load Analysis", "Sensors & Relays", "PLC / Controller Logic", "Simulation (MATLAB/Simulink)", "Protection & Safety", "Efficiency / Energy Analysis"],
        "default_roles": ["Electrical Systems Engineer", "Power Systems Analyst", "Automation & PLC Engineer", "EV Powertrain Engineer", "Renewable Energy Specialist"],
        "skill_progression": {
            "power_systems": "Circuit Theory → MATLAB/Simulink → Power Electronics → Inverter Design → EV Battery Management",
            "automation": "Relay Logic → PLC Programming → SCADA Integration → Industrial Sensors → Variable Frequency Drives"
        }
    },
    "eie": {
        "id": "eie",
        "name": "Electronics & Instrumentation Engineering",
        "acronyms": ["eie", "instrumentation engineering", "electronics and instrumentation"],
        "keywords": [
            "instrumentation", "sensors", "transducers", "control systems", "industrial automation",
            "plc", "scada", "dcs", "labview", "process control", "pid controllers", "pneumatics"
        ],
        "project_checks": ["Sensor Calibration", "Signal Conditioning", "Controller Tuning (PID)", "PLC / DCS Logic", "HMI / SCADA Dashboard", "Safety Interlocks", "Field Testing"],
        "default_roles": ["Instrumentation Engineer", "Control Systems Engineer", "Process Automation Specialist", "Calibration Engineer", "SCADA Systems Associate"],
        "skill_progression": {
            "instrumentation": "Industrial Transducers → Signal Conditioning → LabVIEW → PLC/SCADA → Distributed Control Systems (DCS)"
        }
    },
    "mech": {
        "id": "mech",
        "name": "Mechanical Engineering",
        "acronyms": ["mechanical", "mech", "mechanical engineering", "b.e mechanical"],
        "keywords": [
            "cad", "cam", "manufacturing", "gd&t", "cnc", "fea", "finite element", "solidworks", "catia",
            "ansys", "autocad", "thermodynamics", "fluid mechanics", "heat transfer", "materials science",
            "robotics", "production", "hvac", "machining", "hydraulics"
        ],
        "project_checks": ["CAD Modeling (SolidWorks/CATIA)", "Mechanical Design Calculations", "Material Selection", "Manufacturing Feasibility (DFM)", "Actuation & Kinematics", "Finite Element Analysis (FEA)", "Tolerancing (GD&T)", "Physical Prototyping & Testing"],
        "default_roles": ["Mechanical Design Engineer", "FEA / Simulation Engineer", "Manufacturing & Production Engineer", "Robotics Mechanical Specialist", "HVAC / Thermal Engineer"],
        "skill_progression": {
            "cad": "AutoCAD → SolidWorks → GD&T → CATIA / Creo → DFM/DFA → Manufacturing Drawing Release",
            "fea": "Strength of Materials → ANSYS Structural → Mesh Convergence → Modal & Thermal Analysis → Nonlinear FEA"
        }
    },
    "civil": {
        "id": "civil",
        "name": "Civil Engineering",
        "acronyms": ["civil", "civil engineering", "b.e civil", "b.tech civil"],
        "keywords": [
            "autocad", "staad", "staad.pro", "revit", "bim", "surveying", "structural analysis",
            "concrete technology", "geotechnical", "soil mechanics", "construction management",
            "quantity estimation", "site engineering", "highway", "hydrology", "environmental engineering"
        ],
        "project_checks": ["AutoCAD Drafting", "Structural Modeling (STAAD/ETABS)", "Revit / BIM Integration", "Load Calculations (IS/Euro Codes)", "Quantity Estimation & BoQ", "Soil / Foundation Suitability", "Site Implementation Plan"],
        "default_roles": ["Structural Design Engineer", "BIM Coordinator", "Civil Site Engineer", "Project Quantity Surveyor", "Geotechnical Engineer"],
        "skill_progression": {
            "structural": "AutoCAD → STAAD.Pro / ETABS → IS Code Compliance → Concrete Detailing → Revit BIM Integration"
        }
    },
    "chemical": {
        "id": "chemical",
        "name": "Chemical Engineering",
        "acronyms": ["chemical", "chemical engineering", "chem eng"],
        "keywords": [
            "process engineering", "aspen", "aspen plus", "process safety", "chemical operations",
            "heat transfer", "mass transfer", "reaction engineering", "p&id", "distillation",
            "petrochemical", "refinery", "thermodynamics", "fluid flow", "hysys"
        ],
        "project_checks": ["Process Flow Diagram (PFD)", "P&ID Schematic", "Mass & Energy Balance", "Aspen / HYSYS Simulation", "Equipment Sizing", "Process Safety & HAZOP", "Waste & Effluent Management"],
        "default_roles": ["Chemical Process Engineer", "Process Simulation Analyst", "Plant Operations Engineer", "Process Safety Associate", "Petrochemical Specialist"],
        "skill_progression": {
            "process": "Mass/Energy Balances → P&ID Interpretation → Aspen Plus / HYSYS → Equipment Sizing → HAZOP Risk Assessment"
        }
    },
    "biotech": {
        "id": "biotech",
        "name": "Biotechnology",
        "acronyms": ["biotech", "biotechnology", "bio-tech"],
        "keywords": [
            "molecular biology", "bioinformatics", "lab techniques", "pcr", "gel electrophoresis",
            "cell culture", "fermentation", "bioprocess", "dna", "rna", "recombinant dna",
            "protein purification", "blast", "genomics", "drug discovery"
        ],
        "project_checks": ["Biological Hypothesis", "Experimental Protocol", "Laboratory Verification (PCR/Assay)", "Bioinformatics Analysis (BLAST/Python)", "Data Statistical Analysis", "Quality & Biosafety Compliance"],
        "default_roles": ["Bioprocess Engineer", "Bioinformatics Analyst", "Research Associate (Molecular Biology)", "QC/QA Bio-Manufacturing Specialist", "Clinical Lab Technologist"],
        "skill_progression": {
            "biotech": "Wet Lab Protocols → PCR / Gel Electrophoresis → Bioreactor Operations → Bioinformatics (Python/R) → Analytical HPLC"
        }
    },
    "biomedical": {
        "id": "biomedical",
        "name": "Biomedical Engineering",
        "acronyms": ["biomedical", "bme", "biomedical engineering"],
        "keywords": [
            "medical devices", "biomedical instrumentation", "healthcare technology", "ecg", "eeg",
            "patient monitoring", "biomechanics", "biomaterials", "fda compliance", "iso 13485",
            "medical imaging", "ultrasound", "mri", "biosensors"
        ],
        "project_checks": ["Physiological Signal Sensing", "Analog Signal Conditioning", "Safety & Isolation Standards (IEC 60601)", "Microcontroller / Processing Logic", "Calibration & Testing", "Medical Device Documentation"],
        "default_roles": ["Biomedical Equipment Engineer", "Medical Device Design Associate", "Clinical Engineer", "Healthcare Technology Specialist", "Regulatory Affairs Coordinator"],
        "skill_progression": {
            "bme": "Physiological Sensors → Analog Front End → Medical Standards (IEC 60601) → Embedded Firmware → ISO 13485 Documentation"
        }
    },
    "aerospace": {
        "id": "aerospace",
        "name": "Aerospace & Aeronautical Engineering",
        "acronyms": ["aerospace", "aeronautical", "aerospace engineering"],
        "keywords": [
            "aerodynamics", "cfd", "computational fluid dynamics", "propulsion", "aerospace systems",
            "ansys fluent", "flight mechanics", "avionics", "aircraft structures", "uav", "drones",
            "orbital mechanics", "composite materials", "cad"
        ],
        "project_checks": ["Aerodynamic Geometry CAD", "Mesh Generation", "CFD Simulation (Fluent/OpenFOAM)", "Structural Load Analysis", "Propulsion / Thrust Sizing", "Flight Control / Avionics Integration", "Wind Tunnel / Flight Testing"],
        "default_roles": ["Aerodynamicist / CFD Engineer", "Aerospace Structural Engineer", "Propulsion Systems Specialist", "UAV / Drone Systems Engineer", "Avionics Associate"],
        "skill_progression": {
            "aerospace": "Aerodynamics Theory → CAD Surfacing → ANSYS Fluent / OpenFOAM → Flight Dynamics → Structural Aeroelastics"
        }
    },
    "automobile": {
        "id": "automobile",
        "name": "Automobile / Automotive Engineering",
        "acronyms": ["automobile", "automotive", "auto engineering"],
        "keywords": [
            "automotive systems", "ev", "electric vehicles", "powertrain", "chassis", "bms",
            "battery management", "can bus", "vehicle dynamics", "cad", "diagnostics", "ecu",
            "automotive manufacturing", "braking systems", "internal combustion"
        ],
        "project_checks": ["Chassis / Frame Modeling", "Powertrain / EV Battery Integration", "Thermal Management (Battery/Motor)", "CAN Bus / ECU Wiring", "Suspension & Brake Sizing", "Safety & Crash Simulation", "Prototyping & Dyno Testing"],
        "default_roles": ["Automotive Design Engineer", "EV Powertrain Specialist", "Battery Systems Engineer", "Vehicle Dynamics Analyst", "Automotive Validation Engineer"],
        "skill_progression": {
            "automotive": "Chassis/Suspension Design → SolidWorks/CATIA → EV Architecture & BMS → CAN Protocol → MATLAB Vehicle Dynamics"
        }
    },
    "robotics": {
        "id": "robotics",
        "name": "Robotics Engineering",
        "acronyms": ["robotics", "robotics engineering"],
        "keywords": [
            "ros", "robot operating system", "embedded", "sensors", "kinematics", "inverse kinematics",
            "control systems", "computer vision", "opencv", "automation", "slam", "path planning",
            "actuators", "gazebo", "urdf", "autonomous"
        ],
        "project_checks": ["Kinematic & Dynamic Model", "Actuator Sizing & Motor Control", "Sensor Fusion (IMU/LiDAR/Camera)", "ROS / ROS2 Architecture", "Simulation (Gazebo/Webots)", "Navigation / Path Planning (SLAM)", "Physical Integration & Testing"],
        "default_roles": ["Robotics Software Engineer", "Robotics Hardware Specialist", "Autonomous Systems Engineer", "Control Systems Specialist", "Automation Solutions Engineer"],
        "skill_progression": {
            "robotics": "C++ / Python → ROS/ROS2 → Gazebo Simulation → Computer Vision (OpenCV) → SLAM & Autonomous Navigation"
        }
    },
    "mechatronics": {
        "id": "mechatronics",
        "name": "Mechatronics Engineering",
        "acronyms": ["mechatronics", "mechatronics engineering"],
        "keywords": [
            "mechatronics", "mechanical + electronics", "automation", "robotics", "plc", "microcontroller",
            "sensors", "actuators", "pneumatics", "hydraulics", "embedded c", "iot", "scada"
        ],
        "project_checks": ["Mechanical CAD Design", "Electronic Circuitry & Drivers", "Microcontroller / PLC Code", "Actuation & Motor Drives", "Sensor Feedback Integration", "System Interlocks & HMI", "Functional Verification"],
        "default_roles": ["Mechatronics Engineer", "Industrial Automation Specialist", "Electro-Mechanical Systems Engineer", "Field Robotics Engineer", "Automation Test Engineer"],
        "skill_progression": {
            "mechatronics": "CAD Modeling → Circuit Schematics → Microcontrollers/PLC → Pneumatics/Hydraulics → Integrated Mechatronic Prototyping"
        }
    },
    "marine": {
        "id": "marine",
        "name": "Marine & Naval Engineering",
        "acronyms": ["marine", "naval architecture", "marine engineering"],
        "keywords": [
            "naval architecture", "marine systems", "propulsion", "ship operations", "hull design",
            "marine diesel", "hydrodynamics", "ship stability", "offshore", "marine auxiliary"
        ],
        "project_checks": ["Hull Geometry Modeling", "Hydrostatic Stability Calculations", "Propulsion & Engine Sizing", "Piping & Auxiliary Systems", "Maritime Safety Compliance (IMO)", "Structural Resistance & Seakeeping"],
        "default_roles": ["Marine Engineer", "Naval Architect", "Offshore Systems Specialist", "Ship Operations Associate", "Marine Propulsion Engineer"],
        "skill_progression": {
            "marine": "Hull Modeling → Hydrostatics & Stability → Marine Propulsion → Marine Auxiliary Systems → IMO Maritime Regulation Compliance"
        }
    }
}


def register_engineering_stream(stream_id: str, stream_config: Dict[str, Any]) -> bool:
    """Allows administrators or plugins to dynamically add new engineering branches at runtime."""
    if not stream_id or not isinstance(stream_config, dict):
        return False
    norm_id = stream_id.lower().strip()
    name = stream_config.get("name") or stream_config.get("display_name") or norm_id.replace("_", " ").title()
    keywords = stream_config.get("keywords") or stream_config.get("core_technical_focus") or []
    acronyms = stream_config.get("acronyms") or list(dict.fromkeys(
        [norm_id, norm_id.replace("_", " "), name.lower()] + [k.lower() for k in keywords if len(k) < 35]
    ))
    default_roles = stream_config.get("default_roles") or stream_config.get("recommended_target_roles") or []
    project_checks = stream_config.get("project_checks") or [
        "Architecture & Requirements", "Design / CAD / Schematic", "Tooling & Framework Selection",
        "Implementation & Synthesis", "Verification & Testing", "Real-World Outcome"
    ]
    
    normalized_config = {
        **stream_config,
        "id": norm_id,
        "name": name,
        "acronyms": acronyms,
        "keywords": keywords,
        "project_checks": project_checks,
        "default_roles": default_roles,
        "skill_progression": stream_config.get("skill_progression") or {
            norm_id: "Fundamentals → Specialized Tools → Advanced Methodologies → Industry Certification & Production Ready"
        },
    }
    ENGINEERING_STREAMS[norm_id] = normalized_config
    return True



# ── BROAD DOMAIN TAXONOMY (Universal fallback across all non-engineering fields) ──
UNIVERSAL_BROAD_DOMAINS = {
    "agriculture": {
        "primary": "Agriculture & Allied Sciences",
        "keywords": ["agriculture", "agri", "b.sc agriculture", "horticulture", "agronomy", "soil science", "crop management", "soil testing", "pest management", "farm", "fertilizer", "seed technology"],
        "default_roles": ["Agronomist", "Agricultural Field Officer", "Crop Consultant", "Precision Agriculture Analyst", "Soil Testing Specialist"]
    },
    "healthcare": {
        "primary": "Medicine, Nursing & Healthcare",
        "keywords": ["nursing", "b.sc nursing", "gnm", "patient care", "clinical", "hospital", "vital signs", "medication administration", "emr", "ehr", "icu", "critical care", "mbbs", "b.pharm", "pharmacy", "bpt", "physiotherapy"],
        "default_roles": ["Staff Nurse / Clinical Nurse", "ICU / Critical Care Specialist", "Clinical Research Coordinator", "Hospital Pharmacist", "Physiotherapist"]
    },
    "law": {
        "primary": "Law, Compliance & Legal Affairs",
        "keywords": ["law", "llb", "llm", "ba llb", "bba llb", "legal research", "contract drafting", "litigation", "statutory interpretation", "moot court", "due diligence", "compliance", "corporate law", "arbitration"],
        "default_roles": ["Legal Associate", "Corporate Legal Executive", "Contract Specialist", "Compliance Analyst", "Legal Researcher"]
    },
    "commerce": {
        "primary": "Commerce, Finance & Accounting",
        "keywords": ["accounting", "finance", "b.com", "m.com", "tally", "excel", "gst", "taxation", "auditing", "balance sheet", "journal entries", "ledger", "financial analysis", "p&l", "accounts payable", "ca", "cpa"],
        "default_roles": ["Financial Analyst", "Accountant", "Audit Associate", "Tax Associate", "Banking Operations Executive"]
    },
    "management": {
        "primary": "Management, Business & Marketing",
        "keywords": ["marketing", "bba", "mba", "digital marketing", "seo", "sem", "brand management", "sales", "business development", "human resources", "talent acquisition", "operations", "supply chain", "product management"],
        "default_roles": ["Business Analyst", "Marketing Specialist", "HR Executive", "Business Development Executive", "Operations Associate"]
    },
    "science": {
        "primary": "Science, Laboratory & Research",
        "keywords": ["chemistry", "physics", "biology", "mathematics", "statistics", "laboratory", "hplc", "chromatography", "titration", "quality control", "research assistant"],
        "default_roles": ["Analytical Chemist", "Laboratory Analyst", "Quality Control Chemist", "Research Assistant", "Statistical Analyst"]
    },
    "arts_humanities": {
        "primary": "Arts, Humanities & Social Sciences",
        "keywords": ["psychology", "sociology", "economics", "social work", "english", "literature", "journalism", "content writing", "public relations", "communications"],
        "default_roles": ["Content Strategist", "Public Relations Executive", "HR & Talent Specialist", "Behavioral Research Associate", "Economic Analyst"]
    },
    "design": {
        "primary": "Design, Media & Creative Arts",
        "keywords": ["ui/ux", "figma", "graphic design", "adobe photoshop", "illustrator", "animation", "motion graphics", "video editing", "wireframing", "prototyping", "visual design"],
        "default_roles": ["UI/UX Designer", "Product Designer", "Graphic Designer", "Visual Designer", "Brand Designer"]
    },
    "education": {
        "primary": "Education & Teaching",
        "keywords": ["teaching", "education", "b.ed", "m.ed", "curriculum", "lesson planning", "pedagogy", "classroom management", "instructional design", "edtech"],
        "default_roles": ["Educator / Teacher", "Instructional Designer", "Curriculum Developer", "EdTech Specialist"]
    },
    "vocational": {
        "primary": "Vocational & Skilled Trades",
        "keywords": ["diploma", "polytechnic", "iti", "fitter", "electrician", "welder", "machinist", "hvac technician", "equipment maintenance", "plant operations"],
        "default_roles": ["Field Service Technician", "Maintenance Specialist", "Quality Control Inspector", "Industrial Automation Technician"]
    },
    "technology": {
        "primary": "Technology & Software Engineering",
        "keywords": ["python", "java", "javascript", "typescript", "react", "c++", "sql", "machine learning", "deep learning", "ai", "data science", "aws", "docker", "fastapi", "node.js", "git", "b.tech", "bca", "mca", "computer science"],
        "default_roles": ["Software Engineer", "Frontend Developer", "Backend Developer", "Full Stack Developer", "AI / ML Engineer", "Data Scientist"]
    },
    "engineering_core": {
        "primary": "Core Engineering & Manufacturing",
        "keywords": ["mechanical", "civil", "electrical", "electronics", "ece", "eee", "chemical engineering", "autocad", "solidworks", "ansys", "matlab", "plc", "scada", "manufacturing", "gd&t"],
        "default_roles": ["Mechanical Design Engineer", "Civil Site Engineer", "Electrical Engineer", "Structural Engineer"]
    },
    "general_professional": {
        "primary": "Universal Professional & Operations",
        "keywords": ["coordination", "operations", "administration", "project coordinator", "executive assistant", "process improvement", "stakeholder collaboration"],
        "default_roles": ["Project Coordinator", "Operations Associate", "Executive Assistant", "Business Operations Specialist"]
    }
}

# Backward compatibility alias
KNOWN_STREAMS = UNIVERSAL_BROAD_DOMAINS


class CandidateIntelligenceEngine:
    """
    Candidate Intelligence V7.0:
    Dual Academic Domain vs. Career Intent Classifier, Branch-Specific Project Depth Auditor,
    4-Level Skill Intelligence, Multi-Vector 9-Score Model, and Career Switch Detection.
    """

    def classify_stream_and_domain(
        self,
        education_text: str,
        skills: List[str],
        experience_text: str,
        projects_text: str,
    ) -> Tuple[str, str, List[str], List[str]]:
        """
        Backward compatible classification method returning (stream_key, primary_domain, secondary_domains, inferred_signals).
        """
        combined = f"{education_text} {' '.join(skills)} {experience_text} {projects_text}".lower()
        stream_scores: Dict[str, int] = {}

        for stream_key, meta in UNIVERSAL_BROAD_DOMAINS.items():
            score = 0
            for kw in meta["keywords"]:
                pattern = r'\b' + re.escape(kw) + r'\b'
                matches = len(re.findall(pattern, combined))
                if matches > 0:
                    score += matches * 2
            stream_scores[stream_key] = score

        sorted_streams = sorted(stream_scores.items(), key=lambda x: x[1], reverse=True)
        top_stream_key = sorted_streams[0][0] if sorted_streams and sorted_streams[0][1] > 0 else "general_professional"
        primary_stream = UNIVERSAL_BROAD_DOMAINS.get(top_stream_key, {}).get("primary", "Universal Professional & Operations")

        secondary_domains = []
        for s_key, s_score in sorted_streams[1:4]:
            if s_score > 2:
                sec_name = UNIVERSAL_BROAD_DOMAINS.get(s_key, {}).get("primary")
                if sec_name and sec_name != primary_stream:
                    secondary_domains.append(sec_name)

        inferred_signals = []
        if any(k in combined for k in ["crop", "soil", "field", "farm", "agronomy", "horticulture"]):
            inferred_signals.append("Agricultural Operations & Field Trials: Strong")
        if any(k in combined for k in ["patient", "clinical", "hospital", "nursing", "ward", "icu"]):
            inferred_signals.append("Patient Care & Clinical Protocols: Strong")
        if any(k in combined for k in ["court", "legal", "law", "contract", "moot", "litigation"]):
            inferred_signals.append("Legal Research & Contract Analysis: High")
        if any(k in combined for k in ["audit", "tax", "gst", "accounting", "balance sheet", "tally"]):
            inferred_signals.append("Financial Assurance & Tax Compliance: High")
        if any(k in combined for k in ["research", "publication", "thesis", "laboratory", "hplc", "experiment"]):
            inferred_signals.append("Research & Experimental Discovery: High")
        if any(k in combined for k in ["management", "lead", "team", "president", "coordinator"]):
            inferred_signals.append("Leadership & Team Coordination: High")
        if any(k in combined for k in ["design", "figma", "ui/ux", "wireframe", "visual"]):
            inferred_signals.append("Creative Design & Visual Thinking: Strong")
        if any(k in combined for k in ["data", "analysis", "excel", "sql", "analytics", "statistics"]):
            inferred_signals.append("Analytical & Quantitative Rigor: Strong")

        return top_stream_key, primary_stream, secondary_domains, inferred_signals

    def detect_academic_domain(self, education_text: str) -> Tuple[str, str, float]:
        """
        Extracts the student's authentic academic stream from formal education credentials.
        Returns: (academic_domain_key, human_readable_domain, confidence_pct)
        """
        edu_lower = education_text.lower()

        # Check Engineering Streams First
        for stream_key, meta in ENGINEERING_STREAMS.items():
            for acr in meta.get("acronyms", [stream_key]):
                pattern = r'\b' + re.escape(acr) + r'\b'
                if re.search(pattern, edu_lower):
                    return stream_key, meta.get("name", stream_key.title()), 96.0

        # Check Broad Non-Engineering Domains
        for domain_key, meta in UNIVERSAL_BROAD_DOMAINS.items():
            for kw in meta.get("keywords", [domain_key]):
                pattern = r'\b' + re.escape(kw) + r'\b'
                if re.search(pattern, edu_lower):
                    return domain_key, meta.get("primary", domain_key.title()), 92.0

        # Fallback to general professional
        return "general_professional", "General Academic Background", 80.0

    def detect_career_intent(
        self,
        skills: List[str],
        projects_text: str,
        experience_text: str,
        academic_domain: str
    ) -> Tuple[str, str, List[str]]:
        """
        Calculates the candidate's authentic Career Intent from evidence in projects,
        skills, and declared internships.
        """
        combined = f"{' '.join(skills)} {projects_text} {experience_text}".lower()
        intent_scores: Dict[str, int] = {}

        # Evaluate against all engineering streams
        for stream_key, meta in ENGINEERING_STREAMS.items():
            score = 0
            for kw in meta["keywords"]:
                matches = len(re.findall(r'\b' + re.escape(kw) + r'\b', combined))
                score += matches * 2
            intent_scores[stream_key] = score

        # Evaluate against non-engineering domains (skip broad umbrella buckets)
        for domain_key, meta in UNIVERSAL_BROAD_DOMAINS.items():
            if domain_key in ["technology", "engineering_core"]:
                continue
            score = 0
            for kw in meta["keywords"]:
                matches = len(re.findall(r'\b' + re.escape(kw) + r'\b', combined))
                score += matches * 2
            intent_scores[domain_key] = score

        # Academic domain affinity baseline
        if academic_domain in intent_scores:
            intent_scores[academic_domain] += 4

        sorted_intents = sorted(intent_scores.items(), key=lambda x: x[1], reverse=True)

        if sorted_intents and sorted_intents[0][1] > 3:
            top_intent_key = sorted_intents[0][0]
        else:
            top_intent_key = academic_domain

        # Resolve human-readable name & target roles
        if top_intent_key in ENGINEERING_STREAMS:
            intent_name = ENGINEERING_STREAMS[top_intent_key]["name"]
            target_roles = ENGINEERING_STREAMS[top_intent_key]["default_roles"]
        elif top_intent_key in UNIVERSAL_BROAD_DOMAINS:
            intent_name = UNIVERSAL_BROAD_DOMAINS[top_intent_key]["primary"]
            target_roles = UNIVERSAL_BROAD_DOMAINS[top_intent_key]["default_roles"]
        else:
            intent_name = "Professional Operations"
            target_roles = ["Operations Associate", "Project Coordinator"]

        return top_intent_key, intent_name, target_roles

    def evaluate_career_transition(
        self,
        academic_domain: str,
        academic_name: str,
        career_intent: str,
        intent_name: str,
        skills: List[str]
    ) -> Dict[str, Any]:
        """
        Detects if a candidate is transitioning from their academic background to a new domain.
        Computes transferable strengths, required bridge skills, transition readiness %, and a 90-day roadmap.
        """
        is_transition = academic_domain != career_intent and academic_domain != "general_professional"

        if not is_transition:
            return {
                "isTransition": False,
                "academicDomain": academic_name,
                "careerIntent": intent_name,
                "readinessScore": 88,
                "statusMessage": f"Aligned: Your education in {academic_name} directly matches your career trajectory in {intent_name}.",
                "transferableStrengths": ["Core Academic Foundation", "Specialized Technical Knowledge", "Domain Problem Solving"],
                "bridgeSkills": [],
                "roadmap90Day": None
            }

        # Specific Transition Mappings
        transferable = ["Engineering Mathematics & Modeling", "Analytical Problem Solving", "Structured Technical Project Ownership"]
        bridge_skills = []

        if "mech" in academic_domain and ("ai" in career_intent or "data" in career_intent or "cse" in career_intent):
            transferable = [
                "Engineering Mathematics & Calculus",
                "Analytical Modeling & Physics Intuition",
                "Technical Project Execution & Simulation Experience"
            ]
            bridge_skills = ["SQL", "Power BI / Tableau", "Pandas & Python Data Structures", "Statistical Hypothesis Testing", "FastAPI / Git"]
        elif "ece" in academic_domain and ("cse" in career_intent or "software" in career_intent.lower()):
            transferable = [
                "C / C++ Fundamentals & Memory Management",
                "Hardware-Software Interface Understanding",
                "Digital Logic & Algorithmic Thinking"
            ]
            bridge_skills = ["Object-Oriented Design (Java/Python)", "Relational Databases & SQL", "RESTful API Design", "Data Structures & Algorithms"]
        elif "civil" in academic_domain and ("ai" in career_intent or "data" in career_intent):
            transferable = [
                "Quantitative Geometry & Spatial Analysis",
                "Project Cost Estimation & Optimization Modeling",
                "Methodical Testing & Documentation"
            ]
            bridge_skills = ["Python Programming", "SQL", "Data Wrangling", "Business Analytics"]
        else:
            bridge_skills = ["Core Target Domain Tooling", "Industry Standard Frameworks", "Portfolio Deployment", "Version Control & Git"]

        # Calculate readiness based on bridge skills already in candidate skills
        skills_lower = [s.lower() for s in skills]
        matched_bridge = sum(1 for b in bridge_skills if any(b.lower() in s for s in skills_lower))
        readiness_score = min(92, max(45, 50 + int((matched_bridge / max(1, len(bridge_skills))) * 40)))

        roadmap_90_day = [
            {
                "phase": "Month 1 (Days 1–30)",
                "title": "Core Bridge Skills & Fundamentals",
                "objective": f"Solidify foundation in {', '.join(bridge_skills[:2])} while leveraging your {academic_name} analytical background.",
                "action": "Complete structured coursework and build 2 foundational exercises."
            },
            {
                "phase": "Month 2 (Days 31–60)",
                "title": "Applied Cross-Disciplinary Projects",
                "objective": f"Build 2 end-to-end projects demonstrating {intent_name} tools solving realistic industry problems.",
                "action": "Publish code repositories with clean README architecture diagrams and deployed live demos."
            },
            {
                "phase": "Month 3 (Days 61–90)",
                "title": "Resume Positioning & Target Role Applications",
                "objective": "Highlight transferable engineering strengths on your resume and practice domain-specific interview scenarios.",
                "action": "Target transition-friendly entry/internship roles; prepare explanation of your career pivot story."
            }
        ]

        return {
            "isTransition": True,
            "academicDomain": academic_name,
            "careerIntent": intent_name,
            "readinessScore": readiness_score,
            "statusMessage": f"Career Transition Detected: {academic_name} → {intent_name}. You have strong transferable analytical skills with {readiness_score}% transition readiness.",
            "transferableStrengths": transferable,
            "bridgeSkills": bridge_skills,
            "roadmap90Day": roadmap_90_day
        }

    def compute_multi_dimensional_scores(
        self,
        base_ats: int,
        base_overall: int,
        skills_count: int,
        projects_count: int,
        quantified_bullets_pct: int,
        stream_relevance: float,
        is_transition: bool
    ) -> Dict[str, Any]:
        """
        Computes 9-dimensional multi-vector resume scores + opportunity callout.
        """
        ats_comp = max(40, min(100, base_ats))
        content_qual = max(40, min(100, int(base_overall * 0.95)))
        tech_skills = max(40, min(100, int(min(skills_count * 7, 95))))
        proj_strength = max(40, min(100, int(min(projects_count * 28 + 25, 96))))
        exp_evidence = max(40, min(100, int(base_overall * 0.88)))
        impact_quant = max(25, min(98, quantified_bullets_pct))
        domain_rel = max(45, min(100, int(stream_relevance * 100)))
        career_align = max(50, min(95, 88 if not is_transition else 74))
        recruiter_read = max(50, min(98, int((ats_comp + content_qual) / 2)))

        # Identify biggest opportunity
        if impact_quant < 65:
            biggest_opp = "Your projects demonstrate strong technical competencies, but your resume contains limited measurable outcomes."
            recommended_action = "Add metrics such as dataset size, latency reduction, percentage efficiency, users, or performance improvement."
        elif tech_skills < 70:
            biggest_opp = "Key industry standard tools and framework keywords are under-represented."
            recommended_action = "Incorporate modern industry tools, libraries, and deployment frameworks relevant to your target role."
        elif proj_strength < 75:
            biggest_opp = "Project descriptions lack technical depth and architectural evidence."
            recommended_action = "Detail system architecture, technologies used, validation protocols, and live deployment links."
        else:
            biggest_opp = "Resume is strong across baseline criteria; fine-tune executive summary and role-specific keywords."
            recommended_action = "Align section terminology with targeted job descriptions and highlight leadership impact."

        return {
            "atsCompatibility": ats_comp,
            "contentQuality": content_qual,
            "technicalSkills": tech_skills,
            "projectStrength": proj_strength,
            "experienceEvidence": exp_evidence,
            "impactQuantification": impact_quant,
            "domainRelevance": domain_rel,
            "careerAlignment": career_align,
            "recruiterReadability": recruiter_read,
            "biggestOpportunity": biggest_opp,
            "recommendedAction": recommended_action
        }

    def analyze_engineering_projects(
        self,
        projects: List[Any],
        stream_key: str
    ) -> List[Dict[str, Any]]:
        """
        Deep architectural intelligence for engineering projects tailored by branch.
        """
        stream_meta = ENGINEERING_STREAMS.get(stream_key, ENGINEERING_STREAMS.get("cse", {}))
        expected_checks = stream_meta.get("project_checks", ["Architecture", "Implementation", "Testing", "Deployment"])

        analyzed_projects = []

        for p in projects:
            p_title = "Technical Project"
            p_desc = ""
            if isinstance(p, dict):
                p_title = p.get("title") or p.get("name") or "Technical Project"
                p_desc = str(p.get("description") or p.get("points") or "")
            elif isinstance(p, str):
                p_title = p[:35]
                p_desc = p

            desc_lower = p_desc.lower()

            # Detect matched technologies
            detected_techs = []
            for kw in stream_meta.get("keywords", [])[:15]:
                if kw in desc_lower:
                    detected_techs.append(kw.title())

            if not detected_techs:
                detected_techs = ["Core Technologies", "Applied Principles"]

            # Missing architectural evidence
            missing_checks = []
            for check in expected_checks:
                check_terms = [t.lower() for t in check.split()]
                if not any(term in desc_lower for term in check_terms):
                    missing_checks.append(check)

            # Compute depth score
            depth_score = max(45, min(95, 100 - len(missing_checks) * 7))

            # Grounded rewrite recommendation
            first_line = p_desc.split(".")[0] if p_desc else p_title
            rewrite_rec = f"Architected {p_title} utilizing {', '.join(detected_techs[:3])}, implementing structured validation protocols and documenting end-to-end performance outcomes."

            analyzed_projects.append({
                "title": p_title,
                "detectedTechnologies": detected_techs[:6],
                "projectDepth": depth_score,
                "expectedChecks": expected_checks,
                "missingEvidence": missing_checks[:5],
                "howToStrengthen": {
                    "original": first_line,
                    "recommended": rewrite_rec,
                    "truthVerificationQuestion": "Did you actually implement deployment or physical testing? If yes → include verification details. If no → never invent unsupported claims."
                }
            })

        return analyzed_projects

    def build_4_level_skill_intelligence(
        self,
        skills: List[str],
        projects_text: str,
        stream_key: str
    ) -> List[Dict[str, Any]]:
        """
        Builds 4-level skill intelligence with evidence, estimated proficiency, evidence strength,
        career relevance, and recommended next step.
        """
        stream_meta = ENGINEERING_STREAMS.get(stream_key, {})
        skill_prog_map = stream_meta.get("skill_progression", {})
        proj_lower = projects_text.lower()

        skill_intel = []

        for skill in skills[:12]:
            s_clean = str(skill).strip()
            if not s_clean:
                continue

            s_lower = s_clean.lower()
            occ_count = len(re.findall(r'\b' + re.escape(s_lower) + r'\b', proj_lower))

            if occ_count >= 3:
                evidence = f"Demonstrated in {occ_count} project implementations"
                proficiency = "Advanced"
                strength = "Strong"
            elif occ_count >= 1:
                evidence = f"Applied in technical project work"
                proficiency = "Intermediate"
                strength = "Moderate"
            else:
                evidence = "Listed in skills section; limited practical project evidence"
                proficiency = "Beginner"
                strength = "Weak"

            # Career relevance
            is_core = any(kw in s_lower for kw in stream_meta.get("keywords", []))
            career_relevance = "High" if is_core else "Medium"

            # Progression recommendation
            recommended_next = "Deepen practical project evidence and end-to-end deployment"
            for prog_key, prog_chain in skill_prog_map.items():
                if prog_key in s_lower:
                    recommended_next = prog_chain
                    break

            skill_intel.append({
                "name": s_clean,
                "evidence": evidence,
                "estimatedProficiency": proficiency,
                "evidenceStrength": strength,
                "careerRelevance": career_relevance,
                "recommendedNext": recommended_next
            })

        return skill_intel

    def build_what_should_i_learn_next_roadmap(
        self,
        skills: List[str],
        stream_key: str,
        target_role: str
    ) -> Dict[str, Any]:
        """
        Generates structured 5-stage progressive learning roadmap:
        CURRENT → NEXT → ADVANCED → JOB READY → TARGET
        """
        if stream_key == "ai_ds" or stream_key == "ai_ml":
            return {
                "targetRole": target_role or "AI & Machine Learning Engineer",
                "stages": [
                    {"level": "CURRENT", "skills": ["Python", "SQL Basics", "Pandas", "EDA Foundations"]},
                    {"level": "NEXT", "skills": ["Scikit-learn", "Statistical Modeling", "Feature Engineering", "Data Pipelines"]},
                    {"level": "ADVANCED", "skills": ["Deep Learning (PyTorch)", "Transformers", "NLP & Computer Vision", "LLM APIs"]},
                    {"level": "JOB READY", "skills": ["FastAPI", "Docker", "Model Evaluation & Latency", "MLOps Principles"]},
                    {"level": "TARGET", "skills": [target_role or "Production Machine Learning Engineer"]}
                ]
            }
        elif stream_key == "ece" or stream_key == "eee" or stream_key == "eie":
            return {
                "targetRole": target_role or "Embedded Systems Engineer",
                "stages": [
                    {"level": "CURRENT", "skills": ["C Programming", "Microcontroller Basics", "Circuit Schematics"]},
                    {"level": "NEXT", "skills": ["STM32 / ARM Cortex", "UART / SPI / I2C Protocols", "Sensors & Actuation"]},
                    {"level": "ADVANCED", "skills": ["FreeRTOS", "Embedded Linux", "PCB Design (KiCad)", "Signal Conditioning"]},
                    {"level": "JOB READY", "skills": ["Hardware-in-the-Loop Testing", "Low-Power Optimization", "IoT Cloud Protocols"]},
                    {"level": "TARGET", "skills": [target_role or "Senior Embedded Firmware Engineer"]}
                ]
            }
        elif stream_key == "mech" or stream_key == "automobile" or stream_key == "aerospace":
            return {
                "targetRole": target_role or "Mechanical Design Engineer",
                "stages": [
                    {"level": "CURRENT", "skills": ["Engineering Drawing", "AutoCAD", "Materials Fundamentals"]},
                    {"level": "NEXT", "skills": ["SolidWorks / CATIA 3D Modeling", "GD&T Standards", "Manufacturing Processes (DFM)"]},
                    {"level": "ADVANCED", "skills": ["ANSYS FEA Structural Analysis", "Thermal / CFD Simulation", "Mechanism Synthesis"]},
                    {"level": "JOB READY", "skills": ["Design Validation Protocol", "Cost Estimation & BoQ", "Physical Prototyping"]},
                    {"level": "TARGET", "skills": [target_role or "Senior Mechanical Systems Engineer"]}
                ]
            }
        elif stream_key == "civil":
            return {
                "targetRole": target_role or "Structural Design Engineer",
                "stages": [
                    {"level": "CURRENT", "skills": ["AutoCAD 2D Drafting", "Surveying Basics", "Concrete Technology"]},
                    {"level": "NEXT", "skills": ["STAAD.Pro / ETABS Modeling", "IS / Euro Code Compliance", "Bar Bending Schedules"]},
                    {"level": "ADVANCED", "skills": ["Revit BIM Coordination", "Geotechnical Suitability", "Quantity Surveying"]},
                    {"level": "JOB READY", "skills": ["Site Quality Inspection", "Project Scheduling (Primavera/MS Project)", "Contract BoQ"]},
                    {"level": "TARGET", "skills": [target_role or "Lead Structural & BIM Engineer"]}
                ]
            }
        else:
            return {
                "targetRole": target_role or "Software Engineer",
                "stages": [
                    {"level": "CURRENT", "skills": ["Programming Fundamentals", "Git & Version Control", "Basic Data Structures"]},
                    {"level": "NEXT", "skills": ["Object-Oriented Design", "Relational Databases & SQL", "RESTful Web APIs"]},
                    {"level": "ADVANCED", "skills": ["System Design & Architecture", "Caching & Concurrency", "Cloud Services (AWS)"]},
                    {"level": "JOB READY", "skills": ["CI/CD Pipelines", "Docker Containerization", "Automated Unit/Integration Testing"]},
                    {"level": "TARGET", "skills": [target_role or "Full Stack Software Engineer"]}
                ]
            }

    def build_interview_blueprint(
        self,
        stream_key: str,
        target_role: str,
        skills: List[str],
        projects: List[Any]
    ) -> Dict[str, Any]:
        """
        Builds tailored multi-module interview blueprint.
        """
        proj_names = [p.get("title") if isinstance(p, dict) else str(p)[:30] for p in projects[:2]]

        return {
            "technical": skills[:4] if skills else ["Core Programming", "Algorithmic Thinking", "System Fundamentals"],
            "projects": proj_names if proj_names else ["Primary Engineering Project", "Cap-Stone Implementation"],
            "resumeBased": [
                "Walk me through the technical decisions on your primary project.",
                "How did you validate your design choices against real constraints?",
                "Tell me about an engineering challenge you encountered and resolved."
            ],
            "behavioral": [
                "Tell me about a time you worked with tight project deadlines.",
                "How do you handle disagreements on technical approach within a team?",
                "Describe a scenario where you had to quickly learn a new tool or technology."
            ],
            "roleSpecific": f"Curated {target_role} Domain Questions calibrated to your detected engineering branch."
        }

    def build_career_radar(
        self,
        stream_key: str,
        target_role: str
    ) -> Dict[str, Any]:
        """
        Builds market demand trends and radar insights.
        """
        stream_meta = ENGINEERING_STREAMS.get(stream_key, ENGINEERING_STREAMS.get("cse", {}))
        roles = stream_meta.get("default_roles", ["Software Engineer", "Systems Analyst"])

        return {
            "highGrowth": roles[:2],
            "growing": roles[2:4] if len(roles) > 3 else roles[1:],
            "competitive": roles[0],
            "potentialTransition": "Data Analyst" if stream_key != "ai_ds" else "MLOps Engineer",
            "biggestSkillGap": "Cloud Deployment & Production MLOps" if "ai" in stream_key else "System Architecture & Testing",
            "marketDemand": "High",
            "recommendation": f"Add deployment protocols and live portfolio links targeting {target_role}."
        }

    def build_candidate_profile(
        self,
        analysis_data: Dict[str, Any]
    ) -> Dict[str, Any]:
        """
        Constructs the comprehensive CandidateIntelligence data contract V7.0
        including stream intelligence, transition detection, 9-vector scores,
        project depth, and 4-level skill intelligence.
        """
        candidate = analysis_data.get("candidate", {})
        contact = analysis_data.get("contact", {})
        scores = analysis_data.get("scores", {})
        strict = analysis_data.get("strict_analysis", {})
        raw_skills = analysis_data.get("skills", {})

        # Extract skills
        flat_skills: List[str] = []
        if isinstance(raw_skills, dict):
            for cat_list in raw_skills.values():
                if isinstance(cat_list, list):
                    flat_skills.extend([str(s).strip() for s in cat_list if str(s).strip()])
                elif isinstance(cat_list, str):
                    flat_skills.append(cat_list.strip())
        elif isinstance(raw_skills, list):
            flat_skills = [str(s).strip() for s in raw_skills if str(s).strip()]

        if not flat_skills:
            flat_skills = strict.get("skill_gap", {}).get("matched_skills", []) or ["Domain Knowledge", "Problem Solving"]

        # Dedup skills
        seen = set()
        clean_skills = []
        for s in flat_skills:
            if s.lower() not in seen:
                seen.add(s.lower())
                clean_skills.append(s)

        # Extract Education
        edu_list = analysis_data.get("education", [])
        edu_str = ""
        degree_intel = analysis_data.get("degree_intelligence", {})
        highest_degree = candidate.get("degreeFamily") or degree_intel.get("degree_family") or None
        specialization = candidate.get("degreeDiscipline") or degree_intel.get("degree_discipline") or None
        institution = ""

        if isinstance(edu_list, list) and len(edu_list) > 0:
            first_edu = edu_list[0]
            if isinstance(first_edu, dict):
                highest_degree = first_edu.get("degree") or highest_degree
                specialization = first_edu.get("field") or first_edu.get("major") or specialization
                institution = first_edu.get("institution") or first_edu.get("college") or ""
                edu_str = f"{highest_degree or ''} {specialization or ''} {institution}".strip()
            elif isinstance(first_edu, str):
                edu_str = first_edu

        # Experience details
        exp_entries = analysis_data.get("structured_experience") or analysis_data.get("experience") or []
        has_experience_entries = bool(exp_entries and len(exp_entries) > 0)
        exp_years = float(candidate.get("yearsExperience") or analysis_data.get("years_experience") or 0.0)
        is_fresher = (exp_years == 0.0 and not has_experience_entries)

        if exp_years == 0.0:
            exp_level = "Professional" if has_experience_entries else "Fresher / Entry Level"
        elif exp_years <= 2.0:
            exp_level = "Early Career (0–2 yrs)"
        elif exp_years <= 5.0:
            exp_level = "Mid Career (2–5 yrs)"
        else:
            exp_level = "Senior (5+ yrs)"

        projects = analysis_data.get("projects", [])
        internships = analysis_data.get("internships", [])
        certifications = analysis_data.get("certifications", [])
        proj_text = str(projects)
        exp_text = str(analysis_data.get("experience", ""))

        # 1. Dual Academic vs. Career Intent Detection
        academic_domain_key, academic_name, academic_conf = self.detect_academic_domain(
            f"{highest_degree} {specialization} {edu_str}"
        )
        career_intent_key, career_intent_name, target_roles = self.detect_career_intent(
            skills=clean_skills,
            projects_text=proj_text,
            experience_text=exp_text,
            academic_domain=academic_domain_key
        )

        # 2. Career Transition Evaluation
        transition_eval = self.evaluate_career_transition(
            academic_domain=academic_domain_key,
            academic_name=academic_name,
            career_intent=career_intent_key,
            intent_name=career_intent_name,
            skills=clean_skills
        )

        # 3. 9-Dimensional Multi-Vector Resume Scores
        multi_dim_scores = self.compute_multi_dimensional_scores(
            base_ats=scores.get("ats", 85),
            base_overall=scores.get("overall", 82),
            skills_count=len(clean_skills),
            projects_count=len(projects),
            quantified_bullets_pct=analysis_data.get("quantified_pct", 62),
            stream_relevance=0.92,
            is_transition=transition_eval["isTransition"]
        )

        # 4. Branch-Specific Engineering Project Intelligence
        analyzed_projects = self.analyze_engineering_projects(
            projects=projects,
            stream_key=career_intent_key if career_intent_key in ENGINEERING_STREAMS else academic_domain_key
        )

        # 5. 4-Level Skill Intelligence
        skill_intelligence_list = self.build_4_level_skill_intelligence(
            skills=clean_skills,
            projects_text=proj_text,
            stream_key=career_intent_key if career_intent_key in ENGINEERING_STREAMS else academic_domain_key
        )

        # 6. 'What Should I Learn Next?' Roadmap
        learning_roadmap = self.build_what_should_i_learn_next_roadmap(
            skills=clean_skills,
            stream_key=career_intent_key if career_intent_key in ENGINEERING_STREAMS else academic_domain_key,
            target_role=target_roles[0] if target_roles else "Engineer"
        )

        # 7. Connected Ecosystem: Interview Blueprint & Career Radar
        interview_blueprint = self.build_interview_blueprint(
            stream_key=career_intent_key if career_intent_key in ENGINEERING_STREAMS else academic_domain_key,
            target_role=target_roles[0] if target_roles else "Engineer",
            skills=clean_skills,
            projects=projects
        )

        career_radar = self.build_career_radar(
            stream_key=career_intent_key if career_intent_key in ENGINEERING_STREAMS else academic_domain_key,
            target_role=target_roles[0] if target_roles else "Engineer"
        )

        # 8. Resume Builder 4 Opportunities
        builder_opportunities = [
            {"section": "Summary", "current": "Generic or uncalibrated objective", "recommendation": f"Generate a high-impact {career_intent_name} professional summary tailored to {target_roles[0]}."},
            {"section": "Projects", "current": "Limited metrics and architectural depth", "recommendation": "Strengthen top 2 projects with measurable outcomes and deployment evidence."},
            {"section": "Skills", "current": "Uncategorized skill listing", "recommendation": f"Reorganize skills to prioritize high-value {career_intent_name} tools."},
            {"section": "Experience", "current": "Duty-focused bullet phrasing", "recommendation": "Convert task descriptions into STAR impact bullets with quantified scale indicators."}
        ]

        edu_display = None
        if highest_degree and specialization:
            edu_display = f"{highest_degree} — {specialization}"
        elif highest_degree:
            edu_display = highest_degree
        elif specialization:
            edu_display = specialization

        # Profile Confirmation Package
        profile_confirmation = {
            "education": edu_display,
            "careerStage": exp_level,
            "academicDomain": academic_name,
            "academicDomainKey": academic_domain_key,
            "careerIntent": career_intent_name,
            "careerIntentKey": career_intent_key,
            "possibleCareerDirections": target_roles,
            "profileConfidence": int(academic_conf),
            "isTransition": transition_eval["isTransition"],
            "transitionSummary": transition_eval["statusMessage"] if transition_eval["isTransition"] else None,
            "availableStreams": [
                {"id": s["id"], "name": s["name"]} for s in ENGINEERING_STREAMS.values()
            ] + [
                {"id": k, "name": v["primary"]} for k, v in UNIVERSAL_BROAD_DOMAINS.items()
            ]
        }

        analysis_id = analysis_data.get("analysisId") or f"analysis_{abs(hash(edu_str + str(clean_skills[:5])))}"

        return {
            "identity": {
                "name": contact.get("name") or candidate.get("name") or None,
                "email": contact.get("email") or candidate.get("email"),
                "phone": contact.get("phone") or candidate.get("phone"),
                "location": contact.get("location") or candidate.get("location") or None,
            },
            "education": {
                "degree": highest_degree,
                "field": specialization,
                "specialization": specialization,
                "institution": institution,
                "highestQualification": highest_degree,
            },
            "domain": {
                "stream": academic_domain_key,
                "primaryDomain": academic_name,
                "secondaryDomains": [career_intent_name] if career_intent_name != academic_name else [],
                "careerIntent": career_intent_name,
                "careerIntentKey": career_intent_key,
            },
            "profileConfirmation": profile_confirmation,
            "careerTransition": transition_eval,
            "multiDimensionalScores": multi_dim_scores,
            "engineeringProjectIntelligence": analyzed_projects,
            "skillIntelligence": skill_intelligence_list,
            "whatShouldILearnNext": learning_roadmap,
            "interviewBlueprint": interview_blueprint,
            "careerRadar": career_radar,
            "resumeBuilderOpportunities": builder_opportunities,
            "skills": {
                "technical": clean_skills[:15],
                "domain": clean_skills[15:25] if len(clean_skills) > 15 else clean_skills[:8],
                "soft": ["Problem Solving", "Analytical Thinking", "Technical Communication"],
                "tools": clean_skills[:10],
                "languages": ["English"],
            },
            "experience": {
                "years": exp_years,
                "level": exp_level,
                "isFresher": is_fresher,
                "roles": [candidate.get("currentRole")] if candidate.get("currentRole") else [],
                "industries": [career_intent_name],
            },
            "internships": internships if isinstance(internships, list) else [],
            "projects": projects if isinstance(projects, list) else [],
            "certifications": certifications if isinstance(certifications, list) else [],
            "achievements": analysis_data.get("achievements", []),
            "research": analysis_data.get("research", []),
            "careerSignals": {
                "inferredInterests": [f"Interest in {career_intent_name}"],
                "strengths": transition_eval.get("transferableStrengths", ["Analytical Rigor", "Structured Execution"]),
                "preferredWorkTypes": ["Full-time", "Internship" if is_fresher else "Direct Placement"],
            },
            "metadata": {
                "analysisId": analysis_id,
                "atsScore": scores.get("ats", 85),
                "overallScore": scores.get("overall", 85),
            }
        }


candidate_intelligence_engine = CandidateIntelligenceEngine()
