"""
Automated Resume Extraction & Autofill Integrity Verification Suite
Tests end-to-end extraction from document text through structured section parsing,
orchestration, and universal template payload assembly.
"""

import sys
import os
import json

# Ensure project root is in sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.app.services.parser.resume_parser import ResumeParser
from backend.app.services.analyzer.structured_section_parser import (
    get_structured_sections,
    parse_experience_entries,
    parse_project_entries,
    parse_education_entries,
    parse_certification_entries,
    parse_achievement_entries,
    parse_publication_entries,
    parse_volunteer_entries,
    parse_training_entries,
    parse_reference_entries,
    parse_custom_section_entries,
)

SAMPLE_COMPREHENSIVE_RESUME = """
ALEXANDER CHEN
Senior Distributed Systems Engineer
San Francisco, CA | (415) 555-0192 | alex.chen@distributedlabs.io
linkedin.com/in/alex-chen-cloud | github.com/alexchen-dev | https://alexchen.dev

PROFESSIONAL SUMMARY
Principal backend infrastructure architect with 8+ years designing high-throughput distributed microservices, event-driven streaming pipelines, and fault-tolerant cloud platforms processing 40B+ events daily.

WORK EXPERIENCE
Staff Systems Engineer | Stripe | San Francisco, CA
March 2021 - Present
• Architected core real-time ledger settlement platform in Go and Rust processing $12B+ in monthly transaction volume with 99.999% uptime.
• Reduced p99 database query latency by 42% across 80+ PostgreSQL shards by deploying distributed caching layer in Redis.
• Led engineering taskforce of 14 senior engineers across 3 time zones to deliver multi-region PCI-DSS compliance 2 months ahead of schedule.

Senior Infrastructure Engineer | Uber | Seattle, WA
June 2017 - February 2021
• Engineered distributed event ingestion pipeline using Apache Kafka and Apache Flink handling 2.5M events/sec peak throughput.
• Cut AWS compute infrastructure expenditures by $1.8M annually through Kubernetes horizontal pod autoscaling and spot instance optimization.
• Mentored 8 junior and mid-level engineers, resulting in 4 promotions to senior engineering roles within 18 months.

EDUCATION
Stanford University | Stanford, CA
Master of Science in Computer Science | 2015 - 2017
GPA: 3.92/4.0 | Focus: Distributed Systems & Database Architecture

University of California, Berkeley | Berkeley, CA
Bachelor of Science in Electrical Engineering & Computer Sciences | 2011 - 2015
GPA: 3.85/4.0 | Magna Cum Laude

TECHNICAL SKILLS
Languages: Go, Rust, Python, Java, C++, TypeScript, SQL, Bash
Frameworks & Platforms: Kafka, Flink, Docker, Kubernetes, Terraform, gRPC, GraphQL, FastAPI, React
Databases & Cloud: PostgreSQL, DynamoDB, Redis, Elasticsearch, AWS, GCP
Core Competencies: Distributed Consensus, High-Concurrency Systems, Disaster Recovery, System Design

PROJECTS
RaftKV - Distributed Key-Value Store | github.com/alexchen-dev/raft-kv
• Implemented distributed Raft consensus algorithm from scratch in Rust with leader election, log compaction, and linearizable reads.
• Benchmarked cluster throughput at 180,000 requests/sec with sub-5ms write replication across 5 geo-distributed nodes.

MeshFlow - Service Mesh Observability Agent | github.com/alexchen-dev/meshflow
• Developed lightweight eBPF kernel network telemetry collector in C and Go reducing proxy CPU overhead by 65%.
• Integrated with Prometheus and Grafana for automated microservice anomaly detection and alerting.

CERTIFICATIONS
• AWS Certified Solutions Architect – Professional | Amazon Web Services (2022) | Credential ID: AWS-PSA-90812
• Certified Kubernetes Administrator (CKA) | Linux Foundation (2021) | https://www.credly.com/org/linux-foundation

PUBLICATIONS
"Predictive Anomaly Mitigation in Distributed Edge Architectures", IEEE Transactions on Cloud Computing, 2020. DOI: 10.1109/TCC.2020.891234

AWARDS & HONORS
• 1st Place Winner - Stripe Global Hackathon 2022 (Built automated circuit breaker engine)
• UC Berkeley EECS Departmental Honors Award (2015)

VOLUNTEER EXPERIENCE
Open Source Mentor | Linux Foundation Mentorship
January 2020 - Present
• Mentored 12 underrepresented engineers on kernel tracing and system call interception in open source distributed tools.

LEADERSHIP & SERVICE
President - Berkeley ACM Student Chapter (2014 - 2015)
• Organized annual Silicon Valley Hackathon for 1,200+ collegiate participants with $50k in sponsor funding.
"""


