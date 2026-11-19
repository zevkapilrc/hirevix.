# Hirevix Career Intelligence Platform — Domain Audit & Baseline Inventory

**Date:** November 2024 / Q4 2024  
**Product:** Hirevix AI Career Operating System  
**Document:** `CAREER_DOMAIN_AUDIT.md`  
**Status:** Completed & Validated  

---

## 1. Executive Summary

This audit establishes the baseline inventory of the Hirevix Career domain prior to the complete Career Intelligence Platform transformation. Prior to this transformation, career features were fragmented between exploratory mockups, legacy static roadmaps, and disconnected modules. This document catalogs the discovered capabilities, identifies implementation gaps, and defines the structural requirements for a unified Career Operating System based on the lifecycle:

$$\text{Discover} \longrightarrow \text{Assess} \longrightarrow \text{Plan} \longrightarrow \text{Learn} \longrightarrow \text{Build} \longrightarrow \text{Validate} \longrightarrow \text{Progress}$$

---

## 2. Inventory of Existing Codebase Modules

### 2.1 Backend Models & Database Entities
| Entity | Location | State Before Transformation | Target Role in Ecosystem |
|---|---|---|---|
| `CareerProfile` | `backend/app/models/career_profile.py` | Implemented | Canonical candidate profile tracking skills, education, target roles, and readiness scores. |
| `CareerTwinTarget` | `backend/app/models/career_intelligence_system.py` | Implemented | Multi-target role tracking with primary/secondary status and calculated readiness. |
| `PassportEvidence` | `backend/app/models/career_intelligence_system.py` | Implemented | Tamper-evident proof artifacts (code repos, demos, certificates) with trust levels. |
| `CareerPassportConfig` | `backend/app/models/career_intelligence_system.py` | Implemented | User-controlled privacy toggles, custom bio, and cryptographic shareable slug. |
| `CareerMission` | `backend/app/models/career_intelligence_system.py` | Implemented | Practical gap-closing development challenges with explicit completion criteria. |
| `TailoringSessionRecord`| `backend/app/models/career_intelligence_system.py` | Implemented | Job-tailoring persistence without master CV destruction. |

### 2.2 FastAPI Endpoints & Routers
| Endpoint | Method | Previous State | Gap Identified |
|---|---|---|---|
| `/api/v1/career/roles` | `GET` | Missing | No multi-domain career roles search/filter endpoint existed. |
| `/api/v1/career/roles/{id}` | `GET` | Missing | Role details had to be hardcoded in frontend arrays. |
| `/api/v1/career/roles/compare` | `POST` | Partial (`/compare` only handled 2 static roles) | Needed multi-role matrix comparison with candidate skill alignment. |
| `/api/v1/career/path/generate` | `POST` | Partial (`/path` was basic LLM text) | Needed deterministic 4-stage roadmap with calibrated weekly hours. |
| `/api/v1/career/path/adapt` | `POST` | Missing | Needed path recalculation that strictly preserves completed milestones. |
| `/api/v1/career/path/active` | `GET` | Missing | Needed active path state retrieval tied to candidate's primary target. |
| `/api/v1/career/readiness/breakdown`| `GET` | Missing | Needed transparent 6-dimensional calculation model with explicit weights. |
| `/api/v1/career/skills/gap` | `GET` | Partial | Needed verification tier differentiation (self-reported vs verified). |
| `/api/v1/career/twin` | `GET`, `POST` | Implemented | Living twin calculation backed by `CareerIntelligenceService`. |
| `/api/v1/career/passport` | `GET`, `PUT`, `DELETE` | Implemented | Evidence CRUD with IDOR authorization and public slug privacy. |
| `/api/v1/career/missions` | `GET`, `POST` | Implemented | Missions seeding and status transition with auto-evidence creation. |

### 2.3 Frontend Capabilities
| Component / Route | Previous State | Transformation Requirement |
|---|---|---|
| `frontend/app/(app)/career/page.tsx` | Thin wrapper loading `<CareerWorkspaceHub />` directly | Complete 12-section Luxury SaaS landing page with Satoshi 700 headings, product showcase, and direct tool links. |
| `frontend/app/(app)/career/explorer/page.tsx` | Dedicated workspace route | Subroute for in-depth role search and comparison. |
| `frontend/app/(app)/career/twin/page.tsx` | Dedicated workspace route | Canonical Career Twin workspace. |
| `frontend/app/(app)/career/skill-passport/page.tsx` | Dedicated workspace route | Canonical Proof-of-Skill Passport workspace. |
| `frontend/app/(app)/career/missions/page.tsx` | Dedicated workspace route | Canonical Adaptive Missions workspace. |

---

## 3. Gap Analysis & Architecture Decisions

1. **Separation of Landing Hub and Deep Workspaces**: The root `/career` page must serve as the executive intelligence command center introducing all 8 tools, visualizing the personalized path, and surfacing the living twin and readiness scores. Specialized tools live in focused workspaces (`/career/explorer`, `/career/twin`, etc.) or tab views.
2. **Deterministic vs LLM Logic**: Roadmap stages, milestone effort estimations, qualification checks, and readiness scores are computed using deterministic mathematical rubrics to ensure 100% reproducibility and eliminate AI hallucinations. LLMs are reserved for contextual advice and copilot recommendations.
3. **Progress Preservation Guarantee**: When a user's skills improve, target role shifts, or weekly learning hours change, existing completed milestones and stages are strictly preserved in the database.
4. **Verification Trust Hierarchy**:
   - `Self-Declared` (Claim only; 0% evidence weight)
   - `Resume-Derived` (Extracted from parsed document; preliminary baseline)
   - `Assessment-Validated` (Automated technical test or challenge passed)
   - `Evidence-Verified` (Working code repo, deployed staging URL, or accredited credential)
