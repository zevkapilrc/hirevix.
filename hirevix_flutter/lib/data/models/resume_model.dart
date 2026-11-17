class ResumeModel {
  String fullName;
  String targetRole;
  String email;
  String phone;
  String location;
  String linkedin;
  String github;
  String portfolio;
  String summary;
  List<ExperienceItem> experiences;
  List<EducationItem> educations;
  List<String> skills;
  List<ProjectItem> projects;
  List<String> certifications;
  int atsScore;
  int contentScore;
  int skillsScore;
  int experienceScore;
  int formattingScore;
  String selectedTemplate;
  String accentColorHex;

  ResumeModel({
    required this.fullName,
    required this.targetRole,
    required this.email,
    required this.phone,
    required this.location,
    required this.linkedin,
    required this.github,
    required this.portfolio,
    required this.summary,
    required this.experiences,
    required this.educations,
    required this.skills,
    required this.projects,
    required this.certifications,
    this.atsScore = 88,
    this.contentScore = 91,
    this.skillsScore = 85,
    this.experienceScore = 87,
    this.formattingScore = 95,
    this.selectedTemplate = 'modern_executive',
    this.accentColorHex = '#650015',
  });

  static ResumeModel mockDefault() {
    return ResumeModel(
      fullName: "Alexander Vance",
      targetRole: "Senior Full Stack Engineer & Cloud Architect",
      email: "alexander.vance@workforce.dev",
      phone: "+1 (555) 389-4921",
      location: "San Francisco, CA (Open to Remote)",
      linkedin: "linkedin.com/in/alexandervance",
      github: "github.com/alexvance",
      portfolio: "alexandervance.dev",
      summary:
          "High-impact Full Stack Architect with 6+ years orchestrating distributed microservices, scalable React/Flutter enterprise frontends, and machine learning pipelines. Reduced cloud latencies by 38% and scaled SaaS architecture to 2.4M monthly active users.",
      experiences: [
        ExperienceItem(
          company: "Apex Cloud Technologies",
          role: "Lead Systems Architect",
          period: "2023 — Present",
          location: "San Francisco, CA",
          bullets: [
            "Architected real-time event streaming pipeline processing 140M daily events with 99.99% uptime utilizing Kafka and Go microservices.",
            "Reduced AWS infrastructure costs by 27% (\$180K/year) through intelligent autoscaling and serverless batch migration.",
            "Mentored team of 11 engineers across frontend architecture and infrastructure design reviews.",
          ],
        ),
        ExperienceItem(
          company: "Starlight SaaS Labs",
          role: "Senior Full Stack Engineer",
          period: "2020 — 2023",
          location: "Seattle, WA",
          bullets: [
            "Spearheaded multi-tenant dashboard rewrite in Next.js & Flutter Web, boosting core web vitals by 45%.",
            "Designed automated CI/CD container pipelines reducing deploy duration from 42 mins to 8 mins.",
            "Integrated Gemini AI Copilot for automated customer document synthesis with 94% user adoption.",
          ],
        ),
      ],
      educations: [
        EducationItem(
          degree: "B.S. in Computer Science & Applied Mathematics",
          institution: "University of Washington",
          period: "2016 — 2020",
          gpa: "3.92 / 4.0",
        ),
      ],
      skills: [
        "Flutter & Dart",
        "React & Next.js",
        "TypeScript",
        "Python / FastAPI",
        "Go (Golang)",
        "PostgreSQL & Redis",
        "Docker & Kubernetes",
        "AWS (ECS, Lambda, S3)",
        "GraphQL / REST",
        "Microservices Architecture",
      ],
      projects: [
        ProjectItem(
          title: "PulseFlow AI Engine",
          description:
              "Open-source LLM inference router with speculative decoding and semantic caching, achieving 3.2x throughput.",
          technologies: "Python, FastAPI, PyTorch, Redis",
          link: "github.com/alexvance/pulseflow",
        ),
      ],
      certifications: [
        "AWS Certified Solutions Architect — Professional",
        "Google Cloud Certified Professional Cloud Architect",
      ],
    );
  }
}

class ExperienceItem {
  String company;
  String role;
  String period;
  String location;
  List<String> bullets;

  ExperienceItem({
    required this.company,
    required this.role,
    required this.period,
    required this.location,
    required this.bullets,
  });
}

class EducationItem {
  String degree;
  String institution;
  String period;
  String gpa;

  EducationItem({
    required this.degree,
    required this.institution,
    required this.period,
    required this.gpa,
  });
}

class ProjectItem {
  String title;
  String description;
  String technologies;
  String link;

  ProjectItem({
    required this.title,
    required this.description,
    required this.technologies,
    required this.link,
  });
}