def test_extraction_pipeline():
    print("=" * 60)
    print("TESTING RESUME EXTRACTION & AUTOFILL PIPELINE")
    print("=" * 60)

    # 1. Parse text with ResumeParser
    parser = ResumeParser()
    parsed = parser.parse(SAMPLE_COMPREHENSIVE_RESUME.encode("utf-8"), "alex_chen_resume.txt")
    sections = parsed.get("sections", {})

    print(f"[1] Sections Detected ({len(sections)}): {list(sections.keys())}")
    assert "experience" in sections, "Missing experience section"
    assert "education" in sections, "Missing education section"
    assert "skills" in sections, "Missing skills section"
    assert "projects" in sections, "Missing projects section"
    assert "certifications" in sections, "Missing certifications section"
    assert "publications" in sections, "Missing publications section"

    # 2. Test Contact Extraction
    contact = parsed.get("contact", {})
    print(f"[2] Contact Info: Name='{contact.get('name')}', Email='{contact.get('email')}', Phone='{contact.get('phone')}'")
    assert (contact.get("name") or "").lower() == "alexander chen", f"Unexpected name: {contact.get('name')}"
    assert contact.get("email") == "alex.chen@distributedlabs.io"
    assert "alex-chen-cloud" in str(contact.get("linkedin", ""))
    assert "alexchen-dev" in str(contact.get("github", ""))

    # 3. Test Structured Sections Parser
    structured = get_structured_sections(sections)

    # Education Check
    edu_entries = structured["education"]["entries"]
    print(f"[3] Education Entries Found: {len(edu_entries)}")
    for i, e in enumerate(edu_entries):
        print(f"    [{i+1}] Inst: '{e.get('institution')}', Degree: '{e.get('degree')}', Field: '{e.get('field')}', Dates: '{e.get('startDate')}-{e.get('endDate')}', GPA: '{e.get('grade')}'")
    assert len(edu_entries) >= 2, f"Expected at least 2 education entries, got {len(edu_entries)}"
    assert any("Stanford" in e.get("institution", "") for e in edu_entries), "Stanford University not identified"
    assert any("Berkeley" in e.get("institution", "") for e in edu_entries), "Berkeley not identified"
    assert any("3.92" in e.get("grade", "") or "3.85" in e.get("grade", "") for e in edu_entries), "GPA not extracted"

    # Experience Check
    exp_entries = structured["experience"]["entries"]
    print(f"[4] Experience Entries Found: {len(exp_entries)}")
    for i, e in enumerate(exp_entries):
        print(f"    [{i+1}] Title: '{e.get('title')}', Company: '{e.get('company')}', Dates: '{e.get('date_range')}', Bullets: {len(e.get('bullets', []))}")
    assert len(exp_entries) >= 2, f"Expected at least 2 experience entries, got {len(exp_entries)}"
    assert any("Stripe" in (e.get("company") or "") or "Stripe" in (e.get("title") or "") for e in exp_entries), "Stripe not identified"
    assert any("Uber" in (e.get("company") or "") or "Uber" in (e.get("title") or "") for e in exp_entries), "Uber not identified"

    # Projects Check
    proj_entries = structured["projects"]["entries"]
    print(f"[5] Projects Found: {len(proj_entries)}")
    for i, p in enumerate(proj_entries):
        print(f"    [{i+1}] Name: '{p.get('name')}', GitHub: '{p.get('github_link')}', Bullets: {len(p.get('bullets', []))}")
    assert len(proj_entries) >= 2, f"Expected 2 projects, got {len(proj_entries)}"

    # Certifications Check
    cert_entries = structured["certifications"]["entries"]
    print(f"[6] Certifications Found: {len(cert_entries)}")
    for i, c in enumerate(cert_entries):
        print(f"    [{i+1}] Name: '{c.get('name')}', Issuer: '{c.get('issuer')}', Date: '{c.get('date')}'")
    assert len(cert_entries) >= 2, f"Expected at least 2 certifications, got {len(cert_entries)}"

    # Publications Check
    pub_entries = structured["publications"]["entries"]
    print(f"[7] Publications Found: {len(pub_entries)}")
    for i, pub in enumerate(pub_entries):
        print(f"    [{i+1}] Title: '{pub.get('title')}', Publisher: '{pub.get('publisher')}', DOI/URL: '{pub.get('url')}'")
    assert len(pub_entries) >= 1, "Expected at least 1 publication"
    assert any("10.1109" in pub.get("url", "") for pub in pub_entries), "Publication DOI not extracted"

    # Achievements & Honors Check
    ach_entries = structured["achievements"]["entries"]
    print(f"[8] Achievements / Awards Found: {len(ach_entries)}")
    for i, a in enumerate(ach_entries):
        print(f"    [{i+1}] Title: '{a.get('title')}', Desc: '{a.get('description')[:40]}...'")
    assert len(ach_entries) >= 1, "Expected at least 1 achievement"

    # Volunteer Check
    vol_entries = structured["volunteer"]["entries"]
    print(f"[9] Volunteer Entries Found: {len(vol_entries)}")
    for i, v in enumerate(vol_entries):
        print(f"    [{i+1}] Role: '{v.get('role')}', Org: '{v.get('organization')}'")
    assert len(vol_entries) >= 1, "Expected at least 1 volunteer entry"

    # Custom Sections Check (Leadership & Service)
    custom_entries = structured["custom_sections"]["entries"]
    print(f"[10] Custom Sections Found: {len(custom_entries)}")
    for i, cs in enumerate(custom_entries):
        print(f"    [{i+1}] Title: '{cs.get('title')}', Items: {len(cs.get('items', []))}")
    assert len(custom_entries) >= 1, "Expected at least 1 custom section (Leadership)"

    print("\n" + "=" * 60)
    print("ALL 10 PIPELINE INTEGRITY CHECKS PASSED PERFECTLY!")
    print("=" * 60)


if __name__ == "__main__":
    test_extraction_pipeline()
