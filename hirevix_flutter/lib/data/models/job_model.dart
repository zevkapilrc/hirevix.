class JobModel {
  final String id;
  final String title;
  final String company;
  final String location;
  final String salary;
  final int matchScore;
  final String type; // Full-time, Contract, etc.
  final bool isRemote;
  final List<String> skills;
  final String description;
  final List<String> requirements;
  final String postedTime;
  final String companyLogoUrl;
  bool isSaved;

  JobModel({
    required this.id,
    required this.title,
    required this.company,
    required this.location,
    required this.salary,
    required this.matchScore,
    required this.type,
    required this.isRemote,
    required this.skills,
    required this.description,
    required this.requirements,
    required this.postedTime,
    this.companyLogoUrl = '',
    this.isSaved = false,
  });

  static List<JobModel> mockJobs() {
    return [
      JobModel(
        id: 'job-1',
        title: 'Lead Full-Stack AI Engineer',
        company: 'Synthetix AI Labs',
        location: 'San Francisco, CA',
        salary: '\$185,000 — \$230,000',
        matchScore: 94,
        type: 'Full-time',
        isRemote: true,
        skills: ['Flutter', 'Next.js', 'Python', 'FastAPI', 'PyTorch', 'PostgreSQL'],
        description:
            'Synthetix is pioneering autonomous cognitive agents for enterprise decision engineering. We are looking for an exceptional full-stack builder to lead customer-facing interfaces and real-time inference streaming pipelines.',
        requirements: [
          '5+ years leading production web or multiplatform application development',
          'Demonstrated expertise building responsive Flutter or React frontends with high-performance animations',
          'Hands-on experience deploying async FastAPI backends with Redis pub/sub',
          'Deep understanding of generative AI workflows and token streaming architecture',
        ],
        postedTime: '2 hours ago',
      ),
      JobModel(
        id: 'job-2',
        title: 'Staff Frontend Architect',
        company: 'Veritas Workforce Systems',
        location: 'New York, NY',
        salary: '\$200,000 — \$245,000',
        matchScore: 91,
        type: 'Full-time',
        isRemote: true,
        skills: ['TypeScript', 'Design Systems', 'Microfrontends', 'GraphQL', 'Tailwind'],
        description:
            'Veritas delivers global human capital analytics for Fortune 500 enterprises. Join our Core Architecture team to establish enterprise-grade design systems and sub-second data visualization tooling.',
        requirements: [
          '7+ years engineering complex SaaS dashboards and component systems',
          'Strong command of accessibility standards (WCAG AAA) and responsive cross-browser rendering',
          'Experience mentoring senior engineers and driving architectural consensus',
        ],
        postedTime: '5 hours ago',
      ),
      JobModel(
        id: 'job-3',
        title: 'Senior Distributed Systems Engineer',
        company: 'HyperScale Cloud Infrastructure',
        location: 'Austin, TX',
        salary: '\$170,000 — \$215,000',
        matchScore: 86,
        type: 'Full-time',
        isRemote: false,
        skills: ['Go', 'Kubernetes', 'Docker', 'AWS', 'Distributed Caching'],
        description:
            'HyperScale develops next-generation serverless edge runtimes. You will be responsible for orchestrating low-latency container schedulers and zero-downtime cluster migrations.',
        requirements: [
          '4+ years building high-throughput backend services in Go or Rust',
          'Production Kubernetes cluster administration experience',
          'Deep knowledge of TCP/IP, gRPC, and distributed consensus algorithms',
        ],
        postedTime: '1 day ago',
      ),
      JobModel(
        id: 'job-4',
        title: 'Senior Product Designer & UI/UX Engineer',
        company: 'Aura Interactive',
        location: 'San Francisco, CA',
        salary: '\$160,000 — \$195,000',
        matchScore: 82,
        type: 'Full-time',
        isRemote: true,
        skills: ['Figma', 'Flutter UI', 'Design Systems', 'Prototyping', 'User Research'],
        description:
            'Aura creates intelligent creative suite software for modern technical teams. We need a hybrid design technologist who designs in Figma and brings micro-interactions to life in code.',
        requirements: [
          'Strong portfolio showcasing enterprise product design and fluid animation systems',
          'Ability to prototype directly in Flutter or React',
          'Obsession with typography, spacing, and editorial polish',
        ],
        postedTime: '2 days ago',
      ),
    ];
  }
}
